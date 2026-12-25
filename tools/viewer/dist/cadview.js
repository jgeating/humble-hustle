var $f=Object.defineProperty;var Yf=(n,e)=>{for(var t in e)$f(n,t,{get:e[t],enumerable:!0})};var hd=`/* The viewer's look. Colours are the site's (humblehustle.dev): light and dark follow <html data-theme> or the system,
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
`;var Wh={};Yf(Wh,{ACESFilmicToneMapping:()=>Yr,AlwaysStencilFunc:()=>nr,BackSide:()=>gn,Box3:()=>wn,BufferAttribute:()=>tn,BufferGeometry:()=>Mn,Color:()=>yt,ColorManagement:()=>Lt,DecrementWrapStencilOp:()=>Go,DirectionalLight:()=>Ls,DoubleSide:()=>Pn,EdgesGeometry:()=>ir,Float32BufferAttribute:()=>sn,FloatType:()=>Ei,FrontSide:()=>di,Group:()=>In,HemisphereLight:()=>ar,IncrementWrapStencilOp:()=>Ho,LineBasicMaterial:()=>Xr,LineMaterial:()=>Fs,LineSegments:()=>Ao,LineSegments2:()=>ms,LineSegmentsGeometry:()=>$i,LinearSRGBColorSpace:()=>bi,Matrix4:()=>It,Mesh:()=>Qt,MeshBasicMaterial:()=>Mi,MeshDepthMaterial:()=>qr,MeshNormalMaterial:()=>Io,MeshPhysicalMaterial:()=>rr,MeshStandardMaterial:()=>Rs,NoToneMapping:()=>pi,NotEqualStencilFunc:()=>Wo,OrthographicCamera:()=>us,PCFSoftShadowMap:()=>$r,PMREMGenerator:()=>Ns,PerspectiveCamera:()=>Rn,Plane:()=>ni,PlaneGeometry:()=>Vi,Quaternion:()=>ei,Raycaster:()=>cr,ReplaceStencilOp:()=>ur,SRGBColorSpace:()=>Un,Scene:()=>Cs,SphereGeometry:()=>sr,Triangle:()=>hi,Vector2:()=>At,Vector3:()=>K,WebGLRenderTarget:()=>wi,WebGLRenderer:()=>eo});var hc="171";var Bd=0,eh=1,zd=2;var th=1,$r=2,Xi=3,di=0,gn=1,Pn=2,fs=0,Qs=1,nh=2,ih=3,sh=4,Vd=5,As=100,Hd=101,Gd=102,Wd=103,Xd=104,qd=200,$d=201,Yd=202,Zd=203,Oa=204,Ba=205,Jd=206,Kd=207,jd=208,Qd=209,eu=210,tu=211,nu=212,iu=213,su=214,dc=0,uc=1,fc=2,er=3,pc=4,mc=5,gc=6,vc=7,rh=0,ru=1,ou=2,pi=0,au=1,cu=2,lu=3,Yr=4,hu=5,du=6,uu=7;var oh=300,lr=301,hr=302,xc=303,yc=304,Uo=306,za=1e3,Ts=1001,Va=1002,_i=1003,fu=1004;var No=1005;var Fi=1006,_c=1007;var Ds=1008;var qi=1009,ah=1010,ch=1011,Zr=1012,bc=1013,Us=1014,Ei=1015,Jr=1016,wc=1017,Mc=1018,dr=1020,lh=35902,hh=1021,dh=1022,Ti=1023,uh=1024,fh=1025,js=1026,tr=1027,ph=1028,Sc=1029,mh=1030,Ec=1031;var Tc=1033,Fo=33776,Oo=33777,Bo=33778,zo=33779,Ac=35840,Cc=35841,Rc=35842,Ic=35843,Pc=36196,Lc=37492,kc=37496,Dc=37808,Uc=37809,Nc=37810,Fc=37811,Oc=37812,Bc=37813,zc=37814,Vc=37815,Hc=37816,Gc=37817,Wc=37818,Xc=37819,qc=37820,$c=37821,Vo=36492,Yc=36494,Zc=36495,gh=36283,Jc=36284,Kc=36285,jc=36286;var vo=2300,Ha=2301,Fa=2302,$l=2400,Yl=2401,Zl=2402;var pu=3200,mu=3201;var Qc=0,gu=1,ps="",Un="srgb",bi="srgb-linear",xo="linear",qt="srgb";var Ks=7680,ur=7681;var Ho=34055,Go=34056;var Wo=517;var nr=519,vu=512,xu=513,yu=514,vh=515,_u=516,bu=517,wu=518,Mu=519,Ga=35044;var xh="300 es",Gi=2e3,yo=2001,ds=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],dd=1234567,Or=Math.PI/180,zr=180/Math.PI;function ls(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xn[n&255]+Xn[n>>8&255]+Xn[n>>16&255]+Xn[n>>24&255]+"-"+Xn[e&255]+Xn[e>>8&255]+"-"+Xn[e>>16&15|64]+Xn[e>>24&255]+"-"+Xn[t&63|128]+Xn[t>>8&255]+"-"+Xn[t>>16&255]+Xn[t>>24&255]+Xn[i&255]+Xn[i>>8&255]+Xn[i>>16&255]+Xn[i>>24&255]).toLowerCase()}function Rt(n,e,t){return Math.max(e,Math.min(t,n))}function yh(n,e){return(n%e+e)%e}function Jf(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Kf(n,e,t){return n!==e?(t-n)/(e-n):0}function go(n,e,t){return(1-t)*n+t*e}function jf(n,e,t,i){return go(n,e,1-Math.exp(-t*i))}function Qf(n,e=1){return e-Math.abs(yh(n,e*2)-e)}function ep(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function tp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function np(n,e){return n+Math.floor(Math.random()*(e-n+1))}function ip(n,e){return n+Math.random()*(e-n)}function sp(n){return n*(.5-Math.random())}function rp(n){n!==void 0&&(dd=n);let e=dd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function op(n){return n*Or}function ap(n){return n*zr}function cp(n){return(n&n-1)===0&&n!==0}function lp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function hp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function dp(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),h=r((e+i)/2),d=o((e+i)/2),u=r((e-i)/2),f=o((e-i)/2),m=r((i-e)/2),l=o((i-e)/2);switch(s){case"XYX":n.set(a*d,c*u,c*f,a*h);break;case"YZY":n.set(c*f,a*d,c*u,a*h);break;case"ZXZ":n.set(c*u,c*f,a*d,a*h);break;case"XZX":n.set(a*d,c*l,c*m,a*h);break;case"YXY":n.set(c*m,a*d,c*l,a*h);break;case"ZYZ":n.set(c*l,c*m,a*d,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ni(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Xt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var _h={DEG2RAD:Or,RAD2DEG:zr,generateUUID:ls,clamp:Rt,euclideanModulo:yh,mapLinear:Jf,inverseLerp:Kf,lerp:go,damp:jf,pingpong:Qf,smoothstep:ep,smootherstep:tp,randInt:np,randFloat:ip,randFloatSpread:sp,seededRandom:rp,degToRad:op,radToDeg:ap,isPowerOfTwo:cp,ceilPowerOfTwo:lp,floorPowerOfTwo:hp,setQuaternionFromProperEuler:dp,normalize:Xt,denormalize:Ni},At=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wt=class n{constructor(e,t,i,s,r,o,a,c,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,h)}set(e,t,i,s,r,o,a,c,h){let d=this.elements;return d[0]=e,d[1]=s,d[2]=a,d[3]=t,d[4]=r,d[5]=c,d[6]=i,d[7]=o,d[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],h=i[1],d=i[4],u=i[7],f=i[2],m=i[5],l=i[8],b=s[0],v=s[3],p=s[6],S=s[1],I=s[4],M=s[7],O=s[2],D=s[5],N=s[8];return r[0]=o*b+a*S+c*O,r[3]=o*v+a*I+c*D,r[6]=o*p+a*M+c*N,r[1]=h*b+d*S+u*O,r[4]=h*v+d*I+u*D,r[7]=h*p+d*M+u*N,r[2]=f*b+m*S+l*O,r[5]=f*v+m*I+l*D,r[8]=f*p+m*M+l*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],h=e[7],d=e[8];return t*o*d-t*a*h-i*r*d+i*a*c+s*r*h-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],h=e[7],d=e[8],u=d*o-a*h,f=a*c-d*r,m=h*r-o*c,l=t*u+i*f+s*m;if(l===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/l;return e[0]=u*b,e[1]=(s*h-d*i)*b,e[2]=(a*i-s*o)*b,e[3]=f*b,e[4]=(d*t-s*c)*b,e[5]=(s*r-a*t)*b,e[6]=m*b,e[7]=(i*c-h*t)*b,e[8]=(o*t-i*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),h=Math.sin(r);return this.set(i*c,i*h,-i*(c*o+h*a)+o+e,-s*h,s*c,-s*(-h*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Sl.makeScale(e,t)),this}rotate(e){return this.premultiply(Sl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Sl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Sl=new wt;function bh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function _o(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Su(){let n=_o("canvas");return n.style.display="block",n}var ud={};function fr(n){n in ud||(ud[n]=!0,console.warn(n))}function Eu(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Tu(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Au(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var fd=new wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pd=new wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function up(){let n={enabled:!0,workingColorSpace:bi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===qt&&(s.r=hs(s.r),s.g=hs(s.g),s.b=hs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===qt&&(s.r=Br(s.r),s.g=Br(s.g),s.b=Br(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ps?xo:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[bi]:{primaries:e,whitePoint:i,transfer:xo,toXYZ:fd,fromXYZ:pd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Un},outputColorSpaceConfig:{drawingBufferColorSpace:Un}},[Un]:{primaries:e,whitePoint:i,transfer:qt,toXYZ:fd,fromXYZ:pd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Un}}}),n}var Lt=up();function hs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Br(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Tr,Wa=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Tr===void 0&&(Tr=_o("canvas")),Tr.width=e.width,Tr.height=e.height;let i=Tr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Tr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=_o("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=hs(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(hs(t[i]/255)*255):t[i]=hs(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},fp=0,bo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=ls(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(El(s[o].image)):r.push(El(s[o]))}else r=El(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function El(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Wa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var pp=0,ui=class n extends ds{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ts,s=Ts,r=Fi,o=Ds,a=Ti,c=qi,h=n.DEFAULT_ANISOTROPY,d=ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=ls(),this.name="",this.source=new bo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==oh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case za:e.x=e.x-Math.floor(e.x);break;case Ts:e.x=e.x<0?0:1;break;case Va:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case za:e.y=e.y-Math.floor(e.y);break;case Ts:e.y=e.y<0?0:1;break;case Va:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ui.DEFAULT_IMAGE=null;ui.DEFAULT_MAPPING=oh;ui.DEFAULT_ANISOTROPY=1;var $t=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,h=c[0],d=c[4],u=c[8],f=c[1],m=c[5],l=c[9],b=c[2],v=c[6],p=c[10];if(Math.abs(d-f)<.01&&Math.abs(u-b)<.01&&Math.abs(l-v)<.01){if(Math.abs(d+f)<.1&&Math.abs(u+b)<.1&&Math.abs(l+v)<.1&&Math.abs(h+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let I=(h+1)/2,M=(m+1)/2,O=(p+1)/2,D=(d+f)/4,N=(u+b)/4,U=(l+v)/4;return I>M&&I>O?I<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(I),s=D/i,r=N/i):M>O?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=D/s,r=U/s):O<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(O),i=N/r,s=U/r),this.set(i,s,r,t),this}let S=Math.sqrt((v-l)*(v-l)+(u-b)*(u-b)+(f-d)*(f-d));return Math.abs(S)<.001&&(S=1),this.x=(v-l)/S,this.y=(u-b)/S,this.z=(f-d)/S,this.w=Math.acos((h+m+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this.z=Rt(this.z,e.z,t.z),this.w=Rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this.z=Rt(this.z,e,t),this.w=Rt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xa=class extends ds{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new $t(0,0,e,t),this.scissorTest=!1,this.viewport=new $t(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new ui(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new bo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},wi=class extends Xa{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},wo=class extends ui{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=_i,this.minFilter=_i,this.wrapR=Ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var qa=class extends ui{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=_i,this.minFilter=_i,this.wrapR=Ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ei=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],h=i[s+1],d=i[s+2],u=i[s+3],f=r[o+0],m=r[o+1],l=r[o+2],b=r[o+3];if(a===0){e[t+0]=c,e[t+1]=h,e[t+2]=d,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=m,e[t+2]=l,e[t+3]=b;return}if(u!==b||c!==f||h!==m||d!==l){let v=1-a,p=c*f+h*m+d*l+u*b,S=p>=0?1:-1,I=1-p*p;if(I>Number.EPSILON){let O=Math.sqrt(I),D=Math.atan2(O,p*S);v=Math.sin(v*D)/O,a=Math.sin(a*D)/O}let M=a*S;if(c=c*v+f*M,h=h*v+m*M,d=d*v+l*M,u=u*v+b*M,v===1-a){let O=1/Math.sqrt(c*c+h*h+d*d+u*u);c*=O,h*=O,d*=O,u*=O}}e[t]=c,e[t+1]=h,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],h=i[s+2],d=i[s+3],u=r[o],f=r[o+1],m=r[o+2],l=r[o+3];return e[t]=a*l+d*u+c*m-h*f,e[t+1]=c*l+d*f+h*u-a*m,e[t+2]=h*l+d*m+a*f-c*u,e[t+3]=d*l-a*u-c*f-h*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,h=a(i/2),d=a(s/2),u=a(r/2),f=c(i/2),m=c(s/2),l=c(r/2);switch(o){case"XYZ":this._x=f*d*u+h*m*l,this._y=h*m*u-f*d*l,this._z=h*d*l+f*m*u,this._w=h*d*u-f*m*l;break;case"YXZ":this._x=f*d*u+h*m*l,this._y=h*m*u-f*d*l,this._z=h*d*l-f*m*u,this._w=h*d*u+f*m*l;break;case"ZXY":this._x=f*d*u-h*m*l,this._y=h*m*u+f*d*l,this._z=h*d*l+f*m*u,this._w=h*d*u-f*m*l;break;case"ZYX":this._x=f*d*u-h*m*l,this._y=h*m*u+f*d*l,this._z=h*d*l-f*m*u,this._w=h*d*u+f*m*l;break;case"YZX":this._x=f*d*u+h*m*l,this._y=h*m*u+f*d*l,this._z=h*d*l-f*m*u,this._w=h*d*u-f*m*l;break;case"XZY":this._x=f*d*u-h*m*l,this._y=h*m*u-f*d*l,this._z=h*d*l+f*m*u,this._w=h*d*u+f*m*l;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],h=t[2],d=t[6],u=t[10],f=i+a+u;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(d-c)*m,this._y=(r-h)*m,this._z=(o-s)*m}else if(i>a&&i>u){let m=2*Math.sqrt(1+i-a-u);this._w=(d-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+h)/m}else if(a>u){let m=2*Math.sqrt(1+a-i-u);this._w=(r-h)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+d)/m}else{let m=2*Math.sqrt(1+u-i-a);this._w=(o-s)/m,this._x=(r+h)/m,this._y=(c+d)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Rt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,h=t._z,d=t._w;return this._x=i*d+o*a+s*h-r*c,this._y=s*d+o*c+r*a-i*h,this._z=r*d+o*h+i*c-s*a,this._w=o*d-i*a-s*c-r*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*i+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let h=Math.sqrt(c),d=Math.atan2(h,a),u=Math.sin((1-t)*d)/h,f=Math.sin(t*d)/h;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(md.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(md.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,h=2*(o*s-a*i),d=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+c*h+o*u-a*d,this.y=i+c*d+a*h-r*u,this.z=s+c*u+r*d-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this.z=Rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this.z=Rt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Tl.copy(this).projectOnVector(e),this.sub(Tl)}reflect(e){return this.sub(Tl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tl=new K,md=new ei,wn=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ki.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ki.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ki.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ki):ki.fromBufferAttribute(r,o),ki.applyMatrix4(e.matrixWorld),this.expandByPoint(ki);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),fa.copy(i.boundingBox)),fa.applyMatrix4(e.matrixWorld),this.union(fa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ki),ki.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ho),pa.subVectors(this.max,ho),Ar.subVectors(e.a,ho),Cr.subVectors(e.b,ho),Rr.subVectors(e.c,ho),_s.subVectors(Cr,Ar),bs.subVectors(Rr,Cr),$s.subVectors(Ar,Rr);let t=[0,-_s.z,_s.y,0,-bs.z,bs.y,0,-$s.z,$s.y,_s.z,0,-_s.x,bs.z,0,-bs.x,$s.z,0,-$s.x,-_s.y,_s.x,0,-bs.y,bs.x,0,-$s.y,$s.x,0];return!Al(t,Ar,Cr,Rr,pa)||(t=[1,0,0,0,1,0,0,0,1],!Al(t,Ar,Cr,Rr,pa))?!1:(ma.crossVectors(_s,bs),t=[ma.x,ma.y,ma.z],Al(t,Ar,Cr,Rr,pa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ki).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ki).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ss[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ss[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ss[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ss[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ss[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ss[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ss[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ss[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ss),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ss=[new K,new K,new K,new K,new K,new K,new K,new K],ki=new K,fa=new wn,Ar=new K,Cr=new K,Rr=new K,_s=new K,bs=new K,$s=new K,ho=new K,pa=new K,ma=new K,Ys=new K;function Al(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ys.fromArray(n,r);let a=s.x*Math.abs(Ys.x)+s.y*Math.abs(Ys.y)+s.z*Math.abs(Ys.z),c=e.dot(Ys),h=t.dot(Ys),d=i.dot(Ys);if(Math.max(-Math.max(c,h,d),Math.min(c,h,d))>a)return!1}return!0}var mp=new wn,uo=new K,Cl=new K,Oi=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):mp.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;uo.subVectors(e,this.center);let t=uo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(uo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Cl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(uo.copy(e.center).add(Cl)),this.expandByPoint(uo.copy(e.center).sub(Cl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},rs=new K,Rl=new K,ga=new K,ws=new K,Il=new K,va=new K,Pl=new K,Vr=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=rs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rs.copy(this.origin).addScaledVector(this.direction,t),rs.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Rl.copy(e).add(t).multiplyScalar(.5),ga.copy(t).sub(e).normalize(),ws.copy(this.origin).sub(Rl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ga),a=ws.dot(this.direction),c=-ws.dot(ga),h=ws.lengthSq(),d=Math.abs(1-o*o),u,f,m,l;if(d>0)if(u=o*c-a,f=o*a-c,l=r*d,u>=0)if(f>=-l)if(f<=l){let b=1/d;u*=b,f*=b,m=u*(u+o*f+2*a)+f*(o*u+f+2*c)+h}else f=r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*c)+h;else f=-r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*c)+h;else f<=-l?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),m=-u*u+f*(f+2*c)+h):f<=l?(u=0,f=Math.min(Math.max(-r,-c),r),m=f*(f+2*c)+h):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),m=-u*u+f*(f+2*c)+h);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*c)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Rl).addScaledVector(ga,f),m}intersectSphere(e,t){rs.subVectors(e.center,this.origin);let i=rs.dot(this.direction),s=rs.dot(rs)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,h=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,f=this.origin;return h>=0?(i=(e.min.x-f.x)*h,s=(e.max.x-f.x)*h):(i=(e.max.x-f.x)*h,s=(e.min.x-f.x)*h),d>=0?(r=(e.min.y-f.y)*d,o=(e.max.y-f.y)*d):(r=(e.max.y-f.y)*d,o=(e.min.y-f.y)*d),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,rs)!==null}intersectTriangle(e,t,i,s,r){Il.subVectors(t,e),va.subVectors(i,e),Pl.crossVectors(Il,va);let o=this.direction.dot(Pl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ws.subVectors(this.origin,e);let c=a*this.direction.dot(va.crossVectors(ws,va));if(c<0)return null;let h=a*this.direction.dot(Il.cross(ws));if(h<0||c+h>o)return null;let d=-a*ws.dot(Pl);return d<0?null:this.at(d/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},It=class n{constructor(e,t,i,s,r,o,a,c,h,d,u,f,m,l,b,v){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,h,d,u,f,m,l,b,v)}set(e,t,i,s,r,o,a,c,h,d,u,f,m,l,b,v){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=h,p[6]=d,p[10]=u,p[14]=f,p[3]=m,p[7]=l,p[11]=b,p[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Ir.setFromMatrixColumn(e,0).length(),r=1/Ir.setFromMatrixColumn(e,1).length(),o=1/Ir.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),h=Math.sin(s),d=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*d,m=o*u,l=a*d,b=a*u;t[0]=c*d,t[4]=-c*u,t[8]=h,t[1]=m+l*h,t[5]=f-b*h,t[9]=-a*c,t[2]=b-f*h,t[6]=l+m*h,t[10]=o*c}else if(e.order==="YXZ"){let f=c*d,m=c*u,l=h*d,b=h*u;t[0]=f+b*a,t[4]=l*a-m,t[8]=o*h,t[1]=o*u,t[5]=o*d,t[9]=-a,t[2]=m*a-l,t[6]=b+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*d,m=c*u,l=h*d,b=h*u;t[0]=f-b*a,t[4]=-o*u,t[8]=l+m*a,t[1]=m+l*a,t[5]=o*d,t[9]=b-f*a,t[2]=-o*h,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*d,m=o*u,l=a*d,b=a*u;t[0]=c*d,t[4]=l*h-m,t[8]=f*h+b,t[1]=c*u,t[5]=b*h+f,t[9]=m*h-l,t[2]=-h,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,m=o*h,l=a*c,b=a*h;t[0]=c*d,t[4]=b-f*u,t[8]=l*u+m,t[1]=u,t[5]=o*d,t[9]=-a*d,t[2]=-h*d,t[6]=m*u+l,t[10]=f-b*u}else if(e.order==="XZY"){let f=o*c,m=o*h,l=a*c,b=a*h;t[0]=c*d,t[4]=-u,t[8]=h*d,t[1]=f*u+b,t[5]=o*d,t[9]=m*u-l,t[2]=l*u-m,t[6]=a*d,t[10]=b*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gp,e,vp)}lookAt(e,t,i){let s=this.elements;return ci.subVectors(e,t),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),Ms.crossVectors(i,ci),Ms.lengthSq()===0&&(Math.abs(i.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),Ms.crossVectors(i,ci)),Ms.normalize(),xa.crossVectors(ci,Ms),s[0]=Ms.x,s[4]=xa.x,s[8]=ci.x,s[1]=Ms.y,s[5]=xa.y,s[9]=ci.y,s[2]=Ms.z,s[6]=xa.z,s[10]=ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],h=i[12],d=i[1],u=i[5],f=i[9],m=i[13],l=i[2],b=i[6],v=i[10],p=i[14],S=i[3],I=i[7],M=i[11],O=i[15],D=s[0],N=s[4],U=s[8],E=s[12],_=s[1],F=s[5],W=s[9],X=s[13],Z=s[2],te=s[6],q=s[10],ue=s[14],j=s[3],Ee=s[7],Ce=s[11],De=s[15];return r[0]=o*D+a*_+c*Z+h*j,r[4]=o*N+a*F+c*te+h*Ee,r[8]=o*U+a*W+c*q+h*Ce,r[12]=o*E+a*X+c*ue+h*De,r[1]=d*D+u*_+f*Z+m*j,r[5]=d*N+u*F+f*te+m*Ee,r[9]=d*U+u*W+f*q+m*Ce,r[13]=d*E+u*X+f*ue+m*De,r[2]=l*D+b*_+v*Z+p*j,r[6]=l*N+b*F+v*te+p*Ee,r[10]=l*U+b*W+v*q+p*Ce,r[14]=l*E+b*X+v*ue+p*De,r[3]=S*D+I*_+M*Z+O*j,r[7]=S*N+I*F+M*te+O*Ee,r[11]=S*U+I*W+M*q+O*Ce,r[15]=S*E+I*X+M*ue+O*De,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],h=e[13],d=e[2],u=e[6],f=e[10],m=e[14],l=e[3],b=e[7],v=e[11],p=e[15];return l*(+r*c*u-s*h*u-r*a*f+i*h*f+s*a*m-i*c*m)+b*(+t*c*m-t*h*f+r*o*f-s*o*m+s*h*d-r*c*d)+v*(+t*h*u-t*a*m-r*o*u+i*o*m+r*a*d-i*h*d)+p*(-s*a*d-t*c*u+t*a*f+s*o*u-i*o*f+i*c*d)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],h=e[7],d=e[8],u=e[9],f=e[10],m=e[11],l=e[12],b=e[13],v=e[14],p=e[15],S=u*v*h-b*f*h+b*c*m-a*v*m-u*c*p+a*f*p,I=l*f*h-d*v*h-l*c*m+o*v*m+d*c*p-o*f*p,M=d*b*h-l*u*h+l*a*m-o*b*m-d*a*p+o*u*p,O=l*u*c-d*b*c-l*a*f+o*b*f+d*a*v-o*u*v,D=t*S+i*I+s*M+r*O;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/D;return e[0]=S*N,e[1]=(b*f*r-u*v*r-b*s*m+i*v*m+u*s*p-i*f*p)*N,e[2]=(a*v*r-b*c*r+b*s*h-i*v*h-a*s*p+i*c*p)*N,e[3]=(u*c*r-a*f*r-u*s*h+i*f*h+a*s*m-i*c*m)*N,e[4]=I*N,e[5]=(d*v*r-l*f*r+l*s*m-t*v*m-d*s*p+t*f*p)*N,e[6]=(l*c*r-o*v*r-l*s*h+t*v*h+o*s*p-t*c*p)*N,e[7]=(o*f*r-d*c*r+d*s*h-t*f*h-o*s*m+t*c*m)*N,e[8]=M*N,e[9]=(l*u*r-d*b*r-l*i*m+t*b*m+d*i*p-t*u*p)*N,e[10]=(o*b*r-l*a*r+l*i*h-t*b*h-o*i*p+t*a*p)*N,e[11]=(d*a*r-o*u*r-d*i*h+t*u*h+o*i*m-t*a*m)*N,e[12]=O*N,e[13]=(d*b*s-l*u*s+l*i*f-t*b*f-d*i*v+t*u*v)*N,e[14]=(l*a*s-o*b*s-l*i*c+t*b*c+o*i*v-t*a*v)*N,e[15]=(o*u*s-d*a*s+d*i*c-t*u*c-o*i*f+t*a*f)*N,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,h=r*o,d=r*a;return this.set(h*o+i,h*a-s*c,h*c+s*a,0,h*a+s*c,d*a+i,d*c-s*o,0,h*c-s*a,d*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,h=r+r,d=o+o,u=a+a,f=r*h,m=r*d,l=r*u,b=o*d,v=o*u,p=a*u,S=c*h,I=c*d,M=c*u,O=i.x,D=i.y,N=i.z;return s[0]=(1-(b+p))*O,s[1]=(m+M)*O,s[2]=(l-I)*O,s[3]=0,s[4]=(m-M)*D,s[5]=(1-(f+p))*D,s[6]=(v+S)*D,s[7]=0,s[8]=(l+I)*N,s[9]=(v-S)*N,s[10]=(1-(f+b))*N,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Ir.set(s[0],s[1],s[2]).length(),o=Ir.set(s[4],s[5],s[6]).length(),a=Ir.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Di.copy(this);let h=1/r,d=1/o,u=1/a;return Di.elements[0]*=h,Di.elements[1]*=h,Di.elements[2]*=h,Di.elements[4]*=d,Di.elements[5]*=d,Di.elements[6]*=d,Di.elements[8]*=u,Di.elements[9]*=u,Di.elements[10]*=u,t.setFromRotationMatrix(Di),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Gi){let c=this.elements,h=2*r/(t-e),d=2*r/(i-s),u=(t+e)/(t-e),f=(i+s)/(i-s),m,l;if(a===Gi)m=-(o+r)/(o-r),l=-2*o*r/(o-r);else if(a===yo)m=-o/(o-r),l=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=l,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Gi){let c=this.elements,h=1/(t-e),d=1/(i-s),u=1/(o-r),f=(t+e)*h,m=(i+s)*d,l,b;if(a===Gi)l=(o+r)*u,b=-2*u;else if(a===yo)l=r*u,b=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=b,c[14]=-l,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ir=new K,Di=new It,gp=new K(0,0,0),vp=new K(1,1,1),Ms=new K,xa=new K,ci=new K,gd=new It,vd=new ei,Bi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],h=s[5],d=s[9],u=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Rt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Rt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Rt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return gd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vd.setFromEuler(this),this.setFromQuaternion(vd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bi.DEFAULT_ORDER="XYZ";var Hr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},xp=0,xd=new K,Pr=new ei,os=new It,ya=new K,fo=new K,yp=new K,_p=new ei,yd=new K(1,0,0),_d=new K(0,1,0),bd=new K(0,0,1),wd={type:"added"},bp={type:"removed"},Lr={type:"childadded",child:null},Ll={type:"childremoved",child:null},Nn=class n extends ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new K,t=new Bi,i=new ei,s=new K(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new It},normalMatrix:{value:new wt}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Pr.setFromAxisAngle(e,t),this.quaternion.multiply(Pr),this}rotateOnWorldAxis(e,t){return Pr.setFromAxisAngle(e,t),this.quaternion.premultiply(Pr),this}rotateX(e){return this.rotateOnAxis(yd,e)}rotateY(e){return this.rotateOnAxis(_d,e)}rotateZ(e){return this.rotateOnAxis(bd,e)}translateOnAxis(e,t){return xd.copy(e).applyQuaternion(this.quaternion),this.position.add(xd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yd,e)}translateY(e){return this.translateOnAxis(_d,e)}translateZ(e){return this.translateOnAxis(bd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(os.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ya.copy(e):ya.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),fo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?os.lookAt(fo,ya,this.up):os.lookAt(ya,fo,this.up),this.quaternion.setFromRotationMatrix(os),s&&(os.extractRotation(s.matrixWorld),Pr.setFromRotationMatrix(os),this.quaternion.premultiply(Pr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wd),Lr.child=e,this.dispatchEvent(Lr),Lr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bp),Ll.child=e,this.dispatchEvent(Ll),Ll.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),os.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),os.multiply(e.parent.matrixWorld)),e.applyMatrix4(os),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wd),Lr.child=e,this.dispatchEvent(Lr),Lr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,e,yp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,_p,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let h=0,d=c.length;h<d;h++){let u=c[h];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),h=o(e.textures),d=o(e.images),u=o(e.shapes),f=o(e.skeletons),m=o(e.animations),l=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),h.length>0&&(i.textures=h),d.length>0&&(i.images=d),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),l.length>0&&(i.nodes=l)}return i.object=s,i;function o(a){let c=[];for(let h in a){let d=a[h];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Nn.DEFAULT_UP=new K(0,1,0);Nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ui=new K,as=new K,kl=new K,cs=new K,kr=new K,Dr=new K,Md=new K,Dl=new K,Ul=new K,Nl=new K,Fl=new $t,Ol=new $t,Bl=new $t,hi=class n{constructor(e=new K,t=new K,i=new K){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ui.subVectors(e,t),s.cross(Ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ui.subVectors(s,t),as.subVectors(i,t),kl.subVectors(e,t);let o=Ui.dot(Ui),a=Ui.dot(as),c=Ui.dot(kl),h=as.dot(as),d=as.dot(kl),u=o*h-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,m=(h*c-a*d)*f,l=(o*d-a*c)*f;return r.set(1-m-l,l,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,cs)===null?!1:cs.x>=0&&cs.y>=0&&cs.x+cs.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,cs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,cs.x),c.addScaledVector(o,cs.y),c.addScaledVector(a,cs.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return Fl.setScalar(0),Ol.setScalar(0),Bl.setScalar(0),Fl.fromBufferAttribute(e,t),Ol.fromBufferAttribute(e,i),Bl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Fl,r.x),o.addScaledVector(Ol,r.y),o.addScaledVector(Bl,r.z),o}static isFrontFacing(e,t,i,s){return Ui.subVectors(i,t),as.subVectors(e,t),Ui.cross(as).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ui.subVectors(this.c,this.b),as.subVectors(this.a,this.b),Ui.cross(as).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;kr.subVectors(s,i),Dr.subVectors(r,i),Dl.subVectors(e,i);let c=kr.dot(Dl),h=Dr.dot(Dl);if(c<=0&&h<=0)return t.copy(i);Ul.subVectors(e,s);let d=kr.dot(Ul),u=Dr.dot(Ul);if(d>=0&&u<=d)return t.copy(s);let f=c*u-d*h;if(f<=0&&c>=0&&d<=0)return o=c/(c-d),t.copy(i).addScaledVector(kr,o);Nl.subVectors(e,r);let m=kr.dot(Nl),l=Dr.dot(Nl);if(l>=0&&m<=l)return t.copy(r);let b=m*h-c*l;if(b<=0&&h>=0&&l<=0)return a=h/(h-l),t.copy(i).addScaledVector(Dr,a);let v=d*l-m*u;if(v<=0&&u-d>=0&&m-l>=0)return Md.subVectors(r,s),a=(u-d)/(u-d+(m-l)),t.copy(s).addScaledVector(Md,a);let p=1/(v+b+f);return o=b*p,a=f*p,t.copy(i).addScaledVector(kr,o).addScaledVector(Dr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Cu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ss={h:0,s:0,l:0},_a={h:0,s:0,l:0};function zl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var yt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Lt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Lt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Lt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Lt.workingColorSpace){if(e=yh(e,1),t=Rt(t,0,1),i=Rt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=zl(o,r,e+1/3),this.g=zl(o,r,e),this.b=zl(o,r,e-1/3)}return Lt.toWorkingColorSpace(this,s),this}setStyle(e,t=Un){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Un){let i=Cu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hs(e.r),this.g=hs(e.g),this.b=hs(e.b),this}copyLinearToSRGB(e){return this.r=Br(e.r),this.g=Br(e.g),this.b=Br(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Un){return Lt.fromWorkingColorSpace(qn.copy(this),e),Math.round(Rt(qn.r*255,0,255))*65536+Math.round(Rt(qn.g*255,0,255))*256+Math.round(Rt(qn.b*255,0,255))}getHexString(e=Un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Lt.workingColorSpace){Lt.fromWorkingColorSpace(qn.copy(this),t);let i=qn.r,s=qn.g,r=qn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,h,d=(a+o)/2;if(a===o)c=0,h=0;else{let u=o-a;switch(h=d<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=h,e.l=d,e}getRGB(e,t=Lt.workingColorSpace){return Lt.fromWorkingColorSpace(qn.copy(this),t),e.r=qn.r,e.g=qn.g,e.b=qn.b,e}getStyle(e=Un){Lt.fromWorkingColorSpace(qn.copy(this),e);let t=qn.r,i=qn.g,s=qn.b;return e!==Un?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ss),this.setHSL(Ss.h+e,Ss.s+t,Ss.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ss),e.getHSL(_a);let i=go(Ss.h,_a.h,t),s=go(Ss.s,_a.s,t),r=go(Ss.l,_a.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qn=new yt;yt.NAMES=Cu;var wp=0,Wi=class extends ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=ls(),this.name="",this.type="Material",this.blending=Qs,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oa,this.blendDst=Ba,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yt(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nr,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ks,this.stencilZFail=Ks,this.stencilZPass=Ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Qs&&(i.blending=this.blending),this.side!==di&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Oa&&(i.blendSrc=this.blendSrc),this.blendDst!==Ba&&(i.blendDst=this.blendDst),this.blendEquation!==As&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==er&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nr&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ks&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ks&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ks&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Mi=class extends Wi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=rh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var mn=new K,ba=new At,tn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ga,this.updateRanges=[],this.gpuType=Ei,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ba.fromBufferAttribute(this,t),ba.applyMatrix3(e),this.setXY(t,ba.x,ba.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix3(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ni(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Xt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ni(t,this.array)),t}setX(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ni(t,this.array)),t}setY(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ni(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ni(t,this.array)),t}setW(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),i=Xt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),i=Xt(i,this.array),s=Xt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),i=Xt(i,this.array),s=Xt(s,this.array),r=Xt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ga&&(e.usage=this.usage),e}};var Mo=class extends tn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var So=class extends tn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var sn=class extends tn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Mp=0,yi=new It,Vl=new Nn,Ur=new K,li=new wn,po=new wn,Cn=new K,Mn=class n extends ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(bh(e)?So:Mo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new wt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return yi.makeRotationFromQuaternion(e),this.applyMatrix4(yi),this}rotateX(e){return yi.makeRotationX(e),this.applyMatrix4(yi),this}rotateY(e){return yi.makeRotationY(e),this.applyMatrix4(yi),this}rotateZ(e){return yi.makeRotationZ(e),this.applyMatrix4(yi),this}translate(e,t,i){return yi.makeTranslation(e,t,i),this.applyMatrix4(yi),this}scale(e,t,i){return yi.makeScale(e,t,i),this.applyMatrix4(yi),this}lookAt(e){return Vl.lookAt(e),Vl.updateMatrix(),this.applyMatrix4(Vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ur).negate(),this.translate(Ur.x,Ur.y,Ur.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new sn(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];li.setFromBufferAttribute(r),this.morphTargetsRelative?(Cn.addVectors(this.boundingBox.min,li.min),this.boundingBox.expandByPoint(Cn),Cn.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(Cn)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(e){let i=this.boundingSphere.center;if(li.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];po.setFromBufferAttribute(a),this.morphTargetsRelative?(Cn.addVectors(li.min,po.min),li.expandByPoint(Cn),Cn.addVectors(li.max,po.max),li.expandByPoint(Cn)):(li.expandByPoint(po.min),li.expandByPoint(po.max))}li.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Cn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Cn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let h=0,d=a.count;h<d;h++)Cn.fromBufferAttribute(a,h),c&&(Ur.fromBufferAttribute(e,h),Cn.add(Ur)),s=Math.max(s,i.distanceToSquared(Cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let U=0;U<i.count;U++)a[U]=new K,c[U]=new K;let h=new K,d=new K,u=new K,f=new At,m=new At,l=new At,b=new K,v=new K;function p(U,E,_){h.fromBufferAttribute(i,U),d.fromBufferAttribute(i,E),u.fromBufferAttribute(i,_),f.fromBufferAttribute(r,U),m.fromBufferAttribute(r,E),l.fromBufferAttribute(r,_),d.sub(h),u.sub(h),m.sub(f),l.sub(f);let F=1/(m.x*l.y-l.x*m.y);isFinite(F)&&(b.copy(d).multiplyScalar(l.y).addScaledVector(u,-m.y).multiplyScalar(F),v.copy(u).multiplyScalar(m.x).addScaledVector(d,-l.x).multiplyScalar(F),a[U].add(b),a[E].add(b),a[_].add(b),c[U].add(v),c[E].add(v),c[_].add(v))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let U=0,E=S.length;U<E;++U){let _=S[U],F=_.start,W=_.count;for(let X=F,Z=F+W;X<Z;X+=3)p(e.getX(X+0),e.getX(X+1),e.getX(X+2))}let I=new K,M=new K,O=new K,D=new K;function N(U){O.fromBufferAttribute(s,U),D.copy(O);let E=a[U];I.copy(E),I.sub(O.multiplyScalar(O.dot(E))).normalize(),M.crossVectors(D,E);let F=M.dot(c[U])<0?-1:1;o.setXYZW(U,I.x,I.y,I.z,F)}for(let U=0,E=S.length;U<E;++U){let _=S[U],F=_.start,W=_.count;for(let X=F,Z=F+W;X<Z;X+=3)N(e.getX(X+0)),N(e.getX(X+1)),N(e.getX(X+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new tn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);let s=new K,r=new K,o=new K,a=new K,c=new K,h=new K,d=new K,u=new K;if(e)for(let f=0,m=e.count;f<m;f+=3){let l=e.getX(f+0),b=e.getX(f+1),v=e.getX(f+2);s.fromBufferAttribute(t,l),r.fromBufferAttribute(t,b),o.fromBufferAttribute(t,v),d.subVectors(o,r),u.subVectors(s,r),d.cross(u),a.fromBufferAttribute(i,l),c.fromBufferAttribute(i,b),h.fromBufferAttribute(i,v),a.add(d),c.add(d),h.add(d),i.setXYZ(l,a.x,a.y,a.z),i.setXYZ(b,c.x,c.y,c.z),i.setXYZ(v,h.x,h.y,h.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),d.subVectors(o,r),u.subVectors(s,r),d.cross(u),i.setXYZ(f+0,d.x,d.y,d.z),i.setXYZ(f+1,d.x,d.y,d.z),i.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Cn.fromBufferAttribute(e,t),Cn.normalize(),e.setXYZ(t,Cn.x,Cn.y,Cn.z)}toNonIndexed(){function e(a,c){let h=a.array,d=a.itemSize,u=a.normalized,f=new h.constructor(c.length*d),m=0,l=0;for(let b=0,v=c.length;b<v;b++){a.isInterleavedBufferAttribute?m=c[b]*a.data.stride+a.offset:m=c[b]*d;for(let p=0;p<d;p++)f[l++]=h[m++]}return new tn(f,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],h=e(c,i);t.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let c=[],h=r[a];for(let d=0,u=h.length;d<u;d++){let f=h[d],m=e(f,i);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let h=o[a];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let h=i[c];e.data.attributes[c]=h.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],d=[];for(let u=0,f=h.length;u<f;u++){let m=h[u];d.push(m.toJSON(e.data))}d.length>0&&(s[c]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let h in s){let d=s[h];this.setAttribute(h,d.clone(t))}let r=e.morphAttributes;for(let h in r){let d=[],u=r[h];for(let f=0,m=u.length;f<m;f++)d.push(u[f].clone(t));this.morphAttributes[h]=d}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let h=0,d=o.length;h<d;h++){let u=o[h];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sd=new It,Zs=new Vr,wa=new Oi,Ed=new K,Ma=new K,Sa=new K,Ea=new K,Hl=new K,Ta=new K,Td=new K,Aa=new K,Qt=class extends Nn{constructor(e=new Mn,t=new Mi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ta.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let d=a[c],u=r[c];d!==0&&(Hl.fromBufferAttribute(u,e),o?Ta.addScaledVector(Hl,d):Ta.addScaledVector(Hl.sub(t),d))}t.add(Ta)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),wa.copy(i.boundingSphere),wa.applyMatrix4(r),Zs.copy(e.ray).recast(e.near),!(wa.containsPoint(Zs.origin)===!1&&(Zs.intersectSphere(wa,Ed)===null||Zs.origin.distanceToSquared(Ed)>(e.far-e.near)**2))&&(Sd.copy(r).invert(),Zs.copy(e.ray).applyMatrix4(Sd),!(i.boundingBox!==null&&Zs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Zs)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,h=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let l=0,b=f.length;l<b;l++){let v=f[l],p=o[v.materialIndex],S=Math.max(v.start,m.start),I=Math.min(a.count,Math.min(v.start+v.count,m.start+m.count));for(let M=S,O=I;M<O;M+=3){let D=a.getX(M),N=a.getX(M+1),U=a.getX(M+2);s=Ca(this,p,e,i,h,d,u,D,N,U),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let l=Math.max(0,m.start),b=Math.min(a.count,m.start+m.count);for(let v=l,p=b;v<p;v+=3){let S=a.getX(v),I=a.getX(v+1),M=a.getX(v+2);s=Ca(this,o,e,i,h,d,u,S,I,M),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let l=0,b=f.length;l<b;l++){let v=f[l],p=o[v.materialIndex],S=Math.max(v.start,m.start),I=Math.min(c.count,Math.min(v.start+v.count,m.start+m.count));for(let M=S,O=I;M<O;M+=3){let D=M,N=M+1,U=M+2;s=Ca(this,p,e,i,h,d,u,D,N,U),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let l=Math.max(0,m.start),b=Math.min(c.count,m.start+m.count);for(let v=l,p=b;v<p;v+=3){let S=v,I=v+1,M=v+2;s=Ca(this,o,e,i,h,d,u,S,I,M),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}};function Sp(n,e,t,i,s,r,o,a){let c;if(e.side===gn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===di,a),c===null)return null;Aa.copy(a),Aa.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(Aa);return h<t.near||h>t.far?null:{distance:h,point:Aa.clone(),object:n}}function Ca(n,e,t,i,s,r,o,a,c,h){n.getVertexPosition(a,Ma),n.getVertexPosition(c,Sa),n.getVertexPosition(h,Ea);let d=Sp(n,e,t,i,Ma,Sa,Ea,Td);if(d){let u=new K;hi.getBarycoord(Td,Ma,Sa,Ea,u),s&&(d.uv=hi.getInterpolatedAttribute(s,a,c,h,u,new At)),r&&(d.uv1=hi.getInterpolatedAttribute(r,a,c,h,u,new At)),o&&(d.normal=hi.getInterpolatedAttribute(o,a,c,h,u,new K),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let f={a,b:c,c:h,normal:new K,materialIndex:0};hi.getNormal(Ma,Sa,Ea,f.normal),d.face=f,d.barycoord=u}return d}var Gr=class n extends Mn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],h=[],d=[],u=[],f=0,m=0;l("z","y","x",-1,-1,i,t,e,o,r,0),l("z","y","x",1,-1,i,t,-e,o,r,1),l("x","z","y",1,1,e,i,t,s,o,2),l("x","z","y",1,-1,e,i,-t,s,o,3),l("x","y","z",1,-1,e,t,i,s,r,4),l("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new sn(h,3)),this.setAttribute("normal",new sn(d,3)),this.setAttribute("uv",new sn(u,2));function l(b,v,p,S,I,M,O,D,N,U,E){let _=M/N,F=O/U,W=M/2,X=O/2,Z=D/2,te=N+1,q=U+1,ue=0,j=0,Ee=new K;for(let Ce=0;Ce<q;Ce++){let De=Ce*F-X;for(let Ye=0;Ye<te;Ye++){let Qe=Ye*_-W;Ee[b]=Qe*S,Ee[v]=De*I,Ee[p]=Z,h.push(Ee.x,Ee.y,Ee.z),Ee[b]=0,Ee[v]=0,Ee[p]=D>0?1:-1,d.push(Ee.x,Ee.y,Ee.z),u.push(Ye/N),u.push(1-Ce/U),ue+=1}}for(let Ce=0;Ce<U;Ce++)for(let De=0;De<N;De++){let Ye=f+De+te*Ce,Qe=f+De+te*(Ce+1),fe=f+(De+1)+te*(Ce+1),xe=f+(De+1)+te*Ce;c.push(Ye,Qe,xe),c.push(Qe,fe,xe),j+=6}a.addGroup(m,j,E),m+=j,f+=ue}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function pr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function $n(n){let e={};for(let t=0;t<n.length;t++){let i=pr(n[t]);for(let s in i)e[s]=i[s]}return e}function Ep(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function wh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Lt.workingColorSpace}var Xo={clone:pr,merge:$n},Tp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ap=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fi=class extends Wi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tp,this.fragmentShader=Ap,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pr(e.uniforms),this.uniformsGroups=Ep(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Eo=class extends Nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=Gi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Es=new K,Ad=new At,Cd=new At,Rn=class extends Eo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=zr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Or*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zr*2*Math.atan(Math.tan(Or*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Es.x,Es.y).multiplyScalar(-e/Es.z),Es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Es.x,Es.y).multiplyScalar(-e/Es.z)}getViewSize(e,t){return this.getViewBounds(e,Ad,Cd),t.subVectors(Cd,Ad)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Or*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/h,s*=o.width/c,i*=o.height/h}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Nr=-90,Fr=1,$a=class extends Nn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rn(Nr,Fr,e,t);s.layers=this.layers,this.add(s);let r=new Rn(Nr,Fr,e,t);r.layers=this.layers,this.add(r);let o=new Rn(Nr,Fr,e,t);o.layers=this.layers,this.add(o);let a=new Rn(Nr,Fr,e,t);a.layers=this.layers,this.add(a);let c=new Rn(Nr,Fr,e,t);c.layers=this.layers,this.add(c);let h=new Rn(Nr,Fr,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let h of t)this.remove(h);if(e===Gi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===yo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,h,d]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),l=e.xr.enabled;e.xr.enabled=!1;let b=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,h),i.texture.generateMipmaps=b,e.setRenderTarget(i,5,s),e.render(t,d),e.setRenderTarget(u,f,m),e.xr.enabled=l,i.texture.needsPMREMUpdate=!0}},To=class extends ui{constructor(e,t,i,s,r,o,a,c,h,d){e=e!==void 0?e:[],t=t!==void 0?t:lr,super(e,t,i,s,r,o,a,c,h,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ya=class extends wi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new To(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Fi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gr(5,5,5),r=new fi({name:"CubemapFromEquirect",uniforms:pr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:gn,blending:fs});r.uniforms.tEquirect.value=t;let o=new Qt(s,r),a=t.minFilter;return t.minFilter===Ds&&(t.minFilter=Fi),new $a(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}};var Cs=class extends Nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bi,this.environmentIntensity=1,this.environmentRotation=new Bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Za=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ga,this.updateRanges=[],this.version=0,this.uuid=ls()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ls()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ls()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Qn=new K,zi=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Qn.fromBufferAttribute(this,t),Qn.applyMatrix4(e),this.setXYZ(t,Qn.x,Qn.y,Qn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Qn.fromBufferAttribute(this,t),Qn.applyNormalMatrix(e),this.setXYZ(t,Qn.x,Qn.y,Qn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Qn.fromBufferAttribute(this,t),Qn.transformDirection(e),this.setXYZ(t,Qn.x,Qn.y,Qn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Ni(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Xt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Xt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ni(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ni(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ni(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ni(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Xt(t,this.array),i=Xt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Xt(t,this.array),i=Xt(i,this.array),s=Xt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Xt(t,this.array),i=Xt(i,this.array),s=Xt(s,this.array),r=Xt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new tn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Gl=new K,Cp=new K,Rp=new wt,ni=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Gl.subVectors(i,t).cross(Cp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Gl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Rp.getNormalMatrix(e),s=this.coplanarPoint(Gl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Js=new Oi,Ra=new K,Wr=class{constructor(e=new ni,t=new ni,i=new ni,s=new ni,r=new ni,o=new ni){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Gi){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],h=s[4],d=s[5],u=s[6],f=s[7],m=s[8],l=s[9],b=s[10],v=s[11],p=s[12],S=s[13],I=s[14],M=s[15];if(i[0].setComponents(c-r,f-h,v-m,M-p).normalize(),i[1].setComponents(c+r,f+h,v+m,M+p).normalize(),i[2].setComponents(c+o,f+d,v+l,M+S).normalize(),i[3].setComponents(c-o,f-d,v-l,M-S).normalize(),i[4].setComponents(c-a,f-u,v-b,M-I).normalize(),t===Gi)i[5].setComponents(c+a,f+u,v+b,M+I).normalize();else if(t===yo)i[5].setComponents(a,u,b,I).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Js.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Js.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Js)}intersectsSprite(e){return Js.center.set(0,0,0),Js.radius=.7071067811865476,Js.applyMatrix4(e.matrixWorld),this.intersectsSphere(Js)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ra.x=s.normal.x>0?e.max.x:e.min.x,Ra.y=s.normal.y>0?e.max.y:e.min.y,Ra.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ra)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Xr=class extends Wi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new yt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ja=new K,Ka=new K,Rd=new It,mo=new Vr,Ia=new Oi,Wl=new K,Id=new K,ja=class extends Nn{constructor(e=new Mn,t=new Xr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Ja.fromBufferAttribute(t,s-1),Ka.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Ja.distanceTo(Ka);e.setAttribute("lineDistance",new sn(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ia.copy(i.boundingSphere),Ia.applyMatrix4(s),Ia.radius+=r,e.ray.intersectsSphere(Ia)===!1)return;Rd.copy(s).invert(),mo.copy(e.ray).applyMatrix4(Rd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,h=this.isLineSegments?2:1,d=i.index,f=i.attributes.position;if(d!==null){let m=Math.max(0,o.start),l=Math.min(d.count,o.start+o.count);for(let b=m,v=l-1;b<v;b+=h){let p=d.getX(b),S=d.getX(b+1),I=Pa(this,e,mo,c,p,S);I&&t.push(I)}if(this.isLineLoop){let b=d.getX(l-1),v=d.getX(m),p=Pa(this,e,mo,c,b,v);p&&t.push(p)}}else{let m=Math.max(0,o.start),l=Math.min(f.count,o.start+o.count);for(let b=m,v=l-1;b<v;b+=h){let p=Pa(this,e,mo,c,b,b+1);p&&t.push(p)}if(this.isLineLoop){let b=Pa(this,e,mo,c,l-1,m);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Pa(n,e,t,i,s,r){let o=n.geometry.attributes.position;if(Ja.fromBufferAttribute(o,s),Ka.fromBufferAttribute(o,r),t.distanceSqToSegment(Ja,Ka,Wl,Id)>i)return;Wl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Wl);if(!(c<e.near||c>e.far))return{distance:c,point:Id.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var Pd=new K,Ld=new K,Ao=class extends ja{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Pd.fromBufferAttribute(t,s),Ld.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Pd.distanceTo(Ld);e.setAttribute("lineDistance",new sn(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var In=class extends Nn{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Co=class extends ui{constructor(e,t,i,s,r,o,a,c,h,d=js){if(d!==js&&d!==tr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&d===js&&(i=Us),i===void 0&&d===tr&&(i=dr),super(null,s,r,o,a,c,d,i,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:_i,this.minFilter=c!==void 0?c:_i,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var La=new K,ka=new K,Xl=new K,Da=new hi,ir=class extends Mn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Or*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,h=[0,0,0],d=["a","b","c"],u=new Array(3),f={},m=[];for(let l=0;l<c;l+=3){o?(h[0]=o.getX(l),h[1]=o.getX(l+1),h[2]=o.getX(l+2)):(h[0]=l,h[1]=l+1,h[2]=l+2);let{a:b,b:v,c:p}=Da;if(b.fromBufferAttribute(a,h[0]),v.fromBufferAttribute(a,h[1]),p.fromBufferAttribute(a,h[2]),Da.getNormal(Xl),u[0]=`${Math.round(b.x*s)},${Math.round(b.y*s)},${Math.round(b.z*s)}`,u[1]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,u[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let S=0;S<3;S++){let I=(S+1)%3,M=u[S],O=u[I],D=Da[d[S]],N=Da[d[I]],U=`${M}_${O}`,E=`${O}_${M}`;E in f&&f[E]?(Xl.dot(f[E].normal)<=r&&(m.push(D.x,D.y,D.z),m.push(N.x,N.y,N.z)),f[E]=null):U in f||(f[U]={index0:h[S],index1:h[I],normal:Xl.clone()})}}for(let l in f)if(f[l]){let{index0:b,index1:v}=f[l];La.fromBufferAttribute(a,b),ka.fromBufferAttribute(a,v),m.push(La.x,La.y,La.z),m.push(ka.x,ka.y,ka.z)}this.setAttribute("position",new sn(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var Vi=class n extends Mn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),h=a+1,d=c+1,u=e/a,f=t/c,m=[],l=[],b=[],v=[];for(let p=0;p<d;p++){let S=p*f-o;for(let I=0;I<h;I++){let M=I*u-r;l.push(M,-S,0),b.push(0,0,1),v.push(I/a),v.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<a;S++){let I=S+h*p,M=S+h*(p+1),O=S+1+h*(p+1),D=S+1+h*p;m.push(I,M,D),m.push(M,O,D)}this.setIndex(m),this.setAttribute("position",new sn(l,3)),this.setAttribute("normal",new sn(b,3)),this.setAttribute("uv",new sn(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var sr=class n extends Mn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),h=0,d=[],u=new K,f=new K,m=[],l=[],b=[],v=[];for(let p=0;p<=i;p++){let S=[],I=p/i,M=0;p===0&&o===0?M=.5/t:p===i&&c===Math.PI&&(M=-.5/t);for(let O=0;O<=t;O++){let D=O/t;u.x=-e*Math.cos(s+D*r)*Math.sin(o+I*a),u.y=e*Math.cos(o+I*a),u.z=e*Math.sin(s+D*r)*Math.sin(o+I*a),l.push(u.x,u.y,u.z),f.copy(u).normalize(),b.push(f.x,f.y,f.z),v.push(D+M,1-I),S.push(h++)}d.push(S)}for(let p=0;p<i;p++)for(let S=0;S<t;S++){let I=d[p][S+1],M=d[p][S],O=d[p+1][S],D=d[p+1][S+1];(p!==0||o>0)&&m.push(I,M,D),(p!==i-1||c<Math.PI)&&m.push(M,O,D)}this.setIndex(m),this.setAttribute("position",new sn(l,3)),this.setAttribute("normal",new sn(b,3)),this.setAttribute("uv",new sn(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ro=class extends Mn{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,s=new K,r=new K;if(e.index!==null){let o=e.attributes.position,a=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let h=0,d=c.length;h<d;++h){let u=c[h],f=u.start,m=u.count;for(let l=f,b=f+m;l<b;l+=3)for(let v=0;v<3;v++){let p=a.getX(l+v),S=a.getX(l+(v+1)%3);s.fromBufferAttribute(o,p),r.fromBufferAttribute(o,S),kd(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{let o=e.attributes.position;for(let a=0,c=o.count/3;a<c;a++)for(let h=0;h<3;h++){let d=3*a+h,u=3*a+(h+1)%3;s.fromBufferAttribute(o,d),r.fromBufferAttribute(o,u),kd(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new sn(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function kd(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)===!0||t.has(s)===!0?!1:(t.add(i),t.add(s),!0)}var Rs=class extends Wi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qc,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},rr=class extends Rs{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new At(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Rt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new yt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new yt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new yt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Io=class extends Wi{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qc,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};var qr=class extends Wi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qa=class extends Wi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ua(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ip(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var or=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ec=class extends or{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$l,endingEnd:$l}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Yl:r=e,a=2*t-i;break;case Zl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Yl:o=e,c=2*i-t;break;case Zl:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let h=(i-t)*.5,d=this.valueSize;this._weightPrev=h/(t-a),this._weightNext=h/(c-i),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,h=c-a,d=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,m=this._weightNext,l=(i-t)/(s-t),b=l*l,v=b*l,p=-f*v+2*f*b-f*l,S=(1+f)*v+(-1.5-2*f)*b+(-.5+f)*l+1,I=(-1-m)*v+(1.5+m)*b+.5*l,M=m*v-m*b;for(let O=0;O!==a;++O)r[O]=p*o[d+O]+S*o[h+O]+I*o[c+O]+M*o[u+O];return r}},tc=class extends or{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,h=c-a,d=(i-t)/(s-t),u=1-d;for(let f=0;f!==a;++f)r[f]=o[h+f]*u+o[c+f]*d;return r}},nc=class extends or{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Si=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ua(t,this.TimeBufferType),this.values=Ua(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ua(e.times,Array),values:Ua(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new nc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ec(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case vo:t=this.InterpolantFactoryMethodDiscrete;break;case Ha:t=this.InterpolantFactoryMethodLinear;break;case Fa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vo;case this.InterpolantFactoryMethodLinear:return Ha;case this.InterpolantFactoryMethodSmooth:return Fa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Ip(s))for(let a=0,c=s.length;a!==c;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Fa,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,h=e[a],d=e[a+1];if(h!==d&&(a!==1||h!==e[0]))if(s)c=!0;else{let u=a*i,f=u-i,m=u+i;for(let l=0;l!==i;++l){let b=t[u+l];if(b!==t[f+l]||b!==t[m+l]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*i,f=o*i;for(let m=0;m!==i;++m)t[f+m]=t[u+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,h=0;h!==i;++h)t[c+h]=t[a+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Si.prototype.TimeBufferType=Float32Array;Si.prototype.ValueBufferType=Float32Array;Si.prototype.DefaultInterpolation=Ha;var Is=class extends Si{constructor(e,t,i){super(e,t,i)}};Is.prototype.ValueTypeName="bool";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=vo;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var ic=class extends Si{};ic.prototype.ValueTypeName="color";var sc=class extends Si{};sc.prototype.ValueTypeName="number";var rc=class extends or{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),h=e*a;for(let d=h+a;h!==d;h+=4)ei.slerpFlat(r,0,o,h-a,o,h,c);return r}},Po=class extends Si{InterpolantFactoryMethodLinear(e){return new rc(this.times,this.values,this.getValueSize(),e)}};Po.prototype.ValueTypeName="quaternion";Po.prototype.InterpolantFactoryMethodSmooth=void 0;var Ps=class extends Si{constructor(e,t,i){super(e,t,i)}};Ps.prototype.ValueTypeName="string";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=vo;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var oc=class extends Si{};oc.prototype.ValueTypeName="vector";var ac=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(d){a++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,u){return h.push(d,u),this},this.removeHandler=function(d){let u=h.indexOf(d);return u!==-1&&h.splice(u,2),this},this.getHandler=function(d){for(let u=0,f=h.length;u<f;u+=2){let m=h[u],l=h[u+1];if(m.global&&(m.lastIndex=0),m.test(d))return l}return null}}},Ru=new ac,cc=class{constructor(e){this.manager=e!==void 0?e:Ru,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};cc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Lo=class extends Nn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new yt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ar=class extends Lo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new yt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ql=new It,Dd=new K,Ud=new K,Jl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.map=null,this.mapPass=null,this.matrix=new It,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wr,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Dd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Dd),Ud.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ud),t.updateMatrixWorld(),ql.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ql),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ql)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var us=class extends Eo{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=d*this.view.offsetY,c=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Kl=class extends Jl{constructor(){super(new us(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ls=class extends Lo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.target=new Nn,this.shadow=new Kl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ko=class extends Mn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var lc=class extends Rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var Mh="\\[\\]\\.:\\/",Pp=new RegExp("["+Mh+"]","g"),Sh="[^"+Mh+"]",Lp="[^"+Mh.replace("\\.","")+"]",kp=/((?:WC+[\/:])*)/.source.replace("WC",Sh),Dp=/(WCOD+)?/.source.replace("WCOD",Lp),Up=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sh),Np=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sh),Fp=new RegExp("^"+kp+Dp+Up+Np+"$"),Op=["material","materials","bones","map"],jl=class{constructor(e,t,i){let s=i||en.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},en=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Pp,"")}static parseTrackName(e){let t=Fp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Op.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===h){h=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let o=e[s];if(o===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};en.Composite=jl;en.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};en.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};en.prototype.GetterByBindingType=[en.prototype._getValue_direct,en.prototype._getValue_array,en.prototype._getValue_arrayElement,en.prototype._getValue_toArray];en.prototype.SetterByBindingTypeAndVersioning=[[en.prototype._setValue_direct,en.prototype._setValue_direct_setNeedsUpdate,en.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[en.prototype._setValue_array,en.prototype._setValue_array_setNeedsUpdate,en.prototype._setValue_array_setMatrixWorldNeedsUpdate],[en.prototype._setValue_arrayElement,en.prototype._setValue_arrayElement_setNeedsUpdate,en.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[en.prototype._setValue_fromArray,en.prototype._setValue_fromArray_setNeedsUpdate,en.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var iy=new Float32Array(1);var ks=class extends Za{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var Nd=new It,cr=class{constructor(e,t,i=0,s=1/0){this.ray=new Vr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Hr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Nd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Nd),this}intersectObject(e,t=!0,i=[]){return Ql(e,this,i,t),i.sort(Fd),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Ql(e[s],this,i,t);return i.sort(Fd),i}};function Fd(n,e){return n.distance-e.distance}function Ql(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Ql(r[o],e,t,!0)}}var Od=new K,Na=new K,Do=class{constructor(e=new K,t=new K){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Od.subVectors(e,this.start),Na.subVectors(this.end,this.start);let i=Na.dot(Na),r=Na.dot(Od)/i;return t&&(r=Rt(r,0,1)),r}closestPointToPoint(e,t,i){let s=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(s).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function Eh(n,e,t,i){let s=Bp(i);switch(t){case hh:return n*e;case uh:return n*e;case fh:return n*e*2;case ph:return n*e/s.components*s.byteLength;case Sc:return n*e/s.components*s.byteLength;case mh:return n*e*2/s.components*s.byteLength;case Ec:return n*e*2/s.components*s.byteLength;case dh:return n*e*3/s.components*s.byteLength;case Ti:return n*e*4/s.components*s.byteLength;case Tc:return n*e*4/s.components*s.byteLength;case Fo:case Oo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Bo:case zo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Cc:case Ic:return Math.max(n,16)*Math.max(e,8)/4;case Ac:case Rc:return Math.max(n,8)*Math.max(e,8)/2;case Pc:case Lc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case kc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Dc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Uc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Nc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Bc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case zc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Vc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Hc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Gc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Wc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Xc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case qc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case $c:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Vo:case Yc:case Zc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case gh:case Jc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Kc:case jc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Bp(n){switch(n){case qi:case ah:return{byteLength:1,components:1};case Zr:case ch:case Jr:return{byteLength:2,components:1};case wc:case Mc:return{byteLength:2,components:4};case Us:case bc:case Ei:return{byteLength:4,components:1};case lh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:hc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=hc);function Qu(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function zp(n){let e=new WeakMap;function t(a,c){let h=a.array,d=a.usage,u=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,d),a.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,h){let d=c.array,u=c.updateRanges;if(n.bindBuffer(h,a),u.length===0)n.bufferSubData(h,0,d);else{u.sort((m,l)=>m.start-l.start);let f=0;for(let m=1;m<u.length;m++){let l=u[f],b=u[m];b.start<=l.start+l.count+1?l.count=Math.max(l.count,b.start+b.count-l.start):(++f,u[f]=b)}u.length=f+1;for(let m=0,l=u.length;m<l;m++){let b=u[m];n.bufferSubData(h,b.start*d.BYTES_PER_ELEMENT,d,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let d=e.get(a);(!d||d.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=e.get(a);if(h===void 0)e.set(a,t(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,a,c),h.version=a.version}}return{get:s,remove:r,update:o}}var Vp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hp=`#ifdef USE_ALPHAHASH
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
#endif`,Gp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$p=`#ifdef USE_AOMAP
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
#endif`,Yp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zp=`#ifdef USE_BATCHING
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
#endif`,Jp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,em=`#ifdef USE_IRIDESCENCE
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
#endif`,tm=`#ifdef USE_BUMPMAP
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
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,om=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,am=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,lm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,hm=`#define PI 3.141592653589793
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
} // validated`,dm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,um=`vec3 transformedNormal = objectNormal;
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
#endif`,fm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vm="gl_FragColor = linearToOutputTexel( gl_FragColor );",xm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ym=`#ifdef USE_ENVMAP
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
#endif`,_m=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bm=`#ifdef USE_ENVMAP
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
#endif`,wm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mm=`#ifdef USE_ENVMAP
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
#endif`,Sm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Em=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Am=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cm=`#ifdef USE_GRADIENTMAP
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
}`,Rm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Im=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lm=`uniform bool receiveShadow;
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
#endif`,km=`#ifdef USE_ENVMAP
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
#endif`,Dm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Om=`PhysicalMaterial material;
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
#endif`,Bm=`struct PhysicalMaterial {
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
}`,zm=`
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
#endif`,Vm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$m=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ym=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jm=`#if defined( USE_POINTS_UV )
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
#endif`,Km=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,eg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ng=`#ifdef USE_MORPHTARGETS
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
#endif`,ig=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lg=`#ifdef USE_NORMALMAP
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
#endif`,hg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ug=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_g=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Eg=`float getShadowMask() {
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
}`,Tg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ag=`#ifdef USE_SKINNING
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
#endif`,Cg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rg=`#ifdef USE_SKINNING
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
#endif`,Ig=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dg=`#ifdef USE_TRANSMISSION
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
#endif`,Ug=`#ifdef USE_TRANSMISSION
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
#endif`,Ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vg=`uniform sampler2D t2D;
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
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qg=`#include <common>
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
}`,$g=`#if DEPTH_PACKING == 3200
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
}`,Yg=`#define DISTANCE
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
}`,Zg=`#define DISTANCE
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jg=`uniform float scale;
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
}`,Qg=`uniform vec3 diffuse;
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
}`,ev=`#include <common>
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
}`,tv=`uniform vec3 diffuse;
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
}`,nv=`#define LAMBERT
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
}`,iv=`#define LAMBERT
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
}`,sv=`#define MATCAP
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
}`,rv=`#define MATCAP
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
}`,ov=`#define NORMAL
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
}`,av=`#define NORMAL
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
}`,cv=`#define PHONG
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
}`,lv=`#define PHONG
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
}`,hv=`#define STANDARD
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
}`,dv=`#define STANDARD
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
}`,uv=`#define TOON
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
}`,fv=`#define TOON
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
}`,pv=`uniform float size;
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
}`,mv=`uniform vec3 diffuse;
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
}`,gv=`#include <common>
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
}`,vv=`uniform vec3 color;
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
}`,xv=`uniform float rotation;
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
}`,yv=`uniform vec3 diffuse;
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
}`,Et={alphahash_fragment:Vp,alphahash_pars_fragment:Hp,alphamap_fragment:Gp,alphamap_pars_fragment:Wp,alphatest_fragment:Xp,alphatest_pars_fragment:qp,aomap_fragment:$p,aomap_pars_fragment:Yp,batching_pars_vertex:Zp,batching_vertex:Jp,begin_vertex:Kp,beginnormal_vertex:jp,bsdfs:Qp,iridescence_fragment:em,bumpmap_pars_fragment:tm,clipping_planes_fragment:nm,clipping_planes_pars_fragment:im,clipping_planes_pars_vertex:sm,clipping_planes_vertex:rm,color_fragment:om,color_pars_fragment:am,color_pars_vertex:cm,color_vertex:lm,common:hm,cube_uv_reflection_fragment:dm,defaultnormal_vertex:um,displacementmap_pars_vertex:fm,displacementmap_vertex:pm,emissivemap_fragment:mm,emissivemap_pars_fragment:gm,colorspace_fragment:vm,colorspace_pars_fragment:xm,envmap_fragment:ym,envmap_common_pars_fragment:_m,envmap_pars_fragment:bm,envmap_pars_vertex:wm,envmap_physical_pars_fragment:km,envmap_vertex:Mm,fog_vertex:Sm,fog_pars_vertex:Em,fog_fragment:Tm,fog_pars_fragment:Am,gradientmap_pars_fragment:Cm,lightmap_pars_fragment:Rm,lights_lambert_fragment:Im,lights_lambert_pars_fragment:Pm,lights_pars_begin:Lm,lights_toon_fragment:Dm,lights_toon_pars_fragment:Um,lights_phong_fragment:Nm,lights_phong_pars_fragment:Fm,lights_physical_fragment:Om,lights_physical_pars_fragment:Bm,lights_fragment_begin:zm,lights_fragment_maps:Vm,lights_fragment_end:Hm,logdepthbuf_fragment:Gm,logdepthbuf_pars_fragment:Wm,logdepthbuf_pars_vertex:Xm,logdepthbuf_vertex:qm,map_fragment:$m,map_pars_fragment:Ym,map_particle_fragment:Zm,map_particle_pars_fragment:Jm,metalnessmap_fragment:Km,metalnessmap_pars_fragment:jm,morphinstance_vertex:Qm,morphcolor_vertex:eg,morphnormal_vertex:tg,morphtarget_pars_vertex:ng,morphtarget_vertex:ig,normal_fragment_begin:sg,normal_fragment_maps:rg,normal_pars_fragment:og,normal_pars_vertex:ag,normal_vertex:cg,normalmap_pars_fragment:lg,clearcoat_normal_fragment_begin:hg,clearcoat_normal_fragment_maps:dg,clearcoat_pars_fragment:ug,iridescence_pars_fragment:fg,opaque_fragment:pg,packing:mg,premultiplied_alpha_fragment:gg,project_vertex:vg,dithering_fragment:xg,dithering_pars_fragment:yg,roughnessmap_fragment:_g,roughnessmap_pars_fragment:bg,shadowmap_pars_fragment:wg,shadowmap_pars_vertex:Mg,shadowmap_vertex:Sg,shadowmask_pars_fragment:Eg,skinbase_vertex:Tg,skinning_pars_vertex:Ag,skinning_vertex:Cg,skinnormal_vertex:Rg,specularmap_fragment:Ig,specularmap_pars_fragment:Pg,tonemapping_fragment:Lg,tonemapping_pars_fragment:kg,transmission_fragment:Dg,transmission_pars_fragment:Ug,uv_pars_fragment:Ng,uv_pars_vertex:Fg,uv_vertex:Og,worldpos_vertex:Bg,background_vert:zg,background_frag:Vg,backgroundCube_vert:Hg,backgroundCube_frag:Gg,cube_vert:Wg,cube_frag:Xg,depth_vert:qg,depth_frag:$g,distanceRGBA_vert:Yg,distanceRGBA_frag:Zg,equirect_vert:Jg,equirect_frag:Kg,linedashed_vert:jg,linedashed_frag:Qg,meshbasic_vert:ev,meshbasic_frag:tv,meshlambert_vert:nv,meshlambert_frag:iv,meshmatcap_vert:sv,meshmatcap_frag:rv,meshnormal_vert:ov,meshnormal_frag:av,meshphong_vert:cv,meshphong_frag:lv,meshphysical_vert:hv,meshphysical_frag:dv,meshtoon_vert:uv,meshtoon_frag:fv,points_vert:pv,points_frag:mv,shadow_vert:gv,shadow_frag:vv,sprite_vert:xv,sprite_frag:yv},$e={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new wt}},envmap:{envMap:{value:null},envMapRotation:{value:new wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new wt},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0},uvTransform:{value:new wt}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}}},ti={basic:{uniforms:$n([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.fog]),vertexShader:Et.meshbasic_vert,fragmentShader:Et.meshbasic_frag},lambert:{uniforms:$n([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new yt(0)}}]),vertexShader:Et.meshlambert_vert,fragmentShader:Et.meshlambert_frag},phong:{uniforms:$n([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30}}]),vertexShader:Et.meshphong_vert,fragmentShader:Et.meshphong_frag},standard:{uniforms:$n([$e.common,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.roughnessmap,$e.metalnessmap,$e.fog,$e.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag},toon:{uniforms:$n([$e.common,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.gradientmap,$e.fog,$e.lights,{emissive:{value:new yt(0)}}]),vertexShader:Et.meshtoon_vert,fragmentShader:Et.meshtoon_frag},matcap:{uniforms:$n([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,{matcap:{value:null}}]),vertexShader:Et.meshmatcap_vert,fragmentShader:Et.meshmatcap_frag},points:{uniforms:$n([$e.points,$e.fog]),vertexShader:Et.points_vert,fragmentShader:Et.points_frag},dashed:{uniforms:$n([$e.common,$e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Et.linedashed_vert,fragmentShader:Et.linedashed_frag},depth:{uniforms:$n([$e.common,$e.displacementmap]),vertexShader:Et.depth_vert,fragmentShader:Et.depth_frag},normal:{uniforms:$n([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,{opacity:{value:1}}]),vertexShader:Et.meshnormal_vert,fragmentShader:Et.meshnormal_frag},sprite:{uniforms:$n([$e.sprite,$e.fog]),vertexShader:Et.sprite_vert,fragmentShader:Et.sprite_frag},background:{uniforms:{uvTransform:{value:new wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Et.background_vert,fragmentShader:Et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new wt}},vertexShader:Et.backgroundCube_vert,fragmentShader:Et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Et.cube_vert,fragmentShader:Et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Et.equirect_vert,fragmentShader:Et.equirect_frag},distanceRGBA:{uniforms:$n([$e.common,$e.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Et.distanceRGBA_vert,fragmentShader:Et.distanceRGBA_frag},shadow:{uniforms:$n([$e.lights,$e.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:Et.shadow_vert,fragmentShader:Et.shadow_frag}};ti.physical={uniforms:$n([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new wt},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new wt},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new wt},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new wt},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new wt},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new wt}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag};var el={r:0,b:0,g:0},mr=new Bi,_v=new It;function bv(n,e,t,i,s,r,o){let a=new yt(0),c=r===!0?0:1,h,d,u=null,f=0,m=null;function l(I){let M=I.isScene===!0?I.background:null;return M&&M.isTexture&&(M=(I.backgroundBlurriness>0?t:e).get(M)),M}function b(I){let M=!1,O=l(I);O===null?p(a,c):O&&O.isColor&&(p(O,1),M=!0);let D=n.xr.getEnvironmentBlendMode();D==="additive"?i.buffers.color.setClear(0,0,0,1,o):D==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(I,M){let O=l(M);O&&(O.isCubeTexture||O.mapping===Uo)?(d===void 0&&(d=new Qt(new Gr(1,1,1),new fi({name:"BackgroundCubeMaterial",uniforms:pr(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(D,N,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),mr.copy(M.backgroundRotation),mr.x*=-1,mr.y*=-1,mr.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(mr.y*=-1,mr.z*=-1),d.material.uniforms.envMap.value=O,d.material.uniforms.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(_v.makeRotationFromEuler(mr)),d.material.toneMapped=Lt.getTransfer(O.colorSpace)!==qt,(u!==O||f!==O.version||m!==n.toneMapping)&&(d.material.needsUpdate=!0,u=O,f=O.version,m=n.toneMapping),d.layers.enableAll(),I.unshift(d,d.geometry,d.material,0,0,null)):O&&O.isTexture&&(h===void 0&&(h=new Qt(new Vi(2,2),new fi({name:"BackgroundMaterial",uniforms:pr(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=O,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.toneMapped=Lt.getTransfer(O.colorSpace)!==qt,O.matrixAutoUpdate===!0&&O.updateMatrix(),h.material.uniforms.uvTransform.value.copy(O.matrix),(u!==O||f!==O.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,u=O,f=O.version,m=n.toneMapping),h.layers.enableAll(),I.unshift(h,h.geometry,h.material,0,0,null))}function p(I,M){I.getRGB(el,wh(n)),i.buffers.color.setClear(el.r,el.g,el.b,M,o)}function S(){d!==void 0&&(d.geometry.dispose(),d.material.dispose()),h!==void 0&&(h.geometry.dispose(),h.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(I,M=1){a.set(I),c=M,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(I){c=I,p(a,c)},render:b,addToRenderList:v,dispose:S}}function wv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(_,F,W,X,Z){let te=!1,q=u(X,W,F);r!==q&&(r=q,h(r.object)),te=m(_,X,W,Z),te&&l(_,X,W,Z),Z!==null&&e.update(Z,n.ELEMENT_ARRAY_BUFFER),(te||o)&&(o=!1,M(_,F,W,X),Z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function c(){return n.createVertexArray()}function h(_){return n.bindVertexArray(_)}function d(_){return n.deleteVertexArray(_)}function u(_,F,W){let X=W.wireframe===!0,Z=i[_.id];Z===void 0&&(Z={},i[_.id]=Z);let te=Z[F.id];te===void 0&&(te={},Z[F.id]=te);let q=te[X];return q===void 0&&(q=f(c()),te[X]=q),q}function f(_){let F=[],W=[],X=[];for(let Z=0;Z<t;Z++)F[Z]=0,W[Z]=0,X[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:W,attributeDivisors:X,object:_,attributes:{},index:null}}function m(_,F,W,X){let Z=r.attributes,te=F.attributes,q=0,ue=W.getAttributes();for(let j in ue)if(ue[j].location>=0){let Ce=Z[j],De=te[j];if(De===void 0&&(j==="instanceMatrix"&&_.instanceMatrix&&(De=_.instanceMatrix),j==="instanceColor"&&_.instanceColor&&(De=_.instanceColor)),Ce===void 0||Ce.attribute!==De||De&&Ce.data!==De.data)return!0;q++}return r.attributesNum!==q||r.index!==X}function l(_,F,W,X){let Z={},te=F.attributes,q=0,ue=W.getAttributes();for(let j in ue)if(ue[j].location>=0){let Ce=te[j];Ce===void 0&&(j==="instanceMatrix"&&_.instanceMatrix&&(Ce=_.instanceMatrix),j==="instanceColor"&&_.instanceColor&&(Ce=_.instanceColor));let De={};De.attribute=Ce,Ce&&Ce.data&&(De.data=Ce.data),Z[j]=De,q++}r.attributes=Z,r.attributesNum=q,r.index=X}function b(){let _=r.newAttributes;for(let F=0,W=_.length;F<W;F++)_[F]=0}function v(_){p(_,0)}function p(_,F){let W=r.newAttributes,X=r.enabledAttributes,Z=r.attributeDivisors;W[_]=1,X[_]===0&&(n.enableVertexAttribArray(_),X[_]=1),Z[_]!==F&&(n.vertexAttribDivisor(_,F),Z[_]=F)}function S(){let _=r.newAttributes,F=r.enabledAttributes;for(let W=0,X=F.length;W<X;W++)F[W]!==_[W]&&(n.disableVertexAttribArray(W),F[W]=0)}function I(_,F,W,X,Z,te,q){q===!0?n.vertexAttribIPointer(_,F,W,Z,te):n.vertexAttribPointer(_,F,W,X,Z,te)}function M(_,F,W,X){b();let Z=X.attributes,te=W.getAttributes(),q=F.defaultAttributeValues;for(let ue in te){let j=te[ue];if(j.location>=0){let Ee=Z[ue];if(Ee===void 0&&(ue==="instanceMatrix"&&_.instanceMatrix&&(Ee=_.instanceMatrix),ue==="instanceColor"&&_.instanceColor&&(Ee=_.instanceColor)),Ee!==void 0){let Ce=Ee.normalized,De=Ee.itemSize,Ye=e.get(Ee);if(Ye===void 0)continue;let Qe=Ye.buffer,fe=Ye.type,xe=Ye.bytesPerElement,Ie=fe===n.INT||fe===n.UNSIGNED_INT||Ee.gpuType===bc;if(Ee.isInterleavedBufferAttribute){let Ue=Ee.data,ct=Ue.stride,et=Ee.offset;if(Ue.isInstancedInterleavedBuffer){for(let st=0;st<j.locationSize;st++)p(j.location+st,Ue.meshPerAttribute);_.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Ue.meshPerAttribute*Ue.count)}else for(let st=0;st<j.locationSize;st++)v(j.location+st);n.bindBuffer(n.ARRAY_BUFFER,Qe);for(let st=0;st<j.locationSize;st++)I(j.location+st,De/j.locationSize,fe,Ce,ct*xe,(et+De/j.locationSize*st)*xe,Ie)}else{if(Ee.isInstancedBufferAttribute){for(let Ue=0;Ue<j.locationSize;Ue++)p(j.location+Ue,Ee.meshPerAttribute);_.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Ee.meshPerAttribute*Ee.count)}else for(let Ue=0;Ue<j.locationSize;Ue++)v(j.location+Ue);n.bindBuffer(n.ARRAY_BUFFER,Qe);for(let Ue=0;Ue<j.locationSize;Ue++)I(j.location+Ue,De/j.locationSize,fe,Ce,De*xe,De/j.locationSize*Ue*xe,Ie)}}else if(q!==void 0){let Ce=q[ue];if(Ce!==void 0)switch(Ce.length){case 2:n.vertexAttrib2fv(j.location,Ce);break;case 3:n.vertexAttrib3fv(j.location,Ce);break;case 4:n.vertexAttrib4fv(j.location,Ce);break;default:n.vertexAttrib1fv(j.location,Ce)}}}}S()}function O(){U();for(let _ in i){let F=i[_];for(let W in F){let X=F[W];for(let Z in X)d(X[Z].object),delete X[Z];delete F[W]}delete i[_]}}function D(_){if(i[_.id]===void 0)return;let F=i[_.id];for(let W in F){let X=F[W];for(let Z in X)d(X[Z].object),delete X[Z];delete F[W]}delete i[_.id]}function N(_){for(let F in i){let W=i[F];if(W[_.id]===void 0)continue;let X=W[_.id];for(let Z in X)d(X[Z].object),delete X[Z];delete W[_.id]}}function U(){E(),o=!0,r!==s&&(r=s,h(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:E,dispose:O,releaseStatesOfGeometry:D,releaseStatesOfProgram:N,initAttributes:b,enableAttribute:v,disableUnusedAttributes:S}}function Mv(n,e,t){let i;function s(h){i=h}function r(h,d){n.drawArrays(i,h,d),t.update(d,i,1)}function o(h,d,u){u!==0&&(n.drawArraysInstanced(i,h,d,u),t.update(d,i,u))}function a(h,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,d,0,u);let m=0;for(let l=0;l<u;l++)m+=d[l];t.update(m,i,1)}function c(h,d,u,f){if(u===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let l=0;l<h.length;l++)o(h[l],d[l],f[l]);else{m.multiDrawArraysInstancedWEBGL(i,h,0,d,0,f,0,u);let l=0;for(let b=0;b<u;b++)l+=d[b]*f[b];t.update(l,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Sv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let N=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(N){return!(N!==Ti&&i.convert(N)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(N){let U=N===Jr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(N!==qi&&i.convert(N)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==Ei&&!U)}function c(N){if(N==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",d=c(h);d!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",d,"instead."),h=d);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),l=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),I=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),O=l>0,D=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:l,maxTextureSize:b,maxCubemapSize:v,maxAttributes:p,maxVertexUniforms:S,maxVaryings:I,maxFragmentUniforms:M,vertexTextures:O,maxSamples:D}}function Ev(n){let e=this,t=null,i=0,s=!1,r=!1,o=new ni,a=new wt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let m=u.length!==0||f||i!==0||s;return s=f,i=u.length,m},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=d(u,f,0)},this.setState=function(u,f,m){let l=u.clippingPlanes,b=u.clipIntersection,v=u.clipShadows,p=n.get(u);if(!s||l===null||l.length===0||r&&!v)r?d(null):h();else{let S=r?0:i,I=S*4,M=p.clippingState||null;c.value=M,M=d(l,f,I,m);for(let O=0;O!==I;++O)M[O]=t[O];p.clippingState=M,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=S}};function h(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(u,f,m,l){let b=u!==null?u.length:0,v=null;if(b!==0){if(v=c.value,l!==!0||v===null){let p=m+b*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(v===null||v.length<p)&&(v=new Float32Array(p));for(let I=0,M=m;I!==b;++I,M+=4)o.copy(u[I]).applyMatrix4(S,a),o.normal.toArray(v,M),v[M+3]=o.constant}c.value=v,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,v}}function Tv(n){let e=new WeakMap;function t(o,a){return a===xc?o.mapping=lr:a===yc&&(o.mapping=hr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===xc||a===yc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let h=new Ya(c.height);return h.fromEquirectangularTexture(n,o),e.set(o,h),o.addEventListener("dispose",s),t(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var jr=4,Iu=[.125,.215,.35,.446,.526,.582],xr=20,Th=new us,Pu=new yt,Ah=null,Ch=0,Rh=0,Ih=!1,vr=(1+Math.sqrt(5))/2,Kr=1/vr,Lu=[new K(-vr,Kr,0),new K(vr,Kr,0),new K(-Kr,0,vr),new K(Kr,0,vr),new K(0,vr,-Kr),new K(0,vr,Kr),new K(-1,1,-1),new K(1,1,-1),new K(-1,1,1),new K(1,1,1)],Ns=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Ah=this._renderer.getRenderTarget(),Ch=this._renderer.getActiveCubeFace(),Rh=this._renderer.getActiveMipmapLevel(),Ih=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Du(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ah,Ch,Rh),this._renderer.xr.enabled=Ih,e.scissorTest=!1,tl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===lr||e.mapping===hr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ah=this._renderer.getRenderTarget(),Ch=this._renderer.getActiveCubeFace(),Rh=this._renderer.getActiveMipmapLevel(),Ih=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Fi,minFilter:Fi,generateMipmaps:!1,type:Jr,format:Ti,colorSpace:bi,depthBuffer:!1},s=ku(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ku(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Av(r)),this._blurMaterial=Cv(r,e,t)}return s}_compileMaterial(e){let t=new Qt(this._lodPlanes[0],e);this._renderer.compile(t,Th)}_sceneToCubeUV(e,t,i,s){let a=new Rn(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(Pu),d.toneMapping=pi,d.autoClear=!1;let m=new Mi({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1}),l=new Qt(new Gr,m),b=!1,v=e.background;v?v.isColor&&(m.color.copy(v),e.background=null,b=!0):(m.color.copy(Pu),b=!0);for(let p=0;p<6;p++){let S=p%3;S===0?(a.up.set(0,c[p],0),a.lookAt(h[p],0,0)):S===1?(a.up.set(0,0,c[p]),a.lookAt(0,h[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,h[p]));let I=this._cubeSize;tl(s,S*I,p>2?I:0,I,I),d.setRenderTarget(s),b&&d.render(l,a),d.render(e,a)}l.geometry.dispose(),l.material.dispose(),d.toneMapping=f,d.autoClear=u,e.background=v}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===lr||e.mapping===hr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Du());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Qt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;tl(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Th)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Lu[(s-r-1)%Lu.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,u=new Qt(this._lodPlanes[s],h),f=h.uniforms,m=this._sizeLods[i]-1,l=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*xr-1),b=r/l,v=isFinite(r)?1+Math.floor(d*b):xr;v>xr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${xr}`);let p=[],S=0;for(let N=0;N<xr;++N){let U=N/b,E=Math.exp(-U*U/2);p.push(E),N===0?S+=E:N<v&&(S+=2*E)}for(let N=0;N<p.length;N++)p[N]=p[N]/S;f.envMap.value=e.texture,f.samples.value=v,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:I}=this;f.dTheta.value=l,f.mipInt.value=I-i;let M=this._sizeLods[s],O=3*M*(s>I-jr?s-I+jr:0),D=4*(this._cubeSize-M);tl(t,O,D,3*M,2*M),c.setRenderTarget(t),c.render(u,Th)}};function Av(n){let e=[],t=[],i=[],s=n,r=n-jr+1+Iu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-jr?c=Iu[o-n+jr-1]:o===0&&(c=0),i.push(c);let h=1/(a-2),d=-h,u=1+h,f=[d,d,u,d,u,u,d,d,u,u,d,u],m=6,l=6,b=3,v=2,p=1,S=new Float32Array(b*l*m),I=new Float32Array(v*l*m),M=new Float32Array(p*l*m);for(let D=0;D<m;D++){let N=D%3*2/3-1,U=D>2?0:-1,E=[N,U,0,N+2/3,U,0,N+2/3,U+1,0,N,U,0,N+2/3,U+1,0,N,U+1,0];S.set(E,b*l*D),I.set(f,v*l*D);let _=[D,D,D,D,D,D];M.set(_,p*l*D)}let O=new Mn;O.setAttribute("position",new tn(S,b)),O.setAttribute("uv",new tn(I,v)),O.setAttribute("faceIndex",new tn(M,p)),e.push(O),s>jr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function ku(n,e,t){let i=new wi(n,e,t);return i.texture.mapping=Uo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function tl(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Cv(n,e,t){let i=new Float32Array(xr),s=new K(0,1,0);return new fi({name:"SphericalGaussianBlur",defines:{n:xr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:zh(),fragmentShader:`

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
		`,blending:fs,depthTest:!1,depthWrite:!1})}function Du(){return new fi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zh(),fragmentShader:`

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
		`,blending:fs,depthTest:!1,depthWrite:!1})}function Uu(){return new fi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fs,depthTest:!1,depthWrite:!1})}function zh(){return`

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
	`}function Rv(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,h=c===xc||c===yc,d=c===lr||c===hr;if(h||d){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Ns(n)),u=h?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let m=a.image;return h&&m&&m.height>0||d&&m&&s(m)?(t===null&&(t=new Ns(n)),u=h?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,h=6;for(let d=0;d<h;d++)a[d]!==void 0&&c++;return c===h}function r(a){let c=a.target;c.removeEventListener("dispose",r);let h=e.get(c);h!==void 0&&(e.delete(c),h.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Iv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&fr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Pv(n,e,t,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let l in f.attributes)e.remove(f.attributes[l]);f.removeEventListener("dispose",o),delete s[f.id];let m=r.get(f);m&&(e.remove(m),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let m in f)e.update(f[m],n.ARRAY_BUFFER)}function h(u){let f=[],m=u.index,l=u.attributes.position,b=0;if(m!==null){let S=m.array;b=m.version;for(let I=0,M=S.length;I<M;I+=3){let O=S[I+0],D=S[I+1],N=S[I+2];f.push(O,D,D,N,N,O)}}else if(l!==void 0){let S=l.array;b=l.version;for(let I=0,M=S.length/3-1;I<M;I+=3){let O=I+0,D=I+1,N=I+2;f.push(O,D,D,N,N,O)}}else return;let v=new(bh(f)?So:Mo)(f,1);v.version=b;let p=r.get(u);p&&e.remove(p),r.set(u,v)}function d(u){let f=r.get(u);if(f){let m=u.index;m!==null&&f.version<m.version&&h(u)}else h(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:d}}function Lv(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,m){n.drawElements(i,m,r,f*o),t.update(m,i,1)}function h(f,m,l){l!==0&&(n.drawElementsInstanced(i,m,r,f*o,l),t.update(m,i,l))}function d(f,m,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,f,0,l);let v=0;for(let p=0;p<l;p++)v+=m[p];t.update(v,i,1)}function u(f,m,l,b){if(l===0)return;let v=e.get("WEBGL_multi_draw");if(v===null)for(let p=0;p<f.length;p++)h(f[p]/o,m[p],b[p]);else{v.multiDrawElementsInstancedWEBGL(i,m,0,r,f,0,b,0,l);let p=0;for(let S=0;S<l;S++)p+=m[S]*b[S];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function kv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Dv(n,e,t){let i=new WeakMap,s=new $t;function r(o,a,c){let h=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=d!==void 0?d.length:0,f=i.get(a);if(f===void 0||f.count!==u){let E=function(){N.dispose(),i.delete(a),a.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();let m=a.morphAttributes.position!==void 0,l=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],I=0;m===!0&&(I=1),l===!0&&(I=2),b===!0&&(I=3);let M=a.attributes.position.count*I,O=1;M>e.maxTextureSize&&(O=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let D=new Float32Array(M*O*4*u),N=new wo(D,M,O,u);N.type=Ei,N.needsUpdate=!0;let U=I*4;for(let _=0;_<u;_++){let F=v[_],W=p[_],X=S[_],Z=M*O*4*_;for(let te=0;te<F.count;te++){let q=te*U;m===!0&&(s.fromBufferAttribute(F,te),D[Z+q+0]=s.x,D[Z+q+1]=s.y,D[Z+q+2]=s.z,D[Z+q+3]=0),l===!0&&(s.fromBufferAttribute(W,te),D[Z+q+4]=s.x,D[Z+q+5]=s.y,D[Z+q+6]=s.z,D[Z+q+7]=0),b===!0&&(s.fromBufferAttribute(X,te),D[Z+q+8]=s.x,D[Z+q+9]=s.y,D[Z+q+10]=s.z,D[Z+q+11]=X.itemSize===4?s.w:1)}}f={count:u,texture:N,size:new At(M,O)},i.set(a,f),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let b=0;b<h.length;b++)m+=h[b];let l=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",l),c.getUniforms().setValue(n,"morphTargetInfluences",h)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Uv(n,e,t,i){let s=new WeakMap;function r(c){let h=i.render.frame,d=c.geometry,u=e.get(c,d);if(s.get(u)!==h&&(e.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return u}function o(){s=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}var ef=new ui,Nu=new Co(1,1),tf=new wo,nf=new qa,sf=new To,Fu=[],Ou=[],Bu=new Float32Array(16),zu=new Float32Array(9),Vu=new Float32Array(4);function to(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Fu[s];if(r===void 0&&(r=new Float32Array(s),Fu[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Sn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function En(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function il(n,e){let t=Ou[e];t===void 0&&(t=new Int32Array(e),Ou[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Nv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Fv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;n.uniform2fv(this.addr,e),En(t,e)}}function Ov(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Sn(t,e))return;n.uniform3fv(this.addr,e),En(t,e)}}function Bv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;n.uniform4fv(this.addr,e),En(t,e)}}function zv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Sn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),En(t,e)}else{if(Sn(t,i))return;Vu.set(i),n.uniformMatrix2fv(this.addr,!1,Vu),En(t,i)}}function Vv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Sn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),En(t,e)}else{if(Sn(t,i))return;zu.set(i),n.uniformMatrix3fv(this.addr,!1,zu),En(t,i)}}function Hv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Sn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),En(t,e)}else{if(Sn(t,i))return;Bu.set(i),n.uniformMatrix4fv(this.addr,!1,Bu),En(t,i)}}function Gv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Wv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;n.uniform2iv(this.addr,e),En(t,e)}}function Xv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Sn(t,e))return;n.uniform3iv(this.addr,e),En(t,e)}}function qv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;n.uniform4iv(this.addr,e),En(t,e)}}function $v(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Yv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;n.uniform2uiv(this.addr,e),En(t,e)}}function Zv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Sn(t,e))return;n.uniform3uiv(this.addr,e),En(t,e)}}function Jv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;n.uniform4uiv(this.addr,e),En(t,e)}}function Kv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Nu.compareFunction=vh,r=Nu):r=ef,t.setTexture2D(e||r,s)}function jv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||nf,s)}function Qv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||sf,s)}function ex(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||tf,s)}function tx(n){switch(n){case 5126:return Nv;case 35664:return Fv;case 35665:return Ov;case 35666:return Bv;case 35674:return zv;case 35675:return Vv;case 35676:return Hv;case 5124:case 35670:return Gv;case 35667:case 35671:return Wv;case 35668:case 35672:return Xv;case 35669:case 35673:return qv;case 5125:return $v;case 36294:return Yv;case 36295:return Zv;case 36296:return Jv;case 35678:case 36198:case 36298:case 36306:case 35682:return Kv;case 35679:case 36299:case 36307:return jv;case 35680:case 36300:case 36308:case 36293:return Qv;case 36289:case 36303:case 36311:case 36292:return ex}}function nx(n,e){n.uniform1fv(this.addr,e)}function ix(n,e){let t=to(e,this.size,2);n.uniform2fv(this.addr,t)}function sx(n,e){let t=to(e,this.size,3);n.uniform3fv(this.addr,t)}function rx(n,e){let t=to(e,this.size,4);n.uniform4fv(this.addr,t)}function ox(n,e){let t=to(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function ax(n,e){let t=to(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function cx(n,e){let t=to(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function lx(n,e){n.uniform1iv(this.addr,e)}function hx(n,e){n.uniform2iv(this.addr,e)}function dx(n,e){n.uniform3iv(this.addr,e)}function ux(n,e){n.uniform4iv(this.addr,e)}function fx(n,e){n.uniform1uiv(this.addr,e)}function px(n,e){n.uniform2uiv(this.addr,e)}function mx(n,e){n.uniform3uiv(this.addr,e)}function gx(n,e){n.uniform4uiv(this.addr,e)}function vx(n,e,t){let i=this.cache,s=e.length,r=il(t,s);Sn(i,r)||(n.uniform1iv(this.addr,r),En(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||ef,r[o])}function xx(n,e,t){let i=this.cache,s=e.length,r=il(t,s);Sn(i,r)||(n.uniform1iv(this.addr,r),En(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||nf,r[o])}function yx(n,e,t){let i=this.cache,s=e.length,r=il(t,s);Sn(i,r)||(n.uniform1iv(this.addr,r),En(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||sf,r[o])}function _x(n,e,t){let i=this.cache,s=e.length,r=il(t,s);Sn(i,r)||(n.uniform1iv(this.addr,r),En(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||tf,r[o])}function bx(n){switch(n){case 5126:return nx;case 35664:return ix;case 35665:return sx;case 35666:return rx;case 35674:return ox;case 35675:return ax;case 35676:return cx;case 5124:case 35670:return lx;case 35667:case 35671:return hx;case 35668:case 35672:return dx;case 35669:case 35673:return ux;case 5125:return fx;case 36294:return px;case 36295:return mx;case 36296:return gx;case 35678:case 36198:case 36298:case 36306:case 35682:return vx;case 35679:case 36299:case 36307:return xx;case 35680:case 36300:case 36308:case 36293:return yx;case 36289:case 36303:case 36311:case 36292:return _x}}var Lh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=tx(t.type)}},kh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=bx(t.type)}},Dh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Ph=/(\w+)(\])?(\[|\.)?/g;function Hu(n,e){n.seq.push(e),n.map[e.id]=e}function wx(n,e,t){let i=n.name,s=i.length;for(Ph.lastIndex=0;;){let r=Ph.exec(i),o=Ph.lastIndex,a=r[1],c=r[2]==="]",h=r[3];if(c&&(a=a|0),h===void 0||h==="["&&o+2===s){Hu(t,h===void 0?new Lh(a,n,e):new kh(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Dh(a),Hu(t,u)),t=u}}}var Qr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);wx(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Gu(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Mx=37297,Sx=0;function Ex(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Wu=new wt;function Tx(n){Lt._getMatrix(Wu,Lt.workingColorSpace,n);let e=`mat3( ${Wu.elements.map(t=>t.toFixed(4))} )`;switch(Lt.getTransfer(n)){case xo:return[e,"LinearTransferOETF"];case qt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Xu(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Ex(n.getShaderSource(e),o)}else return s}function Ax(n,e){let t=Tx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Cx(n,e){let t;switch(e){case au:t="Linear";break;case cu:t="Reinhard";break;case lu:t="Cineon";break;case Yr:t="ACESFilmic";break;case du:t="AgX";break;case uu:t="Neutral";break;case hu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var nl=new K;function Rx(){Lt.getLuminanceCoefficients(nl);let n=nl.x.toFixed(4),e=nl.y.toFixed(4),t=nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ix(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qo).join(`
`)}function Px(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Lx(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function qo(n){return n!==""}function qu(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function $u(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var kx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uh(n){return n.replace(kx,Ux)}var Dx=new Map;function Ux(n,e){let t=Et[e];if(t===void 0){let i=Dx.get(e);if(i!==void 0)t=Et[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Uh(t)}var Nx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yu(n){return n.replace(Nx,Fx)}function Fx(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zu(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Ox(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===th?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===$r?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Xi&&(e="SHADOWMAP_TYPE_VSM"),e}function Bx(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case lr:case hr:e="ENVMAP_TYPE_CUBE";break;case Uo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function zx(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case hr:e="ENVMAP_MODE_REFRACTION";break}return e}function Vx(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case rh:e="ENVMAP_BLENDING_MULTIPLY";break;case ru:e="ENVMAP_BLENDING_MIX";break;case ou:e="ENVMAP_BLENDING_ADD";break}return e}function Hx(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function Gx(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Ox(t),h=Bx(t),d=zx(t),u=Vx(t),f=Hx(t),m=Ix(t),l=Px(r),b=s.createProgram(),v,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,l].filter(qo).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,l].filter(qo).join(`
`),p.length>0&&(p+=`
`)):(v=[Zu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,l,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qo).join(`
`),p=[Zu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,l,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pi?"#define TONE_MAPPING":"",t.toneMapping!==pi?Et.tonemapping_pars_fragment:"",t.toneMapping!==pi?Cx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Et.colorspace_pars_fragment,Ax("linearToOutputTexel",t.outputColorSpace),Rx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qo).join(`
`)),o=Uh(o),o=qu(o,t),o=$u(o,t),a=Uh(a),a=qu(a,t),a=$u(a,t),o=Yu(o),a=Yu(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,v=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===xh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let I=S+v+o,M=S+p+a,O=Gu(s,s.VERTEX_SHADER,I),D=Gu(s,s.FRAGMENT_SHADER,M);s.attachShader(b,O),s.attachShader(b,D),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function N(F){if(n.debug.checkShaderErrors){let W=s.getProgramInfoLog(b).trim(),X=s.getShaderInfoLog(O).trim(),Z=s.getShaderInfoLog(D).trim(),te=!0,q=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(te=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,b,O,D);else{let ue=Xu(s,O,"vertex"),j=Xu(s,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+W+`
`+ue+`
`+j)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(X===""||Z==="")&&(q=!1);q&&(F.diagnostics={runnable:te,programLog:W,vertexShader:{log:X,prefix:v},fragmentShader:{log:Z,prefix:p}})}s.deleteShader(O),s.deleteShader(D),U=new Qr(s,b),E=Lx(s,b)}let U;this.getUniforms=function(){return U===void 0&&N(this),U};let E;this.getAttributes=function(){return E===void 0&&N(this),E};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(b,Mx)),_},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Sx++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=O,this.fragmentShader=D,this}var Wx=0,Nh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Fh(e),t.set(e,i)),i}},Fh=class{constructor(e){this.id=Wx++,this.code=e,this.usedTimes=0}};function Xx(n,e,t,i,s,r,o){let a=new Hr,c=new Nh,h=new Set,d=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,l={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(E){return h.add(E),E===0?"uv":`uv${E}`}function v(E,_,F,W,X){let Z=W.fog,te=X.geometry,q=E.isMeshStandardMaterial?W.environment:null,ue=(E.isMeshStandardMaterial?t:e).get(E.envMap||q),j=ue&&ue.mapping===Uo?ue.image.height:null,Ee=l[E.type];E.precision!==null&&(m=s.getMaxPrecision(E.precision),m!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",m,"instead."));let Ce=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,De=Ce!==void 0?Ce.length:0,Ye=0;te.morphAttributes.position!==void 0&&(Ye=1),te.morphAttributes.normal!==void 0&&(Ye=2),te.morphAttributes.color!==void 0&&(Ye=3);let Qe,fe,xe,Ie;if(Ee){let _t=ti[Ee];Qe=_t.vertexShader,fe=_t.fragmentShader}else Qe=E.vertexShader,fe=E.fragmentShader,c.update(E),xe=c.getVertexShaderID(E),Ie=c.getFragmentShaderID(E);let Ue=n.getRenderTarget(),ct=n.state.buffers.depth.getReversed(),et=X.isInstancedMesh===!0,st=X.isBatchedMesh===!0,re=!!E.map,ye=!!E.matcap,mt=!!ue,V=!!E.aoMap,Ct=!!E.lightMap,nt=!!E.bumpMap,z=!!E.normalMap,pe=!!E.displacementMap,Le=!!E.emissiveMap,we=!!E.metalnessMap,T=!!E.roughnessMap,w=E.anisotropy>0,H=E.clearcoat>0,le=E.dispersion>0,ee=E.iridescence>0,oe=E.sheen>0,Ze=E.transmission>0,Ne=w&&!!E.anisotropyMap,Oe=H&&!!E.clearcoatMap,gt=H&&!!E.clearcoatNormalMap,Re=H&&!!E.clearcoatRoughnessMap,Je=ee&&!!E.iridescenceMap,ce=ee&&!!E.iridescenceThicknessMap,Se=oe&&!!E.sheenColorMap,de=oe&&!!E.sheenRoughnessMap,qe=!!E.specularMap,Me=!!E.specularColorMap,lt=!!E.specularIntensityMap,B=Ze&&!!E.transmissionMap,_e=Ze&&!!E.thicknessMap,se=!!E.gradientMap,ge=!!E.alphaMap,Be=E.alphaTest>0,Ge=!!E.alphaHash,ft=!!E.extensions,Ft=pi;E.toneMapped&&(Ue===null||Ue.isXRRenderTarget===!0)&&(Ft=n.toneMapping);let Yt={shaderID:Ee,shaderType:E.type,shaderName:E.name,vertexShader:Qe,fragmentShader:fe,defines:E.defines,customVertexShaderID:xe,customFragmentShaderID:Ie,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:m,batching:st,batchingColor:st&&X._colorsTexture!==null,instancing:et,instancingColor:et&&X.instanceColor!==null,instancingMorph:et&&X.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Ue===null?n.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:bi,alphaToCoverage:!!E.alphaToCoverage,map:re,matcap:ye,envMap:mt,envMapMode:mt&&ue.mapping,envMapCubeUVHeight:j,aoMap:V,lightMap:Ct,bumpMap:nt,normalMap:z,displacementMap:f&&pe,emissiveMap:Le,normalMapObjectSpace:z&&E.normalMapType===gu,normalMapTangentSpace:z&&E.normalMapType===Qc,metalnessMap:we,roughnessMap:T,anisotropy:w,anisotropyMap:Ne,clearcoat:H,clearcoatMap:Oe,clearcoatNormalMap:gt,clearcoatRoughnessMap:Re,dispersion:le,iridescence:ee,iridescenceMap:Je,iridescenceThicknessMap:ce,sheen:oe,sheenColorMap:Se,sheenRoughnessMap:de,specularMap:qe,specularColorMap:Me,specularIntensityMap:lt,transmission:Ze,transmissionMap:B,thicknessMap:_e,gradientMap:se,opaque:E.transparent===!1&&E.blending===Qs&&E.alphaToCoverage===!1,alphaMap:ge,alphaTest:Be,alphaHash:Ge,combine:E.combine,mapUv:re&&b(E.map.channel),aoMapUv:V&&b(E.aoMap.channel),lightMapUv:Ct&&b(E.lightMap.channel),bumpMapUv:nt&&b(E.bumpMap.channel),normalMapUv:z&&b(E.normalMap.channel),displacementMapUv:pe&&b(E.displacementMap.channel),emissiveMapUv:Le&&b(E.emissiveMap.channel),metalnessMapUv:we&&b(E.metalnessMap.channel),roughnessMapUv:T&&b(E.roughnessMap.channel),anisotropyMapUv:Ne&&b(E.anisotropyMap.channel),clearcoatMapUv:Oe&&b(E.clearcoatMap.channel),clearcoatNormalMapUv:gt&&b(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&b(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Je&&b(E.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&b(E.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&b(E.sheenColorMap.channel),sheenRoughnessMapUv:de&&b(E.sheenRoughnessMap.channel),specularMapUv:qe&&b(E.specularMap.channel),specularColorMapUv:Me&&b(E.specularColorMap.channel),specularIntensityMapUv:lt&&b(E.specularIntensityMap.channel),transmissionMapUv:B&&b(E.transmissionMap.channel),thicknessMapUv:_e&&b(E.thicknessMap.channel),alphaMapUv:ge&&b(E.alphaMap.channel),vertexTangents:!!te.attributes.tangent&&(z||w),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!te.attributes.uv&&(re||ge),fog:!!Z,useFog:E.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ct,skinning:X.isSkinnedMesh===!0,morphTargets:te.morphAttributes.position!==void 0,morphNormals:te.morphAttributes.normal!==void 0,morphColors:te.morphAttributes.color!==void 0,morphTargetsCount:De,morphTextureStride:Ye,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ft,decodeVideoTexture:re&&E.map.isVideoTexture===!0&&Lt.getTransfer(E.map.colorSpace)===qt,decodeVideoTextureEmissive:Le&&E.emissiveMap.isVideoTexture===!0&&Lt.getTransfer(E.emissiveMap.colorSpace)===qt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Pn,flipSided:E.side===gn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:ft&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ft&&E.extensions.multiDraw===!0||st)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Yt.vertexUv1s=h.has(1),Yt.vertexUv2s=h.has(2),Yt.vertexUv3s=h.has(3),h.clear(),Yt}function p(E){let _=[];if(E.shaderID?_.push(E.shaderID):(_.push(E.customVertexShaderID),_.push(E.customFragmentShaderID)),E.defines!==void 0)for(let F in E.defines)_.push(F),_.push(E.defines[F]);return E.isRawShaderMaterial===!1&&(S(_,E),I(_,E),_.push(n.outputColorSpace)),_.push(E.customProgramCacheKey),_.join()}function S(E,_){E.push(_.precision),E.push(_.outputColorSpace),E.push(_.envMapMode),E.push(_.envMapCubeUVHeight),E.push(_.mapUv),E.push(_.alphaMapUv),E.push(_.lightMapUv),E.push(_.aoMapUv),E.push(_.bumpMapUv),E.push(_.normalMapUv),E.push(_.displacementMapUv),E.push(_.emissiveMapUv),E.push(_.metalnessMapUv),E.push(_.roughnessMapUv),E.push(_.anisotropyMapUv),E.push(_.clearcoatMapUv),E.push(_.clearcoatNormalMapUv),E.push(_.clearcoatRoughnessMapUv),E.push(_.iridescenceMapUv),E.push(_.iridescenceThicknessMapUv),E.push(_.sheenColorMapUv),E.push(_.sheenRoughnessMapUv),E.push(_.specularMapUv),E.push(_.specularColorMapUv),E.push(_.specularIntensityMapUv),E.push(_.transmissionMapUv),E.push(_.thicknessMapUv),E.push(_.combine),E.push(_.fogExp2),E.push(_.sizeAttenuation),E.push(_.morphTargetsCount),E.push(_.morphAttributeCount),E.push(_.numDirLights),E.push(_.numPointLights),E.push(_.numSpotLights),E.push(_.numSpotLightMaps),E.push(_.numHemiLights),E.push(_.numRectAreaLights),E.push(_.numDirLightShadows),E.push(_.numPointLightShadows),E.push(_.numSpotLightShadows),E.push(_.numSpotLightShadowsWithMaps),E.push(_.numLightProbes),E.push(_.shadowMapType),E.push(_.toneMapping),E.push(_.numClippingPlanes),E.push(_.numClipIntersection),E.push(_.depthPacking)}function I(E,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),E.push(a.mask)}function M(E){let _=l[E.type],F;if(_){let W=ti[_];F=Xo.clone(W.uniforms)}else F=E.uniforms;return F}function O(E,_){let F;for(let W=0,X=d.length;W<X;W++){let Z=d[W];if(Z.cacheKey===_){F=Z,++F.usedTimes;break}}return F===void 0&&(F=new Gx(n,_,E,r),d.push(F)),F}function D(E){if(--E.usedTimes===0){let _=d.indexOf(E);d[_]=d[d.length-1],d.pop(),E.destroy()}}function N(E){c.remove(E)}function U(){c.dispose()}return{getParameters:v,getProgramCacheKey:p,getUniforms:M,acquireProgram:O,releaseProgram:D,releaseShaderCache:N,programs:d,dispose:U}}function qx(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function $x(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Ju(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ku(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,f,m,l,b,v){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:m,groupOrder:l,renderOrder:u.renderOrder,z:b,group:v},n[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=m,p.groupOrder=l,p.renderOrder=u.renderOrder,p.z=b,p.group=v),e++,p}function a(u,f,m,l,b,v){let p=o(u,f,m,l,b,v);m.transmission>0?i.push(p):m.transparent===!0?s.push(p):t.push(p)}function c(u,f,m,l,b,v){let p=o(u,f,m,l,b,v);m.transmission>0?i.unshift(p):m.transparent===!0?s.unshift(p):t.unshift(p)}function h(u,f){t.length>1&&t.sort(u||$x),i.length>1&&i.sort(f||Ju),s.length>1&&s.sort(f||Ju)}function d(){for(let u=e,f=n.length;u<f;u++){let m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:d,sort:h}}function Yx(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Ku,n.set(i,[o])):s>=r.length?(o=new Ku,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Zx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new K,color:new yt};break;case"SpotLight":t={position:new K,direction:new K,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new K,color:new yt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new K,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":t={color:new yt,position:new K,halfWidth:new K,halfHeight:new K};break}return n[e.id]=t,t}}}function Jx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Kx=0;function jx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Qx(n){let e=new Zx,t=Jx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new K);let s=new K,r=new It,o=new It;function a(h){let d=0,u=0,f=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let m=0,l=0,b=0,v=0,p=0,S=0,I=0,M=0,O=0,D=0,N=0;h.sort(jx);for(let E=0,_=h.length;E<_;E++){let F=h[E],W=F.color,X=F.intensity,Z=F.distance,te=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)d+=W.r*X,u+=W.g*X,f+=W.b*X;else if(F.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(F.sh.coefficients[q],X);N++}else if(F.isDirectionalLight){let q=e.get(F);if(q.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let ue=F.shadow,j=t.get(F);j.shadowIntensity=ue.intensity,j.shadowBias=ue.bias,j.shadowNormalBias=ue.normalBias,j.shadowRadius=ue.radius,j.shadowMapSize=ue.mapSize,i.directionalShadow[m]=j,i.directionalShadowMap[m]=te,i.directionalShadowMatrix[m]=F.shadow.matrix,S++}i.directional[m]=q,m++}else if(F.isSpotLight){let q=e.get(F);q.position.setFromMatrixPosition(F.matrixWorld),q.color.copy(W).multiplyScalar(X),q.distance=Z,q.coneCos=Math.cos(F.angle),q.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),q.decay=F.decay,i.spot[b]=q;let ue=F.shadow;if(F.map&&(i.spotLightMap[O]=F.map,O++,ue.updateMatrices(F),F.castShadow&&D++),i.spotLightMatrix[b]=ue.matrix,F.castShadow){let j=t.get(F);j.shadowIntensity=ue.intensity,j.shadowBias=ue.bias,j.shadowNormalBias=ue.normalBias,j.shadowRadius=ue.radius,j.shadowMapSize=ue.mapSize,i.spotShadow[b]=j,i.spotShadowMap[b]=te,M++}b++}else if(F.isRectAreaLight){let q=e.get(F);q.color.copy(W).multiplyScalar(X),q.halfWidth.set(F.width*.5,0,0),q.halfHeight.set(0,F.height*.5,0),i.rectArea[v]=q,v++}else if(F.isPointLight){let q=e.get(F);if(q.color.copy(F.color).multiplyScalar(F.intensity),q.distance=F.distance,q.decay=F.decay,F.castShadow){let ue=F.shadow,j=t.get(F);j.shadowIntensity=ue.intensity,j.shadowBias=ue.bias,j.shadowNormalBias=ue.normalBias,j.shadowRadius=ue.radius,j.shadowMapSize=ue.mapSize,j.shadowCameraNear=ue.camera.near,j.shadowCameraFar=ue.camera.far,i.pointShadow[l]=j,i.pointShadowMap[l]=te,i.pointShadowMatrix[l]=F.shadow.matrix,I++}i.point[l]=q,l++}else if(F.isHemisphereLight){let q=e.get(F);q.skyColor.copy(F.color).multiplyScalar(X),q.groundColor.copy(F.groundColor).multiplyScalar(X),i.hemi[p]=q,p++}}v>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=$e.LTC_FLOAT_1,i.rectAreaLTC2=$e.LTC_FLOAT_2):(i.rectAreaLTC1=$e.LTC_HALF_1,i.rectAreaLTC2=$e.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=u,i.ambient[2]=f;let U=i.hash;(U.directionalLength!==m||U.pointLength!==l||U.spotLength!==b||U.rectAreaLength!==v||U.hemiLength!==p||U.numDirectionalShadows!==S||U.numPointShadows!==I||U.numSpotShadows!==M||U.numSpotMaps!==O||U.numLightProbes!==N)&&(i.directional.length=m,i.spot.length=b,i.rectArea.length=v,i.point.length=l,i.hemi.length=p,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=I,i.pointShadowMap.length=I,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=I,i.spotLightMatrix.length=M+O-D,i.spotLightMap.length=O,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=N,U.directionalLength=m,U.pointLength=l,U.spotLength=b,U.rectAreaLength=v,U.hemiLength=p,U.numDirectionalShadows=S,U.numPointShadows=I,U.numSpotShadows=M,U.numSpotMaps=O,U.numLightProbes=N,i.version=Kx++)}function c(h,d){let u=0,f=0,m=0,l=0,b=0,v=d.matrixWorldInverse;for(let p=0,S=h.length;p<S;p++){let I=h[p];if(I.isDirectionalLight){let M=i.directional[u];M.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(v),u++}else if(I.isSpotLight){let M=i.spot[m];M.position.setFromMatrixPosition(I.matrixWorld),M.position.applyMatrix4(v),M.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(v),m++}else if(I.isRectAreaLight){let M=i.rectArea[l];M.position.setFromMatrixPosition(I.matrixWorld),M.position.applyMatrix4(v),o.identity(),r.copy(I.matrixWorld),r.premultiply(v),o.extractRotation(r),M.halfWidth.set(I.width*.5,0,0),M.halfHeight.set(0,I.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),l++}else if(I.isPointLight){let M=i.point[f];M.position.setFromMatrixPosition(I.matrixWorld),M.position.applyMatrix4(v),f++}else if(I.isHemisphereLight){let M=i.hemi[b];M.direction.setFromMatrixPosition(I.matrixWorld),M.direction.transformDirection(v),b++}}}return{setup:a,setupView:c,state:i}}function ju(n){let e=new Qx(n),t=[],i=[];function s(d){h.camera=d,t.length=0,i.length=0}function r(d){t.push(d)}function o(d){i.push(d)}function a(){e.setup(t)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function e0(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new ju(n),e.set(s,[a])):r>=o.length?(a=new ju(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var t0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n0=`uniform sampler2D shadow_pass;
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
}`;function i0(n,e,t){let i=new Wr,s=new At,r=new At,o=new $t,a=new qr({depthPacking:mu}),c=new Qa,h={},d=t.maxTextureSize,u={[di]:gn,[gn]:di,[Pn]:Pn},f=new fi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:t0,fragmentShader:n0}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let l=new Mn;l.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Qt(l,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=th;let p=this.type;this.render=function(D,N,U){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||D.length===0)return;let E=n.getRenderTarget(),_=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),W=n.state;W.setBlending(fs),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let X=p!==Xi&&this.type===Xi,Z=p===Xi&&this.type!==Xi;for(let te=0,q=D.length;te<q;te++){let ue=D[te],j=ue.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",ue,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let Ee=j.getFrameExtents();if(s.multiply(Ee),r.copy(j.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/Ee.x),s.x=r.x*Ee.x,j.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/Ee.y),s.y=r.y*Ee.y,j.mapSize.y=r.y)),j.map===null||X===!0||Z===!0){let De=this.type!==Xi?{minFilter:_i,magFilter:_i}:{};j.map!==null&&j.map.dispose(),j.map=new wi(s.x,s.y,De),j.map.texture.name=ue.name+".shadowMap",j.camera.updateProjectionMatrix()}n.setRenderTarget(j.map),n.clear();let Ce=j.getViewportCount();for(let De=0;De<Ce;De++){let Ye=j.getViewport(De);o.set(r.x*Ye.x,r.y*Ye.y,r.x*Ye.z,r.y*Ye.w),W.viewport(o),j.updateMatrices(ue,De),i=j.getFrustum(),M(N,U,j.camera,ue,this.type)}j.isPointLightShadow!==!0&&this.type===Xi&&S(j,U),j.needsUpdate=!1}p=this.type,v.needsUpdate=!1,n.setRenderTarget(E,_,F)};function S(D,N){let U=e.update(b);f.defines.VSM_SAMPLES!==D.blurSamples&&(f.defines.VSM_SAMPLES=D.blurSamples,m.defines.VSM_SAMPLES=D.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new wi(s.x,s.y)),f.uniforms.shadow_pass.value=D.map.texture,f.uniforms.resolution.value=D.mapSize,f.uniforms.radius.value=D.radius,n.setRenderTarget(D.mapPass),n.clear(),n.renderBufferDirect(N,null,U,f,b,null),m.uniforms.shadow_pass.value=D.mapPass.texture,m.uniforms.resolution.value=D.mapSize,m.uniforms.radius.value=D.radius,n.setRenderTarget(D.map),n.clear(),n.renderBufferDirect(N,null,U,m,b,null)}function I(D,N,U,E){let _=null,F=U.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(F!==void 0)_=F;else if(_=U.isPointLight===!0?c:a,n.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0){let W=_.uuid,X=N.uuid,Z=h[W];Z===void 0&&(Z={},h[W]=Z);let te=Z[X];te===void 0&&(te=_.clone(),Z[X]=te,N.addEventListener("dispose",O)),_=te}if(_.visible=N.visible,_.wireframe=N.wireframe,E===Xi?_.side=N.shadowSide!==null?N.shadowSide:N.side:_.side=N.shadowSide!==null?N.shadowSide:u[N.side],_.alphaMap=N.alphaMap,_.alphaTest=N.alphaTest,_.map=N.map,_.clipShadows=N.clipShadows,_.clippingPlanes=N.clippingPlanes,_.clipIntersection=N.clipIntersection,_.displacementMap=N.displacementMap,_.displacementScale=N.displacementScale,_.displacementBias=N.displacementBias,_.wireframeLinewidth=N.wireframeLinewidth,_.linewidth=N.linewidth,U.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let W=n.properties.get(_);W.light=U}return _}function M(D,N,U,E,_){if(D.visible===!1)return;if(D.layers.test(N.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&_===Xi)&&(!D.frustumCulled||i.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,D.matrixWorld);let X=e.update(D),Z=D.material;if(Array.isArray(Z)){let te=X.groups;for(let q=0,ue=te.length;q<ue;q++){let j=te[q],Ee=Z[j.materialIndex];if(Ee&&Ee.visible){let Ce=I(D,Ee,E,_);D.onBeforeShadow(n,D,N,U,X,Ce,j),n.renderBufferDirect(U,null,X,Ce,D,j),D.onAfterShadow(n,D,N,U,X,Ce,j)}}}else if(Z.visible){let te=I(D,Z,E,_);D.onBeforeShadow(n,D,N,U,X,te,null),n.renderBufferDirect(U,null,X,te,D,null),D.onAfterShadow(n,D,N,U,X,te,null)}}let W=D.children;for(let X=0,Z=W.length;X<Z;X++)M(W[X],N,U,E,_)}function O(D){D.target.removeEventListener("dispose",O);for(let U in h){let E=h[U],_=D.target.uuid;_ in E&&(E[_].dispose(),delete E[_])}}}var s0={[dc]:uc,[fc]:gc,[pc]:vc,[er]:mc,[uc]:dc,[gc]:fc,[vc]:pc,[mc]:er};function r0(n,e){function t(){let B=!1,_e=new $t,se=null,ge=new $t(0,0,0,0);return{setMask:function(Be){se!==Be&&!B&&(n.colorMask(Be,Be,Be,Be),se=Be)},setLocked:function(Be){B=Be},setClear:function(Be,Ge,ft,Ft,Yt){Yt===!0&&(Be*=Ft,Ge*=Ft,ft*=Ft),_e.set(Be,Ge,ft,Ft),ge.equals(_e)===!1&&(n.clearColor(Be,Ge,ft,Ft),ge.copy(_e))},reset:function(){B=!1,se=null,ge.set(-1,0,0,0)}}}function i(){let B=!1,_e=!1,se=null,ge=null,Be=null;return{setReversed:function(Ge){if(_e!==Ge){let ft=e.get("EXT_clip_control");_e?ft.clipControlEXT(ft.LOWER_LEFT_EXT,ft.ZERO_TO_ONE_EXT):ft.clipControlEXT(ft.LOWER_LEFT_EXT,ft.NEGATIVE_ONE_TO_ONE_EXT);let Ft=Be;Be=null,this.setClear(Ft)}_e=Ge},getReversed:function(){return _e},setTest:function(Ge){Ge?Ue(n.DEPTH_TEST):ct(n.DEPTH_TEST)},setMask:function(Ge){se!==Ge&&!B&&(n.depthMask(Ge),se=Ge)},setFunc:function(Ge){if(_e&&(Ge=s0[Ge]),ge!==Ge){switch(Ge){case dc:n.depthFunc(n.NEVER);break;case uc:n.depthFunc(n.ALWAYS);break;case fc:n.depthFunc(n.LESS);break;case er:n.depthFunc(n.LEQUAL);break;case pc:n.depthFunc(n.EQUAL);break;case mc:n.depthFunc(n.GEQUAL);break;case gc:n.depthFunc(n.GREATER);break;case vc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ge=Ge}},setLocked:function(Ge){B=Ge},setClear:function(Ge){Be!==Ge&&(_e&&(Ge=1-Ge),n.clearDepth(Ge),Be=Ge)},reset:function(){B=!1,se=null,ge=null,Be=null,_e=!1}}}function s(){let B=!1,_e=null,se=null,ge=null,Be=null,Ge=null,ft=null,Ft=null,Yt=null;return{setTest:function(_t){B||(_t?Ue(n.STENCIL_TEST):ct(n.STENCIL_TEST))},setMask:function(_t){_e!==_t&&!B&&(n.stencilMask(_t),_e=_t)},setFunc:function(_t,zt,Tn){(se!==_t||ge!==zt||Be!==Tn)&&(n.stencilFunc(_t,zt,Tn),se=_t,ge=zt,Be=Tn)},setOp:function(_t,zt,Tn){(Ge!==_t||ft!==zt||Ft!==Tn)&&(n.stencilOp(_t,zt,Tn),Ge=_t,ft=zt,Ft=Tn)},setLocked:function(_t){B=_t},setClear:function(_t){Yt!==_t&&(n.clearStencil(_t),Yt=_t)},reset:function(){B=!1,_e=null,se=null,ge=null,Be=null,Ge=null,ft=null,Ft=null,Yt=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,h=new WeakMap,d={},u={},f=new WeakMap,m=[],l=null,b=!1,v=null,p=null,S=null,I=null,M=null,O=null,D=null,N=new yt(0,0,0),U=0,E=!1,_=null,F=null,W=null,X=null,Z=null,te=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,ue=0,j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(j)[1]),q=ue>=1):j.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),q=ue>=2);let Ee=null,Ce={},De=n.getParameter(n.SCISSOR_BOX),Ye=n.getParameter(n.VIEWPORT),Qe=new $t().fromArray(De),fe=new $t().fromArray(Ye);function xe(B,_e,se,ge){let Be=new Uint8Array(4),Ge=n.createTexture();n.bindTexture(B,Ge),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ft=0;ft<se;ft++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(_e,0,n.RGBA,1,1,ge,0,n.RGBA,n.UNSIGNED_BYTE,Be):n.texImage2D(_e+ft,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Be);return Ge}let Ie={};Ie[n.TEXTURE_2D]=xe(n.TEXTURE_2D,n.TEXTURE_2D,1),Ie[n.TEXTURE_CUBE_MAP]=xe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ie[n.TEXTURE_2D_ARRAY]=xe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ie[n.TEXTURE_3D]=xe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Ue(n.DEPTH_TEST),o.setFunc(er),nt(!1),z(eh),Ue(n.CULL_FACE),V(fs);function Ue(B){d[B]!==!0&&(n.enable(B),d[B]=!0)}function ct(B){d[B]!==!1&&(n.disable(B),d[B]=!1)}function et(B,_e){return u[B]!==_e?(n.bindFramebuffer(B,_e),u[B]=_e,B===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=_e),B===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=_e),!0):!1}function st(B,_e){let se=m,ge=!1;if(B){se=f.get(_e),se===void 0&&(se=[],f.set(_e,se));let Be=B.textures;if(se.length!==Be.length||se[0]!==n.COLOR_ATTACHMENT0){for(let Ge=0,ft=Be.length;Ge<ft;Ge++)se[Ge]=n.COLOR_ATTACHMENT0+Ge;se.length=Be.length,ge=!0}}else se[0]!==n.BACK&&(se[0]=n.BACK,ge=!0);ge&&n.drawBuffers(se)}function re(B){return l!==B?(n.useProgram(B),l=B,!0):!1}let ye={[As]:n.FUNC_ADD,[Hd]:n.FUNC_SUBTRACT,[Gd]:n.FUNC_REVERSE_SUBTRACT};ye[Wd]=n.MIN,ye[Xd]=n.MAX;let mt={[qd]:n.ZERO,[$d]:n.ONE,[Yd]:n.SRC_COLOR,[Oa]:n.SRC_ALPHA,[eu]:n.SRC_ALPHA_SATURATE,[jd]:n.DST_COLOR,[Jd]:n.DST_ALPHA,[Zd]:n.ONE_MINUS_SRC_COLOR,[Ba]:n.ONE_MINUS_SRC_ALPHA,[Qd]:n.ONE_MINUS_DST_COLOR,[Kd]:n.ONE_MINUS_DST_ALPHA,[tu]:n.CONSTANT_COLOR,[nu]:n.ONE_MINUS_CONSTANT_COLOR,[iu]:n.CONSTANT_ALPHA,[su]:n.ONE_MINUS_CONSTANT_ALPHA};function V(B,_e,se,ge,Be,Ge,ft,Ft,Yt,_t){if(B===fs){b===!0&&(ct(n.BLEND),b=!1);return}if(b===!1&&(Ue(n.BLEND),b=!0),B!==Vd){if(B!==v||_t!==E){if((p!==As||M!==As)&&(n.blendEquation(n.FUNC_ADD),p=As,M=As),_t)switch(B){case Qs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case nh:n.blendFunc(n.ONE,n.ONE);break;case ih:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case sh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Qs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case nh:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case ih:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case sh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}S=null,I=null,O=null,D=null,N.set(0,0,0),U=0,v=B,E=_t}return}Be=Be||_e,Ge=Ge||se,ft=ft||ge,(_e!==p||Be!==M)&&(n.blendEquationSeparate(ye[_e],ye[Be]),p=_e,M=Be),(se!==S||ge!==I||Ge!==O||ft!==D)&&(n.blendFuncSeparate(mt[se],mt[ge],mt[Ge],mt[ft]),S=se,I=ge,O=Ge,D=ft),(Ft.equals(N)===!1||Yt!==U)&&(n.blendColor(Ft.r,Ft.g,Ft.b,Yt),N.copy(Ft),U=Yt),v=B,E=!1}function Ct(B,_e){B.side===Pn?ct(n.CULL_FACE):Ue(n.CULL_FACE);let se=B.side===gn;_e&&(se=!se),nt(se),B.blending===Qs&&B.transparent===!1?V(fs):V(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let ge=B.stencilWrite;a.setTest(ge),ge&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Le(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Ue(n.SAMPLE_ALPHA_TO_COVERAGE):ct(n.SAMPLE_ALPHA_TO_COVERAGE)}function nt(B){_!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),_=B)}function z(B){B!==Bd?(Ue(n.CULL_FACE),B!==F&&(B===eh?n.cullFace(n.BACK):B===zd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ct(n.CULL_FACE),F=B}function pe(B){B!==W&&(q&&n.lineWidth(B),W=B)}function Le(B,_e,se){B?(Ue(n.POLYGON_OFFSET_FILL),(X!==_e||Z!==se)&&(n.polygonOffset(_e,se),X=_e,Z=se)):ct(n.POLYGON_OFFSET_FILL)}function we(B){B?Ue(n.SCISSOR_TEST):ct(n.SCISSOR_TEST)}function T(B){B===void 0&&(B=n.TEXTURE0+te-1),Ee!==B&&(n.activeTexture(B),Ee=B)}function w(B,_e,se){se===void 0&&(Ee===null?se=n.TEXTURE0+te-1:se=Ee);let ge=Ce[se];ge===void 0&&(ge={type:void 0,texture:void 0},Ce[se]=ge),(ge.type!==B||ge.texture!==_e)&&(Ee!==se&&(n.activeTexture(se),Ee=se),n.bindTexture(B,_e||Ie[B]),ge.type=B,ge.texture=_e)}function H(){let B=Ce[Ee];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function le(){try{n.compressedTexImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ee(){try{n.compressedTexImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function oe(){try{n.texSubImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ze(){try{n.texSubImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ne(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Oe(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function gt(){try{n.texStorage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Re(){try{n.texStorage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Je(){try{n.texImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ce(){try{n.texImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Se(B){Qe.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),Qe.copy(B))}function de(B){fe.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),fe.copy(B))}function qe(B,_e){let se=h.get(_e);se===void 0&&(se=new WeakMap,h.set(_e,se));let ge=se.get(B);ge===void 0&&(ge=n.getUniformBlockIndex(_e,B.name),se.set(B,ge))}function Me(B,_e){let ge=h.get(_e).get(B);c.get(_e)!==ge&&(n.uniformBlockBinding(_e,ge,B.__bindingPointIndex),c.set(_e,ge))}function lt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},Ee=null,Ce={},u={},f=new WeakMap,m=[],l=null,b=!1,v=null,p=null,S=null,I=null,M=null,O=null,D=null,N=new yt(0,0,0),U=0,E=!1,_=null,F=null,W=null,X=null,Z=null,Qe.set(0,0,n.canvas.width,n.canvas.height),fe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Ue,disable:ct,bindFramebuffer:et,drawBuffers:st,useProgram:re,setBlending:V,setMaterial:Ct,setFlipSided:nt,setCullFace:z,setLineWidth:pe,setPolygonOffset:Le,setScissorTest:we,activeTexture:T,bindTexture:w,unbindTexture:H,compressedTexImage2D:le,compressedTexImage3D:ee,texImage2D:Je,texImage3D:ce,updateUBOMapping:qe,uniformBlockBinding:Me,texStorage2D:gt,texStorage3D:Re,texSubImage2D:oe,texSubImage3D:Ze,compressedTexSubImage2D:Ne,compressedTexSubImage3D:Oe,scissor:Se,viewport:de,reset:lt}}function o0(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new At,d=new WeakMap,u,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function l(T,w){return m?new OffscreenCanvas(T,w):_o("canvas")}function b(T,w,H){let le=1,ee=we(T);if((ee.width>H||ee.height>H)&&(le=H/Math.max(ee.width,ee.height)),le<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let oe=Math.floor(le*ee.width),Ze=Math.floor(le*ee.height);u===void 0&&(u=l(oe,Ze));let Ne=w?l(oe,Ze):u;return Ne.width=oe,Ne.height=Ze,Ne.getContext("2d").drawImage(T,0,0,oe,Ze),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+oe+"x"+Ze+")."),Ne}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),T;return T}function v(T){return T.generateMipmaps}function p(T){n.generateMipmap(T)}function S(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function I(T,w,H,le,ee=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let oe=w;if(w===n.RED&&(H===n.FLOAT&&(oe=n.R32F),H===n.HALF_FLOAT&&(oe=n.R16F),H===n.UNSIGNED_BYTE&&(oe=n.R8)),w===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(oe=n.R8UI),H===n.UNSIGNED_SHORT&&(oe=n.R16UI),H===n.UNSIGNED_INT&&(oe=n.R32UI),H===n.BYTE&&(oe=n.R8I),H===n.SHORT&&(oe=n.R16I),H===n.INT&&(oe=n.R32I)),w===n.RG&&(H===n.FLOAT&&(oe=n.RG32F),H===n.HALF_FLOAT&&(oe=n.RG16F),H===n.UNSIGNED_BYTE&&(oe=n.RG8)),w===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(oe=n.RG8UI),H===n.UNSIGNED_SHORT&&(oe=n.RG16UI),H===n.UNSIGNED_INT&&(oe=n.RG32UI),H===n.BYTE&&(oe=n.RG8I),H===n.SHORT&&(oe=n.RG16I),H===n.INT&&(oe=n.RG32I)),w===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(oe=n.RGB8UI),H===n.UNSIGNED_SHORT&&(oe=n.RGB16UI),H===n.UNSIGNED_INT&&(oe=n.RGB32UI),H===n.BYTE&&(oe=n.RGB8I),H===n.SHORT&&(oe=n.RGB16I),H===n.INT&&(oe=n.RGB32I)),w===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(oe=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(oe=n.RGBA16UI),H===n.UNSIGNED_INT&&(oe=n.RGBA32UI),H===n.BYTE&&(oe=n.RGBA8I),H===n.SHORT&&(oe=n.RGBA16I),H===n.INT&&(oe=n.RGBA32I)),w===n.RGB&&H===n.UNSIGNED_INT_5_9_9_9_REV&&(oe=n.RGB9_E5),w===n.RGBA){let Ze=ee?xo:Lt.getTransfer(le);H===n.FLOAT&&(oe=n.RGBA32F),H===n.HALF_FLOAT&&(oe=n.RGBA16F),H===n.UNSIGNED_BYTE&&(oe=Ze===qt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(oe=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(oe=n.RGB5_A1)}return(oe===n.R16F||oe===n.R32F||oe===n.RG16F||oe===n.RG32F||oe===n.RGBA16F||oe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function M(T,w){let H;return T?w===null||w===Us||w===dr?H=n.DEPTH24_STENCIL8:w===Ei?H=n.DEPTH32F_STENCIL8:w===Zr&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Us||w===dr?H=n.DEPTH_COMPONENT24:w===Ei?H=n.DEPTH_COMPONENT32F:w===Zr&&(H=n.DEPTH_COMPONENT16),H}function O(T,w){return v(T)===!0||T.isFramebufferTexture&&T.minFilter!==_i&&T.minFilter!==Fi?Math.log2(Math.max(w.width,w.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?w.mipmaps.length:1}function D(T){let w=T.target;w.removeEventListener("dispose",D),U(w),w.isVideoTexture&&d.delete(w)}function N(T){let w=T.target;w.removeEventListener("dispose",N),_(w)}function U(T){let w=i.get(T);if(w.__webglInit===void 0)return;let H=T.source,le=f.get(H);if(le){let ee=le[w.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&E(T),Object.keys(le).length===0&&f.delete(H)}i.remove(T)}function E(T){let w=i.get(T);n.deleteTexture(w.__webglTexture);let H=T.source,le=f.get(H);delete le[w.__cacheKey],o.memory.textures--}function _(T){let w=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(w.__webglFramebuffer[le]))for(let ee=0;ee<w.__webglFramebuffer[le].length;ee++)n.deleteFramebuffer(w.__webglFramebuffer[le][ee]);else n.deleteFramebuffer(w.__webglFramebuffer[le]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[le])}else{if(Array.isArray(w.__webglFramebuffer))for(let le=0;le<w.__webglFramebuffer.length;le++)n.deleteFramebuffer(w.__webglFramebuffer[le]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let le=0;le<w.__webglColorRenderbuffer.length;le++)w.__webglColorRenderbuffer[le]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[le]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let H=T.textures;for(let le=0,ee=H.length;le<ee;le++){let oe=i.get(H[le]);oe.__webglTexture&&(n.deleteTexture(oe.__webglTexture),o.memory.textures--),i.remove(H[le])}i.remove(T)}let F=0;function W(){F=0}function X(){let T=F;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),F+=1,T}function Z(T){let w=[];return w.push(T.wrapS),w.push(T.wrapT),w.push(T.wrapR||0),w.push(T.magFilter),w.push(T.minFilter),w.push(T.anisotropy),w.push(T.internalFormat),w.push(T.format),w.push(T.type),w.push(T.generateMipmaps),w.push(T.premultiplyAlpha),w.push(T.flipY),w.push(T.unpackAlignment),w.push(T.colorSpace),w.join()}function te(T,w){let H=i.get(T);if(T.isVideoTexture&&pe(T),T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version){let le=T.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{fe(H,T,w);return}}t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+w)}function q(T,w){let H=i.get(T);if(T.version>0&&H.__version!==T.version){fe(H,T,w);return}t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+w)}function ue(T,w){let H=i.get(T);if(T.version>0&&H.__version!==T.version){fe(H,T,w);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+w)}function j(T,w){let H=i.get(T);if(T.version>0&&H.__version!==T.version){xe(H,T,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+w)}let Ee={[za]:n.REPEAT,[Ts]:n.CLAMP_TO_EDGE,[Va]:n.MIRRORED_REPEAT},Ce={[_i]:n.NEAREST,[fu]:n.NEAREST_MIPMAP_NEAREST,[No]:n.NEAREST_MIPMAP_LINEAR,[Fi]:n.LINEAR,[_c]:n.LINEAR_MIPMAP_NEAREST,[Ds]:n.LINEAR_MIPMAP_LINEAR},De={[vu]:n.NEVER,[Mu]:n.ALWAYS,[xu]:n.LESS,[vh]:n.LEQUAL,[yu]:n.EQUAL,[wu]:n.GEQUAL,[_u]:n.GREATER,[bu]:n.NOTEQUAL};function Ye(T,w){if(w.type===Ei&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Fi||w.magFilter===_c||w.magFilter===No||w.magFilter===Ds||w.minFilter===Fi||w.minFilter===_c||w.minFilter===No||w.minFilter===Ds)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,Ee[w.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,Ee[w.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,Ee[w.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,Ce[w.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,Ce[w.minFilter]),w.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,De[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===_i||w.minFilter!==No&&w.minFilter!==Ds||w.type===Ei&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Qe(T,w){let H=!1;T.__webglInit===void 0&&(T.__webglInit=!0,w.addEventListener("dispose",D));let le=w.source,ee=f.get(le);ee===void 0&&(ee={},f.set(le,ee));let oe=Z(w);if(oe!==T.__cacheKey){ee[oe]===void 0&&(ee[oe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),ee[oe].usedTimes++;let Ze=ee[T.__cacheKey];Ze!==void 0&&(ee[T.__cacheKey].usedTimes--,Ze.usedTimes===0&&E(w)),T.__cacheKey=oe,T.__webglTexture=ee[oe].texture}return H}function fe(T,w,H){let le=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(le=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(le=n.TEXTURE_3D);let ee=Qe(T,w),oe=w.source;t.bindTexture(le,T.__webglTexture,n.TEXTURE0+H);let Ze=i.get(oe);if(oe.version!==Ze.__version||ee===!0){t.activeTexture(n.TEXTURE0+H);let Ne=Lt.getPrimaries(Lt.workingColorSpace),Oe=w.colorSpace===ps?null:Lt.getPrimaries(w.colorSpace),gt=w.colorSpace===ps||Ne===Oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Re=b(w.image,!1,s.maxTextureSize);Re=Le(w,Re);let Je=r.convert(w.format,w.colorSpace),ce=r.convert(w.type),Se=I(w.internalFormat,Je,ce,w.colorSpace,w.isVideoTexture);Ye(le,w);let de,qe=w.mipmaps,Me=w.isVideoTexture!==!0,lt=Ze.__version===void 0||ee===!0,B=oe.dataReady,_e=O(w,Re);if(w.isDepthTexture)Se=M(w.format===tr,w.type),lt&&(Me?t.texStorage2D(n.TEXTURE_2D,1,Se,Re.width,Re.height):t.texImage2D(n.TEXTURE_2D,0,Se,Re.width,Re.height,0,Je,ce,null));else if(w.isDataTexture)if(qe.length>0){Me&&lt&&t.texStorage2D(n.TEXTURE_2D,_e,Se,qe[0].width,qe[0].height);for(let se=0,ge=qe.length;se<ge;se++)de=qe[se],Me?B&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,de.width,de.height,Je,ce,de.data):t.texImage2D(n.TEXTURE_2D,se,Se,de.width,de.height,0,Je,ce,de.data);w.generateMipmaps=!1}else Me?(lt&&t.texStorage2D(n.TEXTURE_2D,_e,Se,Re.width,Re.height),B&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Re.width,Re.height,Je,ce,Re.data)):t.texImage2D(n.TEXTURE_2D,0,Se,Re.width,Re.height,0,Je,ce,Re.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Me&&lt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_e,Se,qe[0].width,qe[0].height,Re.depth);for(let se=0,ge=qe.length;se<ge;se++)if(de=qe[se],w.format!==Ti)if(Je!==null)if(Me){if(B)if(w.layerUpdates.size>0){let Be=Eh(de.width,de.height,w.format,w.type);for(let Ge of w.layerUpdates){let ft=de.data.subarray(Ge*Be/de.data.BYTES_PER_ELEMENT,(Ge+1)*Be/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,Ge,de.width,de.height,1,Je,ft)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,de.width,de.height,Re.depth,Je,de.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,se,Se,de.width,de.height,Re.depth,0,de.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?B&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,de.width,de.height,Re.depth,Je,ce,de.data):t.texImage3D(n.TEXTURE_2D_ARRAY,se,Se,de.width,de.height,Re.depth,0,Je,ce,de.data)}else{Me&&lt&&t.texStorage2D(n.TEXTURE_2D,_e,Se,qe[0].width,qe[0].height);for(let se=0,ge=qe.length;se<ge;se++)de=qe[se],w.format!==Ti?Je!==null?Me?B&&t.compressedTexSubImage2D(n.TEXTURE_2D,se,0,0,de.width,de.height,Je,de.data):t.compressedTexImage2D(n.TEXTURE_2D,se,Se,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?B&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,de.width,de.height,Je,ce,de.data):t.texImage2D(n.TEXTURE_2D,se,Se,de.width,de.height,0,Je,ce,de.data)}else if(w.isDataArrayTexture)if(Me){if(lt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_e,Se,Re.width,Re.height,Re.depth),B)if(w.layerUpdates.size>0){let se=Eh(Re.width,Re.height,w.format,w.type);for(let ge of w.layerUpdates){let Be=Re.data.subarray(ge*se/Re.data.BYTES_PER_ELEMENT,(ge+1)*se/Re.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ge,Re.width,Re.height,1,Je,ce,Be)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Re.width,Re.height,Re.depth,Je,ce,Re.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Se,Re.width,Re.height,Re.depth,0,Je,ce,Re.data);else if(w.isData3DTexture)Me?(lt&&t.texStorage3D(n.TEXTURE_3D,_e,Se,Re.width,Re.height,Re.depth),B&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Re.width,Re.height,Re.depth,Je,ce,Re.data)):t.texImage3D(n.TEXTURE_3D,0,Se,Re.width,Re.height,Re.depth,0,Je,ce,Re.data);else if(w.isFramebufferTexture){if(lt)if(Me)t.texStorage2D(n.TEXTURE_2D,_e,Se,Re.width,Re.height);else{let se=Re.width,ge=Re.height;for(let Be=0;Be<_e;Be++)t.texImage2D(n.TEXTURE_2D,Be,Se,se,ge,0,Je,ce,null),se>>=1,ge>>=1}}else if(qe.length>0){if(Me&&lt){let se=we(qe[0]);t.texStorage2D(n.TEXTURE_2D,_e,Se,se.width,se.height)}for(let se=0,ge=qe.length;se<ge;se++)de=qe[se],Me?B&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,Je,ce,de):t.texImage2D(n.TEXTURE_2D,se,Se,Je,ce,de);w.generateMipmaps=!1}else if(Me){if(lt){let se=we(Re);t.texStorage2D(n.TEXTURE_2D,_e,Se,se.width,se.height)}B&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Je,ce,Re)}else t.texImage2D(n.TEXTURE_2D,0,Se,Je,ce,Re);v(w)&&p(le),Ze.__version=oe.version,w.onUpdate&&w.onUpdate(w)}T.__version=w.version}function xe(T,w,H){if(w.image.length!==6)return;let le=Qe(T,w),ee=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+H);let oe=i.get(ee);if(ee.version!==oe.__version||le===!0){t.activeTexture(n.TEXTURE0+H);let Ze=Lt.getPrimaries(Lt.workingColorSpace),Ne=w.colorSpace===ps?null:Lt.getPrimaries(w.colorSpace),Oe=w.colorSpace===ps||Ze===Ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let gt=w.isCompressedTexture||w.image[0].isCompressedTexture,Re=w.image[0]&&w.image[0].isDataTexture,Je=[];for(let ge=0;ge<6;ge++)!gt&&!Re?Je[ge]=b(w.image[ge],!0,s.maxCubemapSize):Je[ge]=Re?w.image[ge].image:w.image[ge],Je[ge]=Le(w,Je[ge]);let ce=Je[0],Se=r.convert(w.format,w.colorSpace),de=r.convert(w.type),qe=I(w.internalFormat,Se,de,w.colorSpace),Me=w.isVideoTexture!==!0,lt=oe.__version===void 0||le===!0,B=ee.dataReady,_e=O(w,ce);Ye(n.TEXTURE_CUBE_MAP,w);let se;if(gt){Me&&lt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,_e,qe,ce.width,ce.height);for(let ge=0;ge<6;ge++){se=Je[ge].mipmaps;for(let Be=0;Be<se.length;Be++){let Ge=se[Be];w.format!==Ti?Se!==null?Me?B&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Be,0,0,Ge.width,Ge.height,Se,Ge.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Be,qe,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Be,0,0,Ge.width,Ge.height,Se,de,Ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Be,qe,Ge.width,Ge.height,0,Se,de,Ge.data)}}}else{if(se=w.mipmaps,Me&&lt){se.length>0&&_e++;let ge=we(Je[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,_e,qe,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(Re){Me?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Je[ge].width,Je[ge].height,Se,de,Je[ge].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,qe,Je[ge].width,Je[ge].height,0,Se,de,Je[ge].data);for(let Be=0;Be<se.length;Be++){let ft=se[Be].image[ge].image;Me?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Be+1,0,0,ft.width,ft.height,Se,de,ft.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Be+1,qe,ft.width,ft.height,0,Se,de,ft.data)}}else{Me?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Se,de,Je[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,qe,Se,de,Je[ge]);for(let Be=0;Be<se.length;Be++){let Ge=se[Be];Me?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Be+1,0,0,Se,de,Ge.image[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Be+1,qe,Se,de,Ge.image[ge])}}}v(w)&&p(n.TEXTURE_CUBE_MAP),oe.__version=ee.version,w.onUpdate&&w.onUpdate(w)}T.__version=w.version}function Ie(T,w,H,le,ee,oe){let Ze=r.convert(H.format,H.colorSpace),Ne=r.convert(H.type),Oe=I(H.internalFormat,Ze,Ne,H.colorSpace),gt=i.get(w),Re=i.get(H);if(Re.__renderTarget=w,!gt.__hasExternalTextures){let Je=Math.max(1,w.width>>oe),ce=Math.max(1,w.height>>oe);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,oe,Oe,Je,ce,w.depth,0,Ze,Ne,null):t.texImage2D(ee,oe,Oe,Je,ce,0,Ze,Ne,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),z(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,ee,Re.__webglTexture,0,nt(w)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,le,ee,Re.__webglTexture,oe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ue(T,w,H){if(n.bindRenderbuffer(n.RENDERBUFFER,T),w.depthBuffer){let le=w.depthTexture,ee=le&&le.isDepthTexture?le.type:null,oe=M(w.stencilBuffer,ee),Ze=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ne=nt(w);z(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ne,oe,w.width,w.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ne,oe,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,oe,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ze,n.RENDERBUFFER,T)}else{let le=w.textures;for(let ee=0;ee<le.length;ee++){let oe=le[ee],Ze=r.convert(oe.format,oe.colorSpace),Ne=r.convert(oe.type),Oe=I(oe.internalFormat,Ze,Ne,oe.colorSpace),gt=nt(w);H&&z(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt,Oe,w.width,w.height):z(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt,Oe,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Oe,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ct(T,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let le=i.get(w.depthTexture);le.__renderTarget=w,(!le.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),te(w.depthTexture,0);let ee=le.__webglTexture,oe=nt(w);if(w.depthTexture.format===js)z(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ee,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ee,0);else if(w.depthTexture.format===tr)z(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ee,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function et(T){let w=i.get(T),H=T.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==T.depthTexture){let le=T.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),le){let ee=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,le.removeEventListener("dispose",ee)};le.addEventListener("dispose",ee),w.__depthDisposeCallback=ee}w.__boundDepthTexture=le}if(T.depthTexture&&!w.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");ct(w.__webglFramebuffer,T)}else if(H){w.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[le]),w.__webglDepthbuffer[le]===void 0)w.__webglDepthbuffer[le]=n.createRenderbuffer(),Ue(w.__webglDepthbuffer[le],T,!1);else{let ee=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=w.__webglDepthbuffer[le];n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,oe)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),Ue(w.__webglDepthbuffer,T,!1);else{let le=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,ee)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function st(T,w,H){let le=i.get(T);w!==void 0&&Ie(le.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&et(T)}function re(T){let w=T.texture,H=i.get(T),le=i.get(w);T.addEventListener("dispose",N);let ee=T.textures,oe=T.isWebGLCubeRenderTarget===!0,Ze=ee.length>1;if(Ze||(le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture()),le.__version=w.version,o.memory.textures++),oe){H.__webglFramebuffer=[];for(let Ne=0;Ne<6;Ne++)if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer[Ne]=[];for(let Oe=0;Oe<w.mipmaps.length;Oe++)H.__webglFramebuffer[Ne][Oe]=n.createFramebuffer()}else H.__webglFramebuffer[Ne]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer=[];for(let Ne=0;Ne<w.mipmaps.length;Ne++)H.__webglFramebuffer[Ne]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Ze)for(let Ne=0,Oe=ee.length;Ne<Oe;Ne++){let gt=i.get(ee[Ne]);gt.__webglTexture===void 0&&(gt.__webglTexture=n.createTexture(),o.memory.textures++)}if(T.samples>0&&z(T)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Ne=0;Ne<ee.length;Ne++){let Oe=ee[Ne];H.__webglColorRenderbuffer[Ne]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[Ne]);let gt=r.convert(Oe.format,Oe.colorSpace),Re=r.convert(Oe.type),Je=I(Oe.internalFormat,gt,Re,Oe.colorSpace,T.isXRRenderTarget===!0),ce=nt(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,ce,Je,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.RENDERBUFFER,H.__webglColorRenderbuffer[Ne])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Ue(H.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(oe){t.bindTexture(n.TEXTURE_CUBE_MAP,le.__webglTexture),Ye(n.TEXTURE_CUBE_MAP,w);for(let Ne=0;Ne<6;Ne++)if(w.mipmaps&&w.mipmaps.length>0)for(let Oe=0;Oe<w.mipmaps.length;Oe++)Ie(H.__webglFramebuffer[Ne][Oe],T,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Oe);else Ie(H.__webglFramebuffer[Ne],T,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0);v(w)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ze){for(let Ne=0,Oe=ee.length;Ne<Oe;Ne++){let gt=ee[Ne],Re=i.get(gt);t.bindTexture(n.TEXTURE_2D,Re.__webglTexture),Ye(n.TEXTURE_2D,gt),Ie(H.__webglFramebuffer,T,gt,n.COLOR_ATTACHMENT0+Ne,n.TEXTURE_2D,0),v(gt)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let Ne=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Ne=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ne,le.__webglTexture),Ye(Ne,w),w.mipmaps&&w.mipmaps.length>0)for(let Oe=0;Oe<w.mipmaps.length;Oe++)Ie(H.__webglFramebuffer[Oe],T,w,n.COLOR_ATTACHMENT0,Ne,Oe);else Ie(H.__webglFramebuffer,T,w,n.COLOR_ATTACHMENT0,Ne,0);v(w)&&p(Ne),t.unbindTexture()}T.depthBuffer&&et(T)}function ye(T){let w=T.textures;for(let H=0,le=w.length;H<le;H++){let ee=w[H];if(v(ee)){let oe=S(T),Ze=i.get(ee).__webglTexture;t.bindTexture(oe,Ze),p(oe),t.unbindTexture()}}}let mt=[],V=[];function Ct(T){if(T.samples>0){if(z(T)===!1){let w=T.textures,H=T.width,le=T.height,ee=n.COLOR_BUFFER_BIT,oe=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ze=i.get(T),Ne=w.length>1;if(Ne)for(let Oe=0;Oe<w.length;Oe++)t.bindFramebuffer(n.FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ze.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer);for(let Oe=0;Oe<w.length;Oe++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),Ne){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ze.__webglColorRenderbuffer[Oe]);let gt=i.get(w[Oe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,gt,0)}n.blitFramebuffer(0,0,H,le,0,0,H,le,ee,n.NEAREST),c===!0&&(mt.length=0,V.length=0,mt.push(n.COLOR_ATTACHMENT0+Oe),T.depthBuffer&&T.resolveDepthBuffer===!1&&(mt.push(oe),V.push(oe),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,V)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,mt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ne)for(let Oe=0;Oe<w.length;Oe++){t.bindFramebuffer(n.FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.RENDERBUFFER,Ze.__webglColorRenderbuffer[Oe]);let gt=i.get(w[Oe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ze.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.TEXTURE_2D,gt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ze.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){let w=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function nt(T){return Math.min(s.maxSamples,T.samples)}function z(T){let w=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function pe(T){let w=o.render.frame;d.get(T)!==w&&(d.set(T,w),T.update())}function Le(T,w){let H=T.colorSpace,le=T.format,ee=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||H!==bi&&H!==ps&&(Lt.getTransfer(H)===qt?(le!==Ti||ee!==qi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),w}function we(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(h.width=T.naturalWidth||T.width,h.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(h.width=T.displayWidth,h.height=T.displayHeight):(h.width=T.width,h.height=T.height),h}this.allocateTextureUnit=X,this.resetTextureUnits=W,this.setTexture2D=te,this.setTexture2DArray=q,this.setTexture3D=ue,this.setTextureCube=j,this.rebindTextures=st,this.setupRenderTarget=re,this.updateRenderTargetMipmap=ye,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=Ie,this.useMultisampledRTT=z}function a0(n,e){function t(i,s=ps){let r,o=Lt.getTransfer(s);if(i===qi)return n.UNSIGNED_BYTE;if(i===wc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Mc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===lh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ah)return n.BYTE;if(i===ch)return n.SHORT;if(i===Zr)return n.UNSIGNED_SHORT;if(i===bc)return n.INT;if(i===Us)return n.UNSIGNED_INT;if(i===Ei)return n.FLOAT;if(i===Jr)return n.HALF_FLOAT;if(i===hh)return n.ALPHA;if(i===dh)return n.RGB;if(i===Ti)return n.RGBA;if(i===uh)return n.LUMINANCE;if(i===fh)return n.LUMINANCE_ALPHA;if(i===js)return n.DEPTH_COMPONENT;if(i===tr)return n.DEPTH_STENCIL;if(i===ph)return n.RED;if(i===Sc)return n.RED_INTEGER;if(i===mh)return n.RG;if(i===Ec)return n.RG_INTEGER;if(i===Tc)return n.RGBA_INTEGER;if(i===Fo||i===Oo||i===Bo||i===zo)if(o===qt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Fo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Fo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===zo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ac||i===Cc||i===Rc||i===Ic)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ac)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Cc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Rc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ic)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Pc||i===Lc||i===kc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Pc||i===Lc)return o===qt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===kc)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Dc||i===Uc||i===Nc||i===Fc||i===Oc||i===Bc||i===zc||i===Vc||i===Hc||i===Gc||i===Wc||i===Xc||i===qc||i===$c)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Dc)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Uc)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Nc)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Fc)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Oc)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Bc)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===zc)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vc)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Hc)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Gc)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Wc)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Xc)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===qc)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===$c)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Vo||i===Yc||i===Zc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Vo)return o===qt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Yc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Zc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===gh||i===Jc||i===Kc||i===jc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Vo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Jc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Kc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===jc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===dr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var c0={type:"move"},$o=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new In,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new In,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new In,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(let b of e.hand.values()){let v=t.getJointPose(b,i),p=this._getHandJoint(h,b);v!==null&&(p.matrix.fromArray(v.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=v.radius),p.visible=v!==null}let d=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],f=d.position.distanceTo(u.position),m=.02,l=.005;h.inputState.pinching&&f>m+l?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&f<=m-l&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(c0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new In;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},l0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h0=`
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

}`,Oh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new ui,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new fi({vertexShader:l0,fragmentShader:h0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Qt(new Vi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bh=class extends ds{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,h=null,d=null,u=null,f=null,m=null,l=null,b=new Oh,v=t.getContextAttributes(),p=null,S=null,I=[],M=[],O=new At,D=null,N=new Rn;N.viewport=new $t;let U=new Rn;U.viewport=new $t;let E=[N,U],_=new lc,F=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(fe){let xe=I[fe];return xe===void 0&&(xe=new $o,I[fe]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(fe){let xe=I[fe];return xe===void 0&&(xe=new $o,I[fe]=xe),xe.getGripSpace()},this.getHand=function(fe){let xe=I[fe];return xe===void 0&&(xe=new $o,I[fe]=xe),xe.getHandSpace()};function X(fe){let xe=M.indexOf(fe.inputSource);if(xe===-1)return;let Ie=I[xe];Ie!==void 0&&(Ie.update(fe.inputSource,fe.frame,h||o),Ie.dispatchEvent({type:fe.type,data:fe.inputSource}))}function Z(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",te);for(let fe=0;fe<I.length;fe++){let xe=M[fe];xe!==null&&(M[fe]=null,I[fe].disconnect(xe))}F=null,W=null,b.reset(),e.setRenderTarget(p),m=null,f=null,u=null,s=null,S=null,Qe.stop(),i.isPresenting=!1,e.setPixelRatio(D),e.setSize(O.width,O.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(fe){r=fe,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(fe){a=fe,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(fe){h=fe},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return u},this.getFrame=function(){return l},this.getSession=function(){return s},this.setSession=async function(fe){if(s=fe,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",te),v.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(O),s.renderState.layers===void 0){let xe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,xe),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new wi(m.framebufferWidth,m.framebufferHeight,{format:Ti,type:qi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let xe=null,Ie=null,Ue=null;v.depth&&(Ue=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=v.stencil?tr:js,Ie=v.stencil?dr:Us);let ct={colorFormat:t.RGBA8,depthFormat:Ue,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(ct),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new wi(f.textureWidth,f.textureHeight,{format:Ti,type:qi,depthTexture:new Co(f.textureWidth,f.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await s.requestReferenceSpace(a),Qe.setContext(s),Qe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function te(fe){for(let xe=0;xe<fe.removed.length;xe++){let Ie=fe.removed[xe],Ue=M.indexOf(Ie);Ue>=0&&(M[Ue]=null,I[Ue].disconnect(Ie))}for(let xe=0;xe<fe.added.length;xe++){let Ie=fe.added[xe],Ue=M.indexOf(Ie);if(Ue===-1){for(let et=0;et<I.length;et++)if(et>=M.length){M.push(Ie),Ue=et;break}else if(M[et]===null){M[et]=Ie,Ue=et;break}if(Ue===-1)break}let ct=I[Ue];ct&&ct.connect(Ie)}}let q=new K,ue=new K;function j(fe,xe,Ie){q.setFromMatrixPosition(xe.matrixWorld),ue.setFromMatrixPosition(Ie.matrixWorld);let Ue=q.distanceTo(ue),ct=xe.projectionMatrix.elements,et=Ie.projectionMatrix.elements,st=ct[14]/(ct[10]-1),re=ct[14]/(ct[10]+1),ye=(ct[9]+1)/ct[5],mt=(ct[9]-1)/ct[5],V=(ct[8]-1)/ct[0],Ct=(et[8]+1)/et[0],nt=st*V,z=st*Ct,pe=Ue/(-V+Ct),Le=pe*-V;if(xe.matrixWorld.decompose(fe.position,fe.quaternion,fe.scale),fe.translateX(Le),fe.translateZ(pe),fe.matrixWorld.compose(fe.position,fe.quaternion,fe.scale),fe.matrixWorldInverse.copy(fe.matrixWorld).invert(),ct[10]===-1)fe.projectionMatrix.copy(xe.projectionMatrix),fe.projectionMatrixInverse.copy(xe.projectionMatrixInverse);else{let we=st+pe,T=re+pe,w=nt-Le,H=z+(Ue-Le),le=ye*re/T*we,ee=mt*re/T*we;fe.projectionMatrix.makePerspective(w,H,le,ee,we,T),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert()}}function Ee(fe,xe){xe===null?fe.matrixWorld.copy(fe.matrix):fe.matrixWorld.multiplyMatrices(xe.matrixWorld,fe.matrix),fe.matrixWorldInverse.copy(fe.matrixWorld).invert()}this.updateCamera=function(fe){if(s===null)return;let xe=fe.near,Ie=fe.far;b.texture!==null&&(b.depthNear>0&&(xe=b.depthNear),b.depthFar>0&&(Ie=b.depthFar)),_.near=U.near=N.near=xe,_.far=U.far=N.far=Ie,(F!==_.near||W!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),F=_.near,W=_.far),N.layers.mask=fe.layers.mask|2,U.layers.mask=fe.layers.mask|4,_.layers.mask=N.layers.mask|U.layers.mask;let Ue=fe.parent,ct=_.cameras;Ee(_,Ue);for(let et=0;et<ct.length;et++)Ee(ct[et],Ue);ct.length===2?j(_,N,U):_.projectionMatrix.copy(N.projectionMatrix),Ce(fe,_,Ue)};function Ce(fe,xe,Ie){Ie===null?fe.matrix.copy(xe.matrixWorld):(fe.matrix.copy(Ie.matrixWorld),fe.matrix.invert(),fe.matrix.multiply(xe.matrixWorld)),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.updateMatrixWorld(!0),fe.projectionMatrix.copy(xe.projectionMatrix),fe.projectionMatrixInverse.copy(xe.projectionMatrixInverse),fe.isPerspectiveCamera&&(fe.fov=zr*2*Math.atan(1/fe.projectionMatrix.elements[5]),fe.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(fe){c=fe,f!==null&&(f.fixedFoveation=fe),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=fe)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(_)};let De=null;function Ye(fe,xe){if(d=xe.getViewerPose(h||o),l=xe,d!==null){let Ie=d.views;m!==null&&(e.setRenderTargetFramebuffer(S,m.framebuffer),e.setRenderTarget(S));let Ue=!1;Ie.length!==_.cameras.length&&(_.cameras.length=0,Ue=!0);for(let et=0;et<Ie.length;et++){let st=Ie[et],re=null;if(m!==null)re=m.getViewport(st);else{let mt=u.getViewSubImage(f,st);re=mt.viewport,et===0&&(e.setRenderTargetTextures(S,mt.colorTexture,f.ignoreDepthValues?void 0:mt.depthStencilTexture),e.setRenderTarget(S))}let ye=E[et];ye===void 0&&(ye=new Rn,ye.layers.enable(et),ye.viewport=new $t,E[et]=ye),ye.matrix.fromArray(st.transform.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.projectionMatrix.fromArray(st.projectionMatrix),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert(),ye.viewport.set(re.x,re.y,re.width,re.height),et===0&&(_.matrix.copy(ye.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),Ue===!0&&_.cameras.push(ye)}let ct=s.enabledFeatures;if(ct&&ct.includes("depth-sensing")){let et=u.getDepthInformation(Ie[0]);et&&et.isValid&&et.texture&&b.init(e,et,s.renderState)}}for(let Ie=0;Ie<I.length;Ie++){let Ue=M[Ie],ct=I[Ie];Ue!==null&&ct!==void 0&&ct.update(Ue,xe,h||o)}De&&De(fe,xe),xe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xe}),l=null}let Qe=new Qu;Qe.setAnimationLoop(Ye),this.setAnimationLoop=function(fe){De=fe},this.dispose=function(){}}},gr=new Bi,d0=new It;function u0(n,e){function t(v,p){v.matrixAutoUpdate===!0&&v.updateMatrix(),p.value.copy(v.matrix)}function i(v,p){p.color.getRGB(v.fogColor.value,wh(n)),p.isFog?(v.fogNear.value=p.near,v.fogFar.value=p.far):p.isFogExp2&&(v.fogDensity.value=p.density)}function s(v,p,S,I,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(v,p):p.isMeshToonMaterial?(r(v,p),u(v,p)):p.isMeshPhongMaterial?(r(v,p),d(v,p)):p.isMeshStandardMaterial?(r(v,p),f(v,p),p.isMeshPhysicalMaterial&&m(v,p,M)):p.isMeshMatcapMaterial?(r(v,p),l(v,p)):p.isMeshDepthMaterial?r(v,p):p.isMeshDistanceMaterial?(r(v,p),b(v,p)):p.isMeshNormalMaterial?r(v,p):p.isLineBasicMaterial?(o(v,p),p.isLineDashedMaterial&&a(v,p)):p.isPointsMaterial?c(v,p,S,I):p.isSpriteMaterial?h(v,p):p.isShadowMaterial?(v.color.value.copy(p.color),v.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(v,p){v.opacity.value=p.opacity,p.color&&v.diffuse.value.copy(p.color),p.emissive&&v.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(v.map.value=p.map,t(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.bumpMap&&(v.bumpMap.value=p.bumpMap,t(p.bumpMap,v.bumpMapTransform),v.bumpScale.value=p.bumpScale,p.side===gn&&(v.bumpScale.value*=-1)),p.normalMap&&(v.normalMap.value=p.normalMap,t(p.normalMap,v.normalMapTransform),v.normalScale.value.copy(p.normalScale),p.side===gn&&v.normalScale.value.negate()),p.displacementMap&&(v.displacementMap.value=p.displacementMap,t(p.displacementMap,v.displacementMapTransform),v.displacementScale.value=p.displacementScale,v.displacementBias.value=p.displacementBias),p.emissiveMap&&(v.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,v.emissiveMapTransform)),p.specularMap&&(v.specularMap.value=p.specularMap,t(p.specularMap,v.specularMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest);let S=e.get(p),I=S.envMap,M=S.envMapRotation;I&&(v.envMap.value=I,gr.copy(M),gr.x*=-1,gr.y*=-1,gr.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(gr.y*=-1,gr.z*=-1),v.envMapRotation.value.setFromMatrix4(d0.makeRotationFromEuler(gr)),v.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=p.reflectivity,v.ior.value=p.ior,v.refractionRatio.value=p.refractionRatio),p.lightMap&&(v.lightMap.value=p.lightMap,v.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,v.lightMapTransform)),p.aoMap&&(v.aoMap.value=p.aoMap,v.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,v.aoMapTransform))}function o(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,p.map&&(v.map.value=p.map,t(p.map,v.mapTransform))}function a(v,p){v.dashSize.value=p.dashSize,v.totalSize.value=p.dashSize+p.gapSize,v.scale.value=p.scale}function c(v,p,S,I){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.size.value=p.size*S,v.scale.value=I*.5,p.map&&(v.map.value=p.map,t(p.map,v.uvTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function h(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.rotation.value=p.rotation,p.map&&(v.map.value=p.map,t(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function d(v,p){v.specular.value.copy(p.specular),v.shininess.value=Math.max(p.shininess,1e-4)}function u(v,p){p.gradientMap&&(v.gradientMap.value=p.gradientMap)}function f(v,p){v.metalness.value=p.metalness,p.metalnessMap&&(v.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,v.metalnessMapTransform)),v.roughness.value=p.roughness,p.roughnessMap&&(v.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,v.roughnessMapTransform)),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)}function m(v,p,S){v.ior.value=p.ior,p.sheen>0&&(v.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),v.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(v.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,v.sheenColorMapTransform)),p.sheenRoughnessMap&&(v.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,v.sheenRoughnessMapTransform))),p.clearcoat>0&&(v.clearcoat.value=p.clearcoat,v.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(v.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,v.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(v.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===gn&&v.clearcoatNormalScale.value.negate())),p.dispersion>0&&(v.dispersion.value=p.dispersion),p.iridescence>0&&(v.iridescence.value=p.iridescence,v.iridescenceIOR.value=p.iridescenceIOR,v.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(v.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,v.iridescenceMapTransform)),p.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),p.transmission>0&&(v.transmission.value=p.transmission,v.transmissionSamplerMap.value=S.texture,v.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(v.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,v.transmissionMapTransform)),v.thickness.value=p.thickness,p.thicknessMap&&(v.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=p.attenuationDistance,v.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(v.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(v.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=p.specularIntensity,v.specularColor.value.copy(p.specularColor),p.specularColorMap&&(v.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,v.specularColorMapTransform)),p.specularIntensityMap&&(v.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,v.specularIntensityMapTransform))}function l(v,p){p.matcap&&(v.matcap.value=p.matcap)}function b(v,p){let S=e.get(p).light;v.referencePosition.value.setFromMatrixPosition(S.matrixWorld),v.nearDistance.value=S.shadow.camera.near,v.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function f0(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,I){let M=I.program;i.uniformBlockBinding(S,M)}function h(S,I){let M=s[S.id];M===void 0&&(l(S),M=d(S),s[S.id]=M,S.addEventListener("dispose",v));let O=I.program;i.updateUBOMapping(S,O);let D=e.render.frame;r[S.id]!==D&&(f(S),r[S.id]=D)}function d(S){let I=u();S.__bindingPointIndex=I;let M=n.createBuffer(),O=S.__size,D=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,O,D),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,I,M),M}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let I=s[S.id],M=S.uniforms,O=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,I);for(let D=0,N=M.length;D<N;D++){let U=Array.isArray(M[D])?M[D]:[M[D]];for(let E=0,_=U.length;E<_;E++){let F=U[E];if(m(F,D,E,O)===!0){let W=F.__offset,X=Array.isArray(F.value)?F.value:[F.value],Z=0;for(let te=0;te<X.length;te++){let q=X[te],ue=b(q);typeof q=="number"||typeof q=="boolean"?(F.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,W+Z,F.__data)):q.isMatrix3?(F.__data[0]=q.elements[0],F.__data[1]=q.elements[1],F.__data[2]=q.elements[2],F.__data[3]=0,F.__data[4]=q.elements[3],F.__data[5]=q.elements[4],F.__data[6]=q.elements[5],F.__data[7]=0,F.__data[8]=q.elements[6],F.__data[9]=q.elements[7],F.__data[10]=q.elements[8],F.__data[11]=0):(q.toArray(F.__data,Z),Z+=ue.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,W,F.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(S,I,M,O){let D=S.value,N=I+"_"+M;if(O[N]===void 0)return typeof D=="number"||typeof D=="boolean"?O[N]=D:O[N]=D.clone(),!0;{let U=O[N];if(typeof D=="number"||typeof D=="boolean"){if(U!==D)return O[N]=D,!0}else if(U.equals(D)===!1)return U.copy(D),!0}return!1}function l(S){let I=S.uniforms,M=0,O=16;for(let N=0,U=I.length;N<U;N++){let E=Array.isArray(I[N])?I[N]:[I[N]];for(let _=0,F=E.length;_<F;_++){let W=E[_],X=Array.isArray(W.value)?W.value:[W.value];for(let Z=0,te=X.length;Z<te;Z++){let q=X[Z],ue=b(q),j=M%O,Ee=j%ue.boundary,Ce=j+Ee;M+=Ee,Ce!==0&&O-Ce<ue.storage&&(M+=O-Ce),W.__data=new Float32Array(ue.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=M,M+=ue.storage}}}let D=M%O;return D>0&&(M+=O-D),S.__size=M,S.__cache={},this}function b(S){let I={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(I.boundary=4,I.storage=4):S.isVector2?(I.boundary=8,I.storage=8):S.isVector3||S.isColor?(I.boundary=16,I.storage=12):S.isVector4?(I.boundary=16,I.storage=16):S.isMatrix3?(I.boundary=48,I.storage=48):S.isMatrix4?(I.boundary=64,I.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),I}function v(S){let I=S.target;I.removeEventListener("dispose",v);let M=o.indexOf(I.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[I.id]),delete s[I.id],delete r[I.id]}function p(){for(let S in s)n.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:c,update:h,dispose:p}}var eo=class{constructor(e={}){let{canvas:t=Su(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let l=new Uint32Array(4),b=new Int32Array(4),v=null,p=null,S=[],I=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Un,this.toneMapping=pi,this.toneMappingExposure=1;let M=this,O=!1,D=0,N=0,U=null,E=-1,_=null,F=new $t,W=new $t,X=null,Z=new yt(0),te=0,q=t.width,ue=t.height,j=1,Ee=null,Ce=null,De=new $t(0,0,q,ue),Ye=new $t(0,0,q,ue),Qe=!1,fe=new Wr,xe=!1,Ie=!1,Ue=new It,ct=new It,et=new K,st=new $t,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function mt(){return U===null?j:1}let V=i;function Ct(R,Y){return t.getContext(R,Y)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${hc}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",Ge,!1),V===null){let Y="webgl2";if(V=Ct(Y,R),V===null)throw Ct(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let nt,z,pe,Le,we,T,w,H,le,ee,oe,Ze,Ne,Oe,gt,Re,Je,ce,Se,de,qe,Me,lt,B;function _e(){nt=new Iv(V),nt.init(),Me=new a0(V,nt),z=new Sv(V,nt,e,Me),pe=new r0(V,nt),z.reverseDepthBuffer&&f&&pe.buffers.depth.setReversed(!0),Le=new kv(V),we=new qx,T=new o0(V,nt,pe,we,z,Me,Le),w=new Tv(M),H=new Rv(M),le=new zp(V),lt=new wv(V,le),ee=new Pv(V,le,Le,lt),oe=new Uv(V,ee,le,Le),Se=new Dv(V,z,T),Re=new Ev(we),Ze=new Xx(M,w,H,nt,z,lt,Re),Ne=new u0(M,we),Oe=new Yx,gt=new e0(nt),ce=new bv(M,w,H,pe,oe,m,c),Je=new i0(M,oe,z),B=new f0(V,Le,z,pe),de=new Mv(V,nt,Le),qe=new Lv(V,nt,Le),Le.programs=Ze.programs,M.capabilities=z,M.extensions=nt,M.properties=we,M.renderLists=Oe,M.shadowMap=Je,M.state=pe,M.info=Le}_e();let se=new Bh(M,V);this.xr=se,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let R=nt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=nt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(R){R!==void 0&&(j=R,this.setSize(q,ue,!1))},this.getSize=function(R){return R.set(q,ue)},this.setSize=function(R,Y,ie=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=R,ue=Y,t.width=Math.floor(R*j),t.height=Math.floor(Y*j),ie===!0&&(t.style.width=R+"px",t.style.height=Y+"px"),this.setViewport(0,0,R,Y)},this.getDrawingBufferSize=function(R){return R.set(q*j,ue*j).floor()},this.setDrawingBufferSize=function(R,Y,ie){q=R,ue=Y,j=ie,t.width=Math.floor(R*ie),t.height=Math.floor(Y*ie),this.setViewport(0,0,R,Y)},this.getCurrentViewport=function(R){return R.copy(F)},this.getViewport=function(R){return R.copy(De)},this.setViewport=function(R,Y,ie,y){R.isVector4?De.set(R.x,R.y,R.z,R.w):De.set(R,Y,ie,y),pe.viewport(F.copy(De).multiplyScalar(j).round())},this.getScissor=function(R){return R.copy(Ye)},this.setScissor=function(R,Y,ie,y){R.isVector4?Ye.set(R.x,R.y,R.z,R.w):Ye.set(R,Y,ie,y),pe.scissor(W.copy(Ye).multiplyScalar(j).round())},this.getScissorTest=function(){return Qe},this.setScissorTest=function(R){pe.setScissorTest(Qe=R)},this.setOpaqueSort=function(R){Ee=R},this.setTransparentSort=function(R){Ce=R},this.getClearColor=function(R){return R.copy(ce.getClearColor())},this.setClearColor=function(){ce.setClearColor.apply(ce,arguments)},this.getClearAlpha=function(){return ce.getClearAlpha()},this.setClearAlpha=function(){ce.setClearAlpha.apply(ce,arguments)},this.clear=function(R=!0,Y=!0,ie=!0){let y=0;if(R){let A=!1;if(U!==null){let G=U.texture.format;A=G===Tc||G===Ec||G===Sc}if(A){let G=U.texture.type,he=G===qi||G===Us||G===Zr||G===dr||G===wc||G===Mc,Te=ce.getClearColor(),ze=ce.getClearAlpha(),Fe=Te.r,tt=Te.g,Ke=Te.b;he?(l[0]=Fe,l[1]=tt,l[2]=Ke,l[3]=ze,V.clearBufferuiv(V.COLOR,0,l)):(b[0]=Fe,b[1]=tt,b[2]=Ke,b[3]=ze,V.clearBufferiv(V.COLOR,0,b))}else y|=V.COLOR_BUFFER_BIT}Y&&(y|=V.DEPTH_BUFFER_BIT),ie&&(y|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Ge,!1),ce.dispose(),Oe.dispose(),gt.dispose(),we.dispose(),w.dispose(),H.dispose(),oe.dispose(),lt.dispose(),B.dispose(),Ze.dispose(),se.dispose(),se.removeEventListener("sessionstart",Hn),se.removeEventListener("sessionend",mi),Zt.stop()};function ge(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function Be(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;let R=Le.autoReset,Y=Je.enabled,ie=Je.autoUpdate,y=Je.needsUpdate,A=Je.type;_e(),Le.autoReset=R,Je.enabled=Y,Je.autoUpdate=ie,Je.needsUpdate=y,Je.type=A}function Ge(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ft(R){let Y=R.target;Y.removeEventListener("dispose",ft),Ft(Y)}function Ft(R){Yt(R),we.remove(R)}function Yt(R){let Y=we.get(R).programs;Y!==void 0&&(Y.forEach(function(ie){Ze.releaseProgram(ie)}),R.isShaderMaterial&&Ze.releaseShaderCache(R))}this.renderBufferDirect=function(R,Y,ie,y,A,G){Y===null&&(Y=re);let he=A.isMesh&&A.matrixWorld.determinant()<0,Te=ji(R,Y,ie,y,A);pe.setMaterial(y,he);let ze=ie.index,Fe=1;if(y.wireframe===!0){if(ze=ee.getWireframeAttribute(ie),ze===void 0)return;Fe=2}let tt=ie.drawRange,Ke=ie.attributes.position,St=tt.start*Fe,ut=(tt.start+tt.count)*Fe;G!==null&&(St=Math.max(St,G.start*Fe),ut=Math.min(ut,(G.start+G.count)*Fe)),ze!==null?(St=Math.max(St,0),ut=Math.min(ut,ze.count)):Ke!=null&&(St=Math.max(St,0),ut=Math.min(ut,Ke.count));let Ht=ut-St;if(Ht<0||Ht===1/0)return;lt.setup(A,y,Te,ie,ze);let Nt,Tt=de;if(ze!==null&&(Nt=le.get(ze),Tt=qe,Tt.setIndex(Nt)),A.isMesh)y.wireframe===!0?(pe.setLineWidth(y.wireframeLinewidth*mt()),Tt.setMode(V.LINES)):Tt.setMode(V.TRIANGLES);else if(A.isLine){let rt=y.linewidth;rt===void 0&&(rt=1),pe.setLineWidth(rt*mt()),A.isLineSegments?Tt.setMode(V.LINES):A.isLineLoop?Tt.setMode(V.LINE_LOOP):Tt.setMode(V.LINE_STRIP)}else A.isPoints?Tt.setMode(V.POINTS):A.isSprite&&Tt.setMode(V.TRIANGLES);if(A.isBatchedMesh)if(A._multiDrawInstances!==null)Tt.renderMultiDrawInstances(A._multiDrawStarts,A._multiDrawCounts,A._multiDrawCount,A._multiDrawInstances);else if(nt.get("WEBGL_multi_draw"))Tt.renderMultiDraw(A._multiDrawStarts,A._multiDrawCounts,A._multiDrawCount);else{let rt=A._multiDrawStarts,jt=A._multiDrawCounts,Dt=A._multiDrawCount,Pt=ze?le.get(ze).bytesPerElement:1,nn=we.get(y).currentProgram.getUniforms();for(let ln=0;ln<Dt;ln++)nn.setValue(V,"_gl_DrawID",ln),Tt.render(rt[ln]/Pt,jt[ln])}else if(A.isInstancedMesh)Tt.renderInstances(St,Ht,A.count);else if(ie.isInstancedBufferGeometry){let rt=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,jt=Math.min(ie.instanceCount,rt);Tt.renderInstances(St,Ht,jt)}else Tt.render(St,Ht)};function _t(R,Y,ie){R.transparent===!0&&R.side===Pn&&R.forceSinglePass===!1?(R.side=gn,R.needsUpdate=!0,Gn(R,Y,ie),R.side=di,R.needsUpdate=!0,Gn(R,Y,ie),R.side=Pn):Gn(R,Y,ie)}this.compile=function(R,Y,ie=null){ie===null&&(ie=R),p=gt.get(ie),p.init(Y),I.push(p),ie.traverseVisible(function(A){A.isLight&&A.layers.test(Y.layers)&&(p.pushLight(A),A.castShadow&&p.pushShadow(A))}),R!==ie&&R.traverseVisible(function(A){A.isLight&&A.layers.test(Y.layers)&&(p.pushLight(A),A.castShadow&&p.pushShadow(A))}),p.setupLights();let y=new Set;return R.traverse(function(A){if(!(A.isMesh||A.isPoints||A.isLine||A.isSprite))return;let G=A.material;if(G)if(Array.isArray(G))for(let he=0;he<G.length;he++){let Te=G[he];_t(Te,ie,A),y.add(Te)}else _t(G,ie,A),y.add(G)}),I.pop(),p=null,y},this.compileAsync=function(R,Y,ie=null){let y=this.compile(R,Y,ie);return new Promise(A=>{function G(){if(y.forEach(function(he){we.get(he).currentProgram.isReady()&&y.delete(he)}),y.size===0){A(R);return}setTimeout(G,10)}nt.get("KHR_parallel_shader_compile")!==null?G():setTimeout(G,10)})};let zt=null;function Tn(R){zt&&zt(R)}function Hn(){Zt.stop()}function mi(){Zt.start()}let Zt=new Qu;Zt.setAnimationLoop(Tn),typeof self<"u"&&Zt.setContext(self),this.setAnimationLoop=function(R){zt=R,se.setAnimationLoop(R),R===null?Zt.stop():Zt.start()},se.addEventListener("sessionstart",Hn),se.addEventListener("sessionend",mi),this.render=function(R,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(Y),Y=se.getCamera()),R.isScene===!0&&R.onBeforeRender(M,R,Y,U),p=gt.get(R,I.length),p.init(Y),I.push(p),ct.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),fe.setFromProjectionMatrix(ct),Ie=this.localClippingEnabled,xe=Re.init(this.clippingPlanes,Ie),v=Oe.get(R,S.length),v.init(),S.push(v),se.enabled===!0&&se.isPresenting===!0){let G=M.xr.getDepthSensingMesh();G!==null&&an(G,Y,-1/0,M.sortObjects)}an(R,Y,0,M.sortObjects),v.finish(),M.sortObjects===!0&&v.sort(Ee,Ce),ye=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,ye&&ce.addToRenderList(v,R),this.info.render.frame++,xe===!0&&Re.beginShadows();let ie=p.state.shadowsArray;Je.render(ie,R,Y),xe===!0&&Re.endShadows(),this.info.autoReset===!0&&this.info.reset();let y=v.opaque,A=v.transmissive;if(p.setupLights(),Y.isArrayCamera){let G=Y.cameras;if(A.length>0)for(let he=0,Te=G.length;he<Te;he++){let ze=G[he];un(y,A,R,ze)}ye&&ce.render(R);for(let he=0,Te=G.length;he<Te;he++){let ze=G[he];Ai(v,R,ze,ze.viewport)}}else A.length>0&&un(y,A,R,Y),ye&&ce.render(R),Ai(v,R,Y);U!==null&&(T.updateMultisampleRenderTarget(U),T.updateRenderTargetMipmap(U)),R.isScene===!0&&R.onAfterRender(M,R,Y),lt.resetDefaultState(),E=-1,_=null,I.pop(),I.length>0?(p=I[I.length-1],xe===!0&&Re.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?v=S[S.length-1]:v=null};function an(R,Y,ie,y){if(R.visible===!1)return;if(R.layers.test(Y.layers)){if(R.isGroup)ie=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Y);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||fe.intersectsSprite(R)){y&&st.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ct);let he=oe.update(R),Te=R.material;Te.visible&&v.push(R,he,Te,ie,st.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||fe.intersectsObject(R))){let he=oe.update(R),Te=R.material;if(y&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),st.copy(R.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),st.copy(he.boundingSphere.center)),st.applyMatrix4(R.matrixWorld).applyMatrix4(ct)),Array.isArray(Te)){let ze=he.groups;for(let Fe=0,tt=ze.length;Fe<tt;Fe++){let Ke=ze[Fe],St=Te[Ke.materialIndex];St&&St.visible&&v.push(R,he,St,ie,st.z,Ke)}}else Te.visible&&v.push(R,he,Te,ie,st.z,null)}}let G=R.children;for(let he=0,Te=G.length;he<Te;he++)an(G[he],Y,ie,y)}function Ai(R,Y,ie,y){let A=R.opaque,G=R.transmissive,he=R.transparent;p.setupLightsView(ie),xe===!0&&Re.setGlobalState(M.clippingPlanes,ie),y&&pe.viewport(F.copy(y)),A.length>0&&fn(A,Y,ie),G.length>0&&fn(G,Y,ie),he.length>0&&fn(he,Y,ie),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function un(R,Y,ie,y){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[y.id]===void 0&&(p.state.transmissionRenderTarget[y.id]=new wi(1,1,{generateMipmaps:!0,type:nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float")?Jr:qi,minFilter:Ds,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Lt.workingColorSpace}));let G=p.state.transmissionRenderTarget[y.id],he=y.viewport||F;G.setSize(he.z,he.w);let Te=M.getRenderTarget();M.setRenderTarget(G),M.getClearColor(Z),te=M.getClearAlpha(),te<1&&M.setClearColor(16777215,.5),M.clear(),ye&&ce.render(ie);let ze=M.toneMapping;M.toneMapping=pi;let Fe=y.viewport;if(y.viewport!==void 0&&(y.viewport=void 0),p.setupLightsView(y),xe===!0&&Re.setGlobalState(M.clippingPlanes,y),fn(R,ie,y),T.updateMultisampleRenderTarget(G),T.updateRenderTargetMipmap(G),nt.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let Ke=0,St=Y.length;Ke<St;Ke++){let ut=Y[Ke],Ht=ut.object,Nt=ut.geometry,Tt=ut.material,rt=ut.group;if(Tt.side===Pn&&Ht.layers.test(y.layers)){let jt=Tt.side;Tt.side=gn,Tt.needsUpdate=!0,cn(Ht,ie,y,Nt,Tt,rt),Tt.side=jt,Tt.needsUpdate=!0,tt=!0}}tt===!0&&(T.updateMultisampleRenderTarget(G),T.updateRenderTargetMipmap(G))}M.setRenderTarget(Te),M.setClearColor(Z,te),Fe!==void 0&&(y.viewport=Fe),M.toneMapping=ze}function fn(R,Y,ie){let y=Y.isScene===!0?Y.overrideMaterial:null;for(let A=0,G=R.length;A<G;A++){let he=R[A],Te=he.object,ze=he.geometry,Fe=y===null?he.material:y,tt=he.group;Te.layers.test(ie.layers)&&cn(Te,Y,ie,ze,Fe,tt)}}function cn(R,Y,ie,y,A,G){R.onBeforeRender(M,Y,ie,y,A,G),R.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),A.onBeforeRender(M,Y,ie,y,R,G),A.transparent===!0&&A.side===Pn&&A.forceSinglePass===!1?(A.side=gn,A.needsUpdate=!0,M.renderBufferDirect(ie,Y,y,A,R,G),A.side=di,A.needsUpdate=!0,M.renderBufferDirect(ie,Y,y,A,R,G),A.side=Pn):M.renderBufferDirect(ie,Y,y,A,R,G),R.onAfterRender(M,Y,ie,y,A,G)}function Gn(R,Y,ie){Y.isScene!==!0&&(Y=re);let y=we.get(R),A=p.state.lights,G=p.state.shadowsArray,he=A.state.version,Te=Ze.getParameters(R,A.state,G,Y,ie),ze=Ze.getProgramCacheKey(Te),Fe=y.programs;y.environment=R.isMeshStandardMaterial?Y.environment:null,y.fog=Y.fog,y.envMap=(R.isMeshStandardMaterial?H:w).get(R.envMap||y.environment),y.envMapRotation=y.environment!==null&&R.envMap===null?Y.environmentRotation:R.envMapRotation,Fe===void 0&&(R.addEventListener("dispose",ft),Fe=new Map,y.programs=Fe);let tt=Fe.get(ze);if(tt!==void 0){if(y.currentProgram===tt&&y.lightsStateVersion===he)return ii(R,Te),tt}else Te.uniforms=Ze.getUniforms(R),R.onBeforeCompile(Te,M),tt=Ze.acquireProgram(Te,ze),Fe.set(ze,tt),y.uniforms=Te.uniforms;let Ke=y.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ke.clippingPlanes=Re.uniform),ii(R,Te),y.needsLights=Ln(R),y.lightsStateVersion=he,y.needsLights&&(Ke.ambientLightColor.value=A.state.ambient,Ke.lightProbe.value=A.state.probe,Ke.directionalLights.value=A.state.directional,Ke.directionalLightShadows.value=A.state.directionalShadow,Ke.spotLights.value=A.state.spot,Ke.spotLightShadows.value=A.state.spotShadow,Ke.rectAreaLights.value=A.state.rectArea,Ke.ltc_1.value=A.state.rectAreaLTC1,Ke.ltc_2.value=A.state.rectAreaLTC2,Ke.pointLights.value=A.state.point,Ke.pointLightShadows.value=A.state.pointShadow,Ke.hemisphereLights.value=A.state.hemi,Ke.directionalShadowMap.value=A.state.directionalShadowMap,Ke.directionalShadowMatrix.value=A.state.directionalShadowMatrix,Ke.spotShadowMap.value=A.state.spotShadowMap,Ke.spotLightMatrix.value=A.state.spotLightMatrix,Ke.spotLightMap.value=A.state.spotLightMap,Ke.pointShadowMap.value=A.state.pointShadowMap,Ke.pointShadowMatrix.value=A.state.pointShadowMatrix),y.currentProgram=tt,y.uniformsList=null,tt}function gi(R){if(R.uniformsList===null){let Y=R.currentProgram.getUniforms();R.uniformsList=Qr.seqWithValue(Y.seq,R.uniforms)}return R.uniformsList}function ii(R,Y){let ie=we.get(R);ie.outputColorSpace=Y.outputColorSpace,ie.batching=Y.batching,ie.batchingColor=Y.batchingColor,ie.instancing=Y.instancing,ie.instancingColor=Y.instancingColor,ie.instancingMorph=Y.instancingMorph,ie.skinning=Y.skinning,ie.morphTargets=Y.morphTargets,ie.morphNormals=Y.morphNormals,ie.morphColors=Y.morphColors,ie.morphTargetsCount=Y.morphTargetsCount,ie.numClippingPlanes=Y.numClippingPlanes,ie.numIntersection=Y.numClipIntersection,ie.vertexAlphas=Y.vertexAlphas,ie.vertexTangents=Y.vertexTangents,ie.toneMapping=Y.toneMapping}function ji(R,Y,ie,y,A){Y.isScene!==!0&&(Y=re),T.resetTextureUnits();let G=Y.fog,he=y.isMeshStandardMaterial?Y.environment:null,Te=U===null?M.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:bi,ze=(y.isMeshStandardMaterial?H:w).get(y.envMap||he),Fe=y.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,tt=!!ie.attributes.tangent&&(!!y.normalMap||y.anisotropy>0),Ke=!!ie.morphAttributes.position,St=!!ie.morphAttributes.normal,ut=!!ie.morphAttributes.color,Ht=pi;y.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Ht=M.toneMapping);let Nt=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,Tt=Nt!==void 0?Nt.length:0,rt=we.get(y),jt=p.state.lights;if(xe===!0&&(Ie===!0||R!==_)){let Vt=R===_&&y.id===E;Re.setState(y,R,Vt)}let Dt=!1;y.version===rt.__version?(rt.needsLights&&rt.lightsStateVersion!==jt.state.version||rt.outputColorSpace!==Te||A.isBatchedMesh&&rt.batching===!1||!A.isBatchedMesh&&rt.batching===!0||A.isBatchedMesh&&rt.batchingColor===!0&&A.colorTexture===null||A.isBatchedMesh&&rt.batchingColor===!1&&A.colorTexture!==null||A.isInstancedMesh&&rt.instancing===!1||!A.isInstancedMesh&&rt.instancing===!0||A.isSkinnedMesh&&rt.skinning===!1||!A.isSkinnedMesh&&rt.skinning===!0||A.isInstancedMesh&&rt.instancingColor===!0&&A.instanceColor===null||A.isInstancedMesh&&rt.instancingColor===!1&&A.instanceColor!==null||A.isInstancedMesh&&rt.instancingMorph===!0&&A.morphTexture===null||A.isInstancedMesh&&rt.instancingMorph===!1&&A.morphTexture!==null||rt.envMap!==ze||y.fog===!0&&rt.fog!==G||rt.numClippingPlanes!==void 0&&(rt.numClippingPlanes!==Re.numPlanes||rt.numIntersection!==Re.numIntersection)||rt.vertexAlphas!==Fe||rt.vertexTangents!==tt||rt.morphTargets!==Ke||rt.morphNormals!==St||rt.morphColors!==ut||rt.toneMapping!==Ht||rt.morphTargetsCount!==Tt)&&(Dt=!0):(Dt=!0,rt.__version=y.version);let Pt=rt.currentProgram;Dt===!0&&(Pt=Gn(y,Y,A));let nn=!1,ln=!1,Zn=!1,Ut=Pt.getUniforms(),on=rt.uniforms;if(pe.useProgram(Pt.program)&&(nn=!0,ln=!0,Zn=!0),y.id!==E&&(E=y.id,ln=!0),nn||_!==R){pe.buffers.depth.getReversed()?(Ue.copy(R.projectionMatrix),Tu(Ue),Au(Ue),Ut.setValue(V,"projectionMatrix",Ue)):Ut.setValue(V,"projectionMatrix",R.projectionMatrix),Ut.setValue(V,"viewMatrix",R.matrixWorldInverse);let Gt=Ut.map.cameraPosition;Gt!==void 0&&Gt.setValue(V,et.setFromMatrixPosition(R.matrixWorld)),z.logarithmicDepthBuffer&&Ut.setValue(V,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(y.isMeshPhongMaterial||y.isMeshToonMaterial||y.isMeshLambertMaterial||y.isMeshBasicMaterial||y.isMeshStandardMaterial||y.isShaderMaterial)&&Ut.setValue(V,"isOrthographic",R.isOrthographicCamera===!0),_!==R&&(_=R,ln=!0,Zn=!0)}if(A.isSkinnedMesh){Ut.setOptional(V,A,"bindMatrix"),Ut.setOptional(V,A,"bindMatrixInverse");let Vt=A.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),Ut.setValue(V,"boneTexture",Vt.boneTexture,T))}A.isBatchedMesh&&(Ut.setOptional(V,A,"batchingTexture"),Ut.setValue(V,"batchingTexture",A._matricesTexture,T),Ut.setOptional(V,A,"batchingIdTexture"),Ut.setValue(V,"batchingIdTexture",A._indirectTexture,T),Ut.setOptional(V,A,"batchingColorTexture"),A._colorsTexture!==null&&Ut.setValue(V,"batchingColorTexture",A._colorsTexture,T));let yn=ie.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&Se.update(A,ie,Pt),(ln||rt.receiveShadow!==A.receiveShadow)&&(rt.receiveShadow=A.receiveShadow,Ut.setValue(V,"receiveShadow",A.receiveShadow)),y.isMeshGouraudMaterial&&y.envMap!==null&&(on.envMap.value=ze,on.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),y.isMeshStandardMaterial&&y.envMap===null&&Y.environment!==null&&(on.envMapIntensity.value=Y.environmentIntensity),ln&&(Ut.setValue(V,"toneMappingExposure",M.toneMappingExposure),rt.needsLights&&xn(on,Zn),G&&y.fog===!0&&Ne.refreshFogUniforms(on,G),Ne.refreshMaterialUniforms(on,y,j,ue,p.state.transmissionRenderTarget[R.id]),Qr.upload(V,gi(rt),on,T)),y.isShaderMaterial&&y.uniformsNeedUpdate===!0&&(Qr.upload(V,gi(rt),on,T),y.uniformsNeedUpdate=!1),y.isSpriteMaterial&&Ut.setValue(V,"center",A.center),Ut.setValue(V,"modelViewMatrix",A.modelViewMatrix),Ut.setValue(V,"normalMatrix",A.normalMatrix),Ut.setValue(V,"modelMatrix",A.matrixWorld),y.isShaderMaterial||y.isRawShaderMaterial){let Vt=y.uniformsGroups;for(let Gt=0,An=Vt.length;Gt<An;Gt++){let Ci=Vt[Gt];B.update(Ci,Pt),B.bind(Ci,Pt)}}return Pt}function xn(R,Y){R.ambientLightColor.needsUpdate=Y,R.lightProbe.needsUpdate=Y,R.directionalLights.needsUpdate=Y,R.directionalLightShadows.needsUpdate=Y,R.pointLights.needsUpdate=Y,R.pointLightShadows.needsUpdate=Y,R.spotLights.needsUpdate=Y,R.spotLightShadows.needsUpdate=Y,R.rectAreaLights.needsUpdate=Y,R.hemisphereLights.needsUpdate=Y}function Ln(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(R,Y,ie){we.get(R.texture).__webglTexture=Y,we.get(R.depthTexture).__webglTexture=ie;let y=we.get(R);y.__hasExternalTextures=!0,y.__autoAllocateDepthBuffer=ie===void 0,y.__autoAllocateDepthBuffer||nt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,Y){let ie=we.get(R);ie.__webglFramebuffer=Y,ie.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(R,Y=0,ie=0){U=R,D=Y,N=ie;let y=!0,A=null,G=!1,he=!1;if(R){let ze=we.get(R);if(ze.__useDefaultFramebuffer!==void 0)pe.bindFramebuffer(V.FRAMEBUFFER,null),y=!1;else if(ze.__webglFramebuffer===void 0)T.setupRenderTarget(R);else if(ze.__hasExternalTextures)T.rebindTextures(R,we.get(R.texture).__webglTexture,we.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ke=R.depthTexture;if(ze.__boundDepthTexture!==Ke){if(Ke!==null&&we.has(Ke)&&(R.width!==Ke.image.width||R.height!==Ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(R)}}let Fe=R.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(he=!0);let tt=we.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(tt[Y])?A=tt[Y][ie]:A=tt[Y],G=!0):R.samples>0&&T.useMultisampledRTT(R)===!1?A=we.get(R).__webglMultisampledFramebuffer:Array.isArray(tt)?A=tt[ie]:A=tt,F.copy(R.viewport),W.copy(R.scissor),X=R.scissorTest}else F.copy(De).multiplyScalar(j).floor(),W.copy(Ye).multiplyScalar(j).floor(),X=Qe;if(pe.bindFramebuffer(V.FRAMEBUFFER,A)&&y&&pe.drawBuffers(R,A),pe.viewport(F),pe.scissor(W),pe.setScissorTest(X),G){let ze=we.get(R.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ze.__webglTexture,ie)}else if(he){let ze=we.get(R.texture),Fe=Y||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,ze.__webglTexture,ie||0,Fe)}E=-1},this.readRenderTargetPixels=function(R,Y,ie,y,A,G,he){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=we.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&he!==void 0&&(Te=Te[he]),Te){pe.bindFramebuffer(V.FRAMEBUFFER,Te);try{let ze=R.texture,Fe=ze.format,tt=ze.type;if(!z.textureFormatReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!z.textureTypeReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=R.width-y&&ie>=0&&ie<=R.height-A&&V.readPixels(Y,ie,y,A,Me.convert(Fe),Me.convert(tt),G)}finally{let ze=U!==null?we.get(U).__webglFramebuffer:null;pe.bindFramebuffer(V.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(R,Y,ie,y,A,G,he){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=we.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&he!==void 0&&(Te=Te[he]),Te){let ze=R.texture,Fe=ze.format,tt=ze.type;if(!z.textureFormatReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!z.textureTypeReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=R.width-y&&ie>=0&&ie<=R.height-A){pe.bindFramebuffer(V.FRAMEBUFFER,Te);let Ke=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Ke),V.bufferData(V.PIXEL_PACK_BUFFER,G.byteLength,V.STREAM_READ),V.readPixels(Y,ie,y,A,Me.convert(Fe),Me.convert(tt),0);let St=U!==null?we.get(U).__webglFramebuffer:null;pe.bindFramebuffer(V.FRAMEBUFFER,St);let ut=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Eu(V,ut,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Ke),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,G),V.deleteBuffer(Ke),V.deleteSync(ut),G}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,Y=null,ie=0){R.isTexture!==!0&&(fr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,R=arguments[1]);let y=Math.pow(2,-ie),A=Math.floor(R.image.width*y),G=Math.floor(R.image.height*y),he=Y!==null?Y.x:0,Te=Y!==null?Y.y:0;T.setTexture2D(R,0),V.copyTexSubImage2D(V.TEXTURE_2D,ie,0,0,he,Te,A,G),pe.unbindTexture()};let vi=V.createFramebuffer(),si=V.createFramebuffer();this.copyTextureToTexture=function(R,Y,ie=null,y=null,A=0,G=null){R.isTexture!==!0&&(fr("WebGLRenderer: copyTextureToTexture function signature has changed."),y=arguments[0]||null,R=arguments[1],Y=arguments[2],G=arguments[3]||0,ie=null),G===null&&(A!==0?(fr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),G=A,A=0):G=0);let he,Te,ze,Fe,tt,Ke,St,ut,Ht,Nt=R.isCompressedTexture?R.mipmaps[G]:R.image;if(ie!==null)he=ie.max.x-ie.min.x,Te=ie.max.y-ie.min.y,ze=ie.isBox3?ie.max.z-ie.min.z:1,Fe=ie.min.x,tt=ie.min.y,Ke=ie.isBox3?ie.min.z:0;else{let yn=Math.pow(2,-A);he=Math.floor(Nt.width*yn),Te=Math.floor(Nt.height*yn),R.isDataArrayTexture?ze=Nt.depth:R.isData3DTexture?ze=Math.floor(Nt.depth*yn):ze=1,Fe=0,tt=0,Ke=0}y!==null?(St=y.x,ut=y.y,Ht=y.z):(St=0,ut=0,Ht=0);let Tt=Me.convert(Y.format),rt=Me.convert(Y.type),jt;Y.isData3DTexture?(T.setTexture3D(Y,0),jt=V.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(T.setTexture2DArray(Y,0),jt=V.TEXTURE_2D_ARRAY):(T.setTexture2D(Y,0),jt=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,Y.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,Y.unpackAlignment);let Dt=V.getParameter(V.UNPACK_ROW_LENGTH),Pt=V.getParameter(V.UNPACK_IMAGE_HEIGHT),nn=V.getParameter(V.UNPACK_SKIP_PIXELS),ln=V.getParameter(V.UNPACK_SKIP_ROWS),Zn=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,Nt.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Nt.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Fe),V.pixelStorei(V.UNPACK_SKIP_ROWS,tt),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Ke);let Ut=R.isDataArrayTexture||R.isData3DTexture,on=Y.isDataArrayTexture||Y.isData3DTexture;if(R.isDepthTexture){let yn=we.get(R),Vt=we.get(Y),Gt=we.get(yn.__renderTarget),An=we.get(Vt.__renderTarget);pe.bindFramebuffer(V.READ_FRAMEBUFFER,Gt.__webglFramebuffer),pe.bindFramebuffer(V.DRAW_FRAMEBUFFER,An.__webglFramebuffer);for(let Ci=0;Ci<ze;Ci++)Ut&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,we.get(R).__webglTexture,A,Ke+Ci),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,we.get(Y).__webglTexture,G,Ht+Ci)),V.blitFramebuffer(Fe,tt,he,Te,St,ut,he,Te,V.DEPTH_BUFFER_BIT,V.NEAREST);pe.bindFramebuffer(V.READ_FRAMEBUFFER,null),pe.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(A!==0||R.isRenderTargetTexture||we.has(R)){let yn=we.get(R),Vt=we.get(Y);pe.bindFramebuffer(V.READ_FRAMEBUFFER,vi),pe.bindFramebuffer(V.DRAW_FRAMEBUFFER,si);for(let Gt=0;Gt<ze;Gt++)Ut?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,yn.__webglTexture,A,Ke+Gt):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,yn.__webglTexture,A),on?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Vt.__webglTexture,G,Ht+Gt):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Vt.__webglTexture,G),A!==0?V.blitFramebuffer(Fe,tt,he,Te,St,ut,he,Te,V.COLOR_BUFFER_BIT,V.NEAREST):on?V.copyTexSubImage3D(jt,G,St,ut,Ht+Gt,Fe,tt,he,Te):V.copyTexSubImage2D(jt,G,St,ut,Fe,tt,he,Te);pe.bindFramebuffer(V.READ_FRAMEBUFFER,null),pe.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else on?R.isDataTexture||R.isData3DTexture?V.texSubImage3D(jt,G,St,ut,Ht,he,Te,ze,Tt,rt,Nt.data):Y.isCompressedArrayTexture?V.compressedTexSubImage3D(jt,G,St,ut,Ht,he,Te,ze,Tt,Nt.data):V.texSubImage3D(jt,G,St,ut,Ht,he,Te,ze,Tt,rt,Nt):R.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,G,St,ut,he,Te,Tt,rt,Nt.data):R.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,G,St,ut,Nt.width,Nt.height,Tt,Nt.data):V.texSubImage2D(V.TEXTURE_2D,G,St,ut,he,Te,Tt,rt,Nt);V.pixelStorei(V.UNPACK_ROW_LENGTH,Dt),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Pt),V.pixelStorei(V.UNPACK_SKIP_PIXELS,nn),V.pixelStorei(V.UNPACK_SKIP_ROWS,ln),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Zn),G===0&&Y.generateMipmaps&&V.generateMipmap(jt),pe.unbindTexture()},this.copyTextureToTexture3D=function(R,Y,ie=null,y=null,A=0){return R.isTexture!==!0&&(fr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ie=arguments[0]||null,y=arguments[1]||null,R=arguments[2],Y=arguments[3],A=arguments[4]||0),fr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,Y,ie,y,A)},this.initRenderTarget=function(R){we.get(R).__webglFramebuffer===void 0&&T.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?T.setTextureCube(R,0):R.isData3DTexture?T.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?T.setTexture2DArray(R,0):T.setTexture2D(R,0),pe.unbindTexture()},this.resetState=function(){D=0,N=0,U=null,pe.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Lt._getUnpackColorSpace()}};var rf=new wn,sl=new K,$i=class extends ko{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new sn(e,3)),this.setAttribute("uv",new sn(t,2))}applyMatrix4(e){let t=this.attributes.instanceStart,i=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),i.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let i=new ks(t,6,1);return this.setAttribute("instanceStart",new zi(i,3,0)),this.setAttribute("instanceEnd",new zi(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let i=new ks(t,6,1);return this.setAttribute("instanceColorStart",new zi(i,3,0)),this.setAttribute("instanceColorEnd",new zi(i,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new Ro(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wn);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),rf.setFromBufferAttribute(t),this.boundingBox.union(rf))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oi),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)sl.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(sl)),sl.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(sl));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}};$e.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new At(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};ti.line={uniforms:Xo.merge([$e.common,$e.fog,$e.line]),vertexShader:`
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
		`};var Fs=class extends fi{constructor(e){super({type:"LineMaterial",uniforms:Xo.clone(ti.line.uniforms),vertexShader:ti.line.vertexShader,fragmentShader:ti.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var Vh=new $t,of=new K,af=new K,Fn=new $t,On=new $t,Yi=new $t,Hh=new K,Gh=new It,Bn=new Do,cf=new K,rl=new wn,ol=new Oi,Zi=new $t,Ji,yr;function lf(n,e,t){return Zi.set(0,0,-e,1).applyMatrix4(n.projectionMatrix),Zi.multiplyScalar(1/Zi.w),Zi.x=yr/t.width,Zi.y=yr/t.height,Zi.applyMatrix4(n.projectionMatrixInverse),Zi.multiplyScalar(1/Zi.w),Math.abs(Math.max(Zi.x,Zi.y))}function p0(n,e){let t=n.matrixWorld,i=n.geometry,s=i.attributes.instanceStart,r=i.attributes.instanceEnd,o=Math.min(i.instanceCount,s.count);for(let a=0,c=o;a<c;a++){Bn.start.fromBufferAttribute(s,a),Bn.end.fromBufferAttribute(r,a),Bn.applyMatrix4(t);let h=new K,d=new K;Ji.distanceSqToSegment(Bn.start,Bn.end,d,h),d.distanceTo(h)<yr*.5&&e.push({point:d,pointOnLine:h,distance:Ji.origin.distanceTo(d),object:n,face:null,faceIndex:a,uv:null,uv1:null})}}function m0(n,e,t){let i=e.projectionMatrix,r=n.material.resolution,o=n.matrixWorld,a=n.geometry,c=a.attributes.instanceStart,h=a.attributes.instanceEnd,d=Math.min(a.instanceCount,c.count),u=-e.near;Ji.at(1,Yi),Yi.w=1,Yi.applyMatrix4(e.matrixWorldInverse),Yi.applyMatrix4(i),Yi.multiplyScalar(1/Yi.w),Yi.x*=r.x/2,Yi.y*=r.y/2,Yi.z=0,Hh.copy(Yi),Gh.multiplyMatrices(e.matrixWorldInverse,o);for(let f=0,m=d;f<m;f++){if(Fn.fromBufferAttribute(c,f),On.fromBufferAttribute(h,f),Fn.w=1,On.w=1,Fn.applyMatrix4(Gh),On.applyMatrix4(Gh),Fn.z>u&&On.z>u)continue;if(Fn.z>u){let I=Fn.z-On.z,M=(Fn.z-u)/I;Fn.lerp(On,M)}else if(On.z>u){let I=On.z-Fn.z,M=(On.z-u)/I;On.lerp(Fn,M)}Fn.applyMatrix4(i),On.applyMatrix4(i),Fn.multiplyScalar(1/Fn.w),On.multiplyScalar(1/On.w),Fn.x*=r.x/2,Fn.y*=r.y/2,On.x*=r.x/2,On.y*=r.y/2,Bn.start.copy(Fn),Bn.start.z=0,Bn.end.copy(On),Bn.end.z=0;let b=Bn.closestPointToPointParameter(Hh,!0);Bn.at(b,cf);let v=_h.lerp(Fn.z,On.z,b),p=v>=-1&&v<=1,S=Hh.distanceTo(cf)<yr*.5;if(p&&S){Bn.start.fromBufferAttribute(c,f),Bn.end.fromBufferAttribute(h,f),Bn.start.applyMatrix4(o),Bn.end.applyMatrix4(o);let I=new K,M=new K;Ji.distanceSqToSegment(Bn.start,Bn.end,M,I),t.push({point:M,pointOnLine:I,distance:Ji.origin.distanceTo(M),object:n,face:null,faceIndex:f,uv:null,uv1:null})}}}var ms=class extends Qt{constructor(e=new $i,t=new Fs({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,i=e.attributes.instanceEnd,s=new Float32Array(2*t.count);for(let o=0,a=0,c=t.count;o<c;o++,a+=2)of.fromBufferAttribute(t,o),af.fromBufferAttribute(i,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+of.distanceTo(af);let r=new ks(s,2,1);return e.setAttribute("instanceDistanceStart",new zi(r,1,0)),e.setAttribute("instanceDistanceEnd",new zi(r,1,1)),this}raycast(e,t){let i=this.material.worldUnits,s=e.camera;s===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;Ji=e.ray;let o=this.matrixWorld,a=this.geometry,c=this.material;yr=c.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),ol.copy(a.boundingSphere).applyMatrix4(o);let h;if(i)h=yr*.5;else{let u=Math.max(s.near,ol.distanceToPoint(Ji.origin));h=lf(s,u,c.resolution)}if(ol.radius+=h,Ji.intersectsSphere(ol)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),rl.copy(a.boundingBox).applyMatrix4(o);let d;if(i)d=yr*.5;else{let u=Math.max(s.near,rl.distanceToPoint(Ji.origin));d=lf(s,u,c.resolution)}rl.expandByScalar(d),Ji.intersectsBox(rl)!==!1&&(i?p0(this,t):m0(this,s,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(Vh),this.material.uniforms.resolution.value.set(Vh.z,Vh.w))}};var ff=180/Math.PI,_r=1e-4,hf=n=>n.kind==="face"&&(n.type==="c"||n.type==="k"||n.type==="t")||n.kind==="edge"&&n.type==="c"?{o:n.o,d:n.d}:null,Xh=n=>n.kind==="point"?n.p:n.kind==="face"&&n.type==="s"||n.kind==="edge"&&n.type==="c"?n.o:null,Zo=n=>n.kind==="face"&&(n.type==="c"||n.type==="s")||n.kind==="edge"&&n.type==="c"?n.r:n.kind==="point"?0:null,df=n=>n.kind==="face"&&n.type==="p"?{o:n.o,n:n.n}:null,uf=n=>n.kind==="edge"&&n.type==="l"?{o:n.a,d:n.b.clone().sub(n.a).normalize()}:null;function cl(n,e){let t=n.o.clone().sub(e.o),i=new K().crossVectors(n.d,e.d),s=i.length();return s<_r?t.sub(n.d.clone().multiplyScalar(t.dot(n.d))).length():Math.abs(t.dot(i))/s}var g0=(n,e)=>{let t=n.clone().sub(e.o);return t.sub(e.d.clone().multiplyScalar(t.dot(e.d))).length()},al=(n,e)=>Math.acos(Math.min(1,Math.abs(n.dot(e))))*ff;function qh(n,e,t){let i=1/0,s=-1/0,r=n.pts;if(!r||!r.length){let a=(Xh(n)||t).clone().sub(t).dot(e);return[a,a]}for(let o=0;o<r.length;o+=3){let a=(r[o]-t.x)*e.x+(r[o+1]-t.y)*e.y+(r[o+2]-t.z)*e.z;a<i&&(i=a),a>s&&(s=a)}return[i,s]}function pf(n,e){let t=n.length/3,i=e.length/3,s=Math.max(1,Math.ceil(Math.sqrt(t*i/4e6))),r=1/0,o=0,a=0;for(let d=0;d<t;d+=s){let u=n[3*d],f=n[3*d+1],m=n[3*d+2];for(let l=0;l<i;l+=s){let b=e[3*l]-u,v=e[3*l+1]-f,p=e[3*l+2]-m,S=b*b+v*v+p*p;S<r&&(r=S,o=d,a=l)}}let c=new K(n[3*o],n[3*o+1],n[3*o+2]),h=new K(e[3*a],e[3*a+1],e[3*a+2]);return{d:Math.sqrt(r),p:c,q:h,approx:s>1}}var v0={p:"Plane",c:"Cylinder",k:"Cone",s:"Sphere",t:"Torus",o:"Surface",l:"Line",a:"Arc"};function Jo(n){if(n.kind==="part")return"Part";if(n.kind==="point")return"Point";if(n.kind==="edge")return n.type==="c"?Math.abs(n.length-2*Math.PI*n.r)<.001*n.r?"Circle":"Arc":n.type==="l"?"Line":"Edge";let e=v0[n.type]||"Face";return(n.type==="c"||n.type==="k"||n.type==="s")&&n.inner?e+" (hole)":e}function x0(n){let e=[];if(n.kind==="part")return n.volume&&e.push(["Volume",n.volume,"\xB3"]),n.area&&e.push(["Surface area",n.area,"\xB2"]),n.size&&e.push(["Size",n.size.map(t=>t.toFixed(2)).join(" \xD7 "),""]),e;if(n.kind==="point")return[["x",n.p.x,""],["y",n.p.y,""],["z",n.p.z,""]];if(n.kind==="edge"){if(n.type==="c"){let t=Math.abs(n.length-2*Math.PI*n.r)<.001*n.r;e.push(["Diameter",2*n.r],["Radius",n.r]),t||e.push(["Arc length",n.length])}else e.push(["Length",n.length]);return e}if(n.type==="c"&&e.push(["Diameter",2*n.r]),n.type==="s"&&e.push(["Diameter",2*n.r]),n.type==="k"&&e.push(["Half-angle",n.half*ff,"\xB0"]),n.type==="t"&&e.push(["Major radius",n.R],["Minor radius",n.r]),e.push(["Area",n.area,"\xB2"]),n.type==="c"&&n.pts){let[t,i]=qh(n,n.d,n.o);e.push(["Length along axis",i-t])}return e}function y0(n,e,t,i){let s=cl(t,i),r=Zo(n),o=Zo(e),a,c=s+r+o;s>=r+o?a=s-r-o:s<=Math.abs(r-o)?a=Math.abs(r-o)-s:a=0;let[h,d]=qh(n,t.d,t.o),[u,f]=qh(e,t.d,t.o),m=Math.max(0,u-d,h-f),l=Math.max(Math.abs(f-h),Math.abs(d-u)),b=[["Centre distance",s]];return m>1e-6&&b.push(["Axial gap",m]),b.unshift(["Minimum distance",Math.hypot(a,m)]),b.push(["Maximum distance",Math.hypot(c,l)]),b}function _0(n,e){let t=df(n),i=df(e),s=hf(n),r=hf(e),o=uf(n),a=uf(e),c=Xh(n),h=Xh(e);if(t&&i)return Math.abs(t.n.dot(i.n))>1-_r?[["Distance",Math.abs(i.o.clone().sub(t.o).dot(t.n))]]:[["Angle",al(t.n,i.n),"\xB0"],...Yo(n,e)];let d=t||i,u=t?r||a:s||o,f=t?e:n;if(d&&u){let v=Math.abs(u.d.dot(d.n));if(v<_r){let p=Math.abs(u.o.clone().sub(d.o).dot(d.n)),S=Zo(f);return S?[["Minimum distance",Math.max(0,p-S)],["Centre distance",p],["Maximum distance",p+S]]:[["Distance",p]]}return v>1-_r&&f.kind==="edge"&&f.type==="c"?[["Distance",Math.abs(f.o.clone().sub(d.o).dot(d.n))]]:[["Angle",90-al(u.d,d.n),"\xB0"],...Yo(n,e)]}if(s&&r)return Math.abs(s.d.dot(r.d))>1-_r?y0(n,e,s,r):[["Angle between axes",al(s.d,r.d),"\xB0"],["Axis distance",cl(s,r)],...Yo(n,e)];let m=v=>v.kind==="point"?v.p:null,l=m(n),b=m(e);if(l&&(r||a)||b&&(s||o)){let v=l||b,p=l?r||a:s||o,S=l?e:n,I=g0(v,p),M=Zo(S);return M?[["Minimum distance",Math.abs(I-M)],["Distance to axis",I],["Maximum distance",I+M]]:[["Distance",I]]}if(l&&i||b&&t){let v=l||b,p=t||i;return[["Distance",Math.abs(v.clone().sub(p.o).dot(p.n))]]}if(o&&a)return Math.abs(o.d.dot(a.d))>1-_r?[["Distance",cl(o,a)]]:[["Angle",al(o.d,a.d),"\xB0"],...Yo(n,e)];if(o&&r||a&&s){let v=o||a,p=s||r;if(Math.abs(v.d.dot(p.d))>1-_r){let S=s?n:e,I=cl(v,p);return[["Minimum distance",Math.max(0,I-Zo(S))],["Distance to axis",I]]}}if(c&&h){let v=[["Centre distance",c.distanceTo(h)]],p=h.clone().sub(c);return v.push(["\u0394x",p.x],["\u0394y",p.y],["\u0394z",p.z]),v}return Yo(n,e)}function Yo(n,e){if(!n.pts||!e.pts)return[];let t=pf(n.pts,e.pts),i=t.q.clone().sub(t.p);return[["Minimum distance"+(t.approx?" (approx.)":""),t.d],["\u0394x",i.x],["\u0394y",i.y],["\u0394z",i.z]]}function $h(n){if(!n.length)return{rows:[]};if(n.length===1)return{rows:x0(n[0])};if(n.length===2){let s=_0(n[0],n[1]),r=null,[o,a]=n;if(o.kind==="point"&&a.kind==="point"){r=[o.p,a.p];let c=a.p.clone().sub(o.p);return{rows:[["Distance",c.length()],["\u0394x",c.x],["\u0394y",c.y],["\u0394z",c.z]],line:r}}if(s.some(c=>/^Minimum/.test(c[0]))&&o.pts&&a.pts){let c=pf(o.pts,a.pts);c.d>1e-6&&(r=[c.p,c.q])}return{rows:s,line:r}}let e=n.filter(s=>s.kind==="face"),t=n.filter(s=>s.kind==="edge"),i=[];return e.length&&i.push([`Total area (${e.length} faces)`,e.reduce((s,r)=>s+r.area,0),"\xB2"]),t.length&&i.push([`Total length (${t.length} edges)`,t.reduce((s,r)=>s+r.length,0)]),{rows:i}}function mf(n,e){let t=0,i=0,s=[1/0,1/0,1/0],r=[-1/0,-1/0,-1/0];for(let o=0;o<n.length;o+=3)for(let a=0;a<3;a++)s[a]=Math.min(s[a],n[o+a]),r[a]=Math.max(r[a],n[o+a]);for(let o=0;o<e.length;o+=3){let a=e[o]*3,c=e[o+1]*3,h=e[o+2]*3,d=n[a],u=n[a+1],f=n[a+2],m=n[c],l=n[c+1],b=n[c+2],v=n[h],p=n[h+1],S=n[h+2];t+=(d*(l*S-b*p)-u*(m*S-b*v)+f*(m*p-l*v))/6;let I=m-d,M=l-u,O=b-f,D=v-d,N=p-u,U=S-f;i+=Math.hypot(M*U-O*N,O*D-I*U,I*N-M*D)/2}return{volume:Math.abs(t),area:i,size:[0,1,2].map(o=>r[o]-s[o])}}var ht=K,br=Math.PI,ll=30*br/180;function b0(n,e){let t=n.length/3,i=new Int32Array(n.buffer,n.byteOffset,n.length),s=16;for(;s<t*2;)s*=2;let r=new Int32Array(s).fill(-1),o=new Uint32Array(t),a=0;for(let c=0;c<t;c++){let h=i[3*c],d=i[3*c+1],u=i[3*c+2],f=Math.imul(Math.imul(Math.imul(h,73856093)^d,19349663)^u,83492791);for(f=(f^f>>>15)&s-1;r[f]>=0;f=f+1&s-1){let m=r[f];if(i[3*m]===h&&i[3*m+1]===d&&i[3*m+2]===u)break}r[f]<0?r[f]=c:a++,o[c]=r[f]}return a?Uint32Array.from(e,c=>o[c]):e}function w0(n,e,t=null,i=null){let s=b0(n,e),r=s.length/3,o=n.length/3,a=new Float32Array(r*3),c=new Float32Array(r*3),h=Math.cos(35*br/180);for(let U=0;U<r;U++){let E=s[3*U]*3,_=s[3*U+1]*3,F=s[3*U+2]*3,W=n[_]-n[E],X=n[_+1]-n[E+1],Z=n[_+2]-n[E+2],te=n[F]-n[E],q=n[F+1]-n[E+1],ue=n[F+2]-n[E+2],j=X*ue-Z*q,Ee=Z*te-W*ue,Ce=W*q-X*te,De=Math.hypot(j,Ee,Ce)||1;a[3*U]=j,a[3*U+1]=Ee,a[3*U+2]=Ce,c[3*U]=j/De,c[3*U+1]=Ee/De,c[3*U+2]=Ce/De}let d=new Uint32Array(o+1);for(let U=0;U<s.length;U++)d[s[U]+1]++;for(let U=0;U<o;U++)d[U+1]+=d[U];let u=d.slice(0,o),f=new Uint32Array(s.length);for(let U=0;U<s.length;U++)f[u[s[U]]++]=U;let m=t?new Int32Array(r).fill(-1):null,l=[0,0,0];t&&t.forEach((U,E)=>{U.v?.length&&m.fill(E,U.t0,U.t0+U.n)});let b=(U,E)=>{let _=c[3*U],F=c[3*U+1],W=c[3*U+2],X=m&&m[U]>=0?t[m[U]]:null,Z=0,te=0,q=0;if(X){let ue=X.v,j=n[3*E]-ue[0],Ee=n[3*E+1]-ue[1],Ce=n[3*E+2]-ue[2];if(X.type==="p")Z=ue[3],te=ue[4],q=ue[5];else if(X.type==="s")Z=j,te=Ee,q=Ce;else{let Qe=j*ue[3]+Ee*ue[4]+Ce*ue[5];Z=j-Qe*ue[3],te=Ee-Qe*ue[4],q=Ce-Qe*ue[5];let fe=Math.hypot(Z,te,q);if(fe<.001)Z=te=q=0;else if(X.type==="k"){let xe=Math.sign(Qe)*Math.sin(Math.abs(ue[6])),Ie=Math.cos(ue[6])/fe;Z=Z*Ie-xe*ue[3],te=te*Ie-xe*ue[4],q=q*Ie-xe*ue[5]}else if(X.type==="t"){let xe=ue[6]/fe;Z=j-Z*xe,te=Ee-te*xe,q=Ce-q*xe}}let De=Math.hypot(Z,te,q),Ye=De&&(Z*_+te*F+q*W)/De;if(Math.abs(Ye)>.5){let Qe=Math.sign(Ye)/De;return l[0]=Z*Qe,l[1]=te*Qe,l[2]=q*Qe,l}}return l[0]=_,l[1]=F,l[2]=W,l},v=U=>{let E=U-U%3,_=s[U]*3,F=s[E+(U+1)%3]*3,W=s[E+(U+2)%3]*3,X=n[F]-n[_],Z=n[F+1]-n[_+1],te=n[F+2]-n[_+2],q=n[W]-n[_],ue=n[W+1]-n[_+1],j=n[W+2]-n[_+2];return Math.atan2(Math.hypot(Z*j-te*ue,te*q-X*j,X*ue-Z*q),X*q+Z*ue+te*j)},p=new Uint32Array(s.length),S=[],I=[],M=new Float32Array(Math.max(9,o*3*1.5)|0),O=new Float32Array(M.length),D=0;for(let U=0;U<o;U++){S.length=0,I.length=0;let E=D;for(let _=d[U];_<d[U+1];_++){let F=f[_],W=F/3|0,X=0;for(;X<S.length;X++){let q=S[X];if(c[3*W]*c[3*q]+c[3*W+1]*c[3*q+1]+c[3*W+2]*c[3*q+2]>=h)break}X===S.length&&(S.push(W),I.push(0,0,0));let Z=v(F),te=b(W,U);I[3*X]+=Z*te[0],I[3*X+1]+=Z*te[1],I[3*X+2]+=Z*te[2],p[F]=E+X}if((D+S.length)*3>M.length){let _=F=>{let W=new Float32Array(F.length*2);return W.set(F),W};M=_(M),O=_(O)}for(let _=0;_<S.length;_++){let F=I[3*_],W=I[3*_+1],X=I[3*_+2],Z=Math.hypot(F,W,X)||1,te=3*D++;M[te]=n[3*U],M[te+1]=n[3*U+1],M[te+2]=n[3*U+2],O[te]=F/Z,O[te+1]=W/Z,O[te+2]=X/Z,i?.push(U)}}let N=new Mn;return N.setAttribute("position",new tn(M.slice(0,3*D),3)),N.setAttribute("normal",new tn(O.slice(0,3*D),3)),N.setIndex(new tn(D>65535?p:Uint16Array.from(p),1)),N.computeBoundingSphere(),N}function Ko(n){return new $i().setPositions(n)}var gf=new $i,jo=["#2c4a9a","#3b7dc4","#4fb0c6","#7cc79a","#c5dc7a","#f2e36b","#f5b14c","#ee8a3a"],Yh="#b3122e";function vf(n){return n._g?n._g:n._g=n.meshes.map(e=>{let t=e.edges?Ko(e.edges):null,i=()=>t||(t=(()=>{let r=new Mn;return r.setAttribute("position",new tn(e.pos,3)),r.setIndex(new tn(e.idx,1)),e.crease=new ir(r,e.res?50:30).attributes.position.array,Ko(e.crease)})()),s=e.res?[]:null;return{geom:w0(e.pos,e.idx,e.faces,s),from:s,edgesOf:i,soft:e.soft?Ko(e.soft):null}})}function hl(n){if(n._faces)return n._faces;let e=n.idx.length/3,t=new Int32Array(e);if(n.faces)return n.faces.forEach((u,f)=>t.fill(f,u.t0,u.t0+u.n)),n._faces={list:n.faces,tri:t,cad:!0};let i=n.pos,s=n.idx,r=new Float32Array(e*3),o=new Float32Array(e);for(let u=0;u<e;u++){let f=s[3*u]*3,m=s[3*u+1]*3,l=s[3*u+2]*3,b=i[m]-i[f],v=i[m+1]-i[f+1],p=i[m+2]-i[f+2],S=i[l]-i[f],I=i[l+1]-i[f+1],M=i[l+2]-i[f+2],O=v*M-p*I,D=p*S-b*M,N=b*I-v*S,U=Math.hypot(O,D,N)||1;r[3*u]=O/U,r[3*u+1]=D/U,r[3*u+2]=N/U,o[u]=U/2}let a=new Map;for(let u=0;u<e;u++)for(let f=0;f<3;f++){let m=s[3*u+f],l=s[3*u+(f+1)%3],b=m<l?m*4294967296+l:l*4294967296+m,v=a.get(b);v?v.push(u):a.set(b,[u])}t.fill(-1);let c=[],h=Math.cos(30*br/180),d=[];for(let u=0;u<e;u++){if(t[u]>=0)continue;let f=c.length,m=[],l=!0,b=0;for(t[u]=f,d.push(u);d.length;){let p=d.pop();m.push(p),b+=o[p],r[3*p]*r[3*u]+r[3*p+1]*r[3*u+1]+r[3*p+2]*r[3*u+2]<.99995&&(l=!1);for(let S=0;S<3;S++){let I=s[3*p+S],M=s[3*p+(S+1)%3],O=I<M?I*4294967296+M:M*4294967296+I;for(let D of a.get(O))t[D]<0&&r[3*p]*r[3*D]+r[3*p+1]*r[3*D+1]+r[3*p+2]*r[3*D+2]>=h&&(t[D]=f,d.push(D))}}let v=s[3*u]*3;c.push(l?{tris:Uint32Array.from(m),type:"p",size:b,v:[i[v],i[v+1],i[v+2],r[3*u],r[3*u+1],r[3*u+2]]}:{tris:Uint32Array.from(m),type:"o",size:b,v:[]})}return n._faces={list:c,tri:t,cad:!1}}function xf(n,e){if(n.tris)for(let t of n.tris)e(t);else for(let t=n.t0;t<n.t0+n.n;t++)e(t)}var yf={steel:["#a9aeb3",1,.3],stainless:["#c2c6ca",1,.25],aluminium:["#c4c8cd",.95,.42],aluminum:["#c4c8cd",.95,.42],anodized:[null,.6,.45],brass:["#c9a85a",1,.3],copper:["#c47a48",1,.3],chrome:["#d9dde0",1,.12],iron:["#6d7176",1,.5],plastic:[null,0,.55],rubber:[null,0,.9],pcb:[null,0,.42],glass:["#e8f0f4",0,.05]},M0=[[/bearing|\bballs?\b|\broller/i,"chrome"],[/magnet/i,"steel"],[/screw|bolt|\bnut\b|washer|dowel|\bpins?\b|stud|shaft|spring|\bkey\b/i,"steel"],[/pcb|board|chip|connector|capacitor/i,"pcb"],[/copper|coil|wire/i,"copper"],[/brass/i,"brass"],[/rubber|o-?ring|tyre|tire|belt/i,"rubber"],[/print|pla\b|petg|nylon|pa11|pa12|abs\b|plastic|cover/i,"plastic"],[/housing|plate|bracket|carrier|frame|extrusion|profile|hub|flange|body/i,"aluminium"]],S0=n=>yf[n.mat]||yf[(M0.find(e=>e[0].test(n.n.split(/[:,(]/)[0]))||[])[1]]||[null,.15,.5];function dl(n,e={}){Lt.enabled=!1;let t=new eo({antialias:!0,stencil:!0,alpha:!1});t.setPixelRatio(Math.min(window.devicePixelRatio||1,e.maxPixelRatio||2)),t.outputColorSpace=bi,t.localClippingEnabled=!0;let i=t.domElement;i.tabIndex=0,i.style.display="block",i.style.width=i.style.height="100%",i.style.outline="none",i.style.touchAction="none",n.insertBefore(i,n.firstChild);let s=new Cs,r=new Rn(30,1,.1,5e3),o=new us(-1,1,1,-1,.1,5e3),a=r,c={hemi:.52*br,sun:.72*br,fill:.2*br},h=new ar(16777215,7038560,c.hemi),d=new Ls(16775923,c.sun),u=new Ls(14674175,c.fill);s.add(h,d,d.target,u,u.target),t.shadowMap.type=$r,d.shadow.mapSize.set(2048,2048),d.shadow.bias=-4e-4,d.shadow.normalBias=.04;let f=new ni(new ht(0,0,-1),1e9),m=new In,l=new In,b=new In;s.add(m,l,b);let v={value:0},p={value:0},S={value:0},I=x=>{let L=new Rs(Object.assign({metalness:.15,roughness:.42,side:Pn,clippingPlanes:[f],polygonOffset:!0,polygonOffsetFactor:0,polygonOffsetUnits:1},x));return L.onBeforeCompile=P=>{Object.assign(P.uniforms,{faceK:v,faceC:p,faceHi:S}),P.vertexShader=`uniform float faceK, faceC, faceHi;
`+P.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
      { vec3 nv = normalize( normalMatrix * normal ); vec4 q = mvPosition;
        q.z -= min( faceHi, ( faceC - faceK * q.z ) * length( nv.xy ) / max( abs( nv.z ), 0.02 ) );
        q = projectionMatrix * q; gl_Position.z = q.z / q.w * gl_Position.w; }`),P.fragmentShader=P.fragmentShader.replace("#include <opaque_fragment>",`{ float top = max( outgoingLight.r, max( outgoingLight.g, outgoingLight.b ) );
        if ( top > 0.8 ) outgoingLight *= ( 0.8 + 0.2 * ( 1.0 - exp( ( 0.8 - top ) * 5.0 ) ) ) / top; }
      #include <opaque_fragment>`)},L},M={lo:{value:0},hi:{value:1},amp:{value:0}},O=new Map;function D(x){if(O.has(x))return O.get(x);let L=I({color:"#ffffff",metalness:0,roughness:.8}),P=L.onBeforeCompile;return O.set(x,L),L.customProgramCacheKey=()=>"cv-result",L.onBeforeCompile=J=>{P(J),Object.assign(J.uniforms,{rLo:M.lo,rHi:M.hi,rLim:{value:x},rAmp:M.amp}),J.vertexShader=`attribute float rv; attribute vec3 rd; uniform float rAmp; varying float vRv;
`+J.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vRv = rv; transformed += rAmp * rd;`);let ke=jo.length-1,me=Xe=>{let Pe=new yt(Xe);return`vec3(${[Pe.r,Pe.g,Pe.b].map(We=>We.toFixed(5)).join()})`};J.fragmentShader=`uniform float rLo, rHi, rLim; varying float vRv;
      vec3 ramp( float t ) { vec3 c = ${me(jo[0])}; ${jo.slice(1).map((Xe,Pe)=>`c = mix( c, ${me(Xe)}, clamp( t * ${ke}.0 - ${Pe}.0, 0.0, 1.0 ) );`).join(" ")} return c; }
      `+J.fragmentShader.replace("#include <opaque_fragment>",`{ float lit = clamp( dot( outgoingLight, vec3( 0.3333 ) ), 0.0, 1.0 );
        outgoingLight = ( vRv > rLim ? ${me(Yh)} : ramp( clamp( ( vRv - rLo ) / ( rHi - rLo ), 0.0, 1.0 ) ) ) * mix( 0.62, 1.04, lit ); }
      #include <opaque_fragment>`)},L}let N=()=>t.getPixelRatio(),U=.06,E={value:0},_={value:0},F={value:0},W=x=>{let L=new Fs(Object.assign({side:Pn,color:0,linewidth:1,transparent:!0,depthWrite:!1,clippingPlanes:[f]},x));return L.onBeforeCompile=P=>{Object.assign(P.uniforms,{lineBias:E,lineK:_,lineHi:F}),P.vertexShader=`uniform float lineBias, lineK, lineHi;
`+P.vertexShader.replace("vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );","vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 ); start.z += min(lineHi, lineBias - lineK * start.z); end.z += min(lineHi, lineBias - lineK * end.z);")},L},X=W({transparent:!1}),Z=W({transparent:!1}),te=[X,Z],q=I({color:3126106}),ue=I({color:14696506,transparent:!0,opacity:.3,depthWrite:!1}),j=(x,L)=>new Mi({depthWrite:!1,depthTest:!1,colorWrite:!1,stencilWrite:!0,stencilFunc:nr,side:x,clippingPlanes:[f],stencilFail:L,stencilZFail:L,stencilZPass:L}),Ee=j(gn,Ho),Ce=j(di,Go),De=new Vi(1,1),Ye=W({transparent:!1,depthWrite:!0,clippingPlanes:[]});te.push(Ye);let Qe=new ms(new $i,Ye);Qe.renderOrder=1e7,Qe.frustumCulled=!1,Qe.visible=!1,s.add(Qe);let fe=new In;s.add(fe);let xe=(x,L)=>I({color:x,emissive:x,emissiveIntensity:.35,transparent:!0,opacity:L,depthWrite:!1,polygonOffsetUnits:-4}),Ie=xe(15764480,.85),Ue=xe(16101441,.45),ct=xe(16761963,.32),et=W({color:15227148,transparent:!1}),st=W({color:16097024,transparent:!1});te.push(et,st);let re={under:!1,edges:e.edges!==!1,tangent:e.tangent===!0,photo:!1,ortho:!1,explode:0,bend:!1,result:-1,axis:"off",normal:new ht(1,0,0),at:0,flip:!1,preset:-1},ye={target:new ht,dist:100,q:new ei,R:50,C:new ht},mt=new wn,V=new ht,Ct=[],nt=null,z=[],pe=null,Le=!0,we=[-1,1],T=!1,w={},H=(x,L)=>(w[x]||[]).forEach(P=>P(L)),le=()=>{Le=!0,H("change")};function ee(){let x=getComputedStyle(n),L=(P,J)=>x.getPropertyValue(P).trim()||J;s.background=new yt(e.background||L("--cv-view","#dfe3e8")),X.color.set(L("--cv-edge","#2b3033")),Z.color.set(L("--cv-soft-edge","#9aa3a8")),Ye.color.set(L("--cv-cut","#000000")),gt()}let oe=.42,Ze=.27,Ne=x=>.2126*x.r+.7152*x.g+.0722*x.b;function Oe(x,L){let P=new yt(x),J=Ne(P);if(!L||J>=oe)return P;let ke=Ze+J*(oe-Ze)/oe-J;return P.setRGB(Math.min(1,P.r+ke),Math.min(1,P.g+ke),Math.min(1,P.b+ke))}function gt(){let x=Ne(s.background)<.25;for(let L of z)L.sm.color.copy(Oe(L.p.c,x)),L.capMat.color.copy(Oe(L.p.c,x&&!re.photo)).multiplyScalar(.92),re.photo&&L.capMat.color.convertSRGBToLinear();Le=!0}let Re=null;function Je(){let x=new Cs,L=new sr(100,32,16),P=L.attributes.position,J=[];for(let Pe=0;Pe<P.count;Pe++){let We=.5+.5*P.getZ(Pe)/100;J.push(.16+.5*We,.17+.5*We,.19+.52*We)}L.setAttribute("color",new sn(J,3)),x.add(new Qt(L,new Mi({vertexColors:!0,side:gn})));let ke=(Pe,We,ve,Ve,je,vt)=>{let it=new Qt(new Vi(Pe,We),new Mi({color:new yt(vt,vt,vt),side:Pn}));it.position.set(ve,Ve,je),it.lookAt(0,0,0),x.add(it)};ke(60,40,0,40,70,6),ke(40,30,-70,-30,20,3),ke(40,30,75,-20,10,2.5),ke(80,20,0,60,-60,1.2);let me=new Ns(t),Xe=me.fromScene(x,.035).texture;return me.dispose(),Xe}function ce(x){let[L,P,J]=S0(x);return new rr({color:new yt(L||x.c).convertSRGBToLinear(),metalness:P,roughness:J,clearcoat:P?0:.25,clearcoatRoughness:.4,transparent:x.a<1,opacity:x.a,depthWrite:x.a>=1,side:Pn,clippingPlanes:[f],clipShadows:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})}function Se(x){re.photo=!!x,x&&!Re&&(Re=Je()),t.toneMapping=x?Yr:pi,t.toneMappingExposure=.85,t.outputColorSpace=x?Un:bi,t.shadowMap.enabled=x,s.environment=x?Re:null,d.castShadow=x,d.intensity=x?1.5:c.sun,h.intensity=x?.25:c.hemi,u.intensity=x?0:c.fill;for(let L of z)x&&!L.pm&&(L.pm=ce(L.p)),L.base=x?L.pm:L.sm,L.mat!==q&&(L.mat=L.base),L.mesh.material=L.mat,L.mesh.castShadow=L.mesh.receiveShadow=x&&L.p.a>=1;gt(),s.traverse(L=>{L.material&&(L.material.needsUpdate=!0)}),Fe(),de()}function de(){let x=n.clientWidth||1,L=n.clientHeight||1,P=x/L,J=new ht(0,0,1).applyQuaternion(ye.q),ke=ye.dist*Math.tan(ll/2),me=ye.R*(1+1.3*re.explode)*(Gn()?2:1);a=re.ortho?o:r;let Xe=ye.target.distanceTo(ye.C),Pe=re.ortho?Math.max(ye.dist,4*me+Xe):ye.dist;a.position.copy(ye.target).addScaledVector(J,Pe),a.quaternion.copy(ye.q);let We=Pe+J.dot(new ht().subVectors(ye.target,ye.C));re.ortho?Object.assign(o,{left:-ke*P,right:ke*P,top:ke,bottom:-ke,near:Math.max(.01,We-3*me),far:We+4*me}):Object.assign(r,{aspect:P,near:We>3.2*me?We-3*me:Math.max(.05,Math.min(Pe,Math.max(We,0))/300),far:We+4*me}),a.updateProjectionMatrix(),a.updateMatrixWorld();let ve=3*2*Math.tan(ll/2)/L;if(E.value=re.ortho?ve*ye.dist:0,_.value=re.ortho?0:ve,F.value=Math.min(.004*me,U),p.value=E.value/3,v.value=_.value/3,S.value=5*F.value,d.position.copy(a.position).addScaledVector(new ht().setFromMatrixColumn(a.matrixWorld,0),-.4*Pe).addScaledVector(new ht().setFromMatrixColumn(a.matrixWorld,1),.6*Pe),d.target.position.copy(ye.target),d.target.updateMatrixWorld(),u.position.copy(a.position).addScaledVector(new ht().setFromMatrixColumn(a.matrixWorld,0),.7*Pe).addScaledVector(new ht().setFromMatrixColumn(a.matrixWorld,1),-.3*Pe),u.target.position.copy(ye.target),u.target.updateMatrixWorld(),re.photo){let Ve=d.shadow.camera;Ve.left=Ve.bottom=-1.3*me,Ve.right=Ve.top=1.3*me,Ve.near=.1,Ve.far=2*Pe+6*me,Ve.updateProjectionMatrix()}le()}let qe=()=>2*ye.dist*Math.tan(ll/2)/(n.clientHeight||1),Me=x=>new ht().setFromMatrixColumn(a.matrixWorld,x);function lt(x,L,P){let J=qe();if(P&&!re.ortho){let ke=new ht().subVectors(P,a.position).dot(Me(2))*-1;ke>0&&(J*=ke/ye.dist)}ye.target.addScaledVector(Me(0),-x*J).addScaledVector(Me(1),L*J),de()}function B(x,L,P,J){if(J){let Ve=Math.min(Math.max(ye.dist*x,ye.R*.002),ye.R*30),je=Ve/ye.dist;ye.target.sub(J).multiplyScalar(je).add(J),ye.dist=Ve,de();return}let ke=i.getBoundingClientRect(),me=(L??ke.left+ke.width/2)-ke.left-ke.width/2,Xe=(P??ke.top+ke.height/2)-ke.top-ke.height/2,Pe=Math.min(Math.max(ye.dist*x,ye.R*.01),ye.R*30),We=1-Pe/ye.dist,ve=qe();ye.target.addScaledVector(Me(0),me*ve*We).addScaledVector(Me(1),-Xe*ve*We),ye.dist=Pe,de()}let _e=[new ht(1,0,0),new ht(0,1,0),new ht(0,0,1)],se=new ei,ge=new ei;function Be(x,L,P){ge.copy(ye.q).invert(),ye.q.multiply(se.setFromAxisAngle(_e[1],x)).multiply(se.setFromAxisAngle(_e[0],L)).normalize(),P&&ye.target.sub(P).applyQuaternion(ge.premultiply(ye.q)).add(P),de()}function Ge(x){ye.q.multiply(se.setFromAxisAngle(_e[2],x)).normalize(),de()}function ft(x,L,P){ye.q.setFromRotationMatrix(new It().makeBasis(x,L,P))}let Ft={front:[0,-1,0],back:[0,1,0],left:[-1,0,0],right:[1,0,0],top:[0,0,1],bottom:[0,0,-1],iso:[1,-1,1],"iso-back":[-1,1,1],"iso-left":[-1,-1,1],"iso-right":[1,1,1]};function Yt(x,L){let P=new ht(...x).normalize(),J=new ht(...L||(Math.abs(P.z)>.99?[0,P.z>0?1:-1,0]:[0,0,1]));Math.abs(P.z)>.99&&!L&&J.set(0,1,0);let ke=new ht().crossVectors(J,P).normalize();J.crossVectors(P,ke),ft(ke,J,P)}function _t(x,L){if(Array.isArray(x))Yt(x);else if(Ft[x])Yt(Ft[x]);else return!1;return L?de():Tn(),!0}function zt(){let x=new It().makeRotationFromQuaternion(ye.q),L=(me,Xe)=>{let Pe=-1;for(let We=0;We<3;We++)We!==Xe&&(Pe<0||Math.abs(me.getComponent(We))>Math.abs(me.getComponent(Pe)))&&(Pe=We);return[new ht().setComponent(Pe,me.getComponent(Pe)<0?-1:1),Pe]},[P,J]=L(new ht().setFromMatrixColumn(x,2),-1),[ke]=L(new ht().setFromMatrixColumn(x,1),J);ft(new ht().crossVectors(ke,P),ke,P),de()}function Tn(){mt.makeEmpty();for(let ve of z)ve.holder.visible&&mt.expandByObject(ve.holder);mt.isEmpty()&&mt.setFromObject(m),mt.isEmpty()&&mt.set(new ht(-50,-50,-50),new ht(50,50,50)),ye.target.copy(mt.getCenter(new ht));let x=(n.clientWidth||1)/(n.clientHeight||1),L=new It().makeRotationFromQuaternion(ye.q),P=new ht().setFromMatrixColumn(L,0),J=new ht().setFromMatrixColumn(L,1),ke=new ht().setFromMatrixColumn(L,2),me=Math.tan(ll/2),Xe=1.08,Pe=new ht,We=0;for(let ve=0;ve<8;ve++){Pe.set(ve&1?mt.max.x:mt.min.x,ve&2?mt.max.y:mt.min.y,ve&4?mt.max.z:mt.min.z).sub(ye.target);let Ve=Math.max(Math.abs(Pe.dot(J)),Math.abs(Pe.dot(P))/x)*Xe;We=Math.max(We,re.ortho?Ve/me:Ve/me+Pe.dot(ke))}ye.dist=Math.max(We,.001),de()}let Hn=null,mi=null;function Zt(x=!1){let L=f.normal.clone().negate(),P=new ht,J=new ht;Math.abs(L.z)<.7?(J.set(0,0,1),P.crossVectors(J,L).normalize(),J.crossVectors(L,P)):(J.set(0,1,0),P.crossVectors(J,L).normalize(),J.crossVectors(L,P)),ft(P,J,L),mi=ye.q.clone(),re.ortho=!0,x?Tn():de()}function an(x,L,P){if(!L)return P.set(0,0,0);let J=x.p.e;return Array.isArray(J)?P.set(J[0],J[1],J[2]).multiplyScalar(L):P.copy(x.center).sub(V).multiplyScalar(1.2*L)}function Ai(x,L){for(let ve of[m,l,b])for(;ve.children.length;)ve.remove(ve.children[0]);let P=new Map(z.map(ve=>[ve.p.n,ve.on]));z=[],Ln=[],pe=null,Pt=[],nn=null,Qi();let J=vf(x),ke={};Ct=[];let me=new Map;for(let ve of x.bodies||[]){let Ve=ve.joint||null,je={n:ve.n,parent:me.get(ve.parent)||null,joint:Ve,q:Ve?Ve.home??0:0,M:new It,kids:[]};Ve&&(je.o=new ht(...Ve.o),je.d=new ht(...Ve.d).normalize()),Ct.push(je),me.set(ve.n,je),je.parent?.kids.push(je)}x.parts.forEach((ve,Ve)=>{let je=ve.c+"|"+ve.a,vt=ke[je]||(ke[je]=I({color:ve.c,transparent:ve.a<1,opacity:ve.a,depthWrite:ve.a>=1})),it=new In,at=new In,ot=J[ve.m],dt=x.meshes[ve.m].pos;if(ve.x){at.matrixAutoUpdate=!1,at.matrix.set(...ve.x);let Kt=dt,rn=ve.x;dt=new Float32Array(Kt.length);for(let ai=0;ai<Kt.length;ai+=3){let qs=Kt[ai],oo=Kt[ai+1],ao=Kt[ai+2];dt[ai]=rn[0]*qs+rn[1]*oo+rn[2]*ao+rn[3],dt[ai+1]=rn[4]*qs+rn[5]*oo+rn[6]*ao+rn[7],dt[ai+2]=rn[8]*qs+rn[9]*oo+rn[10]*ao+rn[11]}}let xt=re.photo?ce(ve):null,_n=xt||vt,bt=new Qt(ot.geom,_n);bt.renderOrder=ve.a<1?2:0,bt.castShadow=bt.receiveShadow=re.photo&&ve.a>=1;let Bt=new ms(gf,X),pt=ot.soft?new ms(ot.soft,Z):null;Bt.frustumCulled=!1,Bt.renderOrder=1,pt&&(pt.frustumCulled=!1,pt.renderOrder=1);let bn=new Qt(ot.geom,Ee),pn=new Qt(ot.geom,Ce),Dn=(ve.t?Ve+x.parts.length:Ve)*3;bn.renderOrder=Dn+1,pn.renderOrder=Dn+2;let ns=new Mi({color:ve.c,transparent:ve.a<1,opacity:ve.a<1?.3:1,depthWrite:ve.a>=1,stencilWrite:!0,stencilRef:0,stencilFunc:Wo,stencilFail:ur,stencilZFail:ur,stencilZPass:ur,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:2,side:Pn,toneMapped:!1}),oi=new Qt(De,ns);oi.renderOrder=Dn+3,oi.onAfterRender=Kt=>Kt.clearStencil(),oi.frustumCulled=!1,at.add(bt,Bt,bn,pn),pt&&at.add(pt),it.add(at),m.add(it),l.add(oi);let Pi=new ht(1/0,1/0,1/0),Li=new ht(-1/0,-1/0,-1/0);for(let Kt=0;Kt<dt.length;Kt+=3)Pi.min(new ht(dt[Kt],dt[Kt+1],dt[Kt+2])),Li.max(new ht(dt[Kt],dt[Kt+1],dt[Kt+2]));z.push({k:Ve,p:ve,g:ot,holder:it,inner:at,mesh:bt,line:Bt,soft:pt,sb:bn,sf:pn,cap:oi,capMat:ns,mat:_n,base:_n,sm:vt,pm:xt,world:dt,idx:x.meshes[ve.m].idx,src:x.meshes[ve.m],center:Pi.clone().add(Li).multiplyScalar(.5),lo:Pi,hi:Li,off:new ht,on:L&&P.has(ve.n)?P.get(ve.n):ve.o!==0})});for(let ve of z)ve.body=me.get(ve.p.k)||null,ve.holder.matrixAutoUpdate=!1;let Xe=new Set(z.map(ve=>ve.p.g+`
`+(ve.body?.n??"")));for(let ve of z){let Ve=ve.body?.parent;ve.listedWith=Ve&&ve.p.g&&Xe.has(ve.p.g+`
`+Ve.n)?Ve:ve.body}gt(),cn(),m.updateMatrixWorld(!0);let Pe=new wn;for(let ve of z)Pe.expandByPoint(ve.lo),Pe.expandByPoint(ve.hi);Pe.isEmpty()&&Pe.set(new ht(-1,-1,-1),new ht(1,1,1)),Pe.getCenter(V);let We=Pe.getSize(new ht).length()||100;ye.C.copy(V),ye.R=We/2,De.dispose(),De=new Vi(We*3,We*3);for(let ve of z)ve.cap.geometry=De;U=.06*({m:.001,cm:.1,in:1/25.4,inch:1/25.4}[x.units]||1),nt=x,re.result=x.results?.length?Math.min(L&&re.result>=0?re.result:0,x.results.length-1):-1,re.result>=0&&he(re.result),x._tris=x.parts.reduce((ve,Ve)=>ve+(x.meshes[Ve.m]?.idx.length||0)/3,0),L?Fe():(Hn=null,re.axis="off",re.preset=-1,re.explode=0,Fe(),_t("iso")),H("load",x)}let un=new It,fn=new It;function cn(){for(let x of Ct){if(x.M.copy(x.parent?x.parent.M:un.identity()),!x.joint)continue;let L=x.q-(x.joint.home??0);x.joint.type==="slide"?x.M.multiply(fn.makeTranslation(x.d.x*L,x.d.y*L,x.d.z*L)):x.M.multiply(fn.makeTranslation(x.o.x,x.o.y,x.o.z)).multiply(un.makeRotationAxis(x.d,L*Math.PI/180)).multiply(fn.makeTranslation(-x.o.x,-x.o.y,-x.o.z))}}let Gn=()=>Ct.some(x=>x.joint&&x.q!==(x.joint.home??0));function gi(x,L){let P=typeof x=="number"?Ct.filter(ke=>ke.joint)[x]:Ct.find(ke=>ke.n===x||ke.joint?.n===x);if(!P?.joint)return!1;let J=P.joint;return P.q=Math.min(J.hi??1/0,Math.max(J.lo??-1/0,+L||0)),cn(),Fe(),de(),H("pose",P),!0}let ii=!1;function ji(x){let L=Gn();for(let P of Ct)P.joint&&x[P.n]!==void 0&&(P.q=Math.min(P.joint.hi??1/0,Math.max(P.joint.lo??-1/0,+x[P.n]||0)));ii=!0;try{cn(),Fe(),L!==Gn()&&de()}finally{ii=!1}H("pose",null)}let xn=x=>!!x&&!!x.on!==re.under,Ln=[],vi=new Map,si=x=>xn(x)&&!x.see&&!x.vg;function R(x){let L=vi.get(x.mat);return L||(L=x.mat.clone(),Object.assign(L,{transparent:!0,opacity:.07,depthWrite:!1}),vi.set(x.mat,L)),L}function Y(x,L,P=!1){if(P){let J=Ln.pop();if(!J)return!1;J.vg=!1}else{let J=jt(x,L);if(!J)return!1;J.it.vg=!0,Ln.push(J.it)}return Fe(),Qi(),zs(An(x,L)),!0}function ie(){if(Ln.length){for(let x of Ln)x.vg=!1;Ln=[];for(let x of vi.values())x.dispose();vi.clear(),Fe(),Qi()}}function y(x){return x.seeM&&x.seeFor===x.mat||(x.seeM?.dispose(),x.seeFor=x.mat,x.seeM=x.mat.clone(),Object.assign(x.seeM,{transparent:!0,opacity:.15,depthWrite:!1})),x.seeM}let A=x=>{let L=nt.results[re.result];return L.limits?.[x.p.m]??L.limit??1e30},G=x=>re.result>=0&&!!x.src.res?.[re.result];function he(x){let L=nt?.results?.[x];if(re.result=L?x:-1,L){M.lo.value=L.lo,M.hi.value=L.hi;let P=new Set;for(let J of z){let ke=J.src.res?.[x],me=J.g;if(!ke||P.has(me))continue;P.add(me);let Xe=me.geom.getAttribute("rv")||me.geom.setAttribute("rv",new tn(new Float32Array(me.from.length),1)).getAttribute("rv");for(let ve=0;ve<me.from.length;ve++)Xe.array[ve]=ke[me.from[ve]];Xe.needsUpdate=!0;let Pe=me.geom.getAttribute("rd")||me.geom.setAttribute("rd",new tn(new Float32Array(3*me.from.length),3)).getAttribute("rd"),We=J.src.mov?.[x];for(let ve=0;ve<me.from.length;ve++)for(let Ve=0;Ve<3;Ve++)Pe.array[3*ve+Ve]=We?We[3*me.from[ve]+Ve]:0;Pe.needsUpdate=!0}}return L?.bends||(re.bend=!1),M.amp.value=re.bend?L.amp||1:0,Fe(),re.result}function Te(x){return re.bend=!!x,he(re.result),re.bend}function ze(x,L){if(re.result<0)return null;let P=jt(x,L);if(!P||!G(P.it)||!P.h.face||re.axis!=="off"&&P.h.face.normal.clone().transformDirection(P.it.mesh.matrixWorld).dot(rt.ray.direction)>0)return null;let J=P.it.g.geom,ke=J.getAttribute("position"),me=J.getAttribute("rv"),Xe=P.h.face,Pe=P.it.mesh.worldToLocal(P.h.point.clone()),We=new ht,ve=[Xe.a,Xe.b,Xe.c].map(Ve=>new ht().fromBufferAttribute(ke,Ve));return hi.getBarycoord(Pe,...ve,We)?We.x*me.getX(Xe.a)+We.y*me.getX(Xe.b)+We.z*me.getX(Xe.c):null}function Fe(){let x=re.axis!=="off";re.under&&z.every(P=>P.on)&&(re.under=!1,H("side","empty"));for(let P of z)an(P,re.explode,P.off),P.holder.matrix.makeTranslation(P.off.x,P.off.y,P.off.z),P.body&&P.holder.matrix.premultiply(P.body.M),P.holder.matrixWorldNeedsUpdate=!0,P.holder.visible=xn(P),P.mesh.material=P.vg?R(P):P.see?y(P):G(P)?D(A(P)):P.mat,P.line.visible=re.edges&&!re.photo&&P.p.a>=1&&!P.see&&!P.vg&&!(re.bend&&G(P)),P.line.visible&&P.line.geometry===gf&&(P.line.geometry=P.g.edgesOf()),P.soft&&(P.soft.visible=P.line.visible&&re.tangent),P.sb.visible=P.sf.visible=x,P.cap.visible=x&&si(P);(Pt.some(P=>!xn(z[P.k]))||nn&&!xn(z[nn.k]))&&(Pt=Pt.filter(P=>xn(z[P.k])),nn&&!xn(z[nn.k])&&(nn=null),Qi(),H("selection",Pt));let L=new Map(z.map(P=>[P.p.n,xn(P)]));for(let P of b.children)P.visible=L.has(P.userData.n)?L.get(P.userData.n):!re.under;if(!x)f.normal.set(0,0,-1),f.constant=1e9,Qe.visible=!1;else{m.updateMatrixWorld(!0);let P=new wn().setFromObject(m),J=re.normal,ke=1/0,me=-1/0;for(let Ve=0;Ve<8;Ve++){let je=J.x*(Ve&1?P.max.x:P.min.x)+J.y*(Ve&2?P.max.y:P.min.y)+J.z*(Ve&4?P.max.z:P.min.z);ke=Math.min(ke,je),me=Math.max(me,je)}we=[ke-.5,me+.5];let Xe=Math.min(Math.max(re.at,we[0]),we[1]),Pe=re.flip?-1:1;f.normal.copy(J).multiplyScalar(Pe),f.constant=-Pe*Xe;let We=J.clone().multiplyScalar(Xe),ve=We.clone().add(f.normal);for(let Ve of z)Ve.cap.position.copy(We),Ve.cap.lookAt(ve);cancelAnimationFrame(tt),tt=requestAnimationFrame(()=>Ht(Xe))}le()}let tt=0,Ke=new Float32Array(0),St=new It,ut=new ht;function Ht(x){let L=re.normal,P=L.x,J=L.y,ke=L.z,me=new Float32Array(65536),Xe=0,Pe=(Ve,je,vt,it,at,ot)=>{let dt=it/(it-at);me[Xe++]=Ve[je]+(Ve[vt]-Ve[je])*dt+ot.x,me[Xe++]=Ve[je+1]+(Ve[vt+1]-Ve[je+1])*dt+ot.y,me[Xe++]=Ve[je+2]+(Ve[vt+2]-Ve[je+2])*dt+ot.z},We=new It,ve=new ht;for(let Ve of z){if(!xn(Ve))continue;let je=Ve.holder.matrix;We.copy(je).invert(),ve.copy(L).transformDirection(We);let vt=ve.x,it=ve.y,at=ve.z,ot=new ht().setFromMatrixPosition(je),dt=Xe,xt=Ve.world,_n=Ve.idx,bt={x:0,y:0,z:0},Bt=x-L.dot(ot);for(let pt=0;pt<_n.length;pt+=3){let bn=_n[pt]*3,pn=_n[pt+1]*3,Dn=_n[pt+2]*3,ns=xt[bn]*vt+xt[bn+1]*it+xt[bn+2]*at-Bt,oi=xt[pn]*vt+xt[pn+1]*it+xt[pn+2]*at-Bt,Pi=xt[Dn]*vt+xt[Dn+1]*it+xt[Dn+2]*at-Bt,Li=ns>0,Kt=oi>0,rn=Pi>0;if(!(Li===Kt&&Kt===rn)){if(Xe+9>me.length){let ai=new Float32Array(me.length*2);ai.set(me),me=ai}Li!==Kt&&Pe(xt,bn,pn,ns,oi,bt),Kt!==rn&&Pe(xt,pn,Dn,oi,Pi,bt),rn!==Li&&Pe(xt,Dn,bn,Pi,ns,bt)}}if(!je.equals(St))for(let pt=dt;pt<Xe;pt+=3)ut.set(me[pt],me[pt+1],me[pt+2]).applyMatrix4(je),me[pt]=ut.x,me[pt+1]=ut.y,me[pt+2]=ut.z}Qe.geometry.dispose(),Qe.geometry=Ko(me.slice(0,Xe)),Qe.visible=re.axis!=="off"&&Xe>0,Ke=me.subarray(0,Xe),Le=!0}function Nt(x){if(!x||x.axis==="off"){let L=Hn,P=re.axis!=="off"&&L&&mi&&ye.q.angleTo(mi)<.001;Hn=null,re.axis="off",re.preset=-1,P&&(ye.q.copy(L.q),ye.target.copy(L.t),ye.dist=L.d,re.ortho=L.o),Fe(),P&&de();return}re.axis==="off"&&(Hn={q:ye.q.clone(),t:ye.target.clone(),d:ye.dist,o:re.ortho},mi=null),x.normal?(re.normal.set(...x.normal).normalize(),re.axis="n"):(re.axis=x.axis,re.normal.copy(_e["xyz".indexOf(x.axis)])),re.at=x.at??0,re.preset=x.preset??-1,re.flip=x.flip??re.normal.z>.9,Fe(),x.face!==!1&&Zt(!0)}function Tt(x){let L=nt?.views?.[x];if(!L)return!1;let P=nt.out===-1?-1:1;if(L.normal)Nt({normal:L.normal,at:L.at||0,flip:L.flip,preset:x});else if(L.k==="c")Nt({normal:[0,0,1],at:L.z,flip:P>=0,preset:x});else{let J=(L.deg??90)*br/180;Nt({normal:[Math.sin(J),-Math.cos(J),0],at:0,flip:P<=0,preset:x})}return!0}let rt=new cr;function jt(x,L,P=!1){let J=i.getBoundingClientRect();rt.setFromCamera({x:(x-J.left)/J.width*2-1,y:-(L-J.top)/J.height*2+1},a);let ke=z.filter(We=>si(We)||P&&We.vg),me=rt.intersectObjects(ke.map(We=>We.mesh),!1).filter(We=>f.distanceToPoint(We.point)>=-1e-6),Xe=We=>ke.find(ve=>ve.mesh===We.object),Pe=me.find(We=>Xe(We).p.a>=1)||me[0];return Pe?{h:Pe,it:Xe(Pe)}:null}function Dt(x){typeof x=="string"&&(x=z.find(L=>L.p.n===x)||null),typeof x=="number"&&(x=z[x]||null),Ii(x?[{k:x.k,kind:"part"}]:[])}let Pt=[],nn=null,ln=[],Zn=(x,L)=>x&&L&&x.k===L.k&&x.kind===L.kind&&x.i===L.i&&(x.kind!=="point"||x.p.every((P,J)=>Math.abs(P-L.p[J])<1e-6)),Ut=x=>{if(x._segs)return x._segs;let L=x.edges||x.crease||new Float32Array(0),P=x.soft||new Float32Array(0),J=new Float32Array(L.length+P.length);return J.set(L),J.set(P,L.length),x._segs=J},on=(x,L)=>{let P=x.edgeInfo;if(!P)return-1;let J=0,ke=P.length-1;for(;J<ke;){let me=J+ke+1>>1;P[me].t0<=L?J=me:ke=me-1}return J},yn=new It,Vt=new ht,Gt=new ht;function An(x,L){let P=jt(x,L);if(!P)return null;let J=P.it,ke=J.src,me=i.getBoundingClientRect(),Xe=x-me.left,Pe=L-me.top,We=P.h.face&&P.h.face.normal.clone().transformDirection(J.mesh.matrixWorld).dot(rt.ray.direction)>0;if(re.axis!=="off"&&We)return{k:J.k,kind:"part",cut:!0};let ve=Ut(ke),Ve=J.mesh.matrixWorld,je=P.h.distance+.01*ye.R;yn.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse).multiply(Ve);let vt=(bt,Bt)=>(Vt.set(ve[bt],ve[bt+1],ve[bt+2]).applyMatrix4(yn),Bt[0]=(Vt.x+1)/2*me.width,Bt[1]=(1-Vt.y)/2*me.height,Vt.z<=1),it=bt=>(Gt.set(ve[bt],ve[bt+1],ve[bt+2]).applyMatrix4(Ve),Gt.distanceTo(rt.ray.origin)<=je&&f.distanceToPoint(Gt)>=-1e-6),at={d:5,s:-1,end:null},ot=[0,0],dt=[0,0],xt=re.tangent?ve.length:(ke.edges||ke.crease||ve).length;if(ke.edgeInfo){for(let bt of ke.edgeInfo)for(let Bt of[bt.t0*6,(bt.t0+bt.n)*6-3]){if(Bt>=xt||!vt(Bt,ot))continue;let pt=Math.hypot(ot[0]-Xe,ot[1]-Pe);pt<7&&(!at.end||pt<at.dEnd)&&it(Bt)&&(Gt.set(ve[Bt],ve[Bt+1],ve[Bt+2]).applyMatrix4(Ve),at.end=Gt.toArray().map(bn=>+bn.toFixed(5)),at.dEnd=pt)}if(at.end)return{k:J.k,kind:"point",p:at.end};for(let bt=0;bt<xt;bt+=6){if(!vt(bt,ot)||!vt(bt+3,dt))continue;let Bt=dt[0]-ot[0],pt=dt[1]-ot[1],bn=Bt*Bt+pt*pt,pn=bn?Math.max(0,Math.min(1,((Xe-ot[0])*Bt+(Pe-ot[1])*pt)/bn)):0,Dn=Math.hypot(ot[0]+pn*Bt-Xe,ot[1]+pn*pt-Pe);Dn<at.d&&(it(bt)||it(bt+3))&&(at={d:Dn,s:bt/6})}if(at.s>=0)return{k:J.k,kind:"edge",i:on(ke,at.s)}}let _n=hl(ke);return{k:J.k,kind:"face",i:_n.tri[P.h.faceIndex]}}function Ci(x){let L=z[x.k];if(!L)return null;let P=L.src,J=L.mesh.matrixWorld,ke=L.p.n,me=(it,at=0)=>new ht(it[at],it[at+1],it[at+2]).applyMatrix4(J),Xe=(it,at)=>new ht(it[at],it[at+1],it[at+2]).transformDirection(J),Pe=(it,at)=>{let ot=new Float32Array(at.length*3);return at.forEach((dt,xt)=>{Vt.set(it[3*dt],it[3*dt+1],it[3*dt+2]).applyMatrix4(J),ot[3*xt]=Vt.x,ot[3*xt+1]=Vt.y,ot[3*xt+2]=Vt.z}),ot};if(x.kind==="point")return{kind:"point",name:ke,p:new ht(...x.p)};if(x.kind==="part"){let it=P.pos,at=new Float32Array(it.length);for(let ot=0;ot<it.length;ot+=3)Vt.set(it[ot],it[ot+1],it[ot+2]).applyMatrix4(J),at[ot]=Vt.x,at[ot+1]=Vt.y,at[ot+2]=Vt.z;return{kind:"part",name:ke,...mf(at,P.idx),pts:at}}if(x.kind==="face"){let it=hl(P).list[x.i];if(!it)return null;let at=new Set;xf(it,xt=>{at.add(P.idx[3*xt]),at.add(P.idx[3*xt+1]),at.add(P.idx[3*xt+2])});let ot=it.v,dt={kind:"face",name:ke,type:it.type,area:it.size,pts:Pe(P.pos,[...at])};return it.type==="p"?Object.assign(dt,{o:me(ot),n:Xe(ot,3)}):it.type==="c"?Object.assign(dt,{o:me(ot),d:Xe(ot,3),r:ot[6],inner:!!ot[7]}):it.type==="k"?Object.assign(dt,{o:me(ot),d:Xe(ot,3),half:ot[6],inner:!!ot[7]}):it.type==="s"?Object.assign(dt,{o:me(ot),r:ot[3],inner:!!ot[4]}):it.type==="t"&&Object.assign(dt,{o:me(ot),d:Xe(ot,3),R:ot[6],r:ot[7]}),dt}let We=P.edgeInfo?.[x.i];if(!We)return null;let ve=Ut(P),Ve=[];for(let it=We.t0;it<We.t0+We.n;it++)Ve.push(2*it,2*it+1);let je=We.v,vt={kind:"edge",name:ke,type:We.type,length:We.size,pts:Pe(ve,Ve)};return We.type==="l"?Object.assign(vt,{a:me(je),b:me(je,3)}):We.type==="c"&&Object.assign(vt,{o:me(je),d:Xe(je,3),r:je[6]}),vt}function Ri(x,L){let P=z[x.k];if(!xn(P)||P.vg)return null;if(x.kind==="part"){let J=new Qt(P.g.geom,L?Ue:Ie);return J.renderOrder=5,[P,J]}if(x.kind==="face"){let J=hl(P.src).list[x.i];if(!J)return null;let ke=P.g.geom,me=ke.index.array,Xe=J.tris?J.tris.length:J.n,Pe=new Uint32Array(Xe*3),We=0;xf(J,je=>{Pe[We++]=me[3*je],Pe[We++]=me[3*je+1],Pe[We++]=me[3*je+2]});let ve=new Mn;ve.setAttribute("position",ke.attributes.position),ve.setAttribute("normal",ke.attributes.normal),ve.setIndex(new tn(Pe,1));let Ve=new Qt(ve,L?Ue:Ie);return Ve.renderOrder=5,Ve.userData.own=!0,[P,Ve]}if(x.kind==="edge"){let J=P.src.edgeInfo?.[x.i];if(!J)return null;let ke=new ms(Ko(Ut(P.src).slice(J.t0*6,(J.t0+J.n)*6)),L?st:et);return ke.renderOrder=6,ke.frustumCulled=!1,ke.userData.own=!0,[P,ke]}return null}function Qi(){for(let L of ln)if(L.parent?.remove(L),L.userData.own){let P=L.geometry;P.index&&(P.deleteAttribute("position"),P.deleteAttribute("normal")),P.dispose()}ln.length=0;let x=new Set(Pt.filter(L=>L.kind!=="part").map(L=>L.k));for(let L of Pt)L.kind==="part"&&x.delete(L.k);for(let L of x){let P=z[L];if(xn(P)&&!P.vg&&!G(P)){let J=new Qt(P.g.geom,ct);J.renderOrder=4,P.inner.add(J),ln.push(J)}}for(let[L,P]of[...Pt.map(J=>[J,!1]),...nn&&!(nn.kind==="face"&&G(z[nn.k]))&&!Pt.some(J=>Zn(J,nn))?[[nn,!0]]:[]]){let J=Ri(L,P);J&&(J[0].inner.add(J[1]),ln.push(J[1]))}pe=Pt.length===1&&Pt[0].kind==="part"?z[Pt[0].k]:null,Le=!0}function Ii(x){Pt=x.filter(P=>z[P.k]),Qi(),H("selection",Pt);let L=Pt.length?z[Pt[Pt.length-1].k]:null;H("select",L?{name:L.p.n,group:L.p.g,index:L.k}:null)}function yl(x){if(!x)return;let L=Pt.findIndex(P=>Zn(P,x));Ii(L>=0?Pt.filter((P,J)=>J!==L):[...Pt,x])}function zs(x){Zn(x,nn)||!x&&!nn||(nn=x,Qi(),H("hover",x))}let Vs=x=>{let L=i.getBoundingClientRect(),P=x.clone().project(a);return[(P.x+1)/2*L.width,(1-P.y)/2*L.height]};function ta(x,L,P){let J=i.getBoundingClientRect(),ke=x-J.left,me=L-J.top,Xe=jt(x,L),Pe=null,We=!1,ve=!1;if(re.axis!=="off"&&Xe){let Ve=rt.ray.intersectPlane(f,new ht);Ve&&Ve.distanceTo(rt.ray.origin)<Xe.h.distance-1e-6&&Xe.h.face.normal.clone().transformDirection(Xe.h.object.matrixWorld).dot(rt.ray.direction)>0&&(Pe=Ve,We=!0)}if(!Pe&&Xe&&(Pe=Xe.h.point.clone()),!Pe)return null;if(!P){let Ve=10,je=null,vt=12*qe(),it=dt=>{let[xt,_n]=Vs(dt),bt=Math.hypot(xt-ke,_n-me);bt<Ve&&(Ve=bt,je=dt)};if(Xe&&!We){let dt=Xe.h.object.geometry.attributes.position,xt=Xe.h.face;for(let _n of[xt.a,xt.b,xt.c])it(new ht().fromBufferAttribute(dt,_n).applyMatrix4(Xe.h.object.matrixWorld))}let at=Qe.visible&&Ke.length?Ke:null,ot=(dt,xt)=>dt.set(at[3*xt],at[3*xt+1],at[3*xt+2]);if(at)for(let dt=0;dt<at.length/3;dt++){let xt=ot(new ht,dt);xt.distanceTo(Pe)<vt&&it(xt)}if(!je&&at){let dt=vt,xt=new ht,_n=new ht,bt=new ht,Bt=new ht;for(let pt=0;pt+1<at.length/3;pt+=2){ot(xt,pt),ot(_n,pt+1),Bt.subVectors(_n,xt);let bn=Math.max(0,Math.min(1,Bt.lengthSq()?bt.subVectors(Pe,xt).dot(Bt)/Bt.lengthSq():0));bt.copy(xt).addScaledVector(Bt,bn);let pn=bt.distanceTo(Pe);pn<dt&&(dt=pn,je=bt.clone())}}je&&(Pe=je.clone(),ve=!0)}return{p:Pe,part:Xe?Xe.it.p.n:"",onCut:We,snapped:ve}}function na(x){for(;b.children.length;)b.remove(b.children[0]);for(let je of z)je.mat=je.base,je.mesh.material=je.base;if(!x)return Le=!0,null;let L=je=>je.h||JSON.stringify([je.m,je.x,je.c]),P=je=>{let vt={};return je.map(it=>{let at=it.g+"/"+it.n;return vt[at]=(vt[at]||0)+1,[at+"#"+vt[at],it]})},J=P(nt.parts),ke=P(x.parts),me=new Map(J.map(([je,vt])=>[vt,je])),Xe=new Map(ke),Pe=new Map(J),We=0,ve=0;for(let je of z){let vt=Xe.get(me.get(je.p));(!vt||L(vt)!==L(je.p)||!je.p.h&&x.meshes[vt.m]?.pos.length!==nt.meshes[je.p.m].pos.length)&&(je.mat=q,je.mesh.material=q,We++)}let Ve=vf(x);for(let[je,vt]of ke){let it=Pe.get(je);if(it&&L(it)===L(vt)&&(vt.h||x.meshes[vt.m].pos.length===nt.meshes[it.m].pos.length))continue;ve++;let at=new In,ot=new In;vt.x&&(ot.matrixAutoUpdate=!1,ot.matrix.set(...vt.x));let dt=new Qt(Ve[vt.m].geom,ue);dt.renderOrder=3,ot.add(dt),at.add(ot),at.userData.n=vt.n,b.add(at)}return Fe(),{added:We,removed:ve}}let so=(x,L)=>{let P=i.getBoundingClientRect(),J=Math.max(28,.08*Math.min(P.width,P.height));return x-P.left<J||P.right-x<J||L-P.top<J||P.bottom-L<J},ia=(x,L)=>{let P=i.getBoundingClientRect();return Math.atan2(L-P.top-P.height/2,x-P.left-P.width/2)},Hs=x=>Math.atan2(Math.sin(x),Math.cos(x)),hn=(x,L)=>{let P=Jt()?null:jt(x,L);return P?P.h.point.clone():null},Jn=null,Wn=null,Gs=!1,es=null,gs=null;function sa(x,L){let P=i.getBoundingClientRect(),J=Math.abs(L.x-x.x),ke=Math.abs(L.y-x.y);if(J<6||ke<6)return;let me=(x.x+L.x)/2,Xe=(x.y+L.y)/2,Pe=hn(me,Xe);lt(P.left+P.width/2-me,P.top+P.height/2-Xe,Pe),B(Math.max(J/P.width,ke/P.height),P.left+P.width/2,P.top+P.height/2,Pe&&Pe.clone())}let dn=new Map,Kn=null,Ws=0,Hi=0,vs=0,kn=0,Mr=null,Sr=0,Jt=()=>(nt?._tris||0)>(e.hoverLimit??1e7);function ra(x,L){Mr=[x,L],!(Sr||e.hover===!1)&&(Sr=requestAnimationFrame(()=>{Sr=0,!(!Mr||dn.size||Jt())&&zs(An(...Mr))}))}let oa=e.rim!==!1;i.addEventListener("contextmenu",x=>x.preventDefault()),i.addEventListener("pointerdown",x=>{x.preventDefault(),i.focus({preventScroll:!0});try{i.setPointerCapture(x.pointerId)}catch{}if(dn.set(x.pointerId,{x:x.clientX,y:x.clientY}),Ws=0,kn=x.button,dn.size===1&&Gs&&x.button===0){Kn="box",es={x:x.clientX,y:x.clientY},gs=Object.assign(document.createElement("div"),{className:"cv-zbox"}),n.append(gs);return}if(dn.size===1&&(Kn=x.button===1||x.shiftKey||x.button===2&&(x.ctrlKey||x.metaKey)?"pan":x.altKey||oa&&so(x.clientX,x.clientY)?"roll":"orbit"),dn.size===1)Kn!=="roll"&&(Jn=hn(x.clientX,x.clientY));else{Kn="pinch";let L=[...dn.values()];Hi=Math.hypot(L[0].x-L[1].x,L[0].y-L[1].y),vs=Math.atan2(L[1].y-L[0].y,L[1].x-L[0].x)}n.classList.toggle("cv-rolling",Kn==="roll")}),i.addEventListener("mousedown",x=>{x.button===1&&x.preventDefault()});let _l=(x,L)=>{ri={x,y:L}},ri=null,xi=null,Er=null,aa=0;window.addEventListener("keydown",ts),window.addEventListener("keyup",ts),window.addEventListener("blur",ie);function ts(x){x.key==="Alt"&&(ri&&x.preventDefault(),x.type==="keyup"&&ie())}i.addEventListener("pointermove",x=>{_l(x.clientX,x.clientY),Ln.length&&!dn.size&&(x.altKey?aa||(aa=requestAnimationFrame(()=>{aa=0,ri&&Ln.length&&!jt(ri.x,ri.y,!0)&&ie()})):ie());let L=dn.get(x.pointerId);if(!L){dn.size||(oa&&n.classList.toggle("cv-rim",so(x.clientX,x.clientY)),x.pointerType==="mouse"&&ra(x.clientX,x.clientY));return}let P=x.clientX-L.x,J=x.clientY-L.y,ke=ia(L.x,L.y);if(L.x=x.clientX,L.y=x.clientY,Ws+=Math.abs(P)+Math.abs(J),Kn==="box"){let me=n.getBoundingClientRect();Object.assign(gs.style,{left:Math.min(es.x,L.x)-me.left+"px",top:Math.min(es.y,L.y)-me.top+"px",width:Math.abs(L.x-es.x)+"px",height:Math.abs(L.y-es.y)+"px"})}else if(Kn==="orbit")Be(-P*.0075,-J*.0075,Jn);else if(Kn==="roll")Ge(Hs(ia(L.x,L.y)-ke));else if(Kn==="pan")lt(P,J,Jn);else if(Kn==="pinch"&&dn.size>=2){let me=[...dn.values()],Xe=Math.hypot(me[0].x-me[1].x,me[0].y-me[1].y),Pe=Math.atan2(me[1].y-me[0].y,me[1].x-me[0].x);Ge(Hs(Pe-vs)),vs=Pe,lt(P/2,J/2),Hi>0&&Xe>0&&B(Hi/Xe,(me[0].x+me[1].x)/2,(me[0].y+me[1].y)/2),Hi=Xe}}),i.addEventListener("pointerleave",()=>{dn.size||n.classList.remove("cv-rim"),Mr=null,ri=null,ie(),zs(null)});let Xs=x=>{if(!dn.has(x.pointerId))return;if(Kn==="box"){let P=dn.get(x.pointerId);dn.delete(x.pointerId);try{i.releasePointerCapture(x.pointerId)}catch{}gs?.remove(),gs=null,Kn=null,da.zoomBox(!1),x.type==="pointerup"&&sa(es,P);return}let L=dn.size===1&&Ws<6&&x.type==="pointerup";dn.delete(x.pointerId);try{i.releasePointerCapture(x.pointerId)}catch{}Kn=dn.size===1?"orbit":null,Jn=null,n.classList.remove("cv-rolling"),L&&kn===1?xi&&x.timeStamp-xi.t<450&&Math.hypot(x.clientX-xi.x,x.clientY-xi.y)<8?(xi=null,Tn()):xi={x:x.clientX,y:x.clientY,t:x.timeStamp}:xi=null,L&&kn===2?H("menu",{x:x.clientX,y:x.clientY}):L&&kn===0&&H("tap",{x:x.clientX,y:x.clientY,shift:x.shiftKey,ctrl:x.ctrlKey||x.metaKey})};i.addEventListener("pointerup",Xs),i.addEventListener("pointercancel",Xs),i.addEventListener("lostpointercapture",Xs),i.addEventListener("wheel",x=>{if(x.altKey&&!x.ctrlKey&&!x.metaKey){x.preventDefault();let P=x.deltaY||x.deltaX;if(!P)return;let J=Er;if(!J||x.timeStamp-J.t>150||Math.sign(P)!==J.s)Er={t:x.timeStamp,s:Math.sign(P),sum:0,last:x.timeStamp};else{if(J.t=x.timeStamp,J.sum+=Math.abs(P)*(x.deltaMode===1?16:1),J.sum<60||x.timeStamp-J.last<90)return;J.sum=0,J.last=x.timeStamp}Y(x.clientX,x.clientY,P>0);return}if(e.wheel==="ctrl"&&!x.ctrlKey&&!x.metaKey&&!document.fullscreenElement?.contains(n))return;x.preventDefault();let L=x.deltaY*(x.deltaMode===1?16:x.deltaMode===2?120:1);(!Wn||Math.hypot(x.clientX-Wn.x,x.clientY-Wn.y)>3||x.timeStamp-Wn.t>400)&&(Wn={x:x.clientX,y:x.clientY,p:hn(x.clientX,x.clientY)}),Wn.t=x.timeStamp,B(Math.exp(Math.max(-150,Math.min(150,L))*(x.ctrlKey?.012:.0016)),x.clientX,x.clientY,Wn.p)},{passive:!1}),i.addEventListener("dblclick",()=>{re.axis!=="off"&&(re.flip=!re.flip,Fe(),Zt())});let ca=new Map([[X,1.1],[Z,1],[Ye,1.8],[et,3],[st,2.5]]),ro=()=>{let x=n.clientWidth,L=n.clientHeight;if(!x||!L)return;t.setSize(x,L,!1);let P=t.getDrawingBufferSize(new At);for(let J of te)J.resolution.copy(P),J.linewidth=(ca.get(J)||1)*N();de()},la=new ResizeObserver(ro);la.observe(n),function x(){T||(requestAnimationFrame(x),Le&&(Le=!1,t.render(s,a),H("frame")))}(),ro();let jn=x=>+x.toFixed(4);function ha(){return{q:ye.q.toArray().map(jn),t:ye.target.toArray().map(jn),d:jn(ye.dist),o:re.ortho?1:0,e:re.edges?1:0,te:re.tangent?1:0,ph:re.photo?1:0,r:nt?.results?.length?re.result:void 0,x:jn(re.explode),s:re.axis==="off"?null:{n:re.normal.toArray().map(jn),at:jn(re.at),f:re.flip?1:0,p:re.preset},hide:z.filter(x=>!x.on).map(x=>x.k),see:z.filter(x=>x.see).map(x=>x.k),pose:Gn()?Object.fromEntries(Ct.filter(x=>x.joint).map(x=>[x.n,jn(x.q)])):void 0}}function xs(x){if(x){if(x.s!==void 0&&(Hn=null),x.q&&ye.q.fromArray(x.q).normalize(),x.t&&ye.target.fromArray(x.t),x.d&&(ye.dist=x.d),x.o!==void 0&&(re.ortho=!!x.o),x.e!==void 0&&(re.edges=!!x.e),x.te!==void 0&&(re.tangent=!!x.te),x.x!==void 0&&(re.explode=x.x),x.hide){let L=new Set(x.hide);for(let P of z)P.on=!L.has(P.k)}if(x.see){let L=new Set(x.see);for(let P of z)P.see=L.has(P.k)}for(let L of Ct)L.joint&&(L.q=x.pose?.[L.n]??L.joint.home??0);cn(),x.r!==void 0&&x.r!==re.result&&he(x.r),x.s?(re.normal.fromArray(x.s.n),re.axis="n",re.at=x.s.at,re.flip=!!x.s.f,re.preset=x.s.p??-1):x.s===null&&(re.axis="off"),x.ph!==void 0&&!!x.ph!==re.photo&&Se(!!x.ph),Fe(),de()}}let da={THREE:Wh,renderer:t,scene:s,canvas:i,host:n,get camera(){return a},get model(){return nt},get items(){return z},state:re,cam:ye,clip:f,cutLines:Qe,get cutRange(){return we},edgeMat:X,load(x,L={}){Ai(x,!!L.keepView)},view:_t,fit:Tn,snap:zt,turn:Be,roll:Ge,pan:lt,zoom:B,faceCut:Zt,section:Nt,preset:Tt,place:de,tint:gt,get beforeCut(){return Hn},set beforeCut(x){Hn=x},setExplode(x){re.explode=+x||0,Fe(),de()},setEdges(x){re.edges=!!x,Fe()},setTangent(x){re.tangent=!!x,Fe()},setPhoto:Se,setOrtho(x){re.ortho=!!x,de()},setCut(x){re.at=x,re.preset=-1,Fe()},flipCut(){re.flip=!re.flip,Fe()},show(x,L=!0){let P=new Set([].concat(x));for(let J of z)(P.has(J.p.n)||P.has(J.k))&&(J.on=L);Fe()},showAll(){for(let x of z)x.on=!0;Fe()},setSeeThrough(x,L){for(let P of[].concat(x))z[P]&&(z[P].see=!!L);Fe()},clearSeeThrough(){for(let x of z)x.see=!1;Fe()},get zoomBoxArmed(){return Gs},emit:H,get hovered(){return nn},get bodies(){return Ct},get joints(){return Ct.filter(x=>x.joint).map(x=>({n:x.joint.n||x.n,body:x.n,q:x.q,lo:x.joint.lo??-180,hi:x.joint.hi??180,home:x.joint.home??0,type:x.joint.type||"turn"}))},setPose:ji,get moving(){return ii},setJoint:gi,resetPose(){for(let x of Ct)x.joint&&(x.q=x.joint.home??0);cn(),Fe(),de(),H("pose",null)},zoomBox(x=!0){Gs=!!x,n.classList.toggle("cv-boxing",Gs)},only(x){let L=new Set([].concat(x));for(let P of z)P.on=L.has(P.p.n)||L.has(P.k);Fe()},refresh:Fe,shown:xn,get under(){return re.under},setUnder(x){return x&&z.every(L=>L.on)?!1:(!!x!==re.under&&(ie(),re.under=!!x,Fe(),H("side",re.under?"under":"up")),!0)},ghostStep(x){return ri?Y(ri.x,ri.y,x):!1},clearGhosts:ie,get ghosts(){return Ln.map(x=>x.k)},setResult:he,setBend:Te,valueAt:ze,limitOf:A,resultOn:G,select:Dt,hitAt:jt,pointAt:ta,pickAt:An,toScreen:Vs,perPixel:qe,compare:na,getState:ha,setState:xs,theme:ee,get picked(){return pe},get selection(){return Pt},setSelection:Ii,toggle:yl,hover:zs,entity:Ci,marks:ln,facesOf:hl,clearSelection(){Ii([])},on(x,L){return(w[x]||(w[x]=[])).push(L),()=>{w[x]=w[x].filter(P=>P!==L)}},redraw(){Le=!0},renderNow(){t.render(s,a)},dispose(){T=!0,window.removeEventListener("keydown",ts),window.removeEventListener("keyup",ts),window.removeEventListener("blur",ie),la.disconnect(),t.dispose(),i.remove()}};return da}var E0=2*Math.PI;function T0(n,e,t=0){if(n.q){let r=n.q.length,o=(e%1+1)%1*r,a=Math.floor(o)%r;return n.q[a]+(n.q[(a+1)%r]-n.q[a])*(o-Math.floor(o))}let i=Math.sin(E0*(n.x||1)*e+(n.ph||0)*Math.PI/180),s=n.k?Math.tanh(n.k*i)/Math.tanh(n.k):i;return(n.c??t)+(n.a||0)*s}function A0(n,e,t={}){return Object.fromEntries(Object.entries(n.joints||{}).map(([i,s])=>[i,T0(s,e,t[i])]))}var Zh=[.25,.5,1,2];function _f({v:n,view:e,host:t,el:i,btn:s,ibtn:r,press:o,compact:a}){let c=[],h=null,d=null,u=!1,f=0,m=1,l=0,b={},v=!1,p=s("","Play or pause. Paused, the pose stays: turn it, cut it, measure it",{class:"cv-playbtn","data-key":"Shift+Space","aria-pressed":"false",onclick:()=>te()}),S=i("i",{"aria-hidden":"true"}),I=i("span");p.append(S,I);let M=i("select",{"aria-label":"Motion",hidden:!0,onchange:()=>{_(c[+M.value]),d!==null&&F(d)}}),O=i("input",{type:"range",min:0,max:1,step:.001,value:0,"aria-label":"Where in the cycle","data-tip":"Where in the cycle: drag to look at one moment",oninput:()=>{Z(),F(+O.value)}}),D=s("1\xD7","Speed: click for the next one",{class:"cv-rate",onclick:()=>{m=Zh[(Zh.indexOf(m)+1)%Zh.length],E()}}),N=r("undo","Back to rest: every joint as in the file",{label:"Back to rest",onclick:()=>{Z(),d=null,n.resetPose(),E()}}),U=i("div",{class:"cv-play",role:"group","aria-label":"Motion",hidden:!0},p,...a?[]:[M,O,D,N]);e.append(U);function E(){let q=!!c.length;U.hidden=!q,t.classList.toggle("cv-hasplay",q),q&&(o(p,u),p.classList.toggle("on",u),I.textContent=c.length>1&&!a?u?"Pause":"Play":h.n,p.setAttribute("aria-label",(u?"Pause: ":"Play: ")+h.n),h.note&&(p.dataset.tip=h.note),O.value=d??0,D.textContent=m+"\xD7",N.disabled=d===null)}function _(q){h=q,b=Object.fromEntries(n.joints.map(ue=>[ue.body,ue.home])),M.value=c.indexOf(q),E()}function F(q){d=(q%1+1)%1,v=!0,n.setPose(A0(h,d,b)),v=!1,O.value=d,N.disabled=!1}function W(q){if(!u)return;l=requestAnimationFrame(W);let ue=Math.min(100,q-f)/1e3;f=q,F(d+ue*(h.hz||.5)*m)}function X(){!h||u||(u=!0,d??(d=0),f=performance.now(),l=requestAnimationFrame(W),E())}function Z(){u&&(u=!1,cancelAnimationFrame(l),n.refresh(),E())}function te(){u?Z():X()}return n.on("pose",()=>{v||(Z(),d=null,E())}),{load(q,ue){let j=new Set(n.joints.map(Ye=>Ye.body)),Ee=h?.n,Ce=u,De=d;if(c=(ue||q.motions||[]).filter(Ye=>{let Qe=Object.keys(Ye.joints||{}).filter(fe=>!j.has(fe));return Qe.length&&console.warn(`cadview: motion "${Ye.n}" names joints this model does not have: ${Qe.join(", ")}`),Object.keys(Ye.joints||{}).some(fe=>j.has(fe))}),u=!1,cancelAnimationFrame(l),d=null,h=null,M.textContent="",M.hidden=c.length<2,c.forEach((Ye,Qe)=>M.append(i("option",{value:Qe,text:Ye.n}))),c.length){let Ye=c.find(Qe=>Qe.n===Ee);_(Ye||c[0]),Ye&&De!==null&&(F(De),Ce&&X())}E()},toggle:te,start:X,stop:Z,get playing(){return u},get motions(){return c},get at(){return d},seek(q){Z(),h&&(F(q),E())}}}async function Qo(n,e={}){let t=n.THREE,{renderer:i,scene:s}=n,r=e.style||"light",o=i.getContext(),a=Math.min(8192,o.getParameter(o.MAX_RENDERBUFFER_SIZE),o.getParameter(o.MAX_TEXTURE_SIZE)),c=n.host.clientWidth||800,h=n.host.clientHeight||600,d=e.scale||2,u=Math.round((e.width||c)*d),f=Math.round((e.height||h)*d),m=Math.min(1,a/u,a/f,Math.sqrt(4e7/(u*f)));if(m<1){if(e.ortho)throw new Error(`${u} x ${f} px is more than this browser renders (${a} px a side)`);u=Math.floor(u*m),f=Math.floor(f*m),d*=m}let l=e.ink??Math.max(1,.9*d),b=Math.cos((e.crease??28)*Math.PI/180),v=e.background??"#ffffff",p=v==="transparent",S=n.camera,I={l:S.left,r:S.right,t:S.top,b:S.bottom,a:S.aspect};if(e.ortho){let ce=t.Vector3,Se=e.ortho,de=new ce(...Se.center),qe=new ce(...Se.look).normalize(),Me=new ce(...Se.up).normalize(),lt=u/2/Se.pxPerUnit,B=f/2/Se.pxPerUnit,_e=new t.Box3;for(let Ge of n.items)Ge.holder.visible&&_e.expandByObject(Ge.holder);let se=_e.isEmpty()?1e3:_e.getSize(new ce).length()+de.distanceTo(_e.getCenter(new ce)),ge=2*se+10;S=new t.OrthographicCamera(-lt,lt,B,-B,.1,2*ge+2*se),S.position.copy(de).addScaledVector(qe,-ge),S.up.copy(Me),S.lookAt(de),S.updateProjectionMatrix(),S.updateMatrixWorld();let Be=s.children.find(Ge=>Ge.isDirectionalLight);Be&&(Be.position.copy(S.position).addScaledVector(new ce().setFromMatrixColumn(S.matrixWorld,0),-.4*ge).addScaledVector(new ce().setFromMatrixColumn(S.matrixWorld,1),.6*ge),Be.target.position.copy(de),Be.target.updateMatrixWorld())}else{if(S.isOrthographicCamera){let ce=(S.top-S.bottom)/2;S.left=-ce*u/f,S.right=ce*u/f}else S.aspect=u/f;S.updateProjectionMatrix()}let M=n.items,O=[],D=ce=>{ce&&ce.visible&&(ce.visible=!1,O.push(ce))};for(let ce of M)D(ce.line),D(ce.soft);for(let ce of n.marks||[])D(ce);D(n.cutLines);let N=s.background,U=i.toneMapping,E=i.outputColorSpace,_=new t.WebGLRenderTarget(u,f,{stencilBuffer:!0,depthBuffer:!0}),F=(ce,Se,de)=>{let qe=M.map(_e=>_e.mesh.material),Me=M.map(_e=>_e.cap.material),lt=M.map(_e=>_e.mesh.visible);M.forEach((_e,se)=>{let ge=ce(_e,se);ge?_e.mesh.material=ge:_e.mesh.visible=!1,_e.cap.material=Se(_e,se)}),s.background=new t.Color(de),i.toneMapping=t.NoToneMapping,i.setRenderTarget(_),i.clear(),i.render(s,S);let B=new Uint8Array(u*f*4);return i.readRenderTargetPixels(_,0,0,u,f,B),i.setRenderTarget(null),M.forEach((_e,se)=>{_e.mesh.material=qe[se],_e.cap.material=Me[se],_e.mesh.visible=lt[se]}),B},W={clippingPlanes:[n.clip],side:t.DoubleSide},X=(ce,Se)=>{let de=ce.capMat.clone();return de.color=new t.Color(Se),de.transparent=!1,de.opacity=1,de.toneMapped=!1,de},Z=[],te=ce=>(Z.push(ce),ce),q={},j=performance.now(),Ee=ce=>{let Se=performance.now();q[ce]=Math.round(Se-j),j=Se},Ce=F((ce,Se)=>ce.p.a<1?null:te(new t.MeshBasicMaterial({color:Se+1,toneMapped:!1,...W})),(ce,Se)=>te(X(ce,8388608|Se+1)),0),De=n.clip.normal.clone().transformDirection(S.matrixWorldInverse),Ye=new t.Color(De.x*.5+.5,De.y*.5+.5,De.z*.5+.5),Qe=F(ce=>ce.p.a<1?null:te(new t.MeshNormalMaterial(W)),ce=>te(X(ce,Ye)),0);_.dispose();let fe=null;try{let ce=new t.WebGLRenderTarget(u,f,{stencilBuffer:!0,depthBuffer:!0,type:t.FloatType}),Se=B=>{let _e=B.capMat,se=new t.MeshDepthMaterial({side:t.DoubleSide});for(let ge of["stencilWrite","stencilRef","stencilFunc","stencilFail","stencilZFail","stencilZPass","polygonOffset","polygonOffsetFactor","polygonOffsetUnits"])se[ge]=_e[ge];return te(se)},de=M.map(B=>B.mesh.material),qe=M.map(B=>B.cap.material),Me=M.map(B=>B.mesh.visible);M.forEach(B=>{B.p.a<1||B.see?B.mesh.visible=!1:B.mesh.material=te(new t.MeshDepthMaterial(W)),B.cap.material=Se(B)}),s.background=new t.Color(0),i.setRenderTarget(ce),i.clear(),i.render(s,S);let lt=new Float32Array(u*f*4);i.readRenderTargetPixels(ce,0,0,u,f,lt),i.setRenderTarget(null),M.forEach((B,_e)=>{B.mesh.material=de[_e],B.cap.material=qe[_e],B.mesh.visible=Me[_e]}),ce.dispose(),fe=lt}catch{fe=null}Ee("id, normal and depth passes");let xe=document.createElement("canvas");xe.width=u,xe.height=f;let Ie=xe.getContext("2d",{willReadFrequently:!0});if(s.background=new t.Color(p?"#ffffff":v),n.tint?.(),i.toneMapping=U,r==="lines")Ie.fillStyle=p?"#ffffff":v,Ie.fillRect(0,0,u,f);else{let ce=M.map(Me=>Me.mesh.material),Se=M.map(Me=>Me.cap.material);r==="light"&&M.forEach(Me=>{let lt=new t.Color(Me.p.c).lerp(new t.Color(1,1,1),.72);Me.mesh.material=te(new t.MeshStandardMaterial({color:lt,roughness:.9,metalness:0,transparent:Me.p.a<1||!!Me.see,opacity:Me.see?.15:Me.p.a,depthWrite:Me.p.a>=1&&!Me.see,...W,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})),Me.cap.material=te(X(Me,"#ffffff"))});let de=i.getPixelRatio(),qe=i.getSize(new t.Vector2);i.setPixelRatio(1),i.setSize(u,f,!1),i.render(s,S),Ie.drawImage(i.domElement,0,0),i.setPixelRatio(de),i.setSize(qe.x,qe.y,!1),M.forEach((Me,lt)=>{Me.mesh.material=ce[lt],Me.cap.material=Se[lt]})}for(let ce of Z)ce.dispose();s.background=N,n.tint?.(),i.toneMapping=U,i.outputColorSpace=E;for(let ce of O)ce.visible=!0;e.ortho?n.place():(Object.assign(S,{left:I.l,right:I.r,top:I.t,bottom:I.b}),I.a&&(S.aspect=I.a),S.updateProjectionMatrix()),n.redraw(),Ee("shading");let Ue=Ie.getImageData(0,0,u,f),ct=Ue.data,et=u*f,st=new Int32Array(et),re=new Float32Array(et),ye=new Float32Array(et),mt=new Float32Array(et);for(let ce=0;ce<f;ce++)for(let Se=0;Se<u;Se++){let de=((f-1-ce)*u+Se)*4,qe=ce*u+Se;st[qe]=Ce[de]<<16|Ce[de+1]<<8|Ce[de+2],re[qe]=Qe[de]/127.5-1,ye[qe]=Qe[de+1]/127.5-1,mt[qe]=Qe[de+2]/127.5-1}C0(st,u,f);let V=new Uint8Array(et),Ct=(ce,Se)=>st[ce]!==st[Se]||st[ce]&&re[ce]*re[Se]+ye[ce]*ye[Se]+mt[ce]*mt[Se]<b,nt=null,z=0;if(fe){nt=new Float32Array(et);let ce=S.near,Se=S.far,de=S.isOrthographicCamera;for(let qe=0;qe<f;qe++)for(let Me=0;Me<u;Me++){let lt=1-fe[((f-1-qe)*u+Me)*4];nt[qe*u+Me]=de?ce+lt*(Se-ce):ce*Se/(Se-lt*(Se-ce))}z=(e.stepPx??1)*(de?(S.top-S.bottom)/f:2*Math.tan(S.fov*Math.PI/360)/f)}let pe=(ce,Se,de,qe)=>{if(!nt||!st[ce]||!st[Se]||!st[de]||!st[qe])return;let Me=S.isOrthographicCamera?z:z*nt[Se],lt=nt[Se]-nt[ce],B=nt[de]-nt[Se],_e=nt[qe]-nt[de];Math.abs(B)>Me&&Math.abs(B-lt)>Me&&Math.abs(B-_e)>Me&&(V[B>0?Se:de]=1)};for(let ce=0;ce<f;ce++)for(let Se=0;Se<u;Se++){let de=ce*u+Se;Se+1<u&&Ct(de,de+1)&&(V[de]=1),ce+1<f&&Ct(de,de+u)&&(V[de]=1),Se>0&&Se+2<u&&pe(de-1,de,de+1,de+2),ce>0&&ce+2<f&&pe(de-u,de,de+u,de+2*u)}let Le=I0(V,u,f,l),we=e.hatch??r!=="shaded",T=Math.max(5,7*d),w=Math.max(.6,.45*d),H=R0(e.inkColor||"#1a1a1a"),le=r==="shaded"?.6:1;for(let ce=0;ce<et;ce++){let Se=ce*4,de=Le[ce]/255*le,qe=st[ce];if(we&&qe&8388608){let Me=qe&65535,lt=ce%u,B=ce/u|0,_e=(Me%2?lt+B:lt-B+1e6)+Me*2.3*d,se=Math.abs((_e%T+T)%T-T/2);de=Math.max(de,Math.min(1,Math.max(0,w-(T/2-se)+.5))*.55)}if(de>0)for(let Me=0;Me<3;Me++)ct[Se+Me]=ct[Se+Me]*(1-de)+H[Me]*de;p&&(ct[Se+3]=qe||Le[ce]?255:0)}Ie.putImageData(Ue,0,0),Ee("ink");let ee=S.isOrthographicCamera,oe=ee?f/(S.top-S.bottom):null;S.updateMatrixWorld();let Ze=ce=>new t.Vector3().setFromMatrixColumn(S.matrixWorld,ce).normalize(),Ne=Ze(2).negate(),Oe=S.position.clone(),gt=e.ortho?new t.Vector3(...e.ortho.center):n.cam?.target||Oe;Oe.addScaledVector(Ne,gt.clone().sub(Oe).dot(Ne));let Re={right:Ze(0).toArray(),up:Ze(1).toArray(),look:Ne.toArray(),centre:Oe.toArray()};(e.scaleBar??!0)&&ee&&P0(Ie,u,f,oe,d,n.model?.units||"mm"),e.label&&(Ie.font=`${Math.round(12*d)}px system-ui, sans-serif`,Ie.fillStyle="#333",Ie.fillText(e.label,14*d,22*d));let Je=await new Promise(ce=>xe.toBlob(ce,"image/png"));return Ee("png"),{blob:Je,width:u,height:f,pxPerUnit:oe,frame:Re,canvas:xe,ids:e.ids?st:void 0,timing:q}}function C0(n,e,t){for(let i=0;i<2;i++){let s=[];for(let r=1;r<t-1;r++)for(let o=1;o<e-1;o++){let a=r*e+o,c=n[a],h=n[a-1],d=n[a+1],u=n[a-e],f=n[a+e];if(!((h===c)+(d===c)+(u===c)+(f===c)>1)){for(let m of[h,d,u,f])if(m!==c&&(h===m)+(d===m)+(u===m)+(f===m)>=3){s.push(a,m);break}}}if(!s.length)break;for(let r=0;r<s.length;r+=2)n[s[r]]=s[r+1]}}function R0(n){let e=parseInt(n.replace("#",""),16);return[e>>16&255,e>>8&255,e&255]}function I0(n,e,t,i){let s=Math.max(0,Math.ceil(i/2)-1),r=new Uint8Array(e*t);if(s===0)for(let a=0;a<n.length;a++)r[a]=n[a]?255:0;else{let a=new Uint8Array(e*t);for(let c=0;c<t;c++){let h=-1e9,d=c*e;for(let u=0;u<e;u++)n[d+u]?h=u:u-h<=s&&(a[d+u]=1);h=1e9;for(let u=e-1;u>=0;u--)n[d+u]?(h=u,a[d+u]=1):h-u<=s&&(a[d+u]=1)}for(let c=0;c<e;c++){let h=-1e9;for(let d=0;d<t;d++){let u=d*e+c;a[u]&&(h=d),d-h<=s&&(r[u]=255)}h=1e9;for(let d=t-1;d>=0;d--){let u=d*e+c;a[u]&&(h=d),h-d<=s&&(r[u]=255)}}}let o=new Uint8Array(e*t);for(let a=1;a<t-1;a++)for(let c=1;c<e-1;c++){let h=a*e+c;if(r[h]){o[h]=255;continue}let d=r[h-1]+r[h+1]+r[h-e]+r[h+e]+(r[h-e-1]+r[h-e+1]+r[h+e-1]+r[h+e+1])/2;o[h]=Math.min(255,d/4)}return o}function P0(n,e,t,i,s,r){let o=e*.18/i,a=10**Math.floor(Math.log10(o)),c=[1,2,5,10].map(m=>m*a).filter(m=>m<=o).pop()||a,h=c*i,d=16*s,u=t-16*s,f=Math.max(1,1.5*s);n.fillStyle="#1a1a1a",n.fillRect(d,u-f,h,f);for(let m of[0,.5,1])n.fillRect(d+m*h-(m===1?f:0),u-(m===.5?4:7)*s,f,(m===.5?4:7)*s);n.font=`${Math.round(11*s)}px system-ui, sans-serif`,n.textBaseline="bottom",n.fillText(`${+c.toPrecision(3)} ${r}`,d,u-9*s)}var ea=new TextDecoder;async function L0(n){let e=new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"));return new Response(e).arrayBuffer()}async function ul(n,e){if(n instanceof ArrayBuffer)return n;if(ArrayBuffer.isView(n))return n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength);if(typeof Blob<"u"&&n instanceof Blob)return n.arrayBuffer();let t=await fetch(n,{cache:"no-cache"});if(!t.ok)throw new Error(`${n}: ${t.status} ${t.statusText}`);if(!e||!t.body)return t.arrayBuffer();let i=+t.headers.get("content-length")||0,s=[],r=t.body.getReader(),o=0;for(;;){let{done:h,value:d}=await r.read();if(h)break;s.push(d),o+=d.length,e(o,i)}let a=new Uint8Array(o),c=0;for(let h of s)a.set(h,c),c+=h.length;return a.buffer}async function fl(n,e=""){let t=new Uint8Array(n);t[0]===31&&t[1]===139&&(n=await L0(n),t=new Uint8Array(n));let i=ea.decode(t.subarray(0,5));if(i.startsWith("CVZ1"))return{kind:"model",model:k0(n)};if(Mf(n)||/^solid/i.test(i)&&/\.stl$/i.test(e))return{kind:"model",model:wf(n,e)};let s=ea.decode(t.subarray(0,64)).trimStart()[0];if(s==="{"||s==="["){let r=JSON.parse(ea.decode(t));return Array.isArray(r)||r.models?{kind:"index",index:Array.isArray(r)?{models:r}:r}:{kind:"model",model:D0(r)}}if(/^solid/i.test(i))return{kind:"model",model:wf(n,e)};throw new Error(`${e||"file"}: not a model the viewer reads (.cvz, .json, .stl)`)}function k0(n){let e=new DataView(n),t=e.getUint32(4,!0),i=JSON.parse(ea.decode(new Uint8Array(n,8,t))),s=8+t+(4-t%4)%4,r=(c,h)=>c?new h(n,s+c[0],c[1]/h.BYTES_PER_ELEMENT):null,o=(c,h)=>{let d=new Float32Array(c.length),u=[0,1,2].map(f=>(h[f+3]-h[f])/65535);for(let f=0;f<c.length;f+=3)for(let m=0;m<3;m++)d[f+m]=h[m]+c[f+m]*u[m];return d},a=i.meshes.map(c=>{let h=r(c.i,c.w===2?Uint16Array:Uint32Array);return{pos:o(r(c.p,Uint16Array),c.bb),idx:h instanceof Uint32Array?h.slice():Uint32Array.from(h),edges:c.e?o(r(c.e,Uint16Array),c.bb):null,soft:c.s?o(r(c.s,Uint16Array),c.bb):null,faces:c.f?bf(c.f):null,edgeInfo:c.g?bf(c.g):null}});return(i.results||[]).forEach((c,h)=>{var d,u;for(let[f,[m,l,b,v]]of Object.entries(c.f||{}))((d=a[f]).res||(d.res=[]))[h]=Float32Array.from(r([m,l],Uint16Array),p=>b+p/65535*(v-b));for(let[f,[m,l,b]]of Object.entries(c.d||{}))((u=a[f]).mov||(u.mov=[]))[h]=Float32Array.from(r([m,l],Int16Array),v=>v/32767*b)}),Jh(i,a)}function bf(n){let e=0;return n.map(([t,i,s,...r])=>{let o={t0:e,n:t,type:i,size:s,v:r};return e+=t,o})}function D0(n){let e=s=>{let r=atob(s),o=new Uint8Array(r.length);for(let a=0;a<r.length;a++)o[a]=r.charCodeAt(a);return o.buffer},t=n.meshes.map(s=>({pos:new Float32Array(e(s.p)),idx:s.w===2?Uint32Array.from(new Uint16Array(e(s.i))):new Uint32Array(e(s.i)),edges:null,soft:null})),i=n.parts.map(s=>({...s,e:typeof s.e=="number"&&s.e?[0,0,8*s.e]:s.e}));return Jh({...n,parts:i},t)}function Jh(n,e){return{title:n.title||"",units:n.units||"mm",note:n.note||"",time:n.time||"",v:n.v,views:n.views||[],meta:n.meta||{},out:n.out,bodies:n.bodies||[],motions:n.motions||[],results:(n.results||[]).map(({f:t,d:i,...s})=>({...s,bends:!!i})),meshes:e,parts:n.parts.map((t,i)=>({n:t.n||`part ${i+1}`,g:t.g||"",c:t.c||"#a8adb3",a:t.a??1,m:t.m??i,x:t.x||null,e:t.e||null,h:t.h||"",mat:t.mat||"",o:t.o,t:t.t,k:t.k||""}))}}function Mf(n){return n.byteLength<84?!1:84+new DataView(n).getUint32(80,!0)*50===n.byteLength}function wf(n,e){let t;if(Mf(n)){let a=new DataView(n),c=a.getUint32(80,!0);t=new Float32Array(c*9);for(let h=0;h<c;h++)for(let d=0;d<9;d++)t[h*9+d]=a.getFloat32(84+h*50+12+d*4,!0)}else{let a=[...ea.decode(n).matchAll(/vertex\s+(\S+)\s+(\S+)\s+(\S+)/g)].flatMap(c=>[+c[1],+c[2],+c[3]]);t=Float32Array.from(a)}let i=new Map,s=[],r=new Uint32Array(t.length/3);for(let a=0;a<t.length;a+=3){let c=t[a]+","+t[a+1]+","+t[a+2],h=i.get(c);h===void 0&&(h=s.length/3,i.set(c,h),s.push(t[a],t[a+1],t[a+2])),r[a/3]=h}let o=e.replace(/\.[^.]+$/,"").split("/").pop()||"mesh";return Jh({title:o,parts:[{n:o,c:"#a8adb3"}]},[{pos:Float32Array.from(s),idx:r,edges:null,soft:null}])}var U0="rgba(255,255,255,0.82)";function Kh(n){let e=1/0,t=1/0,i=-1/0,s=-1/0;for(let[r,o]of n)e=Math.min(e,r),t=Math.min(t,o),i=Math.max(i,r),s=Math.max(s,o);return[Math.floor(e),Math.floor(t),Math.ceil(i)-Math.floor(e)+1,Math.ceil(s)-Math.floor(t)+1]}function Sf(n,e,t){let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++)n[s][1]>t!=n[r][1]>t&&e<(n[r][0]-n[s][0])*(t-n[s][1])/(n[r][1]-n[s][1])+n[s][0]&&(i=!i);return i}function Ef(n,e,t=0,i=0){n.beginPath(),e.forEach(([s,r],o)=>o?n.lineTo(s-t,r-i):n.moveTo(s-t,r-i)),n.closePath()}function jh(n,e,t){let[i,s,r,o]=Kh(e),a=document.createElement("canvas");a.width=Math.max(1,r),a.height=Math.max(1,o);let c=a.getContext("2d");Ef(c,e,i,s),c.clip();for(let h of n)c.drawImage(h,-i,-s);if(t){let h=c.getImageData(0,0,a.width,a.height),d=h.data;for(let u=0;u<d.length;u+=4)d[u]>244&&d[u+1]>244&&d[u+2]>244&&(d[u+3]=0);c.putImageData(h,0,0)}return{c:a,bx:i,by:s}}function pl(n,e,t){let{c:i,bx:s,by:r}=jh([n.canvas],e.poly,t);n.save(),Ef(n,e.poly),t?(n.fillStyle=U0,n.fill()):(n.globalCompositeOperation="destination-out",n.fill()),n.restore(),n.drawImage(i,s+e.dx,r+e.dy)}async function Af(n){if(n){let e=N0(n);if(await e.ping())return e}return Qh()}function N0(n){n=n.replace(/\/$/,"");let e=async s=>{let r=await fetch(n+s,{cache:"no-store",targetAddressSpace:"loopback"});if(!r.ok)throw new Error((await r.json().catch(()=>({}))).error||`${r.status}`);return r},t=async(s,r,o)=>{let a=await fetch(n+s,{method:"POST",body:r,targetAddressSpace:"loopback",...o?{headers:{"Content-Type":"application/json"}}:{}}),c=await a.json().catch(()=>({}));if(!a.ok||c.ok===!1)throw new Error(c.error||`${a.status}`);return c},i=async s=>{let r=new Uint8Array(await s.arrayBuffer()),o="";for(let a=0;a<r.length;a+=32768)o+=String.fromCharCode.apply(null,r.subarray(a,a+32768));return btoa(o)};return{kind:"server",api:n,where:"the sketches folder on this computer",async ping(){try{return(await fetch(n+"/api/ping",{cache:"no-store",signal:AbortSignal.timeout(1500),targetAddressSpace:"loopback"})).ok}catch{return!1}},async importShot(s,r){let o=await t("/api/underlay",JSON.stringify({...s,image_png_b64:await i(r)}),!0);return{set:o.set||"shots",view:o.view}},async sheet(s,r){return{...await(await e(`/api/sheet?set=${encodeURIComponent(s)}&view=${encodeURIComponent(r)}`)).json(),store:"server"}},async underlay(s){return(await e(s.underlay)).blob()},async file(s,r,o){let a={png:".png",json:".pad.json",under:".underlay.png"}[o];try{return await(await e(`${s.stem}${r}${a}?t=${Date.now()}`)).blob()}catch{return null}},async save(s,r,o,a,c=""){await t(`/api/save/${s.set}/${s.view}/${r}.${o}${c}`,a)},async del(s,r){await t(`/api/delete/${s.set}/${s.view}/${r}`,null)},async gallery(){return(await(await e("/api/gallery")).json()).map(r=>({...r,img:async()=>(await e(r.img)).blob()}))},async agents(){return(await e("/api/agents")).json().catch(()=>[])},async send(s){return t("/api/send",JSON.stringify(s),!0)}}}var F0="cadview-sketches",Tf=null;function O0(){return Tf||(Tf=new Promise((n,e)=>{let t=indexedDB.open(F0,1);t.onupgradeneeded=()=>{t.result.createObjectStore("pics",{keyPath:"id"}),t.result.createObjectStore("files")},t.onsuccess=()=>n(t.result),t.onerror=()=>e(t.error)})),Tf}async function Ki(n,e,t){let i=await O0();return new Promise((s,r)=>{let o=i.transaction(n,e),a;Promise.resolve(t(...[].concat(n).map(c=>o.objectStore(c)))).then(c=>{a=c}),o.oncomplete=()=>s(a),o.onerror=()=>r(o.error),o.onabort=()=>r(o.error)})}var no=n=>new Promise((e,t)=>{n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error)});function Qh(){let n=(t,i,s)=>`${t.view}/${i}.${s}`,e=async t=>{let i=await Ki("files","readonly",s=>no(s.getAllKeys(IDBKeyRange.bound(t+"/",t+"/\uFFFF"))));return[...new Set(i.map(s=>+(/\/(\d+)\.png$/.exec(s)||[])[1]).filter(Boolean))].sort((s,r)=>s-r)};return{kind:"browser",where:"this browser only, until the sketches server can be reached",async ping(){return!0},async importShot(t,i){let s="b"+Date.now().toString(36),{image_png_b64:r,...o}=t;return await Ki(["pics","files"],"readwrite",(a,c)=>{a.put({id:s,req:o,t:Date.now(),taken:new Date().toISOString().slice(0,19).replace("T"," ")}),c.put(i,s+"/picture")}),{set:"browser",view:s}},async sheet(t,i){let s=await Ki("pics","readonly",o=>no(o.get(i)));if(!s)throw new Error("no picture "+i+" in this browser");let r=s.req;return{set:"browser",view:i,store:"browser",width_px:r.width_px,height_px:r.height_px,px_per_mm:r.px_per_mm||null,to_scale:!!r.to_scale,model:r.version_name||r.model||"",version:r.version,label:r.view||"",sheets:await e(i),views:[]}},async underlay(t){return Ki("files","readonly",i=>no(i.get(t.view+"/picture")))},async file(t,i,s){let r=await Ki("files","readonly",o=>no(o.get(n(t,i,s))));return r?r instanceof Blob?r:new Blob([r]):null},async save(t,i,s,r,o=""){let a=r instanceof Blob?r:new Blob([r],{type:"application/json"});await Ki(["files","pics"],"readwrite",(c,h)=>{if(c.put(a,n(t,i,s)),s==="png"){let d=h.get(t.view);d.onsuccess=()=>{let u=d.result;u&&(u.ink||(u.ink={}),u.ink[i]=/ink=1/.test(o),u.edited||(u.edited={}),u.edited[i]=/edited=1/.test(o),u.t=Date.now(),h.put(u))}}})},async del(t,i){await Ki("files","readwrite",s=>{for(let r of["png","json","under"])s.delete(n(t,i,r))})},async gallery(){let t=await Ki("pics","readonly",s=>no(s.getAll())),i=[];for(let s of t)for(let r of await e(s.id)){if(!s.ink?.[r])continue;let o=s.req;i.push({set:"browser",view:s.id,n:r,t:s.t/1e3,local:!0,model:o.model||"",version:o.version,version_name:o.version_name||"",taken:s.taken,img:()=>B0(this,s.id,r)})}return i},async agents(){return[]},async send(){throw new Error("the sketches server is not running: the sketch is kept in this browser and goes to the server next time")},async syncTo(t){let i=await Ki("pics","readonly",r=>no(r.getAll())),s=0;for(let r of i){let o=(await e(r.id)).filter(c=>r.ink?.[c]),a={view:r.id};if(o.length){let c=await this.underlay(a),h=await t.importShot({...r.req,taken:r.taken},c),d=await t.sheet(h.set,h.view);for(let u of o){let f=await this.file(a,u,"under");f&&await t.save(d,u,"under",f),await t.save(d,u,"png",await this.file(a,u,"png"),`?ink=1&edited=${r.edited?.[u]?1:0}`);let m=await this.file(a,u,"json");m&&await t.save(d,u,"json",m)}s++}await Ki(["pics","files"],"readwrite",(c,h)=>{c.delete(r.id),h.delete(IDBKeyRange.bound(r.id+"/",r.id+"/\uFFFF"))})}return s}}}async function B0(n,e,t){let i={view:e},[s,r,o]=await Promise.all([n.underlay(i),n.file(i,t,"under"),n.file(i,t,"png")]),a=await createImageBitmap(r||s),c=new OffscreenCanvas(a.width,a.height),h=c.getContext("2d");return h.drawImage(a,0,0),o&&h.drawImage(await createImageBitmap(o),0,0),c.convertToBlob({type:"image/jpeg",quality:.8})}var ml={red:"rgb(220,40,40)",blue:"rgb(40,80,220)",green:"rgb(40,160,60)",black:"rgb(20,20,20)"},Cf=[.3,.6,1.2],Rf=5,If=.45,z0=1200,V0="http://www.w3.org/2000/svg",H0={draw:"Pen draws \xB7 right button + drag pans \xB7 middle button + drag zooms (up = in), middle click fits",lasso1:"Lasso, step 1 of 2: draw a loop round what you want to move",lasso2:"Lasso, step 2 of 2: put the pen down inside the loop and drag \xB7 tap outside to start over \xB7 a colour to draw again",lasso3:"Let go to drop it \xB7 it stays selected, so you can drag again \xB7 undo puts it back",looping:"Close the loop round it, then lift the pen"},Pf={erase:'<path d="M4 16l8-8 6 6-5 5H8z M9 19h11"/>',lasso:'<path d="M12 4c5 0 8 2.5 8 5.5S16.5 15 12 15c-1.5 0-3-.3-4-.8" stroke-dasharray="2.5 2.5"/><path d="M8 14.2C5.5 13.3 4 11.6 4 9.5 4 6.5 7.5 4 12 4"/><path d="M7 14.5c-1 1.5-1 3.5 1 4.5"/>',undo:'<path d="M9 7L4 12l5 5 M4 12h11a5 5 0 010 10h-3"/>',redo:'<path d="M15 7l5 5-5 5 M20 12H9a5 5 0 000 10h3"/>',zout:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20 20 M7.5 10.5h6"/>',zin:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20 20 M7.5 10.5h6 M10.5 7.5v6"/>',fit:'<path d="M4 9V4h5 M15 4h5v5 M20 15v5h-5 M9 20H4v-5"/>',fade:'<circle cx="12" cy="12" r="7"/><path d="M12 5v14"/>',bin:'<path d="M5 7h14 M10 7V5h4v2 M7 7l1 12h8l1-12 M10.5 10.5v5.5 M13.5 10.5v5.5"/>'},Mt=(n,e={},...t)=>{let i=document.createElement(n);for(let[s,r]of Object.entries(e))r!=null&&r!==!1&&(s==="text"?i.textContent=r:s==="html"?i.innerHTML=r:s.startsWith("on")?i[s]=r:i.setAttribute(s,r===!0?"":r));return i.append(...t.filter(Boolean)),i},zn=(n,e,t={})=>Mt("button",{type:"button","data-tip":e,"aria-label":n?null:e.split(/[.:(]/)[0],text:n,...t}),Os=(n,e,t={})=>zn("",e,{class:"cv-sk-ic",html:`<svg viewBox="0 0 24 24" aria-hidden="true">${Pf[n]}</svg>`,...t}),G0=n=>new Promise((e,t)=>{let i=new Image;i.onload=()=>e(i),i.onerror=()=>t(new Error("picture did not load")),i.src=n}),ed=(n,e)=>[(n[0]+e[0])/2,(n[1]+e[1])/2,(n[2]+e[2])/2],gl=n=>new Promise(e=>n.toBlob(e,"image/png"));function Lf(n,e){let t=e.say||(()=>{}),i=null,s={ink:"red",size:1,erase:!1,select:!1},r=null,o=null,a={s:1,x:0,y:0},c=null,h=null,d=!1,u=!1,f=!1,m=[],l=y=>{let A=URL.createObjectURL(y);return m.push(A),A},b=async y=>y?G0(l(y)):null,v=Object.keys(ml).map(y=>zn("",{red:"Red: structure, load path (R)",blue:"Blue: cables, clearance (U)",green:"Green: alternatives, notes (G)",black:"Black: general (K)"}[y],{class:"cv-sk-ink","data-ink":y,onclick:()=>cn(y)})),p=[0,1,2].map(y=>zn("",["Fine (1)","Medium (2)","Bold (3)"][y],{class:"cv-sk-size",html:`<i style="--d:${[4,8,13][y]}px"></i>`,onclick:()=>{s.size=y,un()}})),S={erase:Os("erase","Eraser (E). The pen's eraser end works too",{onclick:()=>{s.erase=!s.erase,Gn(!1)}}),lasso:zn("Lasso","Select: draw round an area, then drag from inside it to move picture and ink together (L)",{class:"cv-sk-lasso",html:`<svg viewBox="0 0 24 24" aria-hidden="true">${Pf.lasso}</svg><span>Lasso</span>`,onclick:()=>Gn(!s.select)}),undo:Os("undo","Undo (Cmd+Z)",{onclick:()=>H()}),redo:Os("redo","Redo (Shift+Cmd+Z)",{onclick:()=>le()}),zout:Os("zout","Zoom out (\u2212)",{onclick:()=>re(1/1.5)}),zpct:Mt("span",{class:"cv-sk-pct","data-tip":"100 % is one picture pixel per screen pixel"}),zin:Os("zin","Zoom in (+)",{onclick:()=>re(1.5)}),fit:Os("fit","Fit (0, or a middle click)",{onclick:()=>{et(),Ie=!1}}),fade:Os("fade","Fade the picture under the ink (F)",{onclick:()=>{_.classList.toggle("cv-sk-faded"),S.fade.setAttribute("aria-pressed",String(_.classList.contains("cv-sk-faded")))}}),prev:zn("\u2039","The sheet before ([)",{class:"cv-sk-step",onclick:()=>Be(-1)}),which:Mt("span",{class:"cv-sk-which"}),next:zn("\u203A","The sheet after (])",{class:"cv-sk-step",onclick:()=>Be(1)}),add:zn("New sheet","A blank sheet on this picture; the one you are on is kept",{onclick:()=>Ge()}),del:Os("bin","Delete this sheet (asks first; it is filed away, never erased)",{onclick:()=>ft()}),list:zn("Sketches","Every sketch you have kept, newest first: open one to look at it or draw more",{"aria-expanded":"false",onclick:()=>_t()}),copy:zn("Copy","Copy this sheet, picture and ink together, to paste anywhere",{onclick:()=>Tn()}),down:zn("Download","Save this sheet, picture and ink together, as a PNG",{onclick:()=>Hn()}),send:zn("Send to agent","Send this sheet, and a note if you like, to an agent",{"aria-expanded":"false",onclick:()=>an(j,S.send)}),help:zn("?","Every pen gesture and tool",{"aria-expanded":"false",onclick:()=>an(Ee,S.help)}),done:zn("Done","Save and go back to the 3-D view (Esc)",{class:"cv-primary",onclick:()=>si()})},I=Mt("span",{class:"cv-sk-status",role:"status"}),M=Mt("span",{class:"cv-sk-where"}),O=Mt("span",{class:"cv-sk-local",hidden:!0,text:"In this browser","data-tip":"The sketches server on this computer could not be reached (not running, or Chrome kept this page from it). Your sketch is kept in this browser and moves to the sketches folder the next time sketch mode reaches the server. Start it with: python -m cadview pad"}),D=Mt("select",{class:"cv-sk-views",hidden:!0,"data-tip":"The other pictures of this set","aria-label":"Picture",onchange:()=>Ft(r.set,D.value)}),N=(...y)=>Mt("div",{class:"cv-sk-grp"},...y),U=Mt("div",{class:"cv-sk-bar"},N(...v),N(S.erase,S.lasso),N(...p),N(S.undo,S.redo),N(S.zout,S.zpct,S.zin,S.fit,S.fade),N(D,S.prev,S.which,S.next,S.add,S.del),Mt("div",{class:"cv-sk-gap"}),M,O,S.list,S.copy,S.down,S.send,S.help,I,S.done),E=Mt("img",{alt:"",draggable:"false"}),_=Mt("div",{class:"cv-sk-stage"},E),F=Mt("div",{class:"cv-sk-cursor"}),W=Mt("div",{class:"cv-sk-board"},_,F),X=Mt("div",{class:"cv-sk-hint"}),Z=Mt("textarea",{rows:"3",placeholder:"A note, if you like (or just send: the sketch is the message)"}),te=Mt("select",{"aria-label":"Who gets it"}),q=Mt("span",{class:"cv-sk-msg"}),ue=zn("Send","Save the sheet and send it",{class:"cv-primary",onclick:()=>Zt()}),j=Mt("div",{class:"cv-sk-panel",hidden:!0},Mt("b",{text:"Send to agent"}),Mt("label",{},Mt("span",{text:"To"}),te),Z,Mt("div",{class:"cv-sk-row"},q,zn("Cancel","Close this",{onclick:()=>an(j,S.send,!1)}),ue)),Ee=Mt("div",{class:"cv-sk-panel cv-sk-wide",hidden:!0,html:`<b>Sketch</b>
    <h4>Pen</h4><ul><li><b>Draw</b>: pen down. Pressure sets the width.</li><li><b>Pan</b>: hold the pen's lower button and drag.</li>
    <li><b>Zoom</b>: hold the upper button and drag up (in) or down (out). A click of it fits the picture.</li><li><b>Erase</b>: the eraser button, or the pen's eraser end.</li></ul>
    <h4>Move things: the lasso</h4><ol><li>Tap <b>Lasso</b>.</li><li>Draw a loop round what to move.</li><li>Put the pen down inside the loop and drag it.</li><li>It stays selected: drag again to adjust. Tap outside to let go; tap a colour to draw again.</li></ol>
    <p>Picture and ink move together; a faint ghost stays where it came from. Undo puts it back. The agent reads each move in mm.</p>
    <h4>Sheets</h4><p>Each picture keeps its own sheets: \u2039 \u203A steps through them, <b>New sheet</b> starts a blank one, the bin files one away (never erased). It saves by itself, and anything you draw on is kept for good. <b>Sketches</b> lists every one you have kept.</p>
    <h4>Keys (extras)</h4><p>R U G K inks \xB7 E eraser \xB7 L lasso \xB7 1 2 3 sizes \xB7 F fade \xB7 0 fit \xB7 + \u2212 zoom \xB7 [ ] sheets \xB7 Cmd+Z undo \xB7 Esc done</p>`}),Ce=Mt("div",{class:"cv-sk-list",hidden:!0,role:"listbox","aria-label":"Sketches"}),De=[...n.classList].filter(y=>y==="cv-dark"||y==="cv-light").join(" "),Ye=Mt("div",{class:`cv cv-sk ${De}`,role:"dialog","aria-modal":"true","aria-label":"Sketch"},U,W,X,j,Ee,Ce),Qe=()=>{let y=document.fullscreenElement||document.body;Ye.parentNode!==y&&y.append(Ye)};Qe(),e.tips?.(Ye),document.addEventListener("fullscreenchange",Qe);function fe(){let y=U.getBoundingClientRect(),A=y.width&&document.elementFromPoint(y.left+Math.min(40,y.width/2),y.top+y.height/2);return A&&!Ye.contains(A)&&(console.error("cadview sketch: toolbar covered by",A),Ye.parentNode.append(Ye),Ye.style.zIndex="2147483647"),!A||Ye.contains(A)}let xe=()=>W.getBoundingClientRect(),Ie=!1;function Ue(){_.style.transform=`translate(${a.x}px,${a.y}px) scale(${a.s})`,o&&(o.T={...a}),S.zpct.textContent=Math.round(a.s*100)+"%",fn()}let ct=()=>{let y=xe();return Math.min((y.width-24)/r.width_px,(y.height-40)/r.height_px)};function et(){if(!r)return;let y=xe(),A=ct();a={s:A,x:(y.width-r.width_px*A)/2,y:(y.height-28-r.height_px*A)/2},Ue()}function st(y,A,G){Ie=!0;let he=Math.min(4,Math.max(ct()*.5,a.s*G)),Te=he/a.s;a={s:he,x:y-(y-a.x)*Te,y:A-(A-a.y)*Te},Ue()}let re=y=>{let A=xe();st(A.width/2,A.height/2,y)},ye=y=>{let A=xe();return[y.clientX-A.left,y.clientY-A.top]},mt=y=>{let[A,G]=ye(y);return[(A-a.x)/a.s,(G-a.y)/a.s]};function V(y,A){y.globalCompositeOperation=A.erase?"destination-out":"source-over",y.strokeStyle=y.fillStyle=ml[A.ink]||ml.black,y.lineCap=y.lineJoin="round"}function Ct(y,A,G){let he=G===1?A[0]:ed(A[G-2],A[G-1]),Te=A[G-1],ze=ed(A[G-1],A[G]);y.lineWidth=Math.max(.5,Te[2]),y.beginPath(),y.moveTo(he[0],he[1]),y.quadraticCurveTo(Te[0],Te[1],ze[0],ze[1]),y.stroke()}function nt(y,A){let G=A.length;if(G===1){y.beginPath(),y.arc(A[0][0],A[0][1],Math.max(.5,A[0][2]/2),0,7),y.fill();return}let he=ed(A[G-2],A[G-1]),Te=A[G-1];y.lineWidth=Math.max(.5,Te[2]),y.beginPath(),y.moveTo(he[0],he[1]),y.lineTo(Te[0],Te[1]),y.stroke()}let z=(y,A,G)=>{y.save(),V(y,A),G(),y.restore()};function pe(y,A){if(A.move)return pl(y,A,!1);z(y,A,()=>{for(let G=1;G<A.pts.length;G++)Ct(y,A.pts,G);nt(y,A.pts)})}function Le(y){let A=y.ctx;A.clearRect(0,0,y.canvas.width,y.canvas.height),y.base&&A.drawImage(y.base,0,0),y.strokes.forEach(G=>pe(A,G)),(y.uc||y.uEdited||y.strokes.some(G=>G.move))&&Re(y)}function we(y){let A=Cf[s.size]*(r.px_per_mm||4)*(h&&h.erase?Rf:1);return y.pointerType!=="pen"?A*.7:A*(.2+.8*Math.pow(y.pressure||0,.8))}function T(y){let[A,G]=mt(y),he=we(y),Te=h.pts,ze=h.sm;h.raw=[A,G,ze?ze[2]:he],ze?(ze[0]+=(A-ze[0])*If,ze[1]+=(G-ze[1])*If,ze[2]+=(he-ze[2])*.5):h.sm=[A,G,he];let Fe=h.sm.map(Ke=>Math.round(Ke*10)/10),tt=Te[Te.length-1];tt&&Math.hypot(Fe[0]-tt[0],Fe[1]-tt[1])<.6||(Te.push(Fe),Te.length>1&&z(o.ctx,h,()=>Ct(o.ctx,Te,Te.length-1)))}function w(){if(!h)return;let y={ink:h.ink,erase:h.erase,pts:h.pts},A=h.raw;if(h=null,!y.pts.length)return;let G=y.pts[y.pts.length-1];A&&Math.hypot(A[0]-G[0],A[1]-G[1])>=.6&&(y.pts.push(A.map(he=>Math.round(he*10)/10)),z(o.ctx,y,()=>Ct(o.ctx,y.pts,y.pts.length-1))),z(o.ctx,y,()=>nt(o.ctx,y.pts)),o.strokes.push(y),o.redo=[],de()}function H(){if(!o?.strokes.length)return;Oe();let y=o.strokes.pop();o.uDirty||(o.uDirty=!!y.move),o.redo.push(y),Le(o),de()}function le(){if(!o?.redo.length)return;Oe();let y=o.redo.pop();o.uDirty||(o.uDirty=!!y.move),o.strokes.push(y),Le(o),de()}let ee={poly:null,lasso:null,grab:null,float:null},oe=document.createElementNS(V0,"svg");oe.setAttribute("class","cv-sk-sel"),oe.innerHTML='<polygon class="hole"/><polygon class="ants"/><polyline class="lasso"/>';let Ze=y=>y?y.map(A=>A.join(",")).join(" "):"";function Ne(){let[y,A,G]=oe.children;A.setAttribute("points",Ze(ee.poly)),G.setAttribute("points",Ze(ee.lasso)),y.setAttribute("points",Ze(ee.grab?.poly)),Ai()}function Oe(){ee.poly=ee.lasso=ee.grab=null,ee.float?.remove(),ee.float=null,Ne()}async function gt(y){return y.uc||(y.uc=Mt("canvas",{class:"cv-sk-uc",width:r.width_px,height:r.height_px}),y.uBase||(y.uBase=E)),y.uc}async function Re(y){let A=y.strokes.filter(Te=>Te.move);if(!A.length&&!y.uEdited){y.uc&&(y.uc.remove(),y.uc=null),y===o&&B();return}let G=await gt(y),he=G.getContext("2d");he.globalCompositeOperation="source-over",he.clearRect(0,0,G.width,G.height),he.drawImage(y.uBase,0,0),A.forEach(Te=>pl(he,Te,!0)),y===o&&B()}function Je(y){let[A,G]=mt(y);if(ee.poly&&Sf(ee.poly,A,G)){let he=jh([o.uc||E,o.canvas],ee.poly,!0);ee.float=he.c,ee.float.className="cv-sk-float",Object.assign(ee.float.style,{left:he.bx+"px",top:he.by+"px"}),ee.grab={x:A,y:G,poly:ee.poly,bx:he.bx,by:he.by,dx:0,dy:0},B(),Ne();return}ee.poly=null,ee.lasso=[[Math.round(A),Math.round(G)]],Ne()}function ce(y){let[A,G]=mt(y);if(ee.grab){let he=ee.grab;he.dx=Math.round(A-he.x),he.dy=Math.round(G-he.y),Object.assign(ee.float.style,{left:he.bx+he.dx+"px",top:he.by+he.dy+"px"})}else if(ee.lasso){let he=ee.lasso[ee.lasso.length-1];Math.hypot(A-he[0],G-he[1])>2/a.s&&ee.lasso.push([Math.round(A),Math.round(G)]),Ne()}}async function Se(){if(ee.grab){let y=ee.grab;if(ee.grab=null,ee.float?.remove(),ee.float=null,y.dx||y.dy){let A={move:!0,poly:y.poly,dx:y.dx,dy:y.dy};o.strokes.push(A),o.redo=[],o.uDirty=!0,pl(o.ctx,A,!1),await Re(o),ee.poly=y.poly.map(([G,he])=>[G+y.dx,he+y.dy]),de()}Ne()}else if(ee.lasso){let y=ee.lasso;ee.lasso=null;let[,,A,G]=Kh(y);ee.poly=y.length>3&&A*a.s>8&&G*a.s>8?y:null,Ne()}}function de(){o&&(o.dirty=!0,Me("unsaved"),clearTimeout(o.timer),o.timer=setTimeout(()=>qe(o),z0),un())}async function qe(y){if(clearTimeout(y.timer),!(!y.dirty||y.deleted)){y.dirty=!1,Me("saving");try{y.uDirty&&y.uc&&await i.save(r,y.n,"under",await gl(y.uc)),y.uDirty=!1;let A=y.history.length+y.strokes.length>0||y.base?1:0;await i.save(r,y.n,"png",await gl(y.canvas),`?ink=${A}&edited=${y.uc?1:0}`),await i.save(r,y.n,"json",new Blob([JSON.stringify({strokes:y.history.concat(y.strokes),resumed_from_png:!!y.base})],{type:"application/json"})),r.sheets.includes(y.n)||r.sheets.push(y.n),e.onSaved?.({set:r.set,view:r.view,n:y.n}),Me(y.dirty?"unsaved":i.kind==="browser"?"saved in this browser":"saved"),ge()}catch(A){y.dirty=!0,Me("not saved, retrying: "+A.message,!0),clearTimeout(y.timer),y.timer=setTimeout(()=>qe(y),4e3)}}}function Me(y,A){I.textContent=y,I.classList.toggle("cv-sk-err",!!A)}async function lt(y){let A=Mt("canvas",{class:"cv-sk-ink-c",width:r.width_px,height:r.height_px}),G={n:y,canvas:A,ctx:A.getContext("2d"),strokes:[],redo:[],history:[],base:null,dirty:!1,T:null};if(r.sheets.includes(y)){try{G.base=await b(await i.file(r,y,"png"))}catch{}try{G.history=JSON.parse(await(await i.file(r,y,"json"))?.text()||"{}").strokes||[]}catch{}if(G.history.some(he=>he.move)){G.uEdited=!0;try{G.uBase=await b(await i.file(r,y,"under"))||void 0}catch{}}}return Le(G),G}function B(){for(let y of[..._.children])y!==E&&y.remove();E.style.visibility=o.uc?"hidden":"visible",o.uc&&_.append(o.uc),oe.setAttribute("width",r.width_px),oe.setAttribute("height",r.height_px),oe.setAttribute("viewBox",`0 0 ${r.width_px} ${r.height_px}`),_.append(o.canvas,oe),ee.float&&_.append(ee.float)}function _e(y){o=y,Oe(),B(),y.T?(a={...y.T},Ue()):et(),ge(),un()}let se=()=>[...new Set([...r.sheets,o.n])].sort((y,A)=>y-A);function ge(){if(!o)return;let y=se(),A=y.indexOf(o.n);S.which.textContent=`sheet ${A+1}/${y.length}`,S.prev.disabled=A<=0,S.next.disabled=A>=y.length-1}async function Be(y){let A=se(),G=A[A.indexOf(o.n)+y];if(G===void 0)return;await qe(o);let he=o.T,Te=await lt(G);Te.T=he,_e(Te)}async function Ge(){o.dirty=!0,await qe(o);let y=await lt(Math.max(0,...r.sheets,o.n)+1);y.T=o.T,_e(y),y.dirty=!0,await qe(y)}async function ft(){let y=o;if(!confirm(`Delete sheet ${se().indexOf(y.n)+1}?

It leaves the list but is kept in the deleted folder, so it can be brought back.`))return;clearTimeout(y.timer),y.dirty=!1,y.deleted=!0,Oe();try{await i.del(r,y.n)}catch(he){Me("not deleted: "+he.message,!0);return}r.sheets=r.sheets.filter(he=>he!==y.n);let A=r.sheets.filter(he=>he<y.n).pop()??r.sheets[0]??1,G=await lt(A);G.T=y.T,_e(G),Me("deleted (kept in deleted/)")}async function Ft(y,A,G,he){o?.dirty&&await qe(o),Me("loading"),r=await i.sheet(y,A),E.src=l(G||await i.underlay(r)),await E.decode().catch(()=>{}),E.width=r.width_px,E.height=r.height_px,_.style.width=r.width_px+"px",_.style.height=r.height_px+"px",D.hidden=!(r.views?.length>1),D.textContent="";for(let Te of r.views||[])D.append(Mt("option",{value:Te,text:Te,selected:Te===r.view}));M.textContent=[r.model||(/^(shots|browser)$/.test(r.set)?"":r.set),r.to_scale?`${+r.px_per_mm.toFixed(2)} px/mm`:"not to scale"].filter(Boolean).join(" \xB7 "),M.dataset.tip=`${r.set} \xB7 ${r.view}`+(r.to_scale?" \xB7 to scale: the ink is read back in mm":" \xB7 orientation only: the ink is read back in pixels")+` \xB7 kept in ${i.where}`,O.hidden=i.kind!=="browser",o=null,Ie=!1,_e(await lt(he??Math.max(1,...r.sheets))),Me(i.kind==="browser"?"ready (this browser)":"ready"),requestAnimationFrame(fe)}let Yt=!1;async function _t(y=Ce.hidden){if(Ce.hidden=!y,S.list.setAttribute("aria-expanded",String(y)),S.list.setAttribute("aria-pressed",String(y)),!!y){Ce.textContent="Loading\u2026";try{let A=await i.gallery(),G=(e.model||"").toLowerCase(),he=tt=>!G||[tt.model,tt.version_name].some(Ke=>Ke&&Ke.toLowerCase()===G),Te=Yt?A:A.filter(he);Ce.textContent="";let ze=Mt("div",{class:"cv-seg"},...[["This model",!1],["All models",!0]].map(([tt,Ke])=>zn(tt,Ke?"Every model's sketches":`Sketches of ${e.model||"this model"}`,{"aria-pressed":String(Yt===Ke),onclick:()=>{Yt=Ke,_t(!0)}})));Ce.append(Mt("div",{class:"cv-sk-lhead"},Mt("b",{text:"Sketches"}),G?ze:null,Mt("span",{class:"cv-sk-lnote",text:`${Te.length} kept${i.kind==="browser"?" in this browser":""}`}),zn("\u2715","Close the list (Esc)",{class:"cv-x",onclick:()=>_t(!1)}))),Te.length||Ce.append(Mt("p",{text:Yt||!G?"Nothing kept yet: a sheet is kept once you draw on it.":`No sketches of ${e.model} yet. "All models" shows the rest.`}));let Fe=new Map;for(let tt of Te){let Ke=(Yt?(tt.model||tt.set)+" \xB7 ":"")+(tt.version?"v"+tt.version+(tt.version_name?" \xB7 "+tt.version_name:""):tt.version_name||"no version");Fe.has(Ke)||Fe.set(Ke,[]),Fe.get(Ke).push(tt)}for(let[tt,Ke]of Fe){let St=Mt("div",{class:"cv-sk-cards"});Ce.append(Mt("h4",{text:tt}),St);for(let ut of Ke.slice(0,60)){let Ht=Mt("img",{alt:""}),Nt=new Date(ut.t*1e3);St.append(Mt("button",{type:"button",class:"cv-sk-card","data-tip":`${ut.view}, sheet ${ut.n} \xB7 ${Nt.toLocaleString()}${ut.local?" \xB7 in this browser only":""}`,"aria-selected":String(!!r&&ut.set===r.set&&ut.view===r.view&&ut.n===o?.n),onclick:async()=>{_t(!1),await Ft(ut.set,ut.view,null,ut.n)}},Ht,Mt("span",{text:Nt.toLocaleDateString(void 0,{month:"short",day:"numeric"})+" "+Nt.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"})+(ut.n>1?` \xB7 sheet ${ut.n}`:"")}))),ut.img().then(Tt=>{Ht.src=l(Tt)}).catch(()=>{})}}}catch(A){Ce.textContent="Could not list the sketches: "+A.message}}}function zt(){let y=Mt("canvas",{width:r.width_px,height:r.height_px}),A=y.getContext("2d");return A.drawImage(o.uc||E,0,0),A.drawImage(o.canvas,0,0),y}async function Tn(){try{await navigator.clipboard.write([new ClipboardItem({"image/png":gl(zt())})]),Me("copied: paste it anywhere")}catch(y){Me("not copied ("+y.message+"): use Download",!0)}}async function Hn(){let y=Mt("a",{href:l(await gl(zt())),download:`${(r.model||r.set).replace(/[^\w.-]+/g,"_")}_${r.view}_${o.n}.png`});document.body.append(y),y.click(),y.remove()}async function mi(){let y=await i.agents().catch(()=>[]);te.textContent="";for(let G of y)te.append(Mt("option",{value:G.id,text:G.name}));let A=localStorage.getItem("cadview.agent");A&&y.some(G=>G.id===A)&&(te.value=A),ue.disabled=!y.length,y.length||(q.textContent=i.kind==="browser"?"Sending needs the sketches server on this computer (python -m cadview pad). The sketch is kept; it goes over next time.":"No agent takes sketches yet (agents.json).")}async function Zt(){let y=te.value;localStorage.setItem("cadview.agent",y),ue.disabled=!0,q.textContent="Saving the sheet\u2026";try{o.dirty=!0,await qe(o),await new Promise(G=>setTimeout(G,1800));let A=await i.send({agent:y,set:r.set,view:r.view,n:o.n,note:Z.value});Z.value="",q.textContent=`Sent to ${A.to}.`,Me(`sent to ${A.to}`),setTimeout(()=>an(j,S.send,!1),1500)}catch(A){q.textContent="Not sent: "+A.message}ue.disabled=!1}function an(y,A,G=y.hidden){for(let[he,Te]of[[j,S.send],[Ee,S.help]])he.hidden=he!==y||!G,Te.setAttribute("aria-expanded",String(!he.hidden));G&&y===j&&(q.textContent="",mi(),Z.focus())}function Ai(){let y=s.select?ee.grab?"lasso3":ee.lasso?"looping":ee.poly?"lasso2":"lasso1":"draw";X.textContent=H0[y],X.classList.toggle("cv-sk-hl",y!=="draw")}function un(){v.forEach(y=>y.setAttribute("aria-pressed",String(!s.erase&&!s.select&&y.dataset.ink===s.ink))),p.forEach((y,A)=>y.setAttribute("aria-pressed",String(A===s.size))),S.erase.setAttribute("aria-pressed",String(s.erase&&!s.select)),S.lasso.setAttribute("aria-pressed",String(s.select)),W.classList.toggle("cv-sk-selecting",s.select),o&&(S.undo.disabled=!o.strokes.length,S.redo.disabled=!o.redo.length),Ai(),fn()}function fn(){if(!r)return;let y=Math.max(4,Cf[s.size]*(r.px_per_mm||4)*(s.erase?Rf:1)*a.s);F.style.width=F.style.height=y+"px",F.style.borderColor=s.erase?"rgba(0,0,0,.6)":ml[s.ink]}let cn=y=>{s.ink=y,s.erase=s.select=!1,Oe(),un()},Gn=y=>{s.select=y,y||Oe(),un()};W.addEventListener("pointerdown",y=>{if(!(!o||c||h)){y.preventDefault();try{W.setPointerCapture(y.pointerId)}catch{}if(u||y.button===1||y.button===2||y.pointerType==="touch"){let[A,G]=ye(y);c={x:A,y:G,tx:a.x,ty:a.y,s:a.s,zoom:y.button===1&&!u,moved:0},W.classList.add(c.zoom?"cv-sk-zooming":"cv-sk-panning")}else s.select&&y.button===0?(d=!0,Je(y)):(y.button===0||y.button===5)&&(h={ink:s.ink,erase:s.erase||y.button===5||(y.buttons&32)!==0,pts:[],sm:null},T(y))}}),W.addEventListener("pointermove",y=>{let[A,G]=ye(y);if(F.style.display="block",F.style.left=A+"px",F.style.top=G+"px",c){c.moved=Math.max(c.moved,Math.hypot(A-c.x,G-c.y)),c.zoom?(a={s:c.s,x:c.tx,y:c.ty},st(c.x,c.y,Math.exp((c.y-G)/150))):(Ie=!0,a.x=c.tx+A-c.x,a.y=c.ty+G-c.y,Ue());return}if(d)return ce(y);if(!h)return;let he=y.getCoalescedEvents?y.getCoalescedEvents():[];(he.length?he:[y]).forEach(T)});let gi=()=>{c&&(c.zoom&&c.moved<4&&(et(),Ie=!1),c=null,W.classList.remove("cv-sk-panning","cv-sk-zooming")),d&&(d=!1,Se()),w()};W.addEventListener("pointerup",gi),W.addEventListener("pointercancel",gi),W.addEventListener("pointerleave",()=>{h||(F.style.display="none")}),W.addEventListener("contextmenu",y=>y.preventDefault()),W.addEventListener("wheel",y=>{y.preventDefault();let[A,G]=ye(y);st(A,G,Math.exp(-y.deltaY*(y.ctrlKey?.01:.0015)))},{passive:!1});let ii=new ResizeObserver(()=>{Ye.style.setProperty("--cv-sk-bar",U.offsetHeight+"px"),o&&!Ie&&et()});ii.observe(W),ii.observe(U);let ji=y=>y.target.closest?.("input, textarea, select, [contenteditable]");function xn(y){if(ji(y))return;y.stopPropagation();let A=y.metaKey||y.ctrlKey,G=y.key.toLowerCase();if(G===" "){u=!0,W.classList.add("cv-sk-pan"),y.preventDefault();return}if(A&&G==="z"){y.preventDefault(),y.shiftKey?le():H();return}if(A&&G==="y"){y.preventDefault(),le();return}if(A&&G==="s"){y.preventDefault(),o&&(o.dirty=!0,qe(o));return}if(A)return;let he={r:()=>cn("red"),u:()=>cn("blue"),g:()=>cn("green"),k:()=>cn("black"),e:()=>S.erase.click(),b:()=>{s.erase=!1,Gn(!1)},l:()=>Gn(!s.select),1:()=>{s.size=0,un()},2:()=>{s.size=1,un()},3:()=>{s.size=2,un()},0:et,"=":()=>re(1.5),"+":()=>re(1.5),"-":()=>re(1/1.5),f:()=>S.fade.click(),"[":()=>Be(-1),"]":()=>Be(1),escape:()=>{Ce.hidden?!j.hidden||!Ee.hidden?an(j,S.send,!1):ee.poly||ee.lasso?Oe():si():_t(!1)}};he[G]&&(y.preventDefault(),he[G]())}let Ln=y=>{!ji(y)&&y.key===" "&&(u=!1,W.classList.remove("cv-sk-pan"))},vi=y=>{o?.dirty&&y.preventDefault()};window.addEventListener("keydown",xn,!0),window.addEventListener("keyup",Ln,!0),window.addEventListener("beforeunload",vi);async function si(){if(!f){if(o?.dirty&&(Me("saving"),await qe(o),o.dirty)){Me("not saved yet: the server did not answer. Done again closes anyway.",!0),o.dirty=!1;return}f=!0,ii.disconnect(),window.removeEventListener("keydown",xn,!0),window.removeEventListener("keyup",Ln,!0),window.removeEventListener("beforeunload",vi),document.removeEventListener("fullscreenchange",Qe),Ye.remove(),setTimeout(()=>m.forEach(y=>URL.revokeObjectURL(y)),1e3),e.onClose?.(r&&o?{set:r.set,view:r.view,n:o.n}:null)}}un(),Me("loading");async function R(){i=await Af(e.api||""),i.kind==="server"&&Y(i);let y=e.set,A=e.view;e.shot&&({set:y,view:A}=await i.importShot(e.shot.req,e.shot.blob)),await Ft(y,A,e.shot?.blob)}async function Y(y){try{let A=await Qh().syncTo(y);A&&t(`${A} sketch${A>1?"es":""} kept in this browser went to the sketches folder`)}catch(A){console.warn("cadview sketch: browser sketches not moved yet",A)}}let ie=R().catch(y=>{Me("could not open the picture: "+y.message,!0),t?.("Sketch: "+y.message),console.error(y)});return{close:si,ready:ie,model:e.model,checkOnTop:fe,get state(){return{meta:r,n:o?.n,T:{...a},dirty:!!o?.dirty,strokes:o?.strokes.length??0,store:i?.kind}},toImg:(y,A)=>{let G=xe();return[(y-G.left-a.x)/a.s,(A-G.top-a.y)/a.s]},save:()=>o&&(o.dirty=!0,qe(o))}}var W0=[["Front",[0,-1,0],[1,0,0],[0,0,1]],["Back",[0,1,0],[-1,0,0],[0,0,1]],["Right",[1,0,0],[0,1,0],[0,0,1]],["Left",[-1,0,0],[0,-1,0],[0,0,1]],["Top",[0,0,1],[1,0,0],[0,1,0]],["Bottom",[0,0,-1],[1,0,0],[0,-1,0]]],X0=64,q0=260;function kf(n,e,{onHome:t}={}){let i=n.THREE,s=(M,O,D)=>{let N=document.createElement(M);return O&&(N.className=O),D&&(N.textContent=D),N},r=s("div","cv-cube"),o=s("div","cv-cube-stage"),a=[];r.setAttribute("role","group"),r.setAttribute("aria-label","View cube");for(let[M,O,D,N]of W0){let U=s("div","cv-cube-face");U.append(s("span","cv-cube-label",M));for(let E=0;E<3;E++)for(let _=0;_<3;_++){let F=[0,1,2].map(X=>O[X]+(_-1)*D[X]+(1-E)*N[X]),W=s("i","cv-cube-cell"+(_===1&&E===1?" mid":_!==1&&E!==1?" corner":" edge"));W.dataset.dir=F.join(","),W.dataset.tip=_===1&&E===1?`${M} view`:_!==1&&E!==1?"Look from this corner":"Look from between these two faces",U.append(W)}o.append(U),a.push({f:U,n:new i.Vector3(...O),u:new i.Vector3(...D),w:new i.Vector3(...N)})}let c=(M,O,D)=>{let N=s("button","cv-cube-btn "+M);return N.type="button",N.dataset.tip=O,N.setAttribute("aria-label",O.split(":")[0]),N.innerHTML=`<svg viewBox="0 0 16 16" aria-hidden="true">${D}</svg>`,N},h=c("home","Home: isometric, everything in view (Shift+7, F)",'<path d="M2.5 8 8 3l5.5 5M4.5 6.5V13h7V6.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>'),d=c("rl","Roll the view 90\xB0 to the left",'<path d="M12 5.5A5 5 0 1 0 13 10" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M12.6 2.2 12 5.6 8.7 5" fill="none" stroke="currentColor" stroke-width="1.5"/>'),u=c("rr","Roll the view 90\xB0 to the right",'<path d="M4 5.5A5 5 0 1 1 3 10" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M3.4 2.2 4 5.6 7.3 5" fill="none" stroke="currentColor" stroke-width="1.5"/>');r.append(o,h,d,u),e.append(r);let f=new i.Quaternion,m=new i.Vector3,l=M=>(m.copy(M).applyQuaternion(f),[m.x,-m.y,m.z]);function b(){f.copy(n.cam.q).invert();let M=X0/2;for(let{f:O,n:D,u:N,w:U}of a){let E=l(N),_=l(U).map(W=>-W),F=l(D);O.style.transform=`matrix3d(${E[0]},${E[1]},${E[2]},0,${_[0]},${_[1]},${_[2]},0,${F[0]},${F[1]},${F[2]},0,${F[0]*M},${F[1]*M},${F[2]*M},1)`,O.classList.toggle("back",F[2]<.02)}}let v=0;function p(M,O){let D=n.cam.q.clone(),N=n.cam.target.clone(),U=n.cam.dist;n.view(M);let E=n.cam.q.clone(),_=n.cam.target.clone(),F=n.cam.dist,W=performance.now(),X=++v;n.cam.q.copy(D),n.cam.target.copy(N),n.cam.dist=U,n.place(),function Z(te){if(X!==v)return;let q=Math.min(1,(te-W)/q0),ue=q<.5?2*q*q:1-(-2*q+2)**2/2;n.cam.q.slerpQuaternions(D,E,ue),n.cam.target.lerpVectors(N,_,ue),n.cam.dist=U+(F-U)*ue,n.place(),q<1?requestAnimationFrame(Z):O?.()}(W)}let S=null;r.addEventListener("pointerdown",M=>{M.target.closest(".cv-cube-btn")||(M.preventDefault(),M.stopPropagation(),r.setPointerCapture(M.pointerId),S={x:M.clientX,y:M.clientY,moved:0,cell:M.target.closest(".cv-cube-cell")})}),r.addEventListener("pointermove",M=>{if(!S)return;let O=M.clientX-S.x,D=M.clientY-S.y;S.x=M.clientX,S.y=M.clientY,S.moved+=Math.abs(O)+Math.abs(D),S.moved>3&&(v++,n.turn(-O*.012,-D*.012))});let I=()=>{S&&S.moved<=3&&S.cell&&p(S.cell.dataset.dir.split(",").map(Number)),S=null};return r.addEventListener("pointerup",I),r.addEventListener("pointercancel",()=>{S=null}),r.addEventListener("pointerover",M=>{let O=M.target.closest(".cv-cube-cell");if(r.querySelectorAll(".hot").forEach(D=>D.classList.remove("hot")),O)for(let D of r.querySelectorAll(`[data-dir="${O.dataset.dir}"]`))D.classList.add("hot")}),r.addEventListener("pointerleave",()=>r.querySelectorAll(".hot").forEach(M=>M.classList.remove("hot"))),h.onclick=()=>t?t():p([1,-1,1]),d.onclick=()=>{v++,n.roll(Math.PI/2)},u.onclick=()=>{v++,n.roll(-Math.PI/2)},n.on("frame",b),b(),{el:r,go:p,draw:b}}var io="cadview.views.",$0=/\b(cover|covers|shell|shells|skin|textile|fabric|sleeve|cloth|fairing|fairings)\b/i,Df=n=>(n.p.g||"")+"/"+(n.label||n.p.n);function Uf(n){let e="",t=[],i=()=>{try{let d=JSON.parse(localStorage.getItem(io+e)||"[]");return Array.isArray(d)?d.filter(u=>u&&u.n&&u.s):[]}catch{return[]}},s=()=>{try{return localStorage.setItem(io+e,JSON.stringify(t)),!0}catch{return!1}};function r(){let d=n.getState(),u=b=>b.map(v=>Df(n.items[v])),{hide:f,see:m,...l}=d;return{...l,hide:u(f),see:u(m)}}function o(d){let u=new Map(n.items.map(m=>[Df(m),m.k])),f=m=>(m||[]).map(l=>u.get(l)).filter(l=>l!==void 0);n.setState({...d,x:d.x||0,s:d.s||null,hide:f(d.hide),see:f(d.see)})}function a(){let d=[],u=n.items.filter(l=>$0.test((l.p.g||"").replace(/[_/]/g," ")+" "+l.p.n.replace(/_/g," "))),f={x:0,s:null,see:[],hide:[],pose:n.getState().pose},m=(l,b)=>()=>{n.setState({...f,...l}),n.view("iso"),b?.()};return u.length&&u.length<n.items.length&&d.push({n:"Covers off",go:m({hide:u.map(l=>l.k)})}),d.push({n:"Cut in half",go:m({},()=>{n.section({axis:"y"}),n.view("iso")})}),n.items.length>1&&d.push({n:"Pulled apart",go:m({},()=>{n.setExplode(.6),n.fit()})}),d}function c(d,u=132,f=88){let m=n.getState(),l=n.beforeCut;try{return d(),h(u,f,!0)}finally{n.setState(m),n.beforeCut=l,n.renderNow()}}function h(d=132,u=88,f=!1){n.renderNow();let m=n.canvas,l=document.createElement("canvas");l.width=d*2,l.height=u*2;let b=l.getContext("2d");b.fillStyle=getComputedStyle(n.host).backgroundColor,b.fillRect(0,0,l.width,l.height);let[v,p,S,I]=[0,0,m.width,m.height];if(f){let O=document.createElement("canvas"),D=O.width=160,N=O.height=Math.max(1,Math.round(160*m.height/m.width)),U=O.getContext("2d",{willReadFrequently:!0});U.drawImage(m,0,0,D,N);let E=U.getImageData(0,0,D,N).data,_=D,F=N,W=-1,X=-1;for(let Z=0;Z<N;Z++)for(let te=0;te<D;te++){let q=4*(Z*D+te);Math.abs(E[q]-E[0])+Math.abs(E[q+1]-E[1])+Math.abs(E[q+2]-E[2])+Math.abs(E[q+3]-E[3])>24&&(_=Math.min(_,te),W=Math.max(W,te),F=Math.min(F,Z),X=Math.max(X,Z))}if(W>=_){let Z=m.width/D;[v,p,S,I]=[(_-2)*Z,(F-2)*Z,(W-_+5)*Z,(X-F+5)*Z]}}let M=f?Math.min(l.width/S,l.height/I):Math.max(l.width/S,l.height/I);return b.imageSmoothingQuality="high",b.drawImage(m,v,p,S,I,(l.width-S*M)/2,(l.height-I*M)/2,S*M,I*M),l.toDataURL("image/jpeg",.8)}return{open(d,u){if(d!==e){try{let f=localStorage.getItem(io+u);f&&d!==u&&!localStorage.getItem(io+d)&&(localStorage.setItem(io+d,f),localStorage.removeItem(io+u))}catch{}e=d,t=i()}},get list(){return t},suggested:a,picture:c,apply:o,now:r,add(d){let u={n:d,s:r(),img:h(),at:Date.now()};return t.push(u),s()?u:(t.pop(),null)},nextName(){let d=t.length+1;for(;t.some(u=>u.n==="View "+d);)d++;return"View "+d},remove(d){let u=t.indexOf(d);return u<0?()=>{}:(t.splice(u,1),s(),()=>{t.splice(u,0,d),s()})}}}var Bs="cadview.notes.waiting",td="cadview.notes.seen",Y0="cadview.agent";var wr=(n,e)=>{try{return JSON.parse(localStorage.getItem(n))??e}catch{return e}},vl=(n,e)=>{try{return localStorage.setItem(n,JSON.stringify(e)),!0}catch{return!1}},Nf=(n,...e)=>n.append(...e.filter(t=>t||t===0));function Ff({v:n,view:e,el:t,btn:i,api:s,say:r,model:o,what:a,now:c,apply:h,onChange:d}){let u=s.replace(/\/$/,""),f=n.THREE,m=t("div",{class:"cv-notes"}),l=t("div",{class:"cv-notecard",hidden:!0,role:"dialog","aria-label":"Note"});e.append(m,l);let b=[],v=[],p=!1,S=!1,I=null,M=null,O=!1,D=0,N=null,U=!1;async function E(z,pe){let Le=await fetch(u+z,{cache:"no-store",targetAddressSpace:"loopback",signal:AbortSignal.timeout(pe&&z.endsWith("/send")?4e4:6e3),...pe?{method:"POST",body:JSON.stringify(pe),headers:{"Content-Type":"application/json"}}:{}}),we=await Le.json().catch(()=>({}));if(!Le.ok||we.ok===!1)throw new Error(we.error||`the sketches server answered ${Le.status}`);return we}let _=()=>wr(Bs,[]).filter(z=>z.model===o().title),F=z=>(z.p.g||"")+"/"+(z.label||z.p.n),W=z=>n.items.find(pe=>F(pe)===(z.group||"")+"/"+z.part),X=z=>{let pe=W(z);return pe&&z.at?new f.Vector3(...z.at).applyMatrix4(pe.holder.matrix):null},Z=z=>wr(td,{})[z.id]||0,te=z=>(z.replies||[]).filter(pe=>pe.by!=="owner").length,q=z=>z.id&&te(z)>Z(z),ue=z=>z.status!=="done"||q(z),j=()=>b.filter(z=>O||ue(z)||z===I);async function Ee(){let z=o().title,pe=++D;if(z)try{let Le=wr(Bs,[]);if(Le.length){await E("/api/notes?model="+encodeURIComponent(z));for(let w of Le)await E("/api/notes",w),vl(Bs,wr(Bs,[]).filter(H=>H.key!==w.key))}let we=await E("/api/notes?model="+encodeURIComponent(z));if(!Array.isArray(we))throw new Error("an older sketches server");if(v.length||(v=await E("/api/agents").catch(()=>[])),pe!==D)return;p=!0;let T=JSON.stringify(b);b=we,I?.id&&(I=b.find(w=>w.id===I.id)||null),JSON.stringify(b)!==T&&(De(),I&&!l.contains(document.activeElement)?ye():!I&&!M&&(l.hidden=!0))}catch{if(pe!==D)return;p=!1,b=_(),De()}}setInterval(()=>{!document.hidden&&!U&&n.model&&Ee()},15e3);let Ce=0;function De(){m.textContent="";for(let z of j())z._pin=t("button",{type:"button",class:"cv-notepin"+(z.status==="done"&&!q(z)?" done":"")+(q(z)?" fresh":"")+(z===I?" on":""),"aria-label":`Note ${z.k??""}: ${z.text.slice(0,60)}`,text:z.k??"\u2022",onclick:()=>re(z)}),m.append(z._pin);M&&(M._pin=t("i",{class:"cv-notepin on",text:"+"}),m.append(M._pin)),Ye(),N&&Ct(),d?.()}function Ye(){for(let z of[...j(),...M?[M]:[]]){let pe=z._pin&&X(z);if(!z._pin||(z._pin.hidden=!pe||!n.shown(W(z)),z._pin.hidden))continue;let[Le,we]=n.toScreen(pe);z._pin.style.transform=`translate(${Le}px, ${we}px) translate(-50%, -50%)`}fe(),clearTimeout(Ce),Ce=setTimeout(Qe,180)}function Qe(){let z=n.canvas.getBoundingClientRect(),pe=n.camera.position;for(let Le of j()){let we=Le._pin&&!Le._pin.hidden&&X(Le);if(!we)continue;let[T,w]=n.toScreen(we),H=n.hitAt(T+z.left,w+z.top);Le._pin.classList.toggle("back",!!H&&H.h.point.distanceTo(pe)<we.distanceTo(pe)-.02*n.cam.R)}}function fe(){let z=M||I;if(l.hidden||!z)return;let pe=e.clientWidth,Le=e.clientHeight,we=l.offsetWidth,T=l.offsetHeight,w=X(z),[H,le]=w?n.toScreen(w):[pe-we-40,140],ee=H+22+we<pe-8?H+22:H-22-we;l.style.left=Math.max(8,Math.min(pe-we-8,ee))+"px",l.style.top=Math.max(8,Math.min(Le-T-8,le-24))+"px"}function xe(z=!0){S=z,e.classList.toggle("cv-noting",z),z&&r("Click the spot the note is about (Esc to stop)")}function Ie(z,pe){let Le=n.pointAt(z,pe,!0),we=n.hitAt(z,pe);if(!Le||!we)return r("Click on a part: a note needs a spot (Esc to stop)");xe(!1);let T=we.it,w=T.holder.matrix.clone().invert(),H=Le.onCut?null:we.h.face.normal.clone().transformDirection(T.mesh.matrixWorld).transformDirection(w),le=o(),ee=oe=>oe.toArray().map(Ze=>+Ze.toFixed(4));I=null,M={part:T.label||T.p.n,group:T.p.g||"",at:ee(Le.p.clone().applyMatrix4(w)),normal:H&&ee(H),face:Le.onCut?"on the cut face":a(z,pe),units:n.model.units,model:le.title,version:le.version,version_name:le.name,result:n.model.results?.[n.state.result]?.n,view:c()},De(),ye(),l.querySelector("textarea").focus()}function Ue(z){n.renderNow();let pe=n.canvas,Le=Math.min(1,1400/pe.width),we=document.createElement("canvas");we.width=pe.width*Le,we.height=pe.height*Le;let T=we.getContext("2d");T.fillStyle=getComputedStyle(e).backgroundColor,T.fillRect(0,0,we.width,we.height),T.drawImage(pe,0,0,we.width,we.height);let w=X(z),H=w&&n.toScreen(w),le=we.width/pe.clientWidth;if(H)for(let[ee,oe]of[["#ffffff",7],["#e5484d",3.5]])T.strokeStyle=ee,T.lineWidth=oe*le,T.beginPath(),T.arc(H[0]*le,H[1]*le,15*le,0,7),T.stroke();return we.toDataURL("image/jpeg",.85).split(",")[1]}let ct=()=>{let z=localStorage.getItem(Y0);return v.find(pe=>pe.id===z)||v[0]};async function et(z,pe){let{_pin:Le,...we}=M,T={...we,text:z,key:Date.now().toString(36)+Math.random().toString(36).slice(2,6),picture:Ue(M)};try{if(!p)throw new Error("offline");let w=await E("/api/notes",T);M=null,l.hidden=!0,await Ee(),pe?await st([w.id]):r(`Note ${w.k} kept. Send it from the Notes menu`)}catch(w){if(p&&w.message!=="offline"&&!/fetch|timed? ?out|abort/i.test(w.message))return r("Not kept: "+w.message);let H={...T,time:new Date().toLocaleString()};if(!vl(Bs,[...wr(Bs,[]),H])&&(delete H.picture,!vl(Bs,[...wr(Bs,[]),H])))return r("Not kept: this browser has no room");M=null,l.hidden=!0,p=!1,b=_(),De(),r("The sketches server on your Mac cannot be reached. The note waits in this browser; send it once the server is back")}}async function st(z){let pe=ct();if(!pe)return r("Kept, not sent: no agent takes notes yet");U=!0,r(`Sending to ${pe.name}\u2026`);try{let Le=await E("/api/notes/send",{ids:z,agent:pe.id});r(Le.told===!1?`In ${pe.name}'s mailbox, but its chat could not be told: ${Le.why||"no reason given"}`:`Sent to ${Le.to}`)}catch(Le){r("Kept, not sent: "+Le.message)}U=!1,await Ee()}function re(z,pe){if(M=null,I===z&&!pe)return I=null,l.hidden=!0,De();I=z,pe&&z.view&&h(z.view),z.id&&vl(td,{...wr(td,{}),[z.id]:te(z)}),De(),ye()}function ye(){let z=M||I;if(l.hidden=!z,!z)return;l.textContent="";let pe=i("\u2715","Close",{label:"Close",class:"cv-x",onclick:V}),Le=ct(),we=`${z.part}${z.face?", "+z.face:""}`;if(M){let T=t("textarea",{rows:"3","aria-label":"Note",placeholder:"What should change here?"}),w=H=>{let le=T.value.trim();if(!le)return T.focus();for(let ee of l.querySelectorAll("button"))ee.disabled=!0;et(le,H).finally(()=>{for(let ee of l.querySelectorAll("button"))ee.disabled=!1})};T.onkeydown=H=>{H.stopPropagation(),H.key==="Escape"?V():H.key==="Enter"&&(H.metaKey||H.ctrlKey)&&w(!0)},Nf(l,t("div",{class:"cv-khead"},t("b",{text:"New note"}),pe),t("small",{text:we}),T,t("div",{class:"cv-row"},i(p&&Le?`Send to ${Le.name}`:"Keep",p&&Le?"Keep it and send it now":"Keep it in this browser until the sketches server can be reached",{class:"cv-primary","data-key":"Ctrl+Enter",onclick:()=>w(!0)}),p&&Le&&i("Send later","Keep it; the Notes menu sends several together",{onclick:()=>w(!1)})))}else{let T=(H,le)=>E("/api/notes/change",{id:z.id,do:H,text:le}).then(Ee).then(()=>{ye()}).catch(ee=>r("Not changed: "+ee.message)),w=t("input",{type:"text",class:"cv-find","aria-label":"Answer",placeholder:"Answer\u2026"});w.onkeydown=H=>{if(H.stopPropagation(),H.key==="Escape")V();else if(H.key==="Enter"&&w.value.trim()){let le=w.value;w.value="",T("reply",le).then(()=>st([z.id]))}},Nf(l,t("div",{class:"cv-khead"},t("b",{text:z.k?`Note ${z.k}`:"Note, waiting in this browser"}),pe),t("small",{text:`${we} \xB7 ${z.version!=null?"v"+z.version+" \xB7 ":""}${z.time||""}`}),t("p",{text:z.text}),...(z.replies||[]).map(H=>t("div",{class:"cv-reply"+(H.by==="owner"?" mine":"")},t("small",{text:`${H.by==="owner"?"You":H.by} \xB7 ${H.time}`}),t("p",{text:H.text}))),!W(z)&&t("small",{text:"This version has no such part."}),z.id&&t("small",{class:"cv-sent",text:mt(z)}),z.id&&z.sent&&z.status!=="done"&&w,z.id&&t("div",{class:"cv-row"},!z.sent&&Le&&i(`Send to ${Le.name}`,"Send it now",{class:"cv-primary",onclick:()=>st([z.id]).then(ye)}),z.view&&i("Go to view","The view it was written in",{onclick:()=>{h(z.view),ye()}}),i(z.status==="done"?"Reopen":"Done",z.status==="done"?"Open it again":"Dealt with: the pin goes away",{onclick:()=>T(z.status==="done"?"reopen":"done").then(()=>{I?.status==="done"&&(I=null,l.hidden=!0,De())})}),i("Delete","Take it off the model",{onclick:()=>{let H=z.id;I=null,l.hidden=!0,T("delete").then(()=>r("Note deleted",["Undo",()=>E("/api/notes/change",{id:H,do:"restore"}).then(Ee)]))}})))}fe()}let mt=z=>z.status==="done"?q(z)?"Done, with an answer":"Done":z.id?te(z)?`${te(z)} answer${te(z)>1?"s":""}`:z.sent?z.sent.told===!1?`In ${z.sent.to}'s mailbox`:`Sent to ${z.sent.to}, ${z.sent.time.slice(5)}`:"Not sent":"Waits in this browser";function V(){let z=S||M||I;return S&&xe(!1),M=I=null,l.hidden=!0,De(),!!z}function Ct(){N.textContent="";let z=b.filter(ue),pe=O?b:z,Le=z.filter(T=>T.id&&!T.sent),we=ct();N.append(i("+ Write a note","Then click the spot it is about. Or right-click a part",{class:"cv-primary cv-noteadd",onclick:()=>{nt?.(),xe(!0)}})),pe.length||N.append(t("p",{class:"cv-none1",text:"No notes on this model yet. Click a spot, say what should change, and the agent gets it with a picture."})),N.append(t("div",{class:"cv-noterows"},...[...pe].reverse().map(T=>t("button",{type:"button",class:"cv-noterow"+(q(T)?" fresh":""),onclick:()=>{nt?.(),re(T,!0)}},t("i",{text:T.k??"\u2022",class:T.status==="done"?"done":""}),t("span",{},t("b",{text:T.text}),t("small",{text:`${T.part}${T.version!=null?" \xB7 v"+T.version:""} \xB7 ${mt(T)}${W(T)?"":" \xB7 not in this version"}`})))))),Le.length&&we&&N.append(i(`Send ${Le.length} to ${we.name}`,"Every note not sent yet, together",{onclick:()=>st(Le.map(T=>T.id))})),b.some(T=>T.status==="done")&&N.append(t("label",{class:"cv-bend"},t("input",{type:"checkbox",checked:O,onchange:T=>{O=T.target.checked,De()}}),"Show the ones that are done")),p||N.append(t("small",{class:"cv-off",text:"The sketches server on your Mac cannot be reached from here: new notes wait in this browser."}))}let nt=null;return{arm:xe,at:Ie,load:Ee,cancel:V,place:Ye,get arming(){return S},get busy(){return!!(M||I||S)},get list(){return b},get online(){return p},get count(){return b.filter(ue).length},get fresh(){return b.some(q)},menu(z,pe){N=z,nt=pe,Ct()},forget(){D++,b=[],I=M=null,S=!1,l.hidden=!0,De(),Ee()}}}var Z0=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Q=(n,e={},...t)=>{let i=document.createElement(n);for(let[s,r]of Object.entries(e))r!=null&&r!==!1&&(s==="text"?i.textContent=r:s.startsWith("on")?i[s]=r:i.setAttribute(s,r===!0?"":r));return i.append(...t.filter(s=>s!=null&&s!==!1)),i},kt=(n,e,t={})=>Q("button",{type:"button","data-tip":e||null,"aria-label":t.label||(n&&n.trim()?null:e?e.split(":")[0]:null),text:n,...t}),vn=(n,e)=>n&&n.setAttribute("aria-pressed",e?"true":"false"),Vn={eye:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 8s2.6-4.5 7-4.5S15 8 15 8s-2.6 4.5-7 4.5S1 8 1 8z" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="8" cy="8" r="2" fill="currentColor"/></svg>',shut:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 8s2.6-4.5 7-4.5S15 8 15 8s-2.6 4.5-7 4.5S1 8 1 8z" fill="none" stroke="currentColor" stroke-width="1.4" opacity=".45"/><path d="M2.5 13.5l11-11" stroke="currentColor" stroke-width="1.4"/></svg>',full:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M9.5 2H14v4.5M14 2L9.5 6.5M6.5 14H2V9.5M2 14l4.5-4.5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',fit:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',cut:'<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2.5" y="2.5" width="11" height="11" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M2.5 13.5L13.5 2.5V13.5Z" fill="currentColor" opacity=".55"/></svg>',shot:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 5h3l1.2-2h3.6L11 5h3v8H2z" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="8" cy="9" r="2.3" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',help:'<svg viewBox="0 0 16 16" aria-hidden="true"><text x="8" y="12.2" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor" font-family="system-ui">?</text></svg>',tip:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 3h12v7H7l-3 3v-3H2z" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>'};Vn.sun='<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="3" fill="currentColor"/><path d="M8 1v2M8 13v2M1 8h2M13 8h2M3 3l1.4 1.4M11.6 11.6L13 13M3 13l1.4-1.4M11.6 4.4L13 3" stroke="currentColor" stroke-width="1.4"/></svg>';Vn.flip='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2.5v11M5 5.5 8 2.5l3 3M5 10.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';Vn.undo='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 4 2.5 7.5 6 11M2.5 7.5h7a4 4 0 0 1 0 8H8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';Vn.redo='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 4l3.5 3.5L10 11M13.5 7.5h-7a4 4 0 0 0 0 8H8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';Vn.moon='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13.5 10.2A6 6 0 0 1 5.8 2.5a6 6 0 1 0 7.7 7.7z" fill="currentColor"/></svg>';Vn.cube='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.8 13.5 5v6L8 14.2 2.5 11V5zM2.5 5 8 8.1 13.5 5M8 8.1v6.1" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>';Vn.look='<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="5.6" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M8 2.4a5.6 5.6 0 0 1 0 11.2z" fill="currentColor" opacity=".55"/></svg>';Vn.joint='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12.5 7 6.2M8.8 5.6l4 3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="7.6" cy="4.4" r="1.9" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="13" cy="9.4" r="1.2" fill="currentColor"/><path d="M1.8 13.6h5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';Vn.rule='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1.8 11 11 1.8 14.2 5 5 14.2zM4.4 8.4l1.5 1.5M6.6 6.2l2 2M8.8 4l1.5 1.5" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>';Vn.pen='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 13.5l.8-3.2L11 2.6l2.4 2.4-7.7 7.7zM9.5 4.1l2.4 2.4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>';Vn.more='<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="3.2" cy="8" r="1.4" fill="currentColor"/><circle cx="8" cy="8" r="1.4" fill="currentColor"/><circle cx="12.8" cy="8" r="1.4" fill="currentColor"/></svg>';Vn.list='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 3.5h2M6 3.5h8M4 8h2M8 8h6M4 12.5h2M8 12.5h6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';Vn.note='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 14.4S3.2 9.9 3.2 6.3a4.8 4.8 0 0 1 9.6 0C12.8 9.9 8 14.4 8 14.4z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M6 5.3h4M6 7.4h2.6" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>';var Yn=(n,e,t={})=>{let i=kt("",e,{class:"cv-ib",...t});return i.innerHTML=Vn[n],i},J0=[["View",[["Shift+1 \u2026 6","front, back, left, right, top, bottom",1],["Shift+7","isometric",1],["F","zoom to fit",1],["N","normal to the selected face; again to look from the other side",1],["Shift+Z / Z","zoom in / out",1],["W","zoom to a box you drag",1],["\u2190 \u2192 \u2191 \u2193","turn 15\xB0",1],["Shift + arrows","turn 90\xB0",1],["Ctrl + arrows","turn 5\xB0",1],["Ctrl+Shift + arrows","pan",1],["Shift+V","views menu",1],["Shift+N","square up to the nearest straight-on view"],["O","parallel / perspective"],[", .","spin about the page axis"],["+ \u2212","zoom in / out"],["view cube","click a face, edge or corner to look from it; drag it to turn; the house goes home"],["double middle-click","zoom to fit"]]],["Select and measure",[["click","select a face, edge or corner; click again to take it out",1],["Space","deselect everything",1],["[","measure (point to point, snapped to corners and the section outline)",1],["S","the menu at the pointer (Onshape: shortcut toolbar)",1],["right-click","hide, isolate, section here, look at",1],["Esc","leave what you are doing",1]]],["Parts",[["Y","hide the selected parts; upside down, show them again",1],["\u21C5 (bottom right)","upside down: see the hidden parts instead"],["Alt + wheel up","ghost the part under the pointer, then the one behind it; wheel down brings them back; let go of Alt or point at empty space to end"],["Alt+G","one ghosting step"],["Shift+Y","show hidden parts",1],["Ctrl+Z / Ctrl+Y","undo / redo showing, hiding and see-through",1],["Shift+I","isolate: the rest goes see-through; again or Esc to leave",1],["Shift+T","see-through on / off for the selected parts",1]]],["Section",[["Shift+X","section menu",1],["Alt+X Y Z","section across X, Y or Z; again flips it"],["Alt+0","no section"],["1 \u2026 9","the file's section presets"]]],["Display",[["E","edges"],["G","photo rendering"],["C","colour what changed since the version before"],["PageUp / PageDown","older / newer version"],["Shift+Space","play or pause the motion (models that have one)"]]],["Other",[["Shift+S","sketch over this view (the sketchpad, kept with the model)",1],["R","snapshot to download or copy"],["Enter","sketch on the snapshot (Onshape: commit)",1],["?","this list",1]]]],K0=[["right-drag","turn",1],["middle-drag","pan",1],["wheel","zoom",1],["Shift+1 \u2026 7","front \u2026 bottom, isometric",1],["F","zoom to fit (or double middle-click)",1],["Alt + wheel","ghost what is under the pointer"],["N","normal to the selected face",1],["click / Space","select / deselect",1],["[","measure",1],["Y / Shift+Y","hide / show hidden",1],["Ctrl+Z","bring back what you hid",1],["Shift+I","isolate",1],["Shift+X","section",1],["Shift+S","sketch over the view",1],["?","this list",1]],j0="As in Onshape: right-drag turns about the point under the pointer, middle-drag or Ctrl + right-drag pans, the wheel zooms toward the point under the pointer, and a double middle-click zooms to fit. Left-drag also turns (trackpads, touch) and Shift-drag pans. Drag in the band at the edge of the view, or Alt-drag, to spin about the page axis. Two fingers pinch, pan and twist. Drop a .cvz or .stl file on the view to open it.",Q0=[["Isometric","iso","Shift+7"],["Front","front","Shift+1"],["Back","back","Shift+2"],["Left","left","Shift+3"],["Right","right","Shift+4"],["Top","top","Shift+5"],["Bottom","bottom","Shift+6"]],Of={Digit1:"front",Digit2:"back",Digit3:"left",Digit4:"right",Digit5:"top",Digit6:"bottom",Digit7:"iso"},ey=15e5;function Bf(n,e={}){let t=e.ui||"full",i=t!=="none";n.classList.add("cv","cv-"+t,"cv-"+(e.mode==="internal"?"internal":"public"));let s=Q("div",{class:"cv-view"}),r=Q("div",{class:"cv-msg hb-loading",role:"status"},Q("span",{class:"cv-spin","aria-hidden":"true"}),Q("span",{text:"Loading\u2026"})),o=Q("div",{class:"cv-rimband","aria-hidden":"true"}),a=g=>{let C=document.createElementNS("http://www.w3.org/2000/svg","svg");return C.setAttribute("class",g),C.setAttribute("aria-hidden","true"),C},c=a("cv-triad");c.setAttribute("viewBox","-42 -42 84 84");let h=a("cv-mline"),d=Q("div",{class:"cv-mlabel",hidden:!0}),u=Q("div",{class:"cv-measure",hidden:!0,"aria-live":"polite"}),f=Q("pre",{class:"cv-err",hidden:!0,"data-tip":"Click to close",onclick:()=>{f.hidden=!0}}),m=Q("div",{class:"cv-banner",hidden:!0,role:"status"});s.append(r,o,c,h,d,u,m,f);let l=dl(s,{wheel:e.wheel,edges:e.edges,tangent:e.tangent,rim:t==="full",hover:i&&e.hover!==!1}),b=null,v="",p=null,S=null,I=null,M=!1,O=!1,D=0,N=e.title||"",U=[],E=new Map,_={},F,W,X,Z,te,q,ue,j,Ee,Ce,De,Ye,Qe=null,fe=null,xe=null,Ie=Q("div",{class:"cv-tools",role:"toolbar","aria-label":"View tools"}),Ue=Q("div",{class:"cv-corner"});if(t==="full"){F=Q("h1",{text:N||" "}),W=Q("div",{class:"cv-tabs",role:"group","aria-label":"Model",hidden:!0}),Z=kt("v1 \u25BE","Versions: pick one to load it; the view, the section and the hidden parts stay",{class:"cv-verbtn","data-key":"PageUp / PageDown","aria-expanded":"false",onclick:()=>pn()}),X=Q("div",{class:"cv-ver",role:"group","aria-label":"Versions",hidden:!0},Z),ue=kt("Changes","Colour what changed since the version before: new or altered parts green, what they replaced red",{"data-key":"C","aria-pressed":"false",hidden:!0}),_.parts=Yn("list","Parts: show, hide and find them",{class:"cv-ib cv-partsbtn",label:"Parts","aria-pressed":"false","aria-expanded":"false"}),_.parts.append(Q("span",{text:"Parts"})),j=Q("div",{class:"cv-stamp",role:"status",hidden:!0}),Qe=Q("div",{class:"cv-res",hidden:!0});let g=Q("div",{class:"cv-head",role:"banner"},xe=Q("div",{class:"cv-chip"},_.parts,F,W,X,ue),j,Qe);s.append(g),fe=g,Ce=Q("div",{class:"cv-tree",role:"tree","aria-label":"Parts"}),De=Q("input",{type:"search",placeholder:"Find a part","aria-label":"Find a part",class:"cv-find",hidden:!0}),Ye=Q("div",{class:"cv-nohit",hidden:!0,role:"status"}),_.showAll=kt("Show all","Show every part",{"data-key":"Shift+Y"}),_.expand=kt("Expand","Open every level of the tree (click again to close them)"),_.treeType=kt("Type","Group the parts by type: actuators, tubes, structure, fasteners",{"aria-pressed":"true",onclick:()=>gs("type")}),_.treeKin=kt("Kinematics","Group the parts by the rigid body they move with: base, upper shoulder, lower shoulder\u2026, one group each",{"aria-pressed":"false",onclick:()=>gs("kin")});let C=Q("div",{class:"cv-seg cv-treemode",role:"group","aria-label":"Group parts by",hidden:!0},_.treeType,_.treeKin);_.treeTitle=Q("b",{text:"Parts"}),_.undoVis=Yn("undo","Undo the last show, hide or see-through",{"data-key":"Ctrl+Z",onclick:()=>xi(!1)}),_.redoVis=Yn("redo","Redo it",{"data-key":"Ctrl+Y",onclick:()=>xi(!0)}),Ee=Q("aside",{class:"cv-side","aria-label":"Parts"},Q("div",{class:"cv-sidehead"},_.treeTitle,C,_.undoVis,_.redoVis,_.expand,_.showAll),De,Ye,Ce),_.modeBox=C,n.append(Q("main",{class:"cv-main"},Ee,s))}else n.append(s);if(i){s.append(Ie,Ue);let g=()=>{if(s.classList.toggle("cv-tight",s.clientWidth<860),s.style.setProperty("--cv-corner",Ue.offsetWidth+"px"),t==="full"){if(s.classList.toggle("cv-stack",s.clientWidth<Ie.offsetWidth+380),s.style.setProperty("--cv-strip",Ie.offsetWidth+"px"),xe){xe.classList.remove("cv-rows"),xe.classList.add("cv-natural");let k=ne=>ne?.offsetWidth?ne.offsetWidth+6:0,$=b?6+k(_.parts)+k(F)+k(W)+(b.models.some(ne=>ne.versions?.length>1)?370:0):0;xe.classList.remove("cv-natural"),xe.classList.toggle("cv-rows",!W.hidden&&$>s.clientWidth-(s.classList.contains("cv-stack")?20:Ie.offsetWidth+32)),n.style.setProperty("--cv-under",xe.offsetHeight+18+"px")}n.style.setProperty("--cv-top",Ie.offsetTop+Ie.offsetHeight+8+"px"),fe&&n.style.setProperty("--cv-head",fe.offsetTop+fe.offsetHeight+8+"px")}w()},C=new ResizeObserver(g);C.observe(s),C.observe(Ue),C.observe(Ie),xe&&C.observe(xe),fe&&C.observe(fe)}let ct=null;t==="full"&&(ct=kf(l,s),_.flip=Yn("flip","Upside down: see the hidden parts instead. Select one and press Y to show it again.",{class:"cv-ib cv-flip","aria-pressed":"false",onclick:()=>Mr()}),_.under=Q("div",{class:"cv-underbar",role:"status",hidden:!0}),s.append(_.flip,_.under));let et=(()=>{try{return localStorage.getItem("cadview.tips")!=="0"}catch{return!0}})(),st=0,re=null,ye=null;function mt(g,C,k,$,ne=n){if(!g)return;ye=ne._tip,ye.textContent="",ye.append(Q("span",{text:g})),C&&ye.append(Q("kbd",{text:C})),ye.hidden=!1;let ae=ne.getBoundingClientRect(),Ae=ye.offsetWidth,be=ye.offsetHeight;ye.style.left=Math.max(4,Math.min(k-ae.left+12,ae.width-Ae-4))+"px",ye.style.top=($-ae.top+20+be>ae.height?$-ae.top-be-10:$-ae.top+20)+"px"}let V=()=>{clearTimeout(st),ye&&(ye.hidden=!0),re=null};function Ct(g){g._tip=Q("div",{class:"cv-tip",role:"tooltip",hidden:!0}),g.append(g._tip),g.addEventListener("pointerover",C=>{let k=C.target.closest?.("[data-tip]");!k||k===re||!g.contains(k)||(V(),et&&(re=k,st=setTimeout(()=>{re===k&&mt(k.dataset.tip,k.dataset.key,C.clientX,C.clientY,g)},450)))}),g.addEventListener("pointerout",C=>{re&&!re.contains(C.relatedTarget)&&V()}),g.addEventListener("pointerdown",V,!0)}Ct(n),ye=n._tip;let nt=null;l.canvas.addEventListener("pointermove",g=>{g.buttons||!et||!i||g.pointerType!=="mouse"||(nt=[g.clientX,g.clientY],clearTimeout(st),re||(ye.hidden=!0),st=setTimeout(()=>{let C=l.pickAt(...nt);C&&!re&&mt(z(C),"",...nt)},650))}),l.canvas.addEventListener("pointerleave",()=>{re||V()});function z(g){let C=l.entity(g);if(!C)return"";let k=l.items[g.k],ne=C.kind==="face"&&(C.type==="c"||C.type==="s")||C.kind==="edge"&&C.type==="c"?` \u2300${Gt(2*C.r)}`:C.kind==="edge"?` ${Gt(C.length)} ${An()}`:"",ae=l.selection.some(He=>He.k===g.k&&He.kind===g.kind&&He.i===g.i),Ae=nt&&l.valueAt(...nt),be=l.model.results?.[l.state.result];return Ae!=null&&be?`${cn(Ae)} ${be.u} ${be.q}${be.limit!==void 0?`, ${Math.round(100*Ae/l.limitOf(k))} % of ${be.limits?"its limit":be.limitName||"the limit"}`:""} \xB7 ${k.label||k.p.n}`:`${k.label||k.p.n} \xB7 ${g.cut?"cut face":Jo(C)}${ne} \xB7 ${ae?"click to deselect":"click to select"}`}let pe=null,Le=null,we=!1,T=()=>{pe&&(pe.pop.hidden=!0,vn(pe.b,!1),pe=null,Ie.classList.remove("cv-open")),we=!1};function w(){if(!pe)return;let{pop:g,b:C}=pe,k=g.style,$=8;Ie.classList.add("cv-open"),k.left=k.top=k.maxHeight="",k.maxWidth=s.clientWidth-2*$+"px";let ne=s.getBoundingClientRect(),ae=g.parentNode.getBoundingClientRect(),Ae=g.offsetHeight,be=ne.bottom-$-(C.getBoundingClientRect().bottom+5),He=Math.min(Ae,Math.max(be,Math.min(220,ne.height-2*$)));k.maxHeight=He+"px",k.left=Math.max(ne.left+$,Math.min(ae.left,ne.right-$-g.offsetWidth))-ae.left+"px",k.top=Math.min(C.getBoundingClientRect().bottom+5,ne.bottom-$-He)-ae.top+"px",H(g)}let H=g=>g.classList.toggle("cv-below",g.scrollHeight-g.clientHeight-g.scrollTop>6),le=()=>{Le?.remove(),Le=null};function ee(g,C,k,$,ne="",ae=null){let Ae=Yn(C,null,{class:"cv-ib cv-mb",label:g,"aria-haspopup":"true","aria-pressed":"false"}),be=Q("div",{class:"cv-pop "+ne,hidden:!0,role:ne?"dialog":"menu","aria-label":g}),He=Q("div",{class:"cv-menu"},Ae,be),Ot=()=>Q("div",{class:"cv-poph"},Q("b",{text:g}),k?Q("kbd",{text:k}):null);be.append(Ot()),$(be,Ot),be.append(Q("div",{class:"cv-foot","aria-hidden":"true",text:"Scroll for more \u2193"})),be.addEventListener("scroll",()=>H(be));let Wt=0,ys=is=>{pe?.pop!==be&&(T(),V(),ae?.(),be.hidden=!1,vn(Ae,!0),pe={pop:be,b:Ae},jn(),w()),we=we||is};return Ae.onclick=()=>{clearTimeout(Wt),pe?.pop===be&&we?T():ys(!0)},be.addEventListener("pointerdown",()=>{pe?.pop===be&&(we=!0)}),He.addEventListener("pointerenter",is=>{clearTimeout(Wt),is.pointerType==="mouse"&&!is.buttons&&!we&&(Wt=setTimeout(()=>{we||ys(!1)},pe?60:140))}),He.addEventListener("pointerleave",()=>{clearTimeout(Wt),Wt=setTimeout(()=>{pe?.pop===be&&!we&&T()},280)}),He}let oe=(g,C,k,$={})=>Q("button",{type:"button",role:"menuitem",class:"cv-mi",onclick:k,...$},Q("span",{text:g}),C?Q("kbd",{text:C}):null),Ze=(g,C,k)=>{let $=oe(g,C,k,{role:"menuitemcheckbox","aria-checked":"false"});return $.prepend(Q("i",{class:"ck","aria-hidden":"true"})),$},Ne=null,Oe="type",gt,Re,Je,ce,Se,de,qe,Me,lt,B,_e,se,ge,Be,Ge,ft,Ft,Yt,_t,zt=Uf(l),Tn=zt.apply;zt.apply=g=>{an?.stop(),Tn(g)};let Hn=null,mi=null,Zt=t==="full"&&e.sketchpad?Ff({v:l,view:s,el:Q,btn:kt,api:e.sketchpad===!0?"":e.sketchpad,say:(...g)=>hn(...g),now:()=>zt.now(),apply:g=>{l.under&&l.setUnder(!1),zt.apply(g),kn(),gi()},model:()=>({title:ie(),version:S?.v??null,name:(p?.versions||[]).find(g=>g.v===S?.v)?.name||""}),what:(g,C)=>{let k=l.pickAt(g,C),$=k&&l.entity(k);return $?Jo($).toLowerCase()+($.kind==="face"&&($.type==="c"||$.type==="s")||$.kind==="edge"&&$.type==="c"?` \u2300${Gt(2*$.r)}`:""):""},onChange:()=>{if(!Hn)return;let g=Hn.firstChild,C=g.querySelector("sup");C||g.append(C=Q("sup")),C.textContent=Zt.count||"",C.hidden=!Zt.count,C.classList.toggle("fresh",Zt.fresh)}}):null;t==="full"?(Ie.append(Ge=ee("View","cube","Shift+V",g=>{_t=Q("div",{class:"cv-saved"}),g.append(_t,Q("i",{text:"Look from"}),Q("div",{class:"cv-from"},...Q0.map(([C,k,$])=>kt(C,null,{"data-tip":C+" view","data-key":$,onclick:()=>{T(),l.section(null),l.view(k)}})))),g.append(Q("hr"),oe("Fit everything","F",()=>{T(),l.fit()}),oe("Look at the selected face","N",()=>{T(),na()}),oe("Zoom to a box","W",()=>{T(),l.zoomBox(!0)}),oe("Square up","Shift+N",()=>{T(),l.snap()}),Q("hr"),B=Ze("Parallel projection","O",()=>l.setOrtho(!l.state.ortho)))},"",()=>A())),Ie.append(ge=ee("Section","cut","Shift+X",g=>{gt=Q("div",{class:"cv-seg",role:"group","aria-label":"Section plane"});for(let C of["off","x","y","z"])gt.append(kt(C==="off"?"Off":C.toUpperCase(),C==="off"?"No section":`Section across ${C.toUpperCase()}; press again to flip which side stays`,{"data-key":C==="off"?"Alt+0":"Alt+"+C.toUpperCase(),"data-ax":C,"aria-pressed":"false",onclick:()=>Kt(C)}));Re=Q("input",{type:"range",min:0,max:1,step:.001,value:.5,"aria-label":"Section position","data-tip":"Move the plane. Double-click: back to 0",oninput:()=>{let[C,k]=l.cutRange;l.setCut(C+(k-C)*+Re.value)},ondblclick:()=>l.setCut(0)}),Je=Q("input",{type:"number",step:"any",class:"cv-num","aria-label":"Section position","data-tip":"Where the plane is along its normal, in the model's units",onchange:()=>l.setCut(+Je.value||0)}),se=oe("Through the selected face","",()=>{T(),ia()}),ce=Q("div",{class:"cv-presets"}),g.append(gt,Q("label",{class:"cv-sl"},Re,Je),Q("div",{class:"cv-row"},kt("Flip","Keep the other side",{onclick:()=>{l.flipCut(),l.faceCut()}}),kt("Look at the cut","Square on to the cut face, in parallel projection",{onclick:()=>l.faceCut()})),se,ce)})),Ie.append(Be=ee("Display","look","",g=>{qe=Ze("Edges","E",()=>l.setEdges(!l.state.edges)),Me=Ze("Tangent edges","",()=>l.setTangent(!l.state.tangent)),Me.dataset.tip="Where faces meet smoothly, such as the ends of a fillet. Off by default, as in Onshape",lt=Ze("Photo rendering","G",()=>l.setPhoto(!l.state.photo)),Se=Q("input",{type:"range",min:0,max:1,step:.01,value:0,"aria-label":"Explode",oninput:()=>l.setExplode(+Se.value)}),de=Q("output",{text:"0%"}),_e=Ze("Show changes","C",()=>oi()),_e.hidden=!0,g.append(qe,Me,lt,_e,Q("label",{class:"cv-sl","data-tip":"Move the parts apart"},"Explode ",Se,de))})),_.measure=Yn("rule","Measure between two points, snapped to corners and to the section outline. Selecting faces and edges measures them too.",{label:"Measure","data-key":"[","aria-pressed":"false",onclick:()=>Vs()}),_.shot=Yn("shot","Snapshot: a picture of this view to download or copy, light shading, inked outlines, to scale in parallel views",{label:"Snapshot","data-key":"R","aria-pressed":"false",onclick:()=>on()}),_.pose=ee("Pose","joint","",g=>{Ne=g},"cv-posepop",()=>es()),_.pose.hidden=!0,_.pose.firstChild.classList.add("cv-named"),_.pose.firstChild.append(Q("span",{text:"Pose"})),_.sketch=Yn("pen","Sketch over this view with a pen: lasso, sheets, kept for good with this model and version",{label:"Sketch","data-key":"Shift+S",hidden:!e.sketchpad,onclick:()=>Ut()}),Ie.append(...[_.pose,Q("span",{class:"cv-sep"}),_.measure,_.sketch,Zt?Hn=ee("Notes","note","",g=>{g.append(mi=Q("div",{class:"cv-notelist"}))},"cv-notespop",()=>{Zt.menu(mi,T),Zt.load()}):null,_.shot].filter(Boolean))):t==="min"&&(_.fit=Yn("fit","Back to the starting view",{onclick:()=>{l.section(null),it(e.view||"iso")}}),_.sec=Yn("cut","Section on / off",{"aria-pressed":"false",onclick:()=>l.state.axis==="off"?l.model?.views?.length?l.preset(0):l.section({axis:"x"}):(l.section(null),it(e.view||"iso"))}),_.shot=Yn("shot","Snapshot to download",{"aria-pressed":"false",onclick:()=>on()}),Ie.append(_.fit,_.sec,_.shot));let an=i?_f({v:l,view:s,host:n,el:Q,btn:kt,ibtn:Yn,press:vn,compact:t==="min"}):null,Ai=()=>getComputedStyle(n).colorScheme==="dark";if(i){let g=()=>{et=!et,vn(_.tips,et),jn();try{localStorage.setItem("cadview.tips",et?"1":"0")}catch{}V()},C=$=>{n.classList.toggle("cv-dark",$==="dark"),n.classList.toggle("cv-light",$==="light"),_.theme&&(_.theme.innerHTML=Vn[Ai()?"sun":"moon"]),l.theme(),jn()},k=()=>{let $=Ai()?"light":"dark";try{localStorage.setItem("cadview.theme",$)}catch{}C($)};if(t==="full"?(ft=ee("More","more","",$=>{$.append(Ft=Ze("Dark","",k),Yt=Ze("Hover tips","",g),Q("hr"),oe("Mouse and keyboard shortcuts","?",()=>{T(),ze()}))}),Ue.append(Q("span",{class:"cv-sep"}),ft)):(_.tips=Yn("tip","Hover tips on / off",{"aria-pressed":String(et),onclick:g}),_.keys=Yn("help","Mouse and keyboard shortcuts",{"data-key":"?","aria-pressed":"false",onclick:()=>ze()}),_.theme=Yn("moon","Light / dark",{onclick:k}),Ue.append(_.theme,_.tips,_.keys)),t==="full"&&document.fullscreenEnabled){let $=()=>!!document.fullscreenElement?.contains(n);_.full=Yn("full","Full screen (Esc to leave)",{class:"cv-ib cv-fullbtn","aria-pressed":"false",onclick:()=>($()?document.exitFullscreen():n.requestFullscreen()).catch(ne=>hn("Full screen was refused: "+ne.message))}),document.addEventListener("fullscreenchange",()=>vn(_.full,$())),_.full.append(Q("span",{text:"Full screen"})),Ue.append(_.full)}t==="full"&&Ie.append(Ue);try{let $=localStorage.getItem("cadview.theme");requestAnimationFrame(()=>C($||""))}catch{requestAnimationFrame(()=>C(""))}}document.addEventListener("pointerdown",g=>{pe&&!pe.pop.parentNode.contains(g.target)&&T(),Le&&!Le.contains(g.target)&&le()},!0);let un=Q("div",{class:"cv-scale",hidden:!0}),fn=Q("div",{class:"cv-pins",hidden:!0});t==="full"&&s.append(un,fn);let cn=g=>(Math.abs(g)>=100?Math.round(g):+g.toPrecision(3)).toString(),Gn={holds:"Holds",marginal:"Marginal",fails:"Fails","not judged":"Not judged"};function gi(){if(!Qe)return;let g=l.model?.results||[],C=l.state.result,k=g[C];if(Qe.hidden=!g.length,un.hidden=fn.hidden=!k,n.classList.toggle("cv-hasres",!!k),!g.length||(Qe.textContent="",Qe.append(Q("div",{class:"cv-cases",role:"group","aria-label":"Load case"},...g.map((He,Ot)=>kt(He.n,He.load||null,{"aria-pressed":String(Ot===C),"data-s":He.status,onclick:()=>ii(Ot)})),kt("No colours","The parts in their own colours",{"aria-pressed":String(!k),onclick:()=>ii(-1)}))),fn.textContent="",!k))return;let $=[k.tested?"Tested":"Simulated, not tested",k.shape,k.mesh,k.date].filter(Boolean).join(" \xB7 ");Qe.append(Q("div",{class:"cv-verdict",role:"status"},Q("b",{class:"cv-stat","data-s":k.status,text:Gn[k.status]||k.status}),Q("p",{text:k.verdict}),Q("small",{text:$}),k.bends&&Q("label",{class:"cv-bend"},Q("input",{type:"checkbox",checked:l.state.bend,onchange:He=>{l.setBend(He.target.checked),gi()}}),`Show the bending, ${cn(k.amp||1)} times larger than it is`)));let ne=k.limit!==void 0,ae=He=>Math.max(0,Math.min(100,(He-k.lo)/(k.hi-k.lo)*100)),Ae=(k.hi-k.lo)/5,be=[...new Set(Object.values(k.limits||{}))].filter(He=>He!==k.limit);un.textContent="",un.append(...[Q("b",{text:`${k.q}, ${k.u}`}),Q("div",{class:"cv-ramp"},Q("i",{style:`background: linear-gradient(90deg, ${jo.join(", ")})`}),ne&&Q("i",{class:"over",style:`background: ${Yh}`})),Q("div",{class:"cv-ticks"},...[0,1,2,3,4].map(He=>Q("span",{style:`left: ${ae(k.lo+He*Ae)}%`,text:cn(k.lo+He*Ae)})),Q("span",{style:"left: 100%",text:cn(k.hi)})),ne&&Q("small",{text:`Red: past ${cn(k.limit)}${k.limitName?`, ${k.limitName}`:""}${be.length?` (other metals at their own: ${be.map(cn).join(", ")})`:""}.${k.reads?" "+k.reads:""}`}),!ne&&k.reads&&Q("small",{text:k.reads})].filter(Boolean));for(let He of k.pins||[])fn.append(Q("div",{class:"cv-pin"},Q("i"),Q("span",{text:He.t})));xn(),vi()}let ii=g=>{l.setResult(g),gi()},ji=g=>{let C=l.items.find($=>l.resultOn($)),k=new l.THREE.Vector3(...g.at);return C?k.applyMatrix4(C.holder.matrix):k};function xn(){let g=l.model?.results?.[l.state.result];if(!g||fn.hidden)return;let C=s.clientWidth,k=s.clientHeight,$=[];(g.pins||[]).forEach((ne,ae)=>{let Ae=fn.children[ae],be=l.toScreen(ji(ne));if(!Ae||!be)return;let[He,Ot]=be,Wt=He<0||Ot<0||He>C||Ot>k;if(Ae.hidden=Wt,Wt)return;let ys=Ae.lastChild,is=ys.offsetWidth,co=ys.offsetHeight,ua=He>C/2?He+46+is<C-8:He-46-is<8,lo=Math.max(8,Math.min(k-co-8,Ot-46-co/2));for(;$.some(ld=>ld.right===ua&&Math.abs(ld.y-lo)<co+6);)lo+=co+6;$.push({right:ua,y:lo});let Ml=ua?He+46:He-46-is,ad=ua?Ml:Ml+is,cd=lo+co/2;Ae.firstChild.style.cssText=`left:${He}px;top:${Ot}px;width:${Math.hypot(ad-He,cd-Ot)}px;transform:rotate(${Math.atan2(cd-Ot,ad-He)}rad)`,ys.style.cssText=`left:${Ml}px;top:${lo}px`})}let Ln=0;function vi(){clearTimeout(Ln),Ln=setTimeout(()=>{let g=l.model?.results?.[l.state.result];if(!g||fn.hidden)return;let C=l.canvas.getBoundingClientRect();(g.pins||[]).forEach((k,$)=>{let ne=ji(k),ae=l.toScreen(ne),Ae=l.hitAt(ae[0]+C.left,ae[1]+C.top);fn.children[$]?.classList.toggle("back",!!Ae&&Ae.h.point.distanceTo(l.camera.position)<ne.distanceTo(l.camera.position)-.03*l.cam.R)})},180)}l.on("change",()=>{xn(),vi(),Zt?.place()});let si=new Map,R=null,Y="",ie=()=>b&&p?.of||N,y=()=>{let g=b&&p?b.base:v;return(g?new URL(g,location.href).pathname+"#":"")+(b&&p?p.of||p.id||p.title:N)};function A(){if(!_t||!l.model)return;_t.textContent="",zt.open(y(),b&&p?.of?y().replace(/#.*$/,"#")+p.id:N);let g=getComputedStyle(s).backgroundColor;(R!==l.model||Y!==g)&&(R=l.model,Y=g,si=new Map);let C=be=>()=>{T(),l.under&&l.setUnder(!1),be(),kn()},k=(be,He,Ot,Wt)=>Q("div",{class:"cv-sv"},Q("button",{type:"button",class:"cv-svb","aria-label":be,onclick:C(Ot)},He?Q("img",{src:He,alt:""}):Q("em",{text:"3-D"}),Q("span",{text:be})),Wt&&kt("\u2715","Remove this view",{label:"Remove "+be,class:"cv-svx",onclick:Wt})),$=Q("div",{class:"cv-svgrid"});for(let be of zt.suggested())!si.has(be.n)&&!l.under&&G(()=>si.set(be.n,zt.picture(be.go))),$.append(k(be.n,si.get(be.n),be.go));for(let be of zt.list)$.append(k(be.n,be.img,()=>zt.apply(be.s),()=>{let He=zt.remove(be);A(),w(),hn(`Removed \u201C${be.n}\u201D`,["Undo",()=>{He(),A(),w()}])}));let ne=Q("input",{type:"text",class:"cv-find cv-svname","aria-label":"Name of the view",maxlength:40,hidden:!0,value:zt.nextName()}),ae=kt("+ Save this view","Keep the camera, section, hidden parts, explode and pose under a name, in this browser",{class:"cv-svadd",onclick:()=>{ne.hidden?(ne.hidden=!1,ae.textContent="Save",ne.focus(),ne.select(),w()):Ae()}}),Ae=()=>{let be=zt.add(ne.value.trim()||zt.nextName());A(),w(),hn(be?`Saved \u201C${be.n}\u201D in this browser`:"This browser has no room or does not allow saving")};ne.onkeydown=be=>{be.stopPropagation(),be.key==="Enter"?Ae():be.key==="Escape"&&(A(),w())},_t.append($,Q("div",{class:"cv-row cv-svrow"},ne,ae))}function G(g){let C=Jt.busy,k=xs;Jt.busy=xs=!0;try{g()}finally{Jt.busy=C,xs=k}}let he=Q("div",{class:"cv-keys",hidden:!0,role:"dialog","aria-label":"Shortcuts"},Q("div",{class:"cv-khead"},Q("b",{text:"Mouse and keys"}),kt("\u2715","Close",{label:"Close",class:"cv-x",onclick:()=>ze(!1)})),Q("div",{class:"cv-common"},Te(K0)),Q("div",{class:"cv-allkeys"},Q("p",{text:j0}),...J0.map(([g,C])=>Q("section",{},Q("h3",{text:g}),Te(C)))),Q("p",{class:"cv-kfoot"},"Same as Onshape, except ",Q("i",{class:"cv-own",text:"*"})," (this viewer only). ",Q("button",{type:"button",class:"cv-link",onclick:g=>{let C=he.classList.toggle("cv-all");g.target.textContent=C?"Fewer keys":"All keys"}},"All keys")));function Te(g){return Q("div",{class:"cv-kgrid"},...g.filter(([C])=>e.sketchpad||!/^(Shift\+S|Enter)$/.test(C)).flatMap(([C,k,$])=>[Q("kbd",{text:C}),Q("span",{},k,$?null:Q("i",{class:"cv-own",text:"*","aria-label":"this viewer only"}))]))}s.append(he);function ze(g=he.hidden){he.hidden=!g,vn(_.keys,g)}let Fe=Q("div",{class:"cv-shot",hidden:!0,role:"dialog","aria-label":"Snapshot"}),tt=(g,C,k)=>Q("div",{class:"cv-seg",role:"radiogroup","aria-label":g},...C.map(([$,ne])=>kt(ne,`${g}: ${ne}`,{"data-v":$,"aria-pressed":$===k?"true":"false",onclick:ae=>{for(let Ae of ae.target.parentNode.children)vn(Ae,Ae===ae.target)}}))),Ke=tt("Style",[["light","Light"],["lines","Lines"],["shaded","Shaded"]],"light"),St=tt("Size",[["1","1\xD7"],["2","2\xD7"],["3","3\xD7"],["4","4\xD7"]],"3"),ut=tt("Background",[["#ffffff","White"],["transparent","None"]],"#ffffff"),Ht=Q("input",{type:"checkbox",checked:!0}),Nt=kt("Download PNG","Save the picture"),Tt=kt("Copy","Copy the picture to the clipboard"),rt=Q("div",{class:"cv-note"}),jt=kt("Sketch on it","Draw on this picture (sketch mode); it is kept with this model and version, and a parallel view keeps its scale so the ink reads back in mm",{"data-key":"Enter",class:"cv-primary",hidden:!e.sketchpad,onclick:()=>Ut()});Fe.append(Q("div",{class:"cv-khead"},Q("b",{text:"Snapshot"}),kt("\u2715","Close",{label:"Close",class:"cv-x",onclick:()=>on(!1)})),Q("div",{class:"cv-row"},Q("span",{text:"Style"}),Ke),Q("div",{class:"cv-row"},Q("span",{text:"Size"}),St),Q("div",{class:"cv-row"},Q("span",{text:"Background"}),ut),Q("label",{class:"cv-row","data-tip":"To scale: the panel says how many pixels make a millimetre"},Ht,Q("span",{text:"Parallel projection, with a scale bar"})),Q("div",{class:"cv-row"},Nt,Tt,jt),rt),s.append(Fe);let Dt=g=>[...g.children].find(C=>C.getAttribute("aria-pressed")==="true")?.dataset.v;async function Pt(){an?.stop();let g=l.state.ortho;Ht.checked&&!g&&l.setOrtho(!0),rt.textContent="Rendering\u2026";try{let C=await Qo(l,{style:Dt(Ke),scale:+Dt(St),background:Dt(ut)});return rt.textContent=`${C.width} \xD7 ${C.height} px`+(C.pxPerUnit?` \xB7 ${C.pxPerUnit.toFixed(2)} px per ${An()}`:""),C}finally{!g&&Ht.checked&&l.setOrtho(!1)}}let nn=()=>`${(N||"model").replace(/[^\w.-]+/g,"_")}_${new Date().toISOString().slice(0,16).replace(/[-:T]/g,"")}.png`;Nt.onclick=async()=>{let g=await Pt(),C=Q("a",{href:URL.createObjectURL(g.blob),download:nn()});document.body.append(C),C.click(),C.remove(),setTimeout(()=>URL.revokeObjectURL(C.href),5e3)},Tt.onclick=async()=>{try{let g=await Pt();await navigator.clipboard.write([new ClipboardItem({"image/png":g.blob})]),rt.textContent+=" \xB7 copied"}catch(g){rt.textContent="Copy is not allowed here: use Download. ("+g.message+")"}};async function ln(){let g=await Pt(),C=g.frame,k=(ae,Ae)=>ae[0]*Ae[0]+ae[1]*Ae[1]+ae[2]*Ae[2],$=(p?.versions||[]).find(ae=>ae.v===S?.v)?.name||"";return{req:{source:"cadview",name:[N||"model",S?.v?"v"+S.v:""].filter(Boolean).join(" "),view:"cadview",width_px:g.width,height_px:g.height,to_scale:!!g.pxPerUnit,px_per_mm:g.pxPerUnit||null,right:C.right,up:C.up,look:C.look,center_uv_mm:[k(C.centre,C.right),k(C.centre,C.up)],plane_point_mm:C.centre,units:An(),model:ie()||"",version:S?.v??null,version_name:$,hidden:l.items.filter(ae=>!l.shown(ae)).map(ae=>ae.p.n),section:l.state.axis&&l.state.axis!=="off"?l.state.axis:null},blob:g.blob}}let Zn=null;async function Ut(g,C){if(an?.stop(),Zn||!e.sketchpad)return;let k=null;if(!g){if(!l.model)return;hn("Taking the picture for the sketch\u2026");try{k=await ln()}catch($){hn("Could not take the picture: "+$.message);return}on(!1)}n.classList.add("cv-sketching"),T?.(),V(),Zn=Lf(n,{api:e.sketchpad===!0?"":e.sketchpad,shot:k,set:g,view:C,model:ie(),say:hn,tips:Ct,onClose:()=>{Zn=null,wl.sketch=null,n.classList.remove("cv-sketching")}}),wl.sketch=Zn}function on(g=Fe.hidden){g&&an?.stop(),Fe.hidden=!g,vn(_.shot,g),rt.textContent=""}let yn=[["X","#e5484d"],["Y","#30a46c"],["Z","#3e63dd"]];function Vt(){let g=l.cam.q.clone().invert(),C=[[1,0,0],[0,1,0],[0,0,1]].map((k,$)=>({v:new l.THREE.Vector3(...k).applyQuaternion(g),k:$})).sort((k,$)=>k.v.z-$.v.z);c.innerHTML=C.map(({v:k,k:$})=>`<line x1="0" y1="0" x2="${(26*k.x).toFixed(1)}" y2="${(-26*k.y).toFixed(1)}" stroke="${yn[$][1]}" stroke-width="2.4" stroke-linecap="round"/><text x="${(34*k.x).toFixed(1)}" y="${(-34*k.y+3.5).toFixed(1)}" fill="${yn[$][1]}">${yn[$][0]}</text>`).join("")}let Gt=g=>(Math.abs(g)<5e-7?0:g).toFixed(Math.abs(g)>=1e3?1:2),An=()=>l.model?.units||"mm",Ci=(g,C)=>C==="\xB0"?"\xB0":C==="\xB2"?" "+An()+"\xB2":C==="\xB3"?" "+An()+"\xB3":C===""?/^(x|y|z|Δ)/.test(g)?" "+An():"":" "+An(),Ri=null,Qi=([g,C,k])=>Q("div",{class:"cv-mr"+(/^(Distance|Minimum|Diameter|Area|Angle|Length|Volume|Total|Centre)/.test(g)?" key":"")},Q("span",{text:g}),Q("b",{text:typeof C=="number"?Gt(C)+Ci(g,k):C+(k===""?" "+An():"")}));function Ii(){let g=[],C=l.selection;if(Ri=null,O){if(g.push(Q("div",{class:"cv-mh"},Q("b",{text:"Point to point"}),kt("\u2715","Leave point-to-point measuring",{label:"Leave point-to-point measuring",class:"cv-x","data-key":"[",onclick:()=>Vs(!1)}))),U.length||g.push(Q("p",{class:"cv-hint",text:"Click a point: it snaps to the nearest corner or section-outline point within 10 px; Shift-click places it freely."})),U.forEach((k,$)=>g.push(Q("p",{class:"cv-ent"},Q("b",{text:`P${$+1} `}),`${Gt(k.p.x)}, ${Gt(k.p.y)}, ${Gt(k.p.z)}`,Q("span",{text:(k.onCut?" \xB7 on the cut":"")+(k.part?" \xB7 "+k.part:"")})))),U.length===2){let[k,$]=U.map(ae=>ae.p),ne=$.clone().sub(k);Ri=[k,$];for(let ae of[["Distance",ne.length()],["\u0394x",ne.x,""],["\u0394y",ne.y,""],["\u0394z",ne.z,""]])g.push(Qi(ae))}}else if(C.length){let k=C.map(ne=>l.entity(ne)),$=$h(k.filter(Boolean));if(Ri=$.line||null,g.push(Q("div",{class:"cv-mh"},Q("b",{text:C.length===1&&k[0]?Jo(k[0])+(C[0].kind==="part"?": "+(l.items[C[0].k].label||""):""):`${C.length} selected`}),kt("Copy","Copy these values",{class:"cv-copy",onclick:yl}),kt("\u2715","Clear the selection",{label:"Clear the selection",class:"cv-x","data-key":"Space",onclick:()=>l.clearSelection()}))),!(C.length===1&&C[0].kind==="part")){let ne=Q("ul",{class:"cv-sel"});C.forEach((ae,Ae)=>{let be=l.items[ae.k],He=k[Ae];!He||!be||ne.append(Q("li",{onpointerenter:()=>l.hover(ae),onpointerleave:()=>l.hover(null)},Q("span",{text:Jo(He)}),Q("span",{class:"pn",text:be.label||be.p.n}),kt("\xD7","Take it out of the selection",{label:"Take it out of the selection",class:"cv-x",onclick:()=>l.toggle(ae)})))}),g.push(ne)}for(let ne of $.rows)g.push(Qi(ne));$.rows.length||g.push(Q("p",{class:"cv-hint",text:"Nothing to measure between these."})),C.length===1&&C[0].kind!=="part"&&g.push(Q("p",{class:"cv-hint",text:"Click another face, edge or corner to measure between them."}))}u.textContent="",u.append(...g),u.hidden=!g.length||t==="none",zs()}function yl(){let g=[...u.querySelectorAll(".cv-mr")].map(C=>C.children[0].textContent+"	"+C.children[1].textContent).join(`
`);navigator.clipboard?.writeText(g).catch(()=>{})}function zs(){let g=s.clientWidth,C=s.clientHeight,k="",$=O?U.map(ne=>ne.p):l.selection.filter(ne=>ne.kind==="point").map(ne=>new l.THREE.Vector3(...ne.p));if(Ri){let[ne,ae]=Ri.map(Ae=>l.toScreen(Ae));k+=`<line x1="${ne[0]}" y1="${ne[1]}" x2="${ae[0]}" y2="${ae[1]}"/>`,d.textContent=Gt(Ri[0].distanceTo(Ri[1]))+" "+An(),d.style.left=(ne[0]+ae[0])/2+"px",d.style.top=(ne[1]+ae[1])/2+"px"}d.hidden=!Ri;for(let ne of $){let[ae,Ae]=l.toScreen(ne);k+=`<circle cx="${ae}" cy="${Ae}" r="4.5"/>`}h.setAttribute("viewBox",`0 0 ${g||1} ${C||1}`),h.innerHTML=k}function Vs(g=!O){g&&an?.stop(),O=g,vn(_.measure,O),s.classList.toggle("cv-measuring",O),U.length=0,O&&l.clearSelection(),Ii()}l.on("frame",()=>{Vt(),(Ri||U.length||l.selection.some(g=>g.kind==="point"))&&zs()}),l.on("selection",()=>{Ii(),Er(),jn(),bl({event:"selection",selection:l.selection})}),l.on("tap",g=>{if(le(),Zt?.arming)return Zt.at(g.x,g.y);if(O){let k=l.pointAt(g.x,g.y,g.shift);if(!k)return;U.length>=2&&(U.length=0),U.push(k),Ii();return}if(t==="none")return;let C=l.pickAt(g.x,g.y);if(!C){l.clearSelection();return}l.toggle(C),aa(l.items[C.k])}),l.on("select",g=>{g&&(e.onSelect?.(g),bl({event:"select",part:g}))}),l.on("menu",g=>{if(le(),t==="none")return;let C=l.pickAt(g.x,g.y),k=C&&l.items[C.k],$=C&&l.entity(C),ne=s.getBoundingClientRect(),ae=l.selection,Ae=new Set(ae.map(He=>He.k));k&&Ae.add(k.k);let be=[];if(k){let He=Ae.size>1?`${Ae.size} parts`:k.label||k.p.n;be.push(oe(`${l.under?"Show":"Hide"} ${He}${l.under?" again":""}`,"Y",()=>{for(let Ot of Ae)l.items[Ot].on=l.under;kn(),le()})),be.push(oe(`Isolate ${He}`,"Shift+I",()=>{le(),l.setSeeThrough(l.items.filter(Ot=>l.shown(Ot)&&!Ae.has(Ot.k)).map(Ot=>Ot.k),!0)})),be.push(oe(`Make ${He} see-through`,"Shift+T",()=>{le(),l.setSeeThrough([...Ae],!0)})),l.under||be.push(oe(`Show only ${He}`,"",()=>{for(let Ot of l.items)Ot.on=Ae.has(Ot.k);kn(),le(),l.fit()})),Zt&&be.push(oe("Write a note here","",()=>{le(),Zt.at(g.x,g.y)})),be.push(oe("Select the whole part","",()=>{l.setSelection([{k:k.k,kind:"part"}]),le()})),$&&$.kind==="face"&&$.type==="p"&&be.push(oe("Section through this face","",()=>{le(),so($)})),$&&($.n||$.d)&&be.push(oe("Look at this face","N",()=>{le(),ta($)}))}l.items.some(He=>He.see)&&be.push(oe("Leave isolate / see-through","Esc",()=>{l.clearSeeThrough(),le()})),be.push(oe("Show all parts","Shift+Y",()=>{ts(),le()})),ae.length&&be.push(oe("Clear the selection","Space",()=>{l.clearSelection(),le()})),l.state.axis!=="off"&&be.push(oe("No section","Alt+0",()=>{Kt("off"),le()})),Le=Q("div",{class:"cv-pop cv-ctx",role:"menu"},...be),Le.style.maxHeight=ne.height-10+"px",s.append(Le),Le.style.left=Math.max(4,Math.min(g.x-ne.left,ne.width-Le.offsetWidth-6))+"px",Le.style.top=Math.max(4,Math.min(g.y-ne.top,ne.height-Le.offsetHeight-6))+"px"});function ta(g,C=!1){let k=g.n||g.d||g.a&&g.b&&g.b.clone().sub(g.a).normalize();if(!k)return!1;let $=C?-1:1;return l.view([$*k.x,$*k.y,$*k.z],!0),!0}function na(){let g=l.selection[l.selection.length-1]||l.hovered,C=g&&l.entity(g),k=g&&JSON.stringify(g),$=JSON.stringify(l.getState().q),ne=!!rn&&rn.key===k&&rn.q===$&&!rn.flip;if(!C||!ta(C,ne))return rn=null,hn("Select or point at a flat face, a cylinder or a straight edge, then press N");rn={key:k,q:JSON.stringify(l.getState().q),flip:ne}}function so(g){l.section({normal:g.n.toArray(),at:g.n.dot(g.o),flip:!0})}function ia(){let g=l.selection.map(C=>l.entity(C)).find(C=>C&&C.kind==="face"&&C.type==="p");g?so(g):hn("Select a flat face first")}let Hs=0;function hn(g,C){m.textContent=g,C&&m.append(kt(C[0],null,{onclick:()=>{m.hidden=!0,C[1]()}})),m.hidden=!1,m.classList.add("brief"),clearTimeout(Hs),Hs=setTimeout(()=>{m.hidden=!0,m.classList.remove("brief")},C?6e3:2600)}let Jn=[],Wn=null;function Gs(g){return Oe!=="kin"||!l.bodies.length?(g.p.g||"").split("/").filter(Boolean):[(l.items[g.k].listedWith||l.bodies[0]).n]}function es(){if(!Ne)return;Ne.textContent="";let g=Q("div",{class:"cv-mh"},Q("b",{text:"Pose"}),kt("Home","Every joint back to the pose in the file",{onclick:()=>{l.resetPose(),es()}}));Ne.append(g);for(let C of l.joints){let k=C.type==="slide"?An():"\xB0",$=C.type==="slide"?.5:1,ne=Q("input",{type:"number",step:$,value:+C.q.toFixed(1),"aria-label":C.n+" "+k,class:"cv-num"}),ae=Q("input",{type:"range",min:C.lo,max:C.hi,step:$,value:C.q,"aria-label":C.n});ae.oninput=()=>{l.setJoint(C.body,+ae.value),ne.value=+(+ae.value).toFixed(1)},ne.onchange=()=>{l.setJoint(C.body,+ne.value),ae.value=ne.value},Ne.append(Q("label",{class:"cv-sl cv-joint","data-tip":`${C.body}: ${C.lo} to ${C.hi}${k}`},Q("span",{text:C.n}),ae,ne,Q("span",{class:"cv-u",text:k})))}}function gs(g){Oe=g,vn(_.treeType,g==="type"),vn(_.treeKin,g==="kin"),l.model&&sa(l.model)}function sa(g){if(_.modeBox){let ae=!!l.bodies.length;_.modeBox.hidden=!ae,_.treeTitle.hidden=ae,!ae&&Oe==="kin"&&(Oe="type",vn(_.treeType,!0),vn(_.treeKin,!1))}_.pose&&(_.pose.hidden=!l.joints.length);for(let ae of l.items)ae.row=null,ae.visBtn=null;let C={},k={};for(let ae of l.items)C[ae.p.g+"/"+ae.p.n]=(C[ae.p.g+"/"+ae.p.n]||0)+1;for(let ae of l.items){let Ae=ae.p.g+"/"+ae.p.n;k[Ae]=(k[Ae]||0)+1,ae.label=C[Ae]>1?`${ae.p.n} <${k[Ae]}>`:ae.p.n}if(!Ce)return;if(Wn={name:g.title||"Model",kids:new Map,leaves:[],open:!0,depth:0},Jn=[Wn],Oe==="kin")for(let ae of l.bodies){if(!l.items.some(be=>(be.listedWith||l.bodies[0])===ae))continue;let Ae={name:ae.n,kids:new Map,leaves:[],open:!1,up:Wn,depth:1};Wn.kids.set(ae.n,Ae),Jn.push(Ae)}for(let ae of l.items){let Ae=Wn;for(let be of Gs(ae)){if(!Ae.kids.has(be)){let He={name:be,kids:new Map,leaves:[],open:!1,up:Ae,depth:Ae.depth+1};Ae.kids.set(be,He),Jn.push(He)}Ae=Ae.kids.get(be)}Ae.leaves.push(ae),ae.node=Ae}let $=ae=>ae.all=ae.leaves.concat(...[...ae.kids.values()].map($));if($(Wn),l.items.length<=60)for(let ae of Jn)ae.open=!0;Ce.textContent="";let ne=Q("ul",{role:"group"});Ce.append(ne),dn(Wn,ne),De.hidden=l.items.length<15,De.value="",Ye&&(Ye.hidden=!0),Ce.hidden=!1,_.expand.hidden=Jn.length<2,_.expand.textContent=Jn.slice(1).every(ae=>ae.open)?"Collapse":"Expand",Er()}function dn(g,C){let k=kt(g.open?"\u25BE":"\u25B8","",{class:"tw",label:"Open or close "+g.name,"aria-expanded":String(g.open)}),$=kt("","Show or hide "+g.name,{class:"vis"}),ne=Q("span",{class:"nm grp",text:g.name,"data-tip":"Click: select all of it. Double-click: open or close"}),ae=kt("only","Show only "+g.name,{class:"only"}),Ae=Q("div",{class:"row",role:"treeitem"},k,$,ne,Q("span",{class:"ct",text:g.all.length}),ae),be=Q("ul",{role:"group",hidden:!g.open});C.append(Q("li",{},Ae,be)),Object.assign(g,{row:Ae,vis:$,tw:k,ul:be,drawn:!1}),g.fill=()=>{if(!g.drawn){g.drawn=!0;for(let He of g.kids.values())dn(He,be);for(let He of g.leaves)Kn(He,be);vs(),Er()}},g.open&&g.fill(),k.onclick=()=>Hi(g,!g.open),$.onclick=()=>{let He=!g.all.every(l.shown);for(let Ot of g.all)Ot.on=He!==l.under;kn()},ne.onclick=()=>l.setSelection(g.all.filter(l.shown).map(He=>({k:He.k,kind:"part"}))),ne.ondblclick=()=>Hi(g,!g.open),ae.onclick=()=>{for(let He of l.items)He.on=!1;for(let He of g.all)He.on=!0;kn(),l.fit()}}function Kn(g,C){let k=kt("","Show or hide this part",{class:"vis"}),$=Q("span",{class:"sw"});$.style.background=g.p.c;let ne=Q("span",{class:"nm",text:g.label}),ae=kt("only","Show only this part",{class:"only"}),Ae=Q("div",{class:"row",role:"treeitem"},Q("span",{class:"tw leaf","aria-hidden":"true"}),k,$,ne,ae);C.append(Q("li",{},Ae)),g.row=Ae,g.visBtn=k,k.onclick=()=>{g.on=!g.on,kn()},ne.onclick=be=>{let He={k:g.k,kind:"part"};be.shiftKey||be.metaKey||be.ctrlKey?l.toggle(He):l.setSelection([He])},ae.onclick=()=>{for(let be of l.items)be.on=!1;g.on=!0,kn(),l.fit()},Ae.onpointerenter=()=>{l.shown(g)&&l.hover({k:g.k,kind:"part"})},Ae.onpointerleave=()=>l.hover(null),Ws(k,l.shown(g))}let Ws=(g,C,k)=>{g&&(g.innerHTML=C||k?Vn.eye:Vn.shut,g.classList.toggle("off",!C),g.classList.toggle("some",!!k&&!C),g.setAttribute("aria-pressed",String(!!C)))};function Hi(g,C){g.open=C,C&&g.fill(),g.ul.hidden=!C,g.tw.textContent=C?"\u25BE":"\u25B8",g.tw.setAttribute("aria-expanded",String(C))}function vs(){for(let g of l.items)Ws(g.visBtn,l.shown(g));for(let g of Jn)if(g.vis){let C=g.all.filter(l.shown).length;Ws(g.vis,C===g.all.length,C>0)}}function kn(){l.refresh(),vs()}function Mr(){l.setUnder(!l.under)||hn("Nothing is hidden, so there is nothing upside down")}function Sr(){if(!_.flip)return;let g=l.under?l.items.filter(C=>!C.on).length:0;vn(_.flip,l.under),n.classList.toggle("cv-isunder",l.under),_.under.hidden=!l.under,_.under.textContent=`Upside down: ${g} hidden ${g===1?"part":"parts"}. Y shows the selected one again.`}l.on("side",g=>{m.hidden=!0,Sr(),vs(),g==="empty"&&hn("Nothing is hidden any more: back the right way up")});let Jt={undo:[],redo:[],last:"",busy:!1},ra=()=>{let g="";for(let C of l.items)g+=C.on?C.see?"S":"1":C.see?"s":"0";return g};function oa(){if(Jt.busy||!l.items.length)return;let g=ra();g!==Jt.last&&(Jt.last.length===g.length&&(Jt.undo.push(Jt.last),Jt.undo.length>200&&Jt.undo.shift(),Jt.redo=[]),Jt.last=g,ri())}function _l(){Jt.undo=[],Jt.redo=[],Jt.last=ra(),ri()}function ri(){_.undoVis&&(_.undoVis.disabled=!Jt.undo.length,_.redoVis.disabled=!Jt.redo.length)}function xi(g){let C=g?Jt.redo:Jt.undo,k=g?Jt.undo:Jt.redo;if(!C.length)return hn(g?"Nothing to redo":"Nothing to undo: hiding, showing and see-through can be undone");k.push(Jt.last);let $=C.pop();Jt.busy=!0,l.items.forEach((ne,ae)=>{ne.on=$[ae]==="1"||$[ae]==="S",ne.see=$[ae]==="S"||$[ae]==="s"}),l.refresh(),vs(),Jt.busy=!1,Jt.last=$,ri()}function Er(){let g=new Set(l.selection.map(C=>C.k));for(let C of l.items)C.row?.classList.toggle("sel",g.has(C.k))}function aa(g){if(!g?.node||!Ce)return;let C=[];for(let k=g.node;k;k=k.up)C.unshift(k);for(let k of C)k.open||Hi(k,!0);g.row?.scrollIntoView({block:"nearest"})}let ts=()=>{l.showAll(),kn()},Xs=()=>Jn.slice(1).filter(g=>!De.value.trim()||g.match),ca=()=>Xs().length>0&&Xs().every(g=>g.open),ro=()=>{_.expand.textContent=ca()?"Collapse":"Expand"};function la(g){let C=g.trim().toLowerCase().split(/\s+/).filter(Boolean);g=C.join(" ");for(let $ of Jn)$.match=!1;for(let $ of l.items){let ne=($.label+" "+Gs($).join(" ")).toLowerCase();if($.hit=C.every(ae=>ne.includes(ae)),$.hit&&g){let ae=[];for(let Ae=$.node;Ae;Ae=Ae.up)ae.unshift(Ae);for(let Ae of ae)Ae.match=!0,Ae.open||Hi(Ae,!0)}}for(let $ of l.items)$.row&&($.row.parentNode.hidden=!$.hit);for(let $ of Jn)$.row&&$!==Wn&&($.row.parentNode.hidden=!!g&&!$.match);let k=!!g&&!l.items.some($=>$.hit);Ye.hidden=!k,Ce.hidden=k,Ye.textContent=`No part matches \u201C${g}\u201D`,ro()}function jn(){let g=l.state;vn(_.sec,g.axis!=="off");let C=(k,$)=>k&&k.setAttribute("aria-checked",String(!!$));if(C(B,g.ortho),C(qe,g.edges),C(Me,g.tangent),Me&&(Me.disabled=!g.edges),C(lt,g.photo),C(_e,M),Ft&&(C(Ft,Ai()),C(Yt,et)),Se&&(Se.value=g.explode,de.textContent=Math.round(g.explode*100)+"%"),gt)for(let k of gt.children){let $=k.dataset.ax,ne=$===g.axis||$==="off"&&g.axis==="off";vn(k,ne),$!=="off"&&(k.textContent=(ne&&g.flip?"\u2212":"")+$.toUpperCase())}if(ce)for(let k of ce.children)k.classList.toggle("on",+k.dataset.i===g.preset);if(Re){let k=g.axis!=="off",[$,ne]=l.cutRange;Re.disabled=Je.disabled=!k,k?(Re.value=(g.at-$)/(ne-$),document.activeElement!==Je&&(Je.value=+g.at.toFixed(3))):Je.value=""}se&&(se.disabled=!l.selection.some(k=>k.kind==="face"&&l.entity(k)?.type==="p")),ge?.firstChild.classList.toggle("on",g.axis!=="off"),Be?.firstChild.classList.toggle("on",g.photo||g.explode>0||M||!g.edges)}l.on("change",()=>{l.moving||(jn(),da(),oa(),Sr())});let ha=0,xs=!1;function da(){!e.hash||xs||(clearTimeout(ha),ha=setTimeout(()=>{let g=l.getState(),C=new URLSearchParams(location.hash.slice(1));C.set("view",btoa(JSON.stringify(g)).replace(/=+$/,""));try{history.replaceState(history.state,"","#"+C.toString())}catch{}},400))}function x(){try{let g=new URLSearchParams(location.hash.slice(1)).get("view");return g?JSON.parse(atob(g)):null}catch{return null}}let L=()=>new URLSearchParams(location.hash.slice(1)).get("m"),P=g=>{r.classList.remove("hb-loading"),r.hidden=!1,r.lastChild.textContent=g,r.firstChild.hidden=!0},J=(g="Loading\u2026")=>{r.hidden=!1,r.firstChild.hidden=!1,r.classList.add("hb-loading"),r.lastChild.textContent=g},ke=()=>{r.hidden=!0,r.classList.remove("hb-loading"),typeof Pe<"u"&&(Pe.hidden=!0)},me=(g,C)=>new URL(g,C||location.href).href,Xe=g=>(g/1048576).toFixed(g<10485760?1:0)+" MB",Pe=Q("div",{class:"cv-loadbar",hidden:!0,role:"progressbar","aria-label":"Loading the next model"},Q("i"));s.append(Pe);function We(g="Loading\u2026",C=null){if(!l.model)return J(g);Pe.hidden=!1,Pe.dataset.tip=g,Pe.classList.toggle("cv-indet",C===null),Pe.firstChild.style.width=C===null?"":Math.max(3,C*100).toFixed(1)+"%"}let ve=(g,C)=>{(g>2e6||l.model)&&We(C?`Loading ${Xe(g)} of ${Xe(C)}\u2026`:`Loading ${Xe(g)}\u2026`,C?g/C:null)},Ve=8e6;async function je(g){let C=E.get(g);C||(C={p:ul(g,ve).then(ne=>fl(ne,g))},C.p.catch(()=>E.delete(g))),E.delete(g),E.set(g,C);let k=(await C.p).model;C.m=k,C.tris=k._tris||0;let $=0;for(let[ne,ae]of[...E.entries()].reverse())$+=ae.tris||0,$>Ve&&ae.m&&ae.m!==k&&ae.m!==S&&E.delete(ne);return k}function vt(g,C,k){S=g;let $=!l.model;l.load(g,{keepView:C}),N=e.title||(b&&p?p.title:"")||g.title||N,F&&(F.textContent=N),t!=="full"&&N&&s.setAttribute("aria-label",N+" (3-D view)"),sa(g),at(g),_l(),gi(),Zt?.forget(),an?.load(g,b&&p?p.motions||b.motions:null);let ne=g.results?.[0]?.look;if($){let Ae=e.hash?x():null;Ae?(xs=!0,l.setState(Ae),xs=!1,kn()):e.view?it(e.view):ne&&l.view(ne)}let ae=g._tris||0;j&&(j.textContent=[g.v?"v"+g.v:"",g.time,g.note,g.parts.length+(g.parts.length===1?" body":" bodies"),ae>=1e5?(ae/1e6).toFixed(1)+" M triangles":""].filter(Boolean).join(" \xB7 "),F.dataset.tip=j.textContent,j.hidden=!0),ae>ey&&t==="full"?(m.textContent="",m.append(Q("b",{text:"Large model"}),`: ${(ae/1e6).toFixed(1)} million triangles. It works, but turns slowly on small computers and is heavy for a web page. For the site, export it lighter (detail="coarse", fasteners hidden, or only the parts that matter).${ae>1e7?" Highlighting under the pointer is off at this size.":""} `,kt("OK","Close this note",{onclick:()=>{m.hidden=!0}})),m.hidden=!1,m.classList.remove("brief"),clearTimeout(Hs),Hs=setTimeout(()=>{m.hidden=!0},7e3)):m.classList.contains("brief")||(m.hidden=!0),M&&ns(),jn(),Ii(),ke(),bl({event:"load",title:N,parts:g.parts.length,src:k}),n.dispatchEvent(new CustomEvent("cadview:load",{bubbles:!0,detail:{id:p?.id||"",title:N,entry:b?p:null}}))}function it(g){/^section-?[xyz]$/.test(g)?l.section({axis:g.slice(-1)}):/^preset-?\d+$/.test(g)?l.preset(+g.replace(/\D/g,"")-1):l.view(g)}function at(g){ce&&(ce.textContent="",g.views?.length&&ce.append(Q("i",{text:"From the file"})),(g.views||[]).forEach((C,k)=>ce.append(oe(C.n||"Section "+(k+1),k<9?String(k+1):"",()=>{T(),l.preset(k)},{"data-i":k}))))}async function ot(g){if(typeof g!="string"||!(e.maxMB>0))return;let C=0;try{C=+(await fetch(g,{method:"HEAD"})).headers.get("content-length")||0}catch{return}!C||C<=e.maxMB*1048576||(r.classList.remove("hb-loading"),r.hidden=!1,r.firstChild.hidden=!0,r.lastChild.textContent="",r.classList.add("cv-gate"),await new Promise(k=>r.lastChild.append(kt(`Load the 3-D model (${Xe(C)})`,"A large model: it may take a while on a slow connection",{class:"cv-load",onclick:k}))),r.classList.remove("cv-gate"))}async function dt(g,C=!1){let k=++D;try{if(await ot(g),k!==D)return;We();let $=typeof g=="string"?g:g&&g.name||"",ne=await fl(await ul(g,ve),$);if(k!==D)return;ne.kind==="index"?(b={...ne.index,base:typeof g=="string"?me(g):location.href},_n(),await bt(L()||e.model||b.models[0].id)):(b=null,p=null,v=typeof g=="string"?me(g):"",W&&(W.hidden=!0,F.hidden=!1),X&&(X.hidden=!0,ue.hidden=!0),vt(ne.model,C,$))}catch($){k===D&&xt("This model could not be loaded: "+$.message),console.error($)}}function xt(g){l.model?(Pe.hidden=!0,hn(g)):P(g)}function _n(){if(W){W.textContent="",W.hidden=b.models.length<2;for(let g of b.models)W.append(kt(g.title||g.id,"Open "+(g.title||g.id),{"data-id":g.id,"aria-pressed":"false",onclick:()=>bt(g.id)}))}}async function bt(g,C){let k=b.models.find(be=>be.id===g)||b.models[0],$=!!p&&p.id===k.id,ne=k.versions||[{v:1,file:k.file}],ae=ne.find(be=>be.v===C)||ne[ne.length-1],Ae=++D;We(`Loading v${ae.v}${ae.name?" \xB7 "+ae.name:""}\u2026`);try{let be=await je(me(ae.file,b.base));if(Ae!==D)return;let He=$?l.selection.map(Wt=>({...Wt,n:l.items[Wt.k]?.p.n})):[];p=k,be.v=be.v??ae.v,be.note=be.note||ae.note||"",be.time=be.time||ae.time||"";let Ot=l.model&&!$?l.cam.R:0;if(vt(be,!!S||!!e.hash&&!!x()),Ot&&(l.cam.R>2*Ot||l.cam.R<Ot/2)&&(l.section(null),l.view(be.results?.[0]?.look||"iso")),He.length&&l.setSelection(He.filter(Wt=>l.items[Wt.k]?.p.n===Wt.n).map(({n:Wt,...ys})=>ys)),Z&&Bt(ne,ae.v),W)for(let Wt of W.children)vn(Wt,Wt.dataset.id===k.id);if(W&&F){F.hidden=!W.hidden&&N===(k.title||k.id);for(let Wt of W.children)Wt.dataset.tip=Wt.dataset.id===k.id?F.dataset.tip:"Open "+Wt.textContent}if(e.hash&&b.models.length>1&&L()!==k.id){let Wt=new URLSearchParams(location.hash.slice(1));Wt.set("m",k.id),Wt.delete("view"),location.hash=Wt.toString()}}catch(be){Ae===D&&xt("This model could not be loaded: "+be.message)}}function Bt(g,C){let k=g.find(ne=>ne.v===C),$=g.length>1&&C===g[g.length-1].v;Z.textContent=`v${C}${k?.name?" \xB7 "+k.name:""}${$?" (newest)":""} \u25BE`,Z.dataset.tip=(k?.note?k.note+" \xB7 ":"")+(k?.time?k.time+" \xB7 ":"")+"all versions, as pictures; pick one to load it",X.hidden=g.length<2,ue.hidden=g.length<2,_e&&(_e.hidden=g.length<2),pt.hidden||bn()}let pt=Q("div",{class:"cv-verfly",hidden:!0,role:"listbox","aria-label":"Versions"});async function bn(){if(p?.versions){if(p.id==="live"&&Pi)try{let g=await fetch(me("versions",me(Pi)),{cache:"no-store"});g.ok&&(p.versions=await g.json())}catch{}pt.textContent="";for(let g of[...p.versions].reverse()){let C=Q("button",{type:"button",class:"cv-vcard",role:"option","aria-selected":String(g.v===S?.v),"data-tip":[g.note,g.time].filter(Boolean).join(" \xB7 "),onclick:()=>{pn(!1),g.v!==S?.v&&bt(p.id,g.v)}},g.thumb?Q("img",{src:me(g.thumb,b.base),alt:"",loading:"lazy",decoding:"async"}):Q("i",{class:"cv-vnone",text:"v"+g.v}),Q("b",{text:`v${g.v}`}),Q("span",{text:g.name||""}));pt.append(C)}}}function pn(g=pt.hidden){pt.hidden=!g,Z?.setAttribute("aria-expanded",String(g)),vn(Z,g),g&&bn().then(()=>pt.querySelector('[aria-selected="true"]')?.scrollIntoView({inline:"center",block:"nearest"}))}let Dn=g=>{if(!p?.versions)return;let C=p.versions,k=C.findIndex($=>$.v===S.v)+g;k>=0&&k<C.length&&bt(p.id,C[k].v)};async function ns(){if(!M){l.compare(null);return}let g=I;if(p?.versions){let k=p.versions,$=k.findIndex(ne=>ne.v===S.v);g=$>0?await je(me(k[$-1].file,b.base)):null}let C=l.compare(g);j&&C&&(j.innerHTML=Z0(j.textContent.split(" \xB7 changes")[0])+` \xB7 changes: <span class="add">${C.added} new or changed (green)</span>, <span class="del">${C.removed} as they were (red)</span>`),j&&(j.hidden=!C)}let oi=()=>{!ue||ue.hidden||(M=!M,vn(ue,M),ns(),jn())},Pi=null;function Li(g){Pi=g;let C=new EventSource(g),k=0;return C.addEventListener("model",async $=>{let ne=JSON.parse($.data);k++;let ae=null;try{let He=await fetch(me("versions",me(g)),{cache:"no-store"});He.ok&&(ae=await He.json())}catch{}if(Array.isArray(ae)&&ae.length&&t==="full")return E.delete(me(ne.file,me(g))),b={models:[{id:"live",title:e.title||"",versions:ae}],base:me(g)},f.hidden=!0,bt("live",ne.v);let Ae=await je(me(ne.file));I=S,Ae.v=ne.v,Ae.time=ne.time,Ae.note=ne.note||Ae.note;let be=l.selection.map(He=>({...He,n:l.items[He.k]?.p.n}));vt(Ae,!!l.model),l.setSelection(be.filter(He=>l.items[He.k]?.p.n===He.n).map(({n:He,...Ot})=>Ot)),ue&&k>1&&(ue.hidden=!1,_e&&(_e.hidden=!1)),f.hidden=!0}),C.addEventListener("log",$=>{let ne=JSON.parse($.data);ne.level==="error"&&(f.textContent=ne.text,f.hidden=!1,ke())}),C.onerror=()=>{j&&!j.textContent.includes("(server stopped?)")&&(j.textContent+=" (server stopped?)",j.hidden=!1)},C}if(t==="full"){ue.onclick=oi,s.append(pt),pt.addEventListener("wheel",k=>{Math.abs(k.deltaY)>Math.abs(k.deltaX)&&pt.scrollWidth>pt.clientWidth&&(pt.scrollLeft+=k.deltaY,k.preventDefault())},{passive:!1}),document.addEventListener("pointerdown",k=>{!pt.hidden&&!pt.contains(k.target)&&!Z.contains(k.target)&&pn(!1)},!0),_.showAll.onclick=ts,_.expand.onclick=()=>{let k=!ca();for(let $ of Xs())Hi($,k);ro()},De.oninput=()=>la(De.value);let g=(k,$)=>{if(Ee.classList.toggle("closed",!k),vn(_.parts,k),_.parts.setAttribute("aria-expanded",String(k)),$)try{localStorage.setItem("cadview.parts",k?"1":"0")}catch{}};_.parts.onclick=()=>g(Ee.classList.contains("closed"),!0);let C=!1;try{C=localStorage.getItem("cadview.parts")==="1"}catch{}g(C&&n.clientWidth>760)}function Kt(g){if(g==="off")return l.section(null);g===l.state.axis?(l.flipCut(),l.faceCut()):l.section({axis:g})}let rn=null;function ai(g){if(t==="none"||Zn||/^(INPUT|TEXTAREA|SELECT)$/.test(g.target.tagName)||!n.contains(document.activeElement)&&document.activeElement!==document.body||g.key===" "&&g.target.tagName==="BUTTON")return;let C=g.key.length===1?g.key.toLowerCase():g.key,k=g.shiftKey,$=g.code,ne=g.ctrlKey||g.metaKey,ae={ArrowLeft:[1,0],ArrowRight:[-1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[g.key],Ae;if(ne){if(C==="z"||C==="y")return g.preventDefault(),xi(C==="y"||k);if(!ae)return;if(k){let be=s.clientHeight*.1;Ae=()=>l.pan(-ae[0]*be,-ae[1]*be)}else{let be=5*Math.PI/180;Ae=()=>l.turn(ae[0]*be,ae[1]*be)}}else if(g.altKey)Ae={KeyX:()=>Kt("x"),KeyY:()=>Kt("y"),KeyZ:()=>Kt("z"),KeyG:()=>l.ghostStep(),Digit0:()=>Kt("off")}[$];else if(k&&Of[$])Ae=()=>{l.section(null),l.view(Of[$])};else if(ae){let be=(k?90:15)*Math.PI/180;Ae=()=>l.turn(ae[0]*be,ae[1]*be)}else k?Ae={" ":()=>an?.toggle(),z:()=>l.zoom(.8),n:()=>l.snap(),y:ts,t:ao,i:Xf,s:()=>Ut(),x:()=>id(ge),v:()=>id(Ge),"?":()=>ze(),"{":()=>Dn(-1),"}":()=>Dn(1)}[C]:/^[1-9]$/.test(C)&&l.model?.views?.[+C-1]?Ae=()=>l.preset(+C-1):Ae={f:()=>l.fit(),n:na,z:()=>l.zoom(1.25),w:()=>{l.zoomBox(!0),hn("Drag a box to zoom to (Esc to cancel)")},y:oo,s:()=>qf(),"[":()=>t==="full"&&Vs()," ":()=>{l.clearSelection(),O&&(U.length=0,Ii())},o:()=>l.setOrtho(!l.state.ortho),e:()=>l.setEdges(!l.state.edges),g:()=>l.setPhoto(!l.state.photo),c:()=>oi(),r:()=>on(),Enter:()=>{Fe.hidden||Ut()},PageUp:()=>Dn(-1),PageDown:()=>Dn(1),Escape:()=>{pt.hidden?l.zoomBoxArmed?l.zoomBox(!1):Le?le():pe?T():Zt?.busy?Zt.cancel():he.hidden?Fe.hidden?O&&U.length?(U.length=0,Ii()):O?Vs(!1):l.items.some(be=>be.see)?l.clearSeeThrough():l.clearSelection():on(!1):ze(!1):pn(!1)},",":()=>l.roll(15*Math.PI/180),".":()=>l.roll(-15*Math.PI/180),"+":()=>l.zoom(.85),"=":()=>l.zoom(.85),"-":()=>l.zoom(1/.85),"?":()=>ze()}[C];Ae&&(g.preventDefault(),Ae())}let qs=()=>new Set(l.selection.map(g=>g.k));function oo(){let g=qs();if(!g.size)return hn("Select a part, face or edge first, then press Y");for(let C of g)l.items[C].on=l.under;kn()}function ao(){let g=qs();if(!g.size)return hn("Select a part, face or edge first, then press Shift+T");let C=![...g].every(k=>l.items[k].see);l.setSeeThrough([...g],C),l.clearSelection()}function Xf(){if(l.items.some(C=>C.see))return l.clearSeeThrough();let g=qs();if(!g.size)return hn("Select a part, face or edge first, then press Shift+I");l.setSeeThrough(l.items.filter(C=>l.shown(C)&&!g.has(C.k)).map(C=>C.k),!0)}function id(g){if(!g)return;let C=g.firstChild;C.getAttribute("aria-pressed")!=="true"&&C.click()}let sd=null;s.addEventListener("pointermove",g=>{sd={x:g.clientX,y:g.clientY}});function qf(){let g=s.getBoundingClientRect();l.emit("menu",sd||{x:g.left+g.width/2,y:g.top+g.height/2})}window.addEventListener("keydown",ai);let rd=()=>l.theme();matchMedia("(prefers-color-scheme: dark)").addEventListener("change",rd),new MutationObserver(rd).observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme","class"]}),s.addEventListener("dragover",g=>{g.preventDefault(),s.classList.add("cv-drop")}),s.addEventListener("dragleave",()=>s.classList.remove("cv-drop")),s.addEventListener("drop",g=>{g.preventDefault(),s.classList.remove("cv-drop");let C=g.dataTransfer.files[0];C&&dt(C)});function bl(g){if(window.parent!==window)try{window.parent.postMessage({cadview:JSON.parse(JSON.stringify(g))},"*")}catch{}}let od=()=>$h(l.selection.map(g=>l.entity(g)).filter(Boolean));window.addEventListener("message",async g=>{if(g.source!==window.parent||!g.data||!g.data.cadview)return;let C=g.data.cadview,k=ne=>g.source.postMessage({cadview:{id:C.id,result:ne}},g.origin==="null"?"*":g.origin),$={view:ne=>it(ne),section:ne=>l.section(ne),explode:ne=>l.setExplode(ne),edges:ne=>l.setEdges(ne),tangent:ne=>l.setTangent(ne),photo:ne=>l.setPhoto(ne),ortho:ne=>l.setOrtho(ne),only:ne=>{l.only(ne),kn()},showAll:ts,select:ne=>l.select(ne),getState:()=>l.getState(),setState:ne=>l.setState(ne),selection:()=>l.selection,measure:()=>od().rows,snapshot:async ne=>{an?.stop();let ae=await Qo(l,ne||{});return{width:ae.width,height:ae.height,pxPerUnit:ae.pxPerUnit,png:await ae.blob.arrayBuffer(),ids:ae.ids&&ae.ids.buffer}}};if($[C.do])try{k(await $[C.do](C.arg))}catch(ne){k({error:ne.message})}}),l.theme();let wl={viewer:l,motion:an,cube:ct,undoVis:xi,open:dt,live:Li,snapshot:g=>Qo(l,g),show:bt,toggleShot:on,applyView:it,measure:od,sketchMode:Ut,sketch:null};if(e.src?dt(e.src).then(()=>{e.live&&Li(e.live)}):e.live?Li(e.live):e.sketch||P(t==="full"?"Drop a .cvz, .json or .stl file here, or open the page with ?src=model.cvz":"No model given"),e.sketch&&e.sketchpad){let[g,C]=e.sketch.split("/");g&&C&&Ut(g,C)}return wl}var Vf=(n,e)=>(nd(),Bf(n,e));function Qw(n,e={}){return e.bare||console.warn('cadview: createViewer() is the engine alone: no parts list, sections, show/hide or measuring. For a page people use: <cad-view ui="full">, mountApp(), or `python -m cadview page`. Pass { bare: true } if the engine alone is what you want.'),dl(n,e)}function nd(){if(document.getElementById("cv-style"))return;let n=document.createElement("style");n.id="cv-style",n.textContent=hd,document.head.append(n)}var Hf="http://127.0.0.1:8779",xl=n=>n!=null&&n!=="0"&&n!=="false";function Gf(n){return{src:n("src"),ui:n("ui")||void 0,view:n("view")||void 0,title:n("title")||void 0,model:n("model")||void 0,live:n("live")||void 0,edges:n("edges")===null?void 0:xl(n("edges")),tangent:xl(n("tangent")),wheel:n("wheel")||void 0,maxMB:n("max-mb")===null?void 0:+n("max-mb"),hover:n("hover")===null?void 0:xl(n("hover")),mode:n("mode")||void 0,sketchpad:/^(1|on|true)$/.test(n("sketchpad")||"")?Hf:n("sketchpad")||void 0,sketch:n("sketch")||void 0}}function Wf(n,e){let t=e&&/^(127\.0\.0\.1|localhost|\[::1\])$/.test(location.hostname),i=n.sketchpad&&n.sketchpad!=="0",s=n.mode==="public"||n.sketchpad==="0"?"public":n.mode==="internal"||i||t?"internal":"public",r=s!=="internal"?void 0:i?n.sketchpad:n.sketch&&t?location.origin:Hf;return{...n,mode:s,sketchpad:r}}typeof customElements<"u"&&!customElements.get("cad-view")&&customElements.define("cad-view",class extends HTMLElement{connectedCallback(){if(this.app)return;nd(),this.style.display||(this.style.display="flex"),!this.style.height&&!this.getAttribute("height")&&(this.style.height="420px");let n=Gf(e=>this.getAttribute(e));n.src&&(n.src=new URL(n.src,document.baseURI).href),this.app=Vf(this,{...Wf(n,!1),ui:n.ui||"min",wheel:n.wheel||"ctrl",maxMB:n.maxMB??15})}});var zf=()=>{let n=document.getElementById("cadview");if(!n||n.app)return;nd();let e=new URLSearchParams(location.search),t=Gf(s=>e.get(s));!t.src&&n.dataset.src&&(t.src=n.dataset.src);let i=!0;try{i=window.top!==window}catch{}n.app=Vf(n,{...Wf(t,!0),hash:!i||xl(e.get("hash"))}),window.cadview=n.app};typeof document<"u"&&(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",zf):zf());export{ul as bytesOf,Qw as createViewer,Vf as mountApp,fl as parse,Qo as snapshot};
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

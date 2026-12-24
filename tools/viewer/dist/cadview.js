var Hf=Object.defineProperty;var Gf=(n,e)=>{for(var t in e)Hf(n,t,{get:e[t],enumerable:!0})};var ad=`/* The viewer's look. Colours are the site's (humblehustle.dev): light and dark follow <html data-theme> or the system,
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
`;var Vh={};Gf(Vh,{ACESFilmicToneMapping:()=>qr,AlwaysStencilFunc:()=>er,BackSide:()=>fn,Box3:()=>vn,BufferAttribute:()=>en,BufferGeometry:()=>xn,Color:()=>_t,ColorManagement:()=>Dt,DecrementWrapStencilOp:()=>Vo,DirectionalLight:()=>Is,DoubleSide:()=>Dn,EdgesGeometry:()=>tr,Float32BufferAttribute:()=>sn,FloatType:()=>Ei,FrontSide:()=>ui,Group:()=>Tn,HemisphereLight:()=>rr,IncrementWrapStencilOp:()=>zo,LineBasicMaterial:()=>Gr,LineMaterial:()=>Us,LineSegments:()=>Eo,LineSegments2:()=>fs,LineSegmentsGeometry:()=>qi,LinearSRGBColorSpace:()=>bi,Matrix4:()=>Lt,Mesh:()=>jt,MeshBasicMaterial:()=>Mi,MeshDepthMaterial:()=>Wr,MeshNormalMaterial:()=>Co,MeshPhysicalMaterial:()=>ir,MeshStandardMaterial:()=>As,NoToneMapping:()=>mi,NotEqualStencilFunc:()=>Ho,OrthographicCamera:()=>hs,PCFSoftShadowMap:()=>Xr,PMREMGenerator:()=>Ds,PerspectiveCamera:()=>En,Plane:()=>si,PlaneGeometry:()=>Bi,Quaternion:()=>ti,Raycaster:()=>or,ReplaceStencilOp:()=>hr,SRGBColorSpace:()=>Ln,Scene:()=>Ts,SphereGeometry:()=>nr,Triangle:()=>di,Vector2:()=>It,Vector3:()=>Z,WebGLRenderTarget:()=>wi,WebGLRenderer:()=>jr});var cc="171";var Nd=0,Kl=1,Fd=2;var jl=1,Xr=2,Wi=3,ui=0,fn=1,Dn=2,ds=0,Ks=1,Ql=2,eh=3,th=4,Od=5,Es=100,Bd=101,zd=102,Vd=103,Hd=104,Gd=200,Wd=201,Xd=202,qd=203,Na=204,Fa=205,$d=206,Yd=207,Zd=208,Jd=209,Kd=210,jd=211,Qd=212,eu=213,tu=214,lc=0,hc=1,dc=2,js=3,uc=4,fc=5,pc=6,mc=7,nh=0,nu=1,iu=2,mi=0,su=1,ru=2,ou=3,qr=4,au=5,cu=6,lu=7;var ih=300,ar=301,cr=302,gc=303,vc=304,ko=306,Oa=1e3,Ss=1001,Ba=1002,_i=1003,hu=1004;var Do=1005;var Ui=1006,xc=1007;var Ls=1008;var Xi=1009,sh=1010,rh=1011,$r=1012,yc=1013,ks=1014,Ei=1015,Yr=1016,_c=1017,bc=1018,lr=1020,oh=35902,ah=1021,ch=1022,Ti=1023,lh=1024,hh=1025,Js=1026,Qs=1027,dh=1028,wc=1029,uh=1030,Mc=1031;var Sc=1033,Uo=33776,No=33777,Fo=33778,Oo=33779,Ec=35840,Tc=35841,Ac=35842,Cc=35843,Rc=36196,Ic=37492,Pc=37496,Lc=37808,kc=37809,Dc=37810,Uc=37811,Nc=37812,Fc=37813,Oc=37814,Bc=37815,zc=37816,Vc=37817,Hc=37818,Gc=37819,Wc=37820,Xc=37821,Bo=36492,qc=36494,$c=36495,fh=36283,Yc=36284,Zc=36285,Jc=36286;var mo=2300,za=2301,Ua=2302,Wl=2400,Xl=2401,ql=2402;var du=3200,uu=3201;var Kc=0,fu=1,us="",Ln="srgb",bi="srgb-linear",go="linear",Gt="srgb";var Zs=7680,hr=7681;var zo=34055,Vo=34056;var Ho=517;var er=519,pu=512,mu=513,gu=514,ph=515,vu=516,xu=517,yu=518,_u=519,Va=35044;var mh="300 es",Hi=2e3,vo=2001,ls=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],cd=1234567,Nr=Math.PI/180,Or=180/Math.PI;function as(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Wn[n&255]+Wn[n>>8&255]+Wn[n>>16&255]+Wn[n>>24&255]+"-"+Wn[e&255]+Wn[e>>8&255]+"-"+Wn[e>>16&15|64]+Wn[e>>24&255]+"-"+Wn[t&63|128]+Wn[t>>8&255]+"-"+Wn[t>>16&255]+Wn[t>>24&255]+Wn[i&255]+Wn[i>>8&255]+Wn[i>>16&255]+Wn[i>>24&255]).toLowerCase()}function Pt(n,e,t){return Math.max(e,Math.min(t,n))}function gh(n,e){return(n%e+e)%e}function Xf(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function qf(n,e,t){return n!==e?(t-n)/(e-n):0}function po(n,e,t){return(1-t)*n+t*e}function $f(n,e,t,i){return po(n,e,1-Math.exp(-t*i))}function Yf(n,e=1){return e-Math.abs(gh(n,e*2)-e)}function Zf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Jf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Kf(n,e){return n+Math.floor(Math.random()*(e-n+1))}function jf(n,e){return n+Math.random()*(e-n)}function Qf(n){return n*(.5-Math.random())}function ep(n){n!==void 0&&(cd=n);let e=cd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function tp(n){return n*Nr}function np(n){return n*Or}function ip(n){return(n&n-1)===0&&n!==0}function sp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function rp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function op(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),h=r((e+i)/2),u=o((e+i)/2),d=r((e-i)/2),f=o((e-i)/2),m=r((i-e)/2),l=o((i-e)/2);switch(s){case"XYX":n.set(a*u,c*d,c*f,a*h);break;case"YZY":n.set(c*f,a*u,c*d,a*h);break;case"ZXZ":n.set(c*d,c*f,a*u,a*h);break;case"XZX":n.set(a*u,c*l,c*m,a*h);break;case"YXY":n.set(c*m,a*u,c*l,a*h);break;case"ZYZ":n.set(c*l,c*m,a*u,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Di(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ht(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var vh={DEG2RAD:Nr,RAD2DEG:Or,generateUUID:as,clamp:Pt,euclideanModulo:gh,mapLinear:Xf,inverseLerp:qf,lerp:po,damp:$f,pingpong:Yf,smoothstep:Zf,smootherstep:Jf,randInt:Kf,randFloat:jf,randFloatSpread:Qf,seededRandom:ep,degToRad:tp,radToDeg:np,isPowerOfTwo:ip,ceilPowerOfTwo:sp,floorPowerOfTwo:rp,setQuaternionFromProperEuler:op,normalize:Ht,denormalize:Di},It=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},At=class n{constructor(e,t,i,s,r,o,a,c,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,h)}set(e,t,i,s,r,o,a,c,h){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],h=i[1],u=i[4],d=i[7],f=i[2],m=i[5],l=i[8],b=s[0],v=s[3],p=s[6],S=s[1],I=s[4],M=s[7],O=s[2],D=s[5],N=s[8];return r[0]=o*b+a*S+c*O,r[3]=o*v+a*I+c*D,r[6]=o*p+a*M+c*N,r[1]=h*b+u*S+d*O,r[4]=h*v+u*I+d*D,r[7]=h*p+u*M+d*N,r[2]=f*b+m*S+l*O,r[5]=f*v+m*I+l*D,r[8]=f*p+m*M+l*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],h=e[7],u=e[8];return t*o*u-t*a*h-i*r*u+i*a*c+s*r*h-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],h=e[7],u=e[8],d=u*o-a*h,f=a*c-u*r,m=h*r-o*c,l=t*d+i*f+s*m;if(l===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/l;return e[0]=d*b,e[1]=(s*h-u*i)*b,e[2]=(a*i-s*o)*b,e[3]=f*b,e[4]=(u*t-s*c)*b,e[5]=(s*r-a*t)*b,e[6]=m*b,e[7]=(i*c-h*t)*b,e[8]=(o*t-i*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),h=Math.sin(r);return this.set(i*c,i*h,-i*(c*o+h*a)+o+e,-s*h,s*c,-s*(-h*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(bl.makeScale(e,t)),this}rotate(e){return this.premultiply(bl.makeRotation(-e)),this}translate(e,t){return this.premultiply(bl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},bl=new At;function xh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function xo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function bu(){let n=xo("canvas");return n.style.display="block",n}var ld={};function dr(n){n in ld||(ld[n]=!0,console.warn(n))}function wu(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Mu(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Su(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var hd=new At().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dd=new At().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ap(){let n={enabled:!0,workingColorSpace:bi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Gt&&(s.r=cs(s.r),s.g=cs(s.g),s.b=cs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Gt&&(s.r=Fr(s.r),s.g=Fr(s.g),s.b=Fr(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===us?go:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[bi]:{primaries:e,whitePoint:i,transfer:go,toXYZ:hd,fromXYZ:dd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ln},outputColorSpaceConfig:{drawingBufferColorSpace:Ln}},[Ln]:{primaries:e,whitePoint:i,transfer:Gt,toXYZ:hd,fromXYZ:dd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ln}}}),n}var Dt=ap();function cs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Fr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Sr,Ha=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Sr===void 0&&(Sr=xo("canvas")),Sr.width=e.width,Sr.height=e.height;let i=Sr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Sr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=cs(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(cs(t[i]/255)*255):t[i]=cs(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},cp=0,yo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=as(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(wl(s[o].image)):r.push(wl(s[o]))}else r=wl(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function wl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ha.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var lp=0,fi=class n extends ls{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ss,s=Ss,r=Ui,o=Ls,a=Ti,c=Xi,h=n.DEFAULT_ANISOTROPY,u=us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=as(),this.name="",this.source=new yo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new At,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ih)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Oa:e.x=e.x-Math.floor(e.x);break;case Ss:e.x=e.x<0?0:1;break;case Ba:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Oa:e.y=e.y-Math.floor(e.y);break;case Ss:e.y=e.y<0?0:1;break;case Ba:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fi.DEFAULT_IMAGE=null;fi.DEFAULT_MAPPING=ih;fi.DEFAULT_ANISOTROPY=1;var Wt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,h=c[0],u=c[4],d=c[8],f=c[1],m=c[5],l=c[9],b=c[2],v=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(d-b)<.01&&Math.abs(l-v)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+b)<.1&&Math.abs(l+v)<.1&&Math.abs(h+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let I=(h+1)/2,M=(m+1)/2,O=(p+1)/2,D=(u+f)/4,N=(d+b)/4,U=(l+v)/4;return I>M&&I>O?I<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(I),s=D/i,r=N/i):M>O?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=D/s,r=U/s):O<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(O),i=N/r,s=U/r),this.set(i,s,r,t),this}let S=Math.sqrt((v-l)*(v-l)+(d-b)*(d-b)+(f-u)*(f-u));return Math.abs(S)<.001&&(S=1),this.x=(v-l)/S,this.y=(d-b)/S,this.z=(f-u)/S,this.w=Math.acos((h+m+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this.w=Pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this.w=Pt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ga=class extends ls{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Wt(0,0,e,t),this.scissorTest=!1,this.viewport=new Wt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ui,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new fi(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new yo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},wi=class extends Ga{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},_o=class extends fi{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=_i,this.minFilter=_i,this.wrapR=Ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wa=class extends fi{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=_i,this.minFilter=_i,this.wrapR=Ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ti=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],h=i[s+1],u=i[s+2],d=i[s+3],f=r[o+0],m=r[o+1],l=r[o+2],b=r[o+3];if(a===0){e[t+0]=c,e[t+1]=h,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=m,e[t+2]=l,e[t+3]=b;return}if(d!==b||c!==f||h!==m||u!==l){let v=1-a,p=c*f+h*m+u*l+d*b,S=p>=0?1:-1,I=1-p*p;if(I>Number.EPSILON){let O=Math.sqrt(I),D=Math.atan2(O,p*S);v=Math.sin(v*D)/O,a=Math.sin(a*D)/O}let M=a*S;if(c=c*v+f*M,h=h*v+m*M,u=u*v+l*M,d=d*v+b*M,v===1-a){let O=1/Math.sqrt(c*c+h*h+u*u+d*d);c*=O,h*=O,u*=O,d*=O}}e[t]=c,e[t+1]=h,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o],f=r[o+1],m=r[o+2],l=r[o+3];return e[t]=a*l+u*d+c*m-h*f,e[t+1]=c*l+u*f+h*d-a*m,e[t+2]=h*l+u*m+a*f-c*d,e[t+3]=u*l-a*d-c*f-h*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,h=a(i/2),u=a(s/2),d=a(r/2),f=c(i/2),m=c(s/2),l=c(r/2);switch(o){case"XYZ":this._x=f*u*d+h*m*l,this._y=h*m*d-f*u*l,this._z=h*u*l+f*m*d,this._w=h*u*d-f*m*l;break;case"YXZ":this._x=f*u*d+h*m*l,this._y=h*m*d-f*u*l,this._z=h*u*l-f*m*d,this._w=h*u*d+f*m*l;break;case"ZXY":this._x=f*u*d-h*m*l,this._y=h*m*d+f*u*l,this._z=h*u*l+f*m*d,this._w=h*u*d-f*m*l;break;case"ZYX":this._x=f*u*d-h*m*l,this._y=h*m*d+f*u*l,this._z=h*u*l-f*m*d,this._w=h*u*d+f*m*l;break;case"YZX":this._x=f*u*d+h*m*l,this._y=h*m*d+f*u*l,this._z=h*u*l-f*m*d,this._w=h*u*d-f*m*l;break;case"XZY":this._x=f*u*d-h*m*l,this._y=h*m*d-f*u*l,this._z=h*u*l+f*m*d,this._w=h*u*d+f*m*l;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],h=t[2],u=t[6],d=t[10],f=i+a+d;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-h)*m,this._z=(o-s)*m}else if(i>a&&i>d){let m=2*Math.sqrt(1+i-a-d);this._w=(u-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+h)/m}else if(a>d){let m=2*Math.sqrt(1+a-i-d);this._w=(r-h)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+d-i-a);this._w=(o-s)/m,this._x=(r+h)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,h=t._z,u=t._w;return this._x=i*u+o*a+s*h-r*c,this._y=s*u+o*c+r*a-i*h,this._z=r*u+o*h+i*c-s*a,this._w=o*u-i*a-s*c-r*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*i+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let h=Math.sqrt(c),u=Math.atan2(h,a),d=Math.sin((1-t)*u)/h,f=Math.sin(t*u)/h;return this._w=o*d+this._w*f,this._x=i*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ud.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ud.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,h=2*(o*s-a*i),u=2*(a*t-r*s),d=2*(r*i-o*t);return this.x=t+c*h+o*d-a*u,this.y=i+c*u+a*h-r*d,this.z=s+c*d+r*u-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ml.copy(this).projectOnVector(e),this.sub(Ml)}reflect(e){return this.sub(Ml.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ml=new Z,ud=new ti,vn=class{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Pi):Pi.fromBufferAttribute(r,o),Pi.applyMatrix4(e.matrixWorld),this.expandByPoint(Pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),da.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),da.copy(i.boundingBox)),da.applyMatrix4(e.matrixWorld),this.union(da)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pi),Pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(co),ua.subVectors(this.max,co),Er.subVectors(e.a,co),Tr.subVectors(e.b,co),Ar.subVectors(e.c,co),xs.subVectors(Tr,Er),ys.subVectors(Ar,Tr),Xs.subVectors(Er,Ar);let t=[0,-xs.z,xs.y,0,-ys.z,ys.y,0,-Xs.z,Xs.y,xs.z,0,-xs.x,ys.z,0,-ys.x,Xs.z,0,-Xs.x,-xs.y,xs.x,0,-ys.y,ys.x,0,-Xs.y,Xs.x,0];return!Sl(t,Er,Tr,Ar,ua)||(t=[1,0,0,0,1,0,0,0,1],!Sl(t,Er,Tr,Ar,ua))?!1:(fa.crossVectors(xs,ys),t=[fa.x,fa.y,fa.z],Sl(t,Er,Tr,Ar,ua))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ns),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ns=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Pi=new Z,da=new vn,Er=new Z,Tr=new Z,Ar=new Z,xs=new Z,ys=new Z,Xs=new Z,co=new Z,ua=new Z,fa=new Z,qs=new Z;function Sl(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){qs.fromArray(n,r);let a=s.x*Math.abs(qs.x)+s.y*Math.abs(qs.y)+s.z*Math.abs(qs.z),c=e.dot(qs),h=t.dot(qs),u=i.dot(qs);if(Math.max(-Math.max(c,h,u),Math.min(c,h,u))>a)return!1}return!0}var hp=new vn,lo=new Z,El=new Z,Ni=class{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):hp.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;lo.subVectors(e,this.center);let t=lo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(lo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(El.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(lo.copy(e.center).add(El)),this.expandByPoint(lo.copy(e.center).sub(El))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},is=new Z,Tl=new Z,pa=new Z,_s=new Z,Al=new Z,ma=new Z,Cl=new Z,Br=class{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,is)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=is.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(is.copy(this.origin).addScaledVector(this.direction,t),is.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Tl.copy(e).add(t).multiplyScalar(.5),pa.copy(t).sub(e).normalize(),_s.copy(this.origin).sub(Tl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(pa),a=_s.dot(this.direction),c=-_s.dot(pa),h=_s.lengthSq(),u=Math.abs(1-o*o),d,f,m,l;if(u>0)if(d=o*c-a,f=o*a-c,l=r*u,d>=0)if(f>=-l)if(f<=l){let b=1/u;d*=b,f*=b,m=d*(d+o*f+2*a)+f*(o*d+f+2*c)+h}else f=r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*c)+h;else f=-r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*c)+h;else f<=-l?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-c),r),m=-d*d+f*(f+2*c)+h):f<=l?(d=0,f=Math.min(Math.max(-r,-c),r),m=f*(f+2*c)+h):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-c),r),m=-d*d+f*(f+2*c)+h);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*c)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Tl).addScaledVector(pa,f),m}intersectSphere(e,t){is.subVectors(e.center,this.origin);let i=is.dot(this.direction),s=is.dot(is)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,h=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return h>=0?(i=(e.min.x-f.x)*h,s=(e.max.x-f.x)*h):(i=(e.max.x-f.x)*h,s=(e.min.x-f.x)*h),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-f.z)*d,c=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,c=(e.min.z-f.z)*d),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,is)!==null}intersectTriangle(e,t,i,s,r){Al.subVectors(t,e),ma.subVectors(i,e),Cl.crossVectors(Al,ma);let o=this.direction.dot(Cl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;_s.subVectors(this.origin,e);let c=a*this.direction.dot(ma.crossVectors(_s,ma));if(c<0)return null;let h=a*this.direction.dot(Al.cross(_s));if(h<0||c+h>o)return null;let u=-a*_s.dot(Cl);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Lt=class n{constructor(e,t,i,s,r,o,a,c,h,u,d,f,m,l,b,v){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,h,u,d,f,m,l,b,v)}set(e,t,i,s,r,o,a,c,h,u,d,f,m,l,b,v){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=h,p[6]=u,p[10]=d,p[14]=f,p[3]=m,p[7]=l,p[11]=b,p[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Cr.setFromMatrixColumn(e,0).length(),r=1/Cr.setFromMatrixColumn(e,1).length(),o=1/Cr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),h=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=o*u,m=o*d,l=a*u,b=a*d;t[0]=c*u,t[4]=-c*d,t[8]=h,t[1]=m+l*h,t[5]=f-b*h,t[9]=-a*c,t[2]=b-f*h,t[6]=l+m*h,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,m=c*d,l=h*u,b=h*d;t[0]=f+b*a,t[4]=l*a-m,t[8]=o*h,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=m*a-l,t[6]=b+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,m=c*d,l=h*u,b=h*d;t[0]=f-b*a,t[4]=-o*d,t[8]=l+m*a,t[1]=m+l*a,t[5]=o*u,t[9]=b-f*a,t[2]=-o*h,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,m=o*d,l=a*u,b=a*d;t[0]=c*u,t[4]=l*h-m,t[8]=f*h+b,t[1]=c*d,t[5]=b*h+f,t[9]=m*h-l,t[2]=-h,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,m=o*h,l=a*c,b=a*h;t[0]=c*u,t[4]=b-f*d,t[8]=l*d+m,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-h*u,t[6]=m*d+l,t[10]=f-b*d}else if(e.order==="XZY"){let f=o*c,m=o*h,l=a*c,b=a*h;t[0]=c*u,t[4]=-d,t[8]=h*u,t[1]=f*d+b,t[5]=o*u,t[9]=m*d-l,t[2]=l*d-m,t[6]=a*u,t[10]=b*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dp,e,up)}lookAt(e,t,i){let s=this.elements;return li.subVectors(e,t),li.lengthSq()===0&&(li.z=1),li.normalize(),bs.crossVectors(i,li),bs.lengthSq()===0&&(Math.abs(i.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),bs.crossVectors(i,li)),bs.normalize(),ga.crossVectors(li,bs),s[0]=bs.x,s[4]=ga.x,s[8]=li.x,s[1]=bs.y,s[5]=ga.y,s[9]=li.y,s[2]=bs.z,s[6]=ga.z,s[10]=li.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],h=i[12],u=i[1],d=i[5],f=i[9],m=i[13],l=i[2],b=i[6],v=i[10],p=i[14],S=i[3],I=i[7],M=i[11],O=i[15],D=s[0],N=s[4],U=s[8],E=s[12],_=s[1],F=s[5],W=s[9],X=s[13],J=s[2],ne=s[6],j=s[10],ue=s[14],K=s[3],Te=s[7],Ce=s[11],Ue=s[15];return r[0]=o*D+a*_+c*J+h*K,r[4]=o*N+a*F+c*ne+h*Te,r[8]=o*U+a*W+c*j+h*Ce,r[12]=o*E+a*X+c*ue+h*Ue,r[1]=u*D+d*_+f*J+m*K,r[5]=u*N+d*F+f*ne+m*Te,r[9]=u*U+d*W+f*j+m*Ce,r[13]=u*E+d*X+f*ue+m*Ue,r[2]=l*D+b*_+v*J+p*K,r[6]=l*N+b*F+v*ne+p*Te,r[10]=l*U+b*W+v*j+p*Ce,r[14]=l*E+b*X+v*ue+p*Ue,r[3]=S*D+I*_+M*J+O*K,r[7]=S*N+I*F+M*ne+O*Te,r[11]=S*U+I*W+M*j+O*Ce,r[15]=S*E+I*X+M*ue+O*Ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],h=e[13],u=e[2],d=e[6],f=e[10],m=e[14],l=e[3],b=e[7],v=e[11],p=e[15];return l*(+r*c*d-s*h*d-r*a*f+i*h*f+s*a*m-i*c*m)+b*(+t*c*m-t*h*f+r*o*f-s*o*m+s*h*u-r*c*u)+v*(+t*h*d-t*a*m-r*o*d+i*o*m+r*a*u-i*h*u)+p*(-s*a*u-t*c*d+t*a*f+s*o*d-i*o*f+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],h=e[7],u=e[8],d=e[9],f=e[10],m=e[11],l=e[12],b=e[13],v=e[14],p=e[15],S=d*v*h-b*f*h+b*c*m-a*v*m-d*c*p+a*f*p,I=l*f*h-u*v*h-l*c*m+o*v*m+u*c*p-o*f*p,M=u*b*h-l*d*h+l*a*m-o*b*m-u*a*p+o*d*p,O=l*d*c-u*b*c-l*a*f+o*b*f+u*a*v-o*d*v,D=t*S+i*I+s*M+r*O;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/D;return e[0]=S*N,e[1]=(b*f*r-d*v*r-b*s*m+i*v*m+d*s*p-i*f*p)*N,e[2]=(a*v*r-b*c*r+b*s*h-i*v*h-a*s*p+i*c*p)*N,e[3]=(d*c*r-a*f*r-d*s*h+i*f*h+a*s*m-i*c*m)*N,e[4]=I*N,e[5]=(u*v*r-l*f*r+l*s*m-t*v*m-u*s*p+t*f*p)*N,e[6]=(l*c*r-o*v*r-l*s*h+t*v*h+o*s*p-t*c*p)*N,e[7]=(o*f*r-u*c*r+u*s*h-t*f*h-o*s*m+t*c*m)*N,e[8]=M*N,e[9]=(l*d*r-u*b*r-l*i*m+t*b*m+u*i*p-t*d*p)*N,e[10]=(o*b*r-l*a*r+l*i*h-t*b*h-o*i*p+t*a*p)*N,e[11]=(u*a*r-o*d*r-u*i*h+t*d*h+o*i*m-t*a*m)*N,e[12]=O*N,e[13]=(u*b*s-l*d*s+l*i*f-t*b*f-u*i*v+t*d*v)*N,e[14]=(l*a*s-o*b*s-l*i*c+t*b*c+o*i*v-t*a*v)*N,e[15]=(o*d*s-u*a*s+u*i*c-t*d*c-o*i*f+t*a*f)*N,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,h=r*o,u=r*a;return this.set(h*o+i,h*a-s*c,h*c+s*a,0,h*a+s*c,u*a+i,u*c-s*o,0,h*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,h=r+r,u=o+o,d=a+a,f=r*h,m=r*u,l=r*d,b=o*u,v=o*d,p=a*d,S=c*h,I=c*u,M=c*d,O=i.x,D=i.y,N=i.z;return s[0]=(1-(b+p))*O,s[1]=(m+M)*O,s[2]=(l-I)*O,s[3]=0,s[4]=(m-M)*D,s[5]=(1-(f+p))*D,s[6]=(v+S)*D,s[7]=0,s[8]=(l+I)*N,s[9]=(v-S)*N,s[10]=(1-(f+b))*N,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Cr.set(s[0],s[1],s[2]).length(),o=Cr.set(s[4],s[5],s[6]).length(),a=Cr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Li.copy(this);let h=1/r,u=1/o,d=1/a;return Li.elements[0]*=h,Li.elements[1]*=h,Li.elements[2]*=h,Li.elements[4]*=u,Li.elements[5]*=u,Li.elements[6]*=u,Li.elements[8]*=d,Li.elements[9]*=d,Li.elements[10]*=d,t.setFromRotationMatrix(Li),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Hi){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),m,l;if(a===Hi)m=-(o+r)/(o-r),l=-2*o*r/(o-r);else if(a===vo)m=-o/(o-r),l=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=l,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Hi){let c=this.elements,h=1/(t-e),u=1/(i-s),d=1/(o-r),f=(t+e)*h,m=(i+s)*u,l,b;if(a===Hi)l=(o+r)*d,b=-2*d;else if(a===vo)l=r*d,b=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=b,c[14]=-l,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Cr=new Z,Li=new Lt,dp=new Z(0,0,0),up=new Z(1,1,1),bs=new Z,ga=new Z,li=new Z,fd=new Lt,pd=new ti,Fi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],h=s[5],u=s[9],d=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Pt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Pt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return fd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pd.setFromEuler(this),this.setFromQuaternion(pd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fi.DEFAULT_ORDER="XYZ";var zr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},fp=0,md=new Z,Rr=new ti,ss=new Lt,va=new Z,ho=new Z,pp=new Z,mp=new ti,gd=new Z(1,0,0),vd=new Z(0,1,0),xd=new Z(0,0,1),yd={type:"added"},gp={type:"removed"},Ir={type:"childadded",child:null},Rl={type:"childremoved",child:null},kn=class n extends ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=as(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new Z,t=new Fi,i=new ti,s=new Z(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Lt},normalMatrix:{value:new At}}),this.matrix=new Lt,this.matrixWorld=new Lt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Rr.setFromAxisAngle(e,t),this.quaternion.multiply(Rr),this}rotateOnWorldAxis(e,t){return Rr.setFromAxisAngle(e,t),this.quaternion.premultiply(Rr),this}rotateX(e){return this.rotateOnAxis(gd,e)}rotateY(e){return this.rotateOnAxis(vd,e)}rotateZ(e){return this.rotateOnAxis(xd,e)}translateOnAxis(e,t){return md.copy(e).applyQuaternion(this.quaternion),this.position.add(md.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gd,e)}translateY(e){return this.translateOnAxis(vd,e)}translateZ(e){return this.translateOnAxis(xd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ss.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?va.copy(e):va.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ho.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ss.lookAt(ho,va,this.up):ss.lookAt(va,ho,this.up),this.quaternion.setFromRotationMatrix(ss),s&&(ss.extractRotation(s.matrixWorld),Rr.setFromRotationMatrix(ss),this.quaternion.premultiply(Rr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yd),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gp),Rl.child=e,this.dispatchEvent(Rl),Rl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ss.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ss.multiply(e.parent.matrixWorld)),e.applyMatrix4(ss),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yd),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ho,e,pp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ho,mp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let h=0,u=c.length;h<u;h++){let d=c[h];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),h=o(e.textures),u=o(e.images),d=o(e.shapes),f=o(e.skeletons),m=o(e.animations),l=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),h.length>0&&(i.textures=h),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),l.length>0&&(i.nodes=l)}return i.object=s,i;function o(a){let c=[];for(let h in a){let u=a[h];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};kn.DEFAULT_UP=new Z(0,1,0);kn.DEFAULT_MATRIX_AUTO_UPDATE=!0;kn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ki=new Z,rs=new Z,Il=new Z,os=new Z,Pr=new Z,Lr=new Z,_d=new Z,Pl=new Z,Ll=new Z,kl=new Z,Dl=new Wt,Ul=new Wt,Nl=new Wt,di=class n{constructor(e=new Z,t=new Z,i=new Z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ki.subVectors(e,t),s.cross(ki);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ki.subVectors(s,t),rs.subVectors(i,t),Il.subVectors(e,t);let o=ki.dot(ki),a=ki.dot(rs),c=ki.dot(Il),h=rs.dot(rs),u=rs.dot(Il),d=o*h-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,m=(h*c-a*u)*f,l=(o*u-a*c)*f;return r.set(1-m-l,l,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,os)===null?!1:os.x>=0&&os.y>=0&&os.x+os.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,os)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,os.x),c.addScaledVector(o,os.y),c.addScaledVector(a,os.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return Dl.setScalar(0),Ul.setScalar(0),Nl.setScalar(0),Dl.fromBufferAttribute(e,t),Ul.fromBufferAttribute(e,i),Nl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Dl,r.x),o.addScaledVector(Ul,r.y),o.addScaledVector(Nl,r.z),o}static isFrontFacing(e,t,i,s){return ki.subVectors(i,t),rs.subVectors(e,t),ki.cross(rs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ki.subVectors(this.c,this.b),rs.subVectors(this.a,this.b),ki.cross(rs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Pr.subVectors(s,i),Lr.subVectors(r,i),Pl.subVectors(e,i);let c=Pr.dot(Pl),h=Lr.dot(Pl);if(c<=0&&h<=0)return t.copy(i);Ll.subVectors(e,s);let u=Pr.dot(Ll),d=Lr.dot(Ll);if(u>=0&&d<=u)return t.copy(s);let f=c*d-u*h;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(Pr,o);kl.subVectors(e,r);let m=Pr.dot(kl),l=Lr.dot(kl);if(l>=0&&m<=l)return t.copy(r);let b=m*h-c*l;if(b<=0&&h>=0&&l<=0)return a=h/(h-l),t.copy(i).addScaledVector(Lr,a);let v=u*l-m*d;if(v<=0&&d-u>=0&&m-l>=0)return _d.subVectors(r,s),a=(d-u)/(d-u+(m-l)),t.copy(s).addScaledVector(_d,a);let p=1/(v+b+f);return o=b*p,a=f*p,t.copy(i).addScaledVector(Pr,o).addScaledVector(Lr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Eu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ws={h:0,s:0,l:0},xa={h:0,s:0,l:0};function Fl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var _t=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Dt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Dt.workingColorSpace){if(e=gh(e,1),t=Pt(t,0,1),i=Pt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Fl(o,r,e+1/3),this.g=Fl(o,r,e),this.b=Fl(o,r,e-1/3)}return Dt.toWorkingColorSpace(this,s),this}setStyle(e,t=Ln){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ln){let i=Eu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cs(e.r),this.g=cs(e.g),this.b=cs(e.b),this}copyLinearToSRGB(e){return this.r=Fr(e.r),this.g=Fr(e.g),this.b=Fr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ln){return Dt.fromWorkingColorSpace(Xn.copy(this),e),Math.round(Pt(Xn.r*255,0,255))*65536+Math.round(Pt(Xn.g*255,0,255))*256+Math.round(Pt(Xn.b*255,0,255))}getHexString(e=Ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.fromWorkingColorSpace(Xn.copy(this),t);let i=Xn.r,s=Xn.g,r=Xn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,h,u=(a+o)/2;if(a===o)c=0,h=0;else{let d=o-a;switch(h=u<=.5?d/(o+a):d/(2-o-a),o){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return e.h=c,e.s=h,e.l=u,e}getRGB(e,t=Dt.workingColorSpace){return Dt.fromWorkingColorSpace(Xn.copy(this),t),e.r=Xn.r,e.g=Xn.g,e.b=Xn.b,e}getStyle(e=Ln){Dt.fromWorkingColorSpace(Xn.copy(this),e);let t=Xn.r,i=Xn.g,s=Xn.b;return e!==Ln?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ws),this.setHSL(ws.h+e,ws.s+t,ws.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ws),e.getHSL(xa);let i=po(ws.h,xa.h,t),s=po(ws.s,xa.s,t),r=po(ws.l,xa.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xn=new _t;_t.NAMES=Eu;var vp=0,Gi=class extends ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=as(),this.name="",this.type="Material",this.blending=Ks,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Na,this.blendDst=Fa,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _t(0,0,0),this.blendAlpha=0,this.depthFunc=js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=er,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zs,this.stencilZFail=Zs,this.stencilZPass=Zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ks&&(i.blending=this.blending),this.side!==ui&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Na&&(i.blendSrc=this.blendSrc),this.blendDst!==Fa&&(i.blendDst=this.blendDst),this.blendEquation!==Es&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==js&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==er&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Zs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Zs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Mi=class extends Gi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=nh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var un=new Z,ya=new It,en=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Va,this.updateRanges=[],this.gpuType=Ei,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ya.fromBufferAttribute(this,t),ya.applyMatrix3(e),this.setXY(t,ya.x,ya.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyMatrix3(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Di(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ht(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Di(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Di(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Di(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Di(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),i=Ht(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),i=Ht(i,this.array),s=Ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),i=Ht(i,this.array),s=Ht(s,this.array),r=Ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Va&&(e.usage=this.usage),e}};var bo=class extends en{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var wo=class extends en{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var sn=class extends en{constructor(e,t,i){super(new Float32Array(e),t,i)}},xp=0,yi=new Lt,Ol=new kn,kr=new Z,hi=new vn,uo=new vn,Sn=new Z,xn=class n extends ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=as(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xh(e)?wo:bo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new At().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return yi.makeRotationFromQuaternion(e),this.applyMatrix4(yi),this}rotateX(e){return yi.makeRotationX(e),this.applyMatrix4(yi),this}rotateY(e){return yi.makeRotationY(e),this.applyMatrix4(yi),this}rotateZ(e){return yi.makeRotationZ(e),this.applyMatrix4(yi),this}translate(e,t,i){return yi.makeTranslation(e,t,i),this.applyMatrix4(yi),this}scale(e,t,i){return yi.makeScale(e,t,i),this.applyMatrix4(yi),this}lookAt(e){return Ol.lookAt(e),Ol.updateMatrix(),this.applyMatrix4(Ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(kr).negate(),this.translate(kr.x,kr.y,kr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new sn(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];hi.setFromBufferAttribute(r),this.morphTargetsRelative?(Sn.addVectors(this.boundingBox.min,hi.min),this.boundingBox.expandByPoint(Sn),Sn.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(Sn)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(e){let i=this.boundingSphere.center;if(hi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];uo.setFromBufferAttribute(a),this.morphTargetsRelative?(Sn.addVectors(hi.min,uo.min),hi.expandByPoint(Sn),Sn.addVectors(hi.max,uo.max),hi.expandByPoint(Sn)):(hi.expandByPoint(uo.min),hi.expandByPoint(uo.max))}hi.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Sn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Sn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let h=0,u=a.count;h<u;h++)Sn.fromBufferAttribute(a,h),c&&(kr.fromBufferAttribute(e,h),Sn.add(kr)),s=Math.max(s,i.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new en(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let U=0;U<i.count;U++)a[U]=new Z,c[U]=new Z;let h=new Z,u=new Z,d=new Z,f=new It,m=new It,l=new It,b=new Z,v=new Z;function p(U,E,_){h.fromBufferAttribute(i,U),u.fromBufferAttribute(i,E),d.fromBufferAttribute(i,_),f.fromBufferAttribute(r,U),m.fromBufferAttribute(r,E),l.fromBufferAttribute(r,_),u.sub(h),d.sub(h),m.sub(f),l.sub(f);let F=1/(m.x*l.y-l.x*m.y);isFinite(F)&&(b.copy(u).multiplyScalar(l.y).addScaledVector(d,-m.y).multiplyScalar(F),v.copy(d).multiplyScalar(m.x).addScaledVector(u,-l.x).multiplyScalar(F),a[U].add(b),a[E].add(b),a[_].add(b),c[U].add(v),c[E].add(v),c[_].add(v))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let U=0,E=S.length;U<E;++U){let _=S[U],F=_.start,W=_.count;for(let X=F,J=F+W;X<J;X+=3)p(e.getX(X+0),e.getX(X+1),e.getX(X+2))}let I=new Z,M=new Z,O=new Z,D=new Z;function N(U){O.fromBufferAttribute(s,U),D.copy(O);let E=a[U];I.copy(E),I.sub(O.multiplyScalar(O.dot(E))).normalize(),M.crossVectors(D,E);let F=M.dot(c[U])<0?-1:1;o.setXYZW(U,I.x,I.y,I.z,F)}for(let U=0,E=S.length;U<E;++U){let _=S[U],F=_.start,W=_.count;for(let X=F,J=F+W;X<J;X+=3)N(e.getX(X+0)),N(e.getX(X+1)),N(e.getX(X+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new en(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);let s=new Z,r=new Z,o=new Z,a=new Z,c=new Z,h=new Z,u=new Z,d=new Z;if(e)for(let f=0,m=e.count;f<m;f+=3){let l=e.getX(f+0),b=e.getX(f+1),v=e.getX(f+2);s.fromBufferAttribute(t,l),r.fromBufferAttribute(t,b),o.fromBufferAttribute(t,v),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(i,l),c.fromBufferAttribute(i,b),h.fromBufferAttribute(i,v),a.add(u),c.add(u),h.add(u),i.setXYZ(l,a.x,a.y,a.z),i.setXYZ(b,c.x,c.y,c.z),i.setXYZ(v,h.x,h.y,h.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Sn.fromBufferAttribute(e,t),Sn.normalize(),e.setXYZ(t,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function e(a,c){let h=a.array,u=a.itemSize,d=a.normalized,f=new h.constructor(c.length*u),m=0,l=0;for(let b=0,v=c.length;b<v;b++){a.isInterleavedBufferAttribute?m=c[b]*a.data.stride+a.offset:m=c[b]*u;for(let p=0;p<u;p++)f[l++]=h[m++]}return new en(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],h=e(c,i);t.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let c=[],h=r[a];for(let u=0,d=h.length;u<d;u++){let f=h[u],m=e(f,i);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let h=o[a];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let h=i[c];e.data.attributes[c]=h.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],u=[];for(let d=0,f=h.length;d<f;d++){let m=h[d];u.push(m.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(t))}let r=e.morphAttributes;for(let h in r){let u=[],d=r[h];for(let f=0,m=d.length;f<m;f++)u.push(d[f].clone(t));this.morphAttributes[h]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let h=0,u=o.length;h<u;h++){let d=o[h];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},bd=new Lt,$s=new Br,_a=new Ni,wd=new Z,ba=new Z,wa=new Z,Ma=new Z,Bl=new Z,Sa=new Z,Md=new Z,Ea=new Z,jt=class extends kn{constructor(e=new xn,t=new Mi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Sa.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let u=a[c],d=r[c];u!==0&&(Bl.fromBufferAttribute(d,e),o?Sa.addScaledVector(Bl,u):Sa.addScaledVector(Bl.sub(t),u))}t.add(Sa)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),_a.copy(i.boundingSphere),_a.applyMatrix4(r),$s.copy(e.ray).recast(e.near),!(_a.containsPoint($s.origin)===!1&&($s.intersectSphere(_a,wd)===null||$s.origin.distanceToSquared(wd)>(e.far-e.near)**2))&&(bd.copy(r).invert(),$s.copy(e.ray).applyMatrix4(bd),!(i.boundingBox!==null&&$s.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,$s)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let l=0,b=f.length;l<b;l++){let v=f[l],p=o[v.materialIndex],S=Math.max(v.start,m.start),I=Math.min(a.count,Math.min(v.start+v.count,m.start+m.count));for(let M=S,O=I;M<O;M+=3){let D=a.getX(M),N=a.getX(M+1),U=a.getX(M+2);s=Ta(this,p,e,i,h,u,d,D,N,U),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let l=Math.max(0,m.start),b=Math.min(a.count,m.start+m.count);for(let v=l,p=b;v<p;v+=3){let S=a.getX(v),I=a.getX(v+1),M=a.getX(v+2);s=Ta(this,o,e,i,h,u,d,S,I,M),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let l=0,b=f.length;l<b;l++){let v=f[l],p=o[v.materialIndex],S=Math.max(v.start,m.start),I=Math.min(c.count,Math.min(v.start+v.count,m.start+m.count));for(let M=S,O=I;M<O;M+=3){let D=M,N=M+1,U=M+2;s=Ta(this,p,e,i,h,u,d,D,N,U),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let l=Math.max(0,m.start),b=Math.min(c.count,m.start+m.count);for(let v=l,p=b;v<p;v+=3){let S=v,I=v+1,M=v+2;s=Ta(this,o,e,i,h,u,d,S,I,M),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}};function yp(n,e,t,i,s,r,o,a){let c;if(e.side===fn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===ui,a),c===null)return null;Ea.copy(a),Ea.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(Ea);return h<t.near||h>t.far?null:{distance:h,point:Ea.clone(),object:n}}function Ta(n,e,t,i,s,r,o,a,c,h){n.getVertexPosition(a,ba),n.getVertexPosition(c,wa),n.getVertexPosition(h,Ma);let u=yp(n,e,t,i,ba,wa,Ma,Md);if(u){let d=new Z;di.getBarycoord(Md,ba,wa,Ma,d),s&&(u.uv=di.getInterpolatedAttribute(s,a,c,h,d,new It)),r&&(u.uv1=di.getInterpolatedAttribute(r,a,c,h,d,new It)),o&&(u.normal=di.getInterpolatedAttribute(o,a,c,h,d,new Z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:h,normal:new Z,materialIndex:0};di.getNormal(ba,wa,Ma,f.normal),u.face=f,u.barycoord=d}return u}var Vr=class n extends xn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],h=[],u=[],d=[],f=0,m=0;l("z","y","x",-1,-1,i,t,e,o,r,0),l("z","y","x",1,-1,i,t,-e,o,r,1),l("x","z","y",1,1,e,i,t,s,o,2),l("x","z","y",1,-1,e,i,-t,s,o,3),l("x","y","z",1,-1,e,t,i,s,r,4),l("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new sn(h,3)),this.setAttribute("normal",new sn(u,3)),this.setAttribute("uv",new sn(d,2));function l(b,v,p,S,I,M,O,D,N,U,E){let _=M/N,F=O/U,W=M/2,X=O/2,J=D/2,ne=N+1,j=U+1,ue=0,K=0,Te=new Z;for(let Ce=0;Ce<j;Ce++){let Ue=Ce*F-X;for(let tt=0;tt<ne;tt++){let st=tt*_-W;Te[b]=st*S,Te[v]=Ue*I,Te[p]=J,h.push(Te.x,Te.y,Te.z),Te[b]=0,Te[v]=0,Te[p]=D>0?1:-1,u.push(Te.x,Te.y,Te.z),d.push(tt/N),d.push(1-Ce/U),ue+=1}}for(let Ce=0;Ce<U;Ce++)for(let Ue=0;Ue<N;Ue++){let tt=f+Ue+ne*Ce,st=f+Ue+ne*(Ce+1),fe=f+(Ue+1)+ne*(Ce+1),ye=f+(Ue+1)+ne*Ce;c.push(tt,st,ye),c.push(st,fe,ye),K+=6}a.addGroup(m,K,E),m+=K,f+=ue}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ur(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function qn(n){let e={};for(let t=0;t<n.length;t++){let i=ur(n[t]);for(let s in i)e[s]=i[s]}return e}function _p(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function yh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Dt.workingColorSpace}var Go={clone:ur,merge:qn},bp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pi=class extends Gi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bp,this.fragmentShader=wp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ur(e.uniforms),this.uniformsGroups=_p(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Mo=class extends kn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Lt,this.projectionMatrix=new Lt,this.projectionMatrixInverse=new Lt,this.coordinateSystem=Hi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ms=new Z,Sd=new It,Ed=new It,En=class extends Mo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Or*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Nr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Or*2*Math.atan(Math.tan(Nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ms.x,Ms.y).multiplyScalar(-e/Ms.z),Ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ms.x,Ms.y).multiplyScalar(-e/Ms.z)}getViewSize(e,t){return this.getViewBounds(e,Sd,Ed),t.subVectors(Ed,Sd)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Nr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/h,s*=o.width/c,i*=o.height/h}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Dr=-90,Ur=1,Xa=class extends kn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new En(Dr,Ur,e,t);s.layers=this.layers,this.add(s);let r=new En(Dr,Ur,e,t);r.layers=this.layers,this.add(r);let o=new En(Dr,Ur,e,t);o.layers=this.layers,this.add(o);let a=new En(Dr,Ur,e,t);a.layers=this.layers,this.add(a);let c=new En(Dr,Ur,e,t);c.layers=this.layers,this.add(c);let h=new En(Dr,Ur,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let h of t)this.remove(h);if(e===Hi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===vo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,h,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),l=e.xr.enabled;e.xr.enabled=!1;let b=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,h),i.texture.generateMipmaps=b,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(d,f,m),e.xr.enabled=l,i.texture.needsPMREMUpdate=!0}},So=class extends fi{constructor(e,t,i,s,r,o,a,c,h,u){e=e!==void 0?e:[],t=t!==void 0?t:ar,super(e,t,i,s,r,o,a,c,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qa=class extends wi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new So(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ui}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vr(5,5,5),r=new pi({name:"CubemapFromEquirect",uniforms:ur(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:fn,blending:ds});r.uniforms.tEquirect.value=t;let o=new jt(s,r),a=t.minFilter;return t.minFilter===Ls&&(t.minFilter=Ui),new Xa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}};var Ts=class extends kn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fi,this.environmentIntensity=1,this.environmentRotation=new Fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},$a=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Va,this.updateRanges=[],this.version=0,this.uuid=as()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=as()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=as()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ei=new Z,Oi=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)ei.fromBufferAttribute(this,t),ei.applyMatrix4(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ei.fromBufferAttribute(this,t),ei.applyNormalMatrix(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ei.fromBufferAttribute(this,t),ei.transformDirection(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Di(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ht(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Ht(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Di(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Di(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Di(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Di(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ht(t,this.array),i=Ht(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ht(t,this.array),i=Ht(i,this.array),s=Ht(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ht(t,this.array),i=Ht(i,this.array),s=Ht(s,this.array),r=Ht(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new en(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var zl=new Z,Mp=new Z,Sp=new At,si=class{constructor(e=new Z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=zl.subVectors(i,t).cross(Mp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(zl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Sp.getNormalMatrix(e),s=this.coplanarPoint(zl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ys=new Ni,Aa=new Z,Hr=class{constructor(e=new si,t=new si,i=new si,s=new si,r=new si,o=new si){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Hi){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],m=s[8],l=s[9],b=s[10],v=s[11],p=s[12],S=s[13],I=s[14],M=s[15];if(i[0].setComponents(c-r,f-h,v-m,M-p).normalize(),i[1].setComponents(c+r,f+h,v+m,M+p).normalize(),i[2].setComponents(c+o,f+u,v+l,M+S).normalize(),i[3].setComponents(c-o,f-u,v-l,M-S).normalize(),i[4].setComponents(c-a,f-d,v-b,M-I).normalize(),t===Hi)i[5].setComponents(c+a,f+d,v+b,M+I).normalize();else if(t===vo)i[5].setComponents(a,d,b,I).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ys.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ys)}intersectsSprite(e){return Ys.center.set(0,0,0),Ys.radius=.7071067811865476,Ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ys)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Aa.x=s.normal.x>0?e.max.x:e.min.x,Aa.y=s.normal.y>0?e.max.y:e.min.y,Aa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Aa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Gr=class extends Gi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new _t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ya=new Z,Za=new Z,Td=new Lt,fo=new Br,Ca=new Ni,Vl=new Z,Ad=new Z,Ja=class extends kn{constructor(e=new xn,t=new Gr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Ya.fromBufferAttribute(t,s-1),Za.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Ya.distanceTo(Za);e.setAttribute("lineDistance",new sn(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ca.copy(i.boundingSphere),Ca.applyMatrix4(s),Ca.radius+=r,e.ray.intersectsSphere(Ca)===!1)return;Td.copy(s).invert(),fo.copy(e.ray).applyMatrix4(Td);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,h=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let m=Math.max(0,o.start),l=Math.min(u.count,o.start+o.count);for(let b=m,v=l-1;b<v;b+=h){let p=u.getX(b),S=u.getX(b+1),I=Ra(this,e,fo,c,p,S);I&&t.push(I)}if(this.isLineLoop){let b=u.getX(l-1),v=u.getX(m),p=Ra(this,e,fo,c,b,v);p&&t.push(p)}}else{let m=Math.max(0,o.start),l=Math.min(f.count,o.start+o.count);for(let b=m,v=l-1;b<v;b+=h){let p=Ra(this,e,fo,c,b,b+1);p&&t.push(p)}if(this.isLineLoop){let b=Ra(this,e,fo,c,l-1,m);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ra(n,e,t,i,s,r){let o=n.geometry.attributes.position;if(Ya.fromBufferAttribute(o,s),Za.fromBufferAttribute(o,r),t.distanceSqToSegment(Ya,Za,Vl,Ad)>i)return;Vl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Vl);if(!(c<e.near||c>e.far))return{distance:c,point:Ad.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var Cd=new Z,Rd=new Z,Eo=class extends Ja{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Cd.fromBufferAttribute(t,s),Rd.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Cd.distanceTo(Rd);e.setAttribute("lineDistance",new sn(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Tn=class extends kn{constructor(){super(),this.isGroup=!0,this.type="Group"}};var To=class extends fi{constructor(e,t,i,s,r,o,a,c,h,u=Js){if(u!==Js&&u!==Qs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Js&&(i=ks),i===void 0&&u===Qs&&(i=lr),super(null,s,r,o,a,c,u,i,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:_i,this.minFilter=c!==void 0?c:_i,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var Ia=new Z,Pa=new Z,Hl=new Z,La=new di,tr=class extends xn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Nr*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,h=[0,0,0],u=["a","b","c"],d=new Array(3),f={},m=[];for(let l=0;l<c;l+=3){o?(h[0]=o.getX(l),h[1]=o.getX(l+1),h[2]=o.getX(l+2)):(h[0]=l,h[1]=l+1,h[2]=l+2);let{a:b,b:v,c:p}=La;if(b.fromBufferAttribute(a,h[0]),v.fromBufferAttribute(a,h[1]),p.fromBufferAttribute(a,h[2]),La.getNormal(Hl),d[0]=`${Math.round(b.x*s)},${Math.round(b.y*s)},${Math.round(b.z*s)}`,d[1]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,d[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let S=0;S<3;S++){let I=(S+1)%3,M=d[S],O=d[I],D=La[u[S]],N=La[u[I]],U=`${M}_${O}`,E=`${O}_${M}`;E in f&&f[E]?(Hl.dot(f[E].normal)<=r&&(m.push(D.x,D.y,D.z),m.push(N.x,N.y,N.z)),f[E]=null):U in f||(f[U]={index0:h[S],index1:h[I],normal:Hl.clone()})}}for(let l in f)if(f[l]){let{index0:b,index1:v}=f[l];Ia.fromBufferAttribute(a,b),Pa.fromBufferAttribute(a,v),m.push(Ia.x,Ia.y,Ia.z),m.push(Pa.x,Pa.y,Pa.z)}this.setAttribute("position",new sn(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var Bi=class n extends xn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),h=a+1,u=c+1,d=e/a,f=t/c,m=[],l=[],b=[],v=[];for(let p=0;p<u;p++){let S=p*f-o;for(let I=0;I<h;I++){let M=I*d-r;l.push(M,-S,0),b.push(0,0,1),v.push(I/a),v.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<a;S++){let I=S+h*p,M=S+h*(p+1),O=S+1+h*(p+1),D=S+1+h*p;m.push(I,M,D),m.push(M,O,D)}this.setIndex(m),this.setAttribute("position",new sn(l,3)),this.setAttribute("normal",new sn(b,3)),this.setAttribute("uv",new sn(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var nr=class n extends xn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),h=0,u=[],d=new Z,f=new Z,m=[],l=[],b=[],v=[];for(let p=0;p<=i;p++){let S=[],I=p/i,M=0;p===0&&o===0?M=.5/t:p===i&&c===Math.PI&&(M=-.5/t);for(let O=0;O<=t;O++){let D=O/t;d.x=-e*Math.cos(s+D*r)*Math.sin(o+I*a),d.y=e*Math.cos(o+I*a),d.z=e*Math.sin(s+D*r)*Math.sin(o+I*a),l.push(d.x,d.y,d.z),f.copy(d).normalize(),b.push(f.x,f.y,f.z),v.push(D+M,1-I),S.push(h++)}u.push(S)}for(let p=0;p<i;p++)for(let S=0;S<t;S++){let I=u[p][S+1],M=u[p][S],O=u[p+1][S],D=u[p+1][S+1];(p!==0||o>0)&&m.push(I,M,D),(p!==i-1||c<Math.PI)&&m.push(M,O,D)}this.setIndex(m),this.setAttribute("position",new sn(l,3)),this.setAttribute("normal",new sn(b,3)),this.setAttribute("uv",new sn(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ao=class extends xn{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,s=new Z,r=new Z;if(e.index!==null){let o=e.attributes.position,a=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let h=0,u=c.length;h<u;++h){let d=c[h],f=d.start,m=d.count;for(let l=f,b=f+m;l<b;l+=3)for(let v=0;v<3;v++){let p=a.getX(l+v),S=a.getX(l+(v+1)%3);s.fromBufferAttribute(o,p),r.fromBufferAttribute(o,S),Id(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{let o=e.attributes.position;for(let a=0,c=o.count/3;a<c;a++)for(let h=0;h<3;h++){let u=3*a+h,d=3*a+(h+1)%3;s.fromBufferAttribute(o,u),r.fromBufferAttribute(o,d),Id(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new sn(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Id(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)===!0||t.has(s)===!0?!1:(t.add(i),t.add(s),!0)}var As=class extends Gi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kc,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ir=class extends As{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new It(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Pt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new _t(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new _t(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new _t(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Co=class extends Gi{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kc,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};var Wr=class extends Gi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=du,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ka=class extends Gi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ka(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ep(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var sr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ja=class extends sr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wl,endingEnd:Wl}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xl:r=e,a=2*t-i;break;case ql:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Xl:o=e,c=2*i-t;break;case ql:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let h=(i-t)*.5,u=this.valueSize;this._weightPrev=h/(t-a),this._weightNext=h/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,h=c-a,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,m=this._weightNext,l=(i-t)/(s-t),b=l*l,v=b*l,p=-f*v+2*f*b-f*l,S=(1+f)*v+(-1.5-2*f)*b+(-.5+f)*l+1,I=(-1-m)*v+(1.5+m)*b+.5*l,M=m*v-m*b;for(let O=0;O!==a;++O)r[O]=p*o[u+O]+S*o[h+O]+I*o[c+O]+M*o[d+O];return r}},Qa=class extends sr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,h=c-a,u=(i-t)/(s-t),d=1-u;for(let f=0;f!==a;++f)r[f]=o[h+f]*d+o[c+f]*u;return r}},ec=class extends sr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Si=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ka(t,this.TimeBufferType),this.values=ka(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ka(e.times,Array),values:ka(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ja(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case mo:t=this.InterpolantFactoryMethodDiscrete;break;case za:t=this.InterpolantFactoryMethodLinear;break;case Ua:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mo;case this.InterpolantFactoryMethodLinear:return za;case this.InterpolantFactoryMethodSmooth:return Ua}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Ep(s))for(let a=0,c=s.length;a!==c;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ua,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,h=e[a],u=e[a+1];if(h!==u&&(a!==1||h!==e[0]))if(s)c=!0;else{let d=a*i,f=d-i,m=d+i;for(let l=0;l!==i;++l){let b=t[d+l];if(b!==t[f+l]||b!==t[m+l]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*i,f=o*i;for(let m=0;m!==i;++m)t[f+m]=t[d+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,h=0;h!==i;++h)t[c+h]=t[a+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Si.prototype.TimeBufferType=Float32Array;Si.prototype.ValueBufferType=Float32Array;Si.prototype.DefaultInterpolation=za;var Cs=class extends Si{constructor(e,t,i){super(e,t,i)}};Cs.prototype.ValueTypeName="bool";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=mo;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var tc=class extends Si{};tc.prototype.ValueTypeName="color";var nc=class extends Si{};nc.prototype.ValueTypeName="number";var ic=class extends sr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),h=e*a;for(let u=h+a;h!==u;h+=4)ti.slerpFlat(r,0,o,h-a,o,h,c);return r}},Ro=class extends Si{InterpolantFactoryMethodLinear(e){return new ic(this.times,this.values,this.getValueSize(),e)}};Ro.prototype.ValueTypeName="quaternion";Ro.prototype.InterpolantFactoryMethodSmooth=void 0;var Rs=class extends Si{constructor(e,t,i){super(e,t,i)}};Rs.prototype.ValueTypeName="string";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=mo;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var sc=class extends Si{};sc.prototype.ValueTypeName="vector";var rc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return h.push(u,d),this},this.removeHandler=function(u){let d=h.indexOf(u);return d!==-1&&h.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=h.length;d<f;d+=2){let m=h[d],l=h[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return l}return null}}},Tu=new rc,oc=class{constructor(e){this.manager=e!==void 0?e:Tu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};oc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Io=class extends kn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _t(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},rr=class extends Io{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _t(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Gl=new Lt,Pd=new Z,Ld=new Z,$l=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.map=null,this.mapPass=null,this.matrix=new Lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hr,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new Wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Pd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Pd),Ld.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ld),t.updateMatrixWorld(),Gl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Gl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var hs=class extends Mo{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Yl=class extends $l{constructor(){super(new hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Is=class extends Io{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kn.DEFAULT_UP),this.updateMatrix(),this.target=new kn,this.shadow=new Yl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Po=class extends xn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ac=class extends En{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var _h="\\[\\]\\.:\\/",Tp=new RegExp("["+_h+"]","g"),bh="[^"+_h+"]",Ap="[^"+_h.replace("\\.","")+"]",Cp=/((?:WC+[\/:])*)/.source.replace("WC",bh),Rp=/(WCOD+)?/.source.replace("WCOD",Ap),Ip=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bh),Pp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bh),Lp=new RegExp("^"+Cp+Rp+Ip+Pp+"$"),kp=["material","materials","bones","map"],Zl=class{constructor(e,t,i){let s=i||Qt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Qt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Tp,"")}static parseTrackName(e){let t=Lp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);kp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===h){h=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let o=e[s];if(o===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qt.Composite=Zl;Qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Qt.prototype.GetterByBindingType=[Qt.prototype._getValue_direct,Qt.prototype._getValue_array,Qt.prototype._getValue_arrayElement,Qt.prototype._getValue_toArray];Qt.prototype.SetterByBindingTypeAndVersioning=[[Qt.prototype._setValue_direct,Qt.prototype._setValue_direct_setNeedsUpdate,Qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_array,Qt.prototype._setValue_array_setNeedsUpdate,Qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_arrayElement,Qt.prototype._setValue_arrayElement_setNeedsUpdate,Qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_fromArray,Qt.prototype._setValue_fromArray_setNeedsUpdate,Qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Z0=new Float32Array(1);var Ps=class extends $a{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var kd=new Lt,or=class{constructor(e,t,i=0,s=1/0){this.ray=new Br(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new zr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return kd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(kd),this}intersectObject(e,t=!0,i=[]){return Jl(e,this,i,t),i.sort(Dd),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Jl(e[s],this,i,t);return i.sort(Dd),i}};function Dd(n,e){return n.distance-e.distance}function Jl(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Jl(r[o],e,t,!0)}}var Ud=new Z,Da=new Z,Lo=class{constructor(e=new Z,t=new Z){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Ud.subVectors(e,this.start),Da.subVectors(this.end,this.start);let i=Da.dot(Da),r=Da.dot(Ud)/i;return t&&(r=Pt(r,0,1)),r}closestPointToPoint(e,t,i){let s=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(s).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function wh(n,e,t,i){let s=Dp(i);switch(t){case ah:return n*e;case lh:return n*e;case hh:return n*e*2;case dh:return n*e/s.components*s.byteLength;case wc:return n*e/s.components*s.byteLength;case uh:return n*e*2/s.components*s.byteLength;case Mc:return n*e*2/s.components*s.byteLength;case ch:return n*e*3/s.components*s.byteLength;case Ti:return n*e*4/s.components*s.byteLength;case Sc:return n*e*4/s.components*s.byteLength;case Uo:case No:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Fo:case Oo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Tc:case Cc:return Math.max(n,16)*Math.max(e,8)/4;case Ec:case Ac:return Math.max(n,8)*Math.max(e,8)/2;case Rc:case Ic:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Pc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Lc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case kc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Dc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Nc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Fc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Bc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case zc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Hc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Gc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Wc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Xc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Bo:case qc:case $c:return Math.ceil(n/4)*Math.ceil(e/4)*16;case fh:case Yc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Zc:case Jc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Dp(n){switch(n){case Xi:case sh:return{byteLength:1,components:1};case $r:case rh:case Yr:return{byteLength:2,components:1};case _c:case bc:return{byteLength:2,components:4};case ks:case yc:case Ei:return{byteLength:4,components:1};case oh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:cc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=cc);function Ju(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Up(n){let e=new WeakMap;function t(a,c){let h=a.array,u=a.usage,d=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,u),a.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,h){let u=c.array,d=c.updateRanges;if(n.bindBuffer(h,a),d.length===0)n.bufferSubData(h,0,u);else{d.sort((m,l)=>m.start-l.start);let f=0;for(let m=1;m<d.length;m++){let l=d[f],b=d[m];b.start<=l.start+l.count+1?l.count=Math.max(l.count,b.start+b.count-l.start):(++f,d[f]=b)}d.length=f+1;for(let m=0,l=d.length;m<l;m++){let b=d[m];n.bufferSubData(h,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=e.get(a);if(h===void 0)e.set(a,t(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,a,c),h.version=a.version}}return{get:s,remove:r,update:o}}var Np=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fp=`#ifdef USE_ALPHAHASH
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
#endif`,Op=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hp=`#ifdef USE_AOMAP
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
#endif`,Gp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wp=`#ifdef USE_BATCHING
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
#endif`,Xp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$p=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zp=`#ifdef USE_IRIDESCENCE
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
#endif`,Jp=`#ifdef USE_BUMPMAP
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
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,nm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,im=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,sm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,rm=`#define PI 3.141592653589793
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
} // validated`,om=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,am=`vec3 transformedNormal = objectNormal;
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
#endif`,cm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,um="gl_FragColor = linearToOutputTexel( gl_FragColor );",fm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,gm=`#ifdef USE_ENVMAP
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
#endif`,vm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xm=`#ifdef USE_ENVMAP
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
#endif`,ym=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_m=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mm=`#ifdef USE_GRADIENTMAP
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
}`,Sm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Em=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Am=`uniform bool receiveShadow;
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
#endif`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Rm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,km=`PhysicalMaterial material;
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
#endif`,Dm=`struct PhysicalMaterial {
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
}`,Um=`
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
#endif`,Nm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Om=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xm=`#if defined( USE_POINTS_UV )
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
#endif`,qm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$m=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ym=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Km=`#ifdef USE_MORPHTARGETS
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
#endif`,jm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,eg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ig=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,sg=`#ifdef USE_NORMALMAP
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
#endif`,rg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,og=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ag=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ug=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_g=`float getShadowMask() {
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
}`,bg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wg=`#ifdef USE_SKINNING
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
#endif`,Mg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sg=`#ifdef USE_SKINNING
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
#endif`,Eg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ag=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rg=`#ifdef USE_TRANSMISSION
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
#endif`,Ig=`#ifdef USE_TRANSMISSION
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
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ug=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ng=`uniform sampler2D t2D;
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
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Og=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vg=`#include <common>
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
}`,Hg=`#if DEPTH_PACKING == 3200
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
}`,Gg=`#define DISTANCE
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
}`,Wg=`#define DISTANCE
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
}`,Xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$g=`uniform float scale;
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
}`,Yg=`uniform vec3 diffuse;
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
}`,Zg=`#include <common>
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
}`,Jg=`uniform vec3 diffuse;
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
}`,Kg=`#define LAMBERT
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
}`,jg=`#define LAMBERT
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
}`,Qg=`#define MATCAP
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
}`,ev=`#define MATCAP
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
}`,tv=`#define NORMAL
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
}`,nv=`#define NORMAL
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
}`,iv=`#define PHONG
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
}`,sv=`#define PHONG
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
}`,rv=`#define STANDARD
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
}`,ov=`#define STANDARD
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
}`,av=`#define TOON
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
}`,cv=`#define TOON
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
}`,lv=`uniform float size;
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
}`,hv=`uniform vec3 diffuse;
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
}`,dv=`#include <common>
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
}`,uv=`uniform vec3 color;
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
}`,fv=`uniform float rotation;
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
}`,pv=`uniform vec3 diffuse;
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
}`,Rt={alphahash_fragment:Np,alphahash_pars_fragment:Fp,alphamap_fragment:Op,alphamap_pars_fragment:Bp,alphatest_fragment:zp,alphatest_pars_fragment:Vp,aomap_fragment:Hp,aomap_pars_fragment:Gp,batching_pars_vertex:Wp,batching_vertex:Xp,begin_vertex:qp,beginnormal_vertex:$p,bsdfs:Yp,iridescence_fragment:Zp,bumpmap_pars_fragment:Jp,clipping_planes_fragment:Kp,clipping_planes_pars_fragment:jp,clipping_planes_pars_vertex:Qp,clipping_planes_vertex:em,color_fragment:tm,color_pars_fragment:nm,color_pars_vertex:im,color_vertex:sm,common:rm,cube_uv_reflection_fragment:om,defaultnormal_vertex:am,displacementmap_pars_vertex:cm,displacementmap_vertex:lm,emissivemap_fragment:hm,emissivemap_pars_fragment:dm,colorspace_fragment:um,colorspace_pars_fragment:fm,envmap_fragment:pm,envmap_common_pars_fragment:mm,envmap_pars_fragment:gm,envmap_pars_vertex:vm,envmap_physical_pars_fragment:Cm,envmap_vertex:xm,fog_vertex:ym,fog_pars_vertex:_m,fog_fragment:bm,fog_pars_fragment:wm,gradientmap_pars_fragment:Mm,lightmap_pars_fragment:Sm,lights_lambert_fragment:Em,lights_lambert_pars_fragment:Tm,lights_pars_begin:Am,lights_toon_fragment:Rm,lights_toon_pars_fragment:Im,lights_phong_fragment:Pm,lights_phong_pars_fragment:Lm,lights_physical_fragment:km,lights_physical_pars_fragment:Dm,lights_fragment_begin:Um,lights_fragment_maps:Nm,lights_fragment_end:Fm,logdepthbuf_fragment:Om,logdepthbuf_pars_fragment:Bm,logdepthbuf_pars_vertex:zm,logdepthbuf_vertex:Vm,map_fragment:Hm,map_pars_fragment:Gm,map_particle_fragment:Wm,map_particle_pars_fragment:Xm,metalnessmap_fragment:qm,metalnessmap_pars_fragment:$m,morphinstance_vertex:Ym,morphcolor_vertex:Zm,morphnormal_vertex:Jm,morphtarget_pars_vertex:Km,morphtarget_vertex:jm,normal_fragment_begin:Qm,normal_fragment_maps:eg,normal_pars_fragment:tg,normal_pars_vertex:ng,normal_vertex:ig,normalmap_pars_fragment:sg,clearcoat_normal_fragment_begin:rg,clearcoat_normal_fragment_maps:og,clearcoat_pars_fragment:ag,iridescence_pars_fragment:cg,opaque_fragment:lg,packing:hg,premultiplied_alpha_fragment:dg,project_vertex:ug,dithering_fragment:fg,dithering_pars_fragment:pg,roughnessmap_fragment:mg,roughnessmap_pars_fragment:gg,shadowmap_pars_fragment:vg,shadowmap_pars_vertex:xg,shadowmap_vertex:yg,shadowmask_pars_fragment:_g,skinbase_vertex:bg,skinning_pars_vertex:wg,skinning_vertex:Mg,skinnormal_vertex:Sg,specularmap_fragment:Eg,specularmap_pars_fragment:Tg,tonemapping_fragment:Ag,tonemapping_pars_fragment:Cg,transmission_fragment:Rg,transmission_pars_fragment:Ig,uv_pars_fragment:Pg,uv_pars_vertex:Lg,uv_vertex:kg,worldpos_vertex:Dg,background_vert:Ug,background_frag:Ng,backgroundCube_vert:Fg,backgroundCube_frag:Og,cube_vert:Bg,cube_frag:zg,depth_vert:Vg,depth_frag:Hg,distanceRGBA_vert:Gg,distanceRGBA_frag:Wg,equirect_vert:Xg,equirect_frag:qg,linedashed_vert:$g,linedashed_frag:Yg,meshbasic_vert:Zg,meshbasic_frag:Jg,meshlambert_vert:Kg,meshlambert_frag:jg,meshmatcap_vert:Qg,meshmatcap_frag:ev,meshnormal_vert:tv,meshnormal_frag:nv,meshphong_vert:iv,meshphong_frag:sv,meshphysical_vert:rv,meshphysical_frag:ov,meshtoon_vert:av,meshtoon_frag:cv,points_vert:lv,points_frag:hv,shadow_vert:dv,shadow_frag:uv,sprite_vert:fv,sprite_frag:pv},qe={common:{diffuse:{value:new _t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new At}},envmap:{envMap:{value:null},envMapRotation:{value:new At},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new At}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new At}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new At},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new At},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new At},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new At}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new At}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new At}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0},uvTransform:{value:new At}},sprite:{diffuse:{value:new _t(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}}},ni={basic:{uniforms:qn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:Rt.meshbasic_vert,fragmentShader:Rt.meshbasic_frag},lambert:{uniforms:qn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new _t(0)}}]),vertexShader:Rt.meshlambert_vert,fragmentShader:Rt.meshlambert_frag},phong:{uniforms:qn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new _t(0)},specular:{value:new _t(1118481)},shininess:{value:30}}]),vertexShader:Rt.meshphong_vert,fragmentShader:Rt.meshphong_frag},standard:{uniforms:qn([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new _t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Rt.meshphysical_vert,fragmentShader:Rt.meshphysical_frag},toon:{uniforms:qn([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new _t(0)}}]),vertexShader:Rt.meshtoon_vert,fragmentShader:Rt.meshtoon_frag},matcap:{uniforms:qn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:Rt.meshmatcap_vert,fragmentShader:Rt.meshmatcap_frag},points:{uniforms:qn([qe.points,qe.fog]),vertexShader:Rt.points_vert,fragmentShader:Rt.points_frag},dashed:{uniforms:qn([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Rt.linedashed_vert,fragmentShader:Rt.linedashed_frag},depth:{uniforms:qn([qe.common,qe.displacementmap]),vertexShader:Rt.depth_vert,fragmentShader:Rt.depth_frag},normal:{uniforms:qn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:Rt.meshnormal_vert,fragmentShader:Rt.meshnormal_frag},sprite:{uniforms:qn([qe.sprite,qe.fog]),vertexShader:Rt.sprite_vert,fragmentShader:Rt.sprite_frag},background:{uniforms:{uvTransform:{value:new At},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Rt.background_vert,fragmentShader:Rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new At}},vertexShader:Rt.backgroundCube_vert,fragmentShader:Rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Rt.cube_vert,fragmentShader:Rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Rt.equirect_vert,fragmentShader:Rt.equirect_frag},distanceRGBA:{uniforms:qn([qe.common,qe.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Rt.distanceRGBA_vert,fragmentShader:Rt.distanceRGBA_frag},shadow:{uniforms:qn([qe.lights,qe.fog,{color:{value:new _t(0)},opacity:{value:1}}]),vertexShader:Rt.shadow_vert,fragmentShader:Rt.shadow_frag}};ni.physical={uniforms:qn([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new At},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new At},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new At},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new At},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new At},sheen:{value:0},sheenColor:{value:new _t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new At},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new At},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new At},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new At},attenuationDistance:{value:0},attenuationColor:{value:new _t(0)},specularColor:{value:new _t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new At},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new At},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new At}}]),vertexShader:Rt.meshphysical_vert,fragmentShader:Rt.meshphysical_frag};var jc={r:0,b:0,g:0},fr=new Fi,mv=new Lt;function gv(n,e,t,i,s,r,o){let a=new _t(0),c=r===!0?0:1,h,u,d=null,f=0,m=null;function l(I){let M=I.isScene===!0?I.background:null;return M&&M.isTexture&&(M=(I.backgroundBlurriness>0?t:e).get(M)),M}function b(I){let M=!1,O=l(I);O===null?p(a,c):O&&O.isColor&&(p(O,1),M=!0);let D=n.xr.getEnvironmentBlendMode();D==="additive"?i.buffers.color.setClear(0,0,0,1,o):D==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(I,M){let O=l(M);O&&(O.isCubeTexture||O.mapping===ko)?(u===void 0&&(u=new jt(new Vr(1,1,1),new pi({name:"BackgroundCubeMaterial",uniforms:ur(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(D,N,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),fr.copy(M.backgroundRotation),fr.x*=-1,fr.y*=-1,fr.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(fr.y*=-1,fr.z*=-1),u.material.uniforms.envMap.value=O,u.material.uniforms.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(mv.makeRotationFromEuler(fr)),u.material.toneMapped=Dt.getTransfer(O.colorSpace)!==Gt,(d!==O||f!==O.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,d=O,f=O.version,m=n.toneMapping),u.layers.enableAll(),I.unshift(u,u.geometry,u.material,0,0,null)):O&&O.isTexture&&(h===void 0&&(h=new jt(new Bi(2,2),new pi({name:"BackgroundMaterial",uniforms:ur(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=O,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.toneMapped=Dt.getTransfer(O.colorSpace)!==Gt,O.matrixAutoUpdate===!0&&O.updateMatrix(),h.material.uniforms.uvTransform.value.copy(O.matrix),(d!==O||f!==O.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,d=O,f=O.version,m=n.toneMapping),h.layers.enableAll(),I.unshift(h,h.geometry,h.material,0,0,null))}function p(I,M){I.getRGB(jc,yh(n)),i.buffers.color.setClear(jc.r,jc.g,jc.b,M,o)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),h!==void 0&&(h.geometry.dispose(),h.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(I,M=1){a.set(I),c=M,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(I){c=I,p(a,c)},render:b,addToRenderList:v,dispose:S}}function vv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(_,F,W,X,J){let ne=!1,j=d(X,W,F);r!==j&&(r=j,h(r.object)),ne=m(_,X,W,J),ne&&l(_,X,W,J),J!==null&&e.update(J,n.ELEMENT_ARRAY_BUFFER),(ne||o)&&(o=!1,M(_,F,W,X),J!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(J).buffer))}function c(){return n.createVertexArray()}function h(_){return n.bindVertexArray(_)}function u(_){return n.deleteVertexArray(_)}function d(_,F,W){let X=W.wireframe===!0,J=i[_.id];J===void 0&&(J={},i[_.id]=J);let ne=J[F.id];ne===void 0&&(ne={},J[F.id]=ne);let j=ne[X];return j===void 0&&(j=f(c()),ne[X]=j),j}function f(_){let F=[],W=[],X=[];for(let J=0;J<t;J++)F[J]=0,W[J]=0,X[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:W,attributeDivisors:X,object:_,attributes:{},index:null}}function m(_,F,W,X){let J=r.attributes,ne=F.attributes,j=0,ue=W.getAttributes();for(let K in ue)if(ue[K].location>=0){let Ce=J[K],Ue=ne[K];if(Ue===void 0&&(K==="instanceMatrix"&&_.instanceMatrix&&(Ue=_.instanceMatrix),K==="instanceColor"&&_.instanceColor&&(Ue=_.instanceColor)),Ce===void 0||Ce.attribute!==Ue||Ue&&Ce.data!==Ue.data)return!0;j++}return r.attributesNum!==j||r.index!==X}function l(_,F,W,X){let J={},ne=F.attributes,j=0,ue=W.getAttributes();for(let K in ue)if(ue[K].location>=0){let Ce=ne[K];Ce===void 0&&(K==="instanceMatrix"&&_.instanceMatrix&&(Ce=_.instanceMatrix),K==="instanceColor"&&_.instanceColor&&(Ce=_.instanceColor));let Ue={};Ue.attribute=Ce,Ce&&Ce.data&&(Ue.data=Ce.data),J[K]=Ue,j++}r.attributes=J,r.attributesNum=j,r.index=X}function b(){let _=r.newAttributes;for(let F=0,W=_.length;F<W;F++)_[F]=0}function v(_){p(_,0)}function p(_,F){let W=r.newAttributes,X=r.enabledAttributes,J=r.attributeDivisors;W[_]=1,X[_]===0&&(n.enableVertexAttribArray(_),X[_]=1),J[_]!==F&&(n.vertexAttribDivisor(_,F),J[_]=F)}function S(){let _=r.newAttributes,F=r.enabledAttributes;for(let W=0,X=F.length;W<X;W++)F[W]!==_[W]&&(n.disableVertexAttribArray(W),F[W]=0)}function I(_,F,W,X,J,ne,j){j===!0?n.vertexAttribIPointer(_,F,W,J,ne):n.vertexAttribPointer(_,F,W,X,J,ne)}function M(_,F,W,X){b();let J=X.attributes,ne=W.getAttributes(),j=F.defaultAttributeValues;for(let ue in ne){let K=ne[ue];if(K.location>=0){let Te=J[ue];if(Te===void 0&&(ue==="instanceMatrix"&&_.instanceMatrix&&(Te=_.instanceMatrix),ue==="instanceColor"&&_.instanceColor&&(Te=_.instanceColor)),Te!==void 0){let Ce=Te.normalized,Ue=Te.itemSize,tt=e.get(Te);if(tt===void 0)continue;let st=tt.buffer,fe=tt.type,ye=tt.bytesPerElement,Ie=fe===n.INT||fe===n.UNSIGNED_INT||Te.gpuType===yc;if(Te.isInterleavedBufferAttribute){let De=Te.data,ot=De.stride,Ke=Te.offset;if(De.isInstancedInterleavedBuffer){for(let nt=0;nt<K.locationSize;nt++)p(K.location+nt,De.meshPerAttribute);_.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=De.meshPerAttribute*De.count)}else for(let nt=0;nt<K.locationSize;nt++)v(K.location+nt);n.bindBuffer(n.ARRAY_BUFFER,st);for(let nt=0;nt<K.locationSize;nt++)I(K.location+nt,Ue/K.locationSize,fe,Ce,ot*ye,(Ke+Ue/K.locationSize*nt)*ye,Ie)}else{if(Te.isInstancedBufferAttribute){for(let De=0;De<K.locationSize;De++)p(K.location+De,Te.meshPerAttribute);_.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let De=0;De<K.locationSize;De++)v(K.location+De);n.bindBuffer(n.ARRAY_BUFFER,st);for(let De=0;De<K.locationSize;De++)I(K.location+De,Ue/K.locationSize,fe,Ce,Ue*ye,Ue/K.locationSize*De*ye,Ie)}}else if(j!==void 0){let Ce=j[ue];if(Ce!==void 0)switch(Ce.length){case 2:n.vertexAttrib2fv(K.location,Ce);break;case 3:n.vertexAttrib3fv(K.location,Ce);break;case 4:n.vertexAttrib4fv(K.location,Ce);break;default:n.vertexAttrib1fv(K.location,Ce)}}}}S()}function O(){U();for(let _ in i){let F=i[_];for(let W in F){let X=F[W];for(let J in X)u(X[J].object),delete X[J];delete F[W]}delete i[_]}}function D(_){if(i[_.id]===void 0)return;let F=i[_.id];for(let W in F){let X=F[W];for(let J in X)u(X[J].object),delete X[J];delete F[W]}delete i[_.id]}function N(_){for(let F in i){let W=i[F];if(W[_.id]===void 0)continue;let X=W[_.id];for(let J in X)u(X[J].object),delete X[J];delete W[_.id]}}function U(){E(),o=!0,r!==s&&(r=s,h(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:E,dispose:O,releaseStatesOfGeometry:D,releaseStatesOfProgram:N,initAttributes:b,enableAttribute:v,disableUnusedAttributes:S}}function xv(n,e,t){let i;function s(h){i=h}function r(h,u){n.drawArrays(i,h,u),t.update(u,i,1)}function o(h,u,d){d!==0&&(n.drawArraysInstanced(i,h,u,d),t.update(u,i,d))}function a(h,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,u,0,d);let m=0;for(let l=0;l<d;l++)m+=u[l];t.update(m,i,1)}function c(h,u,d,f){if(d===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let l=0;l<h.length;l++)o(h[l],u[l],f[l]);else{m.multiDrawArraysInstancedWEBGL(i,h,0,u,0,f,0,d);let l=0;for(let b=0;b<d;b++)l+=u[b]*f[b];t.update(l,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function yv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let N=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(N){return!(N!==Ti&&i.convert(N)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(N){let U=N===Yr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(N!==Xi&&i.convert(N)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==Ei&&!U)}function c(N){if(N==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",u=c(h);u!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let d=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),l=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),I=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),O=l>0,D=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:l,maxTextureSize:b,maxCubemapSize:v,maxAttributes:p,maxVertexUniforms:S,maxVaryings:I,maxFragmentUniforms:M,vertexTextures:O,maxSamples:D}}function _v(n){let e=this,t=null,i=0,s=!1,r=!1,o=new si,a=new At,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let m=d.length!==0||f||i!==0||s;return s=f,i=d.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,m){let l=d.clippingPlanes,b=d.clipIntersection,v=d.clipShadows,p=n.get(d);if(!s||l===null||l.length===0||r&&!v)r?u(null):h();else{let S=r?0:i,I=S*4,M=p.clippingState||null;c.value=M,M=u(l,f,I,m);for(let O=0;O!==I;++O)M[O]=t[O];p.clippingState=M,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=S}};function h(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,f,m,l){let b=d!==null?d.length:0,v=null;if(b!==0){if(v=c.value,l!==!0||v===null){let p=m+b*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(v===null||v.length<p)&&(v=new Float32Array(p));for(let I=0,M=m;I!==b;++I,M+=4)o.copy(d[I]).applyMatrix4(S,a),o.normal.toArray(v,M),v[M+3]=o.constant}c.value=v,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,v}}function bv(n){let e=new WeakMap;function t(o,a){return a===gc?o.mapping=ar:a===vc&&(o.mapping=cr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===gc||a===vc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let h=new qa(c.height);return h.fromEquirectangularTexture(n,o),e.set(o,h),o.addEventListener("dispose",s),t(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Jr=4,Au=[.125,.215,.35,.446,.526,.582],gr=20,Mh=new hs,Cu=new _t,Sh=null,Eh=0,Th=0,Ah=!1,mr=(1+Math.sqrt(5))/2,Zr=1/mr,Ru=[new Z(-mr,Zr,0),new Z(mr,Zr,0),new Z(-Zr,0,mr),new Z(Zr,0,mr),new Z(0,mr,-Zr),new Z(0,mr,Zr),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)],Ds=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Sh=this._renderer.getRenderTarget(),Eh=this._renderer.getActiveCubeFace(),Th=this._renderer.getActiveMipmapLevel(),Ah=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Sh,Eh,Th),this._renderer.xr.enabled=Ah,e.scissorTest=!1,Qc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ar||e.mapping===cr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Sh=this._renderer.getRenderTarget(),Eh=this._renderer.getActiveCubeFace(),Th=this._renderer.getActiveMipmapLevel(),Ah=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ui,minFilter:Ui,generateMipmaps:!1,type:Yr,format:Ti,colorSpace:bi,depthBuffer:!1},s=Iu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Iu(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wv(r)),this._blurMaterial=Mv(r,e,t)}return s}_compileMaterial(e){let t=new jt(this._lodPlanes[0],e);this._renderer.compile(t,Mh)}_sceneToCubeUV(e,t,i,s){let a=new En(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Cu),u.toneMapping=mi,u.autoClear=!1;let m=new Mi({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),l=new jt(new Vr,m),b=!1,v=e.background;v?v.isColor&&(m.color.copy(v),e.background=null,b=!0):(m.color.copy(Cu),b=!0);for(let p=0;p<6;p++){let S=p%3;S===0?(a.up.set(0,c[p],0),a.lookAt(h[p],0,0)):S===1?(a.up.set(0,0,c[p]),a.lookAt(0,h[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,h[p]));let I=this._cubeSize;Qc(s,S*I,p>2?I:0,I,I),u.setRenderTarget(s),b&&u.render(l,a),u.render(e,a)}l.geometry.dispose(),l.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=v}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===ar||e.mapping===cr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new jt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Qc(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Mh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ru[(s-r-1)%Ru.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new jt(this._lodPlanes[s],h),f=h.uniforms,m=this._sizeLods[i]-1,l=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*gr-1),b=r/l,v=isFinite(r)?1+Math.floor(u*b):gr;v>gr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${gr}`);let p=[],S=0;for(let N=0;N<gr;++N){let U=N/b,E=Math.exp(-U*U/2);p.push(E),N===0?S+=E:N<v&&(S+=2*E)}for(let N=0;N<p.length;N++)p[N]=p[N]/S;f.envMap.value=e.texture,f.samples.value=v,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:I}=this;f.dTheta.value=l,f.mipInt.value=I-i;let M=this._sizeLods[s],O=3*M*(s>I-Jr?s-I+Jr:0),D=4*(this._cubeSize-M);Qc(t,O,D,3*M,2*M),c.setRenderTarget(t),c.render(d,Mh)}};function wv(n){let e=[],t=[],i=[],s=n,r=n-Jr+1+Au.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-Jr?c=Au[o-n+Jr-1]:o===0&&(c=0),i.push(c);let h=1/(a-2),u=-h,d=1+h,f=[u,u,d,u,d,d,u,u,d,d,u,d],m=6,l=6,b=3,v=2,p=1,S=new Float32Array(b*l*m),I=new Float32Array(v*l*m),M=new Float32Array(p*l*m);for(let D=0;D<m;D++){let N=D%3*2/3-1,U=D>2?0:-1,E=[N,U,0,N+2/3,U,0,N+2/3,U+1,0,N,U,0,N+2/3,U+1,0,N,U+1,0];S.set(E,b*l*D),I.set(f,v*l*D);let _=[D,D,D,D,D,D];M.set(_,p*l*D)}let O=new xn;O.setAttribute("position",new en(S,b)),O.setAttribute("uv",new en(I,v)),O.setAttribute("faceIndex",new en(M,p)),e.push(O),s>Jr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Iu(n,e,t){let i=new wi(n,e,t);return i.texture.mapping=ko,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Qc(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Mv(n,e,t){let i=new Float32Array(gr),s=new Z(0,1,0);return new pi({name:"SphericalGaussianBlur",defines:{n:gr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Fh(),fragmentShader:`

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
		`,blending:ds,depthTest:!1,depthWrite:!1})}function Pu(){return new pi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fh(),fragmentShader:`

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
		`,blending:ds,depthTest:!1,depthWrite:!1})}function Lu(){return new pi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ds,depthTest:!1,depthWrite:!1})}function Fh(){return`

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
	`}function Sv(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,h=c===gc||c===vc,u=c===ar||c===cr;if(h||u){let d=e.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Ds(n)),d=h?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let m=a.image;return h&&m&&m.height>0||u&&m&&s(m)?(t===null&&(t=new Ds(n)),d=h?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0,h=6;for(let u=0;u<h;u++)a[u]!==void 0&&c++;return c===h}function r(a){let c=a.target;c.removeEventListener("dispose",r);let h=e.get(c);h!==void 0&&(e.delete(c),h.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Ev(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&dr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Tv(n,e,t,i){let s={},r=new WeakMap;function o(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let l in f.attributes)e.remove(f.attributes[l]);f.removeEventListener("dispose",o),delete s[f.id];let m=r.get(f);m&&(e.remove(m),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(d){let f=d.attributes;for(let m in f)e.update(f[m],n.ARRAY_BUFFER)}function h(d){let f=[],m=d.index,l=d.attributes.position,b=0;if(m!==null){let S=m.array;b=m.version;for(let I=0,M=S.length;I<M;I+=3){let O=S[I+0],D=S[I+1],N=S[I+2];f.push(O,D,D,N,N,O)}}else if(l!==void 0){let S=l.array;b=l.version;for(let I=0,M=S.length/3-1;I<M;I+=3){let O=I+0,D=I+1,N=I+2;f.push(O,D,D,N,N,O)}}else return;let v=new(xh(f)?wo:bo)(f,1);v.version=b;let p=r.get(d);p&&e.remove(p),r.set(d,v)}function u(d){let f=r.get(d);if(f){let m=d.index;m!==null&&f.version<m.version&&h(d)}else h(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function Av(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,m){n.drawElements(i,m,r,f*o),t.update(m,i,1)}function h(f,m,l){l!==0&&(n.drawElementsInstanced(i,m,r,f*o,l),t.update(m,i,l))}function u(f,m,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,f,0,l);let v=0;for(let p=0;p<l;p++)v+=m[p];t.update(v,i,1)}function d(f,m,l,b){if(l===0)return;let v=e.get("WEBGL_multi_draw");if(v===null)for(let p=0;p<f.length;p++)h(f[p]/o,m[p],b[p]);else{v.multiDrawElementsInstancedWEBGL(i,m,0,r,f,0,b,0,l);let p=0;for(let S=0;S<l;S++)p+=m[S]*b[S];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=h,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Cv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Rv(n,e,t){let i=new WeakMap,s=new Wt;function r(o,a,c){let h=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==d){let E=function(){N.dispose(),i.delete(a),a.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();let m=a.morphAttributes.position!==void 0,l=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],I=0;m===!0&&(I=1),l===!0&&(I=2),b===!0&&(I=3);let M=a.attributes.position.count*I,O=1;M>e.maxTextureSize&&(O=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let D=new Float32Array(M*O*4*d),N=new _o(D,M,O,d);N.type=Ei,N.needsUpdate=!0;let U=I*4;for(let _=0;_<d;_++){let F=v[_],W=p[_],X=S[_],J=M*O*4*_;for(let ne=0;ne<F.count;ne++){let j=ne*U;m===!0&&(s.fromBufferAttribute(F,ne),D[J+j+0]=s.x,D[J+j+1]=s.y,D[J+j+2]=s.z,D[J+j+3]=0),l===!0&&(s.fromBufferAttribute(W,ne),D[J+j+4]=s.x,D[J+j+5]=s.y,D[J+j+6]=s.z,D[J+j+7]=0),b===!0&&(s.fromBufferAttribute(X,ne),D[J+j+8]=s.x,D[J+j+9]=s.y,D[J+j+10]=s.z,D[J+j+11]=X.itemSize===4?s.w:1)}}f={count:d,texture:N,size:new It(M,O)},i.set(a,f),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let b=0;b<h.length;b++)m+=h[b];let l=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",l),c.getUniforms().setValue(n,"morphTargetInfluences",h)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Iv(n,e,t,i){let s=new WeakMap;function r(c){let h=i.render.frame,u=c.geometry,d=e.get(c,u);if(s.get(d)!==h&&(e.update(d),s.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return d}function o(){s=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}var Ku=new fi,ku=new To(1,1),ju=new _o,Qu=new Wa,ef=new So,Du=[],Uu=[],Nu=new Float32Array(16),Fu=new Float32Array(9),Ou=new Float32Array(4);function Qr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Du[s];if(r===void 0&&(r=new Float32Array(s),Du[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function yn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function _n(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function tl(n,e){let t=Uu[e];t===void 0&&(t=new Int32Array(e),Uu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Pv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Lv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;n.uniform2fv(this.addr,e),_n(t,e)}}function kv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yn(t,e))return;n.uniform3fv(this.addr,e),_n(t,e)}}function Dv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;n.uniform4fv(this.addr,e),_n(t,e)}}function Uv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(yn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),_n(t,e)}else{if(yn(t,i))return;Ou.set(i),n.uniformMatrix2fv(this.addr,!1,Ou),_n(t,i)}}function Nv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(yn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),_n(t,e)}else{if(yn(t,i))return;Fu.set(i),n.uniformMatrix3fv(this.addr,!1,Fu),_n(t,i)}}function Fv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(yn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),_n(t,e)}else{if(yn(t,i))return;Nu.set(i),n.uniformMatrix4fv(this.addr,!1,Nu),_n(t,i)}}function Ov(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Bv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;n.uniform2iv(this.addr,e),_n(t,e)}}function zv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;n.uniform3iv(this.addr,e),_n(t,e)}}function Vv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;n.uniform4iv(this.addr,e),_n(t,e)}}function Hv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Gv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;n.uniform2uiv(this.addr,e),_n(t,e)}}function Wv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;n.uniform3uiv(this.addr,e),_n(t,e)}}function Xv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;n.uniform4uiv(this.addr,e),_n(t,e)}}function qv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(ku.compareFunction=ph,r=ku):r=Ku,t.setTexture2D(e||r,s)}function $v(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Qu,s)}function Yv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||ef,s)}function Zv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||ju,s)}function Jv(n){switch(n){case 5126:return Pv;case 35664:return Lv;case 35665:return kv;case 35666:return Dv;case 35674:return Uv;case 35675:return Nv;case 35676:return Fv;case 5124:case 35670:return Ov;case 35667:case 35671:return Bv;case 35668:case 35672:return zv;case 35669:case 35673:return Vv;case 5125:return Hv;case 36294:return Gv;case 36295:return Wv;case 36296:return Xv;case 35678:case 36198:case 36298:case 36306:case 35682:return qv;case 35679:case 36299:case 36307:return $v;case 35680:case 36300:case 36308:case 36293:return Yv;case 36289:case 36303:case 36311:case 36292:return Zv}}function Kv(n,e){n.uniform1fv(this.addr,e)}function jv(n,e){let t=Qr(e,this.size,2);n.uniform2fv(this.addr,t)}function Qv(n,e){let t=Qr(e,this.size,3);n.uniform3fv(this.addr,t)}function ex(n,e){let t=Qr(e,this.size,4);n.uniform4fv(this.addr,t)}function tx(n,e){let t=Qr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function nx(n,e){let t=Qr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function ix(n,e){let t=Qr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function sx(n,e){n.uniform1iv(this.addr,e)}function rx(n,e){n.uniform2iv(this.addr,e)}function ox(n,e){n.uniform3iv(this.addr,e)}function ax(n,e){n.uniform4iv(this.addr,e)}function cx(n,e){n.uniform1uiv(this.addr,e)}function lx(n,e){n.uniform2uiv(this.addr,e)}function hx(n,e){n.uniform3uiv(this.addr,e)}function dx(n,e){n.uniform4uiv(this.addr,e)}function ux(n,e,t){let i=this.cache,s=e.length,r=tl(t,s);yn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Ku,r[o])}function fx(n,e,t){let i=this.cache,s=e.length,r=tl(t,s);yn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Qu,r[o])}function px(n,e,t){let i=this.cache,s=e.length,r=tl(t,s);yn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||ef,r[o])}function mx(n,e,t){let i=this.cache,s=e.length,r=tl(t,s);yn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||ju,r[o])}function gx(n){switch(n){case 5126:return Kv;case 35664:return jv;case 35665:return Qv;case 35666:return ex;case 35674:return tx;case 35675:return nx;case 35676:return ix;case 5124:case 35670:return sx;case 35667:case 35671:return rx;case 35668:case 35672:return ox;case 35669:case 35673:return ax;case 5125:return cx;case 36294:return lx;case 36295:return hx;case 36296:return dx;case 35678:case 36198:case 36298:case 36306:case 35682:return ux;case 35679:case 36299:case 36307:return fx;case 35680:case 36300:case 36308:case 36293:return px;case 36289:case 36303:case 36311:case 36292:return mx}}var Rh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Jv(t.type)}},Ih=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gx(t.type)}},Ph=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Ch=/(\w+)(\])?(\[|\.)?/g;function Bu(n,e){n.seq.push(e),n.map[e.id]=e}function vx(n,e,t){let i=n.name,s=i.length;for(Ch.lastIndex=0;;){let r=Ch.exec(i),o=Ch.lastIndex,a=r[1],c=r[2]==="]",h=r[3];if(c&&(a=a|0),h===void 0||h==="["&&o+2===s){Bu(t,h===void 0?new Rh(a,n,e):new Ih(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new Ph(a),Bu(t,d)),t=d}}}var Kr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);vx(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function zu(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var xx=37297,yx=0;function _x(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Vu=new At;function bx(n){Dt._getMatrix(Vu,Dt.workingColorSpace,n);let e=`mat3( ${Vu.elements.map(t=>t.toFixed(4))} )`;switch(Dt.getTransfer(n)){case go:return[e,"LinearTransferOETF"];case Gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Hu(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+_x(n.getShaderSource(e),o)}else return s}function wx(n,e){let t=bx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Mx(n,e){let t;switch(e){case su:t="Linear";break;case ru:t="Reinhard";break;case ou:t="Cineon";break;case qr:t="ACESFilmic";break;case cu:t="AgX";break;case lu:t="Neutral";break;case au:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var el=new Z;function Sx(){Dt.getLuminanceCoefficients(el);let n=el.x.toFixed(4),e=el.y.toFixed(4),t=el.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ex(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wo).join(`
`)}function Tx(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Ax(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Wo(n){return n!==""}function Gu(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Wu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Cx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lh(n){return n.replace(Cx,Ix)}var Rx=new Map;function Ix(n,e){let t=Rt[e];if(t===void 0){let i=Rx.get(e);if(i!==void 0)t=Rt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Lh(t)}var Px=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xu(n){return n.replace(Px,Lx)}function Lx(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qu(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function kx(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===jl?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Xr?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Wi&&(e="SHADOWMAP_TYPE_VSM"),e}function Dx(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ar:case cr:e="ENVMAP_TYPE_CUBE";break;case ko:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ux(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case cr:e="ENVMAP_MODE_REFRACTION";break}return e}function Nx(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case nh:e="ENVMAP_BLENDING_MULTIPLY";break;case nu:e="ENVMAP_BLENDING_MIX";break;case iu:e="ENVMAP_BLENDING_ADD";break}return e}function Fx(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function Ox(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=kx(t),h=Dx(t),u=Ux(t),d=Nx(t),f=Fx(t),m=Ex(t),l=Tx(r),b=s.createProgram(),v,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,l].filter(Wo).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,l].filter(Wo).join(`
`),p.length>0&&(p+=`
`)):(v=[qu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,l,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wo).join(`
`),p=[qu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,l,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==mi?"#define TONE_MAPPING":"",t.toneMapping!==mi?Rt.tonemapping_pars_fragment:"",t.toneMapping!==mi?Mx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Rt.colorspace_pars_fragment,wx("linearToOutputTexel",t.outputColorSpace),Sx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wo).join(`
`)),o=Lh(o),o=Gu(o,t),o=Wu(o,t),a=Lh(a),a=Gu(a,t),a=Wu(a,t),o=Xu(o),a=Xu(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,v=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let I=S+v+o,M=S+p+a,O=zu(s,s.VERTEX_SHADER,I),D=zu(s,s.FRAGMENT_SHADER,M);s.attachShader(b,O),s.attachShader(b,D),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function N(F){if(n.debug.checkShaderErrors){let W=s.getProgramInfoLog(b).trim(),X=s.getShaderInfoLog(O).trim(),J=s.getShaderInfoLog(D).trim(),ne=!0,j=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(ne=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,b,O,D);else{let ue=Hu(s,O,"vertex"),K=Hu(s,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+W+`
`+ue+`
`+K)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(X===""||J==="")&&(j=!1);j&&(F.diagnostics={runnable:ne,programLog:W,vertexShader:{log:X,prefix:v},fragmentShader:{log:J,prefix:p}})}s.deleteShader(O),s.deleteShader(D),U=new Kr(s,b),E=Ax(s,b)}let U;this.getUniforms=function(){return U===void 0&&N(this),U};let E;this.getAttributes=function(){return E===void 0&&N(this),E};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(b,xx)),_},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=yx++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=O,this.fragmentShader=D,this}var Bx=0,kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Dh(e),t.set(e,i)),i}},Dh=class{constructor(e){this.id=Bx++,this.code=e,this.usedTimes=0}};function zx(n,e,t,i,s,r,o){let a=new zr,c=new kh,h=new Set,u=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,l={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(E){return h.add(E),E===0?"uv":`uv${E}`}function v(E,_,F,W,X){let J=W.fog,ne=X.geometry,j=E.isMeshStandardMaterial?W.environment:null,ue=(E.isMeshStandardMaterial?t:e).get(E.envMap||j),K=ue&&ue.mapping===ko?ue.image.height:null,Te=l[E.type];E.precision!==null&&(m=s.getMaxPrecision(E.precision),m!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",m,"instead."));let Ce=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Ue=Ce!==void 0?Ce.length:0,tt=0;ne.morphAttributes.position!==void 0&&(tt=1),ne.morphAttributes.normal!==void 0&&(tt=2),ne.morphAttributes.color!==void 0&&(tt=3);let st,fe,ye,Ie;if(Te){let bt=ni[Te];st=bt.vertexShader,fe=bt.fragmentShader}else st=E.vertexShader,fe=E.fragmentShader,c.update(E),ye=c.getVertexShaderID(E),Ie=c.getFragmentShaderID(E);let De=n.getRenderTarget(),ot=n.state.buffers.depth.getReversed(),Ke=X.isInstancedMesh===!0,nt=X.isBatchedMesh===!0,se=!!E.map,_e=!!E.matcap,mt=!!ue,V=!!E.aoMap,kt=!!E.lightMap,je=!!E.bumpMap,z=!!E.normalMap,me=!!E.displacementMap,Le=!!E.emissiveMap,Me=!!E.metalnessMap,T=!!E.roughnessMap,w=E.anisotropy>0,H=E.clearcoat>0,le=E.dispersion>0,ee=E.iridescence>0,oe=E.sheen>0,$e=E.transmission>0,Ne=w&&!!E.anisotropyMap,Fe=H&&!!E.clearcoatMap,gt=H&&!!E.clearcoatNormalMap,Re=H&&!!E.clearcoatRoughnessMap,Ye=ee&&!!E.iridescenceMap,ce=ee&&!!E.iridescenceThicknessMap,Ee=oe&&!!E.sheenColorMap,de=oe&&!!E.sheenRoughnessMap,Xe=!!E.specularMap,Se=!!E.specularColorMap,at=!!E.specularIntensityMap,B=$e&&!!E.transmissionMap,be=$e&&!!E.thicknessMap,ie=!!E.gradientMap,ve=!!E.alphaMap,Oe=E.alphaTest>0,Ve=!!E.alphaHash,ft=!!E.extensions,Nt=mi;E.toneMapped&&(De===null||De.isXRRenderTarget===!0)&&(Nt=n.toneMapping);let Xt={shaderID:Te,shaderType:E.type,shaderName:E.name,vertexShader:st,fragmentShader:fe,defines:E.defines,customVertexShaderID:ye,customFragmentShaderID:Ie,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:m,batching:nt,batchingColor:nt&&X._colorsTexture!==null,instancing:Ke,instancingColor:Ke&&X.instanceColor!==null,instancingMorph:Ke&&X.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:De===null?n.outputColorSpace:De.isXRRenderTarget===!0?De.texture.colorSpace:bi,alphaToCoverage:!!E.alphaToCoverage,map:se,matcap:_e,envMap:mt,envMapMode:mt&&ue.mapping,envMapCubeUVHeight:K,aoMap:V,lightMap:kt,bumpMap:je,normalMap:z,displacementMap:f&&me,emissiveMap:Le,normalMapObjectSpace:z&&E.normalMapType===fu,normalMapTangentSpace:z&&E.normalMapType===Kc,metalnessMap:Me,roughnessMap:T,anisotropy:w,anisotropyMap:Ne,clearcoat:H,clearcoatMap:Fe,clearcoatNormalMap:gt,clearcoatRoughnessMap:Re,dispersion:le,iridescence:ee,iridescenceMap:Ye,iridescenceThicknessMap:ce,sheen:oe,sheenColorMap:Ee,sheenRoughnessMap:de,specularMap:Xe,specularColorMap:Se,specularIntensityMap:at,transmission:$e,transmissionMap:B,thicknessMap:be,gradientMap:ie,opaque:E.transparent===!1&&E.blending===Ks&&E.alphaToCoverage===!1,alphaMap:ve,alphaTest:Oe,alphaHash:Ve,combine:E.combine,mapUv:se&&b(E.map.channel),aoMapUv:V&&b(E.aoMap.channel),lightMapUv:kt&&b(E.lightMap.channel),bumpMapUv:je&&b(E.bumpMap.channel),normalMapUv:z&&b(E.normalMap.channel),displacementMapUv:me&&b(E.displacementMap.channel),emissiveMapUv:Le&&b(E.emissiveMap.channel),metalnessMapUv:Me&&b(E.metalnessMap.channel),roughnessMapUv:T&&b(E.roughnessMap.channel),anisotropyMapUv:Ne&&b(E.anisotropyMap.channel),clearcoatMapUv:Fe&&b(E.clearcoatMap.channel),clearcoatNormalMapUv:gt&&b(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&b(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Ye&&b(E.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&b(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&b(E.sheenColorMap.channel),sheenRoughnessMapUv:de&&b(E.sheenRoughnessMap.channel),specularMapUv:Xe&&b(E.specularMap.channel),specularColorMapUv:Se&&b(E.specularColorMap.channel),specularIntensityMapUv:at&&b(E.specularIntensityMap.channel),transmissionMapUv:B&&b(E.transmissionMap.channel),thicknessMapUv:be&&b(E.thicknessMap.channel),alphaMapUv:ve&&b(E.alphaMap.channel),vertexTangents:!!ne.attributes.tangent&&(z||w),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!ne.attributes.uv&&(se||ve),fog:!!J,useFog:E.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:ot,skinning:X.isSkinnedMesh===!0,morphTargets:ne.morphAttributes.position!==void 0,morphNormals:ne.morphAttributes.normal!==void 0,morphColors:ne.morphAttributes.color!==void 0,morphTargetsCount:Ue,morphTextureStride:tt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:Nt,decodeVideoTexture:se&&E.map.isVideoTexture===!0&&Dt.getTransfer(E.map.colorSpace)===Gt,decodeVideoTextureEmissive:Le&&E.emissiveMap.isVideoTexture===!0&&Dt.getTransfer(E.emissiveMap.colorSpace)===Gt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Dn,flipSided:E.side===fn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:ft&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ft&&E.extensions.multiDraw===!0||nt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Xt.vertexUv1s=h.has(1),Xt.vertexUv2s=h.has(2),Xt.vertexUv3s=h.has(3),h.clear(),Xt}function p(E){let _=[];if(E.shaderID?_.push(E.shaderID):(_.push(E.customVertexShaderID),_.push(E.customFragmentShaderID)),E.defines!==void 0)for(let F in E.defines)_.push(F),_.push(E.defines[F]);return E.isRawShaderMaterial===!1&&(S(_,E),I(_,E),_.push(n.outputColorSpace)),_.push(E.customProgramCacheKey),_.join()}function S(E,_){E.push(_.precision),E.push(_.outputColorSpace),E.push(_.envMapMode),E.push(_.envMapCubeUVHeight),E.push(_.mapUv),E.push(_.alphaMapUv),E.push(_.lightMapUv),E.push(_.aoMapUv),E.push(_.bumpMapUv),E.push(_.normalMapUv),E.push(_.displacementMapUv),E.push(_.emissiveMapUv),E.push(_.metalnessMapUv),E.push(_.roughnessMapUv),E.push(_.anisotropyMapUv),E.push(_.clearcoatMapUv),E.push(_.clearcoatNormalMapUv),E.push(_.clearcoatRoughnessMapUv),E.push(_.iridescenceMapUv),E.push(_.iridescenceThicknessMapUv),E.push(_.sheenColorMapUv),E.push(_.sheenRoughnessMapUv),E.push(_.specularMapUv),E.push(_.specularColorMapUv),E.push(_.specularIntensityMapUv),E.push(_.transmissionMapUv),E.push(_.thicknessMapUv),E.push(_.combine),E.push(_.fogExp2),E.push(_.sizeAttenuation),E.push(_.morphTargetsCount),E.push(_.morphAttributeCount),E.push(_.numDirLights),E.push(_.numPointLights),E.push(_.numSpotLights),E.push(_.numSpotLightMaps),E.push(_.numHemiLights),E.push(_.numRectAreaLights),E.push(_.numDirLightShadows),E.push(_.numPointLightShadows),E.push(_.numSpotLightShadows),E.push(_.numSpotLightShadowsWithMaps),E.push(_.numLightProbes),E.push(_.shadowMapType),E.push(_.toneMapping),E.push(_.numClippingPlanes),E.push(_.numClipIntersection),E.push(_.depthPacking)}function I(E,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),E.push(a.mask)}function M(E){let _=l[E.type],F;if(_){let W=ni[_];F=Go.clone(W.uniforms)}else F=E.uniforms;return F}function O(E,_){let F;for(let W=0,X=u.length;W<X;W++){let J=u[W];if(J.cacheKey===_){F=J,++F.usedTimes;break}}return F===void 0&&(F=new Ox(n,_,E,r),u.push(F)),F}function D(E){if(--E.usedTimes===0){let _=u.indexOf(E);u[_]=u[u.length-1],u.pop(),E.destroy()}}function N(E){c.remove(E)}function U(){c.dispose()}return{getParameters:v,getProgramCacheKey:p,getUniforms:M,acquireProgram:O,releaseProgram:D,releaseShaderCache:N,programs:u,dispose:U}}function Vx(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Hx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function $u(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Yu(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d,f,m,l,b,v){let p=n[e];return p===void 0?(p={id:d.id,object:d,geometry:f,material:m,groupOrder:l,renderOrder:d.renderOrder,z:b,group:v},n[e]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=m,p.groupOrder=l,p.renderOrder=d.renderOrder,p.z=b,p.group=v),e++,p}function a(d,f,m,l,b,v){let p=o(d,f,m,l,b,v);m.transmission>0?i.push(p):m.transparent===!0?s.push(p):t.push(p)}function c(d,f,m,l,b,v){let p=o(d,f,m,l,b,v);m.transmission>0?i.unshift(p):m.transparent===!0?s.unshift(p):t.unshift(p)}function h(d,f){t.length>1&&t.sort(d||Hx),i.length>1&&i.sort(f||$u),s.length>1&&s.sort(f||$u)}function u(){for(let d=e,f=n.length;d<f;d++){let m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:h}}function Gx(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Yu,n.set(i,[o])):s>=r.length?(o=new Yu,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Wx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Z,color:new _t};break;case"SpotLight":t={position:new Z,direction:new Z,color:new _t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Z,color:new _t,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Z,skyColor:new _t,groundColor:new _t};break;case"RectAreaLight":t={color:new _t,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return n[e.id]=t,t}}}function Xx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var qx=0;function $x(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Yx(n){let e=new Wx,t=Xx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new Z);let s=new Z,r=new Lt,o=new Lt;function a(h){let u=0,d=0,f=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let m=0,l=0,b=0,v=0,p=0,S=0,I=0,M=0,O=0,D=0,N=0;h.sort($x);for(let E=0,_=h.length;E<_;E++){let F=h[E],W=F.color,X=F.intensity,J=F.distance,ne=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)u+=W.r*X,d+=W.g*X,f+=W.b*X;else if(F.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(F.sh.coefficients[j],X);N++}else if(F.isDirectionalLight){let j=e.get(F);if(j.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let ue=F.shadow,K=t.get(F);K.shadowIntensity=ue.intensity,K.shadowBias=ue.bias,K.shadowNormalBias=ue.normalBias,K.shadowRadius=ue.radius,K.shadowMapSize=ue.mapSize,i.directionalShadow[m]=K,i.directionalShadowMap[m]=ne,i.directionalShadowMatrix[m]=F.shadow.matrix,S++}i.directional[m]=j,m++}else if(F.isSpotLight){let j=e.get(F);j.position.setFromMatrixPosition(F.matrixWorld),j.color.copy(W).multiplyScalar(X),j.distance=J,j.coneCos=Math.cos(F.angle),j.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),j.decay=F.decay,i.spot[b]=j;let ue=F.shadow;if(F.map&&(i.spotLightMap[O]=F.map,O++,ue.updateMatrices(F),F.castShadow&&D++),i.spotLightMatrix[b]=ue.matrix,F.castShadow){let K=t.get(F);K.shadowIntensity=ue.intensity,K.shadowBias=ue.bias,K.shadowNormalBias=ue.normalBias,K.shadowRadius=ue.radius,K.shadowMapSize=ue.mapSize,i.spotShadow[b]=K,i.spotShadowMap[b]=ne,M++}b++}else if(F.isRectAreaLight){let j=e.get(F);j.color.copy(W).multiplyScalar(X),j.halfWidth.set(F.width*.5,0,0),j.halfHeight.set(0,F.height*.5,0),i.rectArea[v]=j,v++}else if(F.isPointLight){let j=e.get(F);if(j.color.copy(F.color).multiplyScalar(F.intensity),j.distance=F.distance,j.decay=F.decay,F.castShadow){let ue=F.shadow,K=t.get(F);K.shadowIntensity=ue.intensity,K.shadowBias=ue.bias,K.shadowNormalBias=ue.normalBias,K.shadowRadius=ue.radius,K.shadowMapSize=ue.mapSize,K.shadowCameraNear=ue.camera.near,K.shadowCameraFar=ue.camera.far,i.pointShadow[l]=K,i.pointShadowMap[l]=ne,i.pointShadowMatrix[l]=F.shadow.matrix,I++}i.point[l]=j,l++}else if(F.isHemisphereLight){let j=e.get(F);j.skyColor.copy(F.color).multiplyScalar(X),j.groundColor.copy(F.groundColor).multiplyScalar(X),i.hemi[p]=j,p++}}v>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=qe.LTC_FLOAT_1,i.rectAreaLTC2=qe.LTC_FLOAT_2):(i.rectAreaLTC1=qe.LTC_HALF_1,i.rectAreaLTC2=qe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;let U=i.hash;(U.directionalLength!==m||U.pointLength!==l||U.spotLength!==b||U.rectAreaLength!==v||U.hemiLength!==p||U.numDirectionalShadows!==S||U.numPointShadows!==I||U.numSpotShadows!==M||U.numSpotMaps!==O||U.numLightProbes!==N)&&(i.directional.length=m,i.spot.length=b,i.rectArea.length=v,i.point.length=l,i.hemi.length=p,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=I,i.pointShadowMap.length=I,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=I,i.spotLightMatrix.length=M+O-D,i.spotLightMap.length=O,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=N,U.directionalLength=m,U.pointLength=l,U.spotLength=b,U.rectAreaLength=v,U.hemiLength=p,U.numDirectionalShadows=S,U.numPointShadows=I,U.numSpotShadows=M,U.numSpotMaps=O,U.numLightProbes=N,i.version=qx++)}function c(h,u){let d=0,f=0,m=0,l=0,b=0,v=u.matrixWorldInverse;for(let p=0,S=h.length;p<S;p++){let I=h[p];if(I.isDirectionalLight){let M=i.directional[d];M.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(v),d++}else if(I.isSpotLight){let M=i.spot[m];M.position.setFromMatrixPosition(I.matrixWorld),M.position.applyMatrix4(v),M.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(v),m++}else if(I.isRectAreaLight){let M=i.rectArea[l];M.position.setFromMatrixPosition(I.matrixWorld),M.position.applyMatrix4(v),o.identity(),r.copy(I.matrixWorld),r.premultiply(v),o.extractRotation(r),M.halfWidth.set(I.width*.5,0,0),M.halfHeight.set(0,I.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),l++}else if(I.isPointLight){let M=i.point[f];M.position.setFromMatrixPosition(I.matrixWorld),M.position.applyMatrix4(v),f++}else if(I.isHemisphereLight){let M=i.hemi[b];M.direction.setFromMatrixPosition(I.matrixWorld),M.direction.transformDirection(v),b++}}}return{setup:a,setupView:c,state:i}}function Zu(n){let e=new Yx(n),t=[],i=[];function s(u){h.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Zx(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Zu(n),e.set(s,[a])):r>=o.length?(a=new Zu(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Jx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kx=`uniform sampler2D shadow_pass;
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
}`;function jx(n,e,t){let i=new Hr,s=new It,r=new It,o=new Wt,a=new Wr({depthPacking:uu}),c=new Ka,h={},u=t.maxTextureSize,d={[ui]:fn,[fn]:ui,[Dn]:Dn},f=new pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:Jx,fragmentShader:Kx}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let l=new xn;l.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new jt(l,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jl;let p=this.type;this.render=function(D,N,U){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||D.length===0)return;let E=n.getRenderTarget(),_=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),W=n.state;W.setBlending(ds),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let X=p!==Wi&&this.type===Wi,J=p===Wi&&this.type!==Wi;for(let ne=0,j=D.length;ne<j;ne++){let ue=D[ne],K=ue.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",ue,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let Te=K.getFrameExtents();if(s.multiply(Te),r.copy(K.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Te.x),s.x=r.x*Te.x,K.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Te.y),s.y=r.y*Te.y,K.mapSize.y=r.y)),K.map===null||X===!0||J===!0){let Ue=this.type!==Wi?{minFilter:_i,magFilter:_i}:{};K.map!==null&&K.map.dispose(),K.map=new wi(s.x,s.y,Ue),K.map.texture.name=ue.name+".shadowMap",K.camera.updateProjectionMatrix()}n.setRenderTarget(K.map),n.clear();let Ce=K.getViewportCount();for(let Ue=0;Ue<Ce;Ue++){let tt=K.getViewport(Ue);o.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),W.viewport(o),K.updateMatrices(ue,Ue),i=K.getFrustum(),M(N,U,K.camera,ue,this.type)}K.isPointLightShadow!==!0&&this.type===Wi&&S(K,U),K.needsUpdate=!1}p=this.type,v.needsUpdate=!1,n.setRenderTarget(E,_,F)};function S(D,N){let U=e.update(b);f.defines.VSM_SAMPLES!==D.blurSamples&&(f.defines.VSM_SAMPLES=D.blurSamples,m.defines.VSM_SAMPLES=D.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new wi(s.x,s.y)),f.uniforms.shadow_pass.value=D.map.texture,f.uniforms.resolution.value=D.mapSize,f.uniforms.radius.value=D.radius,n.setRenderTarget(D.mapPass),n.clear(),n.renderBufferDirect(N,null,U,f,b,null),m.uniforms.shadow_pass.value=D.mapPass.texture,m.uniforms.resolution.value=D.mapSize,m.uniforms.radius.value=D.radius,n.setRenderTarget(D.map),n.clear(),n.renderBufferDirect(N,null,U,m,b,null)}function I(D,N,U,E){let _=null,F=U.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(F!==void 0)_=F;else if(_=U.isPointLight===!0?c:a,n.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0){let W=_.uuid,X=N.uuid,J=h[W];J===void 0&&(J={},h[W]=J);let ne=J[X];ne===void 0&&(ne=_.clone(),J[X]=ne,N.addEventListener("dispose",O)),_=ne}if(_.visible=N.visible,_.wireframe=N.wireframe,E===Wi?_.side=N.shadowSide!==null?N.shadowSide:N.side:_.side=N.shadowSide!==null?N.shadowSide:d[N.side],_.alphaMap=N.alphaMap,_.alphaTest=N.alphaTest,_.map=N.map,_.clipShadows=N.clipShadows,_.clippingPlanes=N.clippingPlanes,_.clipIntersection=N.clipIntersection,_.displacementMap=N.displacementMap,_.displacementScale=N.displacementScale,_.displacementBias=N.displacementBias,_.wireframeLinewidth=N.wireframeLinewidth,_.linewidth=N.linewidth,U.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let W=n.properties.get(_);W.light=U}return _}function M(D,N,U,E,_){if(D.visible===!1)return;if(D.layers.test(N.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&_===Wi)&&(!D.frustumCulled||i.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,D.matrixWorld);let X=e.update(D),J=D.material;if(Array.isArray(J)){let ne=X.groups;for(let j=0,ue=ne.length;j<ue;j++){let K=ne[j],Te=J[K.materialIndex];if(Te&&Te.visible){let Ce=I(D,Te,E,_);D.onBeforeShadow(n,D,N,U,X,Ce,K),n.renderBufferDirect(U,null,X,Ce,D,K),D.onAfterShadow(n,D,N,U,X,Ce,K)}}}else if(J.visible){let ne=I(D,J,E,_);D.onBeforeShadow(n,D,N,U,X,ne,null),n.renderBufferDirect(U,null,X,ne,D,null),D.onAfterShadow(n,D,N,U,X,ne,null)}}let W=D.children;for(let X=0,J=W.length;X<J;X++)M(W[X],N,U,E,_)}function O(D){D.target.removeEventListener("dispose",O);for(let U in h){let E=h[U],_=D.target.uuid;_ in E&&(E[_].dispose(),delete E[_])}}}var Qx={[lc]:hc,[dc]:pc,[uc]:mc,[js]:fc,[hc]:lc,[pc]:dc,[mc]:uc,[fc]:js};function e0(n,e){function t(){let B=!1,be=new Wt,ie=null,ve=new Wt(0,0,0,0);return{setMask:function(Oe){ie!==Oe&&!B&&(n.colorMask(Oe,Oe,Oe,Oe),ie=Oe)},setLocked:function(Oe){B=Oe},setClear:function(Oe,Ve,ft,Nt,Xt){Xt===!0&&(Oe*=Nt,Ve*=Nt,ft*=Nt),be.set(Oe,Ve,ft,Nt),ve.equals(be)===!1&&(n.clearColor(Oe,Ve,ft,Nt),ve.copy(be))},reset:function(){B=!1,ie=null,ve.set(-1,0,0,0)}}}function i(){let B=!1,be=!1,ie=null,ve=null,Oe=null;return{setReversed:function(Ve){if(be!==Ve){let ft=e.get("EXT_clip_control");be?ft.clipControlEXT(ft.LOWER_LEFT_EXT,ft.ZERO_TO_ONE_EXT):ft.clipControlEXT(ft.LOWER_LEFT_EXT,ft.NEGATIVE_ONE_TO_ONE_EXT);let Nt=Oe;Oe=null,this.setClear(Nt)}be=Ve},getReversed:function(){return be},setTest:function(Ve){Ve?De(n.DEPTH_TEST):ot(n.DEPTH_TEST)},setMask:function(Ve){ie!==Ve&&!B&&(n.depthMask(Ve),ie=Ve)},setFunc:function(Ve){if(be&&(Ve=Qx[Ve]),ve!==Ve){switch(Ve){case lc:n.depthFunc(n.NEVER);break;case hc:n.depthFunc(n.ALWAYS);break;case dc:n.depthFunc(n.LESS);break;case js:n.depthFunc(n.LEQUAL);break;case uc:n.depthFunc(n.EQUAL);break;case fc:n.depthFunc(n.GEQUAL);break;case pc:n.depthFunc(n.GREATER);break;case mc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ve=Ve}},setLocked:function(Ve){B=Ve},setClear:function(Ve){Oe!==Ve&&(be&&(Ve=1-Ve),n.clearDepth(Ve),Oe=Ve)},reset:function(){B=!1,ie=null,ve=null,Oe=null,be=!1}}}function s(){let B=!1,be=null,ie=null,ve=null,Oe=null,Ve=null,ft=null,Nt=null,Xt=null;return{setTest:function(bt){B||(bt?De(n.STENCIL_TEST):ot(n.STENCIL_TEST))},setMask:function(bt){be!==bt&&!B&&(n.stencilMask(bt),be=bt)},setFunc:function(bt,qt,hn){(ie!==bt||ve!==qt||Oe!==hn)&&(n.stencilFunc(bt,qt,hn),ie=bt,ve=qt,Oe=hn)},setOp:function(bt,qt,hn){(Ve!==bt||ft!==qt||Nt!==hn)&&(n.stencilOp(bt,qt,hn),Ve=bt,ft=qt,Nt=hn)},setLocked:function(bt){B=bt},setClear:function(bt){Xt!==bt&&(n.clearStencil(bt),Xt=bt)},reset:function(){B=!1,be=null,ie=null,ve=null,Oe=null,Ve=null,ft=null,Nt=null,Xt=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,h=new WeakMap,u={},d={},f=new WeakMap,m=[],l=null,b=!1,v=null,p=null,S=null,I=null,M=null,O=null,D=null,N=new _t(0,0,0),U=0,E=!1,_=null,F=null,W=null,X=null,J=null,ne=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,ue=0,K=n.getParameter(n.VERSION);K.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(K)[1]),j=ue>=1):K.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),j=ue>=2);let Te=null,Ce={},Ue=n.getParameter(n.SCISSOR_BOX),tt=n.getParameter(n.VIEWPORT),st=new Wt().fromArray(Ue),fe=new Wt().fromArray(tt);function ye(B,be,ie,ve){let Oe=new Uint8Array(4),Ve=n.createTexture();n.bindTexture(B,Ve),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ft=0;ft<ie;ft++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(be,0,n.RGBA,1,1,ve,0,n.RGBA,n.UNSIGNED_BYTE,Oe):n.texImage2D(be+ft,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Oe);return Ve}let Ie={};Ie[n.TEXTURE_2D]=ye(n.TEXTURE_2D,n.TEXTURE_2D,1),Ie[n.TEXTURE_CUBE_MAP]=ye(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ie[n.TEXTURE_2D_ARRAY]=ye(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ie[n.TEXTURE_3D]=ye(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),De(n.DEPTH_TEST),o.setFunc(js),je(!1),z(Kl),De(n.CULL_FACE),V(ds);function De(B){u[B]!==!0&&(n.enable(B),u[B]=!0)}function ot(B){u[B]!==!1&&(n.disable(B),u[B]=!1)}function Ke(B,be){return d[B]!==be?(n.bindFramebuffer(B,be),d[B]=be,B===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=be),B===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=be),!0):!1}function nt(B,be){let ie=m,ve=!1;if(B){ie=f.get(be),ie===void 0&&(ie=[],f.set(be,ie));let Oe=B.textures;if(ie.length!==Oe.length||ie[0]!==n.COLOR_ATTACHMENT0){for(let Ve=0,ft=Oe.length;Ve<ft;Ve++)ie[Ve]=n.COLOR_ATTACHMENT0+Ve;ie.length=Oe.length,ve=!0}}else ie[0]!==n.BACK&&(ie[0]=n.BACK,ve=!0);ve&&n.drawBuffers(ie)}function se(B){return l!==B?(n.useProgram(B),l=B,!0):!1}let _e={[Es]:n.FUNC_ADD,[Bd]:n.FUNC_SUBTRACT,[zd]:n.FUNC_REVERSE_SUBTRACT};_e[Vd]=n.MIN,_e[Hd]=n.MAX;let mt={[Gd]:n.ZERO,[Wd]:n.ONE,[Xd]:n.SRC_COLOR,[Na]:n.SRC_ALPHA,[Kd]:n.SRC_ALPHA_SATURATE,[Zd]:n.DST_COLOR,[$d]:n.DST_ALPHA,[qd]:n.ONE_MINUS_SRC_COLOR,[Fa]:n.ONE_MINUS_SRC_ALPHA,[Jd]:n.ONE_MINUS_DST_COLOR,[Yd]:n.ONE_MINUS_DST_ALPHA,[jd]:n.CONSTANT_COLOR,[Qd]:n.ONE_MINUS_CONSTANT_COLOR,[eu]:n.CONSTANT_ALPHA,[tu]:n.ONE_MINUS_CONSTANT_ALPHA};function V(B,be,ie,ve,Oe,Ve,ft,Nt,Xt,bt){if(B===ds){b===!0&&(ot(n.BLEND),b=!1);return}if(b===!1&&(De(n.BLEND),b=!0),B!==Od){if(B!==v||bt!==E){if((p!==Es||M!==Es)&&(n.blendEquation(n.FUNC_ADD),p=Es,M=Es),bt)switch(B){case Ks:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ql:n.blendFunc(n.ONE,n.ONE);break;case eh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case th:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Ks:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ql:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case eh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case th:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}S=null,I=null,O=null,D=null,N.set(0,0,0),U=0,v=B,E=bt}return}Oe=Oe||be,Ve=Ve||ie,ft=ft||ve,(be!==p||Oe!==M)&&(n.blendEquationSeparate(_e[be],_e[Oe]),p=be,M=Oe),(ie!==S||ve!==I||Ve!==O||ft!==D)&&(n.blendFuncSeparate(mt[ie],mt[ve],mt[Ve],mt[ft]),S=ie,I=ve,O=Ve,D=ft),(Nt.equals(N)===!1||Xt!==U)&&(n.blendColor(Nt.r,Nt.g,Nt.b,Xt),N.copy(Nt),U=Xt),v=B,E=!1}function kt(B,be){B.side===Dn?ot(n.CULL_FACE):De(n.CULL_FACE);let ie=B.side===fn;be&&(ie=!ie),je(ie),B.blending===Ks&&B.transparent===!1?V(ds):V(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let ve=B.stencilWrite;a.setTest(ve),ve&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Le(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?De(n.SAMPLE_ALPHA_TO_COVERAGE):ot(n.SAMPLE_ALPHA_TO_COVERAGE)}function je(B){_!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),_=B)}function z(B){B!==Nd?(De(n.CULL_FACE),B!==F&&(B===Kl?n.cullFace(n.BACK):B===Fd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ot(n.CULL_FACE),F=B}function me(B){B!==W&&(j&&n.lineWidth(B),W=B)}function Le(B,be,ie){B?(De(n.POLYGON_OFFSET_FILL),(X!==be||J!==ie)&&(n.polygonOffset(be,ie),X=be,J=ie)):ot(n.POLYGON_OFFSET_FILL)}function Me(B){B?De(n.SCISSOR_TEST):ot(n.SCISSOR_TEST)}function T(B){B===void 0&&(B=n.TEXTURE0+ne-1),Te!==B&&(n.activeTexture(B),Te=B)}function w(B,be,ie){ie===void 0&&(Te===null?ie=n.TEXTURE0+ne-1:ie=Te);let ve=Ce[ie];ve===void 0&&(ve={type:void 0,texture:void 0},Ce[ie]=ve),(ve.type!==B||ve.texture!==be)&&(Te!==ie&&(n.activeTexture(ie),Te=ie),n.bindTexture(B,be||Ie[B]),ve.type=B,ve.texture=be)}function H(){let B=Ce[Te];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function le(){try{n.compressedTexImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ee(){try{n.compressedTexImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function oe(){try{n.texSubImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function $e(){try{n.texSubImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ne(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Fe(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function gt(){try{n.texStorage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Re(){try{n.texStorage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ye(){try{n.texImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ce(){try{n.texImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ee(B){st.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),st.copy(B))}function de(B){fe.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),fe.copy(B))}function Xe(B,be){let ie=h.get(be);ie===void 0&&(ie=new WeakMap,h.set(be,ie));let ve=ie.get(B);ve===void 0&&(ve=n.getUniformBlockIndex(be,B.name),ie.set(B,ve))}function Se(B,be){let ve=h.get(be).get(B);c.get(be)!==ve&&(n.uniformBlockBinding(be,ve,B.__bindingPointIndex),c.set(be,ve))}function at(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},Te=null,Ce={},d={},f=new WeakMap,m=[],l=null,b=!1,v=null,p=null,S=null,I=null,M=null,O=null,D=null,N=new _t(0,0,0),U=0,E=!1,_=null,F=null,W=null,X=null,J=null,st.set(0,0,n.canvas.width,n.canvas.height),fe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:De,disable:ot,bindFramebuffer:Ke,drawBuffers:nt,useProgram:se,setBlending:V,setMaterial:kt,setFlipSided:je,setCullFace:z,setLineWidth:me,setPolygonOffset:Le,setScissorTest:Me,activeTexture:T,bindTexture:w,unbindTexture:H,compressedTexImage2D:le,compressedTexImage3D:ee,texImage2D:Ye,texImage3D:ce,updateUBOMapping:Xe,uniformBlockBinding:Se,texStorage2D:gt,texStorage3D:Re,texSubImage2D:oe,texSubImage3D:$e,compressedTexSubImage2D:Ne,compressedTexSubImage3D:Fe,scissor:Ee,viewport:de,reset:at}}function t0(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new It,u=new WeakMap,d,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function l(T,w){return m?new OffscreenCanvas(T,w):xo("canvas")}function b(T,w,H){let le=1,ee=Me(T);if((ee.width>H||ee.height>H)&&(le=H/Math.max(ee.width,ee.height)),le<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let oe=Math.floor(le*ee.width),$e=Math.floor(le*ee.height);d===void 0&&(d=l(oe,$e));let Ne=w?l(oe,$e):d;return Ne.width=oe,Ne.height=$e,Ne.getContext("2d").drawImage(T,0,0,oe,$e),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+oe+"x"+$e+")."),Ne}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),T;return T}function v(T){return T.generateMipmaps}function p(T){n.generateMipmap(T)}function S(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function I(T,w,H,le,ee=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let oe=w;if(w===n.RED&&(H===n.FLOAT&&(oe=n.R32F),H===n.HALF_FLOAT&&(oe=n.R16F),H===n.UNSIGNED_BYTE&&(oe=n.R8)),w===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(oe=n.R8UI),H===n.UNSIGNED_SHORT&&(oe=n.R16UI),H===n.UNSIGNED_INT&&(oe=n.R32UI),H===n.BYTE&&(oe=n.R8I),H===n.SHORT&&(oe=n.R16I),H===n.INT&&(oe=n.R32I)),w===n.RG&&(H===n.FLOAT&&(oe=n.RG32F),H===n.HALF_FLOAT&&(oe=n.RG16F),H===n.UNSIGNED_BYTE&&(oe=n.RG8)),w===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(oe=n.RG8UI),H===n.UNSIGNED_SHORT&&(oe=n.RG16UI),H===n.UNSIGNED_INT&&(oe=n.RG32UI),H===n.BYTE&&(oe=n.RG8I),H===n.SHORT&&(oe=n.RG16I),H===n.INT&&(oe=n.RG32I)),w===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(oe=n.RGB8UI),H===n.UNSIGNED_SHORT&&(oe=n.RGB16UI),H===n.UNSIGNED_INT&&(oe=n.RGB32UI),H===n.BYTE&&(oe=n.RGB8I),H===n.SHORT&&(oe=n.RGB16I),H===n.INT&&(oe=n.RGB32I)),w===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(oe=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(oe=n.RGBA16UI),H===n.UNSIGNED_INT&&(oe=n.RGBA32UI),H===n.BYTE&&(oe=n.RGBA8I),H===n.SHORT&&(oe=n.RGBA16I),H===n.INT&&(oe=n.RGBA32I)),w===n.RGB&&H===n.UNSIGNED_INT_5_9_9_9_REV&&(oe=n.RGB9_E5),w===n.RGBA){let $e=ee?go:Dt.getTransfer(le);H===n.FLOAT&&(oe=n.RGBA32F),H===n.HALF_FLOAT&&(oe=n.RGBA16F),H===n.UNSIGNED_BYTE&&(oe=$e===Gt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(oe=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(oe=n.RGB5_A1)}return(oe===n.R16F||oe===n.R32F||oe===n.RG16F||oe===n.RG32F||oe===n.RGBA16F||oe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function M(T,w){let H;return T?w===null||w===ks||w===lr?H=n.DEPTH24_STENCIL8:w===Ei?H=n.DEPTH32F_STENCIL8:w===$r&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ks||w===lr?H=n.DEPTH_COMPONENT24:w===Ei?H=n.DEPTH_COMPONENT32F:w===$r&&(H=n.DEPTH_COMPONENT16),H}function O(T,w){return v(T)===!0||T.isFramebufferTexture&&T.minFilter!==_i&&T.minFilter!==Ui?Math.log2(Math.max(w.width,w.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?w.mipmaps.length:1}function D(T){let w=T.target;w.removeEventListener("dispose",D),U(w),w.isVideoTexture&&u.delete(w)}function N(T){let w=T.target;w.removeEventListener("dispose",N),_(w)}function U(T){let w=i.get(T);if(w.__webglInit===void 0)return;let H=T.source,le=f.get(H);if(le){let ee=le[w.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&E(T),Object.keys(le).length===0&&f.delete(H)}i.remove(T)}function E(T){let w=i.get(T);n.deleteTexture(w.__webglTexture);let H=T.source,le=f.get(H);delete le[w.__cacheKey],o.memory.textures--}function _(T){let w=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(w.__webglFramebuffer[le]))for(let ee=0;ee<w.__webglFramebuffer[le].length;ee++)n.deleteFramebuffer(w.__webglFramebuffer[le][ee]);else n.deleteFramebuffer(w.__webglFramebuffer[le]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[le])}else{if(Array.isArray(w.__webglFramebuffer))for(let le=0;le<w.__webglFramebuffer.length;le++)n.deleteFramebuffer(w.__webglFramebuffer[le]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let le=0;le<w.__webglColorRenderbuffer.length;le++)w.__webglColorRenderbuffer[le]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[le]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let H=T.textures;for(let le=0,ee=H.length;le<ee;le++){let oe=i.get(H[le]);oe.__webglTexture&&(n.deleteTexture(oe.__webglTexture),o.memory.textures--),i.remove(H[le])}i.remove(T)}let F=0;function W(){F=0}function X(){let T=F;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),F+=1,T}function J(T){let w=[];return w.push(T.wrapS),w.push(T.wrapT),w.push(T.wrapR||0),w.push(T.magFilter),w.push(T.minFilter),w.push(T.anisotropy),w.push(T.internalFormat),w.push(T.format),w.push(T.type),w.push(T.generateMipmaps),w.push(T.premultiplyAlpha),w.push(T.flipY),w.push(T.unpackAlignment),w.push(T.colorSpace),w.join()}function ne(T,w){let H=i.get(T);if(T.isVideoTexture&&me(T),T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version){let le=T.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{fe(H,T,w);return}}t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+w)}function j(T,w){let H=i.get(T);if(T.version>0&&H.__version!==T.version){fe(H,T,w);return}t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+w)}function ue(T,w){let H=i.get(T);if(T.version>0&&H.__version!==T.version){fe(H,T,w);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+w)}function K(T,w){let H=i.get(T);if(T.version>0&&H.__version!==T.version){ye(H,T,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+w)}let Te={[Oa]:n.REPEAT,[Ss]:n.CLAMP_TO_EDGE,[Ba]:n.MIRRORED_REPEAT},Ce={[_i]:n.NEAREST,[hu]:n.NEAREST_MIPMAP_NEAREST,[Do]:n.NEAREST_MIPMAP_LINEAR,[Ui]:n.LINEAR,[xc]:n.LINEAR_MIPMAP_NEAREST,[Ls]:n.LINEAR_MIPMAP_LINEAR},Ue={[pu]:n.NEVER,[_u]:n.ALWAYS,[mu]:n.LESS,[ph]:n.LEQUAL,[gu]:n.EQUAL,[yu]:n.GEQUAL,[vu]:n.GREATER,[xu]:n.NOTEQUAL};function tt(T,w){if(w.type===Ei&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Ui||w.magFilter===xc||w.magFilter===Do||w.magFilter===Ls||w.minFilter===Ui||w.minFilter===xc||w.minFilter===Do||w.minFilter===Ls)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,Te[w.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,Te[w.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,Te[w.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,Ce[w.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,Ce[w.minFilter]),w.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,Ue[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===_i||w.minFilter!==Do&&w.minFilter!==Ls||w.type===Ei&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function st(T,w){let H=!1;T.__webglInit===void 0&&(T.__webglInit=!0,w.addEventListener("dispose",D));let le=w.source,ee=f.get(le);ee===void 0&&(ee={},f.set(le,ee));let oe=J(w);if(oe!==T.__cacheKey){ee[oe]===void 0&&(ee[oe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),ee[oe].usedTimes++;let $e=ee[T.__cacheKey];$e!==void 0&&(ee[T.__cacheKey].usedTimes--,$e.usedTimes===0&&E(w)),T.__cacheKey=oe,T.__webglTexture=ee[oe].texture}return H}function fe(T,w,H){let le=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(le=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(le=n.TEXTURE_3D);let ee=st(T,w),oe=w.source;t.bindTexture(le,T.__webglTexture,n.TEXTURE0+H);let $e=i.get(oe);if(oe.version!==$e.__version||ee===!0){t.activeTexture(n.TEXTURE0+H);let Ne=Dt.getPrimaries(Dt.workingColorSpace),Fe=w.colorSpace===us?null:Dt.getPrimaries(w.colorSpace),gt=w.colorSpace===us||Ne===Fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Re=b(w.image,!1,s.maxTextureSize);Re=Le(w,Re);let Ye=r.convert(w.format,w.colorSpace),ce=r.convert(w.type),Ee=I(w.internalFormat,Ye,ce,w.colorSpace,w.isVideoTexture);tt(le,w);let de,Xe=w.mipmaps,Se=w.isVideoTexture!==!0,at=$e.__version===void 0||ee===!0,B=oe.dataReady,be=O(w,Re);if(w.isDepthTexture)Ee=M(w.format===Qs,w.type),at&&(Se?t.texStorage2D(n.TEXTURE_2D,1,Ee,Re.width,Re.height):t.texImage2D(n.TEXTURE_2D,0,Ee,Re.width,Re.height,0,Ye,ce,null));else if(w.isDataTexture)if(Xe.length>0){Se&&at&&t.texStorage2D(n.TEXTURE_2D,be,Ee,Xe[0].width,Xe[0].height);for(let ie=0,ve=Xe.length;ie<ve;ie++)de=Xe[ie],Se?B&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,de.width,de.height,Ye,ce,de.data):t.texImage2D(n.TEXTURE_2D,ie,Ee,de.width,de.height,0,Ye,ce,de.data);w.generateMipmaps=!1}else Se?(at&&t.texStorage2D(n.TEXTURE_2D,be,Ee,Re.width,Re.height),B&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Re.width,Re.height,Ye,ce,Re.data)):t.texImage2D(n.TEXTURE_2D,0,Ee,Re.width,Re.height,0,Ye,ce,Re.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Se&&at&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,Ee,Xe[0].width,Xe[0].height,Re.depth);for(let ie=0,ve=Xe.length;ie<ve;ie++)if(de=Xe[ie],w.format!==Ti)if(Ye!==null)if(Se){if(B)if(w.layerUpdates.size>0){let Oe=wh(de.width,de.height,w.format,w.type);for(let Ve of w.layerUpdates){let ft=de.data.subarray(Ve*Oe/de.data.BYTES_PER_ELEMENT,(Ve+1)*Oe/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,Ve,de.width,de.height,1,Ye,ft)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,de.width,de.height,Re.depth,Ye,de.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ie,Ee,de.width,de.height,Re.depth,0,de.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?B&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,de.width,de.height,Re.depth,Ye,ce,de.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ie,Ee,de.width,de.height,Re.depth,0,Ye,ce,de.data)}else{Se&&at&&t.texStorage2D(n.TEXTURE_2D,be,Ee,Xe[0].width,Xe[0].height);for(let ie=0,ve=Xe.length;ie<ve;ie++)de=Xe[ie],w.format!==Ti?Ye!==null?Se?B&&t.compressedTexSubImage2D(n.TEXTURE_2D,ie,0,0,de.width,de.height,Ye,de.data):t.compressedTexImage2D(n.TEXTURE_2D,ie,Ee,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?B&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,de.width,de.height,Ye,ce,de.data):t.texImage2D(n.TEXTURE_2D,ie,Ee,de.width,de.height,0,Ye,ce,de.data)}else if(w.isDataArrayTexture)if(Se){if(at&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,Ee,Re.width,Re.height,Re.depth),B)if(w.layerUpdates.size>0){let ie=wh(Re.width,Re.height,w.format,w.type);for(let ve of w.layerUpdates){let Oe=Re.data.subarray(ve*ie/Re.data.BYTES_PER_ELEMENT,(ve+1)*ie/Re.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ve,Re.width,Re.height,1,Ye,ce,Oe)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Re.width,Re.height,Re.depth,Ye,ce,Re.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ee,Re.width,Re.height,Re.depth,0,Ye,ce,Re.data);else if(w.isData3DTexture)Se?(at&&t.texStorage3D(n.TEXTURE_3D,be,Ee,Re.width,Re.height,Re.depth),B&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Re.width,Re.height,Re.depth,Ye,ce,Re.data)):t.texImage3D(n.TEXTURE_3D,0,Ee,Re.width,Re.height,Re.depth,0,Ye,ce,Re.data);else if(w.isFramebufferTexture){if(at)if(Se)t.texStorage2D(n.TEXTURE_2D,be,Ee,Re.width,Re.height);else{let ie=Re.width,ve=Re.height;for(let Oe=0;Oe<be;Oe++)t.texImage2D(n.TEXTURE_2D,Oe,Ee,ie,ve,0,Ye,ce,null),ie>>=1,ve>>=1}}else if(Xe.length>0){if(Se&&at){let ie=Me(Xe[0]);t.texStorage2D(n.TEXTURE_2D,be,Ee,ie.width,ie.height)}for(let ie=0,ve=Xe.length;ie<ve;ie++)de=Xe[ie],Se?B&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,Ye,ce,de):t.texImage2D(n.TEXTURE_2D,ie,Ee,Ye,ce,de);w.generateMipmaps=!1}else if(Se){if(at){let ie=Me(Re);t.texStorage2D(n.TEXTURE_2D,be,Ee,ie.width,ie.height)}B&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ye,ce,Re)}else t.texImage2D(n.TEXTURE_2D,0,Ee,Ye,ce,Re);v(w)&&p(le),$e.__version=oe.version,w.onUpdate&&w.onUpdate(w)}T.__version=w.version}function ye(T,w,H){if(w.image.length!==6)return;let le=st(T,w),ee=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+H);let oe=i.get(ee);if(ee.version!==oe.__version||le===!0){t.activeTexture(n.TEXTURE0+H);let $e=Dt.getPrimaries(Dt.workingColorSpace),Ne=w.colorSpace===us?null:Dt.getPrimaries(w.colorSpace),Fe=w.colorSpace===us||$e===Ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let gt=w.isCompressedTexture||w.image[0].isCompressedTexture,Re=w.image[0]&&w.image[0].isDataTexture,Ye=[];for(let ve=0;ve<6;ve++)!gt&&!Re?Ye[ve]=b(w.image[ve],!0,s.maxCubemapSize):Ye[ve]=Re?w.image[ve].image:w.image[ve],Ye[ve]=Le(w,Ye[ve]);let ce=Ye[0],Ee=r.convert(w.format,w.colorSpace),de=r.convert(w.type),Xe=I(w.internalFormat,Ee,de,w.colorSpace),Se=w.isVideoTexture!==!0,at=oe.__version===void 0||le===!0,B=ee.dataReady,be=O(w,ce);tt(n.TEXTURE_CUBE_MAP,w);let ie;if(gt){Se&&at&&t.texStorage2D(n.TEXTURE_CUBE_MAP,be,Xe,ce.width,ce.height);for(let ve=0;ve<6;ve++){ie=Ye[ve].mipmaps;for(let Oe=0;Oe<ie.length;Oe++){let Ve=ie[Oe];w.format!==Ti?Ee!==null?Se?B&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Oe,0,0,Ve.width,Ve.height,Ee,Ve.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Oe,Xe,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Oe,0,0,Ve.width,Ve.height,Ee,de,Ve.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Oe,Xe,Ve.width,Ve.height,0,Ee,de,Ve.data)}}}else{if(ie=w.mipmaps,Se&&at){ie.length>0&&be++;let ve=Me(Ye[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,be,Xe,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(Re){Se?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,Ye[ve].width,Ye[ve].height,Ee,de,Ye[ve].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Xe,Ye[ve].width,Ye[ve].height,0,Ee,de,Ye[ve].data);for(let Oe=0;Oe<ie.length;Oe++){let ft=ie[Oe].image[ve].image;Se?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Oe+1,0,0,ft.width,ft.height,Ee,de,ft.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Oe+1,Xe,ft.width,ft.height,0,Ee,de,ft.data)}}else{Se?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,Ee,de,Ye[ve]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Xe,Ee,de,Ye[ve]);for(let Oe=0;Oe<ie.length;Oe++){let Ve=ie[Oe];Se?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Oe+1,0,0,Ee,de,Ve.image[ve]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Oe+1,Xe,Ee,de,Ve.image[ve])}}}v(w)&&p(n.TEXTURE_CUBE_MAP),oe.__version=ee.version,w.onUpdate&&w.onUpdate(w)}T.__version=w.version}function Ie(T,w,H,le,ee,oe){let $e=r.convert(H.format,H.colorSpace),Ne=r.convert(H.type),Fe=I(H.internalFormat,$e,Ne,H.colorSpace),gt=i.get(w),Re=i.get(H);if(Re.__renderTarget=w,!gt.__hasExternalTextures){let Ye=Math.max(1,w.width>>oe),ce=Math.max(1,w.height>>oe);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,oe,Fe,Ye,ce,w.depth,0,$e,Ne,null):t.texImage2D(ee,oe,Fe,Ye,ce,0,$e,Ne,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),z(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,ee,Re.__webglTexture,0,je(w)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,le,ee,Re.__webglTexture,oe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function De(T,w,H){if(n.bindRenderbuffer(n.RENDERBUFFER,T),w.depthBuffer){let le=w.depthTexture,ee=le&&le.isDepthTexture?le.type:null,oe=M(w.stencilBuffer,ee),$e=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ne=je(w);z(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ne,oe,w.width,w.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ne,oe,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,oe,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,$e,n.RENDERBUFFER,T)}else{let le=w.textures;for(let ee=0;ee<le.length;ee++){let oe=le[ee],$e=r.convert(oe.format,oe.colorSpace),Ne=r.convert(oe.type),Fe=I(oe.internalFormat,$e,Ne,oe.colorSpace),gt=je(w);H&&z(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt,Fe,w.width,w.height):z(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt,Fe,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Fe,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ot(T,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let le=i.get(w.depthTexture);le.__renderTarget=w,(!le.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),ne(w.depthTexture,0);let ee=le.__webglTexture,oe=je(w);if(w.depthTexture.format===Js)z(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ee,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ee,0);else if(w.depthTexture.format===Qs)z(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ee,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function Ke(T){let w=i.get(T),H=T.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==T.depthTexture){let le=T.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),le){let ee=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,le.removeEventListener("dispose",ee)};le.addEventListener("dispose",ee),w.__depthDisposeCallback=ee}w.__boundDepthTexture=le}if(T.depthTexture&&!w.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");ot(w.__webglFramebuffer,T)}else if(H){w.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[le]),w.__webglDepthbuffer[le]===void 0)w.__webglDepthbuffer[le]=n.createRenderbuffer(),De(w.__webglDepthbuffer[le],T,!1);else{let ee=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=w.__webglDepthbuffer[le];n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,oe)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),De(w.__webglDepthbuffer,T,!1);else{let le=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,ee)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function nt(T,w,H){let le=i.get(T);w!==void 0&&Ie(le.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Ke(T)}function se(T){let w=T.texture,H=i.get(T),le=i.get(w);T.addEventListener("dispose",N);let ee=T.textures,oe=T.isWebGLCubeRenderTarget===!0,$e=ee.length>1;if($e||(le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture()),le.__version=w.version,o.memory.textures++),oe){H.__webglFramebuffer=[];for(let Ne=0;Ne<6;Ne++)if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer[Ne]=[];for(let Fe=0;Fe<w.mipmaps.length;Fe++)H.__webglFramebuffer[Ne][Fe]=n.createFramebuffer()}else H.__webglFramebuffer[Ne]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer=[];for(let Ne=0;Ne<w.mipmaps.length;Ne++)H.__webglFramebuffer[Ne]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if($e)for(let Ne=0,Fe=ee.length;Ne<Fe;Ne++){let gt=i.get(ee[Ne]);gt.__webglTexture===void 0&&(gt.__webglTexture=n.createTexture(),o.memory.textures++)}if(T.samples>0&&z(T)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Ne=0;Ne<ee.length;Ne++){let Fe=ee[Ne];H.__webglColorRenderbuffer[Ne]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[Ne]);let gt=r.convert(Fe.format,Fe.colorSpace),Re=r.convert(Fe.type),Ye=I(Fe.internalFormat,gt,Re,Fe.colorSpace,T.isXRRenderTarget===!0),ce=je(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,ce,Ye,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.RENDERBUFFER,H.__webglColorRenderbuffer[Ne])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),De(H.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(oe){t.bindTexture(n.TEXTURE_CUBE_MAP,le.__webglTexture),tt(n.TEXTURE_CUBE_MAP,w);for(let Ne=0;Ne<6;Ne++)if(w.mipmaps&&w.mipmaps.length>0)for(let Fe=0;Fe<w.mipmaps.length;Fe++)Ie(H.__webglFramebuffer[Ne][Fe],T,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Fe);else Ie(H.__webglFramebuffer[Ne],T,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0);v(w)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if($e){for(let Ne=0,Fe=ee.length;Ne<Fe;Ne++){let gt=ee[Ne],Re=i.get(gt);t.bindTexture(n.TEXTURE_2D,Re.__webglTexture),tt(n.TEXTURE_2D,gt),Ie(H.__webglFramebuffer,T,gt,n.COLOR_ATTACHMENT0+Ne,n.TEXTURE_2D,0),v(gt)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let Ne=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Ne=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ne,le.__webglTexture),tt(Ne,w),w.mipmaps&&w.mipmaps.length>0)for(let Fe=0;Fe<w.mipmaps.length;Fe++)Ie(H.__webglFramebuffer[Fe],T,w,n.COLOR_ATTACHMENT0,Ne,Fe);else Ie(H.__webglFramebuffer,T,w,n.COLOR_ATTACHMENT0,Ne,0);v(w)&&p(Ne),t.unbindTexture()}T.depthBuffer&&Ke(T)}function _e(T){let w=T.textures;for(let H=0,le=w.length;H<le;H++){let ee=w[H];if(v(ee)){let oe=S(T),$e=i.get(ee).__webglTexture;t.bindTexture(oe,$e),p(oe),t.unbindTexture()}}}let mt=[],V=[];function kt(T){if(T.samples>0){if(z(T)===!1){let w=T.textures,H=T.width,le=T.height,ee=n.COLOR_BUFFER_BIT,oe=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$e=i.get(T),Ne=w.length>1;if(Ne)for(let Fe=0;Fe<w.length;Fe++)t.bindFramebuffer(n.FRAMEBUFFER,$e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,$e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,$e.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,$e.__webglFramebuffer);for(let Fe=0;Fe<w.length;Fe++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),Ne){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,$e.__webglColorRenderbuffer[Fe]);let gt=i.get(w[Fe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,gt,0)}n.blitFramebuffer(0,0,H,le,0,0,H,le,ee,n.NEAREST),c===!0&&(mt.length=0,V.length=0,mt.push(n.COLOR_ATTACHMENT0+Fe),T.depthBuffer&&T.resolveDepthBuffer===!1&&(mt.push(oe),V.push(oe),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,V)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,mt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ne)for(let Fe=0;Fe<w.length;Fe++){t.bindFramebuffer(n.FRAMEBUFFER,$e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.RENDERBUFFER,$e.__webglColorRenderbuffer[Fe]);let gt=i.get(w[Fe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,$e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.TEXTURE_2D,gt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,$e.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){let w=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function je(T){return Math.min(s.maxSamples,T.samples)}function z(T){let w=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function me(T){let w=o.render.frame;u.get(T)!==w&&(u.set(T,w),T.update())}function Le(T,w){let H=T.colorSpace,le=T.format,ee=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||H!==bi&&H!==us&&(Dt.getTransfer(H)===Gt?(le!==Ti||ee!==Xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),w}function Me(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(h.width=T.naturalWidth||T.width,h.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(h.width=T.displayWidth,h.height=T.displayHeight):(h.width=T.width,h.height=T.height),h}this.allocateTextureUnit=X,this.resetTextureUnits=W,this.setTexture2D=ne,this.setTexture2DArray=j,this.setTexture3D=ue,this.setTextureCube=K,this.rebindTextures=nt,this.setupRenderTarget=se,this.updateRenderTargetMipmap=_e,this.updateMultisampleRenderTarget=kt,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=Ie,this.useMultisampledRTT=z}function n0(n,e){function t(i,s=us){let r,o=Dt.getTransfer(s);if(i===Xi)return n.UNSIGNED_BYTE;if(i===_c)return n.UNSIGNED_SHORT_4_4_4_4;if(i===bc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===oh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===sh)return n.BYTE;if(i===rh)return n.SHORT;if(i===$r)return n.UNSIGNED_SHORT;if(i===yc)return n.INT;if(i===ks)return n.UNSIGNED_INT;if(i===Ei)return n.FLOAT;if(i===Yr)return n.HALF_FLOAT;if(i===ah)return n.ALPHA;if(i===ch)return n.RGB;if(i===Ti)return n.RGBA;if(i===lh)return n.LUMINANCE;if(i===hh)return n.LUMINANCE_ALPHA;if(i===Js)return n.DEPTH_COMPONENT;if(i===Qs)return n.DEPTH_STENCIL;if(i===dh)return n.RED;if(i===wc)return n.RED_INTEGER;if(i===uh)return n.RG;if(i===Mc)return n.RG_INTEGER;if(i===Sc)return n.RGBA_INTEGER;if(i===Uo||i===No||i===Fo||i===Oo)if(o===Gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===No)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ec||i===Tc||i===Ac||i===Cc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ec)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Tc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Rc||i===Ic||i===Pc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Rc||i===Ic)return o===Gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Pc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Lc||i===kc||i===Dc||i===Uc||i===Nc||i===Fc||i===Oc||i===Bc||i===zc||i===Vc||i===Hc||i===Gc||i===Wc||i===Xc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Lc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===kc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Dc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Uc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Nc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Oc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Bc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===zc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Vc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Hc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Gc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Wc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Xc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Bo||i===qc||i===$c)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Bo)return o===Gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===qc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===$c)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===fh||i===Yc||i===Zc||i===Jc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Bo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Yc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Zc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Jc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===lr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var i0={type:"move"},Xo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(let b of e.hand.values()){let v=t.getJointPose(b,i),p=this._getHandJoint(h,b);v!==null&&(p.matrix.fromArray(v.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=v.radius),p.visible=v!==null}let u=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],f=u.position.distanceTo(d.position),m=.02,l=.005;h.inputState.pinching&&f>m+l?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&f<=m-l&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(i0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Tn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},s0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,r0=`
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

}`,Uh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new fi,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new pi({vertexShader:s0,fragmentShader:r0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new jt(new Bi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nh=class extends ls{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,h=null,u=null,d=null,f=null,m=null,l=null,b=new Uh,v=t.getContextAttributes(),p=null,S=null,I=[],M=[],O=new It,D=null,N=new En;N.viewport=new Wt;let U=new En;U.viewport=new Wt;let E=[N,U],_=new ac,F=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(fe){let ye=I[fe];return ye===void 0&&(ye=new Xo,I[fe]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(fe){let ye=I[fe];return ye===void 0&&(ye=new Xo,I[fe]=ye),ye.getGripSpace()},this.getHand=function(fe){let ye=I[fe];return ye===void 0&&(ye=new Xo,I[fe]=ye),ye.getHandSpace()};function X(fe){let ye=M.indexOf(fe.inputSource);if(ye===-1)return;let Ie=I[ye];Ie!==void 0&&(Ie.update(fe.inputSource,fe.frame,h||o),Ie.dispatchEvent({type:fe.type,data:fe.inputSource}))}function J(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",ne);for(let fe=0;fe<I.length;fe++){let ye=M[fe];ye!==null&&(M[fe]=null,I[fe].disconnect(ye))}F=null,W=null,b.reset(),e.setRenderTarget(p),m=null,f=null,d=null,s=null,S=null,st.stop(),i.isPresenting=!1,e.setPixelRatio(D),e.setSize(O.width,O.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(fe){r=fe,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(fe){a=fe,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(fe){h=fe},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d},this.getFrame=function(){return l},this.getSession=function(){return s},this.setSession=async function(fe){if(s=fe,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",J),s.addEventListener("inputsourceschange",ne),v.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(O),s.renderState.layers===void 0){let ye={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,ye),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new wi(m.framebufferWidth,m.framebufferHeight,{format:Ti,type:Xi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let ye=null,Ie=null,De=null;v.depth&&(De=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=v.stencil?Qs:Js,Ie=v.stencil?lr:ks);let ot={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:r};d=new XRWebGLBinding(s,t),f=d.createProjectionLayer(ot),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new wi(f.textureWidth,f.textureHeight,{format:Ti,type:Xi,depthTexture:new To(f.textureWidth,f.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await s.requestReferenceSpace(a),st.setContext(s),st.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function ne(fe){for(let ye=0;ye<fe.removed.length;ye++){let Ie=fe.removed[ye],De=M.indexOf(Ie);De>=0&&(M[De]=null,I[De].disconnect(Ie))}for(let ye=0;ye<fe.added.length;ye++){let Ie=fe.added[ye],De=M.indexOf(Ie);if(De===-1){for(let Ke=0;Ke<I.length;Ke++)if(Ke>=M.length){M.push(Ie),De=Ke;break}else if(M[Ke]===null){M[Ke]=Ie,De=Ke;break}if(De===-1)break}let ot=I[De];ot&&ot.connect(Ie)}}let j=new Z,ue=new Z;function K(fe,ye,Ie){j.setFromMatrixPosition(ye.matrixWorld),ue.setFromMatrixPosition(Ie.matrixWorld);let De=j.distanceTo(ue),ot=ye.projectionMatrix.elements,Ke=Ie.projectionMatrix.elements,nt=ot[14]/(ot[10]-1),se=ot[14]/(ot[10]+1),_e=(ot[9]+1)/ot[5],mt=(ot[9]-1)/ot[5],V=(ot[8]-1)/ot[0],kt=(Ke[8]+1)/Ke[0],je=nt*V,z=nt*kt,me=De/(-V+kt),Le=me*-V;if(ye.matrixWorld.decompose(fe.position,fe.quaternion,fe.scale),fe.translateX(Le),fe.translateZ(me),fe.matrixWorld.compose(fe.position,fe.quaternion,fe.scale),fe.matrixWorldInverse.copy(fe.matrixWorld).invert(),ot[10]===-1)fe.projectionMatrix.copy(ye.projectionMatrix),fe.projectionMatrixInverse.copy(ye.projectionMatrixInverse);else{let Me=nt+me,T=se+me,w=je-Le,H=z+(De-Le),le=_e*se/T*Me,ee=mt*se/T*Me;fe.projectionMatrix.makePerspective(w,H,le,ee,Me,T),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert()}}function Te(fe,ye){ye===null?fe.matrixWorld.copy(fe.matrix):fe.matrixWorld.multiplyMatrices(ye.matrixWorld,fe.matrix),fe.matrixWorldInverse.copy(fe.matrixWorld).invert()}this.updateCamera=function(fe){if(s===null)return;let ye=fe.near,Ie=fe.far;b.texture!==null&&(b.depthNear>0&&(ye=b.depthNear),b.depthFar>0&&(Ie=b.depthFar)),_.near=U.near=N.near=ye,_.far=U.far=N.far=Ie,(F!==_.near||W!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),F=_.near,W=_.far),N.layers.mask=fe.layers.mask|2,U.layers.mask=fe.layers.mask|4,_.layers.mask=N.layers.mask|U.layers.mask;let De=fe.parent,ot=_.cameras;Te(_,De);for(let Ke=0;Ke<ot.length;Ke++)Te(ot[Ke],De);ot.length===2?K(_,N,U):_.projectionMatrix.copy(N.projectionMatrix),Ce(fe,_,De)};function Ce(fe,ye,Ie){Ie===null?fe.matrix.copy(ye.matrixWorld):(fe.matrix.copy(Ie.matrixWorld),fe.matrix.invert(),fe.matrix.multiply(ye.matrixWorld)),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.updateMatrixWorld(!0),fe.projectionMatrix.copy(ye.projectionMatrix),fe.projectionMatrixInverse.copy(ye.projectionMatrixInverse),fe.isPerspectiveCamera&&(fe.fov=Or*2*Math.atan(1/fe.projectionMatrix.elements[5]),fe.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(fe){c=fe,f!==null&&(f.fixedFoveation=fe),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=fe)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(_)};let Ue=null;function tt(fe,ye){if(u=ye.getViewerPose(h||o),l=ye,u!==null){let Ie=u.views;m!==null&&(e.setRenderTargetFramebuffer(S,m.framebuffer),e.setRenderTarget(S));let De=!1;Ie.length!==_.cameras.length&&(_.cameras.length=0,De=!0);for(let Ke=0;Ke<Ie.length;Ke++){let nt=Ie[Ke],se=null;if(m!==null)se=m.getViewport(nt);else{let mt=d.getViewSubImage(f,nt);se=mt.viewport,Ke===0&&(e.setRenderTargetTextures(S,mt.colorTexture,f.ignoreDepthValues?void 0:mt.depthStencilTexture),e.setRenderTarget(S))}let _e=E[Ke];_e===void 0&&(_e=new En,_e.layers.enable(Ke),_e.viewport=new Wt,E[Ke]=_e),_e.matrix.fromArray(nt.transform.matrix),_e.matrix.decompose(_e.position,_e.quaternion,_e.scale),_e.projectionMatrix.fromArray(nt.projectionMatrix),_e.projectionMatrixInverse.copy(_e.projectionMatrix).invert(),_e.viewport.set(se.x,se.y,se.width,se.height),Ke===0&&(_.matrix.copy(_e.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),De===!0&&_.cameras.push(_e)}let ot=s.enabledFeatures;if(ot&&ot.includes("depth-sensing")){let Ke=d.getDepthInformation(Ie[0]);Ke&&Ke.isValid&&Ke.texture&&b.init(e,Ke,s.renderState)}}for(let Ie=0;Ie<I.length;Ie++){let De=M[Ie],ot=I[Ie];De!==null&&ot!==void 0&&ot.update(De,ye,h||o)}Ue&&Ue(fe,ye),ye.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ye}),l=null}let st=new Ju;st.setAnimationLoop(tt),this.setAnimationLoop=function(fe){Ue=fe},this.dispose=function(){}}},pr=new Fi,o0=new Lt;function a0(n,e){function t(v,p){v.matrixAutoUpdate===!0&&v.updateMatrix(),p.value.copy(v.matrix)}function i(v,p){p.color.getRGB(v.fogColor.value,yh(n)),p.isFog?(v.fogNear.value=p.near,v.fogFar.value=p.far):p.isFogExp2&&(v.fogDensity.value=p.density)}function s(v,p,S,I,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(v,p):p.isMeshToonMaterial?(r(v,p),d(v,p)):p.isMeshPhongMaterial?(r(v,p),u(v,p)):p.isMeshStandardMaterial?(r(v,p),f(v,p),p.isMeshPhysicalMaterial&&m(v,p,M)):p.isMeshMatcapMaterial?(r(v,p),l(v,p)):p.isMeshDepthMaterial?r(v,p):p.isMeshDistanceMaterial?(r(v,p),b(v,p)):p.isMeshNormalMaterial?r(v,p):p.isLineBasicMaterial?(o(v,p),p.isLineDashedMaterial&&a(v,p)):p.isPointsMaterial?c(v,p,S,I):p.isSpriteMaterial?h(v,p):p.isShadowMaterial?(v.color.value.copy(p.color),v.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(v,p){v.opacity.value=p.opacity,p.color&&v.diffuse.value.copy(p.color),p.emissive&&v.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(v.map.value=p.map,t(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.bumpMap&&(v.bumpMap.value=p.bumpMap,t(p.bumpMap,v.bumpMapTransform),v.bumpScale.value=p.bumpScale,p.side===fn&&(v.bumpScale.value*=-1)),p.normalMap&&(v.normalMap.value=p.normalMap,t(p.normalMap,v.normalMapTransform),v.normalScale.value.copy(p.normalScale),p.side===fn&&v.normalScale.value.negate()),p.displacementMap&&(v.displacementMap.value=p.displacementMap,t(p.displacementMap,v.displacementMapTransform),v.displacementScale.value=p.displacementScale,v.displacementBias.value=p.displacementBias),p.emissiveMap&&(v.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,v.emissiveMapTransform)),p.specularMap&&(v.specularMap.value=p.specularMap,t(p.specularMap,v.specularMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest);let S=e.get(p),I=S.envMap,M=S.envMapRotation;I&&(v.envMap.value=I,pr.copy(M),pr.x*=-1,pr.y*=-1,pr.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(pr.y*=-1,pr.z*=-1),v.envMapRotation.value.setFromMatrix4(o0.makeRotationFromEuler(pr)),v.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=p.reflectivity,v.ior.value=p.ior,v.refractionRatio.value=p.refractionRatio),p.lightMap&&(v.lightMap.value=p.lightMap,v.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,v.lightMapTransform)),p.aoMap&&(v.aoMap.value=p.aoMap,v.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,v.aoMapTransform))}function o(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,p.map&&(v.map.value=p.map,t(p.map,v.mapTransform))}function a(v,p){v.dashSize.value=p.dashSize,v.totalSize.value=p.dashSize+p.gapSize,v.scale.value=p.scale}function c(v,p,S,I){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.size.value=p.size*S,v.scale.value=I*.5,p.map&&(v.map.value=p.map,t(p.map,v.uvTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function h(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.rotation.value=p.rotation,p.map&&(v.map.value=p.map,t(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function u(v,p){v.specular.value.copy(p.specular),v.shininess.value=Math.max(p.shininess,1e-4)}function d(v,p){p.gradientMap&&(v.gradientMap.value=p.gradientMap)}function f(v,p){v.metalness.value=p.metalness,p.metalnessMap&&(v.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,v.metalnessMapTransform)),v.roughness.value=p.roughness,p.roughnessMap&&(v.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,v.roughnessMapTransform)),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)}function m(v,p,S){v.ior.value=p.ior,p.sheen>0&&(v.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),v.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(v.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,v.sheenColorMapTransform)),p.sheenRoughnessMap&&(v.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,v.sheenRoughnessMapTransform))),p.clearcoat>0&&(v.clearcoat.value=p.clearcoat,v.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(v.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,v.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(v.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===fn&&v.clearcoatNormalScale.value.negate())),p.dispersion>0&&(v.dispersion.value=p.dispersion),p.iridescence>0&&(v.iridescence.value=p.iridescence,v.iridescenceIOR.value=p.iridescenceIOR,v.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(v.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,v.iridescenceMapTransform)),p.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),p.transmission>0&&(v.transmission.value=p.transmission,v.transmissionSamplerMap.value=S.texture,v.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(v.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,v.transmissionMapTransform)),v.thickness.value=p.thickness,p.thicknessMap&&(v.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=p.attenuationDistance,v.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(v.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(v.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=p.specularIntensity,v.specularColor.value.copy(p.specularColor),p.specularColorMap&&(v.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,v.specularColorMapTransform)),p.specularIntensityMap&&(v.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,v.specularIntensityMapTransform))}function l(v,p){p.matcap&&(v.matcap.value=p.matcap)}function b(v,p){let S=e.get(p).light;v.referencePosition.value.setFromMatrixPosition(S.matrixWorld),v.nearDistance.value=S.shadow.camera.near,v.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function c0(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,I){let M=I.program;i.uniformBlockBinding(S,M)}function h(S,I){let M=s[S.id];M===void 0&&(l(S),M=u(S),s[S.id]=M,S.addEventListener("dispose",v));let O=I.program;i.updateUBOMapping(S,O);let D=e.render.frame;r[S.id]!==D&&(f(S),r[S.id]=D)}function u(S){let I=d();S.__bindingPointIndex=I;let M=n.createBuffer(),O=S.__size,D=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,O,D),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,I,M),M}function d(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let I=s[S.id],M=S.uniforms,O=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,I);for(let D=0,N=M.length;D<N;D++){let U=Array.isArray(M[D])?M[D]:[M[D]];for(let E=0,_=U.length;E<_;E++){let F=U[E];if(m(F,D,E,O)===!0){let W=F.__offset,X=Array.isArray(F.value)?F.value:[F.value],J=0;for(let ne=0;ne<X.length;ne++){let j=X[ne],ue=b(j);typeof j=="number"||typeof j=="boolean"?(F.__data[0]=j,n.bufferSubData(n.UNIFORM_BUFFER,W+J,F.__data)):j.isMatrix3?(F.__data[0]=j.elements[0],F.__data[1]=j.elements[1],F.__data[2]=j.elements[2],F.__data[3]=0,F.__data[4]=j.elements[3],F.__data[5]=j.elements[4],F.__data[6]=j.elements[5],F.__data[7]=0,F.__data[8]=j.elements[6],F.__data[9]=j.elements[7],F.__data[10]=j.elements[8],F.__data[11]=0):(j.toArray(F.__data,J),J+=ue.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,W,F.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(S,I,M,O){let D=S.value,N=I+"_"+M;if(O[N]===void 0)return typeof D=="number"||typeof D=="boolean"?O[N]=D:O[N]=D.clone(),!0;{let U=O[N];if(typeof D=="number"||typeof D=="boolean"){if(U!==D)return O[N]=D,!0}else if(U.equals(D)===!1)return U.copy(D),!0}return!1}function l(S){let I=S.uniforms,M=0,O=16;for(let N=0,U=I.length;N<U;N++){let E=Array.isArray(I[N])?I[N]:[I[N]];for(let _=0,F=E.length;_<F;_++){let W=E[_],X=Array.isArray(W.value)?W.value:[W.value];for(let J=0,ne=X.length;J<ne;J++){let j=X[J],ue=b(j),K=M%O,Te=K%ue.boundary,Ce=K+Te;M+=Te,Ce!==0&&O-Ce<ue.storage&&(M+=O-Ce),W.__data=new Float32Array(ue.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=M,M+=ue.storage}}}let D=M%O;return D>0&&(M+=O-D),S.__size=M,S.__cache={},this}function b(S){let I={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(I.boundary=4,I.storage=4):S.isVector2?(I.boundary=8,I.storage=8):S.isVector3||S.isColor?(I.boundary=16,I.storage=12):S.isVector4?(I.boundary=16,I.storage=16):S.isMatrix3?(I.boundary=48,I.storage=48):S.isMatrix4?(I.boundary=64,I.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),I}function v(S){let I=S.target;I.removeEventListener("dispose",v);let M=o.indexOf(I.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[I.id]),delete s[I.id],delete r[I.id]}function p(){for(let S in s)n.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:c,update:h,dispose:p}}var jr=class{constructor(e={}){let{canvas:t=bu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let l=new Uint32Array(4),b=new Int32Array(4),v=null,p=null,S=[],I=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ln,this.toneMapping=mi,this.toneMappingExposure=1;let M=this,O=!1,D=0,N=0,U=null,E=-1,_=null,F=new Wt,W=new Wt,X=null,J=new _t(0),ne=0,j=t.width,ue=t.height,K=1,Te=null,Ce=null,Ue=new Wt(0,0,j,ue),tt=new Wt(0,0,j,ue),st=!1,fe=new Hr,ye=!1,Ie=!1,De=new Lt,ot=new Lt,Ke=new Z,nt=new Wt,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function mt(){return U===null?K:1}let V=i;function kt(A,$){return t.getContext(A,$)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${cc}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",Ve,!1),V===null){let $="webgl2";if(V=kt($,A),V===null)throw kt($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let je,z,me,Le,Me,T,w,H,le,ee,oe,$e,Ne,Fe,gt,Re,Ye,ce,Ee,de,Xe,Se,at,B;function be(){je=new Ev(V),je.init(),Se=new n0(V,je),z=new yv(V,je,e,Se),me=new e0(V,je),z.reverseDepthBuffer&&f&&me.buffers.depth.setReversed(!0),Le=new Cv(V),Me=new Vx,T=new t0(V,je,me,Me,z,Se,Le),w=new bv(M),H=new Sv(M),le=new Up(V),at=new vv(V,le),ee=new Tv(V,le,Le,at),oe=new Iv(V,ee,le,Le),Ee=new Rv(V,z,T),Re=new _v(Me),$e=new zx(M,w,H,je,z,at,Re),Ne=new a0(M,Me),Fe=new Gx,gt=new Zx(je),ce=new gv(M,w,H,me,oe,m,c),Ye=new jx(M,oe,z),B=new c0(V,Le,z,me),de=new xv(V,je,Le),Xe=new Av(V,je,Le),Le.programs=$e.programs,M.capabilities=z,M.extensions=je,M.properties=Me,M.renderLists=Fe,M.shadowMap=Ye,M.state=me,M.info=Le}be();let ie=new Nh(M,V);this.xr=ie,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let A=je.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=je.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(A){A!==void 0&&(K=A,this.setSize(j,ue,!1))},this.getSize=function(A){return A.set(j,ue)},this.setSize=function(A,$,re=!0){if(ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=A,ue=$,t.width=Math.floor(A*K),t.height=Math.floor($*K),re===!0&&(t.style.width=A+"px",t.style.height=$+"px"),this.setViewport(0,0,A,$)},this.getDrawingBufferSize=function(A){return A.set(j*K,ue*K).floor()},this.setDrawingBufferSize=function(A,$,re){j=A,ue=$,K=re,t.width=Math.floor(A*re),t.height=Math.floor($*re),this.setViewport(0,0,A,$)},this.getCurrentViewport=function(A){return A.copy(F)},this.getViewport=function(A){return A.copy(Ue)},this.setViewport=function(A,$,re,y){A.isVector4?Ue.set(A.x,A.y,A.z,A.w):Ue.set(A,$,re,y),me.viewport(F.copy(Ue).multiplyScalar(K).round())},this.getScissor=function(A){return A.copy(tt)},this.setScissor=function(A,$,re,y){A.isVector4?tt.set(A.x,A.y,A.z,A.w):tt.set(A,$,re,y),me.scissor(W.copy(tt).multiplyScalar(K).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(A){me.setScissorTest(st=A)},this.setOpaqueSort=function(A){Te=A},this.setTransparentSort=function(A){Ce=A},this.getClearColor=function(A){return A.copy(ce.getClearColor())},this.setClearColor=function(){ce.setClearColor.apply(ce,arguments)},this.getClearAlpha=function(){return ce.getClearAlpha()},this.setClearAlpha=function(){ce.setClearAlpha.apply(ce,arguments)},this.clear=function(A=!0,$=!0,re=!0){let y=0;if(A){let C=!1;if(U!==null){let G=U.texture.format;C=G===Sc||G===Mc||G===wc}if(C){let G=U.texture.type,he=G===Xi||G===ks||G===$r||G===lr||G===_c||G===bc,pe=ce.getClearColor(),He=ce.getClearAlpha(),ct=pe.r,Qe=pe.g,Ze=pe.b;he?(l[0]=ct,l[1]=Qe,l[2]=Ze,l[3]=He,V.clearBufferuiv(V.COLOR,0,l)):(b[0]=ct,b[1]=Qe,b[2]=Ze,b[3]=He,V.clearBufferiv(V.COLOR,0,b))}else y|=V.COLOR_BUFFER_BIT}$&&(y|=V.DEPTH_BUFFER_BIT),re&&(y|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),ce.dispose(),Fe.dispose(),gt.dispose(),Me.dispose(),w.dispose(),H.dispose(),oe.dispose(),at.dispose(),B.dispose(),$e.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",$n),ie.removeEventListener("sessionend",tn),An.stop()};function ve(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function Oe(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;let A=Le.autoReset,$=Ye.enabled,re=Ye.autoUpdate,y=Ye.needsUpdate,C=Ye.type;be(),Le.autoReset=A,Ye.enabled=$,Ye.autoUpdate=re,Ye.needsUpdate=y,Ye.type=C}function Ve(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ft(A){let $=A.target;$.removeEventListener("dispose",ft),Nt($)}function Nt(A){Xt(A),Me.remove(A)}function Xt(A){let $=Me.get(A).programs;$!==void 0&&($.forEach(function(re){$e.releaseProgram(re)}),A.isShaderMaterial&&$e.releaseShaderCache(A))}this.renderBufferDirect=function(A,$,re,y,C,G){$===null&&($=se);let he=C.isMesh&&C.matrixWorld.determinant()<0,pe=Cn(A,$,re,y,C);me.setMaterial(y,he);let He=re.index,ct=1;if(y.wireframe===!0){if(He=ee.getWireframeAttribute(re),He===void 0)return;ct=2}let Qe=re.drawRange,Ze=re.attributes.position,Et=Qe.start*ct,ut=(Qe.start+Qe.count)*ct;G!==null&&(Et=Math.max(Et,G.start*ct),ut=Math.min(ut,(G.start+G.count)*ct)),He!==null?(Et=Math.max(Et,0),ut=Math.min(ut,He.count)):Ze!=null&&(Et=Math.max(Et,0),ut=Math.min(ut,Ze.count));let $t=ut-Et;if($t<0||$t===1/0)return;at.setup(C,y,pe,re,He);let Tt,wt=de;if(He!==null&&(Tt=le.get(He),wt=Xe,wt.setIndex(Tt)),C.isMesh)y.wireframe===!0?(me.setLineWidth(y.wireframeLinewidth*mt()),wt.setMode(V.LINES)):wt.setMode(V.TRIANGLES);else if(C.isLine){let ht=y.linewidth;ht===void 0&&(ht=1),me.setLineWidth(ht*mt()),C.isLineSegments?wt.setMode(V.LINES):C.isLineLoop?wt.setMode(V.LINE_LOOP):wt.setMode(V.LINE_STRIP)}else C.isPoints?wt.setMode(V.POINTS):C.isSprite&&wt.setMode(V.TRIANGLES);if(C.isBatchedMesh)if(C._multiDrawInstances!==null)wt.renderMultiDrawInstances(C._multiDrawStarts,C._multiDrawCounts,C._multiDrawCount,C._multiDrawInstances);else if(je.get("WEBGL_multi_draw"))wt.renderMultiDraw(C._multiDrawStarts,C._multiDrawCounts,C._multiDrawCount);else{let ht=C._multiDrawStarts,St=C._multiDrawCounts,vt=C._multiDrawCount,pn=He?le.get(He).bytesPerElement:1,Hn=Me.get(y).currentProgram.getUniforms();for(let nn=0;nn<vt;nn++)Hn.setValue(V,"_gl_DrawID",nn),wt.render(ht[nn]/pn,St[nn])}else if(C.isInstancedMesh)wt.renderInstances(Et,$t,C.count);else if(re.isInstancedBufferGeometry){let ht=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,St=Math.min(re.instanceCount,ht);wt.renderInstances(Et,$t,St)}else wt.render(Et,$t)};function bt(A,$,re){A.transparent===!0&&A.side===Dn&&A.forceSinglePass===!1?(A.side=fn,A.needsUpdate=!0,Yn(A,$,re),A.side=ui,A.needsUpdate=!0,Yn(A,$,re),A.side=Dn):Yn(A,$,re)}this.compile=function(A,$,re=null){re===null&&(re=A),p=gt.get(re),p.init($),I.push(p),re.traverseVisible(function(C){C.isLight&&C.layers.test($.layers)&&(p.pushLight(C),C.castShadow&&p.pushShadow(C))}),A!==re&&A.traverseVisible(function(C){C.isLight&&C.layers.test($.layers)&&(p.pushLight(C),C.castShadow&&p.pushShadow(C))}),p.setupLights();let y=new Set;return A.traverse(function(C){if(!(C.isMesh||C.isPoints||C.isLine||C.isSprite))return;let G=C.material;if(G)if(Array.isArray(G))for(let he=0;he<G.length;he++){let pe=G[he];bt(pe,re,C),y.add(pe)}else bt(G,re,C),y.add(G)}),I.pop(),p=null,y},this.compileAsync=function(A,$,re=null){let y=this.compile(A,$,re);return new Promise(C=>{function G(){if(y.forEach(function(he){Me.get(he).currentProgram.isReady()&&y.delete(he)}),y.size===0){C(A);return}setTimeout(G,10)}je.get("KHR_parallel_shader_compile")!==null?G():setTimeout(G,10)})};let qt=null;function hn(A){qt&&qt(A)}function $n(){An.stop()}function tn(){An.start()}let An=new Ju;An.setAnimationLoop(hn),typeof self<"u"&&An.setContext(self),this.setAnimationLoop=function(A){qt=A,ie.setAnimationLoop(A),A===null?An.stop():An.start()},ie.addEventListener("sessionstart",$n),ie.addEventListener("sessionend",tn),this.render=function(A,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera($),$=ie.getCamera()),A.isScene===!0&&A.onBeforeRender(M,A,$,U),p=gt.get(A,I.length),p.init($),I.push(p),ot.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),fe.setFromProjectionMatrix(ot),Ie=this.localClippingEnabled,ye=Re.init(this.clippingPlanes,Ie),v=Fe.get(A,S.length),v.init(),S.push(v),ie.enabled===!0&&ie.isPresenting===!0){let G=M.xr.getDepthSensingMesh();G!==null&&zn(G,$,-1/0,M.sortObjects)}zn(A,$,0,M.sortObjects),v.finish(),M.sortObjects===!0&&v.sort(Te,Ce),_e=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,_e&&ce.addToRenderList(v,A),this.info.render.frame++,ye===!0&&Re.beginShadows();let re=p.state.shadowsArray;Ye.render(re,A,$),ye===!0&&Re.endShadows(),this.info.autoReset===!0&&this.info.reset();let y=v.opaque,C=v.transmissive;if(p.setupLights(),$.isArrayCamera){let G=$.cameras;if(C.length>0)for(let he=0,pe=G.length;he<pe;he++){let He=G[he];on(y,C,A,He)}_e&&ce.render(A);for(let he=0,pe=G.length;he<pe;he++){let He=G[he];Vn(v,A,He,He.viewport)}}else C.length>0&&on(y,C,A,$),_e&&ce.render(A),Vn(v,A,$);U!==null&&(T.updateMultisampleRenderTarget(U),T.updateRenderTargetMipmap(U)),A.isScene===!0&&A.onAfterRender(M,A,$),at.resetDefaultState(),E=-1,_=null,I.pop(),I.length>0?(p=I[I.length-1],ye===!0&&Re.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?v=S[S.length-1]:v=null};function zn(A,$,re,y){if(A.visible===!1)return;if(A.layers.test($.layers)){if(A.isGroup)re=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update($);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||fe.intersectsSprite(A)){y&&nt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ot);let he=oe.update(A),pe=A.material;pe.visible&&v.push(A,he,pe,re,nt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||fe.intersectsObject(A))){let he=oe.update(A),pe=A.material;if(y&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),nt.copy(A.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),nt.copy(he.boundingSphere.center)),nt.applyMatrix4(A.matrixWorld).applyMatrix4(ot)),Array.isArray(pe)){let He=he.groups;for(let ct=0,Qe=He.length;ct<Qe;ct++){let Ze=He[ct],Et=pe[Ze.materialIndex];Et&&Et.visible&&v.push(A,he,Et,re,nt.z,Ze)}}else pe.visible&&v.push(A,he,pe,re,nt.z,null)}}let G=A.children;for(let he=0,pe=G.length;he<pe;he++)zn(G[he],$,re,y)}function Vn(A,$,re,y){let C=A.opaque,G=A.transmissive,he=A.transparent;p.setupLightsView(re),ye===!0&&Re.setGlobalState(M.clippingPlanes,re),y&&me.viewport(F.copy(y)),C.length>0&&ri(C,$,re),G.length>0&&ri(G,$,re),he.length>0&&ri(he,$,re),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function on(A,$,re,y){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[y.id]===void 0&&(p.state.transmissionRenderTarget[y.id]=new wi(1,1,{generateMipmaps:!0,type:je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float")?Yr:Xi,minFilter:Ls,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Dt.workingColorSpace}));let G=p.state.transmissionRenderTarget[y.id],he=y.viewport||F;G.setSize(he.z,he.w);let pe=M.getRenderTarget();M.setRenderTarget(G),M.getClearColor(J),ne=M.getClearAlpha(),ne<1&&M.setClearColor(16777215,.5),M.clear(),_e&&ce.render(re);let He=M.toneMapping;M.toneMapping=mi;let ct=y.viewport;if(y.viewport!==void 0&&(y.viewport=void 0),p.setupLightsView(y),ye===!0&&Re.setGlobalState(M.clippingPlanes,y),ri(A,re,y),T.updateMultisampleRenderTarget(G),T.updateRenderTargetMipmap(G),je.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let Ze=0,Et=$.length;Ze<Et;Ze++){let ut=$[Ze],$t=ut.object,Tt=ut.geometry,wt=ut.material,ht=ut.group;if(wt.side===Dn&&$t.layers.test(y.layers)){let St=wt.side;wt.side=fn,wt.needsUpdate=!0,wn($t,re,y,Tt,wt,ht),wt.side=St,wt.needsUpdate=!0,Qe=!0}}Qe===!0&&(T.updateMultisampleRenderTarget(G),T.updateRenderTargetMipmap(G))}M.setRenderTarget(pe),M.setClearColor(J,ne),ct!==void 0&&(y.viewport=ct),M.toneMapping=He}function ri(A,$,re){let y=$.isScene===!0?$.overrideMaterial:null;for(let C=0,G=A.length;C<G;C++){let he=A[C],pe=he.object,He=he.geometry,ct=y===null?he.material:y,Qe=he.group;pe.layers.test(re.layers)&&wn(pe,$,re,He,ct,Qe)}}function wn(A,$,re,y,C,G){A.onBeforeRender(M,$,re,y,C,G),A.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),C.onBeforeRender(M,$,re,y,A,G),C.transparent===!0&&C.side===Dn&&C.forceSinglePass===!1?(C.side=fn,C.needsUpdate=!0,M.renderBufferDirect(re,$,y,C,A,G),C.side=ui,C.needsUpdate=!0,M.renderBufferDirect(re,$,y,C,A,G),C.side=Dn):M.renderBufferDirect(re,$,y,C,A,G),A.onAfterRender(M,$,re,y,C,G)}function Yn(A,$,re){$.isScene!==!0&&($=se);let y=Me.get(A),C=p.state.lights,G=p.state.shadowsArray,he=C.state.version,pe=$e.getParameters(A,C.state,G,$,re),He=$e.getProgramCacheKey(pe),ct=y.programs;y.environment=A.isMeshStandardMaterial?$.environment:null,y.fog=$.fog,y.envMap=(A.isMeshStandardMaterial?H:w).get(A.envMap||y.environment),y.envMapRotation=y.environment!==null&&A.envMap===null?$.environmentRotation:A.envMapRotation,ct===void 0&&(A.addEventListener("dispose",ft),ct=new Map,y.programs=ct);let Qe=ct.get(He);if(Qe!==void 0){if(y.currentProgram===Qe&&y.lightsStateVersion===he)return an(A,pe),Qe}else pe.uniforms=$e.getUniforms(A),A.onBeforeCompile(pe,M),Qe=$e.acquireProgram(pe,He),ct.set(He,Qe),y.uniforms=pe.uniforms;let Ze=y.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ze.clippingPlanes=Re.uniform),an(A,pe),y.needsLights=vi(A),y.lightsStateVersion=he,y.needsLights&&(Ze.ambientLightColor.value=C.state.ambient,Ze.lightProbe.value=C.state.probe,Ze.directionalLights.value=C.state.directional,Ze.directionalLightShadows.value=C.state.directionalShadow,Ze.spotLights.value=C.state.spot,Ze.spotLightShadows.value=C.state.spotShadow,Ze.rectAreaLights.value=C.state.rectArea,Ze.ltc_1.value=C.state.rectAreaLTC1,Ze.ltc_2.value=C.state.rectAreaLTC2,Ze.pointLights.value=C.state.point,Ze.pointLightShadows.value=C.state.pointShadow,Ze.hemisphereLights.value=C.state.hemi,Ze.directionalShadowMap.value=C.state.directionalShadowMap,Ze.directionalShadowMatrix.value=C.state.directionalShadowMatrix,Ze.spotShadowMap.value=C.state.spotShadowMap,Ze.spotLightMatrix.value=C.state.spotLightMatrix,Ze.spotLightMap.value=C.state.spotLightMap,Ze.pointShadowMap.value=C.state.pointShadowMap,Ze.pointShadowMatrix.value=C.state.pointShadowMatrix),y.currentProgram=Qe,y.uniformsList=null,Qe}function zi(A){if(A.uniformsList===null){let $=A.currentProgram.getUniforms();A.uniformsList=Kr.seqWithValue($.seq,A.uniforms)}return A.uniformsList}function an(A,$){let re=Me.get(A);re.outputColorSpace=$.outputColorSpace,re.batching=$.batching,re.batchingColor=$.batchingColor,re.instancing=$.instancing,re.instancingColor=$.instancingColor,re.instancingMorph=$.instancingMorph,re.skinning=$.skinning,re.morphTargets=$.morphTargets,re.morphNormals=$.morphNormals,re.morphColors=$.morphColors,re.morphTargetsCount=$.morphTargetsCount,re.numClippingPlanes=$.numClippingPlanes,re.numIntersection=$.numClipIntersection,re.vertexAlphas=$.vertexAlphas,re.vertexTangents=$.vertexTangents,re.toneMapping=$.toneMapping}function Cn(A,$,re,y,C){$.isScene!==!0&&($=se),T.resetTextureUnits();let G=$.fog,he=y.isMeshStandardMaterial?$.environment:null,pe=U===null?M.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:bi,He=(y.isMeshStandardMaterial?H:w).get(y.envMap||he),ct=y.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,Qe=!!re.attributes.tangent&&(!!y.normalMap||y.anisotropy>0),Ze=!!re.morphAttributes.position,Et=!!re.morphAttributes.normal,ut=!!re.morphAttributes.color,$t=mi;y.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&($t=M.toneMapping);let Tt=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,wt=Tt!==void 0?Tt.length:0,ht=Me.get(y),St=p.state.lights;if(ye===!0&&(Ie===!0||A!==_)){let zt=A===_&&y.id===E;Re.setState(y,A,zt)}let vt=!1;y.version===ht.__version?(ht.needsLights&&ht.lightsStateVersion!==St.state.version||ht.outputColorSpace!==pe||C.isBatchedMesh&&ht.batching===!1||!C.isBatchedMesh&&ht.batching===!0||C.isBatchedMesh&&ht.batchingColor===!0&&C.colorTexture===null||C.isBatchedMesh&&ht.batchingColor===!1&&C.colorTexture!==null||C.isInstancedMesh&&ht.instancing===!1||!C.isInstancedMesh&&ht.instancing===!0||C.isSkinnedMesh&&ht.skinning===!1||!C.isSkinnedMesh&&ht.skinning===!0||C.isInstancedMesh&&ht.instancingColor===!0&&C.instanceColor===null||C.isInstancedMesh&&ht.instancingColor===!1&&C.instanceColor!==null||C.isInstancedMesh&&ht.instancingMorph===!0&&C.morphTexture===null||C.isInstancedMesh&&ht.instancingMorph===!1&&C.morphTexture!==null||ht.envMap!==He||y.fog===!0&&ht.fog!==G||ht.numClippingPlanes!==void 0&&(ht.numClippingPlanes!==Re.numPlanes||ht.numIntersection!==Re.numIntersection)||ht.vertexAlphas!==ct||ht.vertexTangents!==Qe||ht.morphTargets!==Ze||ht.morphNormals!==Et||ht.morphColors!==ut||ht.toneMapping!==$t||ht.morphTargetsCount!==wt)&&(vt=!0):(vt=!0,ht.__version=y.version);let pn=ht.currentProgram;vt===!0&&(pn=Yn(y,$,C));let Hn=!1,nn=!1,Zn=!1,Ot=pn.getUniforms(),Jt=ht.uniforms;if(me.useProgram(pn.program)&&(Hn=!0,nn=!0,Zn=!0),y.id!==E&&(E=y.id,nn=!0),Hn||_!==A){me.buffers.depth.getReversed()?(De.copy(A.projectionMatrix),Mu(De),Su(De),Ot.setValue(V,"projectionMatrix",De)):Ot.setValue(V,"projectionMatrix",A.projectionMatrix),Ot.setValue(V,"viewMatrix",A.matrixWorldInverse);let Mn=Ot.map.cameraPosition;Mn!==void 0&&Mn.setValue(V,Ke.setFromMatrixPosition(A.matrixWorld)),z.logarithmicDepthBuffer&&Ot.setValue(V,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(y.isMeshPhongMaterial||y.isMeshToonMaterial||y.isMeshLambertMaterial||y.isMeshBasicMaterial||y.isMeshStandardMaterial||y.isShaderMaterial)&&Ot.setValue(V,"isOrthographic",A.isOrthographicCamera===!0),_!==A&&(_=A,nn=!0,Zn=!0)}if(C.isSkinnedMesh){Ot.setOptional(V,C,"bindMatrix"),Ot.setOptional(V,C,"bindMatrixInverse");let zt=C.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),Ot.setValue(V,"boneTexture",zt.boneTexture,T))}C.isBatchedMesh&&(Ot.setOptional(V,C,"batchingTexture"),Ot.setValue(V,"batchingTexture",C._matricesTexture,T),Ot.setOptional(V,C,"batchingIdTexture"),Ot.setValue(V,"batchingIdTexture",C._indirectTexture,T),Ot.setOptional(V,C,"batchingColorTexture"),C._colorsTexture!==null&&Ot.setValue(V,"batchingColorTexture",C._colorsTexture,T));let Kt=re.morphAttributes;if((Kt.position!==void 0||Kt.normal!==void 0||Kt.color!==void 0)&&Ee.update(C,re,pn),(nn||ht.receiveShadow!==C.receiveShadow)&&(ht.receiveShadow=C.receiveShadow,Ot.setValue(V,"receiveShadow",C.receiveShadow)),y.isMeshGouraudMaterial&&y.envMap!==null&&(Jt.envMap.value=He,Jt.flipEnvMap.value=He.isCubeTexture&&He.isRenderTargetTexture===!1?-1:1),y.isMeshStandardMaterial&&y.envMap===null&&$.environment!==null&&(Jt.envMapIntensity.value=$.environmentIntensity),nn&&(Ot.setValue(V,"toneMappingExposure",M.toneMappingExposure),ht.needsLights&&gi(Jt,Zn),G&&y.fog===!0&&Ne.refreshFogUniforms(Jt,G),Ne.refreshMaterialUniforms(Jt,y,K,ue,p.state.transmissionRenderTarget[A.id]),Kr.upload(V,zi(ht),Jt,T)),y.isShaderMaterial&&y.uniformsNeedUpdate===!0&&(Kr.upload(V,zi(ht),Jt,T),y.uniformsNeedUpdate=!1),y.isSpriteMaterial&&Ot.setValue(V,"center",C.center),Ot.setValue(V,"modelViewMatrix",C.modelViewMatrix),Ot.setValue(V,"normalMatrix",C.normalMatrix),Ot.setValue(V,"modelMatrix",C.matrixWorld),y.isShaderMaterial||y.isRawShaderMaterial){let zt=y.uniformsGroups;for(let Mn=0,Jn=zt.length;Mn<Jn;Mn++){let Rn=zt[Mn];B.update(Rn,pn),B.bind(Rn,pn)}}return pn}function gi(A,$){A.ambientLightColor.needsUpdate=$,A.lightProbe.needsUpdate=$,A.directionalLights.needsUpdate=$,A.directionalLightShadows.needsUpdate=$,A.pointLights.needsUpdate=$,A.pointLightShadows.needsUpdate=$,A.spotLights.needsUpdate=$,A.spotLightShadows.needsUpdate=$,A.rectAreaLights.needsUpdate=$,A.hemisphereLights.needsUpdate=$}function vi(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(A,$,re){Me.get(A.texture).__webglTexture=$,Me.get(A.depthTexture).__webglTexture=re;let y=Me.get(A);y.__hasExternalTextures=!0,y.__autoAllocateDepthBuffer=re===void 0,y.__autoAllocateDepthBuffer||je.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,$){let re=Me.get(A);re.__webglFramebuffer=$,re.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(A,$=0,re=0){U=A,D=$,N=re;let y=!0,C=null,G=!1,he=!1;if(A){let He=Me.get(A);if(He.__useDefaultFramebuffer!==void 0)me.bindFramebuffer(V.FRAMEBUFFER,null),y=!1;else if(He.__webglFramebuffer===void 0)T.setupRenderTarget(A);else if(He.__hasExternalTextures)T.rebindTextures(A,Me.get(A.texture).__webglTexture,Me.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ze=A.depthTexture;if(He.__boundDepthTexture!==Ze){if(Ze!==null&&Me.has(Ze)&&(A.width!==Ze.image.width||A.height!==Ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(A)}}let ct=A.texture;(ct.isData3DTexture||ct.isDataArrayTexture||ct.isCompressedArrayTexture)&&(he=!0);let Qe=Me.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Qe[$])?C=Qe[$][re]:C=Qe[$],G=!0):A.samples>0&&T.useMultisampledRTT(A)===!1?C=Me.get(A).__webglMultisampledFramebuffer:Array.isArray(Qe)?C=Qe[re]:C=Qe,F.copy(A.viewport),W.copy(A.scissor),X=A.scissorTest}else F.copy(Ue).multiplyScalar(K).floor(),W.copy(tt).multiplyScalar(K).floor(),X=st;if(me.bindFramebuffer(V.FRAMEBUFFER,C)&&y&&me.drawBuffers(A,C),me.viewport(F),me.scissor(W),me.setScissorTest(X),G){let He=Me.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+$,He.__webglTexture,re)}else if(he){let He=Me.get(A.texture),ct=$||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,He.__webglTexture,re||0,ct)}E=-1},this.readRenderTargetPixels=function(A,$,re,y,C,G,he){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pe=Me.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&he!==void 0&&(pe=pe[he]),pe){me.bindFramebuffer(V.FRAMEBUFFER,pe);try{let He=A.texture,ct=He.format,Qe=He.type;if(!z.textureFormatReadable(ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!z.textureTypeReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=A.width-y&&re>=0&&re<=A.height-C&&V.readPixels($,re,y,C,Se.convert(ct),Se.convert(Qe),G)}finally{let He=U!==null?Me.get(U).__webglFramebuffer:null;me.bindFramebuffer(V.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(A,$,re,y,C,G,he){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pe=Me.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&he!==void 0&&(pe=pe[he]),pe){let He=A.texture,ct=He.format,Qe=He.type;if(!z.textureFormatReadable(ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!z.textureTypeReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=A.width-y&&re>=0&&re<=A.height-C){me.bindFramebuffer(V.FRAMEBUFFER,pe);let Ze=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Ze),V.bufferData(V.PIXEL_PACK_BUFFER,G.byteLength,V.STREAM_READ),V.readPixels($,re,y,C,Se.convert(ct),Se.convert(Qe),0);let Et=U!==null?Me.get(U).__webglFramebuffer:null;me.bindFramebuffer(V.FRAMEBUFFER,Et);let ut=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await wu(V,ut,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Ze),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,G),V.deleteBuffer(Ze),V.deleteSync(ut),G}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,$=null,re=0){A.isTexture!==!0&&(dr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,A=arguments[1]);let y=Math.pow(2,-re),C=Math.floor(A.image.width*y),G=Math.floor(A.image.height*y),he=$!==null?$.x:0,pe=$!==null?$.y:0;T.setTexture2D(A,0),V.copyTexSubImage2D(V.TEXTURE_2D,re,0,0,he,pe,C,G),me.unbindTexture()};let Ki=V.createFramebuffer(),Ai=V.createFramebuffer();this.copyTextureToTexture=function(A,$,re=null,y=null,C=0,G=null){A.isTexture!==!0&&(dr("WebGLRenderer: copyTextureToTexture function signature has changed."),y=arguments[0]||null,A=arguments[1],$=arguments[2],G=arguments[3]||0,re=null),G===null&&(C!==0?(dr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),G=C,C=0):G=0);let he,pe,He,ct,Qe,Ze,Et,ut,$t,Tt=A.isCompressedTexture?A.mipmaps[G]:A.image;if(re!==null)he=re.max.x-re.min.x,pe=re.max.y-re.min.y,He=re.isBox3?re.max.z-re.min.z:1,ct=re.min.x,Qe=re.min.y,Ze=re.isBox3?re.min.z:0;else{let Kt=Math.pow(2,-C);he=Math.floor(Tt.width*Kt),pe=Math.floor(Tt.height*Kt),A.isDataArrayTexture?He=Tt.depth:A.isData3DTexture?He=Math.floor(Tt.depth*Kt):He=1,ct=0,Qe=0,Ze=0}y!==null?(Et=y.x,ut=y.y,$t=y.z):(Et=0,ut=0,$t=0);let wt=Se.convert($.format),ht=Se.convert($.type),St;$.isData3DTexture?(T.setTexture3D($,0),St=V.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(T.setTexture2DArray($,0),St=V.TEXTURE_2D_ARRAY):(T.setTexture2D($,0),St=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,$.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,$.unpackAlignment);let vt=V.getParameter(V.UNPACK_ROW_LENGTH),pn=V.getParameter(V.UNPACK_IMAGE_HEIGHT),Hn=V.getParameter(V.UNPACK_SKIP_PIXELS),nn=V.getParameter(V.UNPACK_SKIP_ROWS),Zn=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,Tt.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Tt.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,ct),V.pixelStorei(V.UNPACK_SKIP_ROWS,Qe),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Ze);let Ot=A.isDataArrayTexture||A.isData3DTexture,Jt=$.isDataArrayTexture||$.isData3DTexture;if(A.isDepthTexture){let Kt=Me.get(A),zt=Me.get($),Mn=Me.get(Kt.__renderTarget),Jn=Me.get(zt.__renderTarget);me.bindFramebuffer(V.READ_FRAMEBUFFER,Mn.__webglFramebuffer),me.bindFramebuffer(V.DRAW_FRAMEBUFFER,Jn.__webglFramebuffer);for(let Rn=0;Rn<He;Rn++)Ot&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Me.get(A).__webglTexture,C,Ze+Rn),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Me.get($).__webglTexture,G,$t+Rn)),V.blitFramebuffer(ct,Qe,he,pe,Et,ut,he,pe,V.DEPTH_BUFFER_BIT,V.NEAREST);me.bindFramebuffer(V.READ_FRAMEBUFFER,null),me.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(C!==0||A.isRenderTargetTexture||Me.has(A)){let Kt=Me.get(A),zt=Me.get($);me.bindFramebuffer(V.READ_FRAMEBUFFER,Ki),me.bindFramebuffer(V.DRAW_FRAMEBUFFER,Ai);for(let Mn=0;Mn<He;Mn++)Ot?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Kt.__webglTexture,C,Ze+Mn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Kt.__webglTexture,C),Jt?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,zt.__webglTexture,G,$t+Mn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,zt.__webglTexture,G),C!==0?V.blitFramebuffer(ct,Qe,he,pe,Et,ut,he,pe,V.COLOR_BUFFER_BIT,V.NEAREST):Jt?V.copyTexSubImage3D(St,G,Et,ut,$t+Mn,ct,Qe,he,pe):V.copyTexSubImage2D(St,G,Et,ut,ct,Qe,he,pe);me.bindFramebuffer(V.READ_FRAMEBUFFER,null),me.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Jt?A.isDataTexture||A.isData3DTexture?V.texSubImage3D(St,G,Et,ut,$t,he,pe,He,wt,ht,Tt.data):$.isCompressedArrayTexture?V.compressedTexSubImage3D(St,G,Et,ut,$t,he,pe,He,wt,Tt.data):V.texSubImage3D(St,G,Et,ut,$t,he,pe,He,wt,ht,Tt):A.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,G,Et,ut,he,pe,wt,ht,Tt.data):A.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,G,Et,ut,Tt.width,Tt.height,wt,Tt.data):V.texSubImage2D(V.TEXTURE_2D,G,Et,ut,he,pe,wt,ht,Tt);V.pixelStorei(V.UNPACK_ROW_LENGTH,vt),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,pn),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Hn),V.pixelStorei(V.UNPACK_SKIP_ROWS,nn),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Zn),G===0&&$.generateMipmaps&&V.generateMipmap(St),me.unbindTexture()},this.copyTextureToTexture3D=function(A,$,re=null,y=null,C=0){return A.isTexture!==!0&&(dr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),re=arguments[0]||null,y=arguments[1]||null,A=arguments[2],$=arguments[3],C=arguments[4]||0),dr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,$,re,y,C)},this.initRenderTarget=function(A){Me.get(A).__webglFramebuffer===void 0&&T.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?T.setTextureCube(A,0):A.isData3DTexture?T.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?T.setTexture2DArray(A,0):T.setTexture2D(A,0),me.unbindTexture()},this.resetState=function(){D=0,N=0,U=null,me.reset(),at.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Dt._getUnpackColorSpace()}};var tf=new vn,nl=new Z,qi=class extends Po{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new sn(e,3)),this.setAttribute("uv",new sn(t,2))}applyMatrix4(e){let t=this.attributes.instanceStart,i=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),i.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let i=new Ps(t,6,1);return this.setAttribute("instanceStart",new Oi(i,3,0)),this.setAttribute("instanceEnd",new Oi(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let i=new Ps(t,6,1);return this.setAttribute("instanceColorStart",new Oi(i,3,0)),this.setAttribute("instanceColorEnd",new Oi(i,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new Ao(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vn);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),tf.setFromBufferAttribute(t),this.boundingBox.union(tf))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ni),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)nl.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(nl)),nl.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(nl));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}};qe.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new It(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};ni.line={uniforms:Go.merge([qe.common,qe.fog,qe.line]),vertexShader:`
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
		`};var Us=class extends pi{constructor(e){super({type:"LineMaterial",uniforms:Go.clone(ni.line.uniforms),vertexShader:ni.line.vertexShader,fragmentShader:ni.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var Oh=new Wt,nf=new Z,sf=new Z,Un=new Wt,Nn=new Wt,$i=new Wt,Bh=new Z,zh=new Lt,Fn=new Lo,rf=new Z,il=new vn,sl=new Ni,Yi=new Wt,Zi,vr;function of(n,e,t){return Yi.set(0,0,-e,1).applyMatrix4(n.projectionMatrix),Yi.multiplyScalar(1/Yi.w),Yi.x=vr/t.width,Yi.y=vr/t.height,Yi.applyMatrix4(n.projectionMatrixInverse),Yi.multiplyScalar(1/Yi.w),Math.abs(Math.max(Yi.x,Yi.y))}function l0(n,e){let t=n.matrixWorld,i=n.geometry,s=i.attributes.instanceStart,r=i.attributes.instanceEnd,o=Math.min(i.instanceCount,s.count);for(let a=0,c=o;a<c;a++){Fn.start.fromBufferAttribute(s,a),Fn.end.fromBufferAttribute(r,a),Fn.applyMatrix4(t);let h=new Z,u=new Z;Zi.distanceSqToSegment(Fn.start,Fn.end,u,h),u.distanceTo(h)<vr*.5&&e.push({point:u,pointOnLine:h,distance:Zi.origin.distanceTo(u),object:n,face:null,faceIndex:a,uv:null,uv1:null})}}function h0(n,e,t){let i=e.projectionMatrix,r=n.material.resolution,o=n.matrixWorld,a=n.geometry,c=a.attributes.instanceStart,h=a.attributes.instanceEnd,u=Math.min(a.instanceCount,c.count),d=-e.near;Zi.at(1,$i),$i.w=1,$i.applyMatrix4(e.matrixWorldInverse),$i.applyMatrix4(i),$i.multiplyScalar(1/$i.w),$i.x*=r.x/2,$i.y*=r.y/2,$i.z=0,Bh.copy($i),zh.multiplyMatrices(e.matrixWorldInverse,o);for(let f=0,m=u;f<m;f++){if(Un.fromBufferAttribute(c,f),Nn.fromBufferAttribute(h,f),Un.w=1,Nn.w=1,Un.applyMatrix4(zh),Nn.applyMatrix4(zh),Un.z>d&&Nn.z>d)continue;if(Un.z>d){let I=Un.z-Nn.z,M=(Un.z-d)/I;Un.lerp(Nn,M)}else if(Nn.z>d){let I=Nn.z-Un.z,M=(Nn.z-d)/I;Nn.lerp(Un,M)}Un.applyMatrix4(i),Nn.applyMatrix4(i),Un.multiplyScalar(1/Un.w),Nn.multiplyScalar(1/Nn.w),Un.x*=r.x/2,Un.y*=r.y/2,Nn.x*=r.x/2,Nn.y*=r.y/2,Fn.start.copy(Un),Fn.start.z=0,Fn.end.copy(Nn),Fn.end.z=0;let b=Fn.closestPointToPointParameter(Bh,!0);Fn.at(b,rf);let v=vh.lerp(Un.z,Nn.z,b),p=v>=-1&&v<=1,S=Bh.distanceTo(rf)<vr*.5;if(p&&S){Fn.start.fromBufferAttribute(c,f),Fn.end.fromBufferAttribute(h,f),Fn.start.applyMatrix4(o),Fn.end.applyMatrix4(o);let I=new Z,M=new Z;Zi.distanceSqToSegment(Fn.start,Fn.end,M,I),t.push({point:M,pointOnLine:I,distance:Zi.origin.distanceTo(M),object:n,face:null,faceIndex:f,uv:null,uv1:null})}}}var fs=class extends jt{constructor(e=new qi,t=new Us({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,i=e.attributes.instanceEnd,s=new Float32Array(2*t.count);for(let o=0,a=0,c=t.count;o<c;o++,a+=2)nf.fromBufferAttribute(t,o),sf.fromBufferAttribute(i,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+nf.distanceTo(sf);let r=new Ps(s,2,1);return e.setAttribute("instanceDistanceStart",new Oi(r,1,0)),e.setAttribute("instanceDistanceEnd",new Oi(r,1,1)),this}raycast(e,t){let i=this.material.worldUnits,s=e.camera;s===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;Zi=e.ray;let o=this.matrixWorld,a=this.geometry,c=this.material;vr=c.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),sl.copy(a.boundingSphere).applyMatrix4(o);let h;if(i)h=vr*.5;else{let d=Math.max(s.near,sl.distanceToPoint(Zi.origin));h=of(s,d,c.resolution)}if(sl.radius+=h,Zi.intersectsSphere(sl)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),il.copy(a.boundingBox).applyMatrix4(o);let u;if(i)u=vr*.5;else{let d=Math.max(s.near,il.distanceToPoint(Zi.origin));u=of(s,d,c.resolution)}il.expandByScalar(u),Zi.intersectsBox(il)!==!1&&(i?l0(this,t):h0(this,s,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(Oh),this.material.uniforms.resolution.value.set(Oh.z,Oh.w))}};var hf=180/Math.PI,xr=1e-4,af=n=>n.kind==="face"&&(n.type==="c"||n.type==="k"||n.type==="t")||n.kind==="edge"&&n.type==="c"?{o:n.o,d:n.d}:null,Hh=n=>n.kind==="point"?n.p:n.kind==="face"&&n.type==="s"||n.kind==="edge"&&n.type==="c"?n.o:null,$o=n=>n.kind==="face"&&(n.type==="c"||n.type==="s")||n.kind==="edge"&&n.type==="c"?n.r:n.kind==="point"?0:null,cf=n=>n.kind==="face"&&n.type==="p"?{o:n.o,n:n.n}:null,lf=n=>n.kind==="edge"&&n.type==="l"?{o:n.a,d:n.b.clone().sub(n.a).normalize()}:null;function ol(n,e){let t=n.o.clone().sub(e.o),i=new Z().crossVectors(n.d,e.d),s=i.length();return s<xr?t.sub(n.d.clone().multiplyScalar(t.dot(n.d))).length():Math.abs(t.dot(i))/s}var d0=(n,e)=>{let t=n.clone().sub(e.o);return t.sub(e.d.clone().multiplyScalar(t.dot(e.d))).length()},rl=(n,e)=>Math.acos(Math.min(1,Math.abs(n.dot(e))))*hf;function Gh(n,e,t){let i=1/0,s=-1/0,r=n.pts;if(!r||!r.length){let a=(Hh(n)||t).clone().sub(t).dot(e);return[a,a]}for(let o=0;o<r.length;o+=3){let a=(r[o]-t.x)*e.x+(r[o+1]-t.y)*e.y+(r[o+2]-t.z)*e.z;a<i&&(i=a),a>s&&(s=a)}return[i,s]}function df(n,e){let t=n.length/3,i=e.length/3,s=Math.max(1,Math.ceil(Math.sqrt(t*i/4e6))),r=1/0,o=0,a=0;for(let u=0;u<t;u+=s){let d=n[3*u],f=n[3*u+1],m=n[3*u+2];for(let l=0;l<i;l+=s){let b=e[3*l]-d,v=e[3*l+1]-f,p=e[3*l+2]-m,S=b*b+v*v+p*p;S<r&&(r=S,o=u,a=l)}}let c=new Z(n[3*o],n[3*o+1],n[3*o+2]),h=new Z(e[3*a],e[3*a+1],e[3*a+2]);return{d:Math.sqrt(r),p:c,q:h,approx:s>1}}var u0={p:"Plane",c:"Cylinder",k:"Cone",s:"Sphere",t:"Torus",o:"Surface",l:"Line",a:"Arc"};function Yo(n){if(n.kind==="part")return"Part";if(n.kind==="point")return"Point";if(n.kind==="edge")return n.type==="c"?Math.abs(n.length-2*Math.PI*n.r)<.001*n.r?"Circle":"Arc":n.type==="l"?"Line":"Edge";let e=u0[n.type]||"Face";return(n.type==="c"||n.type==="k"||n.type==="s")&&n.inner?e+" (hole)":e}function f0(n){let e=[];if(n.kind==="part")return n.volume&&e.push(["Volume",n.volume,"\xB3"]),n.area&&e.push(["Surface area",n.area,"\xB2"]),n.size&&e.push(["Size",n.size.map(t=>t.toFixed(2)).join(" \xD7 "),""]),e;if(n.kind==="point")return[["x",n.p.x,""],["y",n.p.y,""],["z",n.p.z,""]];if(n.kind==="edge"){if(n.type==="c"){let t=Math.abs(n.length-2*Math.PI*n.r)<.001*n.r;e.push(["Diameter",2*n.r],["Radius",n.r]),t||e.push(["Arc length",n.length])}else e.push(["Length",n.length]);return e}if(n.type==="c"&&e.push(["Diameter",2*n.r]),n.type==="s"&&e.push(["Diameter",2*n.r]),n.type==="k"&&e.push(["Half-angle",n.half*hf,"\xB0"]),n.type==="t"&&e.push(["Major radius",n.R],["Minor radius",n.r]),e.push(["Area",n.area,"\xB2"]),n.type==="c"&&n.pts){let[t,i]=Gh(n,n.d,n.o);e.push(["Length along axis",i-t])}return e}function p0(n,e,t,i){let s=ol(t,i),r=$o(n),o=$o(e),a,c=s+r+o;s>=r+o?a=s-r-o:s<=Math.abs(r-o)?a=Math.abs(r-o)-s:a=0;let[h,u]=Gh(n,t.d,t.o),[d,f]=Gh(e,t.d,t.o),m=Math.max(0,d-u,h-f),l=Math.max(Math.abs(f-h),Math.abs(u-d)),b=[["Centre distance",s]];return m>1e-6&&b.push(["Axial gap",m]),b.unshift(["Minimum distance",Math.hypot(a,m)]),b.push(["Maximum distance",Math.hypot(c,l)]),b}function m0(n,e){let t=cf(n),i=cf(e),s=af(n),r=af(e),o=lf(n),a=lf(e),c=Hh(n),h=Hh(e);if(t&&i)return Math.abs(t.n.dot(i.n))>1-xr?[["Distance",Math.abs(i.o.clone().sub(t.o).dot(t.n))]]:[["Angle",rl(t.n,i.n),"\xB0"],...qo(n,e)];let u=t||i,d=t?r||a:s||o,f=t?e:n;if(u&&d){let v=Math.abs(d.d.dot(u.n));if(v<xr){let p=Math.abs(d.o.clone().sub(u.o).dot(u.n)),S=$o(f);return S?[["Minimum distance",Math.max(0,p-S)],["Centre distance",p],["Maximum distance",p+S]]:[["Distance",p]]}return v>1-xr&&f.kind==="edge"&&f.type==="c"?[["Distance",Math.abs(f.o.clone().sub(u.o).dot(u.n))]]:[["Angle",90-rl(d.d,u.n),"\xB0"],...qo(n,e)]}if(s&&r)return Math.abs(s.d.dot(r.d))>1-xr?p0(n,e,s,r):[["Angle between axes",rl(s.d,r.d),"\xB0"],["Axis distance",ol(s,r)],...qo(n,e)];let m=v=>v.kind==="point"?v.p:null,l=m(n),b=m(e);if(l&&(r||a)||b&&(s||o)){let v=l||b,p=l?r||a:s||o,S=l?e:n,I=d0(v,p),M=$o(S);return M?[["Minimum distance",Math.abs(I-M)],["Distance to axis",I],["Maximum distance",I+M]]:[["Distance",I]]}if(l&&i||b&&t){let v=l||b,p=t||i;return[["Distance",Math.abs(v.clone().sub(p.o).dot(p.n))]]}if(o&&a)return Math.abs(o.d.dot(a.d))>1-xr?[["Distance",ol(o,a)]]:[["Angle",rl(o.d,a.d),"\xB0"],...qo(n,e)];if(o&&r||a&&s){let v=o||a,p=s||r;if(Math.abs(v.d.dot(p.d))>1-xr){let S=s?n:e,I=ol(v,p);return[["Minimum distance",Math.max(0,I-$o(S))],["Distance to axis",I]]}}if(c&&h){let v=[["Centre distance",c.distanceTo(h)]],p=h.clone().sub(c);return v.push(["\u0394x",p.x],["\u0394y",p.y],["\u0394z",p.z]),v}return qo(n,e)}function qo(n,e){if(!n.pts||!e.pts)return[];let t=df(n.pts,e.pts),i=t.q.clone().sub(t.p);return[["Minimum distance"+(t.approx?" (approx.)":""),t.d],["\u0394x",i.x],["\u0394y",i.y],["\u0394z",i.z]]}function Wh(n){if(!n.length)return{rows:[]};if(n.length===1)return{rows:f0(n[0])};if(n.length===2){let s=m0(n[0],n[1]),r=null,[o,a]=n;if(o.kind==="point"&&a.kind==="point"){r=[o.p,a.p];let c=a.p.clone().sub(o.p);return{rows:[["Distance",c.length()],["\u0394x",c.x],["\u0394y",c.y],["\u0394z",c.z]],line:r}}if(s.some(c=>/^Minimum/.test(c[0]))&&o.pts&&a.pts){let c=df(o.pts,a.pts);c.d>1e-6&&(r=[c.p,c.q])}return{rows:s,line:r}}let e=n.filter(s=>s.kind==="face"),t=n.filter(s=>s.kind==="edge"),i=[];return e.length&&i.push([`Total area (${e.length} faces)`,e.reduce((s,r)=>s+r.area,0),"\xB2"]),t.length&&i.push([`Total length (${t.length} edges)`,t.reduce((s,r)=>s+r.length,0)]),{rows:i}}function uf(n,e){let t=0,i=0,s=[1/0,1/0,1/0],r=[-1/0,-1/0,-1/0];for(let o=0;o<n.length;o+=3)for(let a=0;a<3;a++)s[a]=Math.min(s[a],n[o+a]),r[a]=Math.max(r[a],n[o+a]);for(let o=0;o<e.length;o+=3){let a=e[o]*3,c=e[o+1]*3,h=e[o+2]*3,u=n[a],d=n[a+1],f=n[a+2],m=n[c],l=n[c+1],b=n[c+2],v=n[h],p=n[h+1],S=n[h+2];t+=(u*(l*S-b*p)-d*(m*S-b*v)+f*(m*p-l*v))/6;let I=m-u,M=l-d,O=b-f,D=v-u,N=p-d,U=S-f;i+=Math.hypot(M*U-O*N,O*D-I*U,I*N-M*D)/2}return{volume:Math.abs(t),area:i,size:[0,1,2].map(o=>r[o]-s[o])}}var lt=Z,yr=Math.PI,al=30*yr/180;function g0(n,e){let t=n.length/3,i=new Int32Array(n.buffer,n.byteOffset,n.length),s=16;for(;s<t*2;)s*=2;let r=new Int32Array(s).fill(-1),o=new Uint32Array(t),a=0;for(let c=0;c<t;c++){let h=i[3*c],u=i[3*c+1],d=i[3*c+2],f=Math.imul(Math.imul(Math.imul(h,73856093)^u,19349663)^d,83492791);for(f=(f^f>>>15)&s-1;r[f]>=0;f=f+1&s-1){let m=r[f];if(i[3*m]===h&&i[3*m+1]===u&&i[3*m+2]===d)break}r[f]<0?r[f]=c:a++,o[c]=r[f]}return a?Uint32Array.from(e,c=>o[c]):e}function v0(n,e,t=null,i=null){let s=g0(n,e),r=s.length/3,o=n.length/3,a=new Float32Array(r*3),c=new Float32Array(r*3),h=Math.cos(35*yr/180);for(let U=0;U<r;U++){let E=s[3*U]*3,_=s[3*U+1]*3,F=s[3*U+2]*3,W=n[_]-n[E],X=n[_+1]-n[E+1],J=n[_+2]-n[E+2],ne=n[F]-n[E],j=n[F+1]-n[E+1],ue=n[F+2]-n[E+2],K=X*ue-J*j,Te=J*ne-W*ue,Ce=W*j-X*ne,Ue=Math.hypot(K,Te,Ce)||1;a[3*U]=K,a[3*U+1]=Te,a[3*U+2]=Ce,c[3*U]=K/Ue,c[3*U+1]=Te/Ue,c[3*U+2]=Ce/Ue}let u=new Uint32Array(o+1);for(let U=0;U<s.length;U++)u[s[U]+1]++;for(let U=0;U<o;U++)u[U+1]+=u[U];let d=u.slice(0,o),f=new Uint32Array(s.length);for(let U=0;U<s.length;U++)f[d[s[U]]++]=U;let m=t?new Int32Array(r).fill(-1):null,l=[0,0,0];t&&t.forEach((U,E)=>{U.v?.length&&m.fill(E,U.t0,U.t0+U.n)});let b=(U,E)=>{let _=c[3*U],F=c[3*U+1],W=c[3*U+2],X=m&&m[U]>=0?t[m[U]]:null,J=0,ne=0,j=0;if(X){let ue=X.v,K=n[3*E]-ue[0],Te=n[3*E+1]-ue[1],Ce=n[3*E+2]-ue[2];if(X.type==="p")J=ue[3],ne=ue[4],j=ue[5];else if(X.type==="s")J=K,ne=Te,j=Ce;else{let st=K*ue[3]+Te*ue[4]+Ce*ue[5];J=K-st*ue[3],ne=Te-st*ue[4],j=Ce-st*ue[5];let fe=Math.hypot(J,ne,j);if(fe<.001)J=ne=j=0;else if(X.type==="k"){let ye=Math.sign(st)*Math.sin(Math.abs(ue[6])),Ie=Math.cos(ue[6])/fe;J=J*Ie-ye*ue[3],ne=ne*Ie-ye*ue[4],j=j*Ie-ye*ue[5]}else if(X.type==="t"){let ye=ue[6]/fe;J=K-J*ye,ne=Te-ne*ye,j=Ce-j*ye}}let Ue=Math.hypot(J,ne,j),tt=Ue&&(J*_+ne*F+j*W)/Ue;if(Math.abs(tt)>.5){let st=Math.sign(tt)/Ue;return l[0]=J*st,l[1]=ne*st,l[2]=j*st,l}}return l[0]=_,l[1]=F,l[2]=W,l},v=U=>{let E=U-U%3,_=s[U]*3,F=s[E+(U+1)%3]*3,W=s[E+(U+2)%3]*3,X=n[F]-n[_],J=n[F+1]-n[_+1],ne=n[F+2]-n[_+2],j=n[W]-n[_],ue=n[W+1]-n[_+1],K=n[W+2]-n[_+2];return Math.atan2(Math.hypot(J*K-ne*ue,ne*j-X*K,X*ue-J*j),X*j+J*ue+ne*K)},p=new Uint32Array(s.length),S=[],I=[],M=new Float32Array(Math.max(9,o*3*1.5)|0),O=new Float32Array(M.length),D=0;for(let U=0;U<o;U++){S.length=0,I.length=0;let E=D;for(let _=u[U];_<u[U+1];_++){let F=f[_],W=F/3|0,X=0;for(;X<S.length;X++){let j=S[X];if(c[3*W]*c[3*j]+c[3*W+1]*c[3*j+1]+c[3*W+2]*c[3*j+2]>=h)break}X===S.length&&(S.push(W),I.push(0,0,0));let J=v(F),ne=b(W,U);I[3*X]+=J*ne[0],I[3*X+1]+=J*ne[1],I[3*X+2]+=J*ne[2],p[F]=E+X}if((D+S.length)*3>M.length){let _=F=>{let W=new Float32Array(F.length*2);return W.set(F),W};M=_(M),O=_(O)}for(let _=0;_<S.length;_++){let F=I[3*_],W=I[3*_+1],X=I[3*_+2],J=Math.hypot(F,W,X)||1,ne=3*D++;M[ne]=n[3*U],M[ne+1]=n[3*U+1],M[ne+2]=n[3*U+2],O[ne]=F/J,O[ne+1]=W/J,O[ne+2]=X/J,i?.push(U)}}let N=new xn;return N.setAttribute("position",new en(M.slice(0,3*D),3)),N.setAttribute("normal",new en(O.slice(0,3*D),3)),N.setIndex(new en(D>65535?p:Uint16Array.from(p),1)),N.computeBoundingSphere(),N}function Zo(n){return new qi().setPositions(n)}var ff=new qi,Jo=["#2c4a9a","#3b7dc4","#4fb0c6","#7cc79a","#c5dc7a","#f2e36b","#f5b14c","#ee8a3a"],Xh="#b3122e";function pf(n){return n._g?n._g:n._g=n.meshes.map(e=>{let t=e.edges?Zo(e.edges):null,i=()=>t||(t=(()=>{let r=new xn;return r.setAttribute("position",new en(e.pos,3)),r.setIndex(new en(e.idx,1)),e.crease=new tr(r,e.res?50:30).attributes.position.array,Zo(e.crease)})()),s=e.res?[]:null;return{geom:v0(e.pos,e.idx,e.faces,s),from:s,edgesOf:i,soft:e.soft?Zo(e.soft):null}})}function cl(n){if(n._faces)return n._faces;let e=n.idx.length/3,t=new Int32Array(e);if(n.faces)return n.faces.forEach((d,f)=>t.fill(f,d.t0,d.t0+d.n)),n._faces={list:n.faces,tri:t,cad:!0};let i=n.pos,s=n.idx,r=new Float32Array(e*3),o=new Float32Array(e);for(let d=0;d<e;d++){let f=s[3*d]*3,m=s[3*d+1]*3,l=s[3*d+2]*3,b=i[m]-i[f],v=i[m+1]-i[f+1],p=i[m+2]-i[f+2],S=i[l]-i[f],I=i[l+1]-i[f+1],M=i[l+2]-i[f+2],O=v*M-p*I,D=p*S-b*M,N=b*I-v*S,U=Math.hypot(O,D,N)||1;r[3*d]=O/U,r[3*d+1]=D/U,r[3*d+2]=N/U,o[d]=U/2}let a=new Map;for(let d=0;d<e;d++)for(let f=0;f<3;f++){let m=s[3*d+f],l=s[3*d+(f+1)%3],b=m<l?m*4294967296+l:l*4294967296+m,v=a.get(b);v?v.push(d):a.set(b,[d])}t.fill(-1);let c=[],h=Math.cos(30*yr/180),u=[];for(let d=0;d<e;d++){if(t[d]>=0)continue;let f=c.length,m=[],l=!0,b=0;for(t[d]=f,u.push(d);u.length;){let p=u.pop();m.push(p),b+=o[p],r[3*p]*r[3*d]+r[3*p+1]*r[3*d+1]+r[3*p+2]*r[3*d+2]<.99995&&(l=!1);for(let S=0;S<3;S++){let I=s[3*p+S],M=s[3*p+(S+1)%3],O=I<M?I*4294967296+M:M*4294967296+I;for(let D of a.get(O))t[D]<0&&r[3*p]*r[3*D]+r[3*p+1]*r[3*D+1]+r[3*p+2]*r[3*D+2]>=h&&(t[D]=f,u.push(D))}}let v=s[3*d]*3;c.push(l?{tris:Uint32Array.from(m),type:"p",size:b,v:[i[v],i[v+1],i[v+2],r[3*d],r[3*d+1],r[3*d+2]]}:{tris:Uint32Array.from(m),type:"o",size:b,v:[]})}return n._faces={list:c,tri:t,cad:!1}}function mf(n,e){if(n.tris)for(let t of n.tris)e(t);else for(let t=n.t0;t<n.t0+n.n;t++)e(t)}var gf={steel:["#a9aeb3",1,.3],stainless:["#c2c6ca",1,.25],aluminium:["#c4c8cd",.95,.42],aluminum:["#c4c8cd",.95,.42],anodized:[null,.6,.45],brass:["#c9a85a",1,.3],copper:["#c47a48",1,.3],chrome:["#d9dde0",1,.12],iron:["#6d7176",1,.5],plastic:[null,0,.55],rubber:[null,0,.9],pcb:[null,0,.42],glass:["#e8f0f4",0,.05]},x0=[[/bearing|\bballs?\b|\broller/i,"chrome"],[/magnet/i,"steel"],[/screw|bolt|\bnut\b|washer|dowel|\bpins?\b|stud|shaft|spring|\bkey\b/i,"steel"],[/pcb|board|chip|connector|capacitor/i,"pcb"],[/copper|coil|wire/i,"copper"],[/brass/i,"brass"],[/rubber|o-?ring|tyre|tire|belt/i,"rubber"],[/print|pla\b|petg|nylon|pa11|pa12|abs\b|plastic|cover/i,"plastic"],[/housing|plate|bracket|carrier|frame|extrusion|profile|hub|flange|body/i,"aluminium"]],y0=n=>gf[n.mat]||gf[(x0.find(e=>e[0].test(n.n.split(/[:,(]/)[0]))||[])[1]]||[null,.15,.5];function qh(n,e={}){Dt.enabled=!1;let t=new jr({antialias:!0,stencil:!0,alpha:!1});t.setPixelRatio(Math.min(window.devicePixelRatio||1,e.maxPixelRatio||2)),t.outputColorSpace=bi,t.localClippingEnabled=!0;let i=t.domElement;i.tabIndex=0,i.style.display="block",i.style.width=i.style.height="100%",i.style.outline="none",i.style.touchAction="none",n.insertBefore(i,n.firstChild);let s=new Ts,r=new En(30,1,.1,5e3),o=new hs(-1,1,1,-1,.1,5e3),a=r,c={hemi:.52*yr,sun:.72*yr,fill:.2*yr},h=new rr(16777215,7038560,c.hemi),u=new Is(16775923,c.sun),d=new Is(14674175,c.fill);s.add(h,u,u.target,d,d.target),t.shadowMap.type=Xr,u.shadow.mapSize.set(2048,2048),u.shadow.bias=-4e-4,u.shadow.normalBias=.04;let f=new si(new lt(0,0,-1),1e9),m=new Tn,l=new Tn,b=new Tn;s.add(m,l,b);let v={value:0},p={value:0},S={value:0},I=x=>{let P=new As(Object.assign({metalness:.15,roughness:.42,side:Dn,clippingPlanes:[f],polygonOffset:!0,polygonOffsetFactor:0,polygonOffsetUnits:1},x));return P.onBeforeCompile=L=>{Object.assign(L.uniforms,{faceK:v,faceC:p,faceHi:S}),L.vertexShader=`uniform float faceK, faceC, faceHi;
`+L.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
      { vec3 nv = normalize( normalMatrix * normal ); vec4 q = mvPosition;
        q.z -= min( faceHi, ( faceC - faceK * q.z ) * length( nv.xy ) / max( abs( nv.z ), 0.02 ) );
        q = projectionMatrix * q; gl_Position.z = q.z / q.w * gl_Position.w; }`)},P},M={lo:{value:0},hi:{value:1},amp:{value:0}},O=new Map;function D(x){if(O.has(x))return O.get(x);let P=I({color:"#ffffff",metalness:0,roughness:.8}),L=P.onBeforeCompile;return O.set(x,P),P.customProgramCacheKey=()=>"cv-result",P.onBeforeCompile=Y=>{L(Y),Object.assign(Y.uniforms,{rLo:M.lo,rHi:M.hi,rLim:{value:x},rAmp:M.amp}),Y.vertexShader=`attribute float rv; attribute vec3 rd; uniform float rAmp; varying float vRv;
`+Y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vRv = rv; transformed += rAmp * rd;`);let ke=Jo.length-1,ge=We=>{let Pe=new _t(We);return`vec3(${[Pe.r,Pe.g,Pe.b].map(Ge=>Ge.toFixed(5)).join()})`};Y.fragmentShader=`uniform float rLo, rHi, rLim; varying float vRv;
      vec3 ramp( float t ) { vec3 c = ${ge(Jo[0])}; ${Jo.slice(1).map((We,Pe)=>`c = mix( c, ${ge(We)}, clamp( t * ${ke}.0 - ${Pe}.0, 0.0, 1.0 ) );`).join(" ")} return c; }
      `+Y.fragmentShader.replace("#include <opaque_fragment>",`{ float lit = clamp( dot( outgoingLight, vec3( 0.3333 ) ), 0.0, 1.0 );
        outgoingLight = ( vRv > rLim ? ${ge(Xh)} : ramp( clamp( ( vRv - rLo ) / ( rHi - rLo ), 0.0, 1.0 ) ) ) * mix( 0.62, 1.04, lit ); }
      #include <opaque_fragment>`)},P}let N=()=>t.getPixelRatio(),U=.06,E={value:0},_={value:0},F={value:0},W=x=>{let P=new Us(Object.assign({color:0,linewidth:1,transparent:!0,depthWrite:!1,clippingPlanes:[f]},x));return P.onBeforeCompile=L=>{Object.assign(L.uniforms,{lineBias:E,lineK:_,lineHi:F}),L.vertexShader=`uniform float lineBias, lineK, lineHi;
`+L.vertexShader.replace("vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );","vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 ); start.z += min(lineHi, lineBias - lineK * start.z); end.z += min(lineHi, lineBias - lineK * end.z);")},P},X=W({transparent:!1}),J=W({transparent:!1}),ne=[X,J],j=I({color:3126106}),ue=I({color:14696506,transparent:!0,opacity:.3,depthWrite:!1}),K=(x,P)=>new Mi({depthWrite:!1,depthTest:!1,colorWrite:!1,stencilWrite:!0,stencilFunc:er,side:x,clippingPlanes:[f],stencilFail:P,stencilZFail:P,stencilZPass:P}),Te=K(fn,zo),Ce=K(ui,Vo),Ue=new Bi(1,1),tt=W({transparent:!1,depthWrite:!0,clippingPlanes:[]});ne.push(tt);let st=new fs(new qi,tt);st.renderOrder=1e7,st.frustumCulled=!1,st.visible=!1,s.add(st);let fe=new Tn;s.add(fe);let ye=(x,P)=>I({color:x,emissive:x,emissiveIntensity:.35,transparent:!0,opacity:P,depthWrite:!1,polygonOffsetUnits:-4}),Ie=ye(15764480,.85),De=ye(16101441,.45),ot=ye(16761963,.32),Ke=W({color:15227148,transparent:!1}),nt=W({color:16097024,transparent:!1});ne.push(Ke,nt);let se={under:!1,edges:e.edges!==!1,tangent:e.tangent===!0,photo:!1,ortho:!1,explode:0,bend:!1,result:-1,axis:"off",normal:new lt(1,0,0),at:0,flip:!1,preset:-1},_e={target:new lt,dist:100,q:new ti,R:50,C:new lt},mt=new vn,V=new lt,kt=[],je=null,z=[],me=null,Le=!0,Me=[-1,1],T=!1,w={},H=(x,P)=>(w[x]||[]).forEach(L=>L(P)),le=()=>{Le=!0,H("change")};function ee(){let x=getComputedStyle(n),P=(L,Y)=>x.getPropertyValue(L).trim()||Y;s.background=new _t(e.background||P("--cv-view","#dfe3e8")),X.color.set(P("--cv-edge","#2b3033")),J.color.set(P("--cv-soft-edge","#9aa3a8")),tt.color.set(P("--cv-cut","#000000")),gt()}let oe=.42,$e=.27,Ne=x=>.2126*x.r+.7152*x.g+.0722*x.b;function Fe(x,P){let L=new _t(x),Y=Ne(L);if(!P||Y>=oe)return L;let ke=$e+Y*(oe-$e)/oe-Y;return L.setRGB(Math.min(1,L.r+ke),Math.min(1,L.g+ke),Math.min(1,L.b+ke))}function gt(){let x=Ne(s.background)<.25;for(let P of z)P.sm.color.copy(Fe(P.p.c,x)),P.capMat.color.copy(Fe(P.p.c,x&&!se.photo)).multiplyScalar(.92),se.photo&&P.capMat.color.convertSRGBToLinear();Le=!0}let Re=null;function Ye(){let x=new Ts,P=new nr(100,32,16),L=P.attributes.position,Y=[];for(let Pe=0;Pe<L.count;Pe++){let Ge=.5+.5*L.getZ(Pe)/100;Y.push(.16+.5*Ge,.17+.5*Ge,.19+.52*Ge)}P.setAttribute("color",new sn(Y,3)),x.add(new jt(P,new Mi({vertexColors:!0,side:fn})));let ke=(Pe,Ge,xe,Be,Je,xt)=>{let et=new jt(new Bi(Pe,Ge),new Mi({color:new _t(xt,xt,xt),side:Dn}));et.position.set(xe,Be,Je),et.lookAt(0,0,0),x.add(et)};ke(60,40,0,40,70,6),ke(40,30,-70,-30,20,3),ke(40,30,75,-20,10,2.5),ke(80,20,0,60,-60,1.2);let ge=new Ds(t),We=ge.fromScene(x,.035).texture;return ge.dispose(),We}function ce(x){let[P,L,Y]=y0(x);return new ir({color:new _t(P||x.c).convertSRGBToLinear(),metalness:L,roughness:Y,clearcoat:L?0:.25,clearcoatRoughness:.4,transparent:x.a<1,opacity:x.a,depthWrite:x.a>=1,side:Dn,clippingPlanes:[f],clipShadows:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})}function Ee(x){se.photo=!!x,x&&!Re&&(Re=Ye()),t.toneMapping=x?qr:mi,t.toneMappingExposure=.85,t.outputColorSpace=x?Ln:bi,t.shadowMap.enabled=x,s.environment=x?Re:null,u.castShadow=x,u.intensity=x?1.5:c.sun,h.intensity=x?.25:c.hemi,d.intensity=x?0:c.fill;for(let P of z)x&&!P.pm&&(P.pm=ce(P.p)),P.base=x?P.pm:P.sm,P.mat!==j&&(P.mat=P.base),P.mesh.material=P.mat,P.mesh.castShadow=P.mesh.receiveShadow=x&&P.p.a>=1;gt(),s.traverse(P=>{P.material&&(P.material.needsUpdate=!0)}),pe(),de()}function de(){let x=n.clientWidth||1,P=n.clientHeight||1,L=x/P,Y=new lt(0,0,1).applyQuaternion(_e.q),ke=_e.dist*Math.tan(al/2),ge=_e.R*(1+1.3*se.explode)*(Yn()?2:1);a=se.ortho?o:r;let We=_e.target.distanceTo(_e.C),Pe=se.ortho?Math.max(_e.dist,4*ge+We):_e.dist;a.position.copy(_e.target).addScaledVector(Y,Pe),a.quaternion.copy(_e.q);let Ge=Pe+Y.dot(new lt().subVectors(_e.target,_e.C));se.ortho?Object.assign(o,{left:-ke*L,right:ke*L,top:ke,bottom:-ke,near:Math.max(.01,Ge-3*ge),far:Ge+4*ge}):Object.assign(r,{aspect:L,near:Ge>3.2*ge?Ge-3*ge:Math.max(.05,Math.min(Pe,Math.max(Ge,0))/300),far:Ge+4*ge}),a.updateProjectionMatrix(),a.updateMatrixWorld();let xe=3*2*Math.tan(al/2)/P;if(E.value=se.ortho?xe*_e.dist:0,_.value=se.ortho?0:xe,F.value=Math.min(.004*ge,U),p.value=E.value/3,v.value=_.value/3,S.value=5*F.value,u.position.copy(a.position).addScaledVector(new lt().setFromMatrixColumn(a.matrixWorld,0),-.4*Pe).addScaledVector(new lt().setFromMatrixColumn(a.matrixWorld,1),.6*Pe),u.target.position.copy(_e.target),u.target.updateMatrixWorld(),d.position.copy(a.position).addScaledVector(new lt().setFromMatrixColumn(a.matrixWorld,0),.7*Pe).addScaledVector(new lt().setFromMatrixColumn(a.matrixWorld,1),-.3*Pe),d.target.position.copy(_e.target),d.target.updateMatrixWorld(),se.photo){let Be=u.shadow.camera;Be.left=Be.bottom=-1.3*ge,Be.right=Be.top=1.3*ge,Be.near=.1,Be.far=2*Pe+6*ge,Be.updateProjectionMatrix()}le()}let Xe=()=>2*_e.dist*Math.tan(al/2)/(n.clientHeight||1),Se=x=>new lt().setFromMatrixColumn(a.matrixWorld,x);function at(x,P,L){let Y=Xe();if(L&&!se.ortho){let ke=new lt().subVectors(L,a.position).dot(Se(2))*-1;ke>0&&(Y*=ke/_e.dist)}_e.target.addScaledVector(Se(0),-x*Y).addScaledVector(Se(1),P*Y),de()}function B(x,P,L,Y){if(Y){let Be=Math.min(Math.max(_e.dist*x,_e.R*.002),_e.R*30),Je=Be/_e.dist;_e.target.sub(Y).multiplyScalar(Je).add(Y),_e.dist=Be,de();return}let ke=i.getBoundingClientRect(),ge=(P??ke.left+ke.width/2)-ke.left-ke.width/2,We=(L??ke.top+ke.height/2)-ke.top-ke.height/2,Pe=Math.min(Math.max(_e.dist*x,_e.R*.01),_e.R*30),Ge=1-Pe/_e.dist,xe=Xe();_e.target.addScaledVector(Se(0),ge*xe*Ge).addScaledVector(Se(1),-We*xe*Ge),_e.dist=Pe,de()}let be=[new lt(1,0,0),new lt(0,1,0),new lt(0,0,1)],ie=new ti,ve=new ti;function Oe(x,P,L){ve.copy(_e.q).invert(),_e.q.multiply(ie.setFromAxisAngle(be[1],x)).multiply(ie.setFromAxisAngle(be[0],P)).normalize(),L&&_e.target.sub(L).applyQuaternion(ve.premultiply(_e.q)).add(L),de()}function Ve(x){_e.q.multiply(ie.setFromAxisAngle(be[2],x)).normalize(),de()}function ft(x,P,L){_e.q.setFromRotationMatrix(new Lt().makeBasis(x,P,L))}let Nt={front:[0,-1,0],back:[0,1,0],left:[-1,0,0],right:[1,0,0],top:[0,0,1],bottom:[0,0,-1],iso:[1,-1,1],"iso-back":[-1,1,1],"iso-left":[-1,-1,1],"iso-right":[1,1,1]};function Xt(x,P){let L=new lt(...x).normalize(),Y=new lt(...P||(Math.abs(L.z)>.99?[0,L.z>0?1:-1,0]:[0,0,1]));Math.abs(L.z)>.99&&!P&&Y.set(0,1,0);let ke=new lt().crossVectors(Y,L).normalize();Y.crossVectors(L,ke),ft(ke,Y,L)}function bt(x,P){if(Array.isArray(x))Xt(x);else if(Nt[x])Xt(Nt[x]);else return!1;return P?de():hn(),!0}function qt(){let x=new Lt().makeRotationFromQuaternion(_e.q),P=(ge,We)=>{let Pe=-1;for(let Ge=0;Ge<3;Ge++)Ge!==We&&(Pe<0||Math.abs(ge.getComponent(Ge))>Math.abs(ge.getComponent(Pe)))&&(Pe=Ge);return[new lt().setComponent(Pe,ge.getComponent(Pe)<0?-1:1),Pe]},[L,Y]=P(new lt().setFromMatrixColumn(x,2),-1),[ke]=P(new lt().setFromMatrixColumn(x,1),Y);ft(new lt().crossVectors(ke,L),ke,L),de()}function hn(){mt.makeEmpty();for(let xe of z)xe.holder.visible&&mt.expandByObject(xe.holder);mt.isEmpty()&&mt.setFromObject(m),mt.isEmpty()&&mt.set(new lt(-50,-50,-50),new lt(50,50,50)),_e.target.copy(mt.getCenter(new lt));let x=(n.clientWidth||1)/(n.clientHeight||1),P=new Lt().makeRotationFromQuaternion(_e.q),L=new lt().setFromMatrixColumn(P,0),Y=new lt().setFromMatrixColumn(P,1),ke=new lt().setFromMatrixColumn(P,2),ge=Math.tan(al/2),We=1.08,Pe=new lt,Ge=0;for(let xe=0;xe<8;xe++){Pe.set(xe&1?mt.max.x:mt.min.x,xe&2?mt.max.y:mt.min.y,xe&4?mt.max.z:mt.min.z).sub(_e.target);let Be=Math.max(Math.abs(Pe.dot(Y)),Math.abs(Pe.dot(L))/x)*We;Ge=Math.max(Ge,se.ortho?Be/ge:Be/ge+Pe.dot(ke))}_e.dist=Math.max(Ge,.001),de()}let $n=null,tn=null;function An(x=!1){let P=f.normal.clone().negate(),L=new lt,Y=new lt;Math.abs(P.z)<.7?(Y.set(0,0,1),L.crossVectors(Y,P).normalize(),Y.crossVectors(P,L)):(Y.set(0,1,0),L.crossVectors(Y,P).normalize(),Y.crossVectors(P,L)),ft(L,Y,P),tn=_e.q.clone(),se.ortho=!0,x?hn():de()}function zn(x,P,L){if(!P)return L.set(0,0,0);let Y=x.p.e;return Array.isArray(Y)?L.set(Y[0],Y[1],Y[2]).multiplyScalar(P):L.copy(x.center).sub(V).multiplyScalar(1.2*P)}function Vn(x,P){for(let xe of[m,l,b])for(;xe.children.length;)xe.remove(xe.children[0]);let L=new Map(z.map(xe=>[xe.p.n,xe.on]));z=[],Cn=[],me=null,St=[],vt=null,Rn();let Y=pf(x),ke={};kt=[];let ge=new Map;for(let xe of x.bodies||[]){let Be=xe.joint||null,Je={n:xe.n,parent:ge.get(xe.parent)||null,joint:Be,q:Be?Be.home??0:0,M:new Lt,kids:[]};Be&&(Je.o=new lt(...Be.o),Je.d=new lt(...Be.d).normalize()),kt.push(Je),ge.set(xe.n,Je),Je.parent?.kids.push(Je)}x.parts.forEach((xe,Be)=>{let Je=xe.c+"|"+xe.a,xt=ke[Je]||(ke[Je]=I({color:xe.c,transparent:xe.a<1,opacity:xe.a,depthWrite:xe.a>=1})),et=new Tn,rt=new Tn,it=Y[xe.m],dt=x.meshes[xe.m].pos;if(xe.x){rt.matrixAutoUpdate=!1,rt.matrix.set(...xe.x);let Zt=dt,rn=xe.x;dt=new Float32Array(Zt.length);for(let ci=0;ci<Zt.length;ci+=3){let Ws=Zt[ci],so=Zt[ci+1],ro=Zt[ci+2];dt[ci]=rn[0]*Ws+rn[1]*so+rn[2]*ro+rn[3],dt[ci+1]=rn[4]*Ws+rn[5]*so+rn[6]*ro+rn[7],dt[ci+2]=rn[8]*Ws+rn[9]*so+rn[10]*ro+rn[11]}}let yt=se.photo?ce(xe):null,mn=yt||xt,Mt=new jt(it.geom,mn);Mt.renderOrder=xe.a<1?2:0,Mt.castShadow=Mt.receiveShadow=se.photo&&xe.a>=1;let Bt=new fs(ff,X),pt=it.soft?new fs(it.soft,J):null;Bt.frustumCulled=!1,Bt.renderOrder=1,pt&&(pt.frustumCulled=!1,pt.renderOrder=1);let gn=new jt(it.geom,Te),dn=new jt(it.geom,Ce),Pn=(xe.t?Be+x.parts.length:Be)*3;gn.renderOrder=Pn+1,dn.renderOrder=Pn+2;let es=new Mi({color:xe.c,transparent:xe.a<1,opacity:xe.a<1?.3:1,depthWrite:xe.a>=1,stencilWrite:!0,stencilRef:0,stencilFunc:Ho,stencilFail:hr,stencilZFail:hr,stencilZPass:hr,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:2,side:Dn,toneMapped:!1}),ai=new jt(Ue,es);ai.renderOrder=Pn+3,ai.onAfterRender=Zt=>Zt.clearStencil(),ai.frustumCulled=!1,rt.add(Mt,Bt,gn,dn),pt&&rt.add(pt),et.add(rt),m.add(et),l.add(ai);let Ri=new lt(1/0,1/0,1/0),Ii=new lt(-1/0,-1/0,-1/0);for(let Zt=0;Zt<dt.length;Zt+=3)Ri.min(new lt(dt[Zt],dt[Zt+1],dt[Zt+2])),Ii.max(new lt(dt[Zt],dt[Zt+1],dt[Zt+2]));z.push({k:Be,p:xe,g:it,holder:et,inner:rt,mesh:Mt,line:Bt,soft:pt,sb:gn,sf:dn,cap:ai,capMat:es,mat:mn,base:mn,sm:xt,pm:yt,world:dt,idx:x.meshes[xe.m].idx,src:x.meshes[xe.m],center:Ri.clone().add(Ii).multiplyScalar(.5),lo:Ri,hi:Ii,off:new lt,on:P&&L.has(xe.n)?L.get(xe.n):xe.o!==0})});for(let xe of z)xe.body=ge.get(xe.p.k)||null,xe.holder.matrixAutoUpdate=!1;let We=new Set(z.map(xe=>xe.p.g+`
`+(xe.body?.n??"")));for(let xe of z){let Be=xe.body?.parent;xe.listedWith=Be&&xe.p.g&&We.has(xe.p.g+`
`+Be.n)?Be:xe.body}gt(),wn(),m.updateMatrixWorld(!0);let Pe=new vn;for(let xe of z)Pe.expandByPoint(xe.lo),Pe.expandByPoint(xe.hi);Pe.isEmpty()&&Pe.set(new lt(-1,-1,-1),new lt(1,1,1)),Pe.getCenter(V);let Ge=Pe.getSize(new lt).length()||100;_e.C.copy(V),_e.R=Ge/2,Ue.dispose(),Ue=new Bi(Ge*3,Ge*3);for(let xe of z)xe.cap.geometry=Ue;U=.06*({m:.001,cm:.1,in:1/25.4,inch:1/25.4}[x.units]||1),je=x,se.result=x.results?.length?Math.min(P&&se.result>=0?se.result:0,x.results.length-1):-1,se.result>=0&&C(se.result),x._tris=x.parts.reduce((xe,Be)=>xe+(x.meshes[Be.m]?.idx.length||0)/3,0),P?pe():($n=null,se.axis="off",se.preset=-1,se.explode=0,pe(),bt("iso")),H("load",x)}let on=new Lt,ri=new Lt;function wn(){for(let x of kt){if(x.M.copy(x.parent?x.parent.M:on.identity()),!x.joint)continue;let P=x.q-(x.joint.home??0);x.joint.type==="slide"?x.M.multiply(ri.makeTranslation(x.d.x*P,x.d.y*P,x.d.z*P)):x.M.multiply(ri.makeTranslation(x.o.x,x.o.y,x.o.z)).multiply(on.makeRotationAxis(x.d,P*Math.PI/180)).multiply(ri.makeTranslation(-x.o.x,-x.o.y,-x.o.z))}}let Yn=()=>kt.some(x=>x.joint&&x.q!==(x.joint.home??0));function zi(x,P){let L=typeof x=="number"?kt.filter(ke=>ke.joint)[x]:kt.find(ke=>ke.n===x||ke.joint?.n===x);if(!L?.joint)return!1;let Y=L.joint;return L.q=Math.min(Y.hi??1/0,Math.max(Y.lo??-1/0,+P||0)),wn(),pe(),de(),H("pose",L),!0}let an=x=>!!x&&!!x.on!==se.under,Cn=[],gi=new Map,vi=x=>an(x)&&!x.see&&!x.vg;function Ki(x){let P=gi.get(x.mat);return P||(P=x.mat.clone(),Object.assign(P,{transparent:!0,opacity:.07,depthWrite:!1}),gi.set(x.mat,P)),P}function Ai(x,P,L=!1){if(L){let Y=Cn.pop();if(!Y)return!1;Y.vg=!1}else{let Y=wt(x,P);if(!Y)return!1;Y.it.vg=!0,Cn.push(Y.it)}return pe(),Rn(),Os(zt(x,P)),!0}function A(){if(Cn.length){for(let x of Cn)x.vg=!1;Cn=[];for(let x of gi.values())x.dispose();gi.clear(),pe(),Rn()}}function $(x){return x.seeM&&x.seeFor===x.mat||(x.seeM?.dispose(),x.seeFor=x.mat,x.seeM=x.mat.clone(),Object.assign(x.seeM,{transparent:!0,opacity:.15,depthWrite:!1})),x.seeM}let re=x=>{let P=je.results[se.result];return P.limits?.[x.p.m]??P.limit??1e30},y=x=>se.result>=0&&!!x.src.res?.[se.result];function C(x){let P=je?.results?.[x];if(se.result=P?x:-1,P){M.lo.value=P.lo,M.hi.value=P.hi;let L=new Set;for(let Y of z){let ke=Y.src.res?.[x],ge=Y.g;if(!ke||L.has(ge))continue;L.add(ge);let We=ge.geom.getAttribute("rv")||ge.geom.setAttribute("rv",new en(new Float32Array(ge.from.length),1)).getAttribute("rv");for(let xe=0;xe<ge.from.length;xe++)We.array[xe]=ke[ge.from[xe]];We.needsUpdate=!0;let Pe=ge.geom.getAttribute("rd")||ge.geom.setAttribute("rd",new en(new Float32Array(3*ge.from.length),3)).getAttribute("rd"),Ge=Y.src.mov?.[x];for(let xe=0;xe<ge.from.length;xe++)for(let Be=0;Be<3;Be++)Pe.array[3*xe+Be]=Ge?Ge[3*ge.from[xe]+Be]:0;Pe.needsUpdate=!0}}return P?.bends||(se.bend=!1),M.amp.value=se.bend?P.amp||1:0,pe(),se.result}function G(x){return se.bend=!!x,C(se.result),se.bend}function he(x,P){if(se.result<0)return null;let L=wt(x,P);if(!L||!y(L.it)||!L.h.face||se.axis!=="off"&&L.h.face.normal.clone().transformDirection(L.it.mesh.matrixWorld).dot(Tt.ray.direction)>0)return null;let Y=L.it.g.geom,ke=Y.getAttribute("position"),ge=Y.getAttribute("rv"),We=L.h.face,Pe=L.it.mesh.worldToLocal(L.h.point.clone()),Ge=new lt,xe=[We.a,We.b,We.c].map(Be=>new lt().fromBufferAttribute(ke,Be));return di.getBarycoord(Pe,...xe,Ge)?Ge.x*ge.getX(We.a)+Ge.y*ge.getX(We.b)+Ge.z*ge.getX(We.c):null}function pe(){let x=se.axis!=="off";se.under&&z.every(L=>L.on)&&(se.under=!1,H("side","empty"));for(let L of z)zn(L,se.explode,L.off),L.holder.matrix.makeTranslation(L.off.x,L.off.y,L.off.z),L.body&&L.holder.matrix.premultiply(L.body.M),L.holder.matrixWorldNeedsUpdate=!0,L.holder.visible=an(L),L.mesh.material=L.vg?Ki(L):L.see?$(L):y(L)?D(re(L)):L.mat,L.line.visible=se.edges&&!se.photo&&L.p.a>=1&&!L.see&&!L.vg&&!(se.bend&&y(L)),L.line.visible&&L.line.geometry===ff&&(L.line.geometry=L.g.edgesOf()),L.soft&&(L.soft.visible=L.line.visible&&se.tangent),L.sb.visible=L.sf.visible=x,L.cap.visible=x&&vi(L);(St.some(L=>!an(z[L.k]))||vt&&!an(z[vt.k]))&&(St=St.filter(L=>an(z[L.k])),vt&&!an(z[vt.k])&&(vt=null),Rn(),H("selection",St));let P=new Map(z.map(L=>[L.p.n,an(L)]));for(let L of b.children)L.visible=P.has(L.userData.n)?P.get(L.userData.n):!se.under;if(!x)f.normal.set(0,0,-1),f.constant=1e9,st.visible=!1;else{m.updateMatrixWorld(!0);let L=new vn().setFromObject(m),Y=se.normal,ke=1/0,ge=-1/0;for(let Be=0;Be<8;Be++){let Je=Y.x*(Be&1?L.max.x:L.min.x)+Y.y*(Be&2?L.max.y:L.min.y)+Y.z*(Be&4?L.max.z:L.min.z);ke=Math.min(ke,Je),ge=Math.max(ge,Je)}Me=[ke-.5,ge+.5];let We=Math.min(Math.max(se.at,Me[0]),Me[1]),Pe=se.flip?-1:1;f.normal.copy(Y).multiplyScalar(Pe),f.constant=-Pe*We;let Ge=Y.clone().multiplyScalar(We),xe=Ge.clone().add(f.normal);for(let Be of z)Be.cap.position.copy(Ge),Be.cap.lookAt(xe);cancelAnimationFrame(He),He=requestAnimationFrame(()=>Et(We))}le()}let He=0,ct=new Float32Array(0),Qe=new Lt,Ze=new lt;function Et(x){let P=se.normal,L=P.x,Y=P.y,ke=P.z,ge=new Float32Array(65536),We=0,Pe=(Be,Je,xt,et,rt,it)=>{let dt=et/(et-rt);ge[We++]=Be[Je]+(Be[xt]-Be[Je])*dt+it.x,ge[We++]=Be[Je+1]+(Be[xt+1]-Be[Je+1])*dt+it.y,ge[We++]=Be[Je+2]+(Be[xt+2]-Be[Je+2])*dt+it.z},Ge=new Lt,xe=new lt;for(let Be of z){if(!an(Be))continue;let Je=Be.holder.matrix;Ge.copy(Je).invert(),xe.copy(P).transformDirection(Ge);let xt=xe.x,et=xe.y,rt=xe.z,it=new lt().setFromMatrixPosition(Je),dt=We,yt=Be.world,mn=Be.idx,Mt={x:0,y:0,z:0},Bt=x-P.dot(it);for(let pt=0;pt<mn.length;pt+=3){let gn=mn[pt]*3,dn=mn[pt+1]*3,Pn=mn[pt+2]*3,es=yt[gn]*xt+yt[gn+1]*et+yt[gn+2]*rt-Bt,ai=yt[dn]*xt+yt[dn+1]*et+yt[dn+2]*rt-Bt,Ri=yt[Pn]*xt+yt[Pn+1]*et+yt[Pn+2]*rt-Bt,Ii=es>0,Zt=ai>0,rn=Ri>0;if(!(Ii===Zt&&Zt===rn)){if(We+9>ge.length){let ci=new Float32Array(ge.length*2);ci.set(ge),ge=ci}Ii!==Zt&&Pe(yt,gn,dn,es,ai,Mt),Zt!==rn&&Pe(yt,dn,Pn,ai,Ri,Mt),rn!==Ii&&Pe(yt,Pn,gn,Ri,es,Mt)}}if(!Je.equals(Qe))for(let pt=dt;pt<We;pt+=3)Ze.set(ge[pt],ge[pt+1],ge[pt+2]).applyMatrix4(Je),ge[pt]=Ze.x,ge[pt+1]=Ze.y,ge[pt+2]=Ze.z}st.geometry.dispose(),st.geometry=Zo(ge.slice(0,We)),st.visible=se.axis!=="off"&&We>0,ct=ge.subarray(0,We),Le=!0}function ut(x){if(!x||x.axis==="off"){let P=$n,L=se.axis!=="off"&&P&&tn&&_e.q.angleTo(tn)<.001;$n=null,se.axis="off",se.preset=-1,L&&(_e.q.copy(P.q),_e.target.copy(P.t),_e.dist=P.d,se.ortho=P.o),pe(),L&&de();return}se.axis==="off"&&($n={q:_e.q.clone(),t:_e.target.clone(),d:_e.dist,o:se.ortho},tn=null),x.normal?(se.normal.set(...x.normal).normalize(),se.axis="n"):(se.axis=x.axis,se.normal.copy(be["xyz".indexOf(x.axis)])),se.at=x.at??0,se.preset=x.preset??-1,se.flip=x.flip??se.normal.z>.9,pe(),x.face!==!1&&An(!0)}function $t(x){let P=je?.views?.[x];if(!P)return!1;let L=je.out===-1?-1:1;if(P.normal)ut({normal:P.normal,at:P.at||0,flip:P.flip,preset:x});else if(P.k==="c")ut({normal:[0,0,1],at:P.z,flip:L>=0,preset:x});else{let Y=(P.deg??90)*yr/180;ut({normal:[Math.sin(Y),-Math.cos(Y),0],at:0,flip:L<=0,preset:x})}return!0}let Tt=new or;function wt(x,P,L=!1){let Y=i.getBoundingClientRect();Tt.setFromCamera({x:(x-Y.left)/Y.width*2-1,y:-(P-Y.top)/Y.height*2+1},a);let ke=z.filter(Ge=>vi(Ge)||L&&Ge.vg),ge=Tt.intersectObjects(ke.map(Ge=>Ge.mesh),!1).filter(Ge=>f.distanceToPoint(Ge.point)>=-1e-6),We=Ge=>ke.find(xe=>xe.mesh===Ge.object),Pe=ge.find(Ge=>We(Ge).p.a>=1)||ge[0];return Pe?{h:Pe,it:We(Pe)}:null}function ht(x){typeof x=="string"&&(x=z.find(P=>P.p.n===x)||null),typeof x=="number"&&(x=z[x]||null),Ci(x?[{k:x.k,kind:"part"}]:[])}let St=[],vt=null,pn=[],Hn=(x,P)=>x&&P&&x.k===P.k&&x.kind===P.kind&&x.i===P.i&&(x.kind!=="point"||x.p.every((L,Y)=>Math.abs(L-P.p[Y])<1e-6)),nn=x=>{if(x._segs)return x._segs;let P=x.edges||x.crease||new Float32Array(0),L=x.soft||new Float32Array(0),Y=new Float32Array(P.length+L.length);return Y.set(P),Y.set(L,P.length),x._segs=Y},Zn=(x,P)=>{let L=x.edgeInfo;if(!L)return-1;let Y=0,ke=L.length-1;for(;Y<ke;){let ge=Y+ke+1>>1;L[ge].t0<=P?Y=ge:ke=ge-1}return Y},Ot=new Lt,Jt=new lt,Kt=new lt;function zt(x,P){let L=wt(x,P);if(!L)return null;let Y=L.it,ke=Y.src,ge=i.getBoundingClientRect(),We=x-ge.left,Pe=P-ge.top,Ge=L.h.face&&L.h.face.normal.clone().transformDirection(Y.mesh.matrixWorld).dot(Tt.ray.direction)>0;if(se.axis!=="off"&&Ge)return{k:Y.k,kind:"part",cut:!0};let xe=nn(ke),Be=Y.mesh.matrixWorld,Je=L.h.distance+.01*_e.R;Ot.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse).multiply(Be);let xt=(Mt,Bt)=>(Jt.set(xe[Mt],xe[Mt+1],xe[Mt+2]).applyMatrix4(Ot),Bt[0]=(Jt.x+1)/2*ge.width,Bt[1]=(1-Jt.y)/2*ge.height,Jt.z<=1),et=Mt=>(Kt.set(xe[Mt],xe[Mt+1],xe[Mt+2]).applyMatrix4(Be),Kt.distanceTo(Tt.ray.origin)<=Je&&f.distanceToPoint(Kt)>=-1e-6),rt={d:5,s:-1,end:null},it=[0,0],dt=[0,0],yt=se.tangent?xe.length:(ke.edges||ke.crease||xe).length;if(ke.edgeInfo){for(let Mt of ke.edgeInfo)for(let Bt of[Mt.t0*6,(Mt.t0+Mt.n)*6-3]){if(Bt>=yt||!xt(Bt,it))continue;let pt=Math.hypot(it[0]-We,it[1]-Pe);pt<7&&(!rt.end||pt<rt.dEnd)&&et(Bt)&&(Kt.set(xe[Bt],xe[Bt+1],xe[Bt+2]).applyMatrix4(Be),rt.end=Kt.toArray().map(gn=>+gn.toFixed(5)),rt.dEnd=pt)}if(rt.end)return{k:Y.k,kind:"point",p:rt.end};for(let Mt=0;Mt<yt;Mt+=6){if(!xt(Mt,it)||!xt(Mt+3,dt))continue;let Bt=dt[0]-it[0],pt=dt[1]-it[1],gn=Bt*Bt+pt*pt,dn=gn?Math.max(0,Math.min(1,((We-it[0])*Bt+(Pe-it[1])*pt)/gn)):0,Pn=Math.hypot(it[0]+dn*Bt-We,it[1]+dn*pt-Pe);Pn<rt.d&&(et(Mt)||et(Mt+3))&&(rt={d:Pn,s:Mt/6})}if(rt.s>=0)return{k:Y.k,kind:"edge",i:Zn(ke,rt.s)}}let mn=cl(ke);return{k:Y.k,kind:"face",i:mn.tri[L.h.faceIndex]}}function Mn(x){let P=z[x.k];if(!P)return null;let L=P.src,Y=P.mesh.matrixWorld,ke=P.p.n,ge=(et,rt=0)=>new lt(et[rt],et[rt+1],et[rt+2]).applyMatrix4(Y),We=(et,rt)=>new lt(et[rt],et[rt+1],et[rt+2]).transformDirection(Y),Pe=(et,rt)=>{let it=new Float32Array(rt.length*3);return rt.forEach((dt,yt)=>{Jt.set(et[3*dt],et[3*dt+1],et[3*dt+2]).applyMatrix4(Y),it[3*yt]=Jt.x,it[3*yt+1]=Jt.y,it[3*yt+2]=Jt.z}),it};if(x.kind==="point")return{kind:"point",name:ke,p:new lt(...x.p)};if(x.kind==="part"){let et=L.pos,rt=new Float32Array(et.length);for(let it=0;it<et.length;it+=3)Jt.set(et[it],et[it+1],et[it+2]).applyMatrix4(Y),rt[it]=Jt.x,rt[it+1]=Jt.y,rt[it+2]=Jt.z;return{kind:"part",name:ke,...uf(rt,L.idx),pts:rt}}if(x.kind==="face"){let et=cl(L).list[x.i];if(!et)return null;let rt=new Set;mf(et,yt=>{rt.add(L.idx[3*yt]),rt.add(L.idx[3*yt+1]),rt.add(L.idx[3*yt+2])});let it=et.v,dt={kind:"face",name:ke,type:et.type,area:et.size,pts:Pe(L.pos,[...rt])};return et.type==="p"?Object.assign(dt,{o:ge(it),n:We(it,3)}):et.type==="c"?Object.assign(dt,{o:ge(it),d:We(it,3),r:it[6],inner:!!it[7]}):et.type==="k"?Object.assign(dt,{o:ge(it),d:We(it,3),half:it[6],inner:!!it[7]}):et.type==="s"?Object.assign(dt,{o:ge(it),r:it[3],inner:!!it[4]}):et.type==="t"&&Object.assign(dt,{o:ge(it),d:We(it,3),R:it[6],r:it[7]}),dt}let Ge=L.edgeInfo?.[x.i];if(!Ge)return null;let xe=nn(L),Be=[];for(let et=Ge.t0;et<Ge.t0+Ge.n;et++)Be.push(2*et,2*et+1);let Je=Ge.v,xt={kind:"edge",name:ke,type:Ge.type,length:Ge.size,pts:Pe(xe,Be)};return Ge.type==="l"?Object.assign(xt,{a:ge(Je),b:ge(Je,3)}):Ge.type==="c"&&Object.assign(xt,{o:ge(Je),d:We(Je,3),r:Je[6]}),xt}function Jn(x,P){let L=z[x.k];if(!an(L)||L.vg)return null;if(x.kind==="part"){let Y=new jt(L.g.geom,P?De:Ie);return Y.renderOrder=5,[L,Y]}if(x.kind==="face"){let Y=cl(L.src).list[x.i];if(!Y)return null;let ke=L.g.geom,ge=ke.index.array,We=Y.tris?Y.tris.length:Y.n,Pe=new Uint32Array(We*3),Ge=0;mf(Y,Je=>{Pe[Ge++]=ge[3*Je],Pe[Ge++]=ge[3*Je+1],Pe[Ge++]=ge[3*Je+2]});let xe=new xn;xe.setAttribute("position",ke.attributes.position),xe.setAttribute("normal",ke.attributes.normal),xe.setIndex(new en(Pe,1));let Be=new jt(xe,P?De:Ie);return Be.renderOrder=5,Be.userData.own=!0,[L,Be]}if(x.kind==="edge"){let Y=L.src.edgeInfo?.[x.i];if(!Y)return null;let ke=new fs(Zo(nn(L.src).slice(Y.t0*6,(Y.t0+Y.n)*6)),P?nt:Ke);return ke.renderOrder=6,ke.frustumCulled=!1,ke.userData.own=!0,[L,ke]}return null}function Rn(){for(let P of pn)if(P.parent?.remove(P),P.userData.own){let L=P.geometry;L.index&&(L.deleteAttribute("position"),L.deleteAttribute("normal")),L.dispose()}pn.length=0;let x=new Set(St.filter(P=>P.kind!=="part").map(P=>P.k));for(let P of St)P.kind==="part"&&x.delete(P.k);for(let P of x){let L=z[P];if(an(L)&&!L.vg&&!y(L)){let Y=new jt(L.g.geom,ot);Y.renderOrder=4,L.inner.add(Y),pn.push(Y)}}for(let[P,L]of[...St.map(Y=>[Y,!1]),...vt&&!(vt.kind==="face"&&y(z[vt.k]))&&!St.some(Y=>Hn(Y,vt))?[[vt,!0]]:[]]){let Y=Jn(P,L);Y&&(Y[0].inner.add(Y[1]),pn.push(Y[1]))}me=St.length===1&&St[0].kind==="part"?z[St[0].k]:null,Le=!0}function Ci(x){St=x.filter(L=>z[L.k]),Rn(),H("selection",St);let P=St.length?z[St[St.length-1].k]:null;H("select",P?{name:P.p.n,group:P.p.g,index:P.k}:null)}function gl(x){if(!x)return;let P=St.findIndex(L=>Hn(L,x));Ci(P>=0?St.filter((L,Y)=>Y!==P):[...St,x])}function Os(x){Hn(x,vt)||!x&&!vt||(vt=x,Rn(),H("hover",x))}let Bs=x=>{let P=i.getBoundingClientRect(),L=x.clone().project(a);return[(L.x+1)/2*P.width,(1-L.y)/2*P.height]};function Qo(x,P,L){let Y=i.getBoundingClientRect(),ke=x-Y.left,ge=P-Y.top,We=wt(x,P),Pe=null,Ge=!1,xe=!1;if(se.axis!=="off"&&We){let Be=Tt.ray.intersectPlane(f,new lt);Be&&Be.distanceTo(Tt.ray.origin)<We.h.distance-1e-6&&We.h.face.normal.clone().transformDirection(We.h.object.matrixWorld).dot(Tt.ray.direction)>0&&(Pe=Be,Ge=!0)}if(!Pe&&We&&(Pe=We.h.point.clone()),!Pe)return null;if(!L){let Be=10,Je=null,xt=12*Xe(),et=dt=>{let[yt,mn]=Bs(dt),Mt=Math.hypot(yt-ke,mn-ge);Mt<Be&&(Be=Mt,Je=dt)};if(We&&!Ge){let dt=We.h.object.geometry.attributes.position,yt=We.h.face;for(let mn of[yt.a,yt.b,yt.c])et(new lt().fromBufferAttribute(dt,mn).applyMatrix4(We.h.object.matrixWorld))}let rt=st.visible&&ct.length?ct:null,it=(dt,yt)=>dt.set(rt[3*yt],rt[3*yt+1],rt[3*yt+2]);if(rt)for(let dt=0;dt<rt.length/3;dt++){let yt=it(new lt,dt);yt.distanceTo(Pe)<xt&&et(yt)}if(!Je&&rt){let dt=xt,yt=new lt,mn=new lt,Mt=new lt,Bt=new lt;for(let pt=0;pt+1<rt.length/3;pt+=2){it(yt,pt),it(mn,pt+1),Bt.subVectors(mn,yt);let gn=Math.max(0,Math.min(1,Bt.lengthSq()?Mt.subVectors(Pe,yt).dot(Bt)/Bt.lengthSq():0));Mt.copy(yt).addScaledVector(Bt,gn);let dn=Mt.distanceTo(Pe);dn<dt&&(dt=dn,Je=Mt.clone())}}Je&&(Pe=Je.clone(),xe=!0)}return{p:Pe,part:We?We.it.p.n:"",onCut:Ge,snapped:xe}}function ea(x){for(;b.children.length;)b.remove(b.children[0]);for(let Je of z)Je.mat=Je.base,Je.mesh.material=Je.base;if(!x)return Le=!0,null;let P=Je=>Je.h||JSON.stringify([Je.m,Je.x,Je.c]),L=Je=>{let xt={};return Je.map(et=>{let rt=et.g+"/"+et.n;return xt[rt]=(xt[rt]||0)+1,[rt+"#"+xt[rt],et]})},Y=L(je.parts),ke=L(x.parts),ge=new Map(Y.map(([Je,xt])=>[xt,Je])),We=new Map(ke),Pe=new Map(Y),Ge=0,xe=0;for(let Je of z){let xt=We.get(ge.get(Je.p));(!xt||P(xt)!==P(Je.p)||!Je.p.h&&x.meshes[xt.m]?.pos.length!==je.meshes[Je.p.m].pos.length)&&(Je.mat=j,Je.mesh.material=j,Ge++)}let Be=pf(x);for(let[Je,xt]of ke){let et=Pe.get(Je);if(et&&P(et)===P(xt)&&(xt.h||x.meshes[xt.m].pos.length===je.meshes[et.m].pos.length))continue;xe++;let rt=new Tn,it=new Tn;xt.x&&(it.matrixAutoUpdate=!1,it.matrix.set(...xt.x));let dt=new jt(Be[xt.m].geom,ue);dt.renderOrder=3,it.add(dt),rt.add(it),rt.userData.n=xt.n,b.add(rt)}return pe(),{added:Ge,removed:xe}}let no=(x,P)=>{let L=i.getBoundingClientRect(),Y=Math.max(28,.08*Math.min(L.width,L.height));return x-L.left<Y||L.right-x<Y||P-L.top<Y||L.bottom-P<Y},ta=(x,P)=>{let L=i.getBoundingClientRect();return Math.atan2(P-L.top-L.height/2,x-L.left-L.width/2)},zs=x=>Math.atan2(Math.sin(x),Math.cos(x)),cn=(x,P)=>{let L=Yt()?null:wt(x,P);return L?L.h.point.clone():null},Kn=null,Gn=null,Vs=!1,ji=null,ps=null;function na(x,P){let L=i.getBoundingClientRect(),Y=Math.abs(P.x-x.x),ke=Math.abs(P.y-x.y);if(Y<6||ke<6)return;let ge=(x.x+P.x)/2,We=(x.y+P.y)/2,Pe=cn(ge,We);at(L.left+L.width/2-ge,L.top+L.height/2-We,Pe),B(Math.max(Y/L.width,ke/L.height),L.left+L.width/2,L.top+L.height/2,Pe&&Pe.clone())}let ln=new Map,jn=null,Hs=0,Vi=0,ms=0,In=0,br=null,wr=0,Yt=()=>(je?._tris||0)>(e.hoverLimit??1e7);function ia(x,P){br=[x,P],!(wr||e.hover===!1)&&(wr=requestAnimationFrame(()=>{wr=0,!(!br||ln.size||Yt())&&Os(zt(...br))}))}let sa=e.rim!==!1;i.addEventListener("contextmenu",x=>x.preventDefault()),i.addEventListener("pointerdown",x=>{x.preventDefault(),i.focus({preventScroll:!0});try{i.setPointerCapture(x.pointerId)}catch{}if(ln.set(x.pointerId,{x:x.clientX,y:x.clientY}),Hs=0,In=x.button,ln.size===1&&Vs&&x.button===0){jn="box",ji={x:x.clientX,y:x.clientY},ps=Object.assign(document.createElement("div"),{className:"cv-zbox"}),n.append(ps);return}if(ln.size===1&&(jn=x.button===1||x.shiftKey||x.button===2&&(x.ctrlKey||x.metaKey)?"pan":x.altKey||sa&&no(x.clientX,x.clientY)?"roll":"orbit"),ln.size===1)jn!=="roll"&&(Kn=cn(x.clientX,x.clientY));else{jn="pinch";let P=[...ln.values()];Vi=Math.hypot(P[0].x-P[1].x,P[0].y-P[1].y),ms=Math.atan2(P[1].y-P[0].y,P[1].x-P[0].x)}n.classList.toggle("cv-rolling",jn==="roll")}),i.addEventListener("mousedown",x=>{x.button===1&&x.preventDefault()});let vl=(x,P)=>{oi={x,y:P}},oi=null,xi=null,Mr=null,ra=0;window.addEventListener("keydown",Qi),window.addEventListener("keyup",Qi),window.addEventListener("blur",A);function Qi(x){x.key==="Alt"&&(oi&&x.preventDefault(),x.type==="keyup"&&A())}i.addEventListener("pointermove",x=>{vl(x.clientX,x.clientY),Cn.length&&!ln.size&&(x.altKey?ra||(ra=requestAnimationFrame(()=>{ra=0,oi&&Cn.length&&!wt(oi.x,oi.y,!0)&&A()})):A());let P=ln.get(x.pointerId);if(!P){ln.size||(sa&&n.classList.toggle("cv-rim",no(x.clientX,x.clientY)),x.pointerType==="mouse"&&ia(x.clientX,x.clientY));return}let L=x.clientX-P.x,Y=x.clientY-P.y,ke=ta(P.x,P.y);if(P.x=x.clientX,P.y=x.clientY,Hs+=Math.abs(L)+Math.abs(Y),jn==="box"){let ge=n.getBoundingClientRect();Object.assign(ps.style,{left:Math.min(ji.x,P.x)-ge.left+"px",top:Math.min(ji.y,P.y)-ge.top+"px",width:Math.abs(P.x-ji.x)+"px",height:Math.abs(P.y-ji.y)+"px"})}else if(jn==="orbit")Oe(-L*.0075,-Y*.0075,Kn);else if(jn==="roll")Ve(zs(ta(P.x,P.y)-ke));else if(jn==="pan")at(L,Y,Kn);else if(jn==="pinch"&&ln.size>=2){let ge=[...ln.values()],We=Math.hypot(ge[0].x-ge[1].x,ge[0].y-ge[1].y),Pe=Math.atan2(ge[1].y-ge[0].y,ge[1].x-ge[0].x);Ve(zs(Pe-ms)),ms=Pe,at(L/2,Y/2),Vi>0&&We>0&&B(Vi/We,(ge[0].x+ge[1].x)/2,(ge[0].y+ge[1].y)/2),Vi=We}}),i.addEventListener("pointerleave",()=>{ln.size||n.classList.remove("cv-rim"),br=null,oi=null,A(),Os(null)});let Gs=x=>{if(!ln.has(x.pointerId))return;if(jn==="box"){let L=ln.get(x.pointerId);ln.delete(x.pointerId);try{i.releasePointerCapture(x.pointerId)}catch{}ps?.remove(),ps=null,jn=null,la.zoomBox(!1),x.type==="pointerup"&&na(ji,L);return}let P=ln.size===1&&Hs<6&&x.type==="pointerup";ln.delete(x.pointerId);try{i.releasePointerCapture(x.pointerId)}catch{}jn=ln.size===1?"orbit":null,Kn=null,n.classList.remove("cv-rolling"),P&&In===1?xi&&x.timeStamp-xi.t<450&&Math.hypot(x.clientX-xi.x,x.clientY-xi.y)<8?(xi=null,hn()):xi={x:x.clientX,y:x.clientY,t:x.timeStamp}:xi=null,P&&In===2?H("menu",{x:x.clientX,y:x.clientY}):P&&In===0&&H("tap",{x:x.clientX,y:x.clientY,shift:x.shiftKey,ctrl:x.ctrlKey||x.metaKey})};i.addEventListener("pointerup",Gs),i.addEventListener("pointercancel",Gs),i.addEventListener("lostpointercapture",Gs),i.addEventListener("wheel",x=>{if(x.altKey&&!x.ctrlKey&&!x.metaKey){x.preventDefault();let L=x.deltaY||x.deltaX;if(!L)return;let Y=Mr;if(!Y||x.timeStamp-Y.t>150||Math.sign(L)!==Y.s)Mr={t:x.timeStamp,s:Math.sign(L),sum:0,last:x.timeStamp};else{if(Y.t=x.timeStamp,Y.sum+=Math.abs(L)*(x.deltaMode===1?16:1),Y.sum<60||x.timeStamp-Y.last<90)return;Y.sum=0,Y.last=x.timeStamp}Ai(x.clientX,x.clientY,L>0);return}if(e.wheel==="ctrl"&&!x.ctrlKey&&!x.metaKey&&!document.fullscreenElement?.contains(n))return;x.preventDefault();let P=x.deltaY*(x.deltaMode===1?16:x.deltaMode===2?120:1);(!Gn||Math.hypot(x.clientX-Gn.x,x.clientY-Gn.y)>3||x.timeStamp-Gn.t>400)&&(Gn={x:x.clientX,y:x.clientY,p:cn(x.clientX,x.clientY)}),Gn.t=x.timeStamp,B(Math.exp(Math.max(-150,Math.min(150,P))*(x.ctrlKey?.012:.0016)),x.clientX,x.clientY,Gn.p)},{passive:!1}),i.addEventListener("dblclick",()=>{se.axis!=="off"&&(se.flip=!se.flip,pe(),An())});let oa=new Map([[X,1.1],[J,1],[tt,1.8],[Ke,3],[nt,2.5]]),io=()=>{let x=n.clientWidth,P=n.clientHeight;if(!x||!P)return;t.setSize(x,P,!1);let L=t.getDrawingBufferSize(new It);for(let Y of ne)Y.resolution.copy(L),Y.linewidth=(oa.get(Y)||1)*N();de()},aa=new ResizeObserver(io);aa.observe(n),function x(){T||(requestAnimationFrame(x),Le&&(Le=!1,t.render(s,a),H("frame")))}(),io();let Qn=x=>+x.toFixed(4);function ca(){return{q:_e.q.toArray().map(Qn),t:_e.target.toArray().map(Qn),d:Qn(_e.dist),o:se.ortho?1:0,e:se.edges?1:0,te:se.tangent?1:0,ph:se.photo?1:0,r:je?.results?.length?se.result:void 0,x:Qn(se.explode),s:se.axis==="off"?null:{n:se.normal.toArray().map(Qn),at:Qn(se.at),f:se.flip?1:0,p:se.preset},hide:z.filter(x=>!x.on).map(x=>x.k),see:z.filter(x=>x.see).map(x=>x.k),pose:Yn()?Object.fromEntries(kt.filter(x=>x.joint).map(x=>[x.n,Qn(x.q)])):void 0}}function gs(x){if(x){if(x.s!==void 0&&($n=null),x.q&&_e.q.fromArray(x.q).normalize(),x.t&&_e.target.fromArray(x.t),x.d&&(_e.dist=x.d),x.o!==void 0&&(se.ortho=!!x.o),x.e!==void 0&&(se.edges=!!x.e),x.te!==void 0&&(se.tangent=!!x.te),x.x!==void 0&&(se.explode=x.x),x.hide){let P=new Set(x.hide);for(let L of z)L.on=!P.has(L.k)}if(x.see){let P=new Set(x.see);for(let L of z)L.see=P.has(L.k)}for(let P of kt)P.joint&&(P.q=x.pose?.[P.n]??P.joint.home??0);wn(),x.r!==void 0&&x.r!==se.result&&C(x.r),x.s?(se.normal.fromArray(x.s.n),se.axis="n",se.at=x.s.at,se.flip=!!x.s.f,se.preset=x.s.p??-1):x.s===null&&(se.axis="off"),x.ph!==void 0&&!!x.ph!==se.photo&&Ee(!!x.ph),pe(),de()}}let la={THREE:Vh,renderer:t,scene:s,canvas:i,host:n,get camera(){return a},get model(){return je},get items(){return z},state:se,cam:_e,clip:f,cutLines:st,get cutRange(){return Me},edgeMat:X,load(x,P={}){Vn(x,!!P.keepView)},view:bt,fit:hn,snap:qt,turn:Oe,roll:Ve,pan:at,zoom:B,faceCut:An,section:ut,preset:$t,place:de,tint:gt,get beforeCut(){return $n},set beforeCut(x){$n=x},setExplode(x){se.explode=+x||0,pe(),de()},setEdges(x){se.edges=!!x,pe()},setTangent(x){se.tangent=!!x,pe()},setPhoto:Ee,setOrtho(x){se.ortho=!!x,de()},setCut(x){se.at=x,se.preset=-1,pe()},flipCut(){se.flip=!se.flip,pe()},show(x,P=!0){let L=new Set([].concat(x));for(let Y of z)(L.has(Y.p.n)||L.has(Y.k))&&(Y.on=P);pe()},showAll(){for(let x of z)x.on=!0;pe()},setSeeThrough(x,P){for(let L of[].concat(x))z[L]&&(z[L].see=!!P);pe()},clearSeeThrough(){for(let x of z)x.see=!1;pe()},get zoomBoxArmed(){return Vs},emit:H,get hovered(){return vt},get bodies(){return kt},get joints(){return kt.filter(x=>x.joint).map(x=>({n:x.joint.n||x.n,body:x.n,q:x.q,lo:x.joint.lo??-180,hi:x.joint.hi??180,home:x.joint.home??0,type:x.joint.type||"turn"}))},setJoint:zi,resetPose(){for(let x of kt)x.joint&&(x.q=x.joint.home??0);wn(),pe(),de(),H("pose",null)},zoomBox(x=!0){Vs=!!x,n.classList.toggle("cv-boxing",Vs)},only(x){let P=new Set([].concat(x));for(let L of z)L.on=P.has(L.p.n)||P.has(L.k);pe()},refresh:pe,shown:an,get under(){return se.under},setUnder(x){return x&&z.every(P=>P.on)?!1:(!!x!==se.under&&(A(),se.under=!!x,pe(),H("side",se.under?"under":"up")),!0)},ghostStep(x){return oi?Ai(oi.x,oi.y,x):!1},clearGhosts:A,get ghosts(){return Cn.map(x=>x.k)},setResult:C,setBend:G,valueAt:he,limitOf:re,resultOn:y,select:ht,hitAt:wt,pointAt:Qo,pickAt:zt,toScreen:Bs,perPixel:Xe,compare:ea,getState:ca,setState:gs,theme:ee,get picked(){return me},get selection(){return St},setSelection:Ci,toggle:gl,hover:Os,entity:Mn,marks:pn,facesOf:cl,clearSelection(){Ci([])},on(x,P){return(w[x]||(w[x]=[])).push(P),()=>{w[x]=w[x].filter(L=>L!==P)}},redraw(){Le=!0},renderNow(){t.render(s,a)},dispose(){T=!0,window.removeEventListener("keydown",Qi),window.removeEventListener("keyup",Qi),window.removeEventListener("blur",A),aa.disconnect(),t.dispose(),i.remove()}};return la}async function Ko(n,e={}){let t=n.THREE,{renderer:i,scene:s}=n,r=e.style||"light",o=i.getContext(),a=Math.min(8192,o.getParameter(o.MAX_RENDERBUFFER_SIZE),o.getParameter(o.MAX_TEXTURE_SIZE)),c=n.host.clientWidth||800,h=n.host.clientHeight||600,u=e.scale||2,d=Math.round((e.width||c)*u),f=Math.round((e.height||h)*u),m=Math.min(1,a/d,a/f,Math.sqrt(4e7/(d*f)));if(m<1){if(e.ortho)throw new Error(`${d} x ${f} px is more than this browser renders (${a} px a side)`);d=Math.floor(d*m),f=Math.floor(f*m),u*=m}let l=e.ink??Math.max(1,.9*u),b=Math.cos((e.crease??28)*Math.PI/180),v=e.background??"#ffffff",p=v==="transparent",S=n.camera,I={l:S.left,r:S.right,t:S.top,b:S.bottom,a:S.aspect};if(e.ortho){let ce=t.Vector3,Ee=e.ortho,de=new ce(...Ee.center),Xe=new ce(...Ee.look).normalize(),Se=new ce(...Ee.up).normalize(),at=d/2/Ee.pxPerUnit,B=f/2/Ee.pxPerUnit,be=new t.Box3;for(let Ve of n.items)Ve.holder.visible&&be.expandByObject(Ve.holder);let ie=be.isEmpty()?1e3:be.getSize(new ce).length()+de.distanceTo(be.getCenter(new ce)),ve=2*ie+10;S=new t.OrthographicCamera(-at,at,B,-B,.1,2*ve+2*ie),S.position.copy(de).addScaledVector(Xe,-ve),S.up.copy(Se),S.lookAt(de),S.updateProjectionMatrix(),S.updateMatrixWorld();let Oe=s.children.find(Ve=>Ve.isDirectionalLight);Oe&&(Oe.position.copy(S.position).addScaledVector(new ce().setFromMatrixColumn(S.matrixWorld,0),-.4*ve).addScaledVector(new ce().setFromMatrixColumn(S.matrixWorld,1),.6*ve),Oe.target.position.copy(de),Oe.target.updateMatrixWorld())}else{if(S.isOrthographicCamera){let ce=(S.top-S.bottom)/2;S.left=-ce*d/f,S.right=ce*d/f}else S.aspect=d/f;S.updateProjectionMatrix()}let M=n.items,O=[],D=ce=>{ce&&ce.visible&&(ce.visible=!1,O.push(ce))};for(let ce of M)D(ce.line),D(ce.soft);for(let ce of n.marks||[])D(ce);D(n.cutLines);let N=s.background,U=i.toneMapping,E=i.outputColorSpace,_=new t.WebGLRenderTarget(d,f,{stencilBuffer:!0,depthBuffer:!0}),F=(ce,Ee,de)=>{let Xe=M.map(be=>be.mesh.material),Se=M.map(be=>be.cap.material),at=M.map(be=>be.mesh.visible);M.forEach((be,ie)=>{let ve=ce(be,ie);ve?be.mesh.material=ve:be.mesh.visible=!1,be.cap.material=Ee(be,ie)}),s.background=new t.Color(de),i.toneMapping=t.NoToneMapping,i.setRenderTarget(_),i.clear(),i.render(s,S);let B=new Uint8Array(d*f*4);return i.readRenderTargetPixels(_,0,0,d,f,B),i.setRenderTarget(null),M.forEach((be,ie)=>{be.mesh.material=Xe[ie],be.cap.material=Se[ie],be.mesh.visible=at[ie]}),B},W={clippingPlanes:[n.clip],side:t.DoubleSide},X=(ce,Ee)=>{let de=ce.capMat.clone();return de.color=new t.Color(Ee),de.transparent=!1,de.opacity=1,de.toneMapped=!1,de},J=[],ne=ce=>(J.push(ce),ce),j={},K=performance.now(),Te=ce=>{let Ee=performance.now();j[ce]=Math.round(Ee-K),K=Ee},Ce=F((ce,Ee)=>ce.p.a<1?null:ne(new t.MeshBasicMaterial({color:Ee+1,toneMapped:!1,...W})),(ce,Ee)=>ne(X(ce,8388608|Ee+1)),0),Ue=n.clip.normal.clone().transformDirection(S.matrixWorldInverse),tt=new t.Color(Ue.x*.5+.5,Ue.y*.5+.5,Ue.z*.5+.5),st=F(ce=>ce.p.a<1?null:ne(new t.MeshNormalMaterial(W)),ce=>ne(X(ce,tt)),0);_.dispose();let fe=null;try{let ce=new t.WebGLRenderTarget(d,f,{stencilBuffer:!0,depthBuffer:!0,type:t.FloatType}),Ee=B=>{let be=B.capMat,ie=new t.MeshDepthMaterial({side:t.DoubleSide});for(let ve of["stencilWrite","stencilRef","stencilFunc","stencilFail","stencilZFail","stencilZPass","polygonOffset","polygonOffsetFactor","polygonOffsetUnits"])ie[ve]=be[ve];return ne(ie)},de=M.map(B=>B.mesh.material),Xe=M.map(B=>B.cap.material),Se=M.map(B=>B.mesh.visible);M.forEach(B=>{B.p.a<1||B.see?B.mesh.visible=!1:B.mesh.material=ne(new t.MeshDepthMaterial(W)),B.cap.material=Ee(B)}),s.background=new t.Color(0),i.setRenderTarget(ce),i.clear(),i.render(s,S);let at=new Float32Array(d*f*4);i.readRenderTargetPixels(ce,0,0,d,f,at),i.setRenderTarget(null),M.forEach((B,be)=>{B.mesh.material=de[be],B.cap.material=Xe[be],B.mesh.visible=Se[be]}),ce.dispose(),fe=at}catch{fe=null}Te("id, normal and depth passes");let ye=document.createElement("canvas");ye.width=d,ye.height=f;let Ie=ye.getContext("2d",{willReadFrequently:!0});if(s.background=new t.Color(p?"#ffffff":v),n.tint?.(),i.toneMapping=U,r==="lines")Ie.fillStyle=p?"#ffffff":v,Ie.fillRect(0,0,d,f);else{let ce=M.map(Se=>Se.mesh.material),Ee=M.map(Se=>Se.cap.material);r==="light"&&M.forEach(Se=>{let at=new t.Color(Se.p.c).lerp(new t.Color(1,1,1),.72);Se.mesh.material=ne(new t.MeshStandardMaterial({color:at,roughness:.9,metalness:0,transparent:Se.p.a<1||!!Se.see,opacity:Se.see?.15:Se.p.a,depthWrite:Se.p.a>=1&&!Se.see,...W,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})),Se.cap.material=ne(X(Se,"#ffffff"))});let de=i.getPixelRatio(),Xe=i.getSize(new t.Vector2);i.setPixelRatio(1),i.setSize(d,f,!1),i.render(s,S),Ie.drawImage(i.domElement,0,0),i.setPixelRatio(de),i.setSize(Xe.x,Xe.y,!1),M.forEach((Se,at)=>{Se.mesh.material=ce[at],Se.cap.material=Ee[at]})}for(let ce of J)ce.dispose();s.background=N,n.tint?.(),i.toneMapping=U,i.outputColorSpace=E;for(let ce of O)ce.visible=!0;e.ortho?n.place():(Object.assign(S,{left:I.l,right:I.r,top:I.t,bottom:I.b}),I.a&&(S.aspect=I.a),S.updateProjectionMatrix()),n.redraw(),Te("shading");let De=Ie.getImageData(0,0,d,f),ot=De.data,Ke=d*f,nt=new Int32Array(Ke),se=new Float32Array(Ke),_e=new Float32Array(Ke),mt=new Float32Array(Ke);for(let ce=0;ce<f;ce++)for(let Ee=0;Ee<d;Ee++){let de=((f-1-ce)*d+Ee)*4,Xe=ce*d+Ee;nt[Xe]=Ce[de]<<16|Ce[de+1]<<8|Ce[de+2],se[Xe]=st[de]/127.5-1,_e[Xe]=st[de+1]/127.5-1,mt[Xe]=st[de+2]/127.5-1}_0(nt,d,f);let V=new Uint8Array(Ke),kt=(ce,Ee)=>nt[ce]!==nt[Ee]||nt[ce]&&se[ce]*se[Ee]+_e[ce]*_e[Ee]+mt[ce]*mt[Ee]<b,je=null,z=0;if(fe){je=new Float32Array(Ke);let ce=S.near,Ee=S.far,de=S.isOrthographicCamera;for(let Xe=0;Xe<f;Xe++)for(let Se=0;Se<d;Se++){let at=1-fe[((f-1-Xe)*d+Se)*4];je[Xe*d+Se]=de?ce+at*(Ee-ce):ce*Ee/(Ee-at*(Ee-ce))}z=(e.stepPx??1)*(de?(S.top-S.bottom)/f:2*Math.tan(S.fov*Math.PI/360)/f)}let me=(ce,Ee,de,Xe)=>{if(!je||!nt[ce]||!nt[Ee]||!nt[de]||!nt[Xe])return;let Se=S.isOrthographicCamera?z:z*je[Ee],at=je[Ee]-je[ce],B=je[de]-je[Ee],be=je[Xe]-je[de];Math.abs(B)>Se&&Math.abs(B-at)>Se&&Math.abs(B-be)>Se&&(V[B>0?Ee:de]=1)};for(let ce=0;ce<f;ce++)for(let Ee=0;Ee<d;Ee++){let de=ce*d+Ee;Ee+1<d&&kt(de,de+1)&&(V[de]=1),ce+1<f&&kt(de,de+d)&&(V[de]=1),Ee>0&&Ee+2<d&&me(de-1,de,de+1,de+2),ce>0&&ce+2<f&&me(de-d,de,de+d,de+2*d)}let Le=w0(V,d,f,l),Me=e.hatch??r!=="shaded",T=Math.max(5,7*u),w=Math.max(.6,.45*u),H=b0(e.inkColor||"#1a1a1a"),le=r==="shaded"?.6:1;for(let ce=0;ce<Ke;ce++){let Ee=ce*4,de=Le[ce]/255*le,Xe=nt[ce];if(Me&&Xe&8388608){let Se=Xe&65535,at=ce%d,B=ce/d|0,be=(Se%2?at+B:at-B+1e6)+Se*2.3*u,ie=Math.abs((be%T+T)%T-T/2);de=Math.max(de,Math.min(1,Math.max(0,w-(T/2-ie)+.5))*.55)}if(de>0)for(let Se=0;Se<3;Se++)ot[Ee+Se]=ot[Ee+Se]*(1-de)+H[Se]*de;p&&(ot[Ee+3]=Xe||Le[ce]?255:0)}Ie.putImageData(De,0,0),Te("ink");let ee=S.isOrthographicCamera,oe=ee?f/(S.top-S.bottom):null;S.updateMatrixWorld();let $e=ce=>new t.Vector3().setFromMatrixColumn(S.matrixWorld,ce).normalize(),Ne=$e(2).negate(),Fe=S.position.clone(),gt=e.ortho?new t.Vector3(...e.ortho.center):n.cam?.target||Fe;Fe.addScaledVector(Ne,gt.clone().sub(Fe).dot(Ne));let Re={right:$e(0).toArray(),up:$e(1).toArray(),look:Ne.toArray(),centre:Fe.toArray()};(e.scaleBar??!0)&&ee&&M0(Ie,d,f,oe,u,n.model?.units||"mm"),e.label&&(Ie.font=`${Math.round(12*u)}px system-ui, sans-serif`,Ie.fillStyle="#333",Ie.fillText(e.label,14*u,22*u));let Ye=await new Promise(ce=>ye.toBlob(ce,"image/png"));return Te("png"),{blob:Ye,width:d,height:f,pxPerUnit:oe,frame:Re,canvas:ye,ids:e.ids?nt:void 0,timing:j}}function _0(n,e,t){for(let i=0;i<2;i++){let s=[];for(let r=1;r<t-1;r++)for(let o=1;o<e-1;o++){let a=r*e+o,c=n[a],h=n[a-1],u=n[a+1],d=n[a-e],f=n[a+e];if(!((h===c)+(u===c)+(d===c)+(f===c)>1)){for(let m of[h,u,d,f])if(m!==c&&(h===m)+(u===m)+(d===m)+(f===m)>=3){s.push(a,m);break}}}if(!s.length)break;for(let r=0;r<s.length;r+=2)n[s[r]]=s[r+1]}}function b0(n){let e=parseInt(n.replace("#",""),16);return[e>>16&255,e>>8&255,e&255]}function w0(n,e,t,i){let s=Math.max(0,Math.ceil(i/2)-1),r=new Uint8Array(e*t);if(s===0)for(let a=0;a<n.length;a++)r[a]=n[a]?255:0;else{let a=new Uint8Array(e*t);for(let c=0;c<t;c++){let h=-1e9,u=c*e;for(let d=0;d<e;d++)n[u+d]?h=d:d-h<=s&&(a[u+d]=1);h=1e9;for(let d=e-1;d>=0;d--)n[u+d]?(h=d,a[u+d]=1):h-d<=s&&(a[u+d]=1)}for(let c=0;c<e;c++){let h=-1e9;for(let u=0;u<t;u++){let d=u*e+c;a[d]&&(h=u),u-h<=s&&(r[d]=255)}h=1e9;for(let u=t-1;u>=0;u--){let d=u*e+c;a[d]&&(h=u),h-u<=s&&(r[d]=255)}}}let o=new Uint8Array(e*t);for(let a=1;a<t-1;a++)for(let c=1;c<e-1;c++){let h=a*e+c;if(r[h]){o[h]=255;continue}let u=r[h-1]+r[h+1]+r[h-e]+r[h+e]+(r[h-e-1]+r[h-e+1]+r[h+e-1]+r[h+e+1])/2;o[h]=Math.min(255,u/4)}return o}function M0(n,e,t,i,s,r){let o=e*.18/i,a=10**Math.floor(Math.log10(o)),c=[1,2,5,10].map(m=>m*a).filter(m=>m<=o).pop()||a,h=c*i,u=16*s,d=t-16*s,f=Math.max(1,1.5*s);n.fillStyle="#1a1a1a",n.fillRect(u,d-f,h,f);for(let m of[0,.5,1])n.fillRect(u+m*h-(m===1?f:0),d-(m===.5?4:7)*s,f,(m===.5?4:7)*s);n.font=`${Math.round(11*s)}px system-ui, sans-serif`,n.textBaseline="bottom",n.fillText(`${+c.toPrecision(3)} ${r}`,u,d-9*s)}var jo=new TextDecoder;async function S0(n){let e=new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"));return new Response(e).arrayBuffer()}async function ll(n,e){if(n instanceof ArrayBuffer)return n;if(ArrayBuffer.isView(n))return n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength);if(typeof Blob<"u"&&n instanceof Blob)return n.arrayBuffer();let t=await fetch(n,{cache:"no-cache"});if(!t.ok)throw new Error(`${n}: ${t.status} ${t.statusText}`);if(!e||!t.body)return t.arrayBuffer();let i=+t.headers.get("content-length")||0,s=[],r=t.body.getReader(),o=0;for(;;){let{done:h,value:u}=await r.read();if(h)break;s.push(u),o+=u.length,e(o,i)}let a=new Uint8Array(o),c=0;for(let h of s)a.set(h,c),c+=h.length;return a.buffer}async function hl(n,e=""){let t=new Uint8Array(n);t[0]===31&&t[1]===139&&(n=await S0(n),t=new Uint8Array(n));let i=jo.decode(t.subarray(0,5));if(i.startsWith("CVZ1"))return{kind:"model",model:E0(n)};if(yf(n)||/^solid/i.test(i)&&/\.stl$/i.test(e))return{kind:"model",model:xf(n,e)};let s=jo.decode(t.subarray(0,64)).trimStart()[0];if(s==="{"||s==="["){let r=JSON.parse(jo.decode(t));return Array.isArray(r)||r.models?{kind:"index",index:Array.isArray(r)?{models:r}:r}:{kind:"model",model:T0(r)}}if(/^solid/i.test(i))return{kind:"model",model:xf(n,e)};throw new Error(`${e||"file"}: not a model the viewer reads (.cvz, .json, .stl)`)}function E0(n){let e=new DataView(n),t=e.getUint32(4,!0),i=JSON.parse(jo.decode(new Uint8Array(n,8,t))),s=8+t+(4-t%4)%4,r=(c,h)=>c?new h(n,s+c[0],c[1]/h.BYTES_PER_ELEMENT):null,o=(c,h)=>{let u=new Float32Array(c.length),d=[0,1,2].map(f=>(h[f+3]-h[f])/65535);for(let f=0;f<c.length;f+=3)for(let m=0;m<3;m++)u[f+m]=h[m]+c[f+m]*d[m];return u},a=i.meshes.map(c=>{let h=r(c.i,c.w===2?Uint16Array:Uint32Array);return{pos:o(r(c.p,Uint16Array),c.bb),idx:h instanceof Uint32Array?h.slice():Uint32Array.from(h),edges:c.e?o(r(c.e,Uint16Array),c.bb):null,soft:c.s?o(r(c.s,Uint16Array),c.bb):null,faces:c.f?vf(c.f):null,edgeInfo:c.g?vf(c.g):null}});return(i.results||[]).forEach((c,h)=>{var u,d;for(let[f,[m,l,b,v]]of Object.entries(c.f||{}))((u=a[f]).res||(u.res=[]))[h]=Float32Array.from(r([m,l],Uint16Array),p=>b+p/65535*(v-b));for(let[f,[m,l,b]]of Object.entries(c.d||{}))((d=a[f]).mov||(d.mov=[]))[h]=Float32Array.from(r([m,l],Int16Array),v=>v/32767*b)}),$h(i,a)}function vf(n){let e=0;return n.map(([t,i,s,...r])=>{let o={t0:e,n:t,type:i,size:s,v:r};return e+=t,o})}function T0(n){let e=s=>{let r=atob(s),o=new Uint8Array(r.length);for(let a=0;a<r.length;a++)o[a]=r.charCodeAt(a);return o.buffer},t=n.meshes.map(s=>({pos:new Float32Array(e(s.p)),idx:s.w===2?Uint32Array.from(new Uint16Array(e(s.i))):new Uint32Array(e(s.i)),edges:null,soft:null})),i=n.parts.map(s=>({...s,e:typeof s.e=="number"&&s.e?[0,0,8*s.e]:s.e}));return $h({...n,parts:i},t)}function $h(n,e){return{title:n.title||"",units:n.units||"mm",note:n.note||"",time:n.time||"",v:n.v,views:n.views||[],meta:n.meta||{},out:n.out,bodies:n.bodies||[],results:(n.results||[]).map(({f:t,d:i,...s})=>({...s,bends:!!i})),meshes:e,parts:n.parts.map((t,i)=>({n:t.n||`part ${i+1}`,g:t.g||"",c:t.c||"#a8adb3",a:t.a??1,m:t.m??i,x:t.x||null,e:t.e||null,h:t.h||"",mat:t.mat||"",o:t.o,t:t.t,k:t.k||""}))}}function yf(n){return n.byteLength<84?!1:84+new DataView(n).getUint32(80,!0)*50===n.byteLength}function xf(n,e){let t;if(yf(n)){let a=new DataView(n),c=a.getUint32(80,!0);t=new Float32Array(c*9);for(let h=0;h<c;h++)for(let u=0;u<9;u++)t[h*9+u]=a.getFloat32(84+h*50+12+u*4,!0)}else{let a=[...jo.decode(n).matchAll(/vertex\s+(\S+)\s+(\S+)\s+(\S+)/g)].flatMap(c=>[+c[1],+c[2],+c[3]]);t=Float32Array.from(a)}let i=new Map,s=[],r=new Uint32Array(t.length/3);for(let a=0;a<t.length;a+=3){let c=t[a]+","+t[a+1]+","+t[a+2],h=i.get(c);h===void 0&&(h=s.length/3,i.set(c,h),s.push(t[a],t[a+1],t[a+2])),r[a/3]=h}let o=e.replace(/\.[^.]+$/,"").split("/").pop()||"mesh";return $h({title:o,parts:[{n:o,c:"#a8adb3"}]},[{pos:Float32Array.from(s),idx:r,edges:null,soft:null}])}var A0="rgba(255,255,255,0.82)";function Yh(n){let e=1/0,t=1/0,i=-1/0,s=-1/0;for(let[r,o]of n)e=Math.min(e,r),t=Math.min(t,o),i=Math.max(i,r),s=Math.max(s,o);return[Math.floor(e),Math.floor(t),Math.ceil(i)-Math.floor(e)+1,Math.ceil(s)-Math.floor(t)+1]}function _f(n,e,t){let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++)n[s][1]>t!=n[r][1]>t&&e<(n[r][0]-n[s][0])*(t-n[s][1])/(n[r][1]-n[s][1])+n[s][0]&&(i=!i);return i}function bf(n,e,t=0,i=0){n.beginPath(),e.forEach(([s,r],o)=>o?n.lineTo(s-t,r-i):n.moveTo(s-t,r-i)),n.closePath()}function Zh(n,e,t){let[i,s,r,o]=Yh(e),a=document.createElement("canvas");a.width=Math.max(1,r),a.height=Math.max(1,o);let c=a.getContext("2d");bf(c,e,i,s),c.clip();for(let h of n)c.drawImage(h,-i,-s);if(t){let h=c.getImageData(0,0,a.width,a.height),u=h.data;for(let d=0;d<u.length;d+=4)u[d]>244&&u[d+1]>244&&u[d+2]>244&&(u[d+3]=0);c.putImageData(h,0,0)}return{c:a,bx:i,by:s}}function dl(n,e,t){let{c:i,bx:s,by:r}=Zh([n.canvas],e.poly,t);n.save(),bf(n,e.poly),t?(n.fillStyle=A0,n.fill()):(n.globalCompositeOperation="destination-out",n.fill()),n.restore(),n.drawImage(i,s+e.dx,r+e.dy)}async function Mf(n){if(n){let e=C0(n);if(await e.ping())return e}return Jh()}function C0(n){n=n.replace(/\/$/,"");let e=async s=>{let r=await fetch(n+s,{cache:"no-store",targetAddressSpace:"loopback"});if(!r.ok)throw new Error((await r.json().catch(()=>({}))).error||`${r.status}`);return r},t=async(s,r,o)=>{let a=await fetch(n+s,{method:"POST",body:r,targetAddressSpace:"loopback",...o?{headers:{"Content-Type":"application/json"}}:{}}),c=await a.json().catch(()=>({}));if(!a.ok||c.ok===!1)throw new Error(c.error||`${a.status}`);return c},i=async s=>{let r=new Uint8Array(await s.arrayBuffer()),o="";for(let a=0;a<r.length;a+=32768)o+=String.fromCharCode.apply(null,r.subarray(a,a+32768));return btoa(o)};return{kind:"server",api:n,where:"the sketches folder on this computer",async ping(){try{return(await fetch(n+"/api/ping",{cache:"no-store",signal:AbortSignal.timeout(1500),targetAddressSpace:"loopback"})).ok}catch{return!1}},async importShot(s,r){let o=await t("/api/underlay",JSON.stringify({...s,image_png_b64:await i(r)}),!0);return{set:o.set||"shots",view:o.view}},async sheet(s,r){return{...await(await e(`/api/sheet?set=${encodeURIComponent(s)}&view=${encodeURIComponent(r)}`)).json(),store:"server"}},async underlay(s){return(await e(s.underlay)).blob()},async file(s,r,o){let a={png:".png",json:".pad.json",under:".underlay.png"}[o];try{return await(await e(`${s.stem}${r}${a}?t=${Date.now()}`)).blob()}catch{return null}},async save(s,r,o,a,c=""){await t(`/api/save/${s.set}/${s.view}/${r}.${o}${c}`,a)},async del(s,r){await t(`/api/delete/${s.set}/${s.view}/${r}`,null)},async gallery(){return(await(await e("/api/gallery")).json()).map(r=>({...r,img:async()=>(await e(r.img)).blob()}))},async agents(){return(await e("/api/agents")).json().catch(()=>[])},async send(s){return t("/api/send",JSON.stringify(s),!0)}}}var R0="cadview-sketches",wf=null;function I0(){return wf||(wf=new Promise((n,e)=>{let t=indexedDB.open(R0,1);t.onupgradeneeded=()=>{t.result.createObjectStore("pics",{keyPath:"id"}),t.result.createObjectStore("files")},t.onsuccess=()=>n(t.result),t.onerror=()=>e(t.error)})),wf}async function Ji(n,e,t){let i=await I0();return new Promise((s,r)=>{let o=i.transaction(n,e),a;Promise.resolve(t(...[].concat(n).map(c=>o.objectStore(c)))).then(c=>{a=c}),o.oncomplete=()=>s(a),o.onerror=()=>r(o.error),o.onabort=()=>r(o.error)})}var eo=n=>new Promise((e,t)=>{n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error)});function Jh(){let n=(t,i,s)=>`${t.view}/${i}.${s}`,e=async t=>{let i=await Ji("files","readonly",s=>eo(s.getAllKeys(IDBKeyRange.bound(t+"/",t+"/\uFFFF"))));return[...new Set(i.map(s=>+(/\/(\d+)\.png$/.exec(s)||[])[1]).filter(Boolean))].sort((s,r)=>s-r)};return{kind:"browser",where:"this browser only, until the sketches server can be reached",async ping(){return!0},async importShot(t,i){let s="b"+Date.now().toString(36),{image_png_b64:r,...o}=t;return await Ji(["pics","files"],"readwrite",(a,c)=>{a.put({id:s,req:o,t:Date.now(),taken:new Date().toISOString().slice(0,19).replace("T"," ")}),c.put(i,s+"/picture")}),{set:"browser",view:s}},async sheet(t,i){let s=await Ji("pics","readonly",o=>eo(o.get(i)));if(!s)throw new Error("no picture "+i+" in this browser");let r=s.req;return{set:"browser",view:i,store:"browser",width_px:r.width_px,height_px:r.height_px,px_per_mm:r.px_per_mm||null,to_scale:!!r.to_scale,model:r.version_name||r.model||"",version:r.version,label:r.view||"",sheets:await e(i),views:[]}},async underlay(t){return Ji("files","readonly",i=>eo(i.get(t.view+"/picture")))},async file(t,i,s){let r=await Ji("files","readonly",o=>eo(o.get(n(t,i,s))));return r?r instanceof Blob?r:new Blob([r]):null},async save(t,i,s,r,o=""){let a=r instanceof Blob?r:new Blob([r],{type:"application/json"});await Ji(["files","pics"],"readwrite",(c,h)=>{if(c.put(a,n(t,i,s)),s==="png"){let u=h.get(t.view);u.onsuccess=()=>{let d=u.result;d&&(d.ink||(d.ink={}),d.ink[i]=/ink=1/.test(o),d.edited||(d.edited={}),d.edited[i]=/edited=1/.test(o),d.t=Date.now(),h.put(d))}}})},async del(t,i){await Ji("files","readwrite",s=>{for(let r of["png","json","under"])s.delete(n(t,i,r))})},async gallery(){let t=await Ji("pics","readonly",s=>eo(s.getAll())),i=[];for(let s of t)for(let r of await e(s.id)){if(!s.ink?.[r])continue;let o=s.req;i.push({set:"browser",view:s.id,n:r,t:s.t/1e3,local:!0,model:o.model||"",version:o.version,version_name:o.version_name||"",taken:s.taken,img:()=>P0(this,s.id,r)})}return i},async agents(){return[]},async send(){throw new Error("the sketches server is not running: the sketch is kept in this browser and goes to the server next time")},async syncTo(t){let i=await Ji("pics","readonly",r=>eo(r.getAll())),s=0;for(let r of i){let o=(await e(r.id)).filter(c=>r.ink?.[c]),a={view:r.id};if(o.length){let c=await this.underlay(a),h=await t.importShot({...r.req,taken:r.taken},c),u=await t.sheet(h.set,h.view);for(let d of o){let f=await this.file(a,d,"under");f&&await t.save(u,d,"under",f),await t.save(u,d,"png",await this.file(a,d,"png"),`?ink=1&edited=${r.edited?.[d]?1:0}`);let m=await this.file(a,d,"json");m&&await t.save(u,d,"json",m)}s++}await Ji(["pics","files"],"readwrite",(c,h)=>{c.delete(r.id),h.delete(IDBKeyRange.bound(r.id+"/",r.id+"/\uFFFF"))})}return s}}}async function P0(n,e,t){let i={view:e},[s,r,o]=await Promise.all([n.underlay(i),n.file(i,t,"under"),n.file(i,t,"png")]),a=await createImageBitmap(r||s),c=new OffscreenCanvas(a.width,a.height),h=c.getContext("2d");return h.drawImage(a,0,0),o&&h.drawImage(await createImageBitmap(o),0,0),c.convertToBlob({type:"image/jpeg",quality:.8})}var ul={red:"rgb(220,40,40)",blue:"rgb(40,80,220)",green:"rgb(40,160,60)",black:"rgb(20,20,20)"},Sf=[.3,.6,1.2],Ef=5,Tf=.45,L0=1200,k0="http://www.w3.org/2000/svg",D0={draw:"Pen draws \xB7 right button + drag pans \xB7 middle button + drag zooms (up = in), middle click fits",lasso1:"Lasso, step 1 of 2: draw a loop round what you want to move",lasso2:"Lasso, step 2 of 2: put the pen down inside the loop and drag \xB7 tap outside to start over \xB7 a colour to draw again",lasso3:"Let go to drop it \xB7 it stays selected, so you can drag again \xB7 undo puts it back",looping:"Close the loop round it, then lift the pen"},Af={erase:'<path d="M4 16l8-8 6 6-5 5H8z M9 19h11"/>',lasso:'<path d="M12 4c5 0 8 2.5 8 5.5S16.5 15 12 15c-1.5 0-3-.3-4-.8" stroke-dasharray="2.5 2.5"/><path d="M8 14.2C5.5 13.3 4 11.6 4 9.5 4 6.5 7.5 4 12 4"/><path d="M7 14.5c-1 1.5-1 3.5 1 4.5"/>',undo:'<path d="M9 7L4 12l5 5 M4 12h11a5 5 0 010 10h-3"/>',redo:'<path d="M15 7l5 5-5 5 M20 12H9a5 5 0 000 10h3"/>',zout:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20 20 M7.5 10.5h6"/>',zin:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20 20 M7.5 10.5h6 M10.5 7.5v6"/>',fit:'<path d="M4 9V4h5 M15 4h5v5 M20 15v5h-5 M9 20H4v-5"/>',fade:'<circle cx="12" cy="12" r="7"/><path d="M12 5v14"/>',bin:'<path d="M5 7h14 M10 7V5h4v2 M7 7l1 12h8l1-12 M10.5 10.5v5.5 M13.5 10.5v5.5"/>'},Ct=(n,e={},...t)=>{let i=document.createElement(n);for(let[s,r]of Object.entries(e))r!=null&&r!==!1&&(s==="text"?i.textContent=r:s==="html"?i.innerHTML=r:s.startsWith("on")?i[s]=r:i.setAttribute(s,r===!0?"":r));return i.append(...t.filter(Boolean)),i},On=(n,e,t={})=>Ct("button",{type:"button","data-tip":e,"aria-label":n?null:e.split(/[.:(]/)[0],text:n,...t}),Ns=(n,e,t={})=>On("",e,{class:"cv-sk-ic",html:`<svg viewBox="0 0 24 24" aria-hidden="true">${Af[n]}</svg>`,...t}),U0=n=>new Promise((e,t)=>{let i=new Image;i.onload=()=>e(i),i.onerror=()=>t(new Error("picture did not load")),i.src=n}),Kh=(n,e)=>[(n[0]+e[0])/2,(n[1]+e[1])/2,(n[2]+e[2])/2],fl=n=>new Promise(e=>n.toBlob(e,"image/png"));function Cf(n,e){let t=e.say||(()=>{}),i=null,s={ink:"red",size:1,erase:!1,select:!1},r=null,o=null,a={s:1,x:0,y:0},c=null,h=null,u=!1,d=!1,f=!1,m=[],l=y=>{let C=URL.createObjectURL(y);return m.push(C),C},b=async y=>y?U0(l(y)):null,v=Object.keys(ul).map(y=>On("",{red:"Red: structure, load path (R)",blue:"Blue: cables, clearance (U)",green:"Green: alternatives, notes (G)",black:"Black: general (K)"}[y],{class:"cv-sk-ink","data-ink":y,onclick:()=>wn(y)})),p=[0,1,2].map(y=>On("",["Fine (1)","Medium (2)","Bold (3)"][y],{class:"cv-sk-size",html:`<i style="--d:${[4,8,13][y]}px"></i>`,onclick:()=>{s.size=y,on()}})),S={erase:Ns("erase","Eraser (E). The pen's eraser end works too",{onclick:()=>{s.erase=!s.erase,Yn(!1)}}),lasso:On("Lasso","Select: draw round an area, then drag from inside it to move picture and ink together (L)",{class:"cv-sk-lasso",html:`<svg viewBox="0 0 24 24" aria-hidden="true">${Af.lasso}</svg><span>Lasso</span>`,onclick:()=>Yn(!s.select)}),undo:Ns("undo","Undo (Cmd+Z)",{onclick:()=>H()}),redo:Ns("redo","Redo (Shift+Cmd+Z)",{onclick:()=>le()}),zout:Ns("zout","Zoom out (\u2212)",{onclick:()=>se(1/1.5)}),zpct:Ct("span",{class:"cv-sk-pct","data-tip":"100 % is one picture pixel per screen pixel"}),zin:Ns("zin","Zoom in (+)",{onclick:()=>se(1.5)}),fit:Ns("fit","Fit (0, or a middle click)",{onclick:()=>{Ke(),Ie=!1}}),fade:Ns("fade","Fade the picture under the ink (F)",{onclick:()=>{_.classList.toggle("cv-sk-faded"),S.fade.setAttribute("aria-pressed",String(_.classList.contains("cv-sk-faded")))}}),prev:On("\u2039","The sheet before ([)",{class:"cv-sk-step",onclick:()=>Oe(-1)}),which:Ct("span",{class:"cv-sk-which"}),next:On("\u203A","The sheet after (])",{class:"cv-sk-step",onclick:()=>Oe(1)}),add:On("New sheet","A blank sheet on this picture; the one you are on is kept",{onclick:()=>Ve()}),del:Ns("bin","Delete this sheet (asks first; it is filed away, never erased)",{onclick:()=>ft()}),list:On("Sketches","Every sketch you have kept, newest first: open one to look at it or draw more",{"aria-expanded":"false",onclick:()=>bt()}),copy:On("Copy","Copy this sheet, picture and ink together, to paste anywhere",{onclick:()=>hn()}),down:On("Download","Save this sheet, picture and ink together, as a PNG",{onclick:()=>$n()}),send:On("Send to agent","Send this sheet, and a note if you like, to an agent",{"aria-expanded":"false",onclick:()=>zn(K,S.send)}),help:On("?","Every pen gesture and tool",{"aria-expanded":"false",onclick:()=>zn(Te,S.help)}),done:On("Done","Save and go back to the 3-D view (Esc)",{class:"cv-primary",onclick:()=>Ai()})},I=Ct("span",{class:"cv-sk-status",role:"status"}),M=Ct("span",{class:"cv-sk-where"}),O=Ct("span",{class:"cv-sk-local",hidden:!0,text:"In this browser","data-tip":"The sketches server on this computer could not be reached (not running, or Chrome kept this page from it). Your sketch is kept in this browser and moves to the sketches folder the next time sketch mode reaches the server. Start it with: python -m cadview pad"}),D=Ct("select",{class:"cv-sk-views",hidden:!0,"data-tip":"The other pictures of this set","aria-label":"Picture",onchange:()=>Nt(r.set,D.value)}),N=(...y)=>Ct("div",{class:"cv-sk-grp"},...y),U=Ct("div",{class:"cv-sk-bar"},N(...v),N(S.erase,S.lasso),N(...p),N(S.undo,S.redo),N(S.zout,S.zpct,S.zin,S.fit,S.fade),N(D,S.prev,S.which,S.next,S.add,S.del),Ct("div",{class:"cv-sk-gap"}),M,O,S.list,S.copy,S.down,S.send,S.help,I,S.done),E=Ct("img",{alt:"",draggable:"false"}),_=Ct("div",{class:"cv-sk-stage"},E),F=Ct("div",{class:"cv-sk-cursor"}),W=Ct("div",{class:"cv-sk-board"},_,F),X=Ct("div",{class:"cv-sk-hint"}),J=Ct("textarea",{rows:"3",placeholder:"A note, if you like (or just send: the sketch is the message)"}),ne=Ct("select",{"aria-label":"Who gets it"}),j=Ct("span",{class:"cv-sk-msg"}),ue=On("Send","Save the sheet and send it",{class:"cv-primary",onclick:()=>An()}),K=Ct("div",{class:"cv-sk-panel",hidden:!0},Ct("b",{text:"Send to agent"}),Ct("label",{},Ct("span",{text:"To"}),ne),J,Ct("div",{class:"cv-sk-row"},j,On("Cancel","Close this",{onclick:()=>zn(K,S.send,!1)}),ue)),Te=Ct("div",{class:"cv-sk-panel cv-sk-wide",hidden:!0,html:`<b>Sketch</b>
    <h4>Pen</h4><ul><li><b>Draw</b>: pen down. Pressure sets the width.</li><li><b>Pan</b>: hold the pen's lower button and drag.</li>
    <li><b>Zoom</b>: hold the upper button and drag up (in) or down (out). A click of it fits the picture.</li><li><b>Erase</b>: the eraser button, or the pen's eraser end.</li></ul>
    <h4>Move things: the lasso</h4><ol><li>Tap <b>Lasso</b>.</li><li>Draw a loop round what to move.</li><li>Put the pen down inside the loop and drag it.</li><li>It stays selected: drag again to adjust. Tap outside to let go; tap a colour to draw again.</li></ol>
    <p>Picture and ink move together; a faint ghost stays where it came from. Undo puts it back. The agent reads each move in mm.</p>
    <h4>Sheets</h4><p>Each picture keeps its own sheets: \u2039 \u203A steps through them, <b>New sheet</b> starts a blank one, the bin files one away (never erased). It saves by itself, and anything you draw on is kept for good. <b>Sketches</b> lists every one you have kept.</p>
    <h4>Keys (extras)</h4><p>R U G K inks \xB7 E eraser \xB7 L lasso \xB7 1 2 3 sizes \xB7 F fade \xB7 0 fit \xB7 + \u2212 zoom \xB7 [ ] sheets \xB7 Cmd+Z undo \xB7 Esc done</p>`}),Ce=Ct("div",{class:"cv-sk-list",hidden:!0,role:"listbox","aria-label":"Sketches"}),Ue=[...n.classList].filter(y=>y==="cv-dark"||y==="cv-light").join(" "),tt=Ct("div",{class:`cv cv-sk ${Ue}`,role:"dialog","aria-modal":"true","aria-label":"Sketch"},U,W,X,K,Te,Ce),st=()=>{let y=document.fullscreenElement||document.body;tt.parentNode!==y&&y.append(tt)};st(),e.tips?.(tt),document.addEventListener("fullscreenchange",st);function fe(){let y=U.getBoundingClientRect(),C=y.width&&document.elementFromPoint(y.left+Math.min(40,y.width/2),y.top+y.height/2);return C&&!tt.contains(C)&&(console.error("cadview sketch: toolbar covered by",C),tt.parentNode.append(tt),tt.style.zIndex="2147483647"),!C||tt.contains(C)}let ye=()=>W.getBoundingClientRect(),Ie=!1;function De(){_.style.transform=`translate(${a.x}px,${a.y}px) scale(${a.s})`,o&&(o.T={...a}),S.zpct.textContent=Math.round(a.s*100)+"%",ri()}let ot=()=>{let y=ye();return Math.min((y.width-24)/r.width_px,(y.height-40)/r.height_px)};function Ke(){if(!r)return;let y=ye(),C=ot();a={s:C,x:(y.width-r.width_px*C)/2,y:(y.height-28-r.height_px*C)/2},De()}function nt(y,C,G){Ie=!0;let he=Math.min(4,Math.max(ot()*.5,a.s*G)),pe=he/a.s;a={s:he,x:y-(y-a.x)*pe,y:C-(C-a.y)*pe},De()}let se=y=>{let C=ye();nt(C.width/2,C.height/2,y)},_e=y=>{let C=ye();return[y.clientX-C.left,y.clientY-C.top]},mt=y=>{let[C,G]=_e(y);return[(C-a.x)/a.s,(G-a.y)/a.s]};function V(y,C){y.globalCompositeOperation=C.erase?"destination-out":"source-over",y.strokeStyle=y.fillStyle=ul[C.ink]||ul.black,y.lineCap=y.lineJoin="round"}function kt(y,C,G){let he=G===1?C[0]:Kh(C[G-2],C[G-1]),pe=C[G-1],He=Kh(C[G-1],C[G]);y.lineWidth=Math.max(.5,pe[2]),y.beginPath(),y.moveTo(he[0],he[1]),y.quadraticCurveTo(pe[0],pe[1],He[0],He[1]),y.stroke()}function je(y,C){let G=C.length;if(G===1){y.beginPath(),y.arc(C[0][0],C[0][1],Math.max(.5,C[0][2]/2),0,7),y.fill();return}let he=Kh(C[G-2],C[G-1]),pe=C[G-1];y.lineWidth=Math.max(.5,pe[2]),y.beginPath(),y.moveTo(he[0],he[1]),y.lineTo(pe[0],pe[1]),y.stroke()}let z=(y,C,G)=>{y.save(),V(y,C),G(),y.restore()};function me(y,C){if(C.move)return dl(y,C,!1);z(y,C,()=>{for(let G=1;G<C.pts.length;G++)kt(y,C.pts,G);je(y,C.pts)})}function Le(y){let C=y.ctx;C.clearRect(0,0,y.canvas.width,y.canvas.height),y.base&&C.drawImage(y.base,0,0),y.strokes.forEach(G=>me(C,G)),(y.uc||y.uEdited||y.strokes.some(G=>G.move))&&Re(y)}function Me(y){let C=Sf[s.size]*(r.px_per_mm||4)*(h&&h.erase?Ef:1);return y.pointerType!=="pen"?C*.7:C*(.2+.8*Math.pow(y.pressure||0,.8))}function T(y){let[C,G]=mt(y),he=Me(y),pe=h.pts,He=h.sm;h.raw=[C,G,He?He[2]:he],He?(He[0]+=(C-He[0])*Tf,He[1]+=(G-He[1])*Tf,He[2]+=(he-He[2])*.5):h.sm=[C,G,he];let ct=h.sm.map(Ze=>Math.round(Ze*10)/10),Qe=pe[pe.length-1];Qe&&Math.hypot(ct[0]-Qe[0],ct[1]-Qe[1])<.6||(pe.push(ct),pe.length>1&&z(o.ctx,h,()=>kt(o.ctx,pe,pe.length-1)))}function w(){if(!h)return;let y={ink:h.ink,erase:h.erase,pts:h.pts},C=h.raw;if(h=null,!y.pts.length)return;let G=y.pts[y.pts.length-1];C&&Math.hypot(C[0]-G[0],C[1]-G[1])>=.6&&(y.pts.push(C.map(he=>Math.round(he*10)/10)),z(o.ctx,y,()=>kt(o.ctx,y.pts,y.pts.length-1))),z(o.ctx,y,()=>je(o.ctx,y.pts)),o.strokes.push(y),o.redo=[],de()}function H(){if(!o?.strokes.length)return;Fe();let y=o.strokes.pop();o.uDirty||(o.uDirty=!!y.move),o.redo.push(y),Le(o),de()}function le(){if(!o?.redo.length)return;Fe();let y=o.redo.pop();o.uDirty||(o.uDirty=!!y.move),o.strokes.push(y),Le(o),de()}let ee={poly:null,lasso:null,grab:null,float:null},oe=document.createElementNS(k0,"svg");oe.setAttribute("class","cv-sk-sel"),oe.innerHTML='<polygon class="hole"/><polygon class="ants"/><polyline class="lasso"/>';let $e=y=>y?y.map(C=>C.join(",")).join(" "):"";function Ne(){let[y,C,G]=oe.children;C.setAttribute("points",$e(ee.poly)),G.setAttribute("points",$e(ee.lasso)),y.setAttribute("points",$e(ee.grab?.poly)),Vn()}function Fe(){ee.poly=ee.lasso=ee.grab=null,ee.float?.remove(),ee.float=null,Ne()}async function gt(y){return y.uc||(y.uc=Ct("canvas",{class:"cv-sk-uc",width:r.width_px,height:r.height_px}),y.uBase||(y.uBase=E)),y.uc}async function Re(y){let C=y.strokes.filter(pe=>pe.move);if(!C.length&&!y.uEdited){y.uc&&(y.uc.remove(),y.uc=null),y===o&&B();return}let G=await gt(y),he=G.getContext("2d");he.globalCompositeOperation="source-over",he.clearRect(0,0,G.width,G.height),he.drawImage(y.uBase,0,0),C.forEach(pe=>dl(he,pe,!0)),y===o&&B()}function Ye(y){let[C,G]=mt(y);if(ee.poly&&_f(ee.poly,C,G)){let he=Zh([o.uc||E,o.canvas],ee.poly,!0);ee.float=he.c,ee.float.className="cv-sk-float",Object.assign(ee.float.style,{left:he.bx+"px",top:he.by+"px"}),ee.grab={x:C,y:G,poly:ee.poly,bx:he.bx,by:he.by,dx:0,dy:0},B(),Ne();return}ee.poly=null,ee.lasso=[[Math.round(C),Math.round(G)]],Ne()}function ce(y){let[C,G]=mt(y);if(ee.grab){let he=ee.grab;he.dx=Math.round(C-he.x),he.dy=Math.round(G-he.y),Object.assign(ee.float.style,{left:he.bx+he.dx+"px",top:he.by+he.dy+"px"})}else if(ee.lasso){let he=ee.lasso[ee.lasso.length-1];Math.hypot(C-he[0],G-he[1])>2/a.s&&ee.lasso.push([Math.round(C),Math.round(G)]),Ne()}}async function Ee(){if(ee.grab){let y=ee.grab;if(ee.grab=null,ee.float?.remove(),ee.float=null,y.dx||y.dy){let C={move:!0,poly:y.poly,dx:y.dx,dy:y.dy};o.strokes.push(C),o.redo=[],o.uDirty=!0,dl(o.ctx,C,!1),await Re(o),ee.poly=y.poly.map(([G,he])=>[G+y.dx,he+y.dy]),de()}Ne()}else if(ee.lasso){let y=ee.lasso;ee.lasso=null;let[,,C,G]=Yh(y);ee.poly=y.length>3&&C*a.s>8&&G*a.s>8?y:null,Ne()}}function de(){o&&(o.dirty=!0,Se("unsaved"),clearTimeout(o.timer),o.timer=setTimeout(()=>Xe(o),L0),on())}async function Xe(y){if(clearTimeout(y.timer),!(!y.dirty||y.deleted)){y.dirty=!1,Se("saving");try{y.uDirty&&y.uc&&await i.save(r,y.n,"under",await fl(y.uc)),y.uDirty=!1;let C=y.history.length+y.strokes.length>0||y.base?1:0;await i.save(r,y.n,"png",await fl(y.canvas),`?ink=${C}&edited=${y.uc?1:0}`),await i.save(r,y.n,"json",new Blob([JSON.stringify({strokes:y.history.concat(y.strokes),resumed_from_png:!!y.base})],{type:"application/json"})),r.sheets.includes(y.n)||r.sheets.push(y.n),e.onSaved?.({set:r.set,view:r.view,n:y.n}),Se(y.dirty?"unsaved":i.kind==="browser"?"saved in this browser":"saved"),ve()}catch(C){y.dirty=!0,Se("not saved, retrying: "+C.message,!0),clearTimeout(y.timer),y.timer=setTimeout(()=>Xe(y),4e3)}}}function Se(y,C){I.textContent=y,I.classList.toggle("cv-sk-err",!!C)}async function at(y){let C=Ct("canvas",{class:"cv-sk-ink-c",width:r.width_px,height:r.height_px}),G={n:y,canvas:C,ctx:C.getContext("2d"),strokes:[],redo:[],history:[],base:null,dirty:!1,T:null};if(r.sheets.includes(y)){try{G.base=await b(await i.file(r,y,"png"))}catch{}try{G.history=JSON.parse(await(await i.file(r,y,"json"))?.text()||"{}").strokes||[]}catch{}if(G.history.some(he=>he.move)){G.uEdited=!0;try{G.uBase=await b(await i.file(r,y,"under"))||void 0}catch{}}}return Le(G),G}function B(){for(let y of[..._.children])y!==E&&y.remove();E.style.visibility=o.uc?"hidden":"visible",o.uc&&_.append(o.uc),oe.setAttribute("width",r.width_px),oe.setAttribute("height",r.height_px),oe.setAttribute("viewBox",`0 0 ${r.width_px} ${r.height_px}`),_.append(o.canvas,oe),ee.float&&_.append(ee.float)}function be(y){o=y,Fe(),B(),y.T?(a={...y.T},De()):Ke(),ve(),on()}let ie=()=>[...new Set([...r.sheets,o.n])].sort((y,C)=>y-C);function ve(){if(!o)return;let y=ie(),C=y.indexOf(o.n);S.which.textContent=`sheet ${C+1}/${y.length}`,S.prev.disabled=C<=0,S.next.disabled=C>=y.length-1}async function Oe(y){let C=ie(),G=C[C.indexOf(o.n)+y];if(G===void 0)return;await Xe(o);let he=o.T,pe=await at(G);pe.T=he,be(pe)}async function Ve(){o.dirty=!0,await Xe(o);let y=await at(Math.max(0,...r.sheets,o.n)+1);y.T=o.T,be(y),y.dirty=!0,await Xe(y)}async function ft(){let y=o;if(!confirm(`Delete sheet ${ie().indexOf(y.n)+1}?

It leaves the list but is kept in the deleted folder, so it can be brought back.`))return;clearTimeout(y.timer),y.dirty=!1,y.deleted=!0,Fe();try{await i.del(r,y.n)}catch(he){Se("not deleted: "+he.message,!0);return}r.sheets=r.sheets.filter(he=>he!==y.n);let C=r.sheets.filter(he=>he<y.n).pop()??r.sheets[0]??1,G=await at(C);G.T=y.T,be(G),Se("deleted (kept in deleted/)")}async function Nt(y,C,G,he){o?.dirty&&await Xe(o),Se("loading"),r=await i.sheet(y,C),E.src=l(G||await i.underlay(r)),await E.decode().catch(()=>{}),E.width=r.width_px,E.height=r.height_px,_.style.width=r.width_px+"px",_.style.height=r.height_px+"px",D.hidden=!(r.views?.length>1),D.textContent="";for(let pe of r.views||[])D.append(Ct("option",{value:pe,text:pe,selected:pe===r.view}));M.textContent=[r.model||(/^(shots|browser)$/.test(r.set)?"":r.set),r.to_scale?`${+r.px_per_mm.toFixed(2)} px/mm`:"not to scale"].filter(Boolean).join(" \xB7 "),M.dataset.tip=`${r.set} \xB7 ${r.view}`+(r.to_scale?" \xB7 to scale: the ink is read back in mm":" \xB7 orientation only: the ink is read back in pixels")+` \xB7 kept in ${i.where}`,O.hidden=i.kind!=="browser",o=null,Ie=!1,be(await at(he??Math.max(1,...r.sheets))),Se(i.kind==="browser"?"ready (this browser)":"ready"),requestAnimationFrame(fe)}let Xt=!1;async function bt(y=Ce.hidden){if(Ce.hidden=!y,S.list.setAttribute("aria-expanded",String(y)),S.list.setAttribute("aria-pressed",String(y)),!!y){Ce.textContent="Loading\u2026";try{let C=await i.gallery(),G=(e.model||"").toLowerCase(),he=Qe=>!G||[Qe.model,Qe.version_name].some(Ze=>Ze&&Ze.toLowerCase()===G),pe=Xt?C:C.filter(he);Ce.textContent="";let He=Ct("div",{class:"cv-seg"},...[["This model",!1],["All models",!0]].map(([Qe,Ze])=>On(Qe,Ze?"Every model's sketches":`Sketches of ${e.model||"this model"}`,{"aria-pressed":String(Xt===Ze),onclick:()=>{Xt=Ze,bt(!0)}})));Ce.append(Ct("div",{class:"cv-sk-lhead"},Ct("b",{text:"Sketches"}),G?He:null,Ct("span",{class:"cv-sk-lnote",text:`${pe.length} kept${i.kind==="browser"?" in this browser":""}`}),On("\u2715","Close the list (Esc)",{class:"cv-x",onclick:()=>bt(!1)}))),pe.length||Ce.append(Ct("p",{text:Xt||!G?"Nothing kept yet: a sheet is kept once you draw on it.":`No sketches of ${e.model} yet. "All models" shows the rest.`}));let ct=new Map;for(let Qe of pe){let Ze=(Xt?(Qe.model||Qe.set)+" \xB7 ":"")+(Qe.version?"v"+Qe.version+(Qe.version_name?" \xB7 "+Qe.version_name:""):Qe.version_name||"no version");ct.has(Ze)||ct.set(Ze,[]),ct.get(Ze).push(Qe)}for(let[Qe,Ze]of ct){let Et=Ct("div",{class:"cv-sk-cards"});Ce.append(Ct("h4",{text:Qe}),Et);for(let ut of Ze.slice(0,60)){let $t=Ct("img",{alt:""}),Tt=new Date(ut.t*1e3);Et.append(Ct("button",{type:"button",class:"cv-sk-card","data-tip":`${ut.view}, sheet ${ut.n} \xB7 ${Tt.toLocaleString()}${ut.local?" \xB7 in this browser only":""}`,"aria-selected":String(!!r&&ut.set===r.set&&ut.view===r.view&&ut.n===o?.n),onclick:async()=>{bt(!1),await Nt(ut.set,ut.view,null,ut.n)}},$t,Ct("span",{text:Tt.toLocaleDateString(void 0,{month:"short",day:"numeric"})+" "+Tt.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"})+(ut.n>1?` \xB7 sheet ${ut.n}`:"")}))),ut.img().then(wt=>{$t.src=l(wt)}).catch(()=>{})}}}catch(C){Ce.textContent="Could not list the sketches: "+C.message}}}function qt(){let y=Ct("canvas",{width:r.width_px,height:r.height_px}),C=y.getContext("2d");return C.drawImage(o.uc||E,0,0),C.drawImage(o.canvas,0,0),y}async function hn(){try{await navigator.clipboard.write([new ClipboardItem({"image/png":fl(qt())})]),Se("copied: paste it anywhere")}catch(y){Se("not copied ("+y.message+"): use Download",!0)}}async function $n(){let y=Ct("a",{href:l(await fl(qt())),download:`${(r.model||r.set).replace(/[^\w.-]+/g,"_")}_${r.view}_${o.n}.png`});document.body.append(y),y.click(),y.remove()}async function tn(){let y=await i.agents().catch(()=>[]);ne.textContent="";for(let G of y)ne.append(Ct("option",{value:G.id,text:G.name}));let C=localStorage.getItem("cadview.agent");C&&y.some(G=>G.id===C)&&(ne.value=C),ue.disabled=!y.length,y.length||(j.textContent=i.kind==="browser"?"Sending needs the sketches server on this computer (python -m cadview pad). The sketch is kept; it goes over next time.":"No agent takes sketches yet (agents.json).")}async function An(){let y=ne.value;localStorage.setItem("cadview.agent",y),ue.disabled=!0,j.textContent="Saving the sheet\u2026";try{o.dirty=!0,await Xe(o),await new Promise(G=>setTimeout(G,1800));let C=await i.send({agent:y,set:r.set,view:r.view,n:o.n,note:J.value});J.value="",j.textContent=`Sent to ${C.to}.`,Se(`sent to ${C.to}`),setTimeout(()=>zn(K,S.send,!1),1500)}catch(C){j.textContent="Not sent: "+C.message}ue.disabled=!1}function zn(y,C,G=y.hidden){for(let[he,pe]of[[K,S.send],[Te,S.help]])he.hidden=he!==y||!G,pe.setAttribute("aria-expanded",String(!he.hidden));G&&y===K&&(j.textContent="",tn(),J.focus())}function Vn(){let y=s.select?ee.grab?"lasso3":ee.lasso?"looping":ee.poly?"lasso2":"lasso1":"draw";X.textContent=D0[y],X.classList.toggle("cv-sk-hl",y!=="draw")}function on(){v.forEach(y=>y.setAttribute("aria-pressed",String(!s.erase&&!s.select&&y.dataset.ink===s.ink))),p.forEach((y,C)=>y.setAttribute("aria-pressed",String(C===s.size))),S.erase.setAttribute("aria-pressed",String(s.erase&&!s.select)),S.lasso.setAttribute("aria-pressed",String(s.select)),W.classList.toggle("cv-sk-selecting",s.select),o&&(S.undo.disabled=!o.strokes.length,S.redo.disabled=!o.redo.length),Vn(),ri()}function ri(){if(!r)return;let y=Math.max(4,Sf[s.size]*(r.px_per_mm||4)*(s.erase?Ef:1)*a.s);F.style.width=F.style.height=y+"px",F.style.borderColor=s.erase?"rgba(0,0,0,.6)":ul[s.ink]}let wn=y=>{s.ink=y,s.erase=s.select=!1,Fe(),on()},Yn=y=>{s.select=y,y||Fe(),on()};W.addEventListener("pointerdown",y=>{if(!(!o||c||h)){y.preventDefault();try{W.setPointerCapture(y.pointerId)}catch{}if(d||y.button===1||y.button===2||y.pointerType==="touch"){let[C,G]=_e(y);c={x:C,y:G,tx:a.x,ty:a.y,s:a.s,zoom:y.button===1&&!d,moved:0},W.classList.add(c.zoom?"cv-sk-zooming":"cv-sk-panning")}else s.select&&y.button===0?(u=!0,Ye(y)):(y.button===0||y.button===5)&&(h={ink:s.ink,erase:s.erase||y.button===5||(y.buttons&32)!==0,pts:[],sm:null},T(y))}}),W.addEventListener("pointermove",y=>{let[C,G]=_e(y);if(F.style.display="block",F.style.left=C+"px",F.style.top=G+"px",c){c.moved=Math.max(c.moved,Math.hypot(C-c.x,G-c.y)),c.zoom?(a={s:c.s,x:c.tx,y:c.ty},nt(c.x,c.y,Math.exp((c.y-G)/150))):(Ie=!0,a.x=c.tx+C-c.x,a.y=c.ty+G-c.y,De());return}if(u)return ce(y);if(!h)return;let he=y.getCoalescedEvents?y.getCoalescedEvents():[];(he.length?he:[y]).forEach(T)});let zi=()=>{c&&(c.zoom&&c.moved<4&&(Ke(),Ie=!1),c=null,W.classList.remove("cv-sk-panning","cv-sk-zooming")),u&&(u=!1,Ee()),w()};W.addEventListener("pointerup",zi),W.addEventListener("pointercancel",zi),W.addEventListener("pointerleave",()=>{h||(F.style.display="none")}),W.addEventListener("contextmenu",y=>y.preventDefault()),W.addEventListener("wheel",y=>{y.preventDefault();let[C,G]=_e(y);nt(C,G,Math.exp(-y.deltaY*(y.ctrlKey?.01:.0015)))},{passive:!1});let an=new ResizeObserver(()=>{tt.style.setProperty("--cv-sk-bar",U.offsetHeight+"px"),o&&!Ie&&Ke()});an.observe(W),an.observe(U);let Cn=y=>y.target.closest?.("input, textarea, select, [contenteditable]");function gi(y){if(Cn(y))return;y.stopPropagation();let C=y.metaKey||y.ctrlKey,G=y.key.toLowerCase();if(G===" "){d=!0,W.classList.add("cv-sk-pan"),y.preventDefault();return}if(C&&G==="z"){y.preventDefault(),y.shiftKey?le():H();return}if(C&&G==="y"){y.preventDefault(),le();return}if(C&&G==="s"){y.preventDefault(),o&&(o.dirty=!0,Xe(o));return}if(C)return;let he={r:()=>wn("red"),u:()=>wn("blue"),g:()=>wn("green"),k:()=>wn("black"),e:()=>S.erase.click(),b:()=>{s.erase=!1,Yn(!1)},l:()=>Yn(!s.select),1:()=>{s.size=0,on()},2:()=>{s.size=1,on()},3:()=>{s.size=2,on()},0:Ke,"=":()=>se(1.5),"+":()=>se(1.5),"-":()=>se(1/1.5),f:()=>S.fade.click(),"[":()=>Oe(-1),"]":()=>Oe(1),escape:()=>{Ce.hidden?!K.hidden||!Te.hidden?zn(K,S.send,!1):ee.poly||ee.lasso?Fe():Ai():bt(!1)}};he[G]&&(y.preventDefault(),he[G]())}let vi=y=>{!Cn(y)&&y.key===" "&&(d=!1,W.classList.remove("cv-sk-pan"))},Ki=y=>{o?.dirty&&y.preventDefault()};window.addEventListener("keydown",gi,!0),window.addEventListener("keyup",vi,!0),window.addEventListener("beforeunload",Ki);async function Ai(){if(!f){if(o?.dirty&&(Se("saving"),await Xe(o),o.dirty)){Se("not saved yet: the server did not answer. Done again closes anyway.",!0),o.dirty=!1;return}f=!0,an.disconnect(),window.removeEventListener("keydown",gi,!0),window.removeEventListener("keyup",vi,!0),window.removeEventListener("beforeunload",Ki),document.removeEventListener("fullscreenchange",st),tt.remove(),setTimeout(()=>m.forEach(y=>URL.revokeObjectURL(y)),1e3),e.onClose?.(r&&o?{set:r.set,view:r.view,n:o.n}:null)}}on(),Se("loading");async function A(){i=await Mf(e.api||""),i.kind==="server"&&$(i);let y=e.set,C=e.view;e.shot&&({set:y,view:C}=await i.importShot(e.shot.req,e.shot.blob)),await Nt(y,C,e.shot?.blob)}async function $(y){try{let C=await Jh().syncTo(y);C&&t(`${C} sketch${C>1?"es":""} kept in this browser went to the sketches folder`)}catch(C){console.warn("cadview sketch: browser sketches not moved yet",C)}}let re=A().catch(y=>{Se("could not open the picture: "+y.message,!0),t?.("Sketch: "+y.message),console.error(y)});return{close:Ai,ready:re,model:e.model,checkOnTop:fe,get state(){return{meta:r,n:o?.n,T:{...a},dirty:!!o?.dirty,strokes:o?.strokes.length??0,store:i?.kind}},toImg:(y,C)=>{let G=ye();return[(y-G.left-a.x)/a.s,(C-G.top-a.y)/a.s]},save:()=>o&&(o.dirty=!0,Xe(o))}}var N0=[["Front",[0,-1,0],[1,0,0],[0,0,1]],["Back",[0,1,0],[-1,0,0],[0,0,1]],["Right",[1,0,0],[0,1,0],[0,0,1]],["Left",[-1,0,0],[0,-1,0],[0,0,1]],["Top",[0,0,1],[1,0,0],[0,1,0]],["Bottom",[0,0,-1],[1,0,0],[0,-1,0]]],F0=64,O0=260;function Rf(n,e,{onHome:t}={}){let i=n.THREE,s=(M,O,D)=>{let N=document.createElement(M);return O&&(N.className=O),D&&(N.textContent=D),N},r=s("div","cv-cube"),o=s("div","cv-cube-stage"),a=[];r.setAttribute("role","group"),r.setAttribute("aria-label","View cube");for(let[M,O,D,N]of N0){let U=s("div","cv-cube-face");U.append(s("span","cv-cube-label",M));for(let E=0;E<3;E++)for(let _=0;_<3;_++){let F=[0,1,2].map(X=>O[X]+(_-1)*D[X]+(1-E)*N[X]),W=s("i","cv-cube-cell"+(_===1&&E===1?" mid":_!==1&&E!==1?" corner":" edge"));W.dataset.dir=F.join(","),W.dataset.tip=_===1&&E===1?`${M} view`:_!==1&&E!==1?"Look from this corner":"Look from between these two faces",U.append(W)}o.append(U),a.push({f:U,n:new i.Vector3(...O),u:new i.Vector3(...D),w:new i.Vector3(...N)})}let c=(M,O,D)=>{let N=s("button","cv-cube-btn "+M);return N.type="button",N.dataset.tip=O,N.setAttribute("aria-label",O.split(":")[0]),N.innerHTML=`<svg viewBox="0 0 16 16" aria-hidden="true">${D}</svg>`,N},h=c("home","Home: isometric, everything in view (Shift+7, F)",'<path d="M2.5 8 8 3l5.5 5M4.5 6.5V13h7V6.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>'),u=c("rl","Roll the view 90\xB0 to the left",'<path d="M12 5.5A5 5 0 1 0 13 10" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M12.6 2.2 12 5.6 8.7 5" fill="none" stroke="currentColor" stroke-width="1.5"/>'),d=c("rr","Roll the view 90\xB0 to the right",'<path d="M4 5.5A5 5 0 1 1 3 10" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M3.4 2.2 4 5.6 7.3 5" fill="none" stroke="currentColor" stroke-width="1.5"/>');r.append(o,h,u,d),e.append(r);let f=new i.Quaternion,m=new i.Vector3,l=M=>(m.copy(M).applyQuaternion(f),[m.x,-m.y,m.z]);function b(){f.copy(n.cam.q).invert();let M=F0/2;for(let{f:O,n:D,u:N,w:U}of a){let E=l(N),_=l(U).map(W=>-W),F=l(D);O.style.transform=`matrix3d(${E[0]},${E[1]},${E[2]},0,${_[0]},${_[1]},${_[2]},0,${F[0]},${F[1]},${F[2]},0,${F[0]*M},${F[1]*M},${F[2]*M},1)`,O.classList.toggle("back",F[2]<.02)}}let v=0;function p(M,O){let D=n.cam.q.clone(),N=n.cam.target.clone(),U=n.cam.dist;n.view(M);let E=n.cam.q.clone(),_=n.cam.target.clone(),F=n.cam.dist,W=performance.now(),X=++v;n.cam.q.copy(D),n.cam.target.copy(N),n.cam.dist=U,n.place(),function J(ne){if(X!==v)return;let j=Math.min(1,(ne-W)/O0),ue=j<.5?2*j*j:1-(-2*j+2)**2/2;n.cam.q.slerpQuaternions(D,E,ue),n.cam.target.lerpVectors(N,_,ue),n.cam.dist=U+(F-U)*ue,n.place(),j<1?requestAnimationFrame(J):O?.()}(W)}let S=null;r.addEventListener("pointerdown",M=>{M.target.closest(".cv-cube-btn")||(M.preventDefault(),M.stopPropagation(),r.setPointerCapture(M.pointerId),S={x:M.clientX,y:M.clientY,moved:0,cell:M.target.closest(".cv-cube-cell")})}),r.addEventListener("pointermove",M=>{if(!S)return;let O=M.clientX-S.x,D=M.clientY-S.y;S.x=M.clientX,S.y=M.clientY,S.moved+=Math.abs(O)+Math.abs(D),S.moved>3&&(v++,n.turn(-O*.012,-D*.012))});let I=()=>{S&&S.moved<=3&&S.cell&&p(S.cell.dataset.dir.split(",").map(Number)),S=null};return r.addEventListener("pointerup",I),r.addEventListener("pointercancel",()=>{S=null}),r.addEventListener("pointerover",M=>{let O=M.target.closest(".cv-cube-cell");if(r.querySelectorAll(".hot").forEach(D=>D.classList.remove("hot")),O)for(let D of r.querySelectorAll(`[data-dir="${O.dataset.dir}"]`))D.classList.add("hot")}),r.addEventListener("pointerleave",()=>r.querySelectorAll(".hot").forEach(M=>M.classList.remove("hot"))),h.onclick=()=>t?t():p([1,-1,1]),u.onclick=()=>{v++,n.roll(Math.PI/2)},d.onclick=()=>{v++,n.roll(-Math.PI/2)},n.on("frame",b),b(),{el:r,go:p,draw:b}}var to="cadview.views.",B0=/\b(cover|covers|shell|shells|skin|textile|fabric|sleeve|cloth|fairing|fairings)\b/i,If=n=>(n.p.g||"")+"/"+(n.label||n.p.n);function Pf(n){let e="",t=[],i=()=>{try{let u=JSON.parse(localStorage.getItem(to+e)||"[]");return Array.isArray(u)?u.filter(d=>d&&d.n&&d.s):[]}catch{return[]}},s=()=>{try{return localStorage.setItem(to+e,JSON.stringify(t)),!0}catch{return!1}};function r(){let u=n.getState(),d=b=>b.map(v=>If(n.items[v])),{hide:f,see:m,...l}=u;return{...l,hide:d(f),see:d(m)}}function o(u){let d=new Map(n.items.map(m=>[If(m),m.k])),f=m=>(m||[]).map(l=>d.get(l)).filter(l=>l!==void 0);n.setState({...u,x:u.x||0,s:u.s||null,hide:f(u.hide),see:f(u.see)})}function a(){let u=[],d=n.items.filter(l=>B0.test((l.p.g||"").replace(/[_/]/g," ")+" "+l.p.n.replace(/_/g," "))),f={x:0,s:null,see:[],hide:[],pose:n.getState().pose},m=(l,b)=>()=>{n.setState({...f,...l}),n.view("iso"),b?.()};return d.length&&d.length<n.items.length&&u.push({n:"Covers off",go:m({hide:d.map(l=>l.k)})}),u.push({n:"Cut in half",go:m({},()=>{n.section({axis:"y"}),n.view("iso")})}),n.items.length>1&&u.push({n:"Pulled apart",go:m({},()=>{n.setExplode(.6),n.fit()})}),u}function c(u,d=132,f=88){let m=n.getState(),l=n.beforeCut;try{return u(),h(d,f,!0)}finally{n.setState(m),n.beforeCut=l,n.renderNow()}}function h(u=132,d=88,f=!1){n.renderNow();let m=n.canvas,l=document.createElement("canvas");l.width=u*2,l.height=d*2;let b=l.getContext("2d");b.fillStyle=getComputedStyle(n.host).backgroundColor,b.fillRect(0,0,l.width,l.height);let[v,p,S,I]=[0,0,m.width,m.height];if(f){let O=document.createElement("canvas"),D=O.width=160,N=O.height=Math.max(1,Math.round(160*m.height/m.width)),U=O.getContext("2d",{willReadFrequently:!0});U.drawImage(m,0,0,D,N);let E=U.getImageData(0,0,D,N).data,_=D,F=N,W=-1,X=-1;for(let J=0;J<N;J++)for(let ne=0;ne<D;ne++){let j=4*(J*D+ne);Math.abs(E[j]-E[0])+Math.abs(E[j+1]-E[1])+Math.abs(E[j+2]-E[2])+Math.abs(E[j+3]-E[3])>24&&(_=Math.min(_,ne),W=Math.max(W,ne),F=Math.min(F,J),X=Math.max(X,J))}if(W>=_){let J=m.width/D;[v,p,S,I]=[(_-2)*J,(F-2)*J,(W-_+5)*J,(X-F+5)*J]}}let M=f?Math.min(l.width/S,l.height/I):Math.max(l.width/S,l.height/I);return b.imageSmoothingQuality="high",b.drawImage(m,v,p,S,I,(l.width-S*M)/2,(l.height-I*M)/2,S*M,I*M),l.toDataURL("image/jpeg",.8)}return{open(u,d){if(u!==e){try{let f=localStorage.getItem(to+d);f&&u!==d&&!localStorage.getItem(to+u)&&(localStorage.setItem(to+u,f),localStorage.removeItem(to+d))}catch{}e=u,t=i()}},get list(){return t},suggested:a,picture:c,apply:o,now:r,add(u){let d={n:u,s:r(),img:h(),at:Date.now()};return t.push(d),s()?d:(t.pop(),null)},nextName(){let u=t.length+1;for(;t.some(d=>d.n==="View "+u);)u++;return"View "+u},remove(u){let d=t.indexOf(u);return d<0?()=>{}:(t.splice(d,1),s(),()=>{t.splice(d,0,u),s()})}}}var Fs="cadview.notes.waiting",jh="cadview.notes.seen",z0="cadview.agent";var _r=(n,e)=>{try{return JSON.parse(localStorage.getItem(n))??e}catch{return e}},pl=(n,e)=>{try{return localStorage.setItem(n,JSON.stringify(e)),!0}catch{return!1}},Lf=(n,...e)=>n.append(...e.filter(t=>t||t===0));function kf({v:n,view:e,el:t,btn:i,api:s,say:r,model:o,what:a,now:c,apply:h,onChange:u}){let d=s.replace(/\/$/,""),f=n.THREE,m=t("div",{class:"cv-notes"}),l=t("div",{class:"cv-notecard",hidden:!0,role:"dialog","aria-label":"Note"});e.append(m,l);let b=[],v=[],p=!1,S=!1,I=null,M=null,O=!1,D=0,N=null,U=!1;async function E(z,me){let Le=await fetch(d+z,{cache:"no-store",targetAddressSpace:"loopback",signal:AbortSignal.timeout(me&&z.endsWith("/send")?4e4:6e3),...me?{method:"POST",body:JSON.stringify(me),headers:{"Content-Type":"application/json"}}:{}}),Me=await Le.json().catch(()=>({}));if(!Le.ok||Me.ok===!1)throw new Error(Me.error||`the sketches server answered ${Le.status}`);return Me}let _=()=>_r(Fs,[]).filter(z=>z.model===o().title),F=z=>(z.p.g||"")+"/"+(z.label||z.p.n),W=z=>n.items.find(me=>F(me)===(z.group||"")+"/"+z.part),X=z=>{let me=W(z);return me&&z.at?new f.Vector3(...z.at).applyMatrix4(me.holder.matrix):null},J=z=>_r(jh,{})[z.id]||0,ne=z=>(z.replies||[]).filter(me=>me.by!=="owner").length,j=z=>z.id&&ne(z)>J(z),ue=z=>z.status!=="done"||j(z),K=()=>b.filter(z=>O||ue(z)||z===I);async function Te(){let z=o().title,me=++D;if(z)try{let Le=_r(Fs,[]);if(Le.length){await E("/api/notes?model="+encodeURIComponent(z));for(let w of Le)await E("/api/notes",w),pl(Fs,_r(Fs,[]).filter(H=>H.key!==w.key))}let Me=await E("/api/notes?model="+encodeURIComponent(z));if(!Array.isArray(Me))throw new Error("an older sketches server");if(v.length||(v=await E("/api/agents").catch(()=>[])),me!==D)return;p=!0;let T=JSON.stringify(b);b=Me,I?.id&&(I=b.find(w=>w.id===I.id)||null),JSON.stringify(b)!==T&&(Ue(),I&&!l.contains(document.activeElement)?_e():!I&&!M&&(l.hidden=!0))}catch{if(me!==D)return;p=!1,b=_(),Ue()}}setInterval(()=>{!document.hidden&&!U&&n.model&&Te()},15e3);let Ce=0;function Ue(){m.textContent="";for(let z of K())z._pin=t("button",{type:"button",class:"cv-notepin"+(z.status==="done"&&!j(z)?" done":"")+(j(z)?" fresh":"")+(z===I?" on":""),"aria-label":`Note ${z.k??""}: ${z.text.slice(0,60)}`,text:z.k??"\u2022",onclick:()=>se(z)}),m.append(z._pin);M&&(M._pin=t("i",{class:"cv-notepin on",text:"+"}),m.append(M._pin)),tt(),N&&kt(),u?.()}function tt(){for(let z of[...K(),...M?[M]:[]]){let me=z._pin&&X(z);if(!z._pin||(z._pin.hidden=!me||!n.shown(W(z)),z._pin.hidden))continue;let[Le,Me]=n.toScreen(me);z._pin.style.transform=`translate(${Le}px, ${Me}px) translate(-50%, -50%)`}fe(),clearTimeout(Ce),Ce=setTimeout(st,180)}function st(){let z=n.canvas.getBoundingClientRect(),me=n.camera.position;for(let Le of K()){let Me=Le._pin&&!Le._pin.hidden&&X(Le);if(!Me)continue;let[T,w]=n.toScreen(Me),H=n.hitAt(T+z.left,w+z.top);Le._pin.classList.toggle("back",!!H&&H.h.point.distanceTo(me)<Me.distanceTo(me)-.02*n.cam.R)}}function fe(){let z=M||I;if(l.hidden||!z)return;let me=e.clientWidth,Le=e.clientHeight,Me=l.offsetWidth,T=l.offsetHeight,w=X(z),[H,le]=w?n.toScreen(w):[me-Me-40,140],ee=H+22+Me<me-8?H+22:H-22-Me;l.style.left=Math.max(8,Math.min(me-Me-8,ee))+"px",l.style.top=Math.max(8,Math.min(Le-T-8,le-24))+"px"}function ye(z=!0){S=z,e.classList.toggle("cv-noting",z),z&&r("Click the spot the note is about (Esc to stop)")}function Ie(z,me){let Le=n.pointAt(z,me,!0),Me=n.hitAt(z,me);if(!Le||!Me)return r("Click on a part: a note needs a spot (Esc to stop)");ye(!1);let T=Me.it,w=T.holder.matrix.clone().invert(),H=Le.onCut?null:Me.h.face.normal.clone().transformDirection(T.mesh.matrixWorld).transformDirection(w),le=o(),ee=oe=>oe.toArray().map($e=>+$e.toFixed(4));I=null,M={part:T.label||T.p.n,group:T.p.g||"",at:ee(Le.p.clone().applyMatrix4(w)),normal:H&&ee(H),face:Le.onCut?"on the cut face":a(z,me),units:n.model.units,model:le.title,version:le.version,version_name:le.name,result:n.model.results?.[n.state.result]?.n,view:c()},Ue(),_e(),l.querySelector("textarea").focus()}function De(z){n.renderNow();let me=n.canvas,Le=Math.min(1,1400/me.width),Me=document.createElement("canvas");Me.width=me.width*Le,Me.height=me.height*Le;let T=Me.getContext("2d");T.fillStyle=getComputedStyle(e).backgroundColor,T.fillRect(0,0,Me.width,Me.height),T.drawImage(me,0,0,Me.width,Me.height);let w=X(z),H=w&&n.toScreen(w),le=Me.width/me.clientWidth;if(H)for(let[ee,oe]of[["#ffffff",7],["#e5484d",3.5]])T.strokeStyle=ee,T.lineWidth=oe*le,T.beginPath(),T.arc(H[0]*le,H[1]*le,15*le,0,7),T.stroke();return Me.toDataURL("image/jpeg",.85).split(",")[1]}let ot=()=>{let z=localStorage.getItem(z0);return v.find(me=>me.id===z)||v[0]};async function Ke(z,me){let{_pin:Le,...Me}=M,T={...Me,text:z,key:Date.now().toString(36)+Math.random().toString(36).slice(2,6),picture:De(M)};try{if(!p)throw new Error("offline");let w=await E("/api/notes",T);M=null,l.hidden=!0,await Te(),me?await nt([w.id]):r(`Note ${w.k} kept. Send it from the Notes menu`)}catch(w){if(p&&w.message!=="offline"&&!/fetch|timed? ?out|abort/i.test(w.message))return r("Not kept: "+w.message);let H={...T,time:new Date().toLocaleString()};if(!pl(Fs,[..._r(Fs,[]),H])&&(delete H.picture,!pl(Fs,[..._r(Fs,[]),H])))return r("Not kept: this browser has no room");M=null,l.hidden=!0,p=!1,b=_(),Ue(),r("The sketches server on your Mac cannot be reached. The note waits in this browser; send it once the server is back")}}async function nt(z){let me=ot();if(!me)return r("Kept, not sent: no agent takes notes yet");U=!0,r(`Sending to ${me.name}\u2026`);try{let Le=await E("/api/notes/send",{ids:z,agent:me.id});r(Le.told===!1?`In ${me.name}'s mailbox, but its chat could not be told: ${Le.why||"no reason given"}`:`Sent to ${Le.to}`)}catch(Le){r("Kept, not sent: "+Le.message)}U=!1,await Te()}function se(z,me){if(M=null,I===z&&!me)return I=null,l.hidden=!0,Ue();I=z,me&&z.view&&h(z.view),z.id&&pl(jh,{..._r(jh,{}),[z.id]:ne(z)}),Ue(),_e()}function _e(){let z=M||I;if(l.hidden=!z,!z)return;l.textContent="";let me=i("\u2715","Close",{label:"Close",class:"cv-x",onclick:V}),Le=ot(),Me=`${z.part}${z.face?", "+z.face:""}`;if(M){let T=t("textarea",{rows:"3","aria-label":"Note",placeholder:"What should change here?"}),w=H=>{let le=T.value.trim();if(!le)return T.focus();for(let ee of l.querySelectorAll("button"))ee.disabled=!0;Ke(le,H).finally(()=>{for(let ee of l.querySelectorAll("button"))ee.disabled=!1})};T.onkeydown=H=>{H.stopPropagation(),H.key==="Escape"?V():H.key==="Enter"&&(H.metaKey||H.ctrlKey)&&w(!0)},Lf(l,t("div",{class:"cv-khead"},t("b",{text:"New note"}),me),t("small",{text:Me}),T,t("div",{class:"cv-row"},i(p&&Le?`Send to ${Le.name}`:"Keep",p&&Le?"Keep it and send it now":"Keep it in this browser until the sketches server can be reached",{class:"cv-primary","data-key":"Ctrl+Enter",onclick:()=>w(!0)}),p&&Le&&i("Send later","Keep it; the Notes menu sends several together",{onclick:()=>w(!1)})))}else{let T=(H,le)=>E("/api/notes/change",{id:z.id,do:H,text:le}).then(Te).then(()=>{_e()}).catch(ee=>r("Not changed: "+ee.message)),w=t("input",{type:"text",class:"cv-find","aria-label":"Answer",placeholder:"Answer\u2026"});w.onkeydown=H=>{if(H.stopPropagation(),H.key==="Escape")V();else if(H.key==="Enter"&&w.value.trim()){let le=w.value;w.value="",T("reply",le).then(()=>nt([z.id]))}},Lf(l,t("div",{class:"cv-khead"},t("b",{text:z.k?`Note ${z.k}`:"Note, waiting in this browser"}),me),t("small",{text:`${Me} \xB7 ${z.version!=null?"v"+z.version+" \xB7 ":""}${z.time||""}`}),t("p",{text:z.text}),...(z.replies||[]).map(H=>t("div",{class:"cv-reply"+(H.by==="owner"?" mine":"")},t("small",{text:`${H.by==="owner"?"You":H.by} \xB7 ${H.time}`}),t("p",{text:H.text}))),!W(z)&&t("small",{text:"This version has no such part."}),z.id&&t("small",{class:"cv-sent",text:mt(z)}),z.id&&z.sent&&z.status!=="done"&&w,z.id&&t("div",{class:"cv-row"},!z.sent&&Le&&i(`Send to ${Le.name}`,"Send it now",{class:"cv-primary",onclick:()=>nt([z.id]).then(_e)}),z.view&&i("Go to view","The view it was written in",{onclick:()=>{h(z.view),_e()}}),i(z.status==="done"?"Reopen":"Done",z.status==="done"?"Open it again":"Dealt with: the pin goes away",{onclick:()=>T(z.status==="done"?"reopen":"done").then(()=>{I?.status==="done"&&(I=null,l.hidden=!0,Ue())})}),i("Delete","Take it off the model",{onclick:()=>{let H=z.id;I=null,l.hidden=!0,T("delete").then(()=>r("Note deleted",["Undo",()=>E("/api/notes/change",{id:H,do:"restore"}).then(Te)]))}})))}fe()}let mt=z=>z.status==="done"?j(z)?"Done, with an answer":"Done":z.id?ne(z)?`${ne(z)} answer${ne(z)>1?"s":""}`:z.sent?z.sent.told===!1?`In ${z.sent.to}'s mailbox`:`Sent to ${z.sent.to}, ${z.sent.time.slice(5)}`:"Not sent":"Waits in this browser";function V(){let z=S||M||I;return S&&ye(!1),M=I=null,l.hidden=!0,Ue(),!!z}function kt(){N.textContent="";let z=b.filter(ue),me=O?b:z,Le=z.filter(T=>T.id&&!T.sent),Me=ot();N.append(i("+ Write a note","Then click the spot it is about. Or right-click a part",{class:"cv-primary cv-noteadd",onclick:()=>{je?.(),ye(!0)}})),me.length||N.append(t("p",{class:"cv-none1",text:"No notes on this model yet. Click a spot, say what should change, and the agent gets it with a picture."})),N.append(t("div",{class:"cv-noterows"},...[...me].reverse().map(T=>t("button",{type:"button",class:"cv-noterow"+(j(T)?" fresh":""),onclick:()=>{je?.(),se(T,!0)}},t("i",{text:T.k??"\u2022",class:T.status==="done"?"done":""}),t("span",{},t("b",{text:T.text}),t("small",{text:`${T.part}${T.version!=null?" \xB7 v"+T.version:""} \xB7 ${mt(T)}${W(T)?"":" \xB7 not in this version"}`})))))),Le.length&&Me&&N.append(i(`Send ${Le.length} to ${Me.name}`,"Every note not sent yet, together",{onclick:()=>nt(Le.map(T=>T.id))})),b.some(T=>T.status==="done")&&N.append(t("label",{class:"cv-bend"},t("input",{type:"checkbox",checked:O,onchange:T=>{O=T.target.checked,Ue()}}),"Show the ones that are done")),p||N.append(t("small",{class:"cv-off",text:"The sketches server on your Mac cannot be reached from here: new notes wait in this browser."}))}let je=null;return{arm:ye,at:Ie,load:Te,cancel:V,place:tt,get arming(){return S},get busy(){return!!(M||I||S)},get list(){return b},get online(){return p},get count(){return b.filter(ue).length},get fresh(){return b.some(j)},menu(z,me){N=z,je=me,kt()},forget(){D++,b=[],I=M=null,S=!1,l.hidden=!0,Ue(),Te()}}}var V0=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Q=(n,e={},...t)=>{let i=document.createElement(n);for(let[s,r]of Object.entries(e))r!=null&&r!==!1&&(s==="text"?i.textContent=r:s.startsWith("on")?i[s]=r:i.setAttribute(s,r===!0?"":r));return i.append(...t.filter(s=>s!=null&&s!==!1)),i},Ut=(n,e,t={})=>Q("button",{type:"button","data-tip":e||null,"aria-label":t.label||(n&&n.trim()?null:e?e.split(":")[0]:null),text:n,...t}),bn=(n,e)=>n&&n.setAttribute("aria-pressed",e?"true":"false"),Bn={eye:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 8s2.6-4.5 7-4.5S15 8 15 8s-2.6 4.5-7 4.5S1 8 1 8z" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="8" cy="8" r="2" fill="currentColor"/></svg>',shut:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 8s2.6-4.5 7-4.5S15 8 15 8s-2.6 4.5-7 4.5S1 8 1 8z" fill="none" stroke="currentColor" stroke-width="1.4" opacity=".45"/><path d="M2.5 13.5l11-11" stroke="currentColor" stroke-width="1.4"/></svg>',full:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M9.5 2H14v4.5M14 2L9.5 6.5M6.5 14H2V9.5M2 14l4.5-4.5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',fit:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',cut:'<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2.5" y="2.5" width="11" height="11" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M2.5 13.5L13.5 2.5V13.5Z" fill="currentColor" opacity=".55"/></svg>',shot:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 5h3l1.2-2h3.6L11 5h3v8H2z" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="8" cy="9" r="2.3" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',help:'<svg viewBox="0 0 16 16" aria-hidden="true"><text x="8" y="12.2" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor" font-family="system-ui">?</text></svg>',tip:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 3h12v7H7l-3 3v-3H2z" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>'};Bn.sun='<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="3" fill="currentColor"/><path d="M8 1v2M8 13v2M1 8h2M13 8h2M3 3l1.4 1.4M11.6 11.6L13 13M3 13l1.4-1.4M11.6 4.4L13 3" stroke="currentColor" stroke-width="1.4"/></svg>';Bn.flip='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2.5v11M5 5.5 8 2.5l3 3M5 10.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';Bn.undo='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 4 2.5 7.5 6 11M2.5 7.5h7a4 4 0 0 1 0 8H8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';Bn.redo='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 4l3.5 3.5L10 11M13.5 7.5h-7a4 4 0 0 0 0 8H8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';Bn.moon='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13.5 10.2A6 6 0 0 1 5.8 2.5a6 6 0 1 0 7.7 7.7z" fill="currentColor"/></svg>';Bn.cube='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.8 13.5 5v6L8 14.2 2.5 11V5zM2.5 5 8 8.1 13.5 5M8 8.1v6.1" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>';Bn.look='<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="5.6" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M8 2.4a5.6 5.6 0 0 1 0 11.2z" fill="currentColor" opacity=".55"/></svg>';Bn.joint='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12.5 7 6.2M8.8 5.6l4 3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="7.6" cy="4.4" r="1.9" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="13" cy="9.4" r="1.2" fill="currentColor"/><path d="M1.8 13.6h5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';Bn.rule='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1.8 11 11 1.8 14.2 5 5 14.2zM4.4 8.4l1.5 1.5M6.6 6.2l2 2M8.8 4l1.5 1.5" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>';Bn.pen='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 13.5l.8-3.2L11 2.6l2.4 2.4-7.7 7.7zM9.5 4.1l2.4 2.4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>';Bn.more='<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="3.2" cy="8" r="1.4" fill="currentColor"/><circle cx="8" cy="8" r="1.4" fill="currentColor"/><circle cx="12.8" cy="8" r="1.4" fill="currentColor"/></svg>';Bn.list='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 3.5h2M6 3.5h8M4 8h2M8 8h6M4 12.5h2M8 12.5h6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';Bn.note='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 14.4S3.2 9.9 3.2 6.3a4.8 4.8 0 0 1 9.6 0C12.8 9.9 8 14.4 8 14.4z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M6 5.3h4M6 7.4h2.6" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>';var ii=(n,e,t={})=>{let i=Ut("",e,{class:"cv-ib",...t});return i.innerHTML=Bn[n],i},H0=[["View",[["Shift+1 \u2026 6","front, back, left, right, top, bottom",1],["Shift+7","isometric",1],["F","zoom to fit",1],["N","normal to the selected face; again to look from the other side",1],["Shift+Z / Z","zoom in / out",1],["W","zoom to a box you drag",1],["\u2190 \u2192 \u2191 \u2193","turn 15\xB0",1],["Shift + arrows","turn 90\xB0",1],["Ctrl + arrows","turn 5\xB0",1],["Ctrl+Shift + arrows","pan",1],["Shift+V","views menu",1],["Shift+N","square up to the nearest straight-on view"],["O","parallel / perspective"],[", .","spin about the page axis"],["+ \u2212","zoom in / out"],["view cube","click a face, edge or corner to look from it; drag it to turn; the house goes home"],["double middle-click","zoom to fit"]]],["Select and measure",[["click","select a face, edge or corner; click again to take it out",1],["Space","deselect everything",1],["[","measure (point to point, snapped to corners and the section outline)",1],["S","the menu at the pointer (Onshape: shortcut toolbar)",1],["right-click","hide, isolate, section here, look at",1],["Esc","leave what you are doing",1]]],["Parts",[["Y","hide the selected parts; upside down, show them again",1],["\u21C5 (bottom right)","upside down: see the hidden parts instead"],["Alt + wheel up","ghost the part under the pointer, then the one behind it; wheel down brings them back; let go of Alt or point at empty space to end"],["Alt+G","one ghosting step"],["Shift+Y","show hidden parts",1],["Ctrl+Z / Ctrl+Y","undo / redo showing, hiding and see-through",1],["Shift+I","isolate: the rest goes see-through; again or Esc to leave",1],["Shift+T","see-through on / off for the selected parts",1]]],["Section",[["Shift+X","section menu",1],["Alt+X Y Z","section across X, Y or Z; again flips it"],["Alt+0","no section"],["1 \u2026 9","the file's section presets"]]],["Display",[["E","edges"],["G","photo rendering"],["C","colour what changed since the version before"],["PageUp / PageDown","older / newer version"]]],["Other",[["Shift+S","sketch over this view (the sketchpad, kept with the model)",1],["R","snapshot to download or copy"],["Enter","sketch on the snapshot (Onshape: commit)",1],["?","this list",1]]]],G0=[["right-drag","turn",1],["middle-drag","pan",1],["wheel","zoom",1],["Shift+1 \u2026 7","front \u2026 bottom, isometric",1],["F","zoom to fit (or double middle-click)",1],["Alt + wheel","ghost what is under the pointer"],["N","normal to the selected face",1],["click / Space","select / deselect",1],["[","measure",1],["Y / Shift+Y","hide / show hidden",1],["Ctrl+Z","bring back what you hid",1],["Shift+I","isolate",1],["Shift+X","section",1],["Shift+S","sketch over the view",1],["?","this list",1]],W0="As in Onshape: right-drag turns about the point under the pointer, middle-drag or Ctrl + right-drag pans, the wheel zooms toward the point under the pointer, and a double middle-click zooms to fit. Left-drag also turns (trackpads, touch) and Shift-drag pans. Drag in the band at the edge of the view, or Alt-drag, to spin about the page axis. Two fingers pinch, pan and twist. Drop a .cvz or .stl file on the view to open it.",X0=[["Isometric","iso","Shift+7"],["Front","front","Shift+1"],["Back","back","Shift+2"],["Left","left","Shift+3"],["Right","right","Shift+4"],["Top","top","Shift+5"],["Bottom","bottom","Shift+6"]],Df={Digit1:"front",Digit2:"back",Digit3:"left",Digit4:"right",Digit5:"top",Digit6:"bottom",Digit7:"iso"},q0=15e5;function Qh(n,e={}){let t=e.ui||"full",i=t!=="none";n.classList.add("cv","cv-"+t,"cv-"+(e.mode==="internal"?"internal":"public"));let s=Q("div",{class:"cv-view"}),r=Q("div",{class:"cv-msg hb-loading",role:"status"},Q("span",{class:"cv-spin","aria-hidden":"true"}),Q("span",{text:"Loading\u2026"})),o=Q("div",{class:"cv-rimband","aria-hidden":"true"}),a=g=>{let R=document.createElementNS("http://www.w3.org/2000/svg","svg");return R.setAttribute("class",g),R.setAttribute("aria-hidden","true"),R},c=a("cv-triad");c.setAttribute("viewBox","-42 -42 84 84");let h=a("cv-mline"),u=Q("div",{class:"cv-mlabel",hidden:!0}),d=Q("div",{class:"cv-measure",hidden:!0,"aria-live":"polite"}),f=Q("pre",{class:"cv-err",hidden:!0,"data-tip":"Click to close",onclick:()=>{f.hidden=!0}}),m=Q("div",{class:"cv-banner",hidden:!0,role:"status"});s.append(r,o,c,h,u,d,m,f);let l=qh(s,{wheel:e.wheel,edges:e.edges,tangent:e.tangent,rim:t==="full",hover:i&&e.hover!==!1}),b=null,v="",p=null,S=null,I=null,M=!1,O=!1,D=0,N=e.title||"",U=[],E=new Map,_={},F,W,X,J,ne,j,ue,K,Te,Ce,Ue,tt,st=null,fe=null,ye=null,Ie=Q("div",{class:"cv-tools",role:"toolbar","aria-label":"View tools"}),De=Q("div",{class:"cv-corner"});if(t==="full"){F=Q("h1",{text:N||" "}),W=Q("div",{class:"cv-tabs",role:"group","aria-label":"Model",hidden:!0}),J=Ut("v1 \u25BE","Versions: pick one to load it; the view, the section and the hidden parts stay",{class:"cv-verbtn","data-key":"PageUp / PageDown","aria-expanded":"false",onclick:()=>dn()}),X=Q("div",{class:"cv-ver",role:"group","aria-label":"Versions",hidden:!0},J),ue=Ut("Changes","Colour what changed since the version before: new or altered parts green, what they replaced red",{"data-key":"C","aria-pressed":"false",hidden:!0}),_.parts=ii("list","Parts: show, hide and find them",{class:"cv-ib cv-partsbtn",label:"Parts","aria-pressed":"false","aria-expanded":"false"}),_.parts.append(Q("span",{text:"Parts"})),K=Q("div",{class:"cv-stamp",role:"status",hidden:!0}),st=Q("div",{class:"cv-res",hidden:!0});let g=Q("div",{class:"cv-head",role:"banner"},ye=Q("div",{class:"cv-chip"},_.parts,F,W,X,ue),K,st);s.append(g),fe=g,Ce=Q("div",{class:"cv-tree",role:"tree","aria-label":"Parts"}),Ue=Q("input",{type:"search",placeholder:"Find a part","aria-label":"Find a part",class:"cv-find",hidden:!0}),tt=Q("div",{class:"cv-nohit",hidden:!0,role:"status"}),_.showAll=Ut("Show all","Show every part",{"data-key":"Shift+Y"}),_.expand=Ut("Expand","Open every level of the tree (click again to close them)"),_.treeType=Ut("Type","Group the parts by type: actuators, tubes, structure, fasteners",{"aria-pressed":"true",onclick:()=>ps("type")}),_.treeKin=Ut("Kinematics","Group the parts by the rigid body they move with: base, upper shoulder, lower shoulder\u2026, one group each",{"aria-pressed":"false",onclick:()=>ps("kin")});let R=Q("div",{class:"cv-seg cv-treemode",role:"group","aria-label":"Group parts by",hidden:!0},_.treeType,_.treeKin);_.treeTitle=Q("b",{text:"Parts"}),_.undoVis=ii("undo","Undo the last show, hide or see-through",{"data-key":"Ctrl+Z",onclick:()=>xi(!1)}),_.redoVis=ii("redo","Redo it",{"data-key":"Ctrl+Y",onclick:()=>xi(!0)}),Te=Q("aside",{class:"cv-side","aria-label":"Parts"},Q("div",{class:"cv-sidehead"},_.treeTitle,R,_.undoVis,_.redoVis,_.expand,_.showAll),Ue,tt,Ce),_.modeBox=R,n.append(Q("main",{class:"cv-main"},Te,s))}else n.append(s);if(i){s.append(Ie,De);let g=()=>{if(s.classList.toggle("cv-tight",s.clientWidth<860),s.style.setProperty("--cv-corner",De.offsetWidth+"px"),t==="full"){if(s.classList.toggle("cv-stack",s.clientWidth<Ie.offsetWidth+380),s.style.setProperty("--cv-strip",Ie.offsetWidth+"px"),ye){ye.classList.remove("cv-rows"),ye.classList.add("cv-natural");let k=te=>te?.offsetWidth?te.offsetWidth+6:0,q=b?6+k(_.parts)+k(F)+k(W)+(b.models.some(te=>te.versions?.length>1)?370:0):0;ye.classList.remove("cv-natural"),ye.classList.toggle("cv-rows",!W.hidden&&q>s.clientWidth-(s.classList.contains("cv-stack")?20:Ie.offsetWidth+32)),n.style.setProperty("--cv-under",ye.offsetHeight+18+"px")}n.style.setProperty("--cv-top",Ie.offsetTop+Ie.offsetHeight+8+"px"),fe&&n.style.setProperty("--cv-head",fe.offsetTop+fe.offsetHeight+8+"px")}w()},R=new ResizeObserver(g);R.observe(s),R.observe(De),R.observe(Ie),ye&&R.observe(ye),fe&&R.observe(fe)}let ot=null;t==="full"&&(ot=Rf(l,s),_.flip=ii("flip","Upside down: see the hidden parts instead. Select one and press Y to show it again.",{class:"cv-ib cv-flip","aria-pressed":"false",onclick:()=>br()}),_.under=Q("div",{class:"cv-underbar",role:"status",hidden:!0}),s.append(_.flip,_.under));let Ke=(()=>{try{return localStorage.getItem("cadview.tips")!=="0"}catch{return!0}})(),nt=0,se=null,_e=null;function mt(g,R,k,q,te=n){if(!g)return;_e=te._tip,_e.textContent="",_e.append(Q("span",{text:g})),R&&_e.append(Q("kbd",{text:R})),_e.hidden=!1;let ae=te.getBoundingClientRect(),Ae=_e.offsetWidth,we=_e.offsetHeight;_e.style.left=Math.max(4,Math.min(k-ae.left+12,ae.width-Ae-4))+"px",_e.style.top=(q-ae.top+20+we>ae.height?q-ae.top-we-10:q-ae.top+20)+"px"}let V=()=>{clearTimeout(nt),_e&&(_e.hidden=!0),se=null};function kt(g){g._tip=Q("div",{class:"cv-tip",role:"tooltip",hidden:!0}),g.append(g._tip),g.addEventListener("pointerover",R=>{let k=R.target.closest?.("[data-tip]");!k||k===se||!g.contains(k)||(V(),Ke&&(se=k,nt=setTimeout(()=>{se===k&&mt(k.dataset.tip,k.dataset.key,R.clientX,R.clientY,g)},450)))}),g.addEventListener("pointerout",R=>{se&&!se.contains(R.relatedTarget)&&V()}),g.addEventListener("pointerdown",V,!0)}kt(n),_e=n._tip;let je=null;l.canvas.addEventListener("pointermove",g=>{g.buttons||!Ke||!i||g.pointerType!=="mouse"||(je=[g.clientX,g.clientY],clearTimeout(nt),se||(_e.hidden=!0),nt=setTimeout(()=>{let R=l.pickAt(...je);R&&!se&&mt(z(R),"",...je)},650))}),l.canvas.addEventListener("pointerleave",()=>{se||V()});function z(g){let R=l.entity(g);if(!R)return"";let k=l.items[g.k],te=R.kind==="face"&&(R.type==="c"||R.type==="s")||R.kind==="edge"&&R.type==="c"?` \u2300${Kt(2*R.r)}`:R.kind==="edge"?` ${Kt(R.length)} ${zt()}`:"",ae=l.selection.some(ze=>ze.k===g.k&&ze.kind===g.kind&&ze.i===g.i),Ae=je&&l.valueAt(...je),we=l.model.results?.[l.state.result];return Ae!=null&&we?`${on(Ae)} ${we.u} ${we.q}${we.limit!==void 0?`, ${Math.round(100*Ae/l.limitOf(k))} % of ${we.limits?"its limit":we.limitName||"the limit"}`:""} \xB7 ${k.label||k.p.n}`:`${k.label||k.p.n} \xB7 ${g.cut?"cut face":Yo(R)}${te} \xB7 ${ae?"click to deselect":"click to select"}`}let me=null,Le=null,Me=!1,T=()=>{me&&(me.pop.hidden=!0,bn(me.b,!1),me=null,Ie.classList.remove("cv-open")),Me=!1};function w(){if(!me)return;let{pop:g,b:R}=me,k=g.style,q=8;Ie.classList.add("cv-open"),k.left=k.top=k.maxHeight="",k.maxWidth=s.clientWidth-2*q+"px";let te=s.getBoundingClientRect(),ae=g.parentNode.getBoundingClientRect(),Ae=g.offsetHeight,we=te.bottom-q-(R.getBoundingClientRect().bottom+5),ze=Math.min(Ae,Math.max(we,Math.min(220,te.height-2*q)));k.maxHeight=ze+"px",k.left=Math.max(te.left+q,Math.min(ae.left,te.right-q-g.offsetWidth))-ae.left+"px",k.top=Math.min(R.getBoundingClientRect().bottom+5,te.bottom-q-ze)-ae.top+"px",H(g)}let H=g=>g.classList.toggle("cv-below",g.scrollHeight-g.clientHeight-g.scrollTop>6),le=()=>{Le?.remove(),Le=null};function ee(g,R,k,q,te="",ae=null){let Ae=ii(R,null,{class:"cv-ib cv-mb",label:g,"aria-haspopup":"true","aria-pressed":"false"}),we=Q("div",{class:"cv-pop "+te,hidden:!0,role:te?"dialog":"menu","aria-label":g}),ze=Q("div",{class:"cv-menu"},Ae,we),Ft=()=>Q("div",{class:"cv-poph"},Q("b",{text:g}),k?Q("kbd",{text:k}):null);we.append(Ft()),q(we,Ft),we.append(Q("div",{class:"cv-foot","aria-hidden":"true",text:"Scroll for more \u2193"})),we.addEventListener("scroll",()=>H(we));let Vt=0,vs=ts=>{me?.pop!==we&&(T(),V(),ae?.(),we.hidden=!1,bn(Ae,!0),me={pop:we,b:Ae},Qn(),w()),Me=Me||ts};return Ae.onclick=()=>{clearTimeout(Vt),me?.pop===we&&Me?T():vs(!0)},we.addEventListener("pointerdown",()=>{me?.pop===we&&(Me=!0)}),ze.addEventListener("pointerenter",ts=>{clearTimeout(Vt),ts.pointerType==="mouse"&&!ts.buttons&&!Me&&(Vt=setTimeout(()=>{Me||vs(!1)},me?60:140))}),ze.addEventListener("pointerleave",()=>{clearTimeout(Vt),Vt=setTimeout(()=>{me?.pop===we&&!Me&&T()},280)}),ze}let oe=(g,R,k,q={})=>Q("button",{type:"button",role:"menuitem",class:"cv-mi",onclick:k,...q},Q("span",{text:g}),R?Q("kbd",{text:R}):null),$e=(g,R,k)=>{let q=oe(g,R,k,{role:"menuitemcheckbox","aria-checked":"false"});return q.prepend(Q("i",{class:"ck","aria-hidden":"true"})),q},Ne=null,Fe="type",gt,Re,Ye,ce,Ee,de,Xe,Se,at,B,be,ie,ve,Oe,Ve,ft,Nt,Xt,bt,qt=Pf(l),hn=null,$n=null,tn=t==="full"&&e.sketchpad?kf({v:l,view:s,el:Q,btn:Ut,api:e.sketchpad===!0?"":e.sketchpad,say:(...g)=>cn(...g),now:()=>qt.now(),apply:g=>{l.under&&l.setUnder(!1),qt.apply(g),In(),wn()},model:()=>({title:A(),version:S?.v??null,name:(p?.versions||[]).find(g=>g.v===S?.v)?.name||""}),what:(g,R)=>{let k=l.pickAt(g,R),q=k&&l.entity(k);return q?Yo(q).toLowerCase()+(q.kind==="face"&&(q.type==="c"||q.type==="s")||q.kind==="edge"&&q.type==="c"?` \u2300${Kt(2*q.r)}`:""):""},onChange:()=>{if(!hn)return;let g=hn.firstChild,R=g.querySelector("sup");R||g.append(R=Q("sup")),R.textContent=tn.count||"",R.hidden=!tn.count,R.classList.toggle("fresh",tn.fresh)}}):null;t==="full"?(Ie.append(Ve=ee("View","cube","Shift+V",g=>{bt=Q("div",{class:"cv-saved"}),g.append(bt,Q("i",{text:"Look from"}),Q("div",{class:"cv-from"},...X0.map(([R,k,q])=>Ut(R,null,{"data-tip":R+" view","data-key":q,onclick:()=>{T(),l.section(null),l.view(k)}})))),g.append(Q("hr"),oe("Fit everything","F",()=>{T(),l.fit()}),oe("Look at the selected face","N",()=>{T(),ea()}),oe("Zoom to a box","W",()=>{T(),l.zoomBox(!0)}),oe("Square up","Shift+N",()=>{T(),l.snap()}),Q("hr"),B=$e("Parallel projection","O",()=>l.setOrtho(!l.state.ortho)))},"",()=>re())),Ie.append(ve=ee("Section","cut","Shift+X",g=>{gt=Q("div",{class:"cv-seg",role:"group","aria-label":"Section plane"});for(let R of["off","x","y","z"])gt.append(Ut(R==="off"?"Off":R.toUpperCase(),R==="off"?"No section":`Section across ${R.toUpperCase()}; press again to flip which side stays`,{"data-key":R==="off"?"Alt+0":"Alt+"+R.toUpperCase(),"data-ax":R,"aria-pressed":"false",onclick:()=>Zt(R)}));Re=Q("input",{type:"range",min:0,max:1,step:.001,value:.5,"aria-label":"Section position","data-tip":"Move the plane. Double-click: back to 0",oninput:()=>{let[R,k]=l.cutRange;l.setCut(R+(k-R)*+Re.value)},ondblclick:()=>l.setCut(0)}),Ye=Q("input",{type:"number",step:"any",class:"cv-num","aria-label":"Section position","data-tip":"Where the plane is along its normal, in the model's units",onchange:()=>l.setCut(+Ye.value||0)}),ie=oe("Through the selected face","",()=>{T(),ta()}),ce=Q("div",{class:"cv-presets"}),g.append(gt,Q("label",{class:"cv-sl"},Re,Ye),Q("div",{class:"cv-row"},Ut("Flip","Keep the other side",{onclick:()=>{l.flipCut(),l.faceCut()}}),Ut("Look at the cut","Square on to the cut face, in parallel projection",{onclick:()=>l.faceCut()})),ie,ce)})),Ie.append(Oe=ee("Display","look","",g=>{Xe=$e("Edges","E",()=>l.setEdges(!l.state.edges)),Se=$e("Tangent edges","",()=>l.setTangent(!l.state.tangent)),Se.dataset.tip="Where faces meet smoothly, such as the ends of a fillet. Off by default, as in Onshape",at=$e("Photo rendering","G",()=>l.setPhoto(!l.state.photo)),Ee=Q("input",{type:"range",min:0,max:1,step:.01,value:0,"aria-label":"Explode",oninput:()=>l.setExplode(+Ee.value)}),de=Q("output",{text:"0%"}),be=$e("Show changes","C",()=>ai()),be.hidden=!0,g.append(Xe,Se,at,be,Q("label",{class:"cv-sl","data-tip":"Move the parts apart"},"Explode ",Ee,de))})),_.measure=ii("rule","Measure between two points, snapped to corners and to the section outline. Selecting faces and edges measures them too.",{label:"Measure","data-key":"[","aria-pressed":"false",onclick:()=>Bs()}),_.shot=ii("shot","Snapshot: a picture of this view to download or copy, light shading, inked outlines, to scale in parallel views",{label:"Snapshot","data-key":"R","aria-pressed":"false",onclick:()=>Zn()}),_.pose=ee("Pose","joint","",g=>{Ne=g},"cv-posepop",()=>ji()),_.pose.hidden=!0,_.sketch=ii("pen","Sketch over this view with a pen: lasso, sheets, kept for good with this model and version",{label:"Sketch","data-key":"Shift+S",hidden:!e.sketchpad,onclick:()=>nn()}),Ie.append(...[_.pose,Q("span",{class:"cv-sep"}),_.measure,_.sketch,tn?hn=ee("Notes","note","",g=>{g.append($n=Q("div",{class:"cv-notelist"}))},"cv-notespop",()=>{tn.menu($n,T),tn.load()}):null,_.shot].filter(Boolean))):t==="min"&&(_.fit=ii("fit","Back to the starting view",{onclick:()=>{l.section(null),et(e.view||"iso")}}),_.sec=ii("cut","Section on / off",{"aria-pressed":"false",onclick:()=>l.state.axis==="off"?l.model?.views?.length?l.preset(0):l.section({axis:"x"}):(l.section(null),et(e.view||"iso"))}),_.shot=ii("shot","Snapshot to download",{"aria-pressed":"false",onclick:()=>Zn()}),Ie.append(_.fit,_.sec,_.shot));let An=()=>getComputedStyle(n).colorScheme==="dark";if(i){let g=()=>{Ke=!Ke,bn(_.tips,Ke),Qn();try{localStorage.setItem("cadview.tips",Ke?"1":"0")}catch{}V()},R=q=>{n.classList.toggle("cv-dark",q==="dark"),n.classList.toggle("cv-light",q==="light"),_.theme&&(_.theme.innerHTML=Bn[An()?"sun":"moon"]),l.theme(),Qn()},k=()=>{let q=An()?"light":"dark";try{localStorage.setItem("cadview.theme",q)}catch{}R(q)};if(t==="full"?(ft=ee("More","more","",q=>{q.append(Nt=$e("Dark","",k),Xt=$e("Hover tips","",g),Q("hr"),oe("Mouse and keyboard shortcuts","?",()=>{T(),he()}))}),De.append(Q("span",{class:"cv-sep"}),ft)):(_.tips=ii("tip","Hover tips on / off",{"aria-pressed":String(Ke),onclick:g}),_.keys=ii("help","Mouse and keyboard shortcuts",{"data-key":"?","aria-pressed":"false",onclick:()=>he()}),_.theme=ii("moon","Light / dark",{onclick:k}),De.append(_.theme,_.tips,_.keys)),t==="full"&&document.fullscreenEnabled){let q=()=>!!document.fullscreenElement?.contains(n);_.full=ii("full","Full screen (Esc to leave)",{class:"cv-ib cv-fullbtn","aria-pressed":"false",onclick:()=>(q()?document.exitFullscreen():n.requestFullscreen()).catch(te=>cn("Full screen was refused: "+te.message))}),document.addEventListener("fullscreenchange",()=>bn(_.full,q())),_.full.append(Q("span",{text:"Full screen"})),De.append(_.full)}t==="full"&&Ie.append(De);try{let q=localStorage.getItem("cadview.theme");requestAnimationFrame(()=>R(q||""))}catch{requestAnimationFrame(()=>R(""))}}document.addEventListener("pointerdown",g=>{me&&!me.pop.parentNode.contains(g.target)&&T(),Le&&!Le.contains(g.target)&&le()},!0);let zn=Q("div",{class:"cv-scale",hidden:!0}),Vn=Q("div",{class:"cv-pins",hidden:!0});t==="full"&&s.append(zn,Vn);let on=g=>(Math.abs(g)>=100?Math.round(g):+g.toPrecision(3)).toString(),ri={holds:"Holds",marginal:"Marginal",fails:"Fails","not judged":"Not judged"};function wn(){if(!st)return;let g=l.model?.results||[],R=l.state.result,k=g[R];if(st.hidden=!g.length,zn.hidden=Vn.hidden=!k,n.classList.toggle("cv-hasres",!!k),!g.length||(st.textContent="",st.append(Q("div",{class:"cv-cases",role:"group","aria-label":"Load case"},...g.map((ze,Ft)=>Ut(ze.n,ze.load||null,{"aria-pressed":String(Ft===R),"data-s":ze.status,onclick:()=>Yn(Ft)})),Ut("No colours","The parts in their own colours",{"aria-pressed":String(!k),onclick:()=>Yn(-1)}))),Vn.textContent="",!k))return;let q=[k.tested?"Tested":"Simulated, not tested",k.shape,k.mesh,k.date].filter(Boolean).join(" \xB7 ");st.append(Q("div",{class:"cv-verdict",role:"status"},Q("b",{class:"cv-stat","data-s":k.status,text:ri[k.status]||k.status}),Q("p",{text:k.verdict}),Q("small",{text:q}),k.bends&&Q("label",{class:"cv-bend"},Q("input",{type:"checkbox",checked:l.state.bend,onchange:ze=>{l.setBend(ze.target.checked),wn()}}),`Show the bending, ${on(k.amp||1)} times larger than it is`)));let te=k.limit!==void 0,ae=ze=>Math.max(0,Math.min(100,(ze-k.lo)/(k.hi-k.lo)*100)),Ae=(k.hi-k.lo)/5,we=[...new Set(Object.values(k.limits||{}))].filter(ze=>ze!==k.limit);zn.textContent="",zn.append(...[Q("b",{text:`${k.q}, ${k.u}`}),Q("div",{class:"cv-ramp"},Q("i",{style:`background: linear-gradient(90deg, ${Jo.join(", ")})`}),te&&Q("i",{class:"over",style:`background: ${Xh}`})),Q("div",{class:"cv-ticks"},...[0,1,2,3,4].map(ze=>Q("span",{style:`left: ${ae(k.lo+ze*Ae)}%`,text:on(k.lo+ze*Ae)})),Q("span",{style:"left: 100%",text:on(k.hi)})),te&&Q("small",{text:`Red: past ${on(k.limit)}${k.limitName?`, ${k.limitName}`:""}${we.length?` (other metals at their own: ${we.map(on).join(", ")})`:""}.${k.reads?" "+k.reads:""}`}),!te&&k.reads&&Q("small",{text:k.reads})].filter(Boolean));for(let ze of k.pins||[])Vn.append(Q("div",{class:"cv-pin"},Q("i"),Q("span",{text:ze.t})));an(),gi()}let Yn=g=>{l.setResult(g),wn()},zi=g=>{let R=l.items.find(q=>l.resultOn(q)),k=new l.THREE.Vector3(...g.at);return R?k.applyMatrix4(R.holder.matrix):k};function an(){let g=l.model?.results?.[l.state.result];if(!g||Vn.hidden)return;let R=s.clientWidth,k=s.clientHeight,q=[];(g.pins||[]).forEach((te,ae)=>{let Ae=Vn.children[ae],we=l.toScreen(zi(te));if(!Ae||!we)return;let[ze,Ft]=we,Vt=ze<0||Ft<0||ze>R||Ft>k;if(Ae.hidden=Vt,Vt)return;let vs=Ae.lastChild,ts=vs.offsetWidth,oo=vs.offsetHeight,ha=ze>R/2?ze+46+ts<R-8:ze-46-ts<8,ao=Math.max(8,Math.min(k-oo-8,Ft-46-oo/2));for(;q.some(od=>od.right===ha&&Math.abs(od.y-ao)<oo+6);)ao+=oo+6;q.push({right:ha,y:ao});let _l=ha?ze+46:ze-46-ts,sd=ha?_l:_l+ts,rd=ao+oo/2;Ae.firstChild.style.cssText=`left:${ze}px;top:${Ft}px;width:${Math.hypot(sd-ze,rd-Ft)}px;transform:rotate(${Math.atan2(rd-Ft,sd-ze)}rad)`,vs.style.cssText=`left:${_l}px;top:${ao}px`})}let Cn=0;function gi(){clearTimeout(Cn),Cn=setTimeout(()=>{let g=l.model?.results?.[l.state.result];if(!g||Vn.hidden)return;let R=l.canvas.getBoundingClientRect();(g.pins||[]).forEach((k,q)=>{let te=zi(k),ae=l.toScreen(te),Ae=l.hitAt(ae[0]+R.left,ae[1]+R.top);Vn.children[q]?.classList.toggle("back",!!Ae&&Ae.h.point.distanceTo(l.camera.position)<te.distanceTo(l.camera.position)-.03*l.cam.R)})},180)}l.on("change",()=>{an(),gi(),tn?.place()});let vi=new Map,Ki=null,Ai="",A=()=>b&&p?.of||N,$=()=>{let g=b&&p?b.base:v;return(g?new URL(g,location.href).pathname+"#":"")+(b&&p?p.of||p.id||p.title:N)};function re(){if(!bt||!l.model)return;bt.textContent="",qt.open($(),b&&p?.of?$().replace(/#.*$/,"#")+p.id:N);let g=getComputedStyle(s).backgroundColor;(Ki!==l.model||Ai!==g)&&(Ki=l.model,Ai=g,vi=new Map);let R=we=>()=>{T(),l.under&&l.setUnder(!1),we(),In()},k=(we,ze,Ft,Vt)=>Q("div",{class:"cv-sv"},Q("button",{type:"button",class:"cv-svb","aria-label":we,onclick:R(Ft)},ze?Q("img",{src:ze,alt:""}):Q("em",{text:"3-D"}),Q("span",{text:we})),Vt&&Ut("\u2715","Remove this view",{label:"Remove "+we,class:"cv-svx",onclick:Vt})),q=Q("div",{class:"cv-svgrid"});for(let we of qt.suggested())!vi.has(we.n)&&!l.under&&y(()=>vi.set(we.n,qt.picture(we.go))),q.append(k(we.n,vi.get(we.n),we.go));for(let we of qt.list)q.append(k(we.n,we.img,()=>qt.apply(we.s),()=>{let ze=qt.remove(we);re(),w(),cn(`Removed \u201C${we.n}\u201D`,["Undo",()=>{ze(),re(),w()}])}));let te=Q("input",{type:"text",class:"cv-find cv-svname","aria-label":"Name of the view",maxlength:40,hidden:!0,value:qt.nextName()}),ae=Ut("+ Save this view","Keep the camera, section, hidden parts, explode and pose under a name, in this browser",{class:"cv-svadd",onclick:()=>{te.hidden?(te.hidden=!1,ae.textContent="Save",te.focus(),te.select(),w()):Ae()}}),Ae=()=>{let we=qt.add(te.value.trim()||qt.nextName());re(),w(),cn(we?`Saved \u201C${we.n}\u201D in this browser`:"This browser has no room or does not allow saving")};te.onkeydown=we=>{we.stopPropagation(),we.key==="Enter"?Ae():we.key==="Escape"&&(re(),w())},bt.append(q,Q("div",{class:"cv-row cv-svrow"},te,ae))}function y(g){let R=Yt.busy,k=gs;Yt.busy=gs=!0;try{g()}finally{Yt.busy=R,gs=k}}let C=Q("div",{class:"cv-keys",hidden:!0,role:"dialog","aria-label":"Shortcuts"},Q("div",{class:"cv-khead"},Q("b",{text:"Mouse and keys"}),Ut("\u2715","Close",{label:"Close",class:"cv-x",onclick:()=>he(!1)})),Q("div",{class:"cv-common"},G(G0)),Q("div",{class:"cv-allkeys"},Q("p",{text:W0}),...H0.map(([g,R])=>Q("section",{},Q("h3",{text:g}),G(R)))),Q("p",{class:"cv-kfoot"},"Same as Onshape, except ",Q("i",{class:"cv-own",text:"*"})," (this viewer only). ",Q("button",{type:"button",class:"cv-link",onclick:g=>{let R=C.classList.toggle("cv-all");g.target.textContent=R?"Fewer keys":"All keys"}},"All keys")));function G(g){return Q("div",{class:"cv-kgrid"},...g.filter(([R])=>e.sketchpad||!/^(Shift\+S|Enter)$/.test(R)).flatMap(([R,k,q])=>[Q("kbd",{text:R}),Q("span",{},k,q?null:Q("i",{class:"cv-own",text:"*","aria-label":"this viewer only"}))]))}s.append(C);function he(g=C.hidden){C.hidden=!g,bn(_.keys,g)}let pe=Q("div",{class:"cv-shot",hidden:!0,role:"dialog","aria-label":"Snapshot"}),He=(g,R,k)=>Q("div",{class:"cv-seg",role:"radiogroup","aria-label":g},...R.map(([q,te])=>Ut(te,`${g}: ${te}`,{"data-v":q,"aria-pressed":q===k?"true":"false",onclick:ae=>{for(let Ae of ae.target.parentNode.children)bn(Ae,Ae===ae.target)}}))),ct=He("Style",[["light","Light"],["lines","Lines"],["shaded","Shaded"]],"light"),Qe=He("Size",[["1","1\xD7"],["2","2\xD7"],["3","3\xD7"],["4","4\xD7"]],"3"),Ze=He("Background",[["#ffffff","White"],["transparent","None"]],"#ffffff"),Et=Q("input",{type:"checkbox",checked:!0}),ut=Ut("Download PNG","Save the picture"),$t=Ut("Copy","Copy the picture to the clipboard"),Tt=Q("div",{class:"cv-note"}),wt=Ut("Sketch on it","Draw on this picture (sketch mode); it is kept with this model and version, and a parallel view keeps its scale so the ink reads back in mm",{"data-key":"Enter",class:"cv-primary",hidden:!e.sketchpad,onclick:()=>nn()});pe.append(Q("div",{class:"cv-khead"},Q("b",{text:"Snapshot"}),Ut("\u2715","Close",{label:"Close",class:"cv-x",onclick:()=>Zn(!1)})),Q("div",{class:"cv-row"},Q("span",{text:"Style"}),ct),Q("div",{class:"cv-row"},Q("span",{text:"Size"}),Qe),Q("div",{class:"cv-row"},Q("span",{text:"Background"}),Ze),Q("label",{class:"cv-row","data-tip":"To scale: the panel says how many pixels make a millimetre"},Et,Q("span",{text:"Parallel projection, with a scale bar"})),Q("div",{class:"cv-row"},ut,$t,wt),Tt),s.append(pe);let ht=g=>[...g.children].find(R=>R.getAttribute("aria-pressed")==="true")?.dataset.v;async function St(){let g=l.state.ortho;Et.checked&&!g&&l.setOrtho(!0),Tt.textContent="Rendering\u2026";try{let R=await Ko(l,{style:ht(ct),scale:+ht(Qe),background:ht(Ze)});return Tt.textContent=`${R.width} \xD7 ${R.height} px`+(R.pxPerUnit?` \xB7 ${R.pxPerUnit.toFixed(2)} px per ${zt()}`:""),R}finally{!g&&Et.checked&&l.setOrtho(!1)}}let vt=()=>`${(N||"model").replace(/[^\w.-]+/g,"_")}_${new Date().toISOString().slice(0,16).replace(/[-:T]/g,"")}.png`;ut.onclick=async()=>{let g=await St(),R=Q("a",{href:URL.createObjectURL(g.blob),download:vt()});document.body.append(R),R.click(),R.remove(),setTimeout(()=>URL.revokeObjectURL(R.href),5e3)},$t.onclick=async()=>{try{let g=await St();await navigator.clipboard.write([new ClipboardItem({"image/png":g.blob})]),Tt.textContent+=" \xB7 copied"}catch(g){Tt.textContent="Copy is not allowed here: use Download. ("+g.message+")"}};async function pn(){let g=await St(),R=g.frame,k=(ae,Ae)=>ae[0]*Ae[0]+ae[1]*Ae[1]+ae[2]*Ae[2],q=(p?.versions||[]).find(ae=>ae.v===S?.v)?.name||"";return{req:{source:"cadview",name:[N||"model",S?.v?"v"+S.v:""].filter(Boolean).join(" "),view:"cadview",width_px:g.width,height_px:g.height,to_scale:!!g.pxPerUnit,px_per_mm:g.pxPerUnit||null,right:R.right,up:R.up,look:R.look,center_uv_mm:[k(R.centre,R.right),k(R.centre,R.up)],plane_point_mm:R.centre,units:zt(),model:A()||"",version:S?.v??null,version_name:q,hidden:l.items.filter(ae=>!l.shown(ae)).map(ae=>ae.p.n),section:l.state.axis&&l.state.axis!=="off"?l.state.axis:null},blob:g.blob}}let Hn=null;async function nn(g,R){if(Hn||!e.sketchpad)return;let k=null;if(!g){if(!l.model)return;cn("Taking the picture for the sketch\u2026");try{k=await pn()}catch(q){cn("Could not take the picture: "+q.message);return}Zn(!1)}n.classList.add("cv-sketching"),T?.(),V(),Hn=Cf(n,{api:e.sketchpad===!0?"":e.sketchpad,shot:k,set:g,view:R,model:A(),say:cn,tips:kt,onClose:()=>{Hn=null,yl.sketch=null,n.classList.remove("cv-sketching")}}),yl.sketch=Hn}function Zn(g=pe.hidden){pe.hidden=!g,bn(_.shot,g),Tt.textContent=""}let Ot=[["X","#e5484d"],["Y","#30a46c"],["Z","#3e63dd"]];function Jt(){let g=l.cam.q.clone().invert(),R=[[1,0,0],[0,1,0],[0,0,1]].map((k,q)=>({v:new l.THREE.Vector3(...k).applyQuaternion(g),k:q})).sort((k,q)=>k.v.z-q.v.z);c.innerHTML=R.map(({v:k,k:q})=>`<line x1="0" y1="0" x2="${(26*k.x).toFixed(1)}" y2="${(-26*k.y).toFixed(1)}" stroke="${Ot[q][1]}" stroke-width="2.4" stroke-linecap="round"/><text x="${(34*k.x).toFixed(1)}" y="${(-34*k.y+3.5).toFixed(1)}" fill="${Ot[q][1]}">${Ot[q][0]}</text>`).join("")}let Kt=g=>(Math.abs(g)<5e-7?0:g).toFixed(Math.abs(g)>=1e3?1:2),zt=()=>l.model?.units||"mm",Mn=(g,R)=>R==="\xB0"?"\xB0":R==="\xB2"?" "+zt()+"\xB2":R==="\xB3"?" "+zt()+"\xB3":R===""?/^(x|y|z|Δ)/.test(g)?" "+zt():"":" "+zt(),Jn=null,Rn=([g,R,k])=>Q("div",{class:"cv-mr"+(/^(Distance|Minimum|Diameter|Area|Angle|Length|Volume|Total|Centre)/.test(g)?" key":"")},Q("span",{text:g}),Q("b",{text:typeof R=="number"?Kt(R)+Mn(g,k):R+(k===""?" "+zt():"")}));function Ci(){let g=[],R=l.selection;if(Jn=null,O){if(g.push(Q("div",{class:"cv-mh"},Q("b",{text:"Point to point"}),Ut("\u2715","Leave point-to-point measuring",{label:"Leave point-to-point measuring",class:"cv-x","data-key":"[",onclick:()=>Bs(!1)}))),U.length||g.push(Q("p",{class:"cv-hint",text:"Click a point: it snaps to the nearest corner or section-outline point within 10 px; Shift-click places it freely."})),U.forEach((k,q)=>g.push(Q("p",{class:"cv-ent"},Q("b",{text:`P${q+1} `}),`${Kt(k.p.x)}, ${Kt(k.p.y)}, ${Kt(k.p.z)}`,Q("span",{text:(k.onCut?" \xB7 on the cut":"")+(k.part?" \xB7 "+k.part:"")})))),U.length===2){let[k,q]=U.map(ae=>ae.p),te=q.clone().sub(k);Jn=[k,q];for(let ae of[["Distance",te.length()],["\u0394x",te.x,""],["\u0394y",te.y,""],["\u0394z",te.z,""]])g.push(Rn(ae))}}else if(R.length){let k=R.map(te=>l.entity(te)),q=Wh(k.filter(Boolean));if(Jn=q.line||null,g.push(Q("div",{class:"cv-mh"},Q("b",{text:R.length===1&&k[0]?Yo(k[0])+(R[0].kind==="part"?": "+(l.items[R[0].k].label||""):""):`${R.length} selected`}),Ut("Copy","Copy these values",{class:"cv-copy",onclick:gl}),Ut("\u2715","Clear the selection",{label:"Clear the selection",class:"cv-x","data-key":"Space",onclick:()=>l.clearSelection()}))),!(R.length===1&&R[0].kind==="part")){let te=Q("ul",{class:"cv-sel"});R.forEach((ae,Ae)=>{let we=l.items[ae.k],ze=k[Ae];!ze||!we||te.append(Q("li",{onpointerenter:()=>l.hover(ae),onpointerleave:()=>l.hover(null)},Q("span",{text:Yo(ze)}),Q("span",{class:"pn",text:we.label||we.p.n}),Ut("\xD7","Take it out of the selection",{label:"Take it out of the selection",class:"cv-x",onclick:()=>l.toggle(ae)})))}),g.push(te)}for(let te of q.rows)g.push(Rn(te));q.rows.length||g.push(Q("p",{class:"cv-hint",text:"Nothing to measure between these."})),R.length===1&&R[0].kind!=="part"&&g.push(Q("p",{class:"cv-hint",text:"Click another face, edge or corner to measure between them."}))}d.textContent="",d.append(...g),d.hidden=!g.length||t==="none",Os()}function gl(){let g=[...d.querySelectorAll(".cv-mr")].map(R=>R.children[0].textContent+"	"+R.children[1].textContent).join(`
`);navigator.clipboard?.writeText(g).catch(()=>{})}function Os(){let g=s.clientWidth,R=s.clientHeight,k="",q=O?U.map(te=>te.p):l.selection.filter(te=>te.kind==="point").map(te=>new l.THREE.Vector3(...te.p));if(Jn){let[te,ae]=Jn.map(Ae=>l.toScreen(Ae));k+=`<line x1="${te[0]}" y1="${te[1]}" x2="${ae[0]}" y2="${ae[1]}"/>`,u.textContent=Kt(Jn[0].distanceTo(Jn[1]))+" "+zt(),u.style.left=(te[0]+ae[0])/2+"px",u.style.top=(te[1]+ae[1])/2+"px"}u.hidden=!Jn;for(let te of q){let[ae,Ae]=l.toScreen(te);k+=`<circle cx="${ae}" cy="${Ae}" r="4.5"/>`}h.setAttribute("viewBox",`0 0 ${g||1} ${R||1}`),h.innerHTML=k}function Bs(g=!O){O=g,bn(_.measure,O),s.classList.toggle("cv-measuring",O),U.length=0,O&&l.clearSelection(),Ci()}l.on("frame",()=>{Jt(),(Jn||U.length||l.selection.some(g=>g.kind==="point"))&&Os()}),l.on("selection",()=>{Ci(),Mr(),Qn(),xl({event:"selection",selection:l.selection})}),l.on("tap",g=>{if(le(),tn?.arming)return tn.at(g.x,g.y);if(O){let k=l.pointAt(g.x,g.y,g.shift);if(!k)return;U.length>=2&&(U.length=0),U.push(k),Ci();return}if(t==="none")return;let R=l.pickAt(g.x,g.y);if(!R){l.clearSelection();return}l.toggle(R),ra(l.items[R.k])}),l.on("select",g=>{g&&(e.onSelect?.(g),xl({event:"select",part:g}))}),l.on("menu",g=>{if(le(),t==="none")return;let R=l.pickAt(g.x,g.y),k=R&&l.items[R.k],q=R&&l.entity(R),te=s.getBoundingClientRect(),ae=l.selection,Ae=new Set(ae.map(ze=>ze.k));k&&Ae.add(k.k);let we=[];if(k){let ze=Ae.size>1?`${Ae.size} parts`:k.label||k.p.n;we.push(oe(`${l.under?"Show":"Hide"} ${ze}${l.under?" again":""}`,"Y",()=>{for(let Ft of Ae)l.items[Ft].on=l.under;In(),le()})),we.push(oe(`Isolate ${ze}`,"Shift+I",()=>{le(),l.setSeeThrough(l.items.filter(Ft=>l.shown(Ft)&&!Ae.has(Ft.k)).map(Ft=>Ft.k),!0)})),we.push(oe(`Make ${ze} see-through`,"Shift+T",()=>{le(),l.setSeeThrough([...Ae],!0)})),l.under||we.push(oe(`Show only ${ze}`,"",()=>{for(let Ft of l.items)Ft.on=Ae.has(Ft.k);In(),le(),l.fit()})),tn&&we.push(oe("Write a note here","",()=>{le(),tn.at(g.x,g.y)})),we.push(oe("Select the whole part","",()=>{l.setSelection([{k:k.k,kind:"part"}]),le()})),q&&q.kind==="face"&&q.type==="p"&&we.push(oe("Section through this face","",()=>{le(),no(q)})),q&&(q.n||q.d)&&we.push(oe("Look at this face","N",()=>{le(),Qo(q)}))}l.items.some(ze=>ze.see)&&we.push(oe("Leave isolate / see-through","Esc",()=>{l.clearSeeThrough(),le()})),we.push(oe("Show all parts","Shift+Y",()=>{Qi(),le()})),ae.length&&we.push(oe("Clear the selection","Space",()=>{l.clearSelection(),le()})),l.state.axis!=="off"&&we.push(oe("No section","Alt+0",()=>{Zt("off"),le()})),Le=Q("div",{class:"cv-pop cv-ctx",role:"menu"},...we),Le.style.maxHeight=te.height-10+"px",s.append(Le),Le.style.left=Math.max(4,Math.min(g.x-te.left,te.width-Le.offsetWidth-6))+"px",Le.style.top=Math.max(4,Math.min(g.y-te.top,te.height-Le.offsetHeight-6))+"px"});function Qo(g,R=!1){let k=g.n||g.d||g.a&&g.b&&g.b.clone().sub(g.a).normalize();if(!k)return!1;let q=R?-1:1;return l.view([q*k.x,q*k.y,q*k.z],!0),!0}function ea(){let g=l.selection[l.selection.length-1]||l.hovered,R=g&&l.entity(g),k=g&&JSON.stringify(g),q=JSON.stringify(l.getState().q),te=!!rn&&rn.key===k&&rn.q===q&&!rn.flip;if(!R||!Qo(R,te))return rn=null,cn("Select or point at a flat face, a cylinder or a straight edge, then press N");rn={key:k,q:JSON.stringify(l.getState().q),flip:te}}function no(g){l.section({normal:g.n.toArray(),at:g.n.dot(g.o),flip:!0})}function ta(){let g=l.selection.map(R=>l.entity(R)).find(R=>R&&R.kind==="face"&&R.type==="p");g?no(g):cn("Select a flat face first")}let zs=0;function cn(g,R){m.textContent=g,R&&m.append(Ut(R[0],null,{onclick:()=>{m.hidden=!0,R[1]()}})),m.hidden=!1,m.classList.add("brief"),clearTimeout(zs),zs=setTimeout(()=>{m.hidden=!0,m.classList.remove("brief")},R?6e3:2600)}let Kn=[],Gn=null;function Vs(g){return Fe!=="kin"||!l.bodies.length?(g.p.g||"").split("/").filter(Boolean):[(l.items[g.k].listedWith||l.bodies[0]).n]}function ji(){if(!Ne)return;Ne.textContent="";let g=Q("div",{class:"cv-mh"},Q("b",{text:"Pose"}),Ut("Home","Every joint back to the pose in the file",{onclick:()=>{l.resetPose(),ji()}}));Ne.append(g);for(let R of l.joints){let k=R.type==="slide"?zt():"\xB0",q=R.type==="slide"?.5:1,te=Q("input",{type:"number",step:q,value:+R.q.toFixed(1),"aria-label":R.n+" "+k,class:"cv-num"}),ae=Q("input",{type:"range",min:R.lo,max:R.hi,step:q,value:R.q,"aria-label":R.n});ae.oninput=()=>{l.setJoint(R.body,+ae.value),te.value=+(+ae.value).toFixed(1)},te.onchange=()=>{l.setJoint(R.body,+te.value),ae.value=te.value},Ne.append(Q("label",{class:"cv-sl cv-joint","data-tip":`${R.body}: ${R.lo} to ${R.hi}${k}`},Q("span",{text:R.n}),ae,te,Q("span",{class:"cv-u",text:k})))}}function ps(g){Fe=g,bn(_.treeType,g==="type"),bn(_.treeKin,g==="kin"),l.model&&na(l.model)}function na(g){if(_.modeBox){let ae=!!l.bodies.length;_.modeBox.hidden=!ae,_.treeTitle.hidden=ae,!ae&&Fe==="kin"&&(Fe="type",bn(_.treeType,!0),bn(_.treeKin,!1))}_.pose&&(_.pose.hidden=!l.joints.length);for(let ae of l.items)ae.row=null,ae.visBtn=null;let R={},k={};for(let ae of l.items)R[ae.p.g+"/"+ae.p.n]=(R[ae.p.g+"/"+ae.p.n]||0)+1;for(let ae of l.items){let Ae=ae.p.g+"/"+ae.p.n;k[Ae]=(k[Ae]||0)+1,ae.label=R[Ae]>1?`${ae.p.n} <${k[Ae]}>`:ae.p.n}if(!Ce)return;if(Gn={name:g.title||"Model",kids:new Map,leaves:[],open:!0,depth:0},Kn=[Gn],Fe==="kin")for(let ae of l.bodies){if(!l.items.some(we=>(we.listedWith||l.bodies[0])===ae))continue;let Ae={name:ae.n,kids:new Map,leaves:[],open:!1,up:Gn,depth:1};Gn.kids.set(ae.n,Ae),Kn.push(Ae)}for(let ae of l.items){let Ae=Gn;for(let we of Vs(ae)){if(!Ae.kids.has(we)){let ze={name:we,kids:new Map,leaves:[],open:!1,up:Ae,depth:Ae.depth+1};Ae.kids.set(we,ze),Kn.push(ze)}Ae=Ae.kids.get(we)}Ae.leaves.push(ae),ae.node=Ae}let q=ae=>ae.all=ae.leaves.concat(...[...ae.kids.values()].map(q));if(q(Gn),l.items.length<=60)for(let ae of Kn)ae.open=!0;Ce.textContent="";let te=Q("ul",{role:"group"});Ce.append(te),ln(Gn,te),Ue.hidden=l.items.length<15,Ue.value="",tt&&(tt.hidden=!0),Ce.hidden=!1,_.expand.hidden=Kn.length<2,_.expand.textContent=Kn.slice(1).every(ae=>ae.open)?"Collapse":"Expand",Mr()}function ln(g,R){let k=Ut(g.open?"\u25BE":"\u25B8","",{class:"tw",label:"Open or close "+g.name,"aria-expanded":String(g.open)}),q=Ut("","Show or hide "+g.name,{class:"vis"}),te=Q("span",{class:"nm grp",text:g.name,"data-tip":"Click: select all of it. Double-click: open or close"}),ae=Ut("only","Show only "+g.name,{class:"only"}),Ae=Q("div",{class:"row",role:"treeitem"},k,q,te,Q("span",{class:"ct",text:g.all.length}),ae),we=Q("ul",{role:"group",hidden:!g.open});R.append(Q("li",{},Ae,we)),Object.assign(g,{row:Ae,vis:q,tw:k,ul:we,drawn:!1}),g.fill=()=>{if(!g.drawn){g.drawn=!0;for(let ze of g.kids.values())ln(ze,we);for(let ze of g.leaves)jn(ze,we);ms(),Mr()}},g.open&&g.fill(),k.onclick=()=>Vi(g,!g.open),q.onclick=()=>{let ze=!g.all.every(l.shown);for(let Ft of g.all)Ft.on=ze!==l.under;In()},te.onclick=()=>l.setSelection(g.all.filter(l.shown).map(ze=>({k:ze.k,kind:"part"}))),te.ondblclick=()=>Vi(g,!g.open),ae.onclick=()=>{for(let ze of l.items)ze.on=!1;for(let ze of g.all)ze.on=!0;In(),l.fit()}}function jn(g,R){let k=Ut("","Show or hide this part",{class:"vis"}),q=Q("span",{class:"sw"});q.style.background=g.p.c;let te=Q("span",{class:"nm",text:g.label}),ae=Ut("only","Show only this part",{class:"only"}),Ae=Q("div",{class:"row",role:"treeitem"},Q("span",{class:"tw leaf","aria-hidden":"true"}),k,q,te,ae);R.append(Q("li",{},Ae)),g.row=Ae,g.visBtn=k,k.onclick=()=>{g.on=!g.on,In()},te.onclick=we=>{let ze={k:g.k,kind:"part"};we.shiftKey||we.metaKey||we.ctrlKey?l.toggle(ze):l.setSelection([ze])},ae.onclick=()=>{for(let we of l.items)we.on=!1;g.on=!0,In(),l.fit()},Ae.onpointerenter=()=>{l.shown(g)&&l.hover({k:g.k,kind:"part"})},Ae.onpointerleave=()=>l.hover(null),Hs(k,l.shown(g))}let Hs=(g,R,k)=>{g&&(g.innerHTML=R||k?Bn.eye:Bn.shut,g.classList.toggle("off",!R),g.classList.toggle("some",!!k&&!R),g.setAttribute("aria-pressed",String(!!R)))};function Vi(g,R){g.open=R,R&&g.fill(),g.ul.hidden=!R,g.tw.textContent=R?"\u25BE":"\u25B8",g.tw.setAttribute("aria-expanded",String(R))}function ms(){for(let g of l.items)Hs(g.visBtn,l.shown(g));for(let g of Kn)if(g.vis){let R=g.all.filter(l.shown).length;Hs(g.vis,R===g.all.length,R>0)}}function In(){l.refresh(),ms()}function br(){l.setUnder(!l.under)||cn("Nothing is hidden, so there is nothing upside down")}function wr(){if(!_.flip)return;let g=l.under?l.items.filter(R=>!R.on).length:0;bn(_.flip,l.under),n.classList.toggle("cv-isunder",l.under),_.under.hidden=!l.under,_.under.textContent=`Upside down: ${g} hidden ${g===1?"part":"parts"}. Y shows the selected one again.`}l.on("side",g=>{m.hidden=!0,wr(),ms(),g==="empty"&&cn("Nothing is hidden any more: back the right way up")});let Yt={undo:[],redo:[],last:"",busy:!1},ia=()=>{let g="";for(let R of l.items)g+=R.on?R.see?"S":"1":R.see?"s":"0";return g};function sa(){if(Yt.busy||!l.items.length)return;let g=ia();g!==Yt.last&&(Yt.last.length===g.length&&(Yt.undo.push(Yt.last),Yt.undo.length>200&&Yt.undo.shift(),Yt.redo=[]),Yt.last=g,oi())}function vl(){Yt.undo=[],Yt.redo=[],Yt.last=ia(),oi()}function oi(){_.undoVis&&(_.undoVis.disabled=!Yt.undo.length,_.redoVis.disabled=!Yt.redo.length)}function xi(g){let R=g?Yt.redo:Yt.undo,k=g?Yt.undo:Yt.redo;if(!R.length)return cn(g?"Nothing to redo":"Nothing to undo: hiding, showing and see-through can be undone");k.push(Yt.last);let q=R.pop();Yt.busy=!0,l.items.forEach((te,ae)=>{te.on=q[ae]==="1"||q[ae]==="S",te.see=q[ae]==="S"||q[ae]==="s"}),l.refresh(),ms(),Yt.busy=!1,Yt.last=q,oi()}function Mr(){let g=new Set(l.selection.map(R=>R.k));for(let R of l.items)R.row?.classList.toggle("sel",g.has(R.k))}function ra(g){if(!g?.node||!Ce)return;let R=[];for(let k=g.node;k;k=k.up)R.unshift(k);for(let k of R)k.open||Vi(k,!0);g.row?.scrollIntoView({block:"nearest"})}let Qi=()=>{l.showAll(),In()},Gs=()=>Kn.slice(1).filter(g=>!Ue.value.trim()||g.match),oa=()=>Gs().length>0&&Gs().every(g=>g.open),io=()=>{_.expand.textContent=oa()?"Collapse":"Expand"};function aa(g){let R=g.trim().toLowerCase().split(/\s+/).filter(Boolean);g=R.join(" ");for(let q of Kn)q.match=!1;for(let q of l.items){let te=(q.label+" "+Vs(q).join(" ")).toLowerCase();if(q.hit=R.every(ae=>te.includes(ae)),q.hit&&g){let ae=[];for(let Ae=q.node;Ae;Ae=Ae.up)ae.unshift(Ae);for(let Ae of ae)Ae.match=!0,Ae.open||Vi(Ae,!0)}}for(let q of l.items)q.row&&(q.row.parentNode.hidden=!q.hit);for(let q of Kn)q.row&&q!==Gn&&(q.row.parentNode.hidden=!!g&&!q.match);let k=!!g&&!l.items.some(q=>q.hit);tt.hidden=!k,Ce.hidden=k,tt.textContent=`No part matches \u201C${g}\u201D`,io()}function Qn(){let g=l.state;bn(_.sec,g.axis!=="off");let R=(k,q)=>k&&k.setAttribute("aria-checked",String(!!q));if(R(B,g.ortho),R(Xe,g.edges),R(Se,g.tangent),Se&&(Se.disabled=!g.edges),R(at,g.photo),R(be,M),Nt&&(R(Nt,An()),R(Xt,Ke)),Ee&&(Ee.value=g.explode,de.textContent=Math.round(g.explode*100)+"%"),gt)for(let k of gt.children){let q=k.dataset.ax,te=q===g.axis||q==="off"&&g.axis==="off";bn(k,te),q!=="off"&&(k.textContent=(te&&g.flip?"\u2212":"")+q.toUpperCase())}if(ce)for(let k of ce.children)k.classList.toggle("on",+k.dataset.i===g.preset);if(Re){let k=g.axis!=="off",[q,te]=l.cutRange;Re.disabled=Ye.disabled=!k,k?(Re.value=(g.at-q)/(te-q),document.activeElement!==Ye&&(Ye.value=+g.at.toFixed(3))):Ye.value=""}ie&&(ie.disabled=!l.selection.some(k=>k.kind==="face"&&l.entity(k)?.type==="p")),ve?.firstChild.classList.toggle("on",g.axis!=="off"),Oe?.firstChild.classList.toggle("on",g.photo||g.explode>0||M||!g.edges)}l.on("change",()=>{Qn(),la(),sa(),wr()});let ca=0,gs=!1;function la(){!e.hash||gs||(clearTimeout(ca),ca=setTimeout(()=>{let g=l.getState(),R=new URLSearchParams(location.hash.slice(1));R.set("view",btoa(JSON.stringify(g)).replace(/=+$/,""));try{history.replaceState(history.state,"","#"+R.toString())}catch{}},400))}function x(){try{let g=new URLSearchParams(location.hash.slice(1)).get("view");return g?JSON.parse(atob(g)):null}catch{return null}}let P=()=>new URLSearchParams(location.hash.slice(1)).get("m"),L=g=>{r.classList.remove("hb-loading"),r.hidden=!1,r.lastChild.textContent=g,r.firstChild.hidden=!0},Y=(g="Loading\u2026")=>{r.hidden=!1,r.firstChild.hidden=!1,r.classList.add("hb-loading"),r.lastChild.textContent=g},ke=()=>{r.hidden=!0,r.classList.remove("hb-loading"),typeof Pe<"u"&&(Pe.hidden=!0)},ge=(g,R)=>new URL(g,R||location.href).href,We=g=>(g/1048576).toFixed(g<10485760?1:0)+" MB",Pe=Q("div",{class:"cv-loadbar",hidden:!0,role:"progressbar","aria-label":"Loading the next model"},Q("i"));s.append(Pe);function Ge(g="Loading\u2026",R=null){if(!l.model)return Y(g);Pe.hidden=!1,Pe.dataset.tip=g,Pe.classList.toggle("cv-indet",R===null),Pe.firstChild.style.width=R===null?"":Math.max(3,R*100).toFixed(1)+"%"}let xe=(g,R)=>{(g>2e6||l.model)&&Ge(R?`Loading ${We(g)} of ${We(R)}\u2026`:`Loading ${We(g)}\u2026`,R?g/R:null)},Be=8e6;async function Je(g){let R=E.get(g);R||(R={p:ll(g,xe).then(te=>hl(te,g))},R.p.catch(()=>E.delete(g))),E.delete(g),E.set(g,R);let k=(await R.p).model;R.m=k,R.tris=k._tris||0;let q=0;for(let[te,ae]of[...E.entries()].reverse())q+=ae.tris||0,q>Be&&ae.m&&ae.m!==k&&ae.m!==S&&E.delete(te);return k}function xt(g,R,k){S=g;let q=!l.model;l.load(g,{keepView:R}),N=e.title||(b&&p?p.title:"")||g.title||N,F&&(F.textContent=N),t!=="full"&&N&&s.setAttribute("aria-label",N+" (3-D view)"),na(g),rt(g),vl(),wn(),tn?.forget();let te=g.results?.[0]?.look;if(q){let Ae=e.hash?x():null;Ae?(gs=!0,l.setState(Ae),gs=!1,In()):e.view?et(e.view):te&&l.view(te)}let ae=g._tris||0;K&&(K.textContent=[g.v?"v"+g.v:"",g.time,g.note,g.parts.length+(g.parts.length===1?" body":" bodies"),ae>=1e5?(ae/1e6).toFixed(1)+" M triangles":""].filter(Boolean).join(" \xB7 "),F.dataset.tip=K.textContent,K.hidden=!0),ae>q0&&t==="full"?(m.textContent="",m.append(Q("b",{text:"Large model"}),`: ${(ae/1e6).toFixed(1)} million triangles. It works, but turns slowly on small computers and is heavy for a web page. For the site, export it lighter (detail="coarse", fasteners hidden, or only the parts that matter).${ae>1e7?" Highlighting under the pointer is off at this size.":""} `,Ut("OK","Close this note",{onclick:()=>{m.hidden=!0}})),m.hidden=!1,m.classList.remove("brief"),clearTimeout(zs),zs=setTimeout(()=>{m.hidden=!0},7e3)):m.classList.contains("brief")||(m.hidden=!0),M&&es(),Qn(),Ci(),ke(),xl({event:"load",title:N,parts:g.parts.length,src:k})}function et(g){/^section-?[xyz]$/.test(g)?l.section({axis:g.slice(-1)}):/^preset-?\d+$/.test(g)?l.preset(+g.replace(/\D/g,"")-1):l.view(g)}function rt(g){ce&&(ce.textContent="",g.views?.length&&ce.append(Q("i",{text:"From the file"})),(g.views||[]).forEach((R,k)=>ce.append(oe(R.n||"Section "+(k+1),k<9?String(k+1):"",()=>{T(),l.preset(k)},{"data-i":k}))))}async function it(g){if(typeof g!="string"||!(e.maxMB>0))return;let R=0;try{R=+(await fetch(g,{method:"HEAD"})).headers.get("content-length")||0}catch{return}!R||R<=e.maxMB*1048576||(r.classList.remove("hb-loading"),r.hidden=!1,r.firstChild.hidden=!0,r.lastChild.textContent="",r.classList.add("cv-gate"),await new Promise(k=>r.lastChild.append(Ut(`Load the 3-D model (${We(R)})`,"A large model: it may take a while on a slow connection",{class:"cv-load",onclick:k}))),r.classList.remove("cv-gate"))}async function dt(g,R=!1){let k=++D;try{if(await it(g),k!==D)return;Ge();let q=typeof g=="string"?g:g&&g.name||"",te=await hl(await ll(g,xe),q);if(k!==D)return;te.kind==="index"?(b={...te.index,base:typeof g=="string"?ge(g):location.href},mn(),await Mt(P()||e.model||b.models[0].id)):(b=null,p=null,v=typeof g=="string"?ge(g):"",W&&(W.hidden=!0,F.hidden=!1),X&&(X.hidden=!0,ue.hidden=!0),xt(te.model,R,q))}catch(q){k===D&&yt("This model could not be loaded: "+q.message),console.error(q)}}function yt(g){l.model?(Pe.hidden=!0,cn(g)):L(g)}function mn(){if(W){W.textContent="",W.hidden=b.models.length<2;for(let g of b.models)W.append(Ut(g.title||g.id,"Open "+(g.title||g.id),{"data-id":g.id,"aria-pressed":"false",onclick:()=>Mt(g.id)}))}}async function Mt(g,R){let k=b.models.find(we=>we.id===g)||b.models[0],q=!!p&&p.id===k.id,te=k.versions||[{v:1,file:k.file}],ae=te.find(we=>we.v===R)||te[te.length-1],Ae=++D;Ge(`Loading v${ae.v}${ae.name?" \xB7 "+ae.name:""}\u2026`);try{let we=await Je(ge(ae.file,b.base));if(Ae!==D)return;let ze=q?l.selection.map(Vt=>({...Vt,n:l.items[Vt.k]?.p.n})):[];p=k,we.v=we.v??ae.v,we.note=we.note||ae.note||"",we.time=we.time||ae.time||"";let Ft=l.model&&!q?l.cam.R:0;if(xt(we,!!S||!!e.hash&&!!x()),Ft&&(l.cam.R>2*Ft||l.cam.R<Ft/2)&&(l.section(null),l.view(we.results?.[0]?.look||"iso")),ze.length&&l.setSelection(ze.filter(Vt=>l.items[Vt.k]?.p.n===Vt.n).map(({n:Vt,...vs})=>vs)),J&&Bt(te,ae.v),W)for(let Vt of W.children)bn(Vt,Vt.dataset.id===k.id);if(W&&F){F.hidden=!W.hidden&&N===(k.title||k.id);for(let Vt of W.children)Vt.dataset.tip=Vt.dataset.id===k.id?F.dataset.tip:"Open "+Vt.textContent}if(e.hash&&b.models.length>1&&P()!==k.id){let Vt=new URLSearchParams(location.hash.slice(1));Vt.set("m",k.id),Vt.delete("view"),location.hash=Vt.toString()}}catch(we){Ae===D&&yt("This model could not be loaded: "+we.message)}}function Bt(g,R){let k=g.find(te=>te.v===R),q=g.length>1&&R===g[g.length-1].v;J.textContent=`v${R}${k?.name?" \xB7 "+k.name:""}${q?" (newest)":""} \u25BE`,J.dataset.tip=(k?.note?k.note+" \xB7 ":"")+(k?.time?k.time+" \xB7 ":"")+"all versions, as pictures; pick one to load it",X.hidden=g.length<2,ue.hidden=g.length<2,be&&(be.hidden=g.length<2),pt.hidden||gn()}let pt=Q("div",{class:"cv-verfly",hidden:!0,role:"listbox","aria-label":"Versions"});async function gn(){if(p?.versions){if(p.id==="live"&&Ri)try{let g=await fetch(ge("versions",ge(Ri)),{cache:"no-store"});g.ok&&(p.versions=await g.json())}catch{}pt.textContent="";for(let g of[...p.versions].reverse()){let R=Q("button",{type:"button",class:"cv-vcard",role:"option","aria-selected":String(g.v===S?.v),"data-tip":[g.note,g.time].filter(Boolean).join(" \xB7 "),onclick:()=>{dn(!1),g.v!==S?.v&&Mt(p.id,g.v)}},g.thumb?Q("img",{src:ge(g.thumb,b.base),alt:"",loading:"lazy",decoding:"async"}):Q("i",{class:"cv-vnone",text:"v"+g.v}),Q("b",{text:`v${g.v}`}),Q("span",{text:g.name||""}));pt.append(R)}}}function dn(g=pt.hidden){pt.hidden=!g,J?.setAttribute("aria-expanded",String(g)),bn(J,g),g&&gn().then(()=>pt.querySelector('[aria-selected="true"]')?.scrollIntoView({inline:"center",block:"nearest"}))}let Pn=g=>{if(!p?.versions)return;let R=p.versions,k=R.findIndex(q=>q.v===S.v)+g;k>=0&&k<R.length&&Mt(p.id,R[k].v)};async function es(){if(!M){l.compare(null);return}let g=I;if(p?.versions){let k=p.versions,q=k.findIndex(te=>te.v===S.v);g=q>0?await Je(ge(k[q-1].file,b.base)):null}let R=l.compare(g);K&&R&&(K.innerHTML=V0(K.textContent.split(" \xB7 changes")[0])+` \xB7 changes: <span class="add">${R.added} new or changed (green)</span>, <span class="del">${R.removed} as they were (red)</span>`),K&&(K.hidden=!R)}let ai=()=>{!ue||ue.hidden||(M=!M,bn(ue,M),es(),Qn())},Ri=null;function Ii(g){Ri=g;let R=new EventSource(g),k=0;return R.addEventListener("model",async q=>{let te=JSON.parse(q.data);k++;let ae=null;try{let ze=await fetch(ge("versions",ge(g)),{cache:"no-store"});ze.ok&&(ae=await ze.json())}catch{}if(Array.isArray(ae)&&ae.length&&t==="full")return E.delete(ge(te.file,ge(g))),b={models:[{id:"live",title:e.title||"",versions:ae}],base:ge(g)},f.hidden=!0,Mt("live",te.v);let Ae=await Je(ge(te.file));I=S,Ae.v=te.v,Ae.time=te.time,Ae.note=te.note||Ae.note;let we=l.selection.map(ze=>({...ze,n:l.items[ze.k]?.p.n}));xt(Ae,!!l.model),l.setSelection(we.filter(ze=>l.items[ze.k]?.p.n===ze.n).map(({n:ze,...Ft})=>Ft)),ue&&k>1&&(ue.hidden=!1,be&&(be.hidden=!1)),f.hidden=!0}),R.addEventListener("log",q=>{let te=JSON.parse(q.data);te.level==="error"&&(f.textContent=te.text,f.hidden=!1,ke())}),R.onerror=()=>{K&&!K.textContent.includes("(server stopped?)")&&(K.textContent+=" (server stopped?)",K.hidden=!1)},R}if(t==="full"){ue.onclick=ai,s.append(pt),pt.addEventListener("wheel",k=>{Math.abs(k.deltaY)>Math.abs(k.deltaX)&&pt.scrollWidth>pt.clientWidth&&(pt.scrollLeft+=k.deltaY,k.preventDefault())},{passive:!1}),document.addEventListener("pointerdown",k=>{!pt.hidden&&!pt.contains(k.target)&&!J.contains(k.target)&&dn(!1)},!0),_.showAll.onclick=Qi,_.expand.onclick=()=>{let k=!oa();for(let q of Gs())Vi(q,k);io()},Ue.oninput=()=>aa(Ue.value);let g=(k,q)=>{if(Te.classList.toggle("closed",!k),bn(_.parts,k),_.parts.setAttribute("aria-expanded",String(k)),q)try{localStorage.setItem("cadview.parts",k?"1":"0")}catch{}};_.parts.onclick=()=>g(Te.classList.contains("closed"),!0);let R=!1;try{R=localStorage.getItem("cadview.parts")==="1"}catch{}g(R&&n.clientWidth>760)}function Zt(g){if(g==="off")return l.section(null);g===l.state.axis?(l.flipCut(),l.faceCut()):l.section({axis:g})}let rn=null;function ci(g){if(t==="none"||Hn||/^(INPUT|TEXTAREA|SELECT)$/.test(g.target.tagName)||!n.contains(document.activeElement)&&document.activeElement!==document.body||g.key===" "&&g.target.tagName==="BUTTON")return;let R=g.key.length===1?g.key.toLowerCase():g.key,k=g.shiftKey,q=g.code,te=g.ctrlKey||g.metaKey,ae={ArrowLeft:[1,0],ArrowRight:[-1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[g.key],Ae;if(te){if(R==="z"||R==="y")return g.preventDefault(),xi(R==="y"||k);if(!ae)return;if(k){let we=s.clientHeight*.1;Ae=()=>l.pan(-ae[0]*we,-ae[1]*we)}else{let we=5*Math.PI/180;Ae=()=>l.turn(ae[0]*we,ae[1]*we)}}else if(g.altKey)Ae={KeyX:()=>Zt("x"),KeyY:()=>Zt("y"),KeyZ:()=>Zt("z"),KeyG:()=>l.ghostStep(),Digit0:()=>Zt("off")}[q];else if(k&&Df[q])Ae=()=>{l.section(null),l.view(Df[q])};else if(ae){let we=(k?90:15)*Math.PI/180;Ae=()=>l.turn(ae[0]*we,ae[1]*we)}else k?Ae={z:()=>l.zoom(.8),n:()=>l.snap(),y:Qi,t:ro,i:zf,s:()=>nn(),x:()=>ed(ve),v:()=>ed(Ve),"?":()=>he(),"{":()=>Pn(-1),"}":()=>Pn(1)}[R]:/^[1-9]$/.test(R)&&l.model?.views?.[+R-1]?Ae=()=>l.preset(+R-1):Ae={f:()=>l.fit(),n:ea,z:()=>l.zoom(1.25),w:()=>{l.zoomBox(!0),cn("Drag a box to zoom to (Esc to cancel)")},y:so,s:()=>Vf(),"[":()=>t==="full"&&Bs()," ":()=>{l.clearSelection(),O&&(U.length=0,Ci())},o:()=>l.setOrtho(!l.state.ortho),e:()=>l.setEdges(!l.state.edges),g:()=>l.setPhoto(!l.state.photo),c:()=>ai(),r:()=>Zn(),Enter:()=>{pe.hidden||nn()},PageUp:()=>Pn(-1),PageDown:()=>Pn(1),Escape:()=>{pt.hidden?l.zoomBoxArmed?l.zoomBox(!1):Le?le():me?T():tn?.busy?tn.cancel():C.hidden?pe.hidden?O&&U.length?(U.length=0,Ci()):O?Bs(!1):l.items.some(we=>we.see)?l.clearSeeThrough():l.clearSelection():Zn(!1):he(!1):dn(!1)},",":()=>l.roll(15*Math.PI/180),".":()=>l.roll(-15*Math.PI/180),"+":()=>l.zoom(.85),"=":()=>l.zoom(.85),"-":()=>l.zoom(1/.85),"?":()=>he()}[R];Ae&&(g.preventDefault(),Ae())}let Ws=()=>new Set(l.selection.map(g=>g.k));function so(){let g=Ws();if(!g.size)return cn("Select a part, face or edge first, then press Y");for(let R of g)l.items[R].on=l.under;In()}function ro(){let g=Ws();if(!g.size)return cn("Select a part, face or edge first, then press Shift+T");let R=![...g].every(k=>l.items[k].see);l.setSeeThrough([...g],R),l.clearSelection()}function zf(){if(l.items.some(R=>R.see))return l.clearSeeThrough();let g=Ws();if(!g.size)return cn("Select a part, face or edge first, then press Shift+I");l.setSeeThrough(l.items.filter(R=>l.shown(R)&&!g.has(R.k)).map(R=>R.k),!0)}function ed(g){if(!g)return;let R=g.firstChild;R.getAttribute("aria-pressed")!=="true"&&R.click()}let td=null;s.addEventListener("pointermove",g=>{td={x:g.clientX,y:g.clientY}});function Vf(){let g=s.getBoundingClientRect();l.emit("menu",td||{x:g.left+g.width/2,y:g.top+g.height/2})}window.addEventListener("keydown",ci);let nd=()=>l.theme();matchMedia("(prefers-color-scheme: dark)").addEventListener("change",nd),new MutationObserver(nd).observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme","class"]}),s.addEventListener("dragover",g=>{g.preventDefault(),s.classList.add("cv-drop")}),s.addEventListener("dragleave",()=>s.classList.remove("cv-drop")),s.addEventListener("drop",g=>{g.preventDefault(),s.classList.remove("cv-drop");let R=g.dataTransfer.files[0];R&&dt(R)});function xl(g){if(window.parent!==window)try{window.parent.postMessage({cadview:JSON.parse(JSON.stringify(g))},"*")}catch{}}let id=()=>Wh(l.selection.map(g=>l.entity(g)).filter(Boolean));window.addEventListener("message",async g=>{if(g.source!==window.parent||!g.data||!g.data.cadview)return;let R=g.data.cadview,k=te=>g.source.postMessage({cadview:{id:R.id,result:te}},g.origin==="null"?"*":g.origin),q={view:te=>et(te),section:te=>l.section(te),explode:te=>l.setExplode(te),edges:te=>l.setEdges(te),tangent:te=>l.setTangent(te),photo:te=>l.setPhoto(te),ortho:te=>l.setOrtho(te),only:te=>{l.only(te),In()},showAll:Qi,select:te=>l.select(te),getState:()=>l.getState(),setState:te=>l.setState(te),selection:()=>l.selection,measure:()=>id().rows,snapshot:async te=>{let ae=await Ko(l,te||{});return{width:ae.width,height:ae.height,pxPerUnit:ae.pxPerUnit,png:await ae.blob.arrayBuffer(),ids:ae.ids&&ae.ids.buffer}}};if(q[R.do])try{k(await q[R.do](R.arg))}catch(te){k({error:te.message})}}),l.theme();let yl={viewer:l,cube:ot,undoVis:xi,open:dt,live:Ii,snapshot:g=>Ko(l,g),show:Mt,toggleShot:Zn,applyView:et,measure:id,sketchMode:nn,sketch:null};if(e.src?dt(e.src).then(()=>{e.live&&Ii(e.live)}):e.live?Ii(e.live):e.sketch||L(t==="full"?"Drop a .cvz, .json or .stl file here, or open the page with ?src=model.cvz":"No model given"),e.sketch&&e.sketchpad){let[g,R]=e.sketch.split("/");g&&R&&nn(g,R)}return yl}function Nf(){if(document.getElementById("cv-style"))return;let n=document.createElement("style");n.id="cv-style",n.textContent=ad,document.head.append(n)}var Ff="http://127.0.0.1:8779",ml=n=>n!=null&&n!=="0"&&n!=="false";function Of(n){return{src:n("src"),ui:n("ui")||void 0,view:n("view")||void 0,title:n("title")||void 0,model:n("model")||void 0,live:n("live")||void 0,edges:n("edges")===null?void 0:ml(n("edges")),tangent:ml(n("tangent")),wheel:n("wheel")||void 0,maxMB:n("max-mb")===null?void 0:+n("max-mb"),hover:n("hover")===null?void 0:ml(n("hover")),mode:n("mode")||void 0,sketchpad:/^(1|on|true)$/.test(n("sketchpad")||"")?Ff:n("sketchpad")||void 0,sketch:n("sketch")||void 0}}function Bf(n,e){let t=e&&/^(127\.0\.0\.1|localhost|\[::1\])$/.test(location.hostname),i=n.sketchpad&&n.sketchpad!=="0",s=n.mode==="public"||n.sketchpad==="0"?"public":n.mode==="internal"||i||t?"internal":"public",r=s!=="internal"?void 0:i?n.sketchpad:n.sketch&&t?location.origin:Ff;return{...n,mode:s,sketchpad:r}}typeof customElements<"u"&&!customElements.get("cad-view")&&customElements.define("cad-view",class extends HTMLElement{connectedCallback(){if(this.app)return;Nf(),this.style.display||(this.style.display="flex"),!this.style.height&&!this.getAttribute("height")&&(this.style.height="420px");let n=Of(e=>this.getAttribute(e));n.src&&(n.src=new URL(n.src,document.baseURI).href),this.app=Qh(this,{...Bf(n,!1),ui:n.ui||"min",wheel:n.wheel||"ctrl",maxMB:n.maxMB??15})}});var Uf=()=>{let n=document.getElementById("cadview");if(!n||n.app)return;Nf();let e=new URLSearchParams(location.search),t=Of(s=>e.get(s));!t.src&&n.dataset.src&&(t.src=n.dataset.src);let i=!0;try{i=window.top!==window}catch{}n.app=Qh(n,{...Bf(t,!0),hash:!i||ml(e.get("hash"))}),window.cadview=n.app};typeof document<"u"&&(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Uf):Uf());export{ll as bytesOf,qh as createViewer,Qh as mountApp,hl as parse,Ko as snapshot};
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

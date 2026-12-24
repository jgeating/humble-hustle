var Bf=Object.defineProperty;var zf=(i,e)=>{for(var t in e)Bf(i,t,{get:e[t],enumerable:!0})};var nd=`/* The viewer's look. Colours are the site's (humblehustle.dev): light and dark follow <html data-theme> or the system,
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
.cv-side { position: absolute; left: 10px; top: 56px; z-index: 5; width: min(310px, calc(100% - 20px)); max-height: calc(100% - 56px - 86px); box-sizing: border-box; background: var(--cv-panel); border: 1px solid var(--cv-line); border-radius: 10px; box-shadow: 0 6px 22px rgb(0 0 0 / .14); display: flex; flex-direction: column; min-height: 0; overflow: hidden; }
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
.cv-tools.cv-open { z-index: 8; }   /* an open menu lies over the view cube, the measurements and the messages */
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
`;var Nh={};zf(Nh,{ACESFilmicToneMapping:()=>qr,AlwaysStencilFunc:()=>Qs,BackSide:()=>pn,Box3:()=>vn,BufferAttribute:()=>jt,BufferGeometry:()=>xn,Color:()=>yt,ColorManagement:()=>kt,DecrementWrapStencilOp:()=>zo,DirectionalLight:()=>Is,DoubleSide:()=>Pn,EdgesGeometry:()=>er,Float32BufferAttribute:()=>tn,FloatType:()=>Mi,FrontSide:()=>ai,Group:()=>En,HemisphereLight:()=>sr,IncrementWrapStencilOp:()=>Bo,LineBasicMaterial:()=>Gr,LineMaterial:()=>Us,LineSegments:()=>So,LineSegments2:()=>us,LineSegmentsGeometry:()=>qi,LinearSRGBColorSpace:()=>yi,Matrix4:()=>Lt,Mesh:()=>Jt,MeshBasicMaterial:()=>bi,MeshDepthMaterial:()=>Wr,MeshNormalMaterial:()=>Ao,MeshPhysicalMaterial:()=>nr,MeshStandardMaterial:()=>As,NoToneMapping:()=>hi,NotEqualStencilFunc:()=>Vo,OrthographicCamera:()=>ls,PCFSoftShadowMap:()=>Xr,PMREMGenerator:()=>Ds,PerspectiveCamera:()=>Sn,Plane:()=>jn,PlaneGeometry:()=>Ni,Quaternion:()=>Xn,Raycaster:()=>rr,ReplaceStencilOp:()=>lr,SRGBColorSpace:()=>Rn,Scene:()=>Ts,SphereGeometry:()=>tr,Triangle:()=>oi,Vector2:()=>Ct,Vector3:()=>Y,WebGLRenderTarget:()=>_i,WebGLRenderer:()=>jr});var sc="171";var Pd=0,ql=1,Ld=2;var $l=1,Xr=2,Wi=3,ai=0,pn=1,Pn=2,hs=0,Js=1,Yl=2,Zl=3,Jl=4,kd=5,Es=100,Dd=101,Ud=102,Nd=103,Fd=104,Od=200,Bd=201,zd=202,Vd=203,La=204,ka=205,Hd=206,Gd=207,Wd=208,Xd=209,qd=210,$d=211,Yd=212,Zd=213,Jd=214,rc=0,oc=1,ac=2,Ks=3,cc=4,lc=5,hc=6,dc=7,Kl=0,Kd=1,jd=2,hi=0,Qd=1,eu=2,tu=3,qr=4,nu=5,iu=6,su=7;var jl=300,or=301,ar=302,uc=303,fc=304,Lo=306,Da=1e3,Ss=1001,Ua=1002,xi=1003,ru=1004;var ko=1005;var Li=1006,pc=1007;var Ls=1008;var Xi=1009,Ql=1010,eh=1011,$r=1012,mc=1013,ks=1014,Mi=1015,Yr=1016,gc=1017,vc=1018,cr=1020,th=35902,nh=1021,ih=1022,Si=1023,sh=1024,rh=1025,Zs=1026,js=1027,oh=1028,xc=1029,ah=1030,yc=1031;var _c=1033,Do=33776,Uo=33777,No=33778,Fo=33779,bc=35840,wc=35841,Mc=35842,Sc=35843,Ec=36196,Tc=37492,Ac=37496,Cc=37808,Rc=37809,Ic=37810,Pc=37811,Lc=37812,kc=37813,Dc=37814,Uc=37815,Nc=37816,Fc=37817,Oc=37818,Bc=37819,zc=37820,Vc=37821,Oo=36492,Hc=36494,Gc=36495,ch=36283,Wc=36284,Xc=36285,qc=36286;var po=2300,Na=2301,Pa=2302,Bl=2400,zl=2401,Vl=2402;var ou=3200,au=3201;var $c=0,cu=1,ds="",Rn="srgb",yi="srgb-linear",mo="linear",qt="srgb";var Ys=7680,lr=7681;var Bo=34055,zo=34056;var Vo=517;var Qs=519,lu=512,hu=513,du=514,lh=515,uu=516,fu=517,pu=518,mu=519,Fa=35044;var hh="300 es",Hi=2e3,go=2001,cs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],id=1234567,Nr=Math.PI/180,Or=180/Math.PI;function os(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zn[i&255]+zn[i>>8&255]+zn[i>>16&255]+zn[i>>24&255]+"-"+zn[e&255]+zn[e>>8&255]+"-"+zn[e>>16&15|64]+zn[e>>24&255]+"-"+zn[t&63|128]+zn[t>>8&255]+"-"+zn[t>>16&255]+zn[t>>24&255]+zn[n&255]+zn[n>>8&255]+zn[n>>16&255]+zn[n>>24&255]).toLowerCase()}function Pt(i,e,t){return Math.max(e,Math.min(t,i))}function dh(i,e){return(i%e+e)%e}function Hf(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Gf(i,e,t){return i!==e?(t-i)/(e-i):0}function fo(i,e,t){return(1-t)*i+t*e}function Wf(i,e,t,n){return fo(i,e,1-Math.exp(-t*n))}function Xf(i,e=1){return e-Math.abs(dh(i,e*2)-e)}function qf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function $f(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Yf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Zf(i,e){return i+Math.random()*(e-i)}function Jf(i){return i*(.5-Math.random())}function Kf(i){i!==void 0&&(id=i);let e=id+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function jf(i){return i*Nr}function Qf(i){return i*Or}function ep(i){return(i&i-1)===0&&i!==0}function tp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function np(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ip(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),h=r((e+n)/2),u=o((e+n)/2),d=r((e-n)/2),f=o((e-n)/2),m=r((n-e)/2),l=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*d,c*f,a*h);break;case"YZY":i.set(c*f,a*u,c*d,a*h);break;case"ZXZ":i.set(c*d,c*f,a*u,a*h);break;case"XZX":i.set(a*u,c*l,c*m,a*h);break;case"YXY":i.set(c*m,a*u,c*l,a*h);break;case"ZYZ":i.set(c*l,c*m,a*u,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Pi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Xt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var uh={DEG2RAD:Nr,RAD2DEG:Or,generateUUID:os,clamp:Pt,euclideanModulo:dh,mapLinear:Hf,inverseLerp:Gf,lerp:fo,damp:Wf,pingpong:Xf,smoothstep:qf,smootherstep:$f,randInt:Yf,randFloat:Zf,randFloatSpread:Jf,seededRandom:Kf,degToRad:jf,radToDeg:Qf,isPowerOfTwo:ep,ceilPowerOfTwo:tp,floorPowerOfTwo:np,setQuaternionFromProperEuler:ip,normalize:Xt,denormalize:Pi},Ct=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bt=class i{constructor(e,t,n,s,r,o,a,c,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,h)}set(e,t,n,s,r,o,a,c,h){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],h=n[1],u=n[4],d=n[7],f=n[2],m=n[5],l=n[8],w=s[0],v=s[3],p=s[6],S=s[1],R=s[4],M=s[7],O=s[2],D=s[5],N=s[8];return r[0]=o*w+a*S+c*O,r[3]=o*v+a*R+c*D,r[6]=o*p+a*M+c*N,r[1]=h*w+u*S+d*O,r[4]=h*v+u*R+d*D,r[7]=h*p+u*M+d*N,r[2]=f*w+m*S+l*O,r[5]=f*v+m*R+l*D,r[8]=f*p+m*M+l*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],h=e[7],u=e[8];return t*o*u-t*a*h-n*r*u+n*a*c+s*r*h-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],h=e[7],u=e[8],d=u*o-a*h,f=a*c-u*r,m=h*r-o*c,l=t*d+n*f+s*m;if(l===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/l;return e[0]=d*w,e[1]=(s*h-u*n)*w,e[2]=(a*n-s*o)*w,e[3]=f*w,e[4]=(u*t-s*c)*w,e[5]=(s*r-a*t)*w,e[6]=m*w,e[7]=(n*c-h*t)*w,e[8]=(o*t-n*r)*w,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*o+h*a)+o+e,-s*h,s*c,-s*(-h*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(gl.makeScale(e,t)),this}rotate(e){return this.premultiply(gl.makeRotation(-e)),this}translate(e,t){return this.premultiply(gl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gl=new bt;function fh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function vo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gu(){let i=vo("canvas");return i.style.display="block",i}var sd={};function hr(i){i in sd||(sd[i]=!0,console.warn(i))}function vu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function xu(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function yu(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var rd=new bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),od=new bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sp(){let i={enabled:!0,workingColorSpace:yi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===qt&&(s.r=as(s.r),s.g=as(s.g),s.b=as(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===qt&&(s.r=Fr(s.r),s.g=Fr(s.g),s.b=Fr(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ds?mo:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[yi]:{primaries:e,whitePoint:n,transfer:mo,toXYZ:rd,fromXYZ:od,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rn},outputColorSpaceConfig:{drawingBufferColorSpace:Rn}},[Rn]:{primaries:e,whitePoint:n,transfer:qt,toXYZ:rd,fromXYZ:od,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rn}}}),i}var kt=sp();function as(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Sr,Oa=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Sr===void 0&&(Sr=vo("canvas")),Sr.width=e.width,Sr.height=e.height;let n=Sr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Sr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=vo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=as(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(as(t[n]/255)*255):t[n]=as(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},rp=0,xo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=os(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(vl(s[o].image)):r.push(vl(s[o]))}else r=vl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function vl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Oa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var op=0,ci=class i extends cs{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ss,s=Ss,r=Li,o=Ls,a=Si,c=Xi,h=i.DEFAULT_ANISOTROPY,u=ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=os(),this.name="",this.source=new xo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==jl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Da:e.x=e.x-Math.floor(e.x);break;case Ss:e.x=e.x<0?0:1;break;case Ua:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Da:e.y=e.y-Math.floor(e.y);break;case Ss:e.y=e.y<0?0:1;break;case Ua:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ci.DEFAULT_IMAGE=null;ci.DEFAULT_MAPPING=jl;ci.DEFAULT_ANISOTROPY=1;var $t=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,h=c[0],u=c[4],d=c[8],f=c[1],m=c[5],l=c[9],w=c[2],v=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(d-w)<.01&&Math.abs(l-v)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+w)<.1&&Math.abs(l+v)<.1&&Math.abs(h+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(h+1)/2,M=(m+1)/2,O=(p+1)/2,D=(u+f)/4,N=(d+w)/4,U=(l+v)/4;return R>M&&R>O?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=D/n,r=N/n):M>O?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=D/s,r=U/s):O<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(O),n=N/r,s=U/r),this.set(n,s,r,t),this}let S=Math.sqrt((v-l)*(v-l)+(d-w)*(d-w)+(f-u)*(f-u));return Math.abs(S)<.001&&(S=1),this.x=(v-l)/S,this.y=(d-w)/S,this.z=(f-u)/S,this.w=Math.acos((h+m+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this.w=Pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this.w=Pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ba=class extends cs{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new $t(0,0,e,t),this.scissorTest=!1,this.viewport=new $t(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Li,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new ci(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new xo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},_i=class extends Ba{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},yo=class extends ci{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xi,this.minFilter=xi,this.wrapR=Ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var za=class extends ci{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xi,this.minFilter=xi,this.wrapR=Ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],h=n[s+1],u=n[s+2],d=n[s+3],f=r[o+0],m=r[o+1],l=r[o+2],w=r[o+3];if(a===0){e[t+0]=c,e[t+1]=h,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=m,e[t+2]=l,e[t+3]=w;return}if(d!==w||c!==f||h!==m||u!==l){let v=1-a,p=c*f+h*m+u*l+d*w,S=p>=0?1:-1,R=1-p*p;if(R>Number.EPSILON){let O=Math.sqrt(R),D=Math.atan2(O,p*S);v=Math.sin(v*D)/O,a=Math.sin(a*D)/O}let M=a*S;if(c=c*v+f*M,h=h*v+m*M,u=u*v+l*M,d=d*v+w*M,v===1-a){let O=1/Math.sqrt(c*c+h*h+u*u+d*d);c*=O,h*=O,u*=O,d*=O}}e[t]=c,e[t+1]=h,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o],f=r[o+1],m=r[o+2],l=r[o+3];return e[t]=a*l+u*d+c*m-h*f,e[t+1]=c*l+u*f+h*d-a*m,e[t+2]=h*l+u*m+a*f-c*d,e[t+3]=u*l-a*d-c*f-h*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,h=a(n/2),u=a(s/2),d=a(r/2),f=c(n/2),m=c(s/2),l=c(r/2);switch(o){case"XYZ":this._x=f*u*d+h*m*l,this._y=h*m*d-f*u*l,this._z=h*u*l+f*m*d,this._w=h*u*d-f*m*l;break;case"YXZ":this._x=f*u*d+h*m*l,this._y=h*m*d-f*u*l,this._z=h*u*l-f*m*d,this._w=h*u*d+f*m*l;break;case"ZXY":this._x=f*u*d-h*m*l,this._y=h*m*d+f*u*l,this._z=h*u*l+f*m*d,this._w=h*u*d-f*m*l;break;case"ZYX":this._x=f*u*d-h*m*l,this._y=h*m*d+f*u*l,this._z=h*u*l-f*m*d,this._w=h*u*d+f*m*l;break;case"YZX":this._x=f*u*d+h*m*l,this._y=h*m*d+f*u*l,this._z=h*u*l-f*m*d,this._w=h*u*d-f*m*l;break;case"XZY":this._x=f*u*d-h*m*l,this._y=h*m*d-f*u*l,this._z=h*u*l+f*m*d,this._w=h*u*d+f*m*l;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],h=t[2],u=t[6],d=t[10],f=n+a+d;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-h)*m,this._z=(o-s)*m}else if(n>a&&n>d){let m=2*Math.sqrt(1+n-a-d);this._w=(u-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+h)/m}else if(a>d){let m=2*Math.sqrt(1+a-n-d);this._w=(r-h)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+d-n-a);this._w=(o-s)/m,this._x=(r+h)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,h=t._z,u=t._w;return this._x=n*u+o*a+s*h-r*c,this._y=s*u+o*c+r*a-n*h,this._z=r*u+o*h+n*c-s*a,this._w=o*u-n*a-s*c-r*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let h=Math.sqrt(c),u=Math.atan2(h,a),d=Math.sin((1-t)*u)/h,f=Math.sin(t*u)/h;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ad.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ad.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,h=2*(o*s-a*n),u=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+c*h+o*d-a*u,this.y=n+c*u+a*h-r*d,this.z=s+c*d+r*u-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xl.copy(this).projectOnVector(e),this.sub(xl)}reflect(e){return this.sub(xl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xl=new Y,ad=new Xn,vn=class{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ci):Ci.fromBufferAttribute(r,o),Ci.applyMatrix4(e.matrixWorld),this.expandByPoint(Ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),aa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),aa.copy(n.boundingBox)),aa.applyMatrix4(e.matrixWorld),this.union(aa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ci),Ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ao),ca.subVectors(this.max,ao),Er.subVectors(e.a,ao),Tr.subVectors(e.b,ao),Ar.subVectors(e.c,ao),xs.subVectors(Tr,Er),ys.subVectors(Ar,Tr),Ws.subVectors(Er,Ar);let t=[0,-xs.z,xs.y,0,-ys.z,ys.y,0,-Ws.z,Ws.y,xs.z,0,-xs.x,ys.z,0,-ys.x,Ws.z,0,-Ws.x,-xs.y,xs.x,0,-ys.y,ys.x,0,-Ws.y,Ws.x,0];return!yl(t,Er,Tr,Ar,ca)||(t=[1,0,0,0,1,0,0,0,1],!yl(t,Er,Tr,Ar,ca))?!1:(la.crossVectors(xs,ys),t=[la.x,la.y,la.z],yl(t,Er,Tr,Ar,ca))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ts),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ts=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Ci=new Y,aa=new vn,Er=new Y,Tr=new Y,Ar=new Y,xs=new Y,ys=new Y,Ws=new Y,ao=new Y,ca=new Y,la=new Y,Xs=new Y;function yl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Xs.fromArray(i,r);let a=s.x*Math.abs(Xs.x)+s.y*Math.abs(Xs.y)+s.z*Math.abs(Xs.z),c=e.dot(Xs),h=t.dot(Xs),u=n.dot(Xs);if(Math.max(-Math.max(c,h,u),Math.min(c,h,u))>a)return!1}return!0}var ap=new vn,co=new Y,_l=new Y,ki=class{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ap.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;co.subVectors(e,this.center);let t=co.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(co,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_l.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(co.copy(e.center).add(_l)),this.expandByPoint(co.copy(e.center).sub(_l))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ns=new Y,bl=new Y,ha=new Y,_s=new Y,wl=new Y,da=new Y,Ml=new Y,Br=class{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ns)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ns.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ns.copy(this.origin).addScaledVector(this.direction,t),ns.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){bl.copy(e).add(t).multiplyScalar(.5),ha.copy(t).sub(e).normalize(),_s.copy(this.origin).sub(bl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ha),a=_s.dot(this.direction),c=-_s.dot(ha),h=_s.lengthSq(),u=Math.abs(1-o*o),d,f,m,l;if(u>0)if(d=o*c-a,f=o*a-c,l=r*u,d>=0)if(f>=-l)if(f<=l){let w=1/u;d*=w,f*=w,m=d*(d+o*f+2*a)+f*(o*d+f+2*c)+h}else f=r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*c)+h;else f=-r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*c)+h;else f<=-l?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-c),r),m=-d*d+f*(f+2*c)+h):f<=l?(d=0,f=Math.min(Math.max(-r,-c),r),m=f*(f+2*c)+h):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-c),r),m=-d*d+f*(f+2*c)+h);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(bl).addScaledVector(ha,f),m}intersectSphere(e,t){ns.subVectors(e.center,this.origin);let n=ns.dot(this.direction),s=ns.dot(ns)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,h=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return h>=0?(n=(e.min.x-f.x)*h,s=(e.max.x-f.x)*h):(n=(e.max.x-f.x)*h,s=(e.min.x-f.x)*h),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-f.z)*d,c=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,c=(e.min.z-f.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ns)!==null}intersectTriangle(e,t,n,s,r){wl.subVectors(t,e),da.subVectors(n,e),Ml.crossVectors(wl,da);let o=this.direction.dot(Ml),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;_s.subVectors(this.origin,e);let c=a*this.direction.dot(da.crossVectors(_s,da));if(c<0)return null;let h=a*this.direction.dot(wl.cross(_s));if(h<0||c+h>o)return null;let u=-a*_s.dot(Ml);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Lt=class i{constructor(e,t,n,s,r,o,a,c,h,u,d,f,m,l,w,v){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,h,u,d,f,m,l,w,v)}set(e,t,n,s,r,o,a,c,h,u,d,f,m,l,w,v){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=h,p[6]=u,p[10]=d,p[14]=f,p[3]=m,p[7]=l,p[11]=w,p[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Cr.setFromMatrixColumn(e,0).length(),r=1/Cr.setFromMatrixColumn(e,1).length(),o=1/Cr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),h=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=o*u,m=o*d,l=a*u,w=a*d;t[0]=c*u,t[4]=-c*d,t[8]=h,t[1]=m+l*h,t[5]=f-w*h,t[9]=-a*c,t[2]=w-f*h,t[6]=l+m*h,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,m=c*d,l=h*u,w=h*d;t[0]=f+w*a,t[4]=l*a-m,t[8]=o*h,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=m*a-l,t[6]=w+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,m=c*d,l=h*u,w=h*d;t[0]=f-w*a,t[4]=-o*d,t[8]=l+m*a,t[1]=m+l*a,t[5]=o*u,t[9]=w-f*a,t[2]=-o*h,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,m=o*d,l=a*u,w=a*d;t[0]=c*u,t[4]=l*h-m,t[8]=f*h+w,t[1]=c*d,t[5]=w*h+f,t[9]=m*h-l,t[2]=-h,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,m=o*h,l=a*c,w=a*h;t[0]=c*u,t[4]=w-f*d,t[8]=l*d+m,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-h*u,t[6]=m*d+l,t[10]=f-w*d}else if(e.order==="XZY"){let f=o*c,m=o*h,l=a*c,w=a*h;t[0]=c*u,t[4]=-d,t[8]=h*u,t[1]=f*d+w,t[5]=o*u,t[9]=m*d-l,t[2]=l*d-m,t[6]=a*u,t[10]=w*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cp,e,lp)}lookAt(e,t,n){let s=this.elements;return si.subVectors(e,t),si.lengthSq()===0&&(si.z=1),si.normalize(),bs.crossVectors(n,si),bs.lengthSq()===0&&(Math.abs(n.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),bs.crossVectors(n,si)),bs.normalize(),ua.crossVectors(si,bs),s[0]=bs.x,s[4]=ua.x,s[8]=si.x,s[1]=bs.y,s[5]=ua.y,s[9]=si.y,s[2]=bs.z,s[6]=ua.z,s[10]=si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],h=n[12],u=n[1],d=n[5],f=n[9],m=n[13],l=n[2],w=n[6],v=n[10],p=n[14],S=n[3],R=n[7],M=n[11],O=n[15],D=s[0],N=s[4],U=s[8],T=s[12],_=s[1],F=s[5],G=s[9],W=s[13],Z=s[2],te=s[6],j=s[10],ue=s[14],J=s[3],Re=s[7],Me=s[11],Ge=s[15];return r[0]=o*D+a*_+c*Z+h*J,r[4]=o*N+a*F+c*te+h*Re,r[8]=o*U+a*G+c*j+h*Me,r[12]=o*T+a*W+c*ue+h*Ge,r[1]=u*D+d*_+f*Z+m*J,r[5]=u*N+d*F+f*te+m*Re,r[9]=u*U+d*G+f*j+m*Me,r[13]=u*T+d*W+f*ue+m*Ge,r[2]=l*D+w*_+v*Z+p*J,r[6]=l*N+w*F+v*te+p*Re,r[10]=l*U+w*G+v*j+p*Me,r[14]=l*T+w*W+v*ue+p*Ge,r[3]=S*D+R*_+M*Z+O*J,r[7]=S*N+R*F+M*te+O*Re,r[11]=S*U+R*G+M*j+O*Me,r[15]=S*T+R*W+M*ue+O*Ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],h=e[13],u=e[2],d=e[6],f=e[10],m=e[14],l=e[3],w=e[7],v=e[11],p=e[15];return l*(+r*c*d-s*h*d-r*a*f+n*h*f+s*a*m-n*c*m)+w*(+t*c*m-t*h*f+r*o*f-s*o*m+s*h*u-r*c*u)+v*(+t*h*d-t*a*m-r*o*d+n*o*m+r*a*u-n*h*u)+p*(-s*a*u-t*c*d+t*a*f+s*o*d-n*o*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],h=e[7],u=e[8],d=e[9],f=e[10],m=e[11],l=e[12],w=e[13],v=e[14],p=e[15],S=d*v*h-w*f*h+w*c*m-a*v*m-d*c*p+a*f*p,R=l*f*h-u*v*h-l*c*m+o*v*m+u*c*p-o*f*p,M=u*w*h-l*d*h+l*a*m-o*w*m-u*a*p+o*d*p,O=l*d*c-u*w*c-l*a*f+o*w*f+u*a*v-o*d*v,D=t*S+n*R+s*M+r*O;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/D;return e[0]=S*N,e[1]=(w*f*r-d*v*r-w*s*m+n*v*m+d*s*p-n*f*p)*N,e[2]=(a*v*r-w*c*r+w*s*h-n*v*h-a*s*p+n*c*p)*N,e[3]=(d*c*r-a*f*r-d*s*h+n*f*h+a*s*m-n*c*m)*N,e[4]=R*N,e[5]=(u*v*r-l*f*r+l*s*m-t*v*m-u*s*p+t*f*p)*N,e[6]=(l*c*r-o*v*r-l*s*h+t*v*h+o*s*p-t*c*p)*N,e[7]=(o*f*r-u*c*r+u*s*h-t*f*h-o*s*m+t*c*m)*N,e[8]=M*N,e[9]=(l*d*r-u*w*r-l*n*m+t*w*m+u*n*p-t*d*p)*N,e[10]=(o*w*r-l*a*r+l*n*h-t*w*h-o*n*p+t*a*p)*N,e[11]=(u*a*r-o*d*r-u*n*h+t*d*h+o*n*m-t*a*m)*N,e[12]=O*N,e[13]=(u*w*s-l*d*s+l*n*f-t*w*f-u*n*v+t*d*v)*N,e[14]=(l*a*s-o*w*s-l*n*c+t*w*c+o*n*v-t*a*v)*N,e[15]=(o*d*s-u*a*s+u*n*c-t*d*c-o*n*f+t*a*f)*N,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,h=r*o,u=r*a;return this.set(h*o+n,h*a-s*c,h*c+s*a,0,h*a+s*c,u*a+n,u*c-s*o,0,h*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,h=r+r,u=o+o,d=a+a,f=r*h,m=r*u,l=r*d,w=o*u,v=o*d,p=a*d,S=c*h,R=c*u,M=c*d,O=n.x,D=n.y,N=n.z;return s[0]=(1-(w+p))*O,s[1]=(m+M)*O,s[2]=(l-R)*O,s[3]=0,s[4]=(m-M)*D,s[5]=(1-(f+p))*D,s[6]=(v+S)*D,s[7]=0,s[8]=(l+R)*N,s[9]=(v-S)*N,s[10]=(1-(f+w))*N,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Cr.set(s[0],s[1],s[2]).length(),o=Cr.set(s[4],s[5],s[6]).length(),a=Cr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Ri.copy(this);let h=1/r,u=1/o,d=1/a;return Ri.elements[0]*=h,Ri.elements[1]*=h,Ri.elements[2]*=h,Ri.elements[4]*=u,Ri.elements[5]*=u,Ri.elements[6]*=u,Ri.elements[8]*=d,Ri.elements[9]*=d,Ri.elements[10]*=d,t.setFromRotationMatrix(Ri),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Hi){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),m,l;if(a===Hi)m=-(o+r)/(o-r),l=-2*o*r/(o-r);else if(a===go)m=-o/(o-r),l=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=l,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Hi){let c=this.elements,h=1/(t-e),u=1/(n-s),d=1/(o-r),f=(t+e)*h,m=(n+s)*u,l,w;if(a===Hi)l=(o+r)*d,w=-2*d;else if(a===go)l=r*d,w=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=w,c[14]=-l,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Cr=new Y,Ri=new Lt,cp=new Y(0,0,0),lp=new Y(1,1,1),bs=new Y,ua=new Y,si=new Y,cd=new Lt,ld=new Xn,Di=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],h=s[5],u=s[9],d=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Pt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Pt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ld.setFromEuler(this),this.setFromQuaternion(ld,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Di.DEFAULT_ORDER="XYZ";var zr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},hp=0,hd=new Y,Rr=new Xn,is=new Lt,fa=new Y,lo=new Y,dp=new Y,up=new Xn,dd=new Y(1,0,0),ud=new Y(0,1,0),fd=new Y(0,0,1),pd={type:"added"},fp={type:"removed"},Ir={type:"childadded",child:null},Sl={type:"childremoved",child:null},In=class i extends cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new Y,t=new Di,n=new Xn,s=new Y(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Lt},normalMatrix:{value:new bt}}),this.matrix=new Lt,this.matrixWorld=new Lt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Rr.setFromAxisAngle(e,t),this.quaternion.multiply(Rr),this}rotateOnWorldAxis(e,t){return Rr.setFromAxisAngle(e,t),this.quaternion.premultiply(Rr),this}rotateX(e){return this.rotateOnAxis(dd,e)}rotateY(e){return this.rotateOnAxis(ud,e)}rotateZ(e){return this.rotateOnAxis(fd,e)}translateOnAxis(e,t){return hd.copy(e).applyQuaternion(this.quaternion),this.position.add(hd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(dd,e)}translateY(e){return this.translateOnAxis(ud,e)}translateZ(e){return this.translateOnAxis(fd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(is.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?fa.copy(e):fa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?is.lookAt(lo,fa,this.up):is.lookAt(fa,lo,this.up),this.quaternion.setFromRotationMatrix(is),s&&(is.extractRotation(s.matrixWorld),Rr.setFromRotationMatrix(is),this.quaternion.premultiply(Rr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pd),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fp),Sl.child=e,this.dispatchEvent(Sl),Sl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),is.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),is.multiply(e.parent.matrixWorld)),e.applyMatrix4(is),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pd),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,e,dp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,up,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let h=0,u=c.length;h<u;h++){let d=c[h];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),h=o(e.textures),u=o(e.images),d=o(e.shapes),f=o(e.skeletons),m=o(e.animations),l=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),l.length>0&&(n.nodes=l)}return n.object=s,n;function o(a){let c=[];for(let h in a){let u=a[h];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};In.DEFAULT_UP=new Y(0,1,0);In.DEFAULT_MATRIX_AUTO_UPDATE=!0;In.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ii=new Y,ss=new Y,El=new Y,rs=new Y,Pr=new Y,Lr=new Y,md=new Y,Tl=new Y,Al=new Y,Cl=new Y,Rl=new $t,Il=new $t,Pl=new $t,oi=class i{constructor(e=new Y,t=new Y,n=new Y){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ii.subVectors(e,t),s.cross(Ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ii.subVectors(s,t),ss.subVectors(n,t),El.subVectors(e,t);let o=Ii.dot(Ii),a=Ii.dot(ss),c=Ii.dot(El),h=ss.dot(ss),u=ss.dot(El),d=o*h-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,m=(h*c-a*u)*f,l=(o*u-a*c)*f;return r.set(1-m-l,l,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,rs)===null?!1:rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,rs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,rs.x),c.addScaledVector(o,rs.y),c.addScaledVector(a,rs.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Rl.setScalar(0),Il.setScalar(0),Pl.setScalar(0),Rl.fromBufferAttribute(e,t),Il.fromBufferAttribute(e,n),Pl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Rl,r.x),o.addScaledVector(Il,r.y),o.addScaledVector(Pl,r.z),o}static isFrontFacing(e,t,n,s){return Ii.subVectors(n,t),ss.subVectors(e,t),Ii.cross(ss).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ii.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),Ii.cross(ss).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Pr.subVectors(s,n),Lr.subVectors(r,n),Tl.subVectors(e,n);let c=Pr.dot(Tl),h=Lr.dot(Tl);if(c<=0&&h<=0)return t.copy(n);Al.subVectors(e,s);let u=Pr.dot(Al),d=Lr.dot(Al);if(u>=0&&d<=u)return t.copy(s);let f=c*d-u*h;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Pr,o);Cl.subVectors(e,r);let m=Pr.dot(Cl),l=Lr.dot(Cl);if(l>=0&&m<=l)return t.copy(r);let w=m*h-c*l;if(w<=0&&h>=0&&l<=0)return a=h/(h-l),t.copy(n).addScaledVector(Lr,a);let v=u*l-m*d;if(v<=0&&d-u>=0&&m-l>=0)return md.subVectors(r,s),a=(d-u)/(d-u+(m-l)),t.copy(s).addScaledVector(md,a);let p=1/(v+w+f);return o=w*p,a=f*p,t.copy(n).addScaledVector(Pr,o).addScaledVector(Lr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_u={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ws={h:0,s:0,l:0},pa={h:0,s:0,l:0};function Ll(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var yt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,kt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=kt.workingColorSpace){return this.r=e,this.g=t,this.b=n,kt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=kt.workingColorSpace){if(e=dh(e,1),t=Pt(t,0,1),n=Pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ll(o,r,e+1/3),this.g=Ll(o,r,e),this.b=Ll(o,r,e-1/3)}return kt.toWorkingColorSpace(this,s),this}setStyle(e,t=Rn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rn){let n=_u[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=as(e.r),this.g=as(e.g),this.b=as(e.b),this}copyLinearToSRGB(e){return this.r=Fr(e.r),this.g=Fr(e.g),this.b=Fr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rn){return kt.fromWorkingColorSpace(Vn.copy(this),e),Math.round(Pt(Vn.r*255,0,255))*65536+Math.round(Pt(Vn.g*255,0,255))*256+Math.round(Pt(Vn.b*255,0,255))}getHexString(e=Rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=kt.workingColorSpace){kt.fromWorkingColorSpace(Vn.copy(this),t);let n=Vn.r,s=Vn.g,r=Vn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,h,u=(a+o)/2;if(a===o)c=0,h=0;else{let d=o-a;switch(h=u<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=h,e.l=u,e}getRGB(e,t=kt.workingColorSpace){return kt.fromWorkingColorSpace(Vn.copy(this),t),e.r=Vn.r,e.g=Vn.g,e.b=Vn.b,e}getStyle(e=Rn){kt.fromWorkingColorSpace(Vn.copy(this),e);let t=Vn.r,n=Vn.g,s=Vn.b;return e!==Rn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ws),this.setHSL(ws.h+e,ws.s+t,ws.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ws),e.getHSL(pa);let n=fo(ws.h,pa.h,t),s=fo(ws.s,pa.s,t),r=fo(ws.l,pa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vn=new yt;yt.NAMES=_u;var pp=0,Gi=class extends cs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=os(),this.name="",this.type="Material",this.blending=Js,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=La,this.blendDst=ka,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yt(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qs,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ys,this.stencilZFail=Ys,this.stencilZPass=Ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Js&&(n.blending=this.blending),this.side!==ai&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==La&&(n.blendSrc=this.blendSrc),this.blendDst!==ka&&(n.blendDst=this.blendDst),this.blendEquation!==Es&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ks&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qs&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ys&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ys&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ys&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},bi=class extends Gi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=Kl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var fn=new Y,ma=new Ct,jt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Fa,this.updateRanges=[],this.gpuType=Mi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ma.fromBufferAttribute(this,t),ma.applyMatrix3(e),this.setXY(t,ma.x,ma.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix3(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Pi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Xt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Pi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Pi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Pi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Pi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),n=Xt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),n=Xt(n,this.array),s=Xt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),n=Xt(n,this.array),s=Xt(s,this.array),r=Xt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Fa&&(e.usage=this.usage),e}};var _o=class extends jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var bo=class extends jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var tn=class extends jt{constructor(e,t,n){super(new Float32Array(e),t,n)}},mp=0,vi=new Lt,kl=new In,kr=new Y,ri=new vn,ho=new vn,Mn=new Y,xn=class i extends cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fh(e)?bo:_o)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new bt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return vi.makeRotationFromQuaternion(e),this.applyMatrix4(vi),this}rotateX(e){return vi.makeRotationX(e),this.applyMatrix4(vi),this}rotateY(e){return vi.makeRotationY(e),this.applyMatrix4(vi),this}rotateZ(e){return vi.makeRotationZ(e),this.applyMatrix4(vi),this}translate(e,t,n){return vi.makeTranslation(e,t,n),this.applyMatrix4(vi),this}scale(e,t,n){return vi.makeScale(e,t,n),this.applyMatrix4(vi),this}lookAt(e){return kl.lookAt(e),kl.updateMatrix(),this.applyMatrix4(kl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(kr).negate(),this.translate(kr.x,kr.y,kr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new tn(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ri.setFromBufferAttribute(r),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ki);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){let n=this.boundingSphere.center;if(ri.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ho.setFromBufferAttribute(a),this.morphTargetsRelative?(Mn.addVectors(ri.min,ho.min),ri.expandByPoint(Mn),Mn.addVectors(ri.max,ho.max),ri.expandByPoint(Mn)):(ri.expandByPoint(ho.min),ri.expandByPoint(ho.max))}ri.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Mn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Mn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let h=0,u=a.count;h<u;h++)Mn.fromBufferAttribute(a,h),c&&(kr.fromBufferAttribute(e,h),Mn.add(kr)),s=Math.max(s,n.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new jt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let U=0;U<n.count;U++)a[U]=new Y,c[U]=new Y;let h=new Y,u=new Y,d=new Y,f=new Ct,m=new Ct,l=new Ct,w=new Y,v=new Y;function p(U,T,_){h.fromBufferAttribute(n,U),u.fromBufferAttribute(n,T),d.fromBufferAttribute(n,_),f.fromBufferAttribute(r,U),m.fromBufferAttribute(r,T),l.fromBufferAttribute(r,_),u.sub(h),d.sub(h),m.sub(f),l.sub(f);let F=1/(m.x*l.y-l.x*m.y);isFinite(F)&&(w.copy(u).multiplyScalar(l.y).addScaledVector(d,-m.y).multiplyScalar(F),v.copy(d).multiplyScalar(m.x).addScaledVector(u,-l.x).multiplyScalar(F),a[U].add(w),a[T].add(w),a[_].add(w),c[U].add(v),c[T].add(v),c[_].add(v))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let U=0,T=S.length;U<T;++U){let _=S[U],F=_.start,G=_.count;for(let W=F,Z=F+G;W<Z;W+=3)p(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let R=new Y,M=new Y,O=new Y,D=new Y;function N(U){O.fromBufferAttribute(s,U),D.copy(O);let T=a[U];R.copy(T),R.sub(O.multiplyScalar(O.dot(T))).normalize(),M.crossVectors(D,T);let F=M.dot(c[U])<0?-1:1;o.setXYZW(U,R.x,R.y,R.z,F)}for(let U=0,T=S.length;U<T;++U){let _=S[U],F=_.start,G=_.count;for(let W=F,Z=F+G;W<Z;W+=3)N(e.getX(W+0)),N(e.getX(W+1)),N(e.getX(W+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new Y,r=new Y,o=new Y,a=new Y,c=new Y,h=new Y,u=new Y,d=new Y;if(e)for(let f=0,m=e.count;f<m;f+=3){let l=e.getX(f+0),w=e.getX(f+1),v=e.getX(f+2);s.fromBufferAttribute(t,l),r.fromBufferAttribute(t,w),o.fromBufferAttribute(t,v),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,l),c.fromBufferAttribute(n,w),h.fromBufferAttribute(n,v),a.add(u),c.add(u),h.add(u),n.setXYZ(l,a.x,a.y,a.z),n.setXYZ(w,c.x,c.y,c.z),n.setXYZ(v,h.x,h.y,h.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Mn.fromBufferAttribute(e,t),Mn.normalize(),e.setXYZ(t,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function e(a,c){let h=a.array,u=a.itemSize,d=a.normalized,f=new h.constructor(c.length*u),m=0,l=0;for(let w=0,v=c.length;w<v;w++){a.isInterleavedBufferAttribute?m=c[w]*a.data.stride+a.offset:m=c[w]*u;for(let p=0;p<u;p++)f[l++]=h[m++]}return new jt(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],h=e(c,n);t.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let c=[],h=r[a];for(let u=0,d=h.length;u<d;u++){let f=h[u],m=e(f,n);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let h=o[a];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let h=n[c];e.data.attributes[c]=h.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],u=[];for(let d=0,f=h.length;d<f;d++){let m=h[d];u.push(m.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(t))}let r=e.morphAttributes;for(let h in r){let u=[],d=r[h];for(let f=0,m=d.length;f<m;f++)u.push(d[f].clone(t));this.morphAttributes[h]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let h=0,u=o.length;h<u;h++){let d=o[h];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},gd=new Lt,qs=new Br,ga=new ki,vd=new Y,va=new Y,xa=new Y,ya=new Y,Dl=new Y,_a=new Y,xd=new Y,ba=new Y,Jt=class extends In{constructor(e=new xn,t=new bi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){_a.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let u=a[c],d=r[c];u!==0&&(Dl.fromBufferAttribute(d,e),o?_a.addScaledVector(Dl,u):_a.addScaledVector(Dl.sub(t),u))}t.add(_a)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(r),qs.copy(e.ray).recast(e.near),!(ga.containsPoint(qs.origin)===!1&&(qs.intersectSphere(ga,vd)===null||qs.origin.distanceToSquared(vd)>(e.far-e.near)**2))&&(gd.copy(r).invert(),qs.copy(e.ray).applyMatrix4(gd),!(n.boundingBox!==null&&qs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,qs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let l=0,w=f.length;l<w;l++){let v=f[l],p=o[v.materialIndex],S=Math.max(v.start,m.start),R=Math.min(a.count,Math.min(v.start+v.count,m.start+m.count));for(let M=S,O=R;M<O;M+=3){let D=a.getX(M),N=a.getX(M+1),U=a.getX(M+2);s=wa(this,p,e,n,h,u,d,D,N,U),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let l=Math.max(0,m.start),w=Math.min(a.count,m.start+m.count);for(let v=l,p=w;v<p;v+=3){let S=a.getX(v),R=a.getX(v+1),M=a.getX(v+2);s=wa(this,o,e,n,h,u,d,S,R,M),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let l=0,w=f.length;l<w;l++){let v=f[l],p=o[v.materialIndex],S=Math.max(v.start,m.start),R=Math.min(c.count,Math.min(v.start+v.count,m.start+m.count));for(let M=S,O=R;M<O;M+=3){let D=M,N=M+1,U=M+2;s=wa(this,p,e,n,h,u,d,D,N,U),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let l=Math.max(0,m.start),w=Math.min(c.count,m.start+m.count);for(let v=l,p=w;v<p;v+=3){let S=v,R=v+1,M=v+2;s=wa(this,o,e,n,h,u,d,S,R,M),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}};function gp(i,e,t,n,s,r,o,a){let c;if(e.side===pn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===ai,a),c===null)return null;ba.copy(a),ba.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(ba);return h<t.near||h>t.far?null:{distance:h,point:ba.clone(),object:i}}function wa(i,e,t,n,s,r,o,a,c,h){i.getVertexPosition(a,va),i.getVertexPosition(c,xa),i.getVertexPosition(h,ya);let u=gp(i,e,t,n,va,xa,ya,xd);if(u){let d=new Y;oi.getBarycoord(xd,va,xa,ya,d),s&&(u.uv=oi.getInterpolatedAttribute(s,a,c,h,d,new Ct)),r&&(u.uv1=oi.getInterpolatedAttribute(r,a,c,h,d,new Ct)),o&&(u.normal=oi.getInterpolatedAttribute(o,a,c,h,d,new Y),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:h,normal:new Y,materialIndex:0};oi.getNormal(va,xa,ya,f.normal),u.face=f,u.barycoord=d}return u}var Vr=class i extends xn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],h=[],u=[],d=[],f=0,m=0;l("z","y","x",-1,-1,n,t,e,o,r,0),l("z","y","x",1,-1,n,t,-e,o,r,1),l("x","z","y",1,1,e,n,t,s,o,2),l("x","z","y",1,-1,e,n,-t,s,o,3),l("x","y","z",1,-1,e,t,n,s,r,4),l("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new tn(h,3)),this.setAttribute("normal",new tn(u,3)),this.setAttribute("uv",new tn(d,2));function l(w,v,p,S,R,M,O,D,N,U,T){let _=M/N,F=O/U,G=M/2,W=O/2,Z=D/2,te=N+1,j=U+1,ue=0,J=0,Re=new Y;for(let Me=0;Me<j;Me++){let Ge=Me*F-W;for(let nt=0;nt<te;nt++){let st=nt*_-G;Re[w]=st*S,Re[v]=Ge*R,Re[p]=Z,h.push(Re.x,Re.y,Re.z),Re[w]=0,Re[v]=0,Re[p]=D>0?1:-1,u.push(Re.x,Re.y,Re.z),d.push(nt/N),d.push(1-Me/U),ue+=1}}for(let Me=0;Me<U;Me++)for(let Ge=0;Ge<N;Ge++){let nt=f+Ge+te*Me,st=f+Ge+te*(Me+1),de=f+(Ge+1)+te*(Me+1),xe=f+(Ge+1)+te*Me;c.push(nt,st,xe),c.push(st,de,xe),J+=6}a.addGroup(m,J,T),m+=J,f+=ue}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function dr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Hn(i){let e={};for(let t=0;t<i.length;t++){let n=dr(i[t]);for(let s in n)e[s]=n[s]}return e}function vp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ph(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:kt.workingColorSpace}var Ho={clone:dr,merge:Hn},xp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,li=class extends Gi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xp,this.fragmentShader=yp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=dr(e.uniforms),this.uniformsGroups=vp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},wo=class extends In{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Lt,this.projectionMatrix=new Lt,this.projectionMatrixInverse=new Lt,this.coordinateSystem=Hi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ms=new Y,yd=new Ct,_d=new Ct,Sn=class extends wo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Or*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Nr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Or*2*Math.atan(Math.tan(Nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ms.x,Ms.y).multiplyScalar(-e/Ms.z),Ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ms.x,Ms.y).multiplyScalar(-e/Ms.z)}getViewSize(e,t){return this.getViewBounds(e,yd,_d),t.subVectors(_d,yd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Nr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/h,s*=o.width/c,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Dr=-90,Ur=1,Va=class extends In{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Sn(Dr,Ur,e,t);s.layers=this.layers,this.add(s);let r=new Sn(Dr,Ur,e,t);r.layers=this.layers,this.add(r);let o=new Sn(Dr,Ur,e,t);o.layers=this.layers,this.add(o);let a=new Sn(Dr,Ur,e,t);a.layers=this.layers,this.add(a);let c=new Sn(Dr,Ur,e,t);c.layers=this.layers,this.add(c);let h=new Sn(Dr,Ur,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let h of t)this.remove(h);if(e===Hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===go)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,h,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),l=e.xr.enabled;e.xr.enabled=!1;let w=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,h),n.texture.generateMipmaps=w,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(d,f,m),e.xr.enabled=l,n.texture.needsPMREMUpdate=!0}},Mo=class extends ci{constructor(e,t,n,s,r,o,a,c,h,u){e=e!==void 0?e:[],t=t!==void 0?t:or,super(e,t,n,s,r,o,a,c,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ha=class extends _i{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Mo(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Li}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vr(5,5,5),r=new li({name:"CubemapFromEquirect",uniforms:dr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:hs});r.uniforms.tEquirect.value=t;let o=new Jt(s,r),a=t.minFilter;return t.minFilter===Ls&&(t.minFilter=Li),new Va(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}};var Ts=class extends In{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Di,this.environmentIntensity=1,this.environmentRotation=new Di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ga=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Fa,this.updateRanges=[],this.version=0,this.uuid=os()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=os()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=os()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Wn=new Y,Ui=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyMatrix4(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyNormalMatrix(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.transformDirection(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Pi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Xt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Xt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Pi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Pi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Pi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Pi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Xt(t,this.array),n=Xt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Xt(t,this.array),n=Xt(n,this.array),s=Xt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Xt(t,this.array),n=Xt(n,this.array),s=Xt(s,this.array),r=Xt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new jt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Ul=new Y,_p=new Y,bp=new bt,jn=class{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ul.subVectors(n,t).cross(_p.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ul),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||bp.getNormalMatrix(e),s=this.coplanarPoint(Ul).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},$s=new ki,Ma=new Y,Hr=class{constructor(e=new jn,t=new jn,n=new jn,s=new jn,r=new jn,o=new jn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Hi){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],m=s[8],l=s[9],w=s[10],v=s[11],p=s[12],S=s[13],R=s[14],M=s[15];if(n[0].setComponents(c-r,f-h,v-m,M-p).normalize(),n[1].setComponents(c+r,f+h,v+m,M+p).normalize(),n[2].setComponents(c+o,f+u,v+l,M+S).normalize(),n[3].setComponents(c-o,f-u,v-l,M-S).normalize(),n[4].setComponents(c-a,f-d,v-w,M-R).normalize(),t===Hi)n[5].setComponents(c+a,f+d,v+w,M+R).normalize();else if(t===go)n[5].setComponents(a,d,w,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$s.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($s)}intersectsSprite(e){return $s.center.set(0,0,0),$s.radius=.7071067811865476,$s.applyMatrix4(e.matrixWorld),this.intersectsSphere($s)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ma.x=s.normal.x>0?e.max.x:e.min.x,Ma.y=s.normal.y>0?e.max.y:e.min.y,Ma.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ma)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Gr=class extends Gi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new yt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Wa=new Y,Xa=new Y,bd=new Lt,uo=new Br,Sa=new ki,Nl=new Y,wd=new Y,qa=class extends In{constructor(e=new xn,t=new Gr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Wa.fromBufferAttribute(t,s-1),Xa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Wa.distanceTo(Xa);e.setAttribute("lineDistance",new tn(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(s),Sa.radius+=r,e.ray.intersectsSphere(Sa)===!1)return;bd.copy(s).invert(),uo.copy(e.ray).applyMatrix4(bd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,h=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let m=Math.max(0,o.start),l=Math.min(u.count,o.start+o.count);for(let w=m,v=l-1;w<v;w+=h){let p=u.getX(w),S=u.getX(w+1),R=Ea(this,e,uo,c,p,S);R&&t.push(R)}if(this.isLineLoop){let w=u.getX(l-1),v=u.getX(m),p=Ea(this,e,uo,c,w,v);p&&t.push(p)}}else{let m=Math.max(0,o.start),l=Math.min(f.count,o.start+o.count);for(let w=m,v=l-1;w<v;w+=h){let p=Ea(this,e,uo,c,w,w+1);p&&t.push(p)}if(this.isLineLoop){let w=Ea(this,e,uo,c,l-1,m);w&&t.push(w)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ea(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(Wa.fromBufferAttribute(o,s),Xa.fromBufferAttribute(o,r),t.distanceSqToSegment(Wa,Xa,Nl,wd)>n)return;Nl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Nl);if(!(c<e.near||c>e.far))return{distance:c,point:wd.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Md=new Y,Sd=new Y,So=class extends qa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Md.fromBufferAttribute(t,s),Sd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Md.distanceTo(Sd);e.setAttribute("lineDistance",new tn(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var En=class extends In{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Eo=class extends ci{constructor(e,t,n,s,r,o,a,c,h,u=Zs){if(u!==Zs&&u!==js)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Zs&&(n=ks),n===void 0&&u===js&&(n=cr),super(null,s,r,o,a,c,u,n,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:xi,this.minFilter=c!==void 0?c:xi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var Ta=new Y,Aa=new Y,Fl=new Y,Ca=new oi,er=class extends xn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Nr*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,h=[0,0,0],u=["a","b","c"],d=new Array(3),f={},m=[];for(let l=0;l<c;l+=3){o?(h[0]=o.getX(l),h[1]=o.getX(l+1),h[2]=o.getX(l+2)):(h[0]=l,h[1]=l+1,h[2]=l+2);let{a:w,b:v,c:p}=Ca;if(w.fromBufferAttribute(a,h[0]),v.fromBufferAttribute(a,h[1]),p.fromBufferAttribute(a,h[2]),Ca.getNormal(Fl),d[0]=`${Math.round(w.x*s)},${Math.round(w.y*s)},${Math.round(w.z*s)}`,d[1]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,d[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let S=0;S<3;S++){let R=(S+1)%3,M=d[S],O=d[R],D=Ca[u[S]],N=Ca[u[R]],U=`${M}_${O}`,T=`${O}_${M}`;T in f&&f[T]?(Fl.dot(f[T].normal)<=r&&(m.push(D.x,D.y,D.z),m.push(N.x,N.y,N.z)),f[T]=null):U in f||(f[U]={index0:h[S],index1:h[R],normal:Fl.clone()})}}for(let l in f)if(f[l]){let{index0:w,index1:v}=f[l];Ta.fromBufferAttribute(a,w),Aa.fromBufferAttribute(a,v),m.push(Ta.x,Ta.y,Ta.z),m.push(Aa.x,Aa.y,Aa.z)}this.setAttribute("position",new tn(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var Ni=class i extends xn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),h=a+1,u=c+1,d=e/a,f=t/c,m=[],l=[],w=[],v=[];for(let p=0;p<u;p++){let S=p*f-o;for(let R=0;R<h;R++){let M=R*d-r;l.push(M,-S,0),w.push(0,0,1),v.push(R/a),v.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<a;S++){let R=S+h*p,M=S+h*(p+1),O=S+1+h*(p+1),D=S+1+h*p;m.push(R,M,D),m.push(M,O,D)}this.setIndex(m),this.setAttribute("position",new tn(l,3)),this.setAttribute("normal",new tn(w,3)),this.setAttribute("uv",new tn(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var tr=class i extends xn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),h=0,u=[],d=new Y,f=new Y,m=[],l=[],w=[],v=[];for(let p=0;p<=n;p++){let S=[],R=p/n,M=0;p===0&&o===0?M=.5/t:p===n&&c===Math.PI&&(M=-.5/t);for(let O=0;O<=t;O++){let D=O/t;d.x=-e*Math.cos(s+D*r)*Math.sin(o+R*a),d.y=e*Math.cos(o+R*a),d.z=e*Math.sin(s+D*r)*Math.sin(o+R*a),l.push(d.x,d.y,d.z),f.copy(d).normalize(),w.push(f.x,f.y,f.z),v.push(D+M,1-R),S.push(h++)}u.push(S)}for(let p=0;p<n;p++)for(let S=0;S<t;S++){let R=u[p][S+1],M=u[p][S],O=u[p+1][S],D=u[p+1][S+1];(p!==0||o>0)&&m.push(R,M,D),(p!==n-1||c<Math.PI)&&m.push(M,O,D)}this.setIndex(m),this.setAttribute("position",new tn(l,3)),this.setAttribute("normal",new tn(w,3)),this.setAttribute("uv",new tn(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var To=class extends xn{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,s=new Y,r=new Y;if(e.index!==null){let o=e.attributes.position,a=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let h=0,u=c.length;h<u;++h){let d=c[h],f=d.start,m=d.count;for(let l=f,w=f+m;l<w;l+=3)for(let v=0;v<3;v++){let p=a.getX(l+v),S=a.getX(l+(v+1)%3);s.fromBufferAttribute(o,p),r.fromBufferAttribute(o,S),Ed(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{let o=e.attributes.position;for(let a=0,c=o.count/3;a<c;a++)for(let h=0;h<3;h++){let u=3*a+h,d=3*a+(h+1)%3;s.fromBufferAttribute(o,u),r.fromBufferAttribute(o,d),Ed(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new tn(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Ed(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)===!0||t.has(s)===!0?!1:(t.add(n),t.add(s),!0)}var As=class extends Gi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$c,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},nr=class extends As{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ct(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Pt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new yt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new yt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new yt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ao=class extends Gi{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$c,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};var Wr=class extends Gi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ou,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$a=class extends Gi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ra(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function wp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ir=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ya=class extends ir{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bl,endingEnd:Bl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case zl:r=e,a=2*t-n;break;case Vl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case zl:o=e,c=2*n-t;break;case Vl:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let h=(n-t)*.5,u=this.valueSize;this._weightPrev=h/(t-a),this._weightNext=h/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,h=c-a,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,m=this._weightNext,l=(n-t)/(s-t),w=l*l,v=w*l,p=-f*v+2*f*w-f*l,S=(1+f)*v+(-1.5-2*f)*w+(-.5+f)*l+1,R=(-1-m)*v+(1.5+m)*w+.5*l,M=m*v-m*w;for(let O=0;O!==a;++O)r[O]=p*o[u+O]+S*o[h+O]+R*o[c+O]+M*o[d+O];return r}},Za=class extends ir{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,h=c-a,u=(n-t)/(s-t),d=1-u;for(let f=0;f!==a;++f)r[f]=o[h+f]*d+o[c+f]*u;return r}},Ja=class extends ir{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},wi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ra(t,this.TimeBufferType),this.values=Ra(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ra(e.times,Array),values:Ra(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Za(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ya(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case po:t=this.InterpolantFactoryMethodDiscrete;break;case Na:t=this.InterpolantFactoryMethodLinear;break;case Pa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return po;case this.InterpolantFactoryMethodLinear:return Na;case this.InterpolantFactoryMethodSmooth:return Pa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&wp(s))for(let a=0,c=s.length;a!==c;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Pa,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,h=e[a],u=e[a+1];if(h!==u&&(a!==1||h!==e[0]))if(s)c=!0;else{let d=a*n,f=d-n,m=d+n;for(let l=0;l!==n;++l){let w=t[d+l];if(w!==t[f+l]||w!==t[m+l]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*n,f=o*n;for(let m=0;m!==n;++m)t[f+m]=t[d+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,h=0;h!==n;++h)t[c+h]=t[a+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};wi.prototype.TimeBufferType=Float32Array;wi.prototype.ValueBufferType=Float32Array;wi.prototype.DefaultInterpolation=Na;var Cs=class extends wi{constructor(e,t,n){super(e,t,n)}};Cs.prototype.ValueTypeName="bool";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=po;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ka=class extends wi{};Ka.prototype.ValueTypeName="color";var ja=class extends wi{};ja.prototype.ValueTypeName="number";var Qa=class extends ir{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),h=e*a;for(let u=h+a;h!==u;h+=4)Xn.slerpFlat(r,0,o,h-a,o,h,c);return r}},Co=class extends wi{InterpolantFactoryMethodLinear(e){return new Qa(this.times,this.values,this.getValueSize(),e)}};Co.prototype.ValueTypeName="quaternion";Co.prototype.InterpolantFactoryMethodSmooth=void 0;var Rs=class extends wi{constructor(e,t,n){super(e,t,n)}};Rs.prototype.ValueTypeName="string";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=po;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var ec=class extends wi{};ec.prototype.ValueTypeName="vector";var tc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return h.push(u,d),this},this.removeHandler=function(u){let d=h.indexOf(u);return d!==-1&&h.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=h.length;d<f;d+=2){let m=h[d],l=h[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return l}return null}}},bu=new tc,nc=class{constructor(e){this.manager=e!==void 0?e:bu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};nc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ro=class extends In{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new yt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},sr=class extends Ro{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.groundColor=new yt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ol=new Lt,Td=new Y,Ad=new Y,Hl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.map=null,this.mapPass=null,this.matrix=new Lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hr,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Td.setFromMatrixPosition(e.matrixWorld),t.position.copy(Td),Ad.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ad),t.updateMatrixWorld(),Ol.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ol),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ol)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var ls=class extends wo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Gl=class extends Hl{constructor(){super(new ls(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Is=class extends Ro{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.target=new In,this.shadow=new Gl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Io=class extends xn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ic=class extends Sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var mh="\\[\\]\\.:\\/",Mp=new RegExp("["+mh+"]","g"),gh="[^"+mh+"]",Sp="[^"+mh.replace("\\.","")+"]",Ep=/((?:WC+[\/:])*)/.source.replace("WC",gh),Tp=/(WCOD+)?/.source.replace("WCOD",Sp),Ap=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gh),Cp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gh),Rp=new RegExp("^"+Ep+Tp+Ap+Cp+"$"),Ip=["material","materials","bones","map"],Wl=class{constructor(e,t,n){let s=n||Kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Kt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Mp,"")}static parseTrackName(e){let t=Rp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ip.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===h){h=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let o=e[s];if(o===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Kt.Composite=Wl;Kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Kt.prototype.GetterByBindingType=[Kt.prototype._getValue_direct,Kt.prototype._getValue_array,Kt.prototype._getValue_arrayElement,Kt.prototype._getValue_toArray];Kt.prototype.SetterByBindingTypeAndVersioning=[[Kt.prototype._setValue_direct,Kt.prototype._setValue_direct_setNeedsUpdate,Kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_array,Kt.prototype._setValue_array_setNeedsUpdate,Kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_arrayElement,Kt.prototype._setValue_arrayElement_setNeedsUpdate,Kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_fromArray,Kt.prototype._setValue_fromArray_setNeedsUpdate,Kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var q0=new Float32Array(1);var Ps=class extends Ga{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var Cd=new Lt,rr=class{constructor(e,t,n=0,s=1/0){this.ray=new Br(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new zr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Cd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Cd),this}intersectObject(e,t=!0,n=[]){return Xl(e,this,n,t),n.sort(Rd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Xl(e[s],this,n,t);return n.sort(Rd),n}};function Rd(i,e){return i.distance-e.distance}function Xl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Xl(r[o],e,t,!0)}}var Id=new Y,Ia=new Y,Po=class{constructor(e=new Y,t=new Y){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Id.subVectors(e,this.start),Ia.subVectors(this.end,this.start);let n=Ia.dot(Ia),r=Ia.dot(Id)/n;return t&&(r=Pt(r,0,1)),r}closestPointToPoint(e,t,n){let s=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(s).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function vh(i,e,t,n){let s=Pp(n);switch(t){case nh:return i*e;case sh:return i*e;case rh:return i*e*2;case oh:return i*e/s.components*s.byteLength;case xc:return i*e/s.components*s.byteLength;case ah:return i*e*2/s.components*s.byteLength;case yc:return i*e*2/s.components*s.byteLength;case ih:return i*e*3/s.components*s.byteLength;case Si:return i*e*4/s.components*s.byteLength;case _c:return i*e*4/s.components*s.byteLength;case Do:case Uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case No:case Fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wc:case Sc:return Math.max(i,16)*Math.max(e,8)/4;case bc:case Mc:return Math.max(i,8)*Math.max(e,8)/2;case Ec:case Tc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ac:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Rc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ic:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Pc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case kc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Uc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case zc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Vc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Oo:case Hc:case Gc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ch:case Wc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Xc:case qc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Pp(i){switch(i){case Xi:case Ql:return{byteLength:1,components:1};case $r:case eh:case Yr:return{byteLength:2,components:1};case gc:case vc:return{byteLength:2,components:4};case ks:case mc:case Mi:return{byteLength:4,components:1};case th:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:sc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=sc);function Xu(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Lp(i){let e=new WeakMap;function t(a,c){let h=a.array,u=a.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),a.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,a),d.length===0)i.bufferSubData(h,0,u);else{d.sort((m,l)=>m.start-l.start);let f=0;for(let m=1;m<d.length;m++){let l=d[f],w=d[m];w.start<=l.start+l.count+1?l.count=Math.max(l.count,w.start+w.count-l.start):(++f,d[f]=w)}d.length=f+1;for(let m=0,l=d.length;m<l;m++){let w=d[m];i.bufferSubData(h,w.start*u.BYTES_PER_ELEMENT,u,w.start,w.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=e.get(a);if(h===void 0)e.set(a,t(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,c),h.version=a.version}}return{get:s,remove:r,update:o}}var kp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dp=`#ifdef USE_ALPHAHASH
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
#endif`,Up=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Np=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Op=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bp=`#ifdef USE_AOMAP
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
#endif`,zp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vp=`#ifdef USE_BATCHING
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
#endif`,Hp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qp=`#ifdef USE_IRIDESCENCE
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
#endif`,$p=`#ifdef USE_BUMPMAP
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
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,em=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,tm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,nm=`#define PI 3.141592653589793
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
} // validated`,im=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,sm=`vec3 transformedNormal = objectNormal;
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
#endif`,rm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,om=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,am=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lm="gl_FragColor = linearToOutputTexel( gl_FragColor );",hm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dm=`#ifdef USE_ENVMAP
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
#endif`,um=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,fm=`#ifdef USE_ENVMAP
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
#endif`,pm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mm=`#ifdef USE_ENVMAP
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
#endif`,gm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ym=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_m=`#ifdef USE_GRADIENTMAP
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
}`,bm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sm=`uniform bool receiveShadow;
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
#endif`,Em=`#ifdef USE_ENVMAP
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
#endif`,Tm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Im=`PhysicalMaterial material;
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
#endif`,Pm=`struct PhysicalMaterial {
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
}`,Lm=`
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
#endif`,km=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Um=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Om=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hm=`#if defined( USE_POINTS_UV )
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
#endif`,Gm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$m=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ym=`#ifdef USE_MORPHTARGETS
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
#endif`,Zm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Km=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tg=`#ifdef USE_NORMALMAP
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
#endif`,ng=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ig=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,og=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ag=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ug=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vg=`float getShadowMask() {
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
}`,xg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yg=`#ifdef USE_SKINNING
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
#endif`,_g=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bg=`#ifdef USE_SKINNING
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
#endif`,wg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Eg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tg=`#ifdef USE_TRANSMISSION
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
#endif`,Ag=`#ifdef USE_TRANSMISSION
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
#endif`,Cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kg=`uniform sampler2D t2D;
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
}`,Dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ug=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Og=`#include <common>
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
}`,Bg=`#if DEPTH_PACKING == 3200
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
}`,zg=`#define DISTANCE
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
}`,Vg=`#define DISTANCE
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
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wg=`uniform float scale;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,qg=`#include <common>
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
}`,$g=`uniform vec3 diffuse;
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
}`,Yg=`#define LAMBERT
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
}`,Zg=`#define LAMBERT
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
}`,Jg=`#define MATCAP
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
}`,Kg=`#define MATCAP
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
}`,jg=`#define NORMAL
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
}`,Qg=`#define NORMAL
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
}`,ev=`#define PHONG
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
}`,tv=`#define PHONG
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
}`,nv=`#define STANDARD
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
}`,iv=`#define STANDARD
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
}`,sv=`#define TOON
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
}`,rv=`#define TOON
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
}`,ov=`uniform float size;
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
}`,av=`uniform vec3 diffuse;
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
}`,cv=`#include <common>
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
}`,lv=`uniform vec3 color;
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
}`,hv=`uniform float rotation;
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
}`,dv=`uniform vec3 diffuse;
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
}`,Tt={alphahash_fragment:kp,alphahash_pars_fragment:Dp,alphamap_fragment:Up,alphamap_pars_fragment:Np,alphatest_fragment:Fp,alphatest_pars_fragment:Op,aomap_fragment:Bp,aomap_pars_fragment:zp,batching_pars_vertex:Vp,batching_vertex:Hp,begin_vertex:Gp,beginnormal_vertex:Wp,bsdfs:Xp,iridescence_fragment:qp,bumpmap_pars_fragment:$p,clipping_planes_fragment:Yp,clipping_planes_pars_fragment:Zp,clipping_planes_pars_vertex:Jp,clipping_planes_vertex:Kp,color_fragment:jp,color_pars_fragment:Qp,color_pars_vertex:em,color_vertex:tm,common:nm,cube_uv_reflection_fragment:im,defaultnormal_vertex:sm,displacementmap_pars_vertex:rm,displacementmap_vertex:om,emissivemap_fragment:am,emissivemap_pars_fragment:cm,colorspace_fragment:lm,colorspace_pars_fragment:hm,envmap_fragment:dm,envmap_common_pars_fragment:um,envmap_pars_fragment:fm,envmap_pars_vertex:pm,envmap_physical_pars_fragment:Em,envmap_vertex:mm,fog_vertex:gm,fog_pars_vertex:vm,fog_fragment:xm,fog_pars_fragment:ym,gradientmap_pars_fragment:_m,lightmap_pars_fragment:bm,lights_lambert_fragment:wm,lights_lambert_pars_fragment:Mm,lights_pars_begin:Sm,lights_toon_fragment:Tm,lights_toon_pars_fragment:Am,lights_phong_fragment:Cm,lights_phong_pars_fragment:Rm,lights_physical_fragment:Im,lights_physical_pars_fragment:Pm,lights_fragment_begin:Lm,lights_fragment_maps:km,lights_fragment_end:Dm,logdepthbuf_fragment:Um,logdepthbuf_pars_fragment:Nm,logdepthbuf_pars_vertex:Fm,logdepthbuf_vertex:Om,map_fragment:Bm,map_pars_fragment:zm,map_particle_fragment:Vm,map_particle_pars_fragment:Hm,metalnessmap_fragment:Gm,metalnessmap_pars_fragment:Wm,morphinstance_vertex:Xm,morphcolor_vertex:qm,morphnormal_vertex:$m,morphtarget_pars_vertex:Ym,morphtarget_vertex:Zm,normal_fragment_begin:Jm,normal_fragment_maps:Km,normal_pars_fragment:jm,normal_pars_vertex:Qm,normal_vertex:eg,normalmap_pars_fragment:tg,clearcoat_normal_fragment_begin:ng,clearcoat_normal_fragment_maps:ig,clearcoat_pars_fragment:sg,iridescence_pars_fragment:rg,opaque_fragment:og,packing:ag,premultiplied_alpha_fragment:cg,project_vertex:lg,dithering_fragment:hg,dithering_pars_fragment:dg,roughnessmap_fragment:ug,roughnessmap_pars_fragment:fg,shadowmap_pars_fragment:pg,shadowmap_pars_vertex:mg,shadowmap_vertex:gg,shadowmask_pars_fragment:vg,skinbase_vertex:xg,skinning_pars_vertex:yg,skinning_vertex:_g,skinnormal_vertex:bg,specularmap_fragment:wg,specularmap_pars_fragment:Mg,tonemapping_fragment:Sg,tonemapping_pars_fragment:Eg,transmission_fragment:Tg,transmission_pars_fragment:Ag,uv_pars_fragment:Cg,uv_pars_vertex:Rg,uv_vertex:Ig,worldpos_vertex:Pg,background_vert:Lg,background_frag:kg,backgroundCube_vert:Dg,backgroundCube_frag:Ug,cube_vert:Ng,cube_frag:Fg,depth_vert:Og,depth_frag:Bg,distanceRGBA_vert:zg,distanceRGBA_frag:Vg,equirect_vert:Hg,equirect_frag:Gg,linedashed_vert:Wg,linedashed_frag:Xg,meshbasic_vert:qg,meshbasic_frag:$g,meshlambert_vert:Yg,meshlambert_frag:Zg,meshmatcap_vert:Jg,meshmatcap_frag:Kg,meshnormal_vert:jg,meshnormal_frag:Qg,meshphong_vert:ev,meshphong_frag:tv,meshphysical_vert:nv,meshphysical_frag:iv,meshtoon_vert:sv,meshtoon_frag:rv,points_vert:ov,points_frag:av,shadow_vert:cv,shadow_frag:lv,sprite_vert:hv,sprite_frag:dv},qe={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new bt}},envmap:{envMap:{value:null},envMapRotation:{value:new bt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new bt},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0},uvTransform:{value:new bt}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}}},qn={basic:{uniforms:Hn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:Hn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new yt(0)}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:Hn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:Hn([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:Hn([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new yt(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:Hn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:Hn([qe.points,qe.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:Hn([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:Hn([qe.common,qe.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:Hn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:Hn([qe.sprite,qe.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new bt}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distanceRGBA:{uniforms:Hn([qe.common,qe.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distanceRGBA_vert,fragmentShader:Tt.distanceRGBA_frag},shadow:{uniforms:Hn([qe.lights,qe.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};qn.physical={uniforms:Hn([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new bt},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new bt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new bt},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new bt},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new bt},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new bt},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new bt}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};var Yc={r:0,b:0,g:0},ur=new Di,uv=new Lt;function fv(i,e,t,n,s,r,o){let a=new yt(0),c=r===!0?0:1,h,u,d=null,f=0,m=null;function l(R){let M=R.isScene===!0?R.background:null;return M&&M.isTexture&&(M=(R.backgroundBlurriness>0?t:e).get(M)),M}function w(R){let M=!1,O=l(R);O===null?p(a,c):O&&O.isColor&&(p(O,1),M=!0);let D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,o):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(R,M){let O=l(M);O&&(O.isCubeTexture||O.mapping===Lo)?(u===void 0&&(u=new Jt(new Vr(1,1,1),new li({name:"BackgroundCubeMaterial",uniforms:dr(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(D,N,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),ur.copy(M.backgroundRotation),ur.x*=-1,ur.y*=-1,ur.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(ur.y*=-1,ur.z*=-1),u.material.uniforms.envMap.value=O,u.material.uniforms.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(uv.makeRotationFromEuler(ur)),u.material.toneMapped=kt.getTransfer(O.colorSpace)!==qt,(d!==O||f!==O.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,d=O,f=O.version,m=i.toneMapping),u.layers.enableAll(),R.unshift(u,u.geometry,u.material,0,0,null)):O&&O.isTexture&&(h===void 0&&(h=new Jt(new Ni(2,2),new li({name:"BackgroundMaterial",uniforms:dr(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=O,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.toneMapped=kt.getTransfer(O.colorSpace)!==qt,O.matrixAutoUpdate===!0&&O.updateMatrix(),h.material.uniforms.uvTransform.value.copy(O.matrix),(d!==O||f!==O.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,d=O,f=O.version,m=i.toneMapping),h.layers.enableAll(),R.unshift(h,h.geometry,h.material,0,0,null))}function p(R,M){R.getRGB(Yc,ph(i)),n.buffers.color.setClear(Yc.r,Yc.g,Yc.b,M,o)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),h!==void 0&&(h.geometry.dispose(),h.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(R,M=1){a.set(R),c=M,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(R){c=R,p(a,c)},render:w,addToRenderList:v,dispose:S}}function pv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(_,F,G,W,Z){let te=!1,j=d(W,G,F);r!==j&&(r=j,h(r.object)),te=m(_,W,G,Z),te&&l(_,W,G,Z),Z!==null&&e.update(Z,i.ELEMENT_ARRAY_BUFFER),(te||o)&&(o=!1,M(_,F,G,W),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function c(){return i.createVertexArray()}function h(_){return i.bindVertexArray(_)}function u(_){return i.deleteVertexArray(_)}function d(_,F,G){let W=G.wireframe===!0,Z=n[_.id];Z===void 0&&(Z={},n[_.id]=Z);let te=Z[F.id];te===void 0&&(te={},Z[F.id]=te);let j=te[W];return j===void 0&&(j=f(c()),te[W]=j),j}function f(_){let F=[],G=[],W=[];for(let Z=0;Z<t;Z++)F[Z]=0,G[Z]=0,W[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:G,attributeDivisors:W,object:_,attributes:{},index:null}}function m(_,F,G,W){let Z=r.attributes,te=F.attributes,j=0,ue=G.getAttributes();for(let J in ue)if(ue[J].location>=0){let Me=Z[J],Ge=te[J];if(Ge===void 0&&(J==="instanceMatrix"&&_.instanceMatrix&&(Ge=_.instanceMatrix),J==="instanceColor"&&_.instanceColor&&(Ge=_.instanceColor)),Me===void 0||Me.attribute!==Ge||Ge&&Me.data!==Ge.data)return!0;j++}return r.attributesNum!==j||r.index!==W}function l(_,F,G,W){let Z={},te=F.attributes,j=0,ue=G.getAttributes();for(let J in ue)if(ue[J].location>=0){let Me=te[J];Me===void 0&&(J==="instanceMatrix"&&_.instanceMatrix&&(Me=_.instanceMatrix),J==="instanceColor"&&_.instanceColor&&(Me=_.instanceColor));let Ge={};Ge.attribute=Me,Me&&Me.data&&(Ge.data=Me.data),Z[J]=Ge,j++}r.attributes=Z,r.attributesNum=j,r.index=W}function w(){let _=r.newAttributes;for(let F=0,G=_.length;F<G;F++)_[F]=0}function v(_){p(_,0)}function p(_,F){let G=r.newAttributes,W=r.enabledAttributes,Z=r.attributeDivisors;G[_]=1,W[_]===0&&(i.enableVertexAttribArray(_),W[_]=1),Z[_]!==F&&(i.vertexAttribDivisor(_,F),Z[_]=F)}function S(){let _=r.newAttributes,F=r.enabledAttributes;for(let G=0,W=F.length;G<W;G++)F[G]!==_[G]&&(i.disableVertexAttribArray(G),F[G]=0)}function R(_,F,G,W,Z,te,j){j===!0?i.vertexAttribIPointer(_,F,G,Z,te):i.vertexAttribPointer(_,F,G,W,Z,te)}function M(_,F,G,W){w();let Z=W.attributes,te=G.getAttributes(),j=F.defaultAttributeValues;for(let ue in te){let J=te[ue];if(J.location>=0){let Re=Z[ue];if(Re===void 0&&(ue==="instanceMatrix"&&_.instanceMatrix&&(Re=_.instanceMatrix),ue==="instanceColor"&&_.instanceColor&&(Re=_.instanceColor)),Re!==void 0){let Me=Re.normalized,Ge=Re.itemSize,nt=e.get(Re);if(nt===void 0)continue;let st=nt.buffer,de=nt.type,xe=nt.bytesPerElement,ke=de===i.INT||de===i.UNSIGNED_INT||Re.gpuType===mc;if(Re.isInterleavedBufferAttribute){let Fe=Re.data,it=Fe.stride,je=Re.offset;if(Fe.isInstancedInterleavedBuffer){for(let Qe=0;Qe<J.locationSize;Qe++)p(J.location+Qe,Fe.meshPerAttribute);_.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Fe.meshPerAttribute*Fe.count)}else for(let Qe=0;Qe<J.locationSize;Qe++)v(J.location+Qe);i.bindBuffer(i.ARRAY_BUFFER,st);for(let Qe=0;Qe<J.locationSize;Qe++)R(J.location+Qe,Ge/J.locationSize,de,Me,it*xe,(je+Ge/J.locationSize*Qe)*xe,ke)}else{if(Re.isInstancedBufferAttribute){for(let Fe=0;Fe<J.locationSize;Fe++)p(J.location+Fe,Re.meshPerAttribute);_.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Re.meshPerAttribute*Re.count)}else for(let Fe=0;Fe<J.locationSize;Fe++)v(J.location+Fe);i.bindBuffer(i.ARRAY_BUFFER,st);for(let Fe=0;Fe<J.locationSize;Fe++)R(J.location+Fe,Ge/J.locationSize,de,Me,Ge*xe,Ge/J.locationSize*Fe*xe,ke)}}else if(j!==void 0){let Me=j[ue];if(Me!==void 0)switch(Me.length){case 2:i.vertexAttrib2fv(J.location,Me);break;case 3:i.vertexAttrib3fv(J.location,Me);break;case 4:i.vertexAttrib4fv(J.location,Me);break;default:i.vertexAttrib1fv(J.location,Me)}}}}S()}function O(){U();for(let _ in n){let F=n[_];for(let G in F){let W=F[G];for(let Z in W)u(W[Z].object),delete W[Z];delete F[G]}delete n[_]}}function D(_){if(n[_.id]===void 0)return;let F=n[_.id];for(let G in F){let W=F[G];for(let Z in W)u(W[Z].object),delete W[Z];delete F[G]}delete n[_.id]}function N(_){for(let F in n){let G=n[F];if(G[_.id]===void 0)continue;let W=G[_.id];for(let Z in W)u(W[Z].object),delete W[Z];delete G[_.id]}}function U(){T(),o=!0,r!==s&&(r=s,h(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:T,dispose:O,releaseStatesOfGeometry:D,releaseStatesOfProgram:N,initAttributes:w,enableAttribute:v,disableUnusedAttributes:S}}function mv(i,e,t){let n;function s(h){n=h}function r(h,u){i.drawArrays(n,h,u),t.update(u,n,1)}function o(h,u,d){d!==0&&(i.drawArraysInstanced(n,h,u,d),t.update(u,n,d))}function a(h,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,u,0,d);let m=0;for(let l=0;l<d;l++)m+=u[l];t.update(m,n,1)}function c(h,u,d,f){if(d===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let l=0;l<h.length;l++)o(h[l],u[l],f[l]);else{m.multiDrawArraysInstancedWEBGL(n,h,0,u,0,f,0,d);let l=0;for(let w=0;w<d;w++)l+=u[w]*f[w];t.update(l,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function gv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let N=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(N){return!(N!==Si&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(N){let U=N===Yr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(N!==Xi&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==Mi&&!U)}function c(N){if(N==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",u=c(h);u!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let d=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),l=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),O=l>0,D=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:l,maxTextureSize:w,maxCubemapSize:v,maxAttributes:p,maxVertexUniforms:S,maxVaryings:R,maxFragmentUniforms:M,vertexTextures:O,maxSamples:D}}function vv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new jn,a=new bt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let m=d.length!==0||f||n!==0||s;return s=f,n=d.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,m){let l=d.clippingPlanes,w=d.clipIntersection,v=d.clipShadows,p=i.get(d);if(!s||l===null||l.length===0||r&&!v)r?u(null):h();else{let S=r?0:n,R=S*4,M=p.clippingState||null;c.value=M,M=u(l,f,R,m);for(let O=0;O!==R;++O)M[O]=t[O];p.clippingState=M,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=S}};function h(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,f,m,l){let w=d!==null?d.length:0,v=null;if(w!==0){if(v=c.value,l!==!0||v===null){let p=m+w*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(v===null||v.length<p)&&(v=new Float32Array(p));for(let R=0,M=m;R!==w;++R,M+=4)o.copy(d[R]).applyMatrix4(S,a),o.normal.toArray(v,M),v[M+3]=o.constant}c.value=v,c.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,v}}function xv(i){let e=new WeakMap;function t(o,a){return a===uc?o.mapping=or:a===fc&&(o.mapping=ar),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===uc||a===fc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let h=new Ha(c.height);return h.fromEquirectangularTexture(i,o),e.set(o,h),o.addEventListener("dispose",s),t(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Jr=4,wu=[.125,.215,.35,.446,.526,.582],mr=20,xh=new ls,Mu=new yt,yh=null,_h=0,bh=0,wh=!1,pr=(1+Math.sqrt(5))/2,Zr=1/pr,Su=[new Y(-pr,Zr,0),new Y(pr,Zr,0),new Y(-Zr,0,pr),new Y(Zr,0,pr),new Y(0,pr,-Zr),new Y(0,pr,Zr),new Y(-1,1,-1),new Y(1,1,-1),new Y(-1,1,1),new Y(1,1,1)],Ds=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){yh=this._renderer.getRenderTarget(),_h=this._renderer.getActiveCubeFace(),bh=this._renderer.getActiveMipmapLevel(),wh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Au(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(yh,_h,bh),this._renderer.xr.enabled=wh,e.scissorTest=!1,Zc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===or||e.mapping===ar?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),yh=this._renderer.getRenderTarget(),_h=this._renderer.getActiveCubeFace(),bh=this._renderer.getActiveMipmapLevel(),wh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Li,minFilter:Li,generateMipmaps:!1,type:Yr,format:Si,colorSpace:yi,depthBuffer:!1},s=Eu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Eu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=yv(r)),this._blurMaterial=_v(r,e,t)}return s}_compileMaterial(e){let t=new Jt(this._lodPlanes[0],e);this._renderer.compile(t,xh)}_sceneToCubeUV(e,t,n,s){let a=new Sn(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Mu),u.toneMapping=hi,u.autoClear=!1;let m=new bi({name:"PMREM.Background",side:pn,depthWrite:!1,depthTest:!1}),l=new Jt(new Vr,m),w=!1,v=e.background;v?v.isColor&&(m.color.copy(v),e.background=null,w=!0):(m.color.copy(Mu),w=!0);for(let p=0;p<6;p++){let S=p%3;S===0?(a.up.set(0,c[p],0),a.lookAt(h[p],0,0)):S===1?(a.up.set(0,0,c[p]),a.lookAt(0,h[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,h[p]));let R=this._cubeSize;Zc(s,S*R,p>2?R:0,R,R),u.setRenderTarget(s),w&&u.render(l,a),u.render(e,a)}l.geometry.dispose(),l.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===or||e.mapping===ar;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Au()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Tu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Jt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Zc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,xh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Su[(s-r-1)%Su.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new Jt(this._lodPlanes[s],h),f=h.uniforms,m=this._sizeLods[n]-1,l=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*mr-1),w=r/l,v=isFinite(r)?1+Math.floor(u*w):mr;v>mr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${mr}`);let p=[],S=0;for(let N=0;N<mr;++N){let U=N/w,T=Math.exp(-U*U/2);p.push(T),N===0?S+=T:N<v&&(S+=2*T)}for(let N=0;N<p.length;N++)p[N]=p[N]/S;f.envMap.value=e.texture,f.samples.value=v,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:R}=this;f.dTheta.value=l,f.mipInt.value=R-n;let M=this._sizeLods[s],O=3*M*(s>R-Jr?s-R+Jr:0),D=4*(this._cubeSize-M);Zc(t,O,D,3*M,2*M),c.setRenderTarget(t),c.render(d,xh)}};function yv(i){let e=[],t=[],n=[],s=i,r=i-Jr+1+wu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Jr?c=wu[o-i+Jr-1]:o===0&&(c=0),n.push(c);let h=1/(a-2),u=-h,d=1+h,f=[u,u,d,u,d,d,u,u,d,d,u,d],m=6,l=6,w=3,v=2,p=1,S=new Float32Array(w*l*m),R=new Float32Array(v*l*m),M=new Float32Array(p*l*m);for(let D=0;D<m;D++){let N=D%3*2/3-1,U=D>2?0:-1,T=[N,U,0,N+2/3,U,0,N+2/3,U+1,0,N,U,0,N+2/3,U+1,0,N,U+1,0];S.set(T,w*l*D),R.set(f,v*l*D);let _=[D,D,D,D,D,D];M.set(_,p*l*D)}let O=new xn;O.setAttribute("position",new jt(S,w)),O.setAttribute("uv",new jt(R,v)),O.setAttribute("faceIndex",new jt(M,p)),e.push(O),s>Jr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Eu(i,e,t){let n=new _i(i,e,t);return n.texture.mapping=Lo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Zc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function _v(i,e,t){let n=new Float32Array(mr),s=new Y(0,1,0);return new li({name:"SphericalGaussianBlur",defines:{n:mr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Lh(),fragmentShader:`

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
		`,blending:hs,depthTest:!1,depthWrite:!1})}function Tu(){return new li({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lh(),fragmentShader:`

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
		`,blending:hs,depthTest:!1,depthWrite:!1})}function Au(){return new li({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hs,depthTest:!1,depthWrite:!1})}function Lh(){return`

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
	`}function bv(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,h=c===uc||c===fc,u=c===or||c===ar;if(h||u){let d=e.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Ds(i)),d=h?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let m=a.image;return h&&m&&m.height>0||u&&m&&s(m)?(t===null&&(t=new Ds(i)),d=h?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0,h=6;for(let u=0;u<h;u++)a[u]!==void 0&&c++;return c===h}function r(a){let c=a.target;c.removeEventListener("dispose",r);let h=e.get(c);h!==void 0&&(e.delete(c),h.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function wv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&hr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Mv(i,e,t,n){let s={},r=new WeakMap;function o(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let l in f.attributes)e.remove(f.attributes[l]);f.removeEventListener("dispose",o),delete s[f.id];let m=r.get(f);m&&(e.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(d){let f=d.attributes;for(let m in f)e.update(f[m],i.ARRAY_BUFFER)}function h(d){let f=[],m=d.index,l=d.attributes.position,w=0;if(m!==null){let S=m.array;w=m.version;for(let R=0,M=S.length;R<M;R+=3){let O=S[R+0],D=S[R+1],N=S[R+2];f.push(O,D,D,N,N,O)}}else if(l!==void 0){let S=l.array;w=l.version;for(let R=0,M=S.length/3-1;R<M;R+=3){let O=R+0,D=R+1,N=R+2;f.push(O,D,D,N,N,O)}}else return;let v=new(fh(f)?bo:_o)(f,1);v.version=w;let p=r.get(d);p&&e.remove(p),r.set(d,v)}function u(d){let f=r.get(d);if(f){let m=d.index;m!==null&&f.version<m.version&&h(d)}else h(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function Sv(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,m){i.drawElements(n,m,r,f*o),t.update(m,n,1)}function h(f,m,l){l!==0&&(i.drawElementsInstanced(n,m,r,f*o,l),t.update(m,n,l))}function u(f,m,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,l);let v=0;for(let p=0;p<l;p++)v+=m[p];t.update(v,n,1)}function d(f,m,l,w){if(l===0)return;let v=e.get("WEBGL_multi_draw");if(v===null)for(let p=0;p<f.length;p++)h(f[p]/o,m[p],w[p]);else{v.multiDrawElementsInstancedWEBGL(n,m,0,r,f,0,w,0,l);let p=0;for(let S=0;S<l;S++)p+=m[S]*w[S];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=h,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Ev(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Tv(i,e,t){let n=new WeakMap,s=new $t;function r(o,a,c){let h=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==d){let T=function(){N.dispose(),n.delete(a),a.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let m=a.morphAttributes.position!==void 0,l=a.morphAttributes.normal!==void 0,w=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],R=0;m===!0&&(R=1),l===!0&&(R=2),w===!0&&(R=3);let M=a.attributes.position.count*R,O=1;M>e.maxTextureSize&&(O=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let D=new Float32Array(M*O*4*d),N=new yo(D,M,O,d);N.type=Mi,N.needsUpdate=!0;let U=R*4;for(let _=0;_<d;_++){let F=v[_],G=p[_],W=S[_],Z=M*O*4*_;for(let te=0;te<F.count;te++){let j=te*U;m===!0&&(s.fromBufferAttribute(F,te),D[Z+j+0]=s.x,D[Z+j+1]=s.y,D[Z+j+2]=s.z,D[Z+j+3]=0),l===!0&&(s.fromBufferAttribute(G,te),D[Z+j+4]=s.x,D[Z+j+5]=s.y,D[Z+j+6]=s.z,D[Z+j+7]=0),w===!0&&(s.fromBufferAttribute(W,te),D[Z+j+8]=s.x,D[Z+j+9]=s.y,D[Z+j+10]=s.z,D[Z+j+11]=W.itemSize===4?s.w:1)}}f={count:d,texture:N,size:new Ct(M,O)},n.set(a,f),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let m=0;for(let w=0;w<h.length;w++)m+=h[w];let l=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",l),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Av(i,e,t,n){let s=new WeakMap;function r(c){let h=n.render.frame,u=c.geometry,d=e.get(c,u);if(s.get(d)!==h&&(e.update(d),s.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return d}function o(){s=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}var qu=new ci,Cu=new Eo(1,1),$u=new yo,Yu=new za,Zu=new Mo,Ru=[],Iu=[],Pu=new Float32Array(16),Lu=new Float32Array(9),ku=new Float32Array(4);function Qr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ru[s];if(r===void 0&&(r=new Float32Array(s),Ru[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function yn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function _n(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Kc(i,e){let t=Iu[e];t===void 0&&(t=new Int32Array(e),Iu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Cv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Rv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;i.uniform2fv(this.addr,e),_n(t,e)}}function Iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yn(t,e))return;i.uniform3fv(this.addr,e),_n(t,e)}}function Pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;i.uniform4fv(this.addr,e),_n(t,e)}}function Lv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),_n(t,e)}else{if(yn(t,n))return;ku.set(n),i.uniformMatrix2fv(this.addr,!1,ku),_n(t,n)}}function kv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),_n(t,e)}else{if(yn(t,n))return;Lu.set(n),i.uniformMatrix3fv(this.addr,!1,Lu),_n(t,n)}}function Dv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),_n(t,e)}else{if(yn(t,n))return;Pu.set(n),i.uniformMatrix4fv(this.addr,!1,Pu),_n(t,n)}}function Uv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;i.uniform2iv(this.addr,e),_n(t,e)}}function Fv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;i.uniform3iv(this.addr,e),_n(t,e)}}function Ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;i.uniform4iv(this.addr,e),_n(t,e)}}function Bv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;i.uniform2uiv(this.addr,e),_n(t,e)}}function Vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;i.uniform3uiv(this.addr,e),_n(t,e)}}function Hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;i.uniform4uiv(this.addr,e),_n(t,e)}}function Gv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Cu.compareFunction=lh,r=Cu):r=qu,t.setTexture2D(e||r,s)}function Wv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Yu,s)}function Xv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Zu,s)}function qv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||$u,s)}function $v(i){switch(i){case 5126:return Cv;case 35664:return Rv;case 35665:return Iv;case 35666:return Pv;case 35674:return Lv;case 35675:return kv;case 35676:return Dv;case 5124:case 35670:return Uv;case 35667:case 35671:return Nv;case 35668:case 35672:return Fv;case 35669:case 35673:return Ov;case 5125:return Bv;case 36294:return zv;case 36295:return Vv;case 36296:return Hv;case 35678:case 36198:case 36298:case 36306:case 35682:return Gv;case 35679:case 36299:case 36307:return Wv;case 35680:case 36300:case 36308:case 36293:return Xv;case 36289:case 36303:case 36311:case 36292:return qv}}function Yv(i,e){i.uniform1fv(this.addr,e)}function Zv(i,e){let t=Qr(e,this.size,2);i.uniform2fv(this.addr,t)}function Jv(i,e){let t=Qr(e,this.size,3);i.uniform3fv(this.addr,t)}function Kv(i,e){let t=Qr(e,this.size,4);i.uniform4fv(this.addr,t)}function jv(i,e){let t=Qr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Qv(i,e){let t=Qr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ex(i,e){let t=Qr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function tx(i,e){i.uniform1iv(this.addr,e)}function nx(i,e){i.uniform2iv(this.addr,e)}function ix(i,e){i.uniform3iv(this.addr,e)}function sx(i,e){i.uniform4iv(this.addr,e)}function rx(i,e){i.uniform1uiv(this.addr,e)}function ox(i,e){i.uniform2uiv(this.addr,e)}function ax(i,e){i.uniform3uiv(this.addr,e)}function cx(i,e){i.uniform4uiv(this.addr,e)}function lx(i,e,t){let n=this.cache,s=e.length,r=Kc(t,s);yn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||qu,r[o])}function hx(i,e,t){let n=this.cache,s=e.length,r=Kc(t,s);yn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Yu,r[o])}function dx(i,e,t){let n=this.cache,s=e.length,r=Kc(t,s);yn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Zu,r[o])}function ux(i,e,t){let n=this.cache,s=e.length,r=Kc(t,s);yn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||$u,r[o])}function fx(i){switch(i){case 5126:return Yv;case 35664:return Zv;case 35665:return Jv;case 35666:return Kv;case 35674:return jv;case 35675:return Qv;case 35676:return ex;case 5124:case 35670:return tx;case 35667:case 35671:return nx;case 35668:case 35672:return ix;case 35669:case 35673:return sx;case 5125:return rx;case 36294:return ox;case 36295:return ax;case 36296:return cx;case 35678:case 36198:case 36298:case 36306:case 35682:return lx;case 35679:case 36299:case 36307:return hx;case 35680:case 36300:case 36308:case 36293:return dx;case 36289:case 36303:case 36311:case 36292:return ux}}var Sh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=$v(t.type)}},Eh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fx(t.type)}},Th=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Mh=/(\w+)(\])?(\[|\.)?/g;function Du(i,e){i.seq.push(e),i.map[e.id]=e}function px(i,e,t){let n=i.name,s=n.length;for(Mh.lastIndex=0;;){let r=Mh.exec(n),o=Mh.lastIndex,a=r[1],c=r[2]==="]",h=r[3];if(c&&(a=a|0),h===void 0||h==="["&&o+2===s){Du(t,h===void 0?new Sh(a,i,e):new Eh(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new Th(a),Du(t,d)),t=d}}}var Kr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);px(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Uu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var mx=37297,gx=0;function vx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Nu=new bt;function xx(i){kt._getMatrix(Nu,kt.workingColorSpace,i);let e=`mat3( ${Nu.elements.map(t=>t.toFixed(4))} )`;switch(kt.getTransfer(i)){case mo:return[e,"LinearTransferOETF"];case qt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Fu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+vx(i.getShaderSource(e),o)}else return s}function yx(i,e){let t=xx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function _x(i,e){let t;switch(e){case Qd:t="Linear";break;case eu:t="Reinhard";break;case tu:t="Cineon";break;case qr:t="ACESFilmic";break;case iu:t="AgX";break;case su:t="Neutral";break;case nu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Jc=new Y;function bx(){kt.getLuminanceCoefficients(Jc);let i=Jc.x.toFixed(4),e=Jc.y.toFixed(4),t=Jc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Go).join(`
`)}function Mx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Sx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Go(i){return i!==""}function Ou(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Bu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ex=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ah(i){return i.replace(Ex,Ax)}var Tx=new Map;function Ax(i,e){let t=Tt[e];if(t===void 0){let n=Tx.get(e);if(n!==void 0)t=Tt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ah(t)}var Cx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zu(i){return i.replace(Cx,Rx)}function Rx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Ix(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===$l?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Xr?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Wi&&(e="SHADOWMAP_TYPE_VSM"),e}function Px(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case or:case ar:e="ENVMAP_TYPE_CUBE";break;case Lo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Lx(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ar:e="ENVMAP_MODE_REFRACTION";break}return e}function kx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Kl:e="ENVMAP_BLENDING_MULTIPLY";break;case Kd:e="ENVMAP_BLENDING_MIX";break;case jd:e="ENVMAP_BLENDING_ADD";break}return e}function Dx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Ux(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Ix(t),h=Px(t),u=Lx(t),d=kx(t),f=Dx(t),m=wx(t),l=Mx(r),w=s.createProgram(),v,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,l].filter(Go).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,l].filter(Go).join(`
`),p.length>0&&(p+=`
`)):(v=[Vu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,l,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Go).join(`
`),p=[Vu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,l,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hi?"#define TONE_MAPPING":"",t.toneMapping!==hi?Tt.tonemapping_pars_fragment:"",t.toneMapping!==hi?_x("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Tt.colorspace_pars_fragment,yx("linearToOutputTexel",t.outputColorSpace),bx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Go).join(`
`)),o=Ah(o),o=Ou(o,t),o=Bu(o,t),a=Ah(a),a=Ou(a,t),a=Bu(a,t),o=zu(o),a=zu(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,v=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===hh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let R=S+v+o,M=S+p+a,O=Uu(s,s.VERTEX_SHADER,R),D=Uu(s,s.FRAGMENT_SHADER,M);s.attachShader(w,O),s.attachShader(w,D),t.index0AttributeName!==void 0?s.bindAttribLocation(w,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(w,0,"position"),s.linkProgram(w);function N(F){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(w).trim(),W=s.getShaderInfoLog(O).trim(),Z=s.getShaderInfoLog(D).trim(),te=!0,j=!0;if(s.getProgramParameter(w,s.LINK_STATUS)===!1)if(te=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,w,O,D);else{let ue=Fu(s,O,"vertex"),J=Fu(s,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(w,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+G+`
`+ue+`
`+J)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(W===""||Z==="")&&(j=!1);j&&(F.diagnostics={runnable:te,programLog:G,vertexShader:{log:W,prefix:v},fragmentShader:{log:Z,prefix:p}})}s.deleteShader(O),s.deleteShader(D),U=new Kr(s,w),T=Sx(s,w)}let U;this.getUniforms=function(){return U===void 0&&N(this),U};let T;this.getAttributes=function(){return T===void 0&&N(this),T};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(w,mx)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(w),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gx++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=O,this.fragmentShader=D,this}var Nx=0,Ch=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Rh(e),t.set(e,n)),n}},Rh=class{constructor(e){this.id=Nx++,this.code=e,this.usedTimes=0}};function Fx(i,e,t,n,s,r,o){let a=new zr,c=new Ch,h=new Set,u=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,l={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(T){return h.add(T),T===0?"uv":`uv${T}`}function v(T,_,F,G,W){let Z=G.fog,te=W.geometry,j=T.isMeshStandardMaterial?G.environment:null,ue=(T.isMeshStandardMaterial?t:e).get(T.envMap||j),J=ue&&ue.mapping===Lo?ue.image.height:null,Re=l[T.type];T.precision!==null&&(m=s.getMaxPrecision(T.precision),m!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",m,"instead."));let Me=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,Ge=Me!==void 0?Me.length:0,nt=0;te.morphAttributes.position!==void 0&&(nt=1),te.morphAttributes.normal!==void 0&&(nt=2),te.morphAttributes.color!==void 0&&(nt=3);let st,de,xe,ke;if(Re){let St=qn[Re];st=St.vertexShader,de=St.fragmentShader}else st=T.vertexShader,de=T.fragmentShader,c.update(T),xe=c.getVertexShaderID(T),ke=c.getFragmentShaderID(T);let Fe=i.getRenderTarget(),it=i.state.buffers.depth.getReversed(),je=W.isInstancedMesh===!0,Qe=W.isBatchedMesh===!0,ie=!!T.map,Ie=!!T.matcap,ut=!!ue,z=!!T.aoMap,Mt=!!T.lightMap,X=!!T.bumpMap,ne=!!T.normalMap,ye=!!T.displacementMap,Ne=!!T.emissiveMap,pe=!!T.metalnessMap,I=!!T.roughnessMap,b=T.anisotropy>0,H=T.clearcoat>0,ce=T.dispersion>0,ee=T.iridescence>0,fe=T.sheen>0,Ke=T.transmission>0,De=b&&!!T.anisotropyMap,ze=H&&!!T.clearcoatMap,lt=H&&!!T.clearcoatNormalMap,Ee=H&&!!T.clearcoatRoughnessMap,$e=ee&&!!T.iridescenceMap,le=ee&&!!T.iridescenceThicknessMap,Se=fe&&!!T.sheenColorMap,ge=fe&&!!T.sheenRoughnessMap,Ye=!!T.specularMap,Ce=!!T.specularColorMap,at=!!T.specularIntensityMap,B=Ke&&!!T.transmissionMap,we=Ke&&!!T.thicknessMap,oe=!!T.gradientMap,ve=!!T.alphaMap,Ve=T.alphaTest>0,We=!!T.alphaHash,gt=!!T.extensions,Dt=hi;T.toneMapped&&(Fe===null||Fe.isXRRenderTarget===!0)&&(Dt=i.toneMapping);let Ut={shaderID:Re,shaderType:T.type,shaderName:T.name,vertexShader:st,fragmentShader:de,defines:T.defines,customVertexShaderID:xe,customFragmentShaderID:ke,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:m,batching:Qe,batchingColor:Qe&&W._colorsTexture!==null,instancing:je,instancingColor:je&&W.instanceColor!==null,instancingMorph:je&&W.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Fe===null?i.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:yi,alphaToCoverage:!!T.alphaToCoverage,map:ie,matcap:Ie,envMap:ut,envMapMode:ut&&ue.mapping,envMapCubeUVHeight:J,aoMap:z,lightMap:Mt,bumpMap:X,normalMap:ne,displacementMap:f&&ye,emissiveMap:Ne,normalMapObjectSpace:ne&&T.normalMapType===cu,normalMapTangentSpace:ne&&T.normalMapType===$c,metalnessMap:pe,roughnessMap:I,anisotropy:b,anisotropyMap:De,clearcoat:H,clearcoatMap:ze,clearcoatNormalMap:lt,clearcoatRoughnessMap:Ee,dispersion:ce,iridescence:ee,iridescenceMap:$e,iridescenceThicknessMap:le,sheen:fe,sheenColorMap:Se,sheenRoughnessMap:ge,specularMap:Ye,specularColorMap:Ce,specularIntensityMap:at,transmission:Ke,transmissionMap:B,thicknessMap:we,gradientMap:oe,opaque:T.transparent===!1&&T.blending===Js&&T.alphaToCoverage===!1,alphaMap:ve,alphaTest:Ve,alphaHash:We,combine:T.combine,mapUv:ie&&w(T.map.channel),aoMapUv:z&&w(T.aoMap.channel),lightMapUv:Mt&&w(T.lightMap.channel),bumpMapUv:X&&w(T.bumpMap.channel),normalMapUv:ne&&w(T.normalMap.channel),displacementMapUv:ye&&w(T.displacementMap.channel),emissiveMapUv:Ne&&w(T.emissiveMap.channel),metalnessMapUv:pe&&w(T.metalnessMap.channel),roughnessMapUv:I&&w(T.roughnessMap.channel),anisotropyMapUv:De&&w(T.anisotropyMap.channel),clearcoatMapUv:ze&&w(T.clearcoatMap.channel),clearcoatNormalMapUv:lt&&w(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&w(T.clearcoatRoughnessMap.channel),iridescenceMapUv:$e&&w(T.iridescenceMap.channel),iridescenceThicknessMapUv:le&&w(T.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&w(T.sheenColorMap.channel),sheenRoughnessMapUv:ge&&w(T.sheenRoughnessMap.channel),specularMapUv:Ye&&w(T.specularMap.channel),specularColorMapUv:Ce&&w(T.specularColorMap.channel),specularIntensityMapUv:at&&w(T.specularIntensityMap.channel),transmissionMapUv:B&&w(T.transmissionMap.channel),thicknessMapUv:we&&w(T.thicknessMap.channel),alphaMapUv:ve&&w(T.alphaMap.channel),vertexTangents:!!te.attributes.tangent&&(ne||b),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!te.attributes.uv&&(ie||ve),fog:!!Z,useFog:T.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:it,skinning:W.isSkinnedMesh===!0,morphTargets:te.morphAttributes.position!==void 0,morphNormals:te.morphAttributes.normal!==void 0,morphColors:te.morphAttributes.color!==void 0,morphTargetsCount:Ge,morphTextureStride:nt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:Dt,decodeVideoTexture:ie&&T.map.isVideoTexture===!0&&kt.getTransfer(T.map.colorSpace)===qt,decodeVideoTextureEmissive:Ne&&T.emissiveMap.isVideoTexture===!0&&kt.getTransfer(T.emissiveMap.colorSpace)===qt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Pn,flipSided:T.side===pn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:gt&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(gt&&T.extensions.multiDraw===!0||Qe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Ut.vertexUv1s=h.has(1),Ut.vertexUv2s=h.has(2),Ut.vertexUv3s=h.has(3),h.clear(),Ut}function p(T){let _=[];if(T.shaderID?_.push(T.shaderID):(_.push(T.customVertexShaderID),_.push(T.customFragmentShaderID)),T.defines!==void 0)for(let F in T.defines)_.push(F),_.push(T.defines[F]);return T.isRawShaderMaterial===!1&&(S(_,T),R(_,T),_.push(i.outputColorSpace)),_.push(T.customProgramCacheKey),_.join()}function S(T,_){T.push(_.precision),T.push(_.outputColorSpace),T.push(_.envMapMode),T.push(_.envMapCubeUVHeight),T.push(_.mapUv),T.push(_.alphaMapUv),T.push(_.lightMapUv),T.push(_.aoMapUv),T.push(_.bumpMapUv),T.push(_.normalMapUv),T.push(_.displacementMapUv),T.push(_.emissiveMapUv),T.push(_.metalnessMapUv),T.push(_.roughnessMapUv),T.push(_.anisotropyMapUv),T.push(_.clearcoatMapUv),T.push(_.clearcoatNormalMapUv),T.push(_.clearcoatRoughnessMapUv),T.push(_.iridescenceMapUv),T.push(_.iridescenceThicknessMapUv),T.push(_.sheenColorMapUv),T.push(_.sheenRoughnessMapUv),T.push(_.specularMapUv),T.push(_.specularColorMapUv),T.push(_.specularIntensityMapUv),T.push(_.transmissionMapUv),T.push(_.thicknessMapUv),T.push(_.combine),T.push(_.fogExp2),T.push(_.sizeAttenuation),T.push(_.morphTargetsCount),T.push(_.morphAttributeCount),T.push(_.numDirLights),T.push(_.numPointLights),T.push(_.numSpotLights),T.push(_.numSpotLightMaps),T.push(_.numHemiLights),T.push(_.numRectAreaLights),T.push(_.numDirLightShadows),T.push(_.numPointLightShadows),T.push(_.numSpotLightShadows),T.push(_.numSpotLightShadowsWithMaps),T.push(_.numLightProbes),T.push(_.shadowMapType),T.push(_.toneMapping),T.push(_.numClippingPlanes),T.push(_.numClipIntersection),T.push(_.depthPacking)}function R(T,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),T.push(a.mask)}function M(T){let _=l[T.type],F;if(_){let G=qn[_];F=Ho.clone(G.uniforms)}else F=T.uniforms;return F}function O(T,_){let F;for(let G=0,W=u.length;G<W;G++){let Z=u[G];if(Z.cacheKey===_){F=Z,++F.usedTimes;break}}return F===void 0&&(F=new Ux(i,_,T,r),u.push(F)),F}function D(T){if(--T.usedTimes===0){let _=u.indexOf(T);u[_]=u[u.length-1],u.pop(),T.destroy()}}function N(T){c.remove(T)}function U(){c.dispose()}return{getParameters:v,getProgramCacheKey:p,getUniforms:M,acquireProgram:O,releaseProgram:D,releaseShaderCache:N,programs:u,dispose:U}}function Ox(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Bx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Hu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Gu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d,f,m,l,w,v){let p=i[e];return p===void 0?(p={id:d.id,object:d,geometry:f,material:m,groupOrder:l,renderOrder:d.renderOrder,z:w,group:v},i[e]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=m,p.groupOrder=l,p.renderOrder=d.renderOrder,p.z=w,p.group=v),e++,p}function a(d,f,m,l,w,v){let p=o(d,f,m,l,w,v);m.transmission>0?n.push(p):m.transparent===!0?s.push(p):t.push(p)}function c(d,f,m,l,w,v){let p=o(d,f,m,l,w,v);m.transmission>0?n.unshift(p):m.transparent===!0?s.unshift(p):t.unshift(p)}function h(d,f){t.length>1&&t.sort(d||Bx),n.length>1&&n.sort(f||Hu),s.length>1&&s.sort(f||Hu)}function u(){for(let d=e,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:h}}function zx(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Gu,i.set(n,[o])):s>=r.length?(o=new Gu,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Vx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Y,color:new yt};break;case"SpotLight":t={position:new Y,direction:new Y,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Y,color:new yt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Y,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":t={color:new yt,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[e.id]=t,t}}}function Hx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Gx=0;function Wx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Xx(i){let e=new Vx,t=Hx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new Y);let s=new Y,r=new Lt,o=new Lt;function a(h){let u=0,d=0,f=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let m=0,l=0,w=0,v=0,p=0,S=0,R=0,M=0,O=0,D=0,N=0;h.sort(Wx);for(let T=0,_=h.length;T<_;T++){let F=h[T],G=F.color,W=F.intensity,Z=F.distance,te=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)u+=G.r*W,d+=G.g*W,f+=G.b*W;else if(F.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(F.sh.coefficients[j],W);N++}else if(F.isDirectionalLight){let j=e.get(F);if(j.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let ue=F.shadow,J=t.get(F);J.shadowIntensity=ue.intensity,J.shadowBias=ue.bias,J.shadowNormalBias=ue.normalBias,J.shadowRadius=ue.radius,J.shadowMapSize=ue.mapSize,n.directionalShadow[m]=J,n.directionalShadowMap[m]=te,n.directionalShadowMatrix[m]=F.shadow.matrix,S++}n.directional[m]=j,m++}else if(F.isSpotLight){let j=e.get(F);j.position.setFromMatrixPosition(F.matrixWorld),j.color.copy(G).multiplyScalar(W),j.distance=Z,j.coneCos=Math.cos(F.angle),j.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),j.decay=F.decay,n.spot[w]=j;let ue=F.shadow;if(F.map&&(n.spotLightMap[O]=F.map,O++,ue.updateMatrices(F),F.castShadow&&D++),n.spotLightMatrix[w]=ue.matrix,F.castShadow){let J=t.get(F);J.shadowIntensity=ue.intensity,J.shadowBias=ue.bias,J.shadowNormalBias=ue.normalBias,J.shadowRadius=ue.radius,J.shadowMapSize=ue.mapSize,n.spotShadow[w]=J,n.spotShadowMap[w]=te,M++}w++}else if(F.isRectAreaLight){let j=e.get(F);j.color.copy(G).multiplyScalar(W),j.halfWidth.set(F.width*.5,0,0),j.halfHeight.set(0,F.height*.5,0),n.rectArea[v]=j,v++}else if(F.isPointLight){let j=e.get(F);if(j.color.copy(F.color).multiplyScalar(F.intensity),j.distance=F.distance,j.decay=F.decay,F.castShadow){let ue=F.shadow,J=t.get(F);J.shadowIntensity=ue.intensity,J.shadowBias=ue.bias,J.shadowNormalBias=ue.normalBias,J.shadowRadius=ue.radius,J.shadowMapSize=ue.mapSize,J.shadowCameraNear=ue.camera.near,J.shadowCameraFar=ue.camera.far,n.pointShadow[l]=J,n.pointShadowMap[l]=te,n.pointShadowMatrix[l]=F.shadow.matrix,R++}n.point[l]=j,l++}else if(F.isHemisphereLight){let j=e.get(F);j.skyColor.copy(F.color).multiplyScalar(W),j.groundColor.copy(F.groundColor).multiplyScalar(W),n.hemi[p]=j,p++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=qe.LTC_FLOAT_1,n.rectAreaLTC2=qe.LTC_FLOAT_2):(n.rectAreaLTC1=qe.LTC_HALF_1,n.rectAreaLTC2=qe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;let U=n.hash;(U.directionalLength!==m||U.pointLength!==l||U.spotLength!==w||U.rectAreaLength!==v||U.hemiLength!==p||U.numDirectionalShadows!==S||U.numPointShadows!==R||U.numSpotShadows!==M||U.numSpotMaps!==O||U.numLightProbes!==N)&&(n.directional.length=m,n.spot.length=w,n.rectArea.length=v,n.point.length=l,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=R,n.pointShadowMap.length=R,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=R,n.spotLightMatrix.length=M+O-D,n.spotLightMap.length=O,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=N,U.directionalLength=m,U.pointLength=l,U.spotLength=w,U.rectAreaLength=v,U.hemiLength=p,U.numDirectionalShadows=S,U.numPointShadows=R,U.numSpotShadows=M,U.numSpotMaps=O,U.numLightProbes=N,n.version=Gx++)}function c(h,u){let d=0,f=0,m=0,l=0,w=0,v=u.matrixWorldInverse;for(let p=0,S=h.length;p<S;p++){let R=h[p];if(R.isDirectionalLight){let M=n.directional[d];M.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(v),d++}else if(R.isSpotLight){let M=n.spot[m];M.position.setFromMatrixPosition(R.matrixWorld),M.position.applyMatrix4(v),M.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(v),m++}else if(R.isRectAreaLight){let M=n.rectArea[l];M.position.setFromMatrixPosition(R.matrixWorld),M.position.applyMatrix4(v),o.identity(),r.copy(R.matrixWorld),r.premultiply(v),o.extractRotation(r),M.halfWidth.set(R.width*.5,0,0),M.halfHeight.set(0,R.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),l++}else if(R.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(R.matrixWorld),M.position.applyMatrix4(v),f++}else if(R.isHemisphereLight){let M=n.hemi[w];M.direction.setFromMatrixPosition(R.matrixWorld),M.direction.transformDirection(v),w++}}}return{setup:a,setupView:c,state:n}}function Wu(i){let e=new Xx(i),t=[],n=[];function s(u){h.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function qx(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Wu(i),e.set(s,[a])):r>=o.length?(a=new Wu(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var $x=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yx=`uniform sampler2D shadow_pass;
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
}`;function Zx(i,e,t){let n=new Hr,s=new Ct,r=new Ct,o=new $t,a=new Wr({depthPacking:au}),c=new $a,h={},u=t.maxTextureSize,d={[ai]:pn,[pn]:ai,[Pn]:Pn},f=new li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:$x,fragmentShader:Yx}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let l=new xn;l.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new Jt(l,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$l;let p=this.type;this.render=function(D,N,U){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||D.length===0)return;let T=i.getRenderTarget(),_=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),G=i.state;G.setBlending(hs),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let W=p!==Wi&&this.type===Wi,Z=p===Wi&&this.type!==Wi;for(let te=0,j=D.length;te<j;te++){let ue=D[te],J=ue.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",ue,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let Re=J.getFrameExtents();if(s.multiply(Re),r.copy(J.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Re.x),s.x=r.x*Re.x,J.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Re.y),s.y=r.y*Re.y,J.mapSize.y=r.y)),J.map===null||W===!0||Z===!0){let Ge=this.type!==Wi?{minFilter:xi,magFilter:xi}:{};J.map!==null&&J.map.dispose(),J.map=new _i(s.x,s.y,Ge),J.map.texture.name=ue.name+".shadowMap",J.camera.updateProjectionMatrix()}i.setRenderTarget(J.map),i.clear();let Me=J.getViewportCount();for(let Ge=0;Ge<Me;Ge++){let nt=J.getViewport(Ge);o.set(r.x*nt.x,r.y*nt.y,r.x*nt.z,r.y*nt.w),G.viewport(o),J.updateMatrices(ue,Ge),n=J.getFrustum(),M(N,U,J.camera,ue,this.type)}J.isPointLightShadow!==!0&&this.type===Wi&&S(J,U),J.needsUpdate=!1}p=this.type,v.needsUpdate=!1,i.setRenderTarget(T,_,F)};function S(D,N){let U=e.update(w);f.defines.VSM_SAMPLES!==D.blurSamples&&(f.defines.VSM_SAMPLES=D.blurSamples,m.defines.VSM_SAMPLES=D.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new _i(s.x,s.y)),f.uniforms.shadow_pass.value=D.map.texture,f.uniforms.resolution.value=D.mapSize,f.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(N,null,U,f,w,null),m.uniforms.shadow_pass.value=D.mapPass.texture,m.uniforms.resolution.value=D.mapSize,m.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(N,null,U,m,w,null)}function R(D,N,U,T){let _=null,F=U.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(F!==void 0)_=F;else if(_=U.isPointLight===!0?c:a,i.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0){let G=_.uuid,W=N.uuid,Z=h[G];Z===void 0&&(Z={},h[G]=Z);let te=Z[W];te===void 0&&(te=_.clone(),Z[W]=te,N.addEventListener("dispose",O)),_=te}if(_.visible=N.visible,_.wireframe=N.wireframe,T===Wi?_.side=N.shadowSide!==null?N.shadowSide:N.side:_.side=N.shadowSide!==null?N.shadowSide:d[N.side],_.alphaMap=N.alphaMap,_.alphaTest=N.alphaTest,_.map=N.map,_.clipShadows=N.clipShadows,_.clippingPlanes=N.clippingPlanes,_.clipIntersection=N.clipIntersection,_.displacementMap=N.displacementMap,_.displacementScale=N.displacementScale,_.displacementBias=N.displacementBias,_.wireframeLinewidth=N.wireframeLinewidth,_.linewidth=N.linewidth,U.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let G=i.properties.get(_);G.light=U}return _}function M(D,N,U,T,_){if(D.visible===!1)return;if(D.layers.test(N.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&_===Wi)&&(!D.frustumCulled||n.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,D.matrixWorld);let W=e.update(D),Z=D.material;if(Array.isArray(Z)){let te=W.groups;for(let j=0,ue=te.length;j<ue;j++){let J=te[j],Re=Z[J.materialIndex];if(Re&&Re.visible){let Me=R(D,Re,T,_);D.onBeforeShadow(i,D,N,U,W,Me,J),i.renderBufferDirect(U,null,W,Me,D,J),D.onAfterShadow(i,D,N,U,W,Me,J)}}}else if(Z.visible){let te=R(D,Z,T,_);D.onBeforeShadow(i,D,N,U,W,te,null),i.renderBufferDirect(U,null,W,te,D,null),D.onAfterShadow(i,D,N,U,W,te,null)}}let G=D.children;for(let W=0,Z=G.length;W<Z;W++)M(G[W],N,U,T,_)}function O(D){D.target.removeEventListener("dispose",O);for(let U in h){let T=h[U],_=D.target.uuid;_ in T&&(T[_].dispose(),delete T[_])}}}var Jx={[rc]:oc,[ac]:hc,[cc]:dc,[Ks]:lc,[oc]:rc,[hc]:ac,[dc]:cc,[lc]:Ks};function Kx(i,e){function t(){let B=!1,we=new $t,oe=null,ve=new $t(0,0,0,0);return{setMask:function(Ve){oe!==Ve&&!B&&(i.colorMask(Ve,Ve,Ve,Ve),oe=Ve)},setLocked:function(Ve){B=Ve},setClear:function(Ve,We,gt,Dt,Ut){Ut===!0&&(Ve*=Dt,We*=Dt,gt*=Dt),we.set(Ve,We,gt,Dt),ve.equals(we)===!1&&(i.clearColor(Ve,We,gt,Dt),ve.copy(we))},reset:function(){B=!1,oe=null,ve.set(-1,0,0,0)}}}function n(){let B=!1,we=!1,oe=null,ve=null,Ve=null;return{setReversed:function(We){if(we!==We){let gt=e.get("EXT_clip_control");we?gt.clipControlEXT(gt.LOWER_LEFT_EXT,gt.ZERO_TO_ONE_EXT):gt.clipControlEXT(gt.LOWER_LEFT_EXT,gt.NEGATIVE_ONE_TO_ONE_EXT);let Dt=Ve;Ve=null,this.setClear(Dt)}we=We},getReversed:function(){return we},setTest:function(We){We?Fe(i.DEPTH_TEST):it(i.DEPTH_TEST)},setMask:function(We){oe!==We&&!B&&(i.depthMask(We),oe=We)},setFunc:function(We){if(we&&(We=Jx[We]),ve!==We){switch(We){case rc:i.depthFunc(i.NEVER);break;case oc:i.depthFunc(i.ALWAYS);break;case ac:i.depthFunc(i.LESS);break;case Ks:i.depthFunc(i.LEQUAL);break;case cc:i.depthFunc(i.EQUAL);break;case lc:i.depthFunc(i.GEQUAL);break;case hc:i.depthFunc(i.GREATER);break;case dc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ve=We}},setLocked:function(We){B=We},setClear:function(We){Ve!==We&&(we&&(We=1-We),i.clearDepth(We),Ve=We)},reset:function(){B=!1,oe=null,ve=null,Ve=null,we=!1}}}function s(){let B=!1,we=null,oe=null,ve=null,Ve=null,We=null,gt=null,Dt=null,Ut=null;return{setTest:function(St){B||(St?Fe(i.STENCIL_TEST):it(i.STENCIL_TEST))},setMask:function(St){we!==St&&!B&&(i.stencilMask(St),we=St)},setFunc:function(St,dn,Gt){(oe!==St||ve!==dn||Ve!==Gt)&&(i.stencilFunc(St,dn,Gt),oe=St,ve=dn,Ve=Gt)},setOp:function(St,dn,Gt){(We!==St||gt!==dn||Dt!==Gt)&&(i.stencilOp(St,dn,Gt),We=St,gt=dn,Dt=Gt)},setLocked:function(St){B=St},setClear:function(St){Ut!==St&&(i.clearStencil(St),Ut=St)},reset:function(){B=!1,we=null,oe=null,ve=null,Ve=null,We=null,gt=null,Dt=null,Ut=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,h=new WeakMap,u={},d={},f=new WeakMap,m=[],l=null,w=!1,v=null,p=null,S=null,R=null,M=null,O=null,D=null,N=new yt(0,0,0),U=0,T=!1,_=null,F=null,G=null,W=null,Z=null,te=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,ue=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(J)[1]),j=ue>=1):J.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),j=ue>=2);let Re=null,Me={},Ge=i.getParameter(i.SCISSOR_BOX),nt=i.getParameter(i.VIEWPORT),st=new $t().fromArray(Ge),de=new $t().fromArray(nt);function xe(B,we,oe,ve){let Ve=new Uint8Array(4),We=i.createTexture();i.bindTexture(B,We),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let gt=0;gt<oe;gt++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(we,0,i.RGBA,1,1,ve,0,i.RGBA,i.UNSIGNED_BYTE,Ve):i.texImage2D(we+gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ve);return We}let ke={};ke[i.TEXTURE_2D]=xe(i.TEXTURE_2D,i.TEXTURE_2D,1),ke[i.TEXTURE_CUBE_MAP]=xe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ke[i.TEXTURE_2D_ARRAY]=xe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ke[i.TEXTURE_3D]=xe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Fe(i.DEPTH_TEST),o.setFunc(Ks),X(!1),ne(ql),Fe(i.CULL_FACE),z(hs);function Fe(B){u[B]!==!0&&(i.enable(B),u[B]=!0)}function it(B){u[B]!==!1&&(i.disable(B),u[B]=!1)}function je(B,we){return d[B]!==we?(i.bindFramebuffer(B,we),d[B]=we,B===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=we),B===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=we),!0):!1}function Qe(B,we){let oe=m,ve=!1;if(B){oe=f.get(we),oe===void 0&&(oe=[],f.set(we,oe));let Ve=B.textures;if(oe.length!==Ve.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let We=0,gt=Ve.length;We<gt;We++)oe[We]=i.COLOR_ATTACHMENT0+We;oe.length=Ve.length,ve=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,ve=!0);ve&&i.drawBuffers(oe)}function ie(B){return l!==B?(i.useProgram(B),l=B,!0):!1}let Ie={[Es]:i.FUNC_ADD,[Dd]:i.FUNC_SUBTRACT,[Ud]:i.FUNC_REVERSE_SUBTRACT};Ie[Nd]=i.MIN,Ie[Fd]=i.MAX;let ut={[Od]:i.ZERO,[Bd]:i.ONE,[zd]:i.SRC_COLOR,[La]:i.SRC_ALPHA,[qd]:i.SRC_ALPHA_SATURATE,[Wd]:i.DST_COLOR,[Hd]:i.DST_ALPHA,[Vd]:i.ONE_MINUS_SRC_COLOR,[ka]:i.ONE_MINUS_SRC_ALPHA,[Xd]:i.ONE_MINUS_DST_COLOR,[Gd]:i.ONE_MINUS_DST_ALPHA,[$d]:i.CONSTANT_COLOR,[Yd]:i.ONE_MINUS_CONSTANT_COLOR,[Zd]:i.CONSTANT_ALPHA,[Jd]:i.ONE_MINUS_CONSTANT_ALPHA};function z(B,we,oe,ve,Ve,We,gt,Dt,Ut,St){if(B===hs){w===!0&&(it(i.BLEND),w=!1);return}if(w===!1&&(Fe(i.BLEND),w=!0),B!==kd){if(B!==v||St!==T){if((p!==Es||M!==Es)&&(i.blendEquation(i.FUNC_ADD),p=Es,M=Es),St)switch(B){case Js:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yl:i.blendFunc(i.ONE,i.ONE);break;case Zl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Zl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}S=null,R=null,O=null,D=null,N.set(0,0,0),U=0,v=B,T=St}return}Ve=Ve||we,We=We||oe,gt=gt||ve,(we!==p||Ve!==M)&&(i.blendEquationSeparate(Ie[we],Ie[Ve]),p=we,M=Ve),(oe!==S||ve!==R||We!==O||gt!==D)&&(i.blendFuncSeparate(ut[oe],ut[ve],ut[We],ut[gt]),S=oe,R=ve,O=We,D=gt),(Dt.equals(N)===!1||Ut!==U)&&(i.blendColor(Dt.r,Dt.g,Dt.b,Ut),N.copy(Dt),U=Ut),v=B,T=!1}function Mt(B,we){B.side===Pn?it(i.CULL_FACE):Fe(i.CULL_FACE);let oe=B.side===pn;we&&(oe=!oe),X(oe),B.blending===Js&&B.transparent===!1?z(hs):z(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let ve=B.stencilWrite;a.setTest(ve),ve&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Ne(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Fe(i.SAMPLE_ALPHA_TO_COVERAGE):it(i.SAMPLE_ALPHA_TO_COVERAGE)}function X(B){_!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),_=B)}function ne(B){B!==Pd?(Fe(i.CULL_FACE),B!==F&&(B===ql?i.cullFace(i.BACK):B===Ld?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):it(i.CULL_FACE),F=B}function ye(B){B!==G&&(j&&i.lineWidth(B),G=B)}function Ne(B,we,oe){B?(Fe(i.POLYGON_OFFSET_FILL),(W!==we||Z!==oe)&&(i.polygonOffset(we,oe),W=we,Z=oe)):it(i.POLYGON_OFFSET_FILL)}function pe(B){B?Fe(i.SCISSOR_TEST):it(i.SCISSOR_TEST)}function I(B){B===void 0&&(B=i.TEXTURE0+te-1),Re!==B&&(i.activeTexture(B),Re=B)}function b(B,we,oe){oe===void 0&&(Re===null?oe=i.TEXTURE0+te-1:oe=Re);let ve=Me[oe];ve===void 0&&(ve={type:void 0,texture:void 0},Me[oe]=ve),(ve.type!==B||ve.texture!==we)&&(Re!==oe&&(i.activeTexture(oe),Re=oe),i.bindTexture(B,we||ke[B]),ve.type=B,ve.texture=we)}function H(){let B=Me[Re];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function ce(){try{i.compressedTexImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ee(){try{i.compressedTexImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function fe(){try{i.texSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ke(){try{i.texSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function De(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ze(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function lt(){try{i.texStorage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ee(){try{i.texStorage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function $e(){try{i.texImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function le(){try{i.texImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Se(B){st.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),st.copy(B))}function ge(B){de.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),de.copy(B))}function Ye(B,we){let oe=h.get(we);oe===void 0&&(oe=new WeakMap,h.set(we,oe));let ve=oe.get(B);ve===void 0&&(ve=i.getUniformBlockIndex(we,B.name),oe.set(B,ve))}function Ce(B,we){let ve=h.get(we).get(B);c.get(we)!==ve&&(i.uniformBlockBinding(we,ve,B.__bindingPointIndex),c.set(we,ve))}function at(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Re=null,Me={},d={},f=new WeakMap,m=[],l=null,w=!1,v=null,p=null,S=null,R=null,M=null,O=null,D=null,N=new yt(0,0,0),U=0,T=!1,_=null,F=null,G=null,W=null,Z=null,st.set(0,0,i.canvas.width,i.canvas.height),de.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Fe,disable:it,bindFramebuffer:je,drawBuffers:Qe,useProgram:ie,setBlending:z,setMaterial:Mt,setFlipSided:X,setCullFace:ne,setLineWidth:ye,setPolygonOffset:Ne,setScissorTest:pe,activeTexture:I,bindTexture:b,unbindTexture:H,compressedTexImage2D:ce,compressedTexImage3D:ee,texImage2D:$e,texImage3D:le,updateUBOMapping:Ye,uniformBlockBinding:Ce,texStorage2D:lt,texStorage3D:Ee,texSubImage2D:fe,texSubImage3D:Ke,compressedTexSubImage2D:De,compressedTexSubImage3D:ze,scissor:Se,viewport:ge,reset:at}}function jx(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ct,u=new WeakMap,d,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function l(I,b){return m?new OffscreenCanvas(I,b):vo("canvas")}function w(I,b,H){let ce=1,ee=pe(I);if((ee.width>H||ee.height>H)&&(ce=H/Math.max(ee.width,ee.height)),ce<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let fe=Math.floor(ce*ee.width),Ke=Math.floor(ce*ee.height);d===void 0&&(d=l(fe,Ke));let De=b?l(fe,Ke):d;return De.width=fe,De.height=Ke,De.getContext("2d").drawImage(I,0,0,fe,Ke),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+fe+"x"+Ke+")."),De}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),I;return I}function v(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(I,b,H,ce,ee=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let fe=b;if(b===i.RED&&(H===i.FLOAT&&(fe=i.R32F),H===i.HALF_FLOAT&&(fe=i.R16F),H===i.UNSIGNED_BYTE&&(fe=i.R8)),b===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(fe=i.R8UI),H===i.UNSIGNED_SHORT&&(fe=i.R16UI),H===i.UNSIGNED_INT&&(fe=i.R32UI),H===i.BYTE&&(fe=i.R8I),H===i.SHORT&&(fe=i.R16I),H===i.INT&&(fe=i.R32I)),b===i.RG&&(H===i.FLOAT&&(fe=i.RG32F),H===i.HALF_FLOAT&&(fe=i.RG16F),H===i.UNSIGNED_BYTE&&(fe=i.RG8)),b===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(fe=i.RG8UI),H===i.UNSIGNED_SHORT&&(fe=i.RG16UI),H===i.UNSIGNED_INT&&(fe=i.RG32UI),H===i.BYTE&&(fe=i.RG8I),H===i.SHORT&&(fe=i.RG16I),H===i.INT&&(fe=i.RG32I)),b===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(fe=i.RGB8UI),H===i.UNSIGNED_SHORT&&(fe=i.RGB16UI),H===i.UNSIGNED_INT&&(fe=i.RGB32UI),H===i.BYTE&&(fe=i.RGB8I),H===i.SHORT&&(fe=i.RGB16I),H===i.INT&&(fe=i.RGB32I)),b===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(fe=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(fe=i.RGBA16UI),H===i.UNSIGNED_INT&&(fe=i.RGBA32UI),H===i.BYTE&&(fe=i.RGBA8I),H===i.SHORT&&(fe=i.RGBA16I),H===i.INT&&(fe=i.RGBA32I)),b===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(fe=i.RGB9_E5),b===i.RGBA){let Ke=ee?mo:kt.getTransfer(ce);H===i.FLOAT&&(fe=i.RGBA32F),H===i.HALF_FLOAT&&(fe=i.RGBA16F),H===i.UNSIGNED_BYTE&&(fe=Ke===qt?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(fe=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(fe=i.RGB5_A1)}return(fe===i.R16F||fe===i.R32F||fe===i.RG16F||fe===i.RG32F||fe===i.RGBA16F||fe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function M(I,b){let H;return I?b===null||b===ks||b===cr?H=i.DEPTH24_STENCIL8:b===Mi?H=i.DEPTH32F_STENCIL8:b===$r&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ks||b===cr?H=i.DEPTH_COMPONENT24:b===Mi?H=i.DEPTH_COMPONENT32F:b===$r&&(H=i.DEPTH_COMPONENT16),H}function O(I,b){return v(I)===!0||I.isFramebufferTexture&&I.minFilter!==xi&&I.minFilter!==Li?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function D(I){let b=I.target;b.removeEventListener("dispose",D),U(b),b.isVideoTexture&&u.delete(b)}function N(I){let b=I.target;b.removeEventListener("dispose",N),_(b)}function U(I){let b=n.get(I);if(b.__webglInit===void 0)return;let H=I.source,ce=f.get(H);if(ce){let ee=ce[b.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&T(I),Object.keys(ce).length===0&&f.delete(H)}n.remove(I)}function T(I){let b=n.get(I);i.deleteTexture(b.__webglTexture);let H=I.source,ce=f.get(H);delete ce[b.__cacheKey],o.memory.textures--}function _(I){let b=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(b.__webglFramebuffer[ce]))for(let ee=0;ee<b.__webglFramebuffer[ce].length;ee++)i.deleteFramebuffer(b.__webglFramebuffer[ce][ee]);else i.deleteFramebuffer(b.__webglFramebuffer[ce]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[ce])}else{if(Array.isArray(b.__webglFramebuffer))for(let ce=0;ce<b.__webglFramebuffer.length;ce++)i.deleteFramebuffer(b.__webglFramebuffer[ce]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ce=0;ce<b.__webglColorRenderbuffer.length;ce++)b.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[ce]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let H=I.textures;for(let ce=0,ee=H.length;ce<ee;ce++){let fe=n.get(H[ce]);fe.__webglTexture&&(i.deleteTexture(fe.__webglTexture),o.memory.textures--),n.remove(H[ce])}n.remove(I)}let F=0;function G(){F=0}function W(){let I=F;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),F+=1,I}function Z(I){let b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function te(I,b){let H=n.get(I);if(I.isVideoTexture&&ye(I),I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){let ce=I.image;if(ce===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{de(H,I,b);return}}t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+b)}function j(I,b){let H=n.get(I);if(I.version>0&&H.__version!==I.version){de(H,I,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+b)}function ue(I,b){let H=n.get(I);if(I.version>0&&H.__version!==I.version){de(H,I,b);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+b)}function J(I,b){let H=n.get(I);if(I.version>0&&H.__version!==I.version){xe(H,I,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+b)}let Re={[Da]:i.REPEAT,[Ss]:i.CLAMP_TO_EDGE,[Ua]:i.MIRRORED_REPEAT},Me={[xi]:i.NEAREST,[ru]:i.NEAREST_MIPMAP_NEAREST,[ko]:i.NEAREST_MIPMAP_LINEAR,[Li]:i.LINEAR,[pc]:i.LINEAR_MIPMAP_NEAREST,[Ls]:i.LINEAR_MIPMAP_LINEAR},Ge={[lu]:i.NEVER,[mu]:i.ALWAYS,[hu]:i.LESS,[lh]:i.LEQUAL,[du]:i.EQUAL,[pu]:i.GEQUAL,[uu]:i.GREATER,[fu]:i.NOTEQUAL};function nt(I,b){if(b.type===Mi&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Li||b.magFilter===pc||b.magFilter===ko||b.magFilter===Ls||b.minFilter===Li||b.minFilter===pc||b.minFilter===ko||b.minFilter===Ls)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,Re[b.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Re[b.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Re[b.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Me[b.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Me[b.minFilter]),b.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Ge[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===xi||b.minFilter!==ko&&b.minFilter!==Ls||b.type===Mi&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function st(I,b){let H=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",D));let ce=b.source,ee=f.get(ce);ee===void 0&&(ee={},f.set(ce,ee));let fe=Z(b);if(fe!==I.__cacheKey){ee[fe]===void 0&&(ee[fe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),ee[fe].usedTimes++;let Ke=ee[I.__cacheKey];Ke!==void 0&&(ee[I.__cacheKey].usedTimes--,Ke.usedTimes===0&&T(b)),I.__cacheKey=fe,I.__webglTexture=ee[fe].texture}return H}function de(I,b,H){let ce=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ce=i.TEXTURE_3D);let ee=st(I,b),fe=b.source;t.bindTexture(ce,I.__webglTexture,i.TEXTURE0+H);let Ke=n.get(fe);if(fe.version!==Ke.__version||ee===!0){t.activeTexture(i.TEXTURE0+H);let De=kt.getPrimaries(kt.workingColorSpace),ze=b.colorSpace===ds?null:kt.getPrimaries(b.colorSpace),lt=b.colorSpace===ds||De===ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let Ee=w(b.image,!1,s.maxTextureSize);Ee=Ne(b,Ee);let $e=r.convert(b.format,b.colorSpace),le=r.convert(b.type),Se=R(b.internalFormat,$e,le,b.colorSpace,b.isVideoTexture);nt(ce,b);let ge,Ye=b.mipmaps,Ce=b.isVideoTexture!==!0,at=Ke.__version===void 0||ee===!0,B=fe.dataReady,we=O(b,Ee);if(b.isDepthTexture)Se=M(b.format===js,b.type),at&&(Ce?t.texStorage2D(i.TEXTURE_2D,1,Se,Ee.width,Ee.height):t.texImage2D(i.TEXTURE_2D,0,Se,Ee.width,Ee.height,0,$e,le,null));else if(b.isDataTexture)if(Ye.length>0){Ce&&at&&t.texStorage2D(i.TEXTURE_2D,we,Se,Ye[0].width,Ye[0].height);for(let oe=0,ve=Ye.length;oe<ve;oe++)ge=Ye[oe],Ce?B&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,ge.width,ge.height,$e,le,ge.data):t.texImage2D(i.TEXTURE_2D,oe,Se,ge.width,ge.height,0,$e,le,ge.data);b.generateMipmaps=!1}else Ce?(at&&t.texStorage2D(i.TEXTURE_2D,we,Se,Ee.width,Ee.height),B&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee.width,Ee.height,$e,le,Ee.data)):t.texImage2D(i.TEXTURE_2D,0,Se,Ee.width,Ee.height,0,$e,le,Ee.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ce&&at&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,Se,Ye[0].width,Ye[0].height,Ee.depth);for(let oe=0,ve=Ye.length;oe<ve;oe++)if(ge=Ye[oe],b.format!==Si)if($e!==null)if(Ce){if(B)if(b.layerUpdates.size>0){let Ve=vh(ge.width,ge.height,b.format,b.type);for(let We of b.layerUpdates){let gt=ge.data.subarray(We*Ve/ge.data.BYTES_PER_ELEMENT,(We+1)*Ve/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,We,ge.width,ge.height,1,$e,gt)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,ge.width,ge.height,Ee.depth,$e,ge.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,Se,ge.width,ge.height,Ee.depth,0,ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ce?B&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,ge.width,ge.height,Ee.depth,$e,le,ge.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,Se,ge.width,ge.height,Ee.depth,0,$e,le,ge.data)}else{Ce&&at&&t.texStorage2D(i.TEXTURE_2D,we,Se,Ye[0].width,Ye[0].height);for(let oe=0,ve=Ye.length;oe<ve;oe++)ge=Ye[oe],b.format!==Si?$e!==null?Ce?B&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,ge.width,ge.height,$e,ge.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,Se,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ce?B&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,ge.width,ge.height,$e,le,ge.data):t.texImage2D(i.TEXTURE_2D,oe,Se,ge.width,ge.height,0,$e,le,ge.data)}else if(b.isDataArrayTexture)if(Ce){if(at&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,Se,Ee.width,Ee.height,Ee.depth),B)if(b.layerUpdates.size>0){let oe=vh(Ee.width,Ee.height,b.format,b.type);for(let ve of b.layerUpdates){let Ve=Ee.data.subarray(ve*oe/Ee.data.BYTES_PER_ELEMENT,(ve+1)*oe/Ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ve,Ee.width,Ee.height,1,$e,le,Ve)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ee.width,Ee.height,Ee.depth,$e,le,Ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Se,Ee.width,Ee.height,Ee.depth,0,$e,le,Ee.data);else if(b.isData3DTexture)Ce?(at&&t.texStorage3D(i.TEXTURE_3D,we,Se,Ee.width,Ee.height,Ee.depth),B&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ee.width,Ee.height,Ee.depth,$e,le,Ee.data)):t.texImage3D(i.TEXTURE_3D,0,Se,Ee.width,Ee.height,Ee.depth,0,$e,le,Ee.data);else if(b.isFramebufferTexture){if(at)if(Ce)t.texStorage2D(i.TEXTURE_2D,we,Se,Ee.width,Ee.height);else{let oe=Ee.width,ve=Ee.height;for(let Ve=0;Ve<we;Ve++)t.texImage2D(i.TEXTURE_2D,Ve,Se,oe,ve,0,$e,le,null),oe>>=1,ve>>=1}}else if(Ye.length>0){if(Ce&&at){let oe=pe(Ye[0]);t.texStorage2D(i.TEXTURE_2D,we,Se,oe.width,oe.height)}for(let oe=0,ve=Ye.length;oe<ve;oe++)ge=Ye[oe],Ce?B&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,$e,le,ge):t.texImage2D(i.TEXTURE_2D,oe,Se,$e,le,ge);b.generateMipmaps=!1}else if(Ce){if(at){let oe=pe(Ee);t.texStorage2D(i.TEXTURE_2D,we,Se,oe.width,oe.height)}B&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,$e,le,Ee)}else t.texImage2D(i.TEXTURE_2D,0,Se,$e,le,Ee);v(b)&&p(ce),Ke.__version=fe.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function xe(I,b,H){if(b.image.length!==6)return;let ce=st(I,b),ee=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+H);let fe=n.get(ee);if(ee.version!==fe.__version||ce===!0){t.activeTexture(i.TEXTURE0+H);let Ke=kt.getPrimaries(kt.workingColorSpace),De=b.colorSpace===ds?null:kt.getPrimaries(b.colorSpace),ze=b.colorSpace===ds||Ke===De?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);let lt=b.isCompressedTexture||b.image[0].isCompressedTexture,Ee=b.image[0]&&b.image[0].isDataTexture,$e=[];for(let ve=0;ve<6;ve++)!lt&&!Ee?$e[ve]=w(b.image[ve],!0,s.maxCubemapSize):$e[ve]=Ee?b.image[ve].image:b.image[ve],$e[ve]=Ne(b,$e[ve]);let le=$e[0],Se=r.convert(b.format,b.colorSpace),ge=r.convert(b.type),Ye=R(b.internalFormat,Se,ge,b.colorSpace),Ce=b.isVideoTexture!==!0,at=fe.__version===void 0||ce===!0,B=ee.dataReady,we=O(b,le);nt(i.TEXTURE_CUBE_MAP,b);let oe;if(lt){Ce&&at&&t.texStorage2D(i.TEXTURE_CUBE_MAP,we,Ye,le.width,le.height);for(let ve=0;ve<6;ve++){oe=$e[ve].mipmaps;for(let Ve=0;Ve<oe.length;Ve++){let We=oe[Ve];b.format!==Si?Se!==null?Ce?B&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ve,0,0,We.width,We.height,Se,We.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ve,Ye,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ve,0,0,We.width,We.height,Se,ge,We.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ve,Ye,We.width,We.height,0,Se,ge,We.data)}}}else{if(oe=b.mipmaps,Ce&&at){oe.length>0&&we++;let ve=pe($e[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,we,Ye,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(Ee){Ce?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,$e[ve].width,$e[ve].height,Se,ge,$e[ve].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Ye,$e[ve].width,$e[ve].height,0,Se,ge,$e[ve].data);for(let Ve=0;Ve<oe.length;Ve++){let gt=oe[Ve].image[ve].image;Ce?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ve+1,0,0,gt.width,gt.height,Se,ge,gt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ve+1,Ye,gt.width,gt.height,0,Se,ge,gt.data)}}else{Ce?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,Se,ge,$e[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Ye,Se,ge,$e[ve]);for(let Ve=0;Ve<oe.length;Ve++){let We=oe[Ve];Ce?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ve+1,0,0,Se,ge,We.image[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ve+1,Ye,Se,ge,We.image[ve])}}}v(b)&&p(i.TEXTURE_CUBE_MAP),fe.__version=ee.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function ke(I,b,H,ce,ee,fe){let Ke=r.convert(H.format,H.colorSpace),De=r.convert(H.type),ze=R(H.internalFormat,Ke,De,H.colorSpace),lt=n.get(b),Ee=n.get(H);if(Ee.__renderTarget=b,!lt.__hasExternalTextures){let $e=Math.max(1,b.width>>fe),le=Math.max(1,b.height>>fe);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,fe,ze,$e,le,b.depth,0,Ke,De,null):t.texImage2D(ee,fe,ze,$e,le,0,Ke,De,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),ne(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,ee,Ee.__webglTexture,0,X(b)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,ee,Ee.__webglTexture,fe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(I,b,H){if(i.bindRenderbuffer(i.RENDERBUFFER,I),b.depthBuffer){let ce=b.depthTexture,ee=ce&&ce.isDepthTexture?ce.type:null,fe=M(b.stencilBuffer,ee),Ke=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=X(b);ne(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De,fe,b.width,b.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,De,fe,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,fe,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ke,i.RENDERBUFFER,I)}else{let ce=b.textures;for(let ee=0;ee<ce.length;ee++){let fe=ce[ee],Ke=r.convert(fe.format,fe.colorSpace),De=r.convert(fe.type),ze=R(fe.internalFormat,Ke,De,fe.colorSpace),lt=X(b);H&&ne(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,ze,b.width,b.height):ne(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt,ze,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ze,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function it(I,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ce=n.get(b.depthTexture);ce.__renderTarget=b,(!ce.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),te(b.depthTexture,0);let ee=ce.__webglTexture,fe=X(b);if(b.depthTexture.format===Zs)ne(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0,fe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0);else if(b.depthTexture.format===js)ne(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0,fe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function je(I){let b=n.get(I),H=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){let ce=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ce){let ee=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ce.removeEventListener("dispose",ee)};ce.addEventListener("dispose",ee),b.__depthDisposeCallback=ee}b.__boundDepthTexture=ce}if(I.depthTexture&&!b.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");it(b.__webglFramebuffer,I)}else if(H){b.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ce]),b.__webglDepthbuffer[ce]===void 0)b.__webglDepthbuffer[ce]=i.createRenderbuffer(),Fe(b.__webglDepthbuffer[ce],I,!1);else{let ee=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=b.__webglDepthbuffer[ce];i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,fe)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Fe(b.__webglDepthbuffer,I,!1);else{let ce=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,ee)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Qe(I,b,H){let ce=n.get(I);b!==void 0&&ke(ce.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&je(I)}function ie(I){let b=I.texture,H=n.get(I),ce=n.get(b);I.addEventListener("dispose",N);let ee=I.textures,fe=I.isWebGLCubeRenderTarget===!0,Ke=ee.length>1;if(Ke||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=b.version,o.memory.textures++),fe){H.__webglFramebuffer=[];for(let De=0;De<6;De++)if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer[De]=[];for(let ze=0;ze<b.mipmaps.length;ze++)H.__webglFramebuffer[De][ze]=i.createFramebuffer()}else H.__webglFramebuffer[De]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer=[];for(let De=0;De<b.mipmaps.length;De++)H.__webglFramebuffer[De]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Ke)for(let De=0,ze=ee.length;De<ze;De++){let lt=n.get(ee[De]);lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&ne(I)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let De=0;De<ee.length;De++){let ze=ee[De];H.__webglColorRenderbuffer[De]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[De]);let lt=r.convert(ze.format,ze.colorSpace),Ee=r.convert(ze.type),$e=R(ze.internalFormat,lt,Ee,ze.colorSpace,I.isXRRenderTarget===!0),le=X(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,le,$e,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,H.__webglColorRenderbuffer[De])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Fe(H.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(fe){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),nt(i.TEXTURE_CUBE_MAP,b);for(let De=0;De<6;De++)if(b.mipmaps&&b.mipmaps.length>0)for(let ze=0;ze<b.mipmaps.length;ze++)ke(H.__webglFramebuffer[De][ze],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+De,ze);else ke(H.__webglFramebuffer[De],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0);v(b)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ke){for(let De=0,ze=ee.length;De<ze;De++){let lt=ee[De],Ee=n.get(lt);t.bindTexture(i.TEXTURE_2D,Ee.__webglTexture),nt(i.TEXTURE_2D,lt),ke(H.__webglFramebuffer,I,lt,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,0),v(lt)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let De=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(De=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(De,ce.__webglTexture),nt(De,b),b.mipmaps&&b.mipmaps.length>0)for(let ze=0;ze<b.mipmaps.length;ze++)ke(H.__webglFramebuffer[ze],I,b,i.COLOR_ATTACHMENT0,De,ze);else ke(H.__webglFramebuffer,I,b,i.COLOR_ATTACHMENT0,De,0);v(b)&&p(De),t.unbindTexture()}I.depthBuffer&&je(I)}function Ie(I){let b=I.textures;for(let H=0,ce=b.length;H<ce;H++){let ee=b[H];if(v(ee)){let fe=S(I),Ke=n.get(ee).__webglTexture;t.bindTexture(fe,Ke),p(fe),t.unbindTexture()}}}let ut=[],z=[];function Mt(I){if(I.samples>0){if(ne(I)===!1){let b=I.textures,H=I.width,ce=I.height,ee=i.COLOR_BUFFER_BIT,fe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ke=n.get(I),De=b.length>1;if(De)for(let ze=0;ze<b.length;ze++)t.bindFramebuffer(i.FRAMEBUFFER,Ke.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ke.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ke.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer);for(let ze=0;ze<b.length;ze++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),De){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ke.__webglColorRenderbuffer[ze]);let lt=n.get(b[ze]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,lt,0)}i.blitFramebuffer(0,0,H,ce,0,0,H,ce,ee,i.NEAREST),c===!0&&(ut.length=0,z.length=0,ut.push(i.COLOR_ATTACHMENT0+ze),I.depthBuffer&&I.resolveDepthBuffer===!1&&(ut.push(fe),z.push(fe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,z)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ut))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),De)for(let ze=0;ze<b.length;ze++){t.bindFramebuffer(i.FRAMEBUFFER,Ke.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.RENDERBUFFER,Ke.__webglColorRenderbuffer[ze]);let lt=n.get(b[ze]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ke.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.TEXTURE_2D,lt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ke.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let b=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function X(I){return Math.min(s.maxSamples,I.samples)}function ne(I){let b=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ye(I){let b=o.render.frame;u.get(I)!==b&&(u.set(I,b),I.update())}function Ne(I,b){let H=I.colorSpace,ce=I.format,ee=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||H!==yi&&H!==ds&&(kt.getTransfer(H)===qt?(ce!==Si||ee!==Xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),b}function pe(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(h.width=I.naturalWidth||I.width,h.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(h.width=I.displayWidth,h.height=I.displayHeight):(h.width=I.width,h.height=I.height),h}this.allocateTextureUnit=W,this.resetTextureUnits=G,this.setTexture2D=te,this.setTexture2DArray=j,this.setTexture3D=ue,this.setTextureCube=J,this.rebindTextures=Qe,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=Ie,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=ke,this.useMultisampledRTT=ne}function Qx(i,e){function t(n,s=ds){let r,o=kt.getTransfer(s);if(n===Xi)return i.UNSIGNED_BYTE;if(n===gc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===vc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===th)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ql)return i.BYTE;if(n===eh)return i.SHORT;if(n===$r)return i.UNSIGNED_SHORT;if(n===mc)return i.INT;if(n===ks)return i.UNSIGNED_INT;if(n===Mi)return i.FLOAT;if(n===Yr)return i.HALF_FLOAT;if(n===nh)return i.ALPHA;if(n===ih)return i.RGB;if(n===Si)return i.RGBA;if(n===sh)return i.LUMINANCE;if(n===rh)return i.LUMINANCE_ALPHA;if(n===Zs)return i.DEPTH_COMPONENT;if(n===js)return i.DEPTH_STENCIL;if(n===oh)return i.RED;if(n===xc)return i.RED_INTEGER;if(n===ah)return i.RG;if(n===yc)return i.RG_INTEGER;if(n===_c)return i.RGBA_INTEGER;if(n===Do||n===Uo||n===No||n===Fo)if(o===qt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Do)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Do)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bc||n===wc||n===Mc||n===Sc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===bc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Mc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ec||n===Tc||n===Ac)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ec||n===Tc)return o===qt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ac)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Cc||n===Rc||n===Ic||n===Pc||n===Lc||n===kc||n===Dc||n===Uc||n===Nc||n===Fc||n===Oc||n===Bc||n===zc||n===Vc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Cc)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Rc)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ic)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pc)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Lc)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===kc)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Dc)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Uc)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nc)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fc)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oc)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bc)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zc)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vc)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Oo||n===Hc||n===Gc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Oo)return o===qt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ch||n===Wc||n===Xc||n===qc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Oo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var e0={type:"move"},Wo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new En,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new En,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new En,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(let w of e.hand.values()){let v=t.getJointPose(w,n),p=this._getHandJoint(h,w);v!==null&&(p.matrix.fromArray(v.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=v.radius),p.visible=v!==null}let u=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],f=u.position.distanceTo(d.position),m=.02,l=.005;h.inputState.pinching&&f>m+l?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&f<=m-l&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(e0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new En;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},t0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n0=`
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

}`,Ih=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new ci,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new li({vertexShader:t0,fragmentShader:n0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Jt(new Ni(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ph=class extends cs{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,h=null,u=null,d=null,f=null,m=null,l=null,w=new Ih,v=t.getContextAttributes(),p=null,S=null,R=[],M=[],O=new Ct,D=null,N=new Sn;N.viewport=new $t;let U=new Sn;U.viewport=new $t;let T=[N,U],_=new ic,F=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(de){let xe=R[de];return xe===void 0&&(xe=new Wo,R[de]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(de){let xe=R[de];return xe===void 0&&(xe=new Wo,R[de]=xe),xe.getGripSpace()},this.getHand=function(de){let xe=R[de];return xe===void 0&&(xe=new Wo,R[de]=xe),xe.getHandSpace()};function W(de){let xe=M.indexOf(de.inputSource);if(xe===-1)return;let ke=R[xe];ke!==void 0&&(ke.update(de.inputSource,de.frame,h||o),ke.dispatchEvent({type:de.type,data:de.inputSource}))}function Z(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",te);for(let de=0;de<R.length;de++){let xe=M[de];xe!==null&&(M[de]=null,R[de].disconnect(xe))}F=null,G=null,w.reset(),e.setRenderTarget(p),m=null,f=null,d=null,s=null,S=null,st.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(O.width,O.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(de){r=de,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(de){a=de,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(de){h=de},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d},this.getFrame=function(){return l},this.getSession=function(){return s},this.setSession=async function(de){if(s=de,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",te),v.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(O),s.renderState.layers===void 0){let xe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,xe),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new _i(m.framebufferWidth,m.framebufferHeight,{format:Si,type:Xi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let xe=null,ke=null,Fe=null;v.depth&&(Fe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=v.stencil?js:Zs,ke=v.stencil?cr:ks);let it={colorFormat:t.RGBA8,depthFormat:Fe,scaleFactor:r};d=new XRWebGLBinding(s,t),f=d.createProjectionLayer(it),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new _i(f.textureWidth,f.textureHeight,{format:Si,type:Xi,depthTexture:new Eo(f.textureWidth,f.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await s.requestReferenceSpace(a),st.setContext(s),st.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return w.getDepthTexture()};function te(de){for(let xe=0;xe<de.removed.length;xe++){let ke=de.removed[xe],Fe=M.indexOf(ke);Fe>=0&&(M[Fe]=null,R[Fe].disconnect(ke))}for(let xe=0;xe<de.added.length;xe++){let ke=de.added[xe],Fe=M.indexOf(ke);if(Fe===-1){for(let je=0;je<R.length;je++)if(je>=M.length){M.push(ke),Fe=je;break}else if(M[je]===null){M[je]=ke,Fe=je;break}if(Fe===-1)break}let it=R[Fe];it&&it.connect(ke)}}let j=new Y,ue=new Y;function J(de,xe,ke){j.setFromMatrixPosition(xe.matrixWorld),ue.setFromMatrixPosition(ke.matrixWorld);let Fe=j.distanceTo(ue),it=xe.projectionMatrix.elements,je=ke.projectionMatrix.elements,Qe=it[14]/(it[10]-1),ie=it[14]/(it[10]+1),Ie=(it[9]+1)/it[5],ut=(it[9]-1)/it[5],z=(it[8]-1)/it[0],Mt=(je[8]+1)/je[0],X=Qe*z,ne=Qe*Mt,ye=Fe/(-z+Mt),Ne=ye*-z;if(xe.matrixWorld.decompose(de.position,de.quaternion,de.scale),de.translateX(Ne),de.translateZ(ye),de.matrixWorld.compose(de.position,de.quaternion,de.scale),de.matrixWorldInverse.copy(de.matrixWorld).invert(),it[10]===-1)de.projectionMatrix.copy(xe.projectionMatrix),de.projectionMatrixInverse.copy(xe.projectionMatrixInverse);else{let pe=Qe+ye,I=ie+ye,b=X-Ne,H=ne+(Fe-Ne),ce=Ie*ie/I*pe,ee=ut*ie/I*pe;de.projectionMatrix.makePerspective(b,H,ce,ee,pe,I),de.projectionMatrixInverse.copy(de.projectionMatrix).invert()}}function Re(de,xe){xe===null?de.matrixWorld.copy(de.matrix):de.matrixWorld.multiplyMatrices(xe.matrixWorld,de.matrix),de.matrixWorldInverse.copy(de.matrixWorld).invert()}this.updateCamera=function(de){if(s===null)return;let xe=de.near,ke=de.far;w.texture!==null&&(w.depthNear>0&&(xe=w.depthNear),w.depthFar>0&&(ke=w.depthFar)),_.near=U.near=N.near=xe,_.far=U.far=N.far=ke,(F!==_.near||G!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),F=_.near,G=_.far),N.layers.mask=de.layers.mask|2,U.layers.mask=de.layers.mask|4,_.layers.mask=N.layers.mask|U.layers.mask;let Fe=de.parent,it=_.cameras;Re(_,Fe);for(let je=0;je<it.length;je++)Re(it[je],Fe);it.length===2?J(_,N,U):_.projectionMatrix.copy(N.projectionMatrix),Me(de,_,Fe)};function Me(de,xe,ke){ke===null?de.matrix.copy(xe.matrixWorld):(de.matrix.copy(ke.matrixWorld),de.matrix.invert(),de.matrix.multiply(xe.matrixWorld)),de.matrix.decompose(de.position,de.quaternion,de.scale),de.updateMatrixWorld(!0),de.projectionMatrix.copy(xe.projectionMatrix),de.projectionMatrixInverse.copy(xe.projectionMatrixInverse),de.isPerspectiveCamera&&(de.fov=Or*2*Math.atan(1/de.projectionMatrix.elements[5]),de.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(de){c=de,f!==null&&(f.fixedFoveation=de),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=de)},this.hasDepthSensing=function(){return w.texture!==null},this.getDepthSensingMesh=function(){return w.getMesh(_)};let Ge=null;function nt(de,xe){if(u=xe.getViewerPose(h||o),l=xe,u!==null){let ke=u.views;m!==null&&(e.setRenderTargetFramebuffer(S,m.framebuffer),e.setRenderTarget(S));let Fe=!1;ke.length!==_.cameras.length&&(_.cameras.length=0,Fe=!0);for(let je=0;je<ke.length;je++){let Qe=ke[je],ie=null;if(m!==null)ie=m.getViewport(Qe);else{let ut=d.getViewSubImage(f,Qe);ie=ut.viewport,je===0&&(e.setRenderTargetTextures(S,ut.colorTexture,f.ignoreDepthValues?void 0:ut.depthStencilTexture),e.setRenderTarget(S))}let Ie=T[je];Ie===void 0&&(Ie=new Sn,Ie.layers.enable(je),Ie.viewport=new $t,T[je]=Ie),Ie.matrix.fromArray(Qe.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(Qe.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(ie.x,ie.y,ie.width,ie.height),je===0&&(_.matrix.copy(Ie.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),Fe===!0&&_.cameras.push(Ie)}let it=s.enabledFeatures;if(it&&it.includes("depth-sensing")){let je=d.getDepthInformation(ke[0]);je&&je.isValid&&je.texture&&w.init(e,je,s.renderState)}}for(let ke=0;ke<R.length;ke++){let Fe=M[ke],it=R[ke];Fe!==null&&it!==void 0&&it.update(Fe,xe,h||o)}Ge&&Ge(de,xe),xe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xe}),l=null}let st=new Xu;st.setAnimationLoop(nt),this.setAnimationLoop=function(de){Ge=de},this.dispose=function(){}}},fr=new Di,i0=new Lt;function s0(i,e){function t(v,p){v.matrixAutoUpdate===!0&&v.updateMatrix(),p.value.copy(v.matrix)}function n(v,p){p.color.getRGB(v.fogColor.value,ph(i)),p.isFog?(v.fogNear.value=p.near,v.fogFar.value=p.far):p.isFogExp2&&(v.fogDensity.value=p.density)}function s(v,p,S,R,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(v,p):p.isMeshToonMaterial?(r(v,p),d(v,p)):p.isMeshPhongMaterial?(r(v,p),u(v,p)):p.isMeshStandardMaterial?(r(v,p),f(v,p),p.isMeshPhysicalMaterial&&m(v,p,M)):p.isMeshMatcapMaterial?(r(v,p),l(v,p)):p.isMeshDepthMaterial?r(v,p):p.isMeshDistanceMaterial?(r(v,p),w(v,p)):p.isMeshNormalMaterial?r(v,p):p.isLineBasicMaterial?(o(v,p),p.isLineDashedMaterial&&a(v,p)):p.isPointsMaterial?c(v,p,S,R):p.isSpriteMaterial?h(v,p):p.isShadowMaterial?(v.color.value.copy(p.color),v.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(v,p){v.opacity.value=p.opacity,p.color&&v.diffuse.value.copy(p.color),p.emissive&&v.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(v.map.value=p.map,t(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.bumpMap&&(v.bumpMap.value=p.bumpMap,t(p.bumpMap,v.bumpMapTransform),v.bumpScale.value=p.bumpScale,p.side===pn&&(v.bumpScale.value*=-1)),p.normalMap&&(v.normalMap.value=p.normalMap,t(p.normalMap,v.normalMapTransform),v.normalScale.value.copy(p.normalScale),p.side===pn&&v.normalScale.value.negate()),p.displacementMap&&(v.displacementMap.value=p.displacementMap,t(p.displacementMap,v.displacementMapTransform),v.displacementScale.value=p.displacementScale,v.displacementBias.value=p.displacementBias),p.emissiveMap&&(v.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,v.emissiveMapTransform)),p.specularMap&&(v.specularMap.value=p.specularMap,t(p.specularMap,v.specularMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest);let S=e.get(p),R=S.envMap,M=S.envMapRotation;R&&(v.envMap.value=R,fr.copy(M),fr.x*=-1,fr.y*=-1,fr.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(fr.y*=-1,fr.z*=-1),v.envMapRotation.value.setFromMatrix4(i0.makeRotationFromEuler(fr)),v.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=p.reflectivity,v.ior.value=p.ior,v.refractionRatio.value=p.refractionRatio),p.lightMap&&(v.lightMap.value=p.lightMap,v.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,v.lightMapTransform)),p.aoMap&&(v.aoMap.value=p.aoMap,v.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,v.aoMapTransform))}function o(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,p.map&&(v.map.value=p.map,t(p.map,v.mapTransform))}function a(v,p){v.dashSize.value=p.dashSize,v.totalSize.value=p.dashSize+p.gapSize,v.scale.value=p.scale}function c(v,p,S,R){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.size.value=p.size*S,v.scale.value=R*.5,p.map&&(v.map.value=p.map,t(p.map,v.uvTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function h(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.rotation.value=p.rotation,p.map&&(v.map.value=p.map,t(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function u(v,p){v.specular.value.copy(p.specular),v.shininess.value=Math.max(p.shininess,1e-4)}function d(v,p){p.gradientMap&&(v.gradientMap.value=p.gradientMap)}function f(v,p){v.metalness.value=p.metalness,p.metalnessMap&&(v.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,v.metalnessMapTransform)),v.roughness.value=p.roughness,p.roughnessMap&&(v.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,v.roughnessMapTransform)),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)}function m(v,p,S){v.ior.value=p.ior,p.sheen>0&&(v.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),v.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(v.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,v.sheenColorMapTransform)),p.sheenRoughnessMap&&(v.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,v.sheenRoughnessMapTransform))),p.clearcoat>0&&(v.clearcoat.value=p.clearcoat,v.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(v.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,v.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(v.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===pn&&v.clearcoatNormalScale.value.negate())),p.dispersion>0&&(v.dispersion.value=p.dispersion),p.iridescence>0&&(v.iridescence.value=p.iridescence,v.iridescenceIOR.value=p.iridescenceIOR,v.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(v.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,v.iridescenceMapTransform)),p.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),p.transmission>0&&(v.transmission.value=p.transmission,v.transmissionSamplerMap.value=S.texture,v.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(v.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,v.transmissionMapTransform)),v.thickness.value=p.thickness,p.thicknessMap&&(v.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=p.attenuationDistance,v.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(v.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(v.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=p.specularIntensity,v.specularColor.value.copy(p.specularColor),p.specularColorMap&&(v.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,v.specularColorMapTransform)),p.specularIntensityMap&&(v.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,v.specularIntensityMapTransform))}function l(v,p){p.matcap&&(v.matcap.value=p.matcap)}function w(v,p){let S=e.get(p).light;v.referencePosition.value.setFromMatrixPosition(S.matrixWorld),v.nearDistance.value=S.shadow.camera.near,v.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function r0(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,R){let M=R.program;n.uniformBlockBinding(S,M)}function h(S,R){let M=s[S.id];M===void 0&&(l(S),M=u(S),s[S.id]=M,S.addEventListener("dispose",v));let O=R.program;n.updateUBOMapping(S,O);let D=e.render.frame;r[S.id]!==D&&(f(S),r[S.id]=D)}function u(S){let R=d();S.__bindingPointIndex=R;let M=i.createBuffer(),O=S.__size,D=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,O,D),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,R,M),M}function d(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let R=s[S.id],M=S.uniforms,O=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let D=0,N=M.length;D<N;D++){let U=Array.isArray(M[D])?M[D]:[M[D]];for(let T=0,_=U.length;T<_;T++){let F=U[T];if(m(F,D,T,O)===!0){let G=F.__offset,W=Array.isArray(F.value)?F.value:[F.value],Z=0;for(let te=0;te<W.length;te++){let j=W[te],ue=w(j);typeof j=="number"||typeof j=="boolean"?(F.__data[0]=j,i.bufferSubData(i.UNIFORM_BUFFER,G+Z,F.__data)):j.isMatrix3?(F.__data[0]=j.elements[0],F.__data[1]=j.elements[1],F.__data[2]=j.elements[2],F.__data[3]=0,F.__data[4]=j.elements[3],F.__data[5]=j.elements[4],F.__data[6]=j.elements[5],F.__data[7]=0,F.__data[8]=j.elements[6],F.__data[9]=j.elements[7],F.__data[10]=j.elements[8],F.__data[11]=0):(j.toArray(F.__data,Z),Z+=ue.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,F.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(S,R,M,O){let D=S.value,N=R+"_"+M;if(O[N]===void 0)return typeof D=="number"||typeof D=="boolean"?O[N]=D:O[N]=D.clone(),!0;{let U=O[N];if(typeof D=="number"||typeof D=="boolean"){if(U!==D)return O[N]=D,!0}else if(U.equals(D)===!1)return U.copy(D),!0}return!1}function l(S){let R=S.uniforms,M=0,O=16;for(let N=0,U=R.length;N<U;N++){let T=Array.isArray(R[N])?R[N]:[R[N]];for(let _=0,F=T.length;_<F;_++){let G=T[_],W=Array.isArray(G.value)?G.value:[G.value];for(let Z=0,te=W.length;Z<te;Z++){let j=W[Z],ue=w(j),J=M%O,Re=J%ue.boundary,Me=J+Re;M+=Re,Me!==0&&O-Me<ue.storage&&(M+=O-Me),G.__data=new Float32Array(ue.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=M,M+=ue.storage}}}let D=M%O;return D>0&&(M+=O-D),S.__size=M,S.__cache={},this}function w(S){let R={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(R.boundary=4,R.storage=4):S.isVector2?(R.boundary=8,R.storage=8):S.isVector3||S.isColor?(R.boundary=16,R.storage=12):S.isVector4?(R.boundary=16,R.storage=16):S.isMatrix3?(R.boundary=48,R.storage=48):S.isMatrix4?(R.boundary=64,R.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),R}function v(S){let R=S.target;R.removeEventListener("dispose",v);let M=o.indexOf(R.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:c,update:h,dispose:p}}var jr=class{constructor(e={}){let{canvas:t=gu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let l=new Uint32Array(4),w=new Int32Array(4),v=null,p=null,S=[],R=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Rn,this.toneMapping=hi,this.toneMappingExposure=1;let M=this,O=!1,D=0,N=0,U=null,T=-1,_=null,F=new $t,G=new $t,W=null,Z=new yt(0),te=0,j=t.width,ue=t.height,J=1,Re=null,Me=null,Ge=new $t(0,0,j,ue),nt=new $t(0,0,j,ue),st=!1,de=new Hr,xe=!1,ke=!1,Fe=new Lt,it=new Lt,je=new Y,Qe=new $t,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function ut(){return U===null?J:1}let z=n;function Mt(E,q){return t.getContext(E,q)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${sc}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",We,!1),z===null){let q="webgl2";if(z=Mt(q,E),z===null)throw Mt(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let X,ne,ye,Ne,pe,I,b,H,ce,ee,fe,Ke,De,ze,lt,Ee,$e,le,Se,ge,Ye,Ce,at,B;function we(){X=new wv(z),X.init(),Ce=new Qx(z,X),ne=new gv(z,X,e,Ce),ye=new Kx(z,X),ne.reverseDepthBuffer&&f&&ye.buffers.depth.setReversed(!0),Ne=new Ev(z),pe=new Ox,I=new jx(z,X,ye,pe,ne,Ce,Ne),b=new xv(M),H=new bv(M),ce=new Lp(z),at=new pv(z,ce),ee=new Mv(z,ce,Ne,at),fe=new Av(z,ee,ce,Ne),Se=new Tv(z,ne,I),Ee=new vv(pe),Ke=new Fx(M,b,H,X,ne,at,Ee),De=new s0(M,pe),ze=new zx,lt=new qx(X),le=new fv(M,b,H,ye,fe,m,c),$e=new Zx(M,fe,ne),B=new r0(z,Ne,ne,ye),ge=new mv(z,X,Ne),Ye=new Sv(z,X,Ne),Ne.programs=Ke.programs,M.capabilities=ne,M.extensions=X,M.properties=pe,M.renderLists=ze,M.shadowMap=$e,M.state=ye,M.info=Ne}we();let oe=new Ph(M,z);this.xr=oe,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let E=X.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=X.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(E){E!==void 0&&(J=E,this.setSize(j,ue,!1))},this.getSize=function(E){return E.set(j,ue)},this.setSize=function(E,q,ae=!0){if(oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=E,ue=q,t.width=Math.floor(E*J),t.height=Math.floor(q*J),ae===!0&&(t.style.width=E+"px",t.style.height=q+"px"),this.setViewport(0,0,E,q)},this.getDrawingBufferSize=function(E){return E.set(j*J,ue*J).floor()},this.setDrawingBufferSize=function(E,q,ae){j=E,ue=q,J=ae,t.width=Math.floor(E*ae),t.height=Math.floor(q*ae),this.setViewport(0,0,E,q)},this.getCurrentViewport=function(E){return E.copy(F)},this.getViewport=function(E){return E.copy(Ge)},this.setViewport=function(E,q,ae,y){E.isVector4?Ge.set(E.x,E.y,E.z,E.w):Ge.set(E,q,ae,y),ye.viewport(F.copy(Ge).multiplyScalar(J).round())},this.getScissor=function(E){return E.copy(nt)},this.setScissor=function(E,q,ae,y){E.isVector4?nt.set(E.x,E.y,E.z,E.w):nt.set(E,q,ae,y),ye.scissor(G.copy(nt).multiplyScalar(J).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(E){ye.setScissorTest(st=E)},this.setOpaqueSort=function(E){Re=E},this.setTransparentSort=function(E){Me=E},this.getClearColor=function(E){return E.copy(le.getClearColor())},this.setClearColor=function(){le.setClearColor.apply(le,arguments)},this.getClearAlpha=function(){return le.getClearAlpha()},this.setClearAlpha=function(){le.setClearAlpha.apply(le,arguments)},this.clear=function(E=!0,q=!0,ae=!0){let y=0;if(E){let A=!1;if(U!==null){let V=U.texture.format;A=V===_c||V===yc||V===xc}if(A){let V=U.texture.type,he=V===Xi||V===ks||V===$r||V===cr||V===gc||V===vc,Te=le.getClearColor(),Oe=le.getClearAlpha(),rt=Te.r,et=Te.g,Pe=Te.b;he?(l[0]=rt,l[1]=et,l[2]=Pe,l[3]=Oe,z.clearBufferuiv(z.COLOR,0,l)):(w[0]=rt,w[1]=et,w[2]=Pe,w[3]=Oe,z.clearBufferiv(z.COLOR,0,w))}else y|=z.COLOR_BUFFER_BIT}q&&(y|=z.DEPTH_BUFFER_BIT),ae&&(y|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",We,!1),le.dispose(),ze.dispose(),lt.dispose(),pe.dispose(),b.dispose(),H.dispose(),fe.dispose(),at.dispose(),B.dispose(),Ke.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Qn),oe.removeEventListener("sessionend",di),un.stop()};function ve(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function Ve(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;let E=Ne.autoReset,q=$e.enabled,ae=$e.autoUpdate,y=$e.needsUpdate,A=$e.type;we(),Ne.autoReset=E,$e.enabled=q,$e.autoUpdate=ae,$e.needsUpdate=y,$e.type=A}function We(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function gt(E){let q=E.target;q.removeEventListener("dispose",gt),Dt(q)}function Dt(E){Ut(E),pe.remove(E)}function Ut(E){let q=pe.get(E).programs;q!==void 0&&(q.forEach(function(ae){Ke.releaseProgram(ae)}),E.isShaderMaterial&&Ke.releaseShaderCache(E))}this.renderBufferDirect=function(E,q,ae,y,A,V){q===null&&(q=ie);let he=A.isMesh&&A.matrixWorld.determinant()<0,Te=ui(E,q,ae,y,A);ye.setMaterial(y,he);let Oe=ae.index,rt=1;if(y.wireframe===!0){if(Oe=ee.getWireframeAttribute(ae),Oe===void 0)return;rt=2}let et=ae.drawRange,Pe=ae.attributes.position,ht=et.start*rt,mt=(et.start+et.count)*rt;V!==null&&(ht=Math.max(ht,V.start*rt),mt=Math.min(mt,(V.start+V.count)*rt)),Oe!==null?(ht=Math.max(ht,0),mt=Math.min(mt,Oe.count)):Pe!=null&&(ht=Math.max(ht,0),mt=Math.min(mt,Pe.count));let Ht=mt-ht;if(Ht<0||Ht===1/0)return;at.setup(A,y,Te,ae,Oe);let Bt,Rt=ge;if(Oe!==null&&(Bt=ce.get(Oe),Rt=Ye,Rt.setIndex(Bt)),A.isMesh)y.wireframe===!0?(ye.setLineWidth(y.wireframeLinewidth*ut()),Rt.setMode(z.LINES)):Rt.setMode(z.TRIANGLES);else if(A.isLine){let ft=y.linewidth;ft===void 0&&(ft=1),ye.setLineWidth(ft*ut()),A.isLineSegments?Rt.setMode(z.LINES):A.isLineLoop?Rt.setMode(z.LINE_LOOP):Rt.setMode(z.LINE_STRIP)}else A.isPoints?Rt.setMode(z.POINTS):A.isSprite&&Rt.setMode(z.TRIANGLES);if(A.isBatchedMesh)if(A._multiDrawInstances!==null)Rt.renderMultiDrawInstances(A._multiDrawStarts,A._multiDrawCounts,A._multiDrawCount,A._multiDrawInstances);else if(X.get("WEBGL_multi_draw"))Rt.renderMultiDraw(A._multiDrawStarts,A._multiDrawCounts,A._multiDrawCount);else{let ft=A._multiDrawStarts,Nt=A._multiDrawCounts,_t=A._multiDrawCount,nn=Oe?ce.get(Oe).bytesPerElement:1,pi=pe.get(y).currentProgram.getUniforms();for(let Cn=0;Cn<_t;Cn++)pi.setValue(z,"_gl_DrawID",Cn),Rt.render(ft[Cn]/nn,Nt[Cn])}else if(A.isInstancedMesh)Rt.renderInstances(ht,Ht,A.count);else if(ae.isInstancedBufferGeometry){let ft=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,Nt=Math.min(ae.instanceCount,ft);Rt.renderInstances(ht,Ht,Nt)}else Rt.render(ht,Ht)};function St(E,q,ae){E.transparent===!0&&E.side===Pn&&E.forceSinglePass===!1?(E.side=pn,E.needsUpdate=!0,Gn(E,q,ae),E.side=ai,E.needsUpdate=!0,Gn(E,q,ae),E.side=Pn):Gn(E,q,ae)}this.compile=function(E,q,ae=null){ae===null&&(ae=E),p=lt.get(ae),p.init(q),R.push(p),ae.traverseVisible(function(A){A.isLight&&A.layers.test(q.layers)&&(p.pushLight(A),A.castShadow&&p.pushShadow(A))}),E!==ae&&E.traverseVisible(function(A){A.isLight&&A.layers.test(q.layers)&&(p.pushLight(A),A.castShadow&&p.pushShadow(A))}),p.setupLights();let y=new Set;return E.traverse(function(A){if(!(A.isMesh||A.isPoints||A.isLine||A.isSprite))return;let V=A.material;if(V)if(Array.isArray(V))for(let he=0;he<V.length;he++){let Te=V[he];St(Te,ae,A),y.add(Te)}else St(V,ae,A),y.add(V)}),R.pop(),p=null,y},this.compileAsync=function(E,q,ae=null){let y=this.compile(E,q,ae);return new Promise(A=>{function V(){if(y.forEach(function(he){pe.get(he).currentProgram.isReady()&&y.delete(he)}),y.size===0){A(E);return}setTimeout(V,10)}X.get("KHR_parallel_shader_compile")!==null?V():setTimeout(V,10)})};let dn=null;function Gt(E){dn&&dn(E)}function Qn(){un.stop()}function di(){un.start()}let un=new Xu;un.setAnimationLoop(Gt),typeof self<"u"&&un.setContext(self),this.setAnimationLoop=function(E){dn=E,oe.setAnimationLoop(E),E===null?un.stop():un.start()},oe.addEventListener("sessionstart",Qn),oe.addEventListener("sessionend",di),this.render=function(E,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(q),q=oe.getCamera()),E.isScene===!0&&E.onBeforeRender(M,E,q,U),p=lt.get(E,R.length),p.init(q),R.push(p),it.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),de.setFromProjectionMatrix(it),ke=this.localClippingEnabled,xe=Ee.init(this.clippingPlanes,ke),v=ze.get(E,S.length),v.init(),S.push(v),oe.enabled===!0&&oe.isPresenting===!0){let V=M.xr.getDepthSensingMesh();V!==null&&Yt(V,q,-1/0,M.sortObjects)}Yt(E,q,0,M.sortObjects),v.finish(),M.sortObjects===!0&&v.sort(Re,Me),Ie=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,Ie&&le.addToRenderList(v,E),this.info.render.frame++,xe===!0&&Ee.beginShadows();let ae=p.state.shadowsArray;$e.render(ae,E,q),xe===!0&&Ee.endShadows(),this.info.autoReset===!0&&this.info.reset();let y=v.opaque,A=v.transmissive;if(p.setupLights(),q.isArrayCamera){let V=q.cameras;if(A.length>0)for(let he=0,Te=V.length;he<Te;he++){let Oe=V[he];rn(y,A,E,Oe)}Ie&&le.render(E);for(let he=0,Te=V.length;he<Te;he++){let Oe=V[he];Tn(v,E,Oe,Oe.viewport)}}else A.length>0&&rn(y,A,E,q),Ie&&le.render(E),Tn(v,E,q);U!==null&&(I.updateMultisampleRenderTarget(U),I.updateRenderTargetMipmap(U)),E.isScene===!0&&E.onAfterRender(M,E,q),at.resetDefaultState(),T=-1,_=null,R.pop(),R.length>0?(p=R[R.length-1],xe===!0&&Ee.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?v=S[S.length-1]:v=null};function Yt(E,q,ae,y){if(E.visible===!1)return;if(E.layers.test(q.layers)){if(E.isGroup)ae=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(q);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||de.intersectsSprite(E)){y&&Qe.setFromMatrixPosition(E.matrixWorld).applyMatrix4(it);let he=fe.update(E),Te=E.material;Te.visible&&v.push(E,he,Te,ae,Qe.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||de.intersectsObject(E))){let he=fe.update(E),Te=E.material;if(y&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Qe.copy(E.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),Qe.copy(he.boundingSphere.center)),Qe.applyMatrix4(E.matrixWorld).applyMatrix4(it)),Array.isArray(Te)){let Oe=he.groups;for(let rt=0,et=Oe.length;rt<et;rt++){let Pe=Oe[rt],ht=Te[Pe.materialIndex];ht&&ht.visible&&v.push(E,he,ht,ae,Qe.z,Pe)}}else Te.visible&&v.push(E,he,Te,ae,Qe.z,null)}}let V=E.children;for(let he=0,Te=V.length;he<Te;he++)Yt(V[he],q,ae,y)}function Tn(E,q,ae,y){let A=E.opaque,V=E.transmissive,he=E.transparent;p.setupLightsView(ae),xe===!0&&Ee.setGlobalState(M.clippingPlanes,ae),y&&ye.viewport(F.copy(y)),A.length>0&&ei(A,q,ae),V.length>0&&ei(V,q,ae),he.length>0&&ei(he,q,ae),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function rn(E,q,ae,y){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[y.id]===void 0&&(p.state.transmissionRenderTarget[y.id]=new _i(1,1,{generateMipmaps:!0,type:X.has("EXT_color_buffer_half_float")||X.has("EXT_color_buffer_float")?Yr:Xi,minFilter:Ls,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:kt.workingColorSpace}));let V=p.state.transmissionRenderTarget[y.id],he=y.viewport||F;V.setSize(he.z,he.w);let Te=M.getRenderTarget();M.setRenderTarget(V),M.getClearColor(Z),te=M.getClearAlpha(),te<1&&M.setClearColor(16777215,.5),M.clear(),Ie&&le.render(ae);let Oe=M.toneMapping;M.toneMapping=hi;let rt=y.viewport;if(y.viewport!==void 0&&(y.viewport=void 0),p.setupLightsView(y),xe===!0&&Ee.setGlobalState(M.clippingPlanes,y),ei(E,ae,y),I.updateMultisampleRenderTarget(V),I.updateRenderTargetMipmap(V),X.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let Pe=0,ht=q.length;Pe<ht;Pe++){let mt=q[Pe],Ht=mt.object,Bt=mt.geometry,Rt=mt.material,ft=mt.group;if(Rt.side===Pn&&Ht.layers.test(y.layers)){let Nt=Rt.side;Rt.side=pn,Rt.needsUpdate=!0,ti(Ht,ae,y,Bt,Rt,ft),Rt.side=Nt,Rt.needsUpdate=!0,et=!0}}et===!0&&(I.updateMultisampleRenderTarget(V),I.updateRenderTargetMipmap(V))}M.setRenderTarget(Te),M.setClearColor(Z,te),rt!==void 0&&(y.viewport=rt),M.toneMapping=Oe}function ei(E,q,ae){let y=q.isScene===!0?q.overrideMaterial:null;for(let A=0,V=E.length;A<V;A++){let he=E[A],Te=he.object,Oe=he.geometry,rt=y===null?he.material:y,et=he.group;Te.layers.test(ae.layers)&&ti(Te,q,ae,Oe,rt,et)}}function ti(E,q,ae,y,A,V){E.onBeforeRender(M,q,ae,y,A,V),E.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),A.onBeforeRender(M,q,ae,y,E,V),A.transparent===!0&&A.side===Pn&&A.forceSinglePass===!1?(A.side=pn,A.needsUpdate=!0,M.renderBufferDirect(ae,q,y,A,E,V),A.side=ai,A.needsUpdate=!0,M.renderBufferDirect(ae,q,y,A,E,V),A.side=Pn):M.renderBufferDirect(ae,q,y,A,E,V),E.onAfterRender(M,q,ae,y,A,V)}function Gn(E,q,ae){q.isScene!==!0&&(q=ie);let y=pe.get(E),A=p.state.lights,V=p.state.shadowsArray,he=A.state.version,Te=Ke.getParameters(E,A.state,V,q,ae),Oe=Ke.getProgramCacheKey(Te),rt=y.programs;y.environment=E.isMeshStandardMaterial?q.environment:null,y.fog=q.fog,y.envMap=(E.isMeshStandardMaterial?H:b).get(E.envMap||y.environment),y.envMapRotation=y.environment!==null&&E.envMap===null?q.environmentRotation:E.envMapRotation,rt===void 0&&(E.addEventListener("dispose",gt),rt=new Map,y.programs=rt);let et=rt.get(Oe);if(et!==void 0){if(y.currentProgram===et&&y.lightsStateVersion===he)return Ei(E,Te),et}else Te.uniforms=Ke.getUniforms(E),E.onBeforeCompile(Te,M),et=Ke.acquireProgram(Te,Oe),rt.set(Oe,et),y.uniforms=Te.uniforms;let Pe=y.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Pe.clippingPlanes=Ee.uniform),Ei(E,Te),y.needsLights=fi(E),y.lightsStateVersion=he,y.needsLights&&(Pe.ambientLightColor.value=A.state.ambient,Pe.lightProbe.value=A.state.probe,Pe.directionalLights.value=A.state.directional,Pe.directionalLightShadows.value=A.state.directionalShadow,Pe.spotLights.value=A.state.spot,Pe.spotLightShadows.value=A.state.spotShadow,Pe.rectAreaLights.value=A.state.rectArea,Pe.ltc_1.value=A.state.rectAreaLTC1,Pe.ltc_2.value=A.state.rectAreaLTC2,Pe.pointLights.value=A.state.point,Pe.pointLightShadows.value=A.state.pointShadow,Pe.hemisphereLights.value=A.state.hemi,Pe.directionalShadowMap.value=A.state.directionalShadowMap,Pe.directionalShadowMatrix.value=A.state.directionalShadowMatrix,Pe.spotShadowMap.value=A.state.spotShadowMap,Pe.spotLightMatrix.value=A.state.spotLightMatrix,Pe.spotLightMap.value=A.state.spotLightMap,Pe.pointShadowMap.value=A.state.pointShadowMap,Pe.pointShadowMatrix.value=A.state.pointShadowMatrix),y.currentProgram=et,y.uniformsList=null,et}function An(E){if(E.uniformsList===null){let q=E.currentProgram.getUniforms();E.uniformsList=Kr.seqWithValue(q.seq,E.uniforms)}return E.uniformsList}function Ei(E,q){let ae=pe.get(E);ae.outputColorSpace=q.outputColorSpace,ae.batching=q.batching,ae.batchingColor=q.batchingColor,ae.instancing=q.instancing,ae.instancingColor=q.instancingColor,ae.instancingMorph=q.instancingMorph,ae.skinning=q.skinning,ae.morphTargets=q.morphTargets,ae.morphNormals=q.morphNormals,ae.morphColors=q.morphColors,ae.morphTargetsCount=q.morphTargetsCount,ae.numClippingPlanes=q.numClippingPlanes,ae.numIntersection=q.numClipIntersection,ae.vertexAlphas=q.vertexAlphas,ae.vertexTangents=q.vertexTangents,ae.toneMapping=q.toneMapping}function ui(E,q,ae,y,A){q.isScene!==!0&&(q=ie),I.resetTextureUnits();let V=q.fog,he=y.isMeshStandardMaterial?q.environment:null,Te=U===null?M.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:yi,Oe=(y.isMeshStandardMaterial?H:b).get(y.envMap||he),rt=y.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,et=!!ae.attributes.tangent&&(!!y.normalMap||y.anisotropy>0),Pe=!!ae.morphAttributes.position,ht=!!ae.morphAttributes.normal,mt=!!ae.morphAttributes.color,Ht=hi;y.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Ht=M.toneMapping);let Bt=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,Rt=Bt!==void 0?Bt.length:0,ft=pe.get(y),Nt=p.state.lights;if(xe===!0&&(ke===!0||E!==_)){let cn=E===_&&y.id===T;Ee.setState(y,E,cn)}let _t=!1;y.version===ft.__version?(ft.needsLights&&ft.lightsStateVersion!==Nt.state.version||ft.outputColorSpace!==Te||A.isBatchedMesh&&ft.batching===!1||!A.isBatchedMesh&&ft.batching===!0||A.isBatchedMesh&&ft.batchingColor===!0&&A.colorTexture===null||A.isBatchedMesh&&ft.batchingColor===!1&&A.colorTexture!==null||A.isInstancedMesh&&ft.instancing===!1||!A.isInstancedMesh&&ft.instancing===!0||A.isSkinnedMesh&&ft.skinning===!1||!A.isSkinnedMesh&&ft.skinning===!0||A.isInstancedMesh&&ft.instancingColor===!0&&A.instanceColor===null||A.isInstancedMesh&&ft.instancingColor===!1&&A.instanceColor!==null||A.isInstancedMesh&&ft.instancingMorph===!0&&A.morphTexture===null||A.isInstancedMesh&&ft.instancingMorph===!1&&A.morphTexture!==null||ft.envMap!==Oe||y.fog===!0&&ft.fog!==V||ft.numClippingPlanes!==void 0&&(ft.numClippingPlanes!==Ee.numPlanes||ft.numIntersection!==Ee.numIntersection)||ft.vertexAlphas!==rt||ft.vertexTangents!==et||ft.morphTargets!==Pe||ft.morphNormals!==ht||ft.morphColors!==mt||ft.toneMapping!==Ht||ft.morphTargetsCount!==Rt)&&(_t=!0):(_t=!0,ft.__version=y.version);let nn=ft.currentProgram;_t===!0&&(nn=Gn(y,q,A));let pi=!1,Cn=!1,an=!1,Et=nn.getUniforms(),Fn=ft.uniforms;if(ye.useProgram(nn.program)&&(pi=!0,Cn=!0,an=!0),y.id!==T&&(T=y.id,Cn=!0),pi||_!==E){ye.buffers.depth.getReversed()?(Fe.copy(E.projectionMatrix),xu(Fe),yu(Fe),Et.setValue(z,"projectionMatrix",Fe)):Et.setValue(z,"projectionMatrix",E.projectionMatrix),Et.setValue(z,"viewMatrix",E.matrixWorldInverse);let sn=Et.map.cameraPosition;sn!==void 0&&sn.setValue(z,je.setFromMatrixPosition(E.matrixWorld)),ne.logarithmicDepthBuffer&&Et.setValue(z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(y.isMeshPhongMaterial||y.isMeshToonMaterial||y.isMeshLambertMaterial||y.isMeshBasicMaterial||y.isMeshStandardMaterial||y.isShaderMaterial)&&Et.setValue(z,"isOrthographic",E.isOrthographicCamera===!0),_!==E&&(_=E,Cn=!0,an=!0)}if(A.isSkinnedMesh){Et.setOptional(z,A,"bindMatrix"),Et.setOptional(z,A,"bindMatrixInverse");let cn=A.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),Et.setValue(z,"boneTexture",cn.boneTexture,I))}A.isBatchedMesh&&(Et.setOptional(z,A,"batchingTexture"),Et.setValue(z,"batchingTexture",A._matricesTexture,I),Et.setOptional(z,A,"batchingIdTexture"),Et.setValue(z,"batchingIdTexture",A._indirectTexture,I),Et.setOptional(z,A,"batchingColorTexture"),A._colorsTexture!==null&&Et.setValue(z,"batchingColorTexture",A._colorsTexture,I));let Zt=ae.morphAttributes;if((Zt.position!==void 0||Zt.normal!==void 0||Zt.color!==void 0)&&Se.update(A,ae,nn),(Cn||ft.receiveShadow!==A.receiveShadow)&&(ft.receiveShadow=A.receiveShadow,Et.setValue(z,"receiveShadow",A.receiveShadow)),y.isMeshGouraudMaterial&&y.envMap!==null&&(Fn.envMap.value=Oe,Fn.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),y.isMeshStandardMaterial&&y.envMap===null&&q.environment!==null&&(Fn.envMapIntensity.value=q.environmentIntensity),Cn&&(Et.setValue(z,"toneMappingExposure",M.toneMappingExposure),ft.needsLights&&Yn(Fn,an),V&&y.fog===!0&&De.refreshFogUniforms(Fn,V),De.refreshMaterialUniforms(Fn,y,J,ue,p.state.transmissionRenderTarget[E.id]),Kr.upload(z,An(ft),Fn,I)),y.isShaderMaterial&&y.uniformsNeedUpdate===!0&&(Kr.upload(z,An(ft),Fn,I),y.uniformsNeedUpdate=!1),y.isSpriteMaterial&&Et.setValue(z,"center",A.center),Et.setValue(z,"modelViewMatrix",A.modelViewMatrix),Et.setValue(z,"normalMatrix",A.normalMatrix),Et.setValue(z,"modelMatrix",A.matrixWorld),y.isShaderMaterial||y.isRawShaderMaterial){let cn=y.uniformsGroups;for(let sn=0,Os=cn.length;sn<Os;sn++){let ii=cn[sn];B.update(ii,nn),B.bind(ii,nn)}}return nn}function Yn(E,q){E.ambientLightColor.needsUpdate=q,E.lightProbe.needsUpdate=q,E.directionalLights.needsUpdate=q,E.directionalLightShadows.needsUpdate=q,E.pointLights.needsUpdate=q,E.pointLightShadows.needsUpdate=q,E.spotLights.needsUpdate=q,E.spotLightShadows.needsUpdate=q,E.rectAreaLights.needsUpdate=q,E.hemisphereLights.needsUpdate=q}function fi(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(E,q,ae){pe.get(E.texture).__webglTexture=q,pe.get(E.depthTexture).__webglTexture=ae;let y=pe.get(E);y.__hasExternalTextures=!0,y.__autoAllocateDepthBuffer=ae===void 0,y.__autoAllocateDepthBuffer||X.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,q){let ae=pe.get(E);ae.__webglFramebuffer=q,ae.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(E,q=0,ae=0){U=E,D=q,N=ae;let y=!0,A=null,V=!1,he=!1;if(E){let Oe=pe.get(E);if(Oe.__useDefaultFramebuffer!==void 0)ye.bindFramebuffer(z.FRAMEBUFFER,null),y=!1;else if(Oe.__webglFramebuffer===void 0)I.setupRenderTarget(E);else if(Oe.__hasExternalTextures)I.rebindTextures(E,pe.get(E.texture).__webglTexture,pe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Pe=E.depthTexture;if(Oe.__boundDepthTexture!==Pe){if(Pe!==null&&pe.has(Pe)&&(E.width!==Pe.image.width||E.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(E)}}let rt=E.texture;(rt.isData3DTexture||rt.isDataArrayTexture||rt.isCompressedArrayTexture)&&(he=!0);let et=pe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(et[q])?A=et[q][ae]:A=et[q],V=!0):E.samples>0&&I.useMultisampledRTT(E)===!1?A=pe.get(E).__webglMultisampledFramebuffer:Array.isArray(et)?A=et[ae]:A=et,F.copy(E.viewport),G.copy(E.scissor),W=E.scissorTest}else F.copy(Ge).multiplyScalar(J).floor(),G.copy(nt).multiplyScalar(J).floor(),W=st;if(ye.bindFramebuffer(z.FRAMEBUFFER,A)&&y&&ye.drawBuffers(E,A),ye.viewport(F),ye.scissor(G),ye.setScissorTest(W),V){let Oe=pe.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+q,Oe.__webglTexture,ae)}else if(he){let Oe=pe.get(E.texture),rt=q||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Oe.__webglTexture,ae||0,rt)}T=-1},this.readRenderTargetPixels=function(E,q,ae,y,A,V,he){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=pe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&he!==void 0&&(Te=Te[he]),Te){ye.bindFramebuffer(z.FRAMEBUFFER,Te);try{let Oe=E.texture,rt=Oe.format,et=Oe.type;if(!ne.textureFormatReadable(rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ne.textureTypeReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=E.width-y&&ae>=0&&ae<=E.height-A&&z.readPixels(q,ae,y,A,Ce.convert(rt),Ce.convert(et),V)}finally{let Oe=U!==null?pe.get(U).__webglFramebuffer:null;ye.bindFramebuffer(z.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(E,q,ae,y,A,V,he){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=pe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&he!==void 0&&(Te=Te[he]),Te){let Oe=E.texture,rt=Oe.format,et=Oe.type;if(!ne.textureFormatReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ne.textureTypeReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=E.width-y&&ae>=0&&ae<=E.height-A){ye.bindFramebuffer(z.FRAMEBUFFER,Te);let Pe=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Pe),z.bufferData(z.PIXEL_PACK_BUFFER,V.byteLength,z.STREAM_READ),z.readPixels(q,ae,y,A,Ce.convert(rt),Ce.convert(et),0);let ht=U!==null?pe.get(U).__webglFramebuffer:null;ye.bindFramebuffer(z.FRAMEBUFFER,ht);let mt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await vu(z,mt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Pe),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,V),z.deleteBuffer(Pe),z.deleteSync(mt),V}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,q=null,ae=0){E.isTexture!==!0&&(hr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,E=arguments[1]);let y=Math.pow(2,-ae),A=Math.floor(E.image.width*y),V=Math.floor(E.image.height*y),he=q!==null?q.x:0,Te=q!==null?q.y:0;I.setTexture2D(E,0),z.copyTexSubImage2D(z.TEXTURE_2D,ae,0,0,he,Te,A,V),ye.unbindTexture()};let fs=z.createFramebuffer(),ni=z.createFramebuffer();this.copyTextureToTexture=function(E,q,ae=null,y=null,A=0,V=null){E.isTexture!==!0&&(hr("WebGLRenderer: copyTextureToTexture function signature has changed."),y=arguments[0]||null,E=arguments[1],q=arguments[2],V=arguments[3]||0,ae=null),V===null&&(A!==0?(hr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),V=A,A=0):V=0);let he,Te,Oe,rt,et,Pe,ht,mt,Ht,Bt=E.isCompressedTexture?E.mipmaps[V]:E.image;if(ae!==null)he=ae.max.x-ae.min.x,Te=ae.max.y-ae.min.y,Oe=ae.isBox3?ae.max.z-ae.min.z:1,rt=ae.min.x,et=ae.min.y,Pe=ae.isBox3?ae.min.z:0;else{let Zt=Math.pow(2,-A);he=Math.floor(Bt.width*Zt),Te=Math.floor(Bt.height*Zt),E.isDataArrayTexture?Oe=Bt.depth:E.isData3DTexture?Oe=Math.floor(Bt.depth*Zt):Oe=1,rt=0,et=0,Pe=0}y!==null?(ht=y.x,mt=y.y,Ht=y.z):(ht=0,mt=0,Ht=0);let Rt=Ce.convert(q.format),ft=Ce.convert(q.type),Nt;q.isData3DTexture?(I.setTexture3D(q,0),Nt=z.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(I.setTexture2DArray(q,0),Nt=z.TEXTURE_2D_ARRAY):(I.setTexture2D(q,0),Nt=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,q.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,q.unpackAlignment);let _t=z.getParameter(z.UNPACK_ROW_LENGTH),nn=z.getParameter(z.UNPACK_IMAGE_HEIGHT),pi=z.getParameter(z.UNPACK_SKIP_PIXELS),Cn=z.getParameter(z.UNPACK_SKIP_ROWS),an=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Bt.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Bt.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,rt),z.pixelStorei(z.UNPACK_SKIP_ROWS,et),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Pe);let Et=E.isDataArrayTexture||E.isData3DTexture,Fn=q.isDataArrayTexture||q.isData3DTexture;if(E.isDepthTexture){let Zt=pe.get(E),cn=pe.get(q),sn=pe.get(Zt.__renderTarget),Os=pe.get(cn.__renderTarget);ye.bindFramebuffer(z.READ_FRAMEBUFFER,sn.__webglFramebuffer),ye.bindFramebuffer(z.DRAW_FRAMEBUFFER,Os.__webglFramebuffer);for(let ii=0;ii<Oe;ii++)Et&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,pe.get(E).__webglTexture,A,Pe+ii),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,pe.get(q).__webglTexture,V,Ht+ii)),z.blitFramebuffer(rt,et,he,Te,ht,mt,he,Te,z.DEPTH_BUFFER_BIT,z.NEAREST);ye.bindFramebuffer(z.READ_FRAMEBUFFER,null),ye.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(A!==0||E.isRenderTargetTexture||pe.has(E)){let Zt=pe.get(E),cn=pe.get(q);ye.bindFramebuffer(z.READ_FRAMEBUFFER,fs),ye.bindFramebuffer(z.DRAW_FRAMEBUFFER,ni);for(let sn=0;sn<Oe;sn++)Et?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Zt.__webglTexture,A,Pe+sn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Zt.__webglTexture,A),Fn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,cn.__webglTexture,V,Ht+sn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,cn.__webglTexture,V),A!==0?z.blitFramebuffer(rt,et,he,Te,ht,mt,he,Te,z.COLOR_BUFFER_BIT,z.NEAREST):Fn?z.copyTexSubImage3D(Nt,V,ht,mt,Ht+sn,rt,et,he,Te):z.copyTexSubImage2D(Nt,V,ht,mt,rt,et,he,Te);ye.bindFramebuffer(z.READ_FRAMEBUFFER,null),ye.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Fn?E.isDataTexture||E.isData3DTexture?z.texSubImage3D(Nt,V,ht,mt,Ht,he,Te,Oe,Rt,ft,Bt.data):q.isCompressedArrayTexture?z.compressedTexSubImage3D(Nt,V,ht,mt,Ht,he,Te,Oe,Rt,Bt.data):z.texSubImage3D(Nt,V,ht,mt,Ht,he,Te,Oe,Rt,ft,Bt):E.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,V,ht,mt,he,Te,Rt,ft,Bt.data):E.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,V,ht,mt,Bt.width,Bt.height,Rt,Bt.data):z.texSubImage2D(z.TEXTURE_2D,V,ht,mt,he,Te,Rt,ft,Bt);z.pixelStorei(z.UNPACK_ROW_LENGTH,_t),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,nn),z.pixelStorei(z.UNPACK_SKIP_PIXELS,pi),z.pixelStorei(z.UNPACK_SKIP_ROWS,Cn),z.pixelStorei(z.UNPACK_SKIP_IMAGES,an),V===0&&q.generateMipmaps&&z.generateMipmap(Nt),ye.unbindTexture()},this.copyTextureToTexture3D=function(E,q,ae=null,y=null,A=0){return E.isTexture!==!0&&(hr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ae=arguments[0]||null,y=arguments[1]||null,E=arguments[2],q=arguments[3],A=arguments[4]||0),hr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,q,ae,y,A)},this.initRenderTarget=function(E){pe.get(E).__webglFramebuffer===void 0&&I.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?I.setTextureCube(E,0):E.isData3DTexture?I.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?I.setTexture2DArray(E,0):I.setTexture2D(E,0),ye.unbindTexture()},this.resetState=function(){D=0,N=0,U=null,ye.reset(),at.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=kt._getDrawingBufferColorSpace(e),t.unpackColorSpace=kt._getUnpackColorSpace()}};var Ju=new vn,jc=new Y,qi=class extends Io{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new tn(e,3)),this.setAttribute("uv",new tn(t,2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new Ps(t,6,1);return this.setAttribute("instanceStart",new Ui(n,3,0)),this.setAttribute("instanceEnd",new Ui(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new Ps(t,6,1);return this.setAttribute("instanceColorStart",new Ui(n,3,0)),this.setAttribute("instanceColorEnd",new Ui(n,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new To(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vn);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Ju.setFromBufferAttribute(t),this.boundingBox.union(Ju))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ki),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)jc.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(jc)),jc.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(jc));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}};qe.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Ct(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};qn.line={uniforms:Ho.merge([qe.common,qe.fog,qe.line]),vertexShader:`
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
		`};var Us=class extends li{constructor(e){super({type:"LineMaterial",uniforms:Ho.clone(qn.line.uniforms),vertexShader:qn.line.vertexShader,fragmentShader:qn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var kh=new $t,Ku=new Y,ju=new Y,Ln=new $t,kn=new $t,$i=new $t,Dh=new Y,Uh=new Lt,Dn=new Po,Qu=new Y,Qc=new vn,el=new ki,Yi=new $t,Zi,gr;function ef(i,e,t){return Yi.set(0,0,-e,1).applyMatrix4(i.projectionMatrix),Yi.multiplyScalar(1/Yi.w),Yi.x=gr/t.width,Yi.y=gr/t.height,Yi.applyMatrix4(i.projectionMatrixInverse),Yi.multiplyScalar(1/Yi.w),Math.abs(Math.max(Yi.x,Yi.y))}function o0(i,e){let t=i.matrixWorld,n=i.geometry,s=n.attributes.instanceStart,r=n.attributes.instanceEnd,o=Math.min(n.instanceCount,s.count);for(let a=0,c=o;a<c;a++){Dn.start.fromBufferAttribute(s,a),Dn.end.fromBufferAttribute(r,a),Dn.applyMatrix4(t);let h=new Y,u=new Y;Zi.distanceSqToSegment(Dn.start,Dn.end,u,h),u.distanceTo(h)<gr*.5&&e.push({point:u,pointOnLine:h,distance:Zi.origin.distanceTo(u),object:i,face:null,faceIndex:a,uv:null,uv1:null})}}function a0(i,e,t){let n=e.projectionMatrix,r=i.material.resolution,o=i.matrixWorld,a=i.geometry,c=a.attributes.instanceStart,h=a.attributes.instanceEnd,u=Math.min(a.instanceCount,c.count),d=-e.near;Zi.at(1,$i),$i.w=1,$i.applyMatrix4(e.matrixWorldInverse),$i.applyMatrix4(n),$i.multiplyScalar(1/$i.w),$i.x*=r.x/2,$i.y*=r.y/2,$i.z=0,Dh.copy($i),Uh.multiplyMatrices(e.matrixWorldInverse,o);for(let f=0,m=u;f<m;f++){if(Ln.fromBufferAttribute(c,f),kn.fromBufferAttribute(h,f),Ln.w=1,kn.w=1,Ln.applyMatrix4(Uh),kn.applyMatrix4(Uh),Ln.z>d&&kn.z>d)continue;if(Ln.z>d){let R=Ln.z-kn.z,M=(Ln.z-d)/R;Ln.lerp(kn,M)}else if(kn.z>d){let R=kn.z-Ln.z,M=(kn.z-d)/R;kn.lerp(Ln,M)}Ln.applyMatrix4(n),kn.applyMatrix4(n),Ln.multiplyScalar(1/Ln.w),kn.multiplyScalar(1/kn.w),Ln.x*=r.x/2,Ln.y*=r.y/2,kn.x*=r.x/2,kn.y*=r.y/2,Dn.start.copy(Ln),Dn.start.z=0,Dn.end.copy(kn),Dn.end.z=0;let w=Dn.closestPointToPointParameter(Dh,!0);Dn.at(w,Qu);let v=uh.lerp(Ln.z,kn.z,w),p=v>=-1&&v<=1,S=Dh.distanceTo(Qu)<gr*.5;if(p&&S){Dn.start.fromBufferAttribute(c,f),Dn.end.fromBufferAttribute(h,f),Dn.start.applyMatrix4(o),Dn.end.applyMatrix4(o);let R=new Y,M=new Y;Zi.distanceSqToSegment(Dn.start,Dn.end,M,R),t.push({point:M,pointOnLine:R,distance:Zi.origin.distanceTo(M),object:i,face:null,faceIndex:f,uv:null,uv1:null})}}}var us=class extends Jt{constructor(e=new qi,t=new Us({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,s=new Float32Array(2*t.count);for(let o=0,a=0,c=t.count;o<c;o++,a+=2)Ku.fromBufferAttribute(t,o),ju.fromBufferAttribute(n,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+Ku.distanceTo(ju);let r=new Ps(s,2,1);return e.setAttribute("instanceDistanceStart",new Ui(r,1,0)),e.setAttribute("instanceDistanceEnd",new Ui(r,1,1)),this}raycast(e,t){let n=this.material.worldUnits,s=e.camera;s===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;Zi=e.ray;let o=this.matrixWorld,a=this.geometry,c=this.material;gr=c.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),el.copy(a.boundingSphere).applyMatrix4(o);let h;if(n)h=gr*.5;else{let d=Math.max(s.near,el.distanceToPoint(Zi.origin));h=ef(s,d,c.resolution)}if(el.radius+=h,Zi.intersectsSphere(el)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),Qc.copy(a.boundingBox).applyMatrix4(o);let u;if(n)u=gr*.5;else{let d=Math.max(s.near,Qc.distanceToPoint(Zi.origin));u=ef(s,d,c.resolution)}Qc.expandByScalar(u),Zi.intersectsBox(Qc)!==!1&&(n?o0(this,t):a0(this,s,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(kh),this.material.uniforms.resolution.value.set(kh.z,kh.w))}};var rf=180/Math.PI,vr=1e-4,tf=i=>i.kind==="face"&&(i.type==="c"||i.type==="k"||i.type==="t")||i.kind==="edge"&&i.type==="c"?{o:i.o,d:i.d}:null,Fh=i=>i.kind==="point"?i.p:i.kind==="face"&&i.type==="s"||i.kind==="edge"&&i.type==="c"?i.o:null,qo=i=>i.kind==="face"&&(i.type==="c"||i.type==="s")||i.kind==="edge"&&i.type==="c"?i.r:i.kind==="point"?0:null,nf=i=>i.kind==="face"&&i.type==="p"?{o:i.o,n:i.n}:null,sf=i=>i.kind==="edge"&&i.type==="l"?{o:i.a,d:i.b.clone().sub(i.a).normalize()}:null;function nl(i,e){let t=i.o.clone().sub(e.o),n=new Y().crossVectors(i.d,e.d),s=n.length();return s<vr?t.sub(i.d.clone().multiplyScalar(t.dot(i.d))).length():Math.abs(t.dot(n))/s}var c0=(i,e)=>{let t=i.clone().sub(e.o);return t.sub(e.d.clone().multiplyScalar(t.dot(e.d))).length()},tl=(i,e)=>Math.acos(Math.min(1,Math.abs(i.dot(e))))*rf;function Oh(i,e,t){let n=1/0,s=-1/0,r=i.pts;if(!r||!r.length){let a=(Fh(i)||t).clone().sub(t).dot(e);return[a,a]}for(let o=0;o<r.length;o+=3){let a=(r[o]-t.x)*e.x+(r[o+1]-t.y)*e.y+(r[o+2]-t.z)*e.z;a<n&&(n=a),a>s&&(s=a)}return[n,s]}function of(i,e){let t=i.length/3,n=e.length/3,s=Math.max(1,Math.ceil(Math.sqrt(t*n/4e6))),r=1/0,o=0,a=0;for(let u=0;u<t;u+=s){let d=i[3*u],f=i[3*u+1],m=i[3*u+2];for(let l=0;l<n;l+=s){let w=e[3*l]-d,v=e[3*l+1]-f,p=e[3*l+2]-m,S=w*w+v*v+p*p;S<r&&(r=S,o=u,a=l)}}let c=new Y(i[3*o],i[3*o+1],i[3*o+2]),h=new Y(e[3*a],e[3*a+1],e[3*a+2]);return{d:Math.sqrt(r),p:c,q:h,approx:s>1}}var l0={p:"Plane",c:"Cylinder",k:"Cone",s:"Sphere",t:"Torus",o:"Surface",l:"Line",a:"Arc"};function $o(i){if(i.kind==="part")return"Part";if(i.kind==="point")return"Point";if(i.kind==="edge")return i.type==="c"?Math.abs(i.length-2*Math.PI*i.r)<.001*i.r?"Circle":"Arc":i.type==="l"?"Line":"Edge";let e=l0[i.type]||"Face";return(i.type==="c"||i.type==="k"||i.type==="s")&&i.inner?e+" (hole)":e}function h0(i){let e=[];if(i.kind==="part")return i.volume&&e.push(["Volume",i.volume,"\xB3"]),i.area&&e.push(["Surface area",i.area,"\xB2"]),i.size&&e.push(["Size",i.size.map(t=>t.toFixed(2)).join(" \xD7 "),""]),e;if(i.kind==="point")return[["x",i.p.x,""],["y",i.p.y,""],["z",i.p.z,""]];if(i.kind==="edge"){if(i.type==="c"){let t=Math.abs(i.length-2*Math.PI*i.r)<.001*i.r;e.push(["Diameter",2*i.r],["Radius",i.r]),t||e.push(["Arc length",i.length])}else e.push(["Length",i.length]);return e}if(i.type==="c"&&e.push(["Diameter",2*i.r]),i.type==="s"&&e.push(["Diameter",2*i.r]),i.type==="k"&&e.push(["Half-angle",i.half*rf,"\xB0"]),i.type==="t"&&e.push(["Major radius",i.R],["Minor radius",i.r]),e.push(["Area",i.area,"\xB2"]),i.type==="c"&&i.pts){let[t,n]=Oh(i,i.d,i.o);e.push(["Length along axis",n-t])}return e}function d0(i,e,t,n){let s=nl(t,n),r=qo(i),o=qo(e),a,c=s+r+o;s>=r+o?a=s-r-o:s<=Math.abs(r-o)?a=Math.abs(r-o)-s:a=0;let[h,u]=Oh(i,t.d,t.o),[d,f]=Oh(e,t.d,t.o),m=Math.max(0,d-u,h-f),l=Math.max(Math.abs(f-h),Math.abs(u-d)),w=[["Centre distance",s]];return m>1e-6&&w.push(["Axial gap",m]),w.unshift(["Minimum distance",Math.hypot(a,m)]),w.push(["Maximum distance",Math.hypot(c,l)]),w}function u0(i,e){let t=nf(i),n=nf(e),s=tf(i),r=tf(e),o=sf(i),a=sf(e),c=Fh(i),h=Fh(e);if(t&&n)return Math.abs(t.n.dot(n.n))>1-vr?[["Distance",Math.abs(n.o.clone().sub(t.o).dot(t.n))]]:[["Angle",tl(t.n,n.n),"\xB0"],...Xo(i,e)];let u=t||n,d=t?r||a:s||o,f=t?e:i;if(u&&d){let v=Math.abs(d.d.dot(u.n));if(v<vr){let p=Math.abs(d.o.clone().sub(u.o).dot(u.n)),S=qo(f);return S?[["Minimum distance",Math.max(0,p-S)],["Centre distance",p],["Maximum distance",p+S]]:[["Distance",p]]}return v>1-vr&&f.kind==="edge"&&f.type==="c"?[["Distance",Math.abs(f.o.clone().sub(u.o).dot(u.n))]]:[["Angle",90-tl(d.d,u.n),"\xB0"],...Xo(i,e)]}if(s&&r)return Math.abs(s.d.dot(r.d))>1-vr?d0(i,e,s,r):[["Angle between axes",tl(s.d,r.d),"\xB0"],["Axis distance",nl(s,r)],...Xo(i,e)];let m=v=>v.kind==="point"?v.p:null,l=m(i),w=m(e);if(l&&(r||a)||w&&(s||o)){let v=l||w,p=l?r||a:s||o,S=l?e:i,R=c0(v,p),M=qo(S);return M?[["Minimum distance",Math.abs(R-M)],["Distance to axis",R],["Maximum distance",R+M]]:[["Distance",R]]}if(l&&n||w&&t){let v=l||w,p=t||n;return[["Distance",Math.abs(v.clone().sub(p.o).dot(p.n))]]}if(o&&a)return Math.abs(o.d.dot(a.d))>1-vr?[["Distance",nl(o,a)]]:[["Angle",tl(o.d,a.d),"\xB0"],...Xo(i,e)];if(o&&r||a&&s){let v=o||a,p=s||r;if(Math.abs(v.d.dot(p.d))>1-vr){let S=s?i:e,R=nl(v,p);return[["Minimum distance",Math.max(0,R-qo(S))],["Distance to axis",R]]}}if(c&&h){let v=[["Centre distance",c.distanceTo(h)]],p=h.clone().sub(c);return v.push(["\u0394x",p.x],["\u0394y",p.y],["\u0394z",p.z]),v}return Xo(i,e)}function Xo(i,e){if(!i.pts||!e.pts)return[];let t=of(i.pts,e.pts),n=t.q.clone().sub(t.p);return[["Minimum distance"+(t.approx?" (approx.)":""),t.d],["\u0394x",n.x],["\u0394y",n.y],["\u0394z",n.z]]}function Bh(i){if(!i.length)return{rows:[]};if(i.length===1)return{rows:h0(i[0])};if(i.length===2){let s=u0(i[0],i[1]),r=null,[o,a]=i;if(o.kind==="point"&&a.kind==="point"){r=[o.p,a.p];let c=a.p.clone().sub(o.p);return{rows:[["Distance",c.length()],["\u0394x",c.x],["\u0394y",c.y],["\u0394z",c.z]],line:r}}if(s.some(c=>/^Minimum/.test(c[0]))&&o.pts&&a.pts){let c=of(o.pts,a.pts);c.d>1e-6&&(r=[c.p,c.q])}return{rows:s,line:r}}let e=i.filter(s=>s.kind==="face"),t=i.filter(s=>s.kind==="edge"),n=[];return e.length&&n.push([`Total area (${e.length} faces)`,e.reduce((s,r)=>s+r.area,0),"\xB2"]),t.length&&n.push([`Total length (${t.length} edges)`,t.reduce((s,r)=>s+r.length,0)]),{rows:n}}function af(i,e){let t=0,n=0,s=[1/0,1/0,1/0],r=[-1/0,-1/0,-1/0];for(let o=0;o<i.length;o+=3)for(let a=0;a<3;a++)s[a]=Math.min(s[a],i[o+a]),r[a]=Math.max(r[a],i[o+a]);for(let o=0;o<e.length;o+=3){let a=e[o]*3,c=e[o+1]*3,h=e[o+2]*3,u=i[a],d=i[a+1],f=i[a+2],m=i[c],l=i[c+1],w=i[c+2],v=i[h],p=i[h+1],S=i[h+2];t+=(u*(l*S-w*p)-d*(m*S-w*v)+f*(m*p-l*v))/6;let R=m-u,M=l-d,O=w-f,D=v-u,N=p-d,U=S-f;n+=Math.hypot(M*U-O*N,O*D-R*U,R*N-M*D)/2}return{volume:Math.abs(t),area:n,size:[0,1,2].map(o=>r[o]-s[o])}}var dt=Y,xr=Math.PI,il=30*xr/180;function f0(i,e){let t=i.length/3,n=new Int32Array(i.buffer,i.byteOffset,i.length),s=16;for(;s<t*2;)s*=2;let r=new Int32Array(s).fill(-1),o=new Uint32Array(t),a=0;for(let c=0;c<t;c++){let h=n[3*c],u=n[3*c+1],d=n[3*c+2],f=Math.imul(Math.imul(Math.imul(h,73856093)^u,19349663)^d,83492791);for(f=(f^f>>>15)&s-1;r[f]>=0;f=f+1&s-1){let m=r[f];if(n[3*m]===h&&n[3*m+1]===u&&n[3*m+2]===d)break}r[f]<0?r[f]=c:a++,o[c]=r[f]}return a?Uint32Array.from(e,c=>o[c]):e}function p0(i,e,t=null,n=null){let s=f0(i,e),r=s.length/3,o=i.length/3,a=new Float32Array(r*3),c=new Float32Array(r*3),h=Math.cos(35*xr/180);for(let U=0;U<r;U++){let T=s[3*U]*3,_=s[3*U+1]*3,F=s[3*U+2]*3,G=i[_]-i[T],W=i[_+1]-i[T+1],Z=i[_+2]-i[T+2],te=i[F]-i[T],j=i[F+1]-i[T+1],ue=i[F+2]-i[T+2],J=W*ue-Z*j,Re=Z*te-G*ue,Me=G*j-W*te,Ge=Math.hypot(J,Re,Me)||1;a[3*U]=J,a[3*U+1]=Re,a[3*U+2]=Me,c[3*U]=J/Ge,c[3*U+1]=Re/Ge,c[3*U+2]=Me/Ge}let u=new Uint32Array(o+1);for(let U=0;U<s.length;U++)u[s[U]+1]++;for(let U=0;U<o;U++)u[U+1]+=u[U];let d=u.slice(0,o),f=new Uint32Array(s.length);for(let U=0;U<s.length;U++)f[d[s[U]]++]=U;let m=t?new Int32Array(r).fill(-1):null,l=[0,0,0];t&&t.forEach((U,T)=>{U.v?.length&&m.fill(T,U.t0,U.t0+U.n)});let w=(U,T)=>{let _=c[3*U],F=c[3*U+1],G=c[3*U+2],W=m&&m[U]>=0?t[m[U]]:null,Z=0,te=0,j=0;if(W){let ue=W.v,J=i[3*T]-ue[0],Re=i[3*T+1]-ue[1],Me=i[3*T+2]-ue[2];if(W.type==="p")Z=ue[3],te=ue[4],j=ue[5];else if(W.type==="s")Z=J,te=Re,j=Me;else{let st=J*ue[3]+Re*ue[4]+Me*ue[5];Z=J-st*ue[3],te=Re-st*ue[4],j=Me-st*ue[5];let de=Math.hypot(Z,te,j);if(de<.001)Z=te=j=0;else if(W.type==="k"){let xe=Math.sign(st)*Math.sin(Math.abs(ue[6])),ke=Math.cos(ue[6])/de;Z=Z*ke-xe*ue[3],te=te*ke-xe*ue[4],j=j*ke-xe*ue[5]}else if(W.type==="t"){let xe=ue[6]/de;Z=J-Z*xe,te=Re-te*xe,j=Me-j*xe}}let Ge=Math.hypot(Z,te,j),nt=Ge&&(Z*_+te*F+j*G)/Ge;if(Math.abs(nt)>.5){let st=Math.sign(nt)/Ge;return l[0]=Z*st,l[1]=te*st,l[2]=j*st,l}}return l[0]=_,l[1]=F,l[2]=G,l},v=U=>{let T=U-U%3,_=s[U]*3,F=s[T+(U+1)%3]*3,G=s[T+(U+2)%3]*3,W=i[F]-i[_],Z=i[F+1]-i[_+1],te=i[F+2]-i[_+2],j=i[G]-i[_],ue=i[G+1]-i[_+1],J=i[G+2]-i[_+2];return Math.atan2(Math.hypot(Z*J-te*ue,te*j-W*J,W*ue-Z*j),W*j+Z*ue+te*J)},p=new Uint32Array(s.length),S=[],R=[],M=new Float32Array(Math.max(9,o*3*1.5)|0),O=new Float32Array(M.length),D=0;for(let U=0;U<o;U++){S.length=0,R.length=0;let T=D;for(let _=u[U];_<u[U+1];_++){let F=f[_],G=F/3|0,W=0;for(;W<S.length;W++){let j=S[W];if(c[3*G]*c[3*j]+c[3*G+1]*c[3*j+1]+c[3*G+2]*c[3*j+2]>=h)break}W===S.length&&(S.push(G),R.push(0,0,0));let Z=v(F),te=w(G,U);R[3*W]+=Z*te[0],R[3*W+1]+=Z*te[1],R[3*W+2]+=Z*te[2],p[F]=T+W}if((D+S.length)*3>M.length){let _=F=>{let G=new Float32Array(F.length*2);return G.set(F),G};M=_(M),O=_(O)}for(let _=0;_<S.length;_++){let F=R[3*_],G=R[3*_+1],W=R[3*_+2],Z=Math.hypot(F,G,W)||1,te=3*D++;M[te]=i[3*U],M[te+1]=i[3*U+1],M[te+2]=i[3*U+2],O[te]=F/Z,O[te+1]=G/Z,O[te+2]=W/Z,n?.push(U)}}let N=new xn;return N.setAttribute("position",new jt(M.slice(0,3*D),3)),N.setAttribute("normal",new jt(O.slice(0,3*D),3)),N.setIndex(new jt(D>65535?p:Uint16Array.from(p),1)),N.computeBoundingSphere(),N}function Yo(i){return new qi().setPositions(i)}var cf=new qi,Zo=["#2c4a9a","#3b7dc4","#4fb0c6","#7cc79a","#c5dc7a","#f2e36b","#f5b14c","#ee8a3a"],zh="#b3122e";function lf(i){return i._g?i._g:i._g=i.meshes.map(e=>{let t=e.edges?Yo(e.edges):null,n=()=>t||(t=(()=>{let r=new xn;return r.setAttribute("position",new jt(e.pos,3)),r.setIndex(new jt(e.idx,1)),e.crease=new er(r,e.res?50:30).attributes.position.array,Yo(e.crease)})()),s=e.res?[]:null;return{geom:p0(e.pos,e.idx,e.faces,s),from:s,edgesOf:n,soft:e.soft?Yo(e.soft):null}})}function sl(i){if(i._faces)return i._faces;let e=i.idx.length/3,t=new Int32Array(e);if(i.faces)return i.faces.forEach((d,f)=>t.fill(f,d.t0,d.t0+d.n)),i._faces={list:i.faces,tri:t,cad:!0};let n=i.pos,s=i.idx,r=new Float32Array(e*3),o=new Float32Array(e);for(let d=0;d<e;d++){let f=s[3*d]*3,m=s[3*d+1]*3,l=s[3*d+2]*3,w=n[m]-n[f],v=n[m+1]-n[f+1],p=n[m+2]-n[f+2],S=n[l]-n[f],R=n[l+1]-n[f+1],M=n[l+2]-n[f+2],O=v*M-p*R,D=p*S-w*M,N=w*R-v*S,U=Math.hypot(O,D,N)||1;r[3*d]=O/U,r[3*d+1]=D/U,r[3*d+2]=N/U,o[d]=U/2}let a=new Map;for(let d=0;d<e;d++)for(let f=0;f<3;f++){let m=s[3*d+f],l=s[3*d+(f+1)%3],w=m<l?m*4294967296+l:l*4294967296+m,v=a.get(w);v?v.push(d):a.set(w,[d])}t.fill(-1);let c=[],h=Math.cos(30*xr/180),u=[];for(let d=0;d<e;d++){if(t[d]>=0)continue;let f=c.length,m=[],l=!0,w=0;for(t[d]=f,u.push(d);u.length;){let p=u.pop();m.push(p),w+=o[p],r[3*p]*r[3*d]+r[3*p+1]*r[3*d+1]+r[3*p+2]*r[3*d+2]<.99995&&(l=!1);for(let S=0;S<3;S++){let R=s[3*p+S],M=s[3*p+(S+1)%3],O=R<M?R*4294967296+M:M*4294967296+R;for(let D of a.get(O))t[D]<0&&r[3*p]*r[3*D]+r[3*p+1]*r[3*D+1]+r[3*p+2]*r[3*D+2]>=h&&(t[D]=f,u.push(D))}}let v=s[3*d]*3;c.push(l?{tris:Uint32Array.from(m),type:"p",size:w,v:[n[v],n[v+1],n[v+2],r[3*d],r[3*d+1],r[3*d+2]]}:{tris:Uint32Array.from(m),type:"o",size:w,v:[]})}return i._faces={list:c,tri:t,cad:!1}}function hf(i,e){if(i.tris)for(let t of i.tris)e(t);else for(let t=i.t0;t<i.t0+i.n;t++)e(t)}var df={steel:["#a9aeb3",1,.3],stainless:["#c2c6ca",1,.25],aluminium:["#c4c8cd",.95,.42],aluminum:["#c4c8cd",.95,.42],anodized:[null,.6,.45],brass:["#c9a85a",1,.3],copper:["#c47a48",1,.3],chrome:["#d9dde0",1,.12],iron:["#6d7176",1,.5],plastic:[null,0,.55],rubber:[null,0,.9],pcb:[null,0,.42],glass:["#e8f0f4",0,.05]},m0=[[/bearing|\bballs?\b|\broller/i,"chrome"],[/magnet/i,"steel"],[/screw|bolt|\bnut\b|washer|dowel|\bpins?\b|stud|shaft|spring|\bkey\b/i,"steel"],[/pcb|board|chip|connector|capacitor/i,"pcb"],[/copper|coil|wire/i,"copper"],[/brass/i,"brass"],[/rubber|o-?ring|tyre|tire|belt/i,"rubber"],[/print|pla\b|petg|nylon|pa11|pa12|abs\b|plastic|cover/i,"plastic"],[/housing|plate|bracket|carrier|frame|extrusion|profile|hub|flange|body/i,"aluminium"]],g0=i=>df[i.mat]||df[(m0.find(e=>e[0].test(i.n.split(/[:,(]/)[0]))||[])[1]]||[null,.15,.5];function Vh(i,e={}){kt.enabled=!1;let t=new jr({antialias:!0,stencil:!0,alpha:!1});t.setPixelRatio(Math.min(window.devicePixelRatio||1,e.maxPixelRatio||2)),t.outputColorSpace=yi,t.localClippingEnabled=!0;let n=t.domElement;n.tabIndex=0,n.style.display="block",n.style.width=n.style.height="100%",n.style.outline="none",n.style.touchAction="none",i.insertBefore(n,i.firstChild);let s=new Ts,r=new Sn(30,1,.1,5e3),o=new ls(-1,1,1,-1,.1,5e3),a=r,c={hemi:.52*xr,sun:.72*xr,fill:.2*xr},h=new sr(16777215,7038560,c.hemi),u=new Is(16775923,c.sun),d=new Is(14674175,c.fill);s.add(h,u,u.target,d,d.target),t.shadowMap.type=Xr,u.shadow.mapSize.set(2048,2048),u.shadow.bias=-4e-4,u.shadow.normalBias=.04;let f=new jn(new dt(0,0,-1),1e9),m=new En,l=new En,w=new En;s.add(m,l,w);let v={value:0},p={value:0},S={value:0},R=x=>{let L=new As(Object.assign({metalness:.15,roughness:.42,side:Pn,clippingPlanes:[f],polygonOffset:!0,polygonOffsetFactor:0,polygonOffsetUnits:1},x));return L.onBeforeCompile=k=>{Object.assign(k.uniforms,{faceK:v,faceC:p,faceHi:S}),k.vertexShader=`uniform float faceK, faceC, faceHi;
`+k.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
      { vec3 nv = normalize( normalMatrix * normal ); vec4 q = mvPosition;
        q.z -= min( faceHi, ( faceC - faceK * q.z ) * length( nv.xy ) / max( abs( nv.z ), 0.02 ) );
        q = projectionMatrix * q; gl_Position.z = q.z / q.w * gl_Position.w; }`)},L},M={lo:{value:0},hi:{value:1},amp:{value:0}},O=new Map;function D(x){if(O.has(x))return O.get(x);let L=R({color:"#ffffff",metalness:0,roughness:.8}),k=L.onBeforeCompile;return O.set(x,L),L.customProgramCacheKey=()=>"cv-result",L.onBeforeCompile=K=>{k(K),Object.assign(K.uniforms,{rLo:M.lo,rHi:M.hi,rLim:{value:x},rAmp:M.amp}),K.vertexShader=`attribute float rv; attribute vec3 rd; uniform float rAmp; varying float vRv;
`+K.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vRv = rv; transformed += rAmp * rd;`);let Le=Zo.length-1,_e=Ze=>{let Ue=new yt(Ze);return`vec3(${[Ue.r,Ue.g,Ue.b].map(Xe=>Xe.toFixed(5)).join()})`};K.fragmentShader=`uniform float rLo, rHi, rLim; varying float vRv;
      vec3 ramp( float t ) { vec3 c = ${_e(Zo[0])}; ${Zo.slice(1).map((Ze,Ue)=>`c = mix( c, ${_e(Ze)}, clamp( t * ${Le}.0 - ${Ue}.0, 0.0, 1.0 ) );`).join(" ")} return c; }
      `+K.fragmentShader.replace("#include <opaque_fragment>",`{ float lit = clamp( dot( outgoingLight, vec3( 0.3333 ) ), 0.0, 1.0 );
        outgoingLight = ( vRv > rLim ? ${_e(zh)} : ramp( clamp( ( vRv - rLo ) / ( rHi - rLo ), 0.0, 1.0 ) ) ) * mix( 0.62, 1.04, lit ); }
      #include <opaque_fragment>`)},L}let N=()=>t.getPixelRatio(),U=.06,T={value:0},_={value:0},F={value:0},G=x=>{let L=new Us(Object.assign({color:0,linewidth:1,transparent:!0,depthWrite:!1,clippingPlanes:[f]},x));return L.onBeforeCompile=k=>{Object.assign(k.uniforms,{lineBias:T,lineK:_,lineHi:F}),k.vertexShader=`uniform float lineBias, lineK, lineHi;
`+k.vertexShader.replace("vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );","vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 ); start.z += min(lineHi, lineBias - lineK * start.z); end.z += min(lineHi, lineBias - lineK * end.z);")},L},W=G({transparent:!1}),Z=G({transparent:!1}),te=[W,Z],j=R({color:3126106}),ue=R({color:14696506,transparent:!0,opacity:.3,depthWrite:!1}),J=(x,L)=>new bi({depthWrite:!1,depthTest:!1,colorWrite:!1,stencilWrite:!0,stencilFunc:Qs,side:x,clippingPlanes:[f],stencilFail:L,stencilZFail:L,stencilZPass:L}),Re=J(pn,Bo),Me=J(ai,zo),Ge=new Ni(1,1),nt=G({transparent:!1,depthWrite:!0,clippingPlanes:[]});te.push(nt);let st=new us(new qi,nt);st.renderOrder=1e7,st.frustumCulled=!1,st.visible=!1,s.add(st);let de=new En;s.add(de);let xe=(x,L)=>R({color:x,emissive:x,emissiveIntensity:.35,transparent:!0,opacity:L,depthWrite:!1,polygonOffsetUnits:-4}),ke=xe(15764480,.85),Fe=xe(16101441,.45),it=xe(16761963,.32),je=G({color:15227148,transparent:!1}),Qe=G({color:16097024,transparent:!1});te.push(je,Qe);let ie={under:!1,edges:e.edges!==!1,tangent:e.tangent===!0,photo:!1,ortho:!1,explode:0,bend:!1,result:-1,axis:"off",normal:new dt(1,0,0),at:0,flip:!1,preset:-1},Ie={target:new dt,dist:100,q:new Xn,R:50,C:new dt},ut=new vn,z=new dt,Mt=[],X=null,ne=[],ye=null,Ne=!0,pe=[-1,1],I=!1,b={},H=(x,L)=>(b[x]||[]).forEach(k=>k(L)),ce=()=>{Ne=!0,H("change")};function ee(){let x=getComputedStyle(i),L=(k,K)=>x.getPropertyValue(k).trim()||K;s.background=new yt(e.background||L("--cv-view","#dfe3e8")),W.color.set(L("--cv-edge","#2b3033")),Z.color.set(L("--cv-soft-edge","#9aa3a8")),nt.color.set(L("--cv-cut","#000000")),Ne=!0}ee();let fe=null;function Ke(){let x=new Ts,L=new tr(100,32,16),k=L.attributes.position,K=[];for(let Ue=0;Ue<k.count;Ue++){let Xe=.5+.5*k.getZ(Ue)/100;K.push(.16+.5*Xe,.17+.5*Xe,.19+.52*Xe)}L.setAttribute("color",new tn(K,3)),x.add(new Jt(L,new bi({vertexColors:!0,side:pn})));let Le=(Ue,Xe,me,Be,Je,xt)=>{let ot=new Jt(new Ni(Ue,Xe),new bi({color:new yt(xt,xt,xt),side:Pn}));ot.position.set(me,Be,Je),ot.lookAt(0,0,0),x.add(ot)};Le(60,40,0,40,70,6),Le(40,30,-70,-30,20,3),Le(40,30,75,-20,10,2.5),Le(80,20,0,60,-60,1.2);let _e=new Ds(t),Ze=_e.fromScene(x,.035).texture;return _e.dispose(),Ze}function De(x){let[L,k,K]=g0(x);return new nr({color:new yt(L||x.c).convertSRGBToLinear(),metalness:k,roughness:K,clearcoat:k?0:.25,clearcoatRoughness:.4,transparent:x.a<1,opacity:x.a,depthWrite:x.a>=1,side:Pn,clippingPlanes:[f],clipShadows:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})}function ze(x){ie.photo=!!x,x&&!fe&&(fe=Ke()),t.toneMapping=x?qr:hi,t.toneMappingExposure=.85,t.outputColorSpace=x?Rn:yi,t.shadowMap.enabled=x,s.environment=x?fe:null,u.castShadow=x,u.intensity=x?1.5:c.sun,h.intensity=x?.25:c.hemi,d.intensity=x?0:c.fill;for(let L of ne)x&&!L.pm&&(L.pm=De(L.p)),L.base=x?L.pm:L.sm,L.mat!==j&&(L.mat=L.base),L.mesh.material=L.mat,L.mesh.castShadow=L.mesh.receiveShadow=x&&L.p.a>=1,L.capMat.color.copy(L.capSrgb),x&&L.capMat.color.convertSRGBToLinear();s.traverse(L=>{L.material&&(L.material.needsUpdate=!0)}),E(),lt()}function lt(){let x=i.clientWidth||1,L=i.clientHeight||1,k=x/L,K=new dt(0,0,1).applyQuaternion(Ie.q),Le=Ie.dist*Math.tan(il/2),_e=Ie.R*(1+1.3*ie.explode)*(di()?2:1);a=ie.ortho?o:r;let Ze=Ie.target.distanceTo(Ie.C),Ue=ie.ortho?Math.max(Ie.dist,4*_e+Ze):Ie.dist;a.position.copy(Ie.target).addScaledVector(K,Ue),a.quaternion.copy(Ie.q);let Xe=Ue+K.dot(new dt().subVectors(Ie.target,Ie.C));ie.ortho?Object.assign(o,{left:-Le*k,right:Le*k,top:Le,bottom:-Le,near:Math.max(.01,Xe-3*_e),far:Xe+4*_e}):Object.assign(r,{aspect:k,near:Xe>3.2*_e?Xe-3*_e:Math.max(.05,Math.min(Ue,Math.max(Xe,0))/300),far:Xe+4*_e}),a.updateProjectionMatrix(),a.updateMatrixWorld();let me=3*2*Math.tan(il/2)/L;if(T.value=ie.ortho?me*Ie.dist:0,_.value=ie.ortho?0:me,F.value=Math.min(.004*_e,U),p.value=T.value/3,v.value=_.value/3,S.value=5*F.value,u.position.copy(a.position).addScaledVector(new dt().setFromMatrixColumn(a.matrixWorld,0),-.4*Ue).addScaledVector(new dt().setFromMatrixColumn(a.matrixWorld,1),.6*Ue),u.target.position.copy(Ie.target),u.target.updateMatrixWorld(),d.position.copy(a.position).addScaledVector(new dt().setFromMatrixColumn(a.matrixWorld,0),.7*Ue).addScaledVector(new dt().setFromMatrixColumn(a.matrixWorld,1),-.3*Ue),d.target.position.copy(Ie.target),d.target.updateMatrixWorld(),ie.photo){let Be=u.shadow.camera;Be.left=Be.bottom=-1.3*_e,Be.right=Be.top=1.3*_e,Be.near=.1,Be.far=2*Ue+6*_e,Be.updateProjectionMatrix()}ce()}let Ee=()=>2*Ie.dist*Math.tan(il/2)/(i.clientHeight||1),$e=x=>new dt().setFromMatrixColumn(a.matrixWorld,x);function le(x,L,k){let K=Ee();if(k&&!ie.ortho){let Le=new dt().subVectors(k,a.position).dot($e(2))*-1;Le>0&&(K*=Le/Ie.dist)}Ie.target.addScaledVector($e(0),-x*K).addScaledVector($e(1),L*K),lt()}function Se(x,L,k,K){if(K){let Be=Math.min(Math.max(Ie.dist*x,Ie.R*.002),Ie.R*30),Je=Be/Ie.dist;Ie.target.sub(K).multiplyScalar(Je).add(K),Ie.dist=Be,lt();return}let Le=n.getBoundingClientRect(),_e=(L??Le.left+Le.width/2)-Le.left-Le.width/2,Ze=(k??Le.top+Le.height/2)-Le.top-Le.height/2,Ue=Math.min(Math.max(Ie.dist*x,Ie.R*.01),Ie.R*30),Xe=1-Ue/Ie.dist,me=Ee();Ie.target.addScaledVector($e(0),_e*me*Xe).addScaledVector($e(1),-Ze*me*Xe),Ie.dist=Ue,lt()}let ge=[new dt(1,0,0),new dt(0,1,0),new dt(0,0,1)],Ye=new Xn,Ce=new Xn;function at(x,L,k){Ce.copy(Ie.q).invert(),Ie.q.multiply(Ye.setFromAxisAngle(ge[1],x)).multiply(Ye.setFromAxisAngle(ge[0],L)).normalize(),k&&Ie.target.sub(k).applyQuaternion(Ce.premultiply(Ie.q)).add(k),lt()}function B(x){Ie.q.multiply(Ye.setFromAxisAngle(ge[2],x)).normalize(),lt()}function we(x,L,k){Ie.q.setFromRotationMatrix(new Lt().makeBasis(x,L,k))}let oe={front:[0,-1,0],back:[0,1,0],left:[-1,0,0],right:[1,0,0],top:[0,0,1],bottom:[0,0,-1],iso:[1,-1,1],"iso-back":[-1,1,1],"iso-left":[-1,-1,1],"iso-right":[1,1,1]};function ve(x,L){let k=new dt(...x).normalize(),K=new dt(...L||(Math.abs(k.z)>.99?[0,k.z>0?1:-1,0]:[0,0,1]));Math.abs(k.z)>.99&&!L&&K.set(0,1,0);let Le=new dt().crossVectors(K,k).normalize();K.crossVectors(k,Le),we(Le,K,k)}function Ve(x,L){if(Array.isArray(x))ve(x);else if(oe[x])ve(oe[x]);else return!1;return L?lt():gt(),!0}function We(){let x=new Lt().makeRotationFromQuaternion(Ie.q),L=(_e,Ze)=>{let Ue=-1;for(let Xe=0;Xe<3;Xe++)Xe!==Ze&&(Ue<0||Math.abs(_e.getComponent(Xe))>Math.abs(_e.getComponent(Ue)))&&(Ue=Xe);return[new dt().setComponent(Ue,_e.getComponent(Ue)<0?-1:1),Ue]},[k,K]=L(new dt().setFromMatrixColumn(x,2),-1),[Le]=L(new dt().setFromMatrixColumn(x,1),K);we(new dt().crossVectors(Le,k),Le,k),lt()}function gt(){ut.makeEmpty();for(let me of ne)me.holder.visible&&ut.expandByObject(me.holder);ut.isEmpty()&&ut.setFromObject(m),ut.isEmpty()&&ut.set(new dt(-50,-50,-50),new dt(50,50,50)),Ie.target.copy(ut.getCenter(new dt));let x=(i.clientWidth||1)/(i.clientHeight||1),L=new Lt().makeRotationFromQuaternion(Ie.q),k=new dt().setFromMatrixColumn(L,0),K=new dt().setFromMatrixColumn(L,1),Le=new dt().setFromMatrixColumn(L,2),_e=Math.tan(il/2),Ze=1.08,Ue=new dt,Xe=0;for(let me=0;me<8;me++){Ue.set(me&1?ut.max.x:ut.min.x,me&2?ut.max.y:ut.min.y,me&4?ut.max.z:ut.min.z).sub(Ie.target);let Be=Math.max(Math.abs(Ue.dot(K)),Math.abs(Ue.dot(k))/x)*Ze;Xe=Math.max(Xe,ie.ortho?Be/_e:Be/_e+Ue.dot(Le))}Ie.dist=Math.max(Xe,.001),lt()}function Dt(x=!1){let L=f.normal.clone().negate(),k=new dt,K=new dt;Math.abs(L.z)<.7?(K.set(0,0,1),k.crossVectors(K,L).normalize(),K.crossVectors(L,k)):(K.set(0,1,0),k.crossVectors(K,L).normalize(),K.crossVectors(L,k)),we(k,K,L),ie.ortho=!0,x?gt():lt()}function Ut(x,L,k){if(!L)return k.set(0,0,0);let K=x.p.e;return Array.isArray(K)?k.set(K[0],K[1],K[2]).multiplyScalar(L):k.copy(x.center).sub(z).multiplyScalar(1.2*L)}function St(x,L){for(let me of[m,l,w])for(;me.children.length;)me.remove(me.children[0]);let k=new Map(ne.map(me=>[me.p.n,me.on]));ne=[],Tn=[],ye=null,Pe=[],ht=null,an();let K=lf(x),Le={};Mt=[];let _e=new Map;for(let me of x.bodies||[]){let Be=me.joint||null,Je={n:me.n,parent:_e.get(me.parent)||null,joint:Be,q:Be?Be.home??0:0,M:new Lt,kids:[]};Be&&(Je.o=new dt(...Be.o),Je.d=new dt(...Be.d).normalize()),Mt.push(Je),_e.set(me.n,Je),Je.parent?.kids.push(Je)}x.parts.forEach((me,Be)=>{let Je=me.c+"|"+me.a,xt=Le[Je]||(Le[Je]=R({color:me.c,transparent:me.a<1,opacity:me.a,depthWrite:me.a>=1})),ot=new En,ct=new En,tt=K[me.m],pt=x.meshes[me.m].pos;if(me.x){ct.matrixAutoUpdate=!1,ct.matrix.set(...me.x);let en=pt,gn=me.x;pt=new Float32Array(en.length);for(let gi=0;gi<en.length;gi+=3){let zi=en[gi],Vi=en[gi+1],so=en[gi+2];pt[gi]=gn[0]*zi+gn[1]*Vi+gn[2]*so+gn[3],pt[gi+1]=gn[4]*zi+gn[5]*Vi+gn[6]*so+gn[7],pt[gi+2]=gn[8]*zi+gn[9]*Vi+gn[10]*so+gn[11]}}let vt=ie.photo?De(me):null,mn=vt||xt,At=new Jt(tt.geom,mn);At.renderOrder=me.a<1?2:0,At.castShadow=At.receiveShadow=ie.photo&&me.a>=1;let zt=new us(cf,W),It=tt.soft?new us(tt.soft,Z):null;zt.frustumCulled=!1,zt.renderOrder=1,It&&(It.frustumCulled=!1,It.renderOrder=1);let wn=new Jt(tt.geom,Re),on=new Jt(tt.geom,Me),Jn=(me.t?Be+x.parts.length:Be)*3;wn.renderOrder=Jn+1,on.renderOrder=Jn+2;let hn=new yt(me.c).multiplyScalar(.92),Bi=new bi({color:hn.clone(),transparent:me.a<1,opacity:me.a<1?.3:1,depthWrite:me.a>=1,stencilWrite:!0,stencilRef:0,stencilFunc:Vo,stencilFail:lr,stencilZFail:lr,stencilZPass:lr,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:2,side:Pn,toneMapped:!1});ie.photo&&Bi.color.convertSRGBToLinear();let Kn=new Jt(Ge,Bi);Kn.renderOrder=Jn+3,Kn.onAfterRender=en=>en.clearStencil(),Kn.frustumCulled=!1,ct.add(At,zt,wn,on),It&&ct.add(It),ot.add(ct),m.add(ot),l.add(Kn);let mi=new dt(1/0,1/0,1/0),Ai=new dt(-1/0,-1/0,-1/0);for(let en=0;en<pt.length;en+=3)mi.min(new dt(pt[en],pt[en+1],pt[en+2])),Ai.max(new dt(pt[en],pt[en+1],pt[en+2]));ne.push({k:Be,p:me,g:tt,holder:ot,inner:ct,mesh:At,line:zt,soft:It,sb:wn,sf:on,cap:Kn,capMat:Bi,capSrgb:hn,mat:mn,base:mn,sm:xt,pm:vt,world:pt,idx:x.meshes[me.m].idx,src:x.meshes[me.m],center:mi.clone().add(Ai).multiplyScalar(.5),lo:mi,hi:Ai,off:new dt,on:L&&k.has(me.n)?k.get(me.n):me.o!==0})});for(let me of ne)me.body=_e.get(me.p.k)||null,me.holder.matrixAutoUpdate=!1;let Ze=new Set(ne.map(me=>me.p.g+`
`+(me.body?.n??"")));for(let me of ne){let Be=me.body?.parent;me.listedWith=Be&&me.p.g&&Ze.has(me.p.g+`
`+Be.n)?Be:me.body}Qn(),m.updateMatrixWorld(!0);let Ue=new vn;for(let me of ne)Ue.expandByPoint(me.lo),Ue.expandByPoint(me.hi);Ue.isEmpty()&&Ue.set(new dt(-1,-1,-1),new dt(1,1,1)),Ue.getCenter(z);let Xe=Ue.getSize(new dt).length()||100;Ie.C.copy(z),Ie.R=Xe/2,Ge.dispose(),Ge=new Ni(Xe*3,Xe*3);for(let me of ne)me.cap.geometry=Ge;U=.06*({m:.001,cm:.1,in:1/25.4,inch:1/25.4}[x.units]||1),X=x,ie.result=x.results?.length?Math.min(L&&ie.result>=0?ie.result:0,x.results.length-1):-1,ie.result>=0&&fi(ie.result),x._tris=x.parts.reduce((me,Be)=>me+(x.meshes[Be.m]?.idx.length||0)/3,0),L?E():(ie.axis="off",ie.preset=-1,ie.explode=0,E(),Ve("iso")),H("load",x)}let dn=new Lt,Gt=new Lt;function Qn(){for(let x of Mt){if(x.M.copy(x.parent?x.parent.M:dn.identity()),!x.joint)continue;let L=x.q-(x.joint.home??0);x.joint.type==="slide"?x.M.multiply(Gt.makeTranslation(x.d.x*L,x.d.y*L,x.d.z*L)):x.M.multiply(Gt.makeTranslation(x.o.x,x.o.y,x.o.z)).multiply(dn.makeRotationAxis(x.d,L*Math.PI/180)).multiply(Gt.makeTranslation(-x.o.x,-x.o.y,-x.o.z))}}let di=()=>Mt.some(x=>x.joint&&x.q!==(x.joint.home??0));function un(x,L){let k=typeof x=="number"?Mt.filter(Le=>Le.joint)[x]:Mt.find(Le=>Le.n===x||Le.joint?.n===x);if(!k?.joint)return!1;let K=k.joint;return k.q=Math.min(K.hi??1/0,Math.max(K.lo??-1/0,+L||0)),Qn(),E(),lt(),H("pose",k),!0}let Yt=x=>!!x&&!!x.on!==ie.under,Tn=[],rn=new Map,ei=x=>Yt(x)&&!x.see&&!x.vg;function ti(x){let L=rn.get(x.mat);return L||(L=x.mat.clone(),Object.assign(L,{transparent:!0,opacity:.07,depthWrite:!1}),rn.set(x.mat,L)),L}function Gn(x,L,k=!1){if(k){let K=Tn.pop();if(!K)return!1;K.vg=!1}else{let K=rt(x,L);if(!K)return!1;K.it.vg=!0,Tn.push(K.it)}return E(),an(),Zt(nn(x,L)),!0}function An(){if(Tn.length){for(let x of Tn)x.vg=!1;Tn=[];for(let x of rn.values())x.dispose();rn.clear(),E(),an()}}function Ei(x){return x.seeM&&x.seeFor===x.mat||(x.seeM?.dispose(),x.seeFor=x.mat,x.seeM=x.mat.clone(),Object.assign(x.seeM,{transparent:!0,opacity:.15,depthWrite:!1})),x.seeM}let ui=x=>{let L=X.results[ie.result];return L.limits?.[x.p.m]??L.limit??1e30},Yn=x=>ie.result>=0&&!!x.src.res?.[ie.result];function fi(x){let L=X?.results?.[x];if(ie.result=L?x:-1,L){M.lo.value=L.lo,M.hi.value=L.hi;let k=new Set;for(let K of ne){let Le=K.src.res?.[x],_e=K.g;if(!Le||k.has(_e))continue;k.add(_e);let Ze=_e.geom.getAttribute("rv")||_e.geom.setAttribute("rv",new jt(new Float32Array(_e.from.length),1)).getAttribute("rv");for(let me=0;me<_e.from.length;me++)Ze.array[me]=Le[_e.from[me]];Ze.needsUpdate=!0;let Ue=_e.geom.getAttribute("rd")||_e.geom.setAttribute("rd",new jt(new Float32Array(3*_e.from.length),3)).getAttribute("rd"),Xe=K.src.mov?.[x];for(let me=0;me<_e.from.length;me++)for(let Be=0;Be<3;Be++)Ue.array[3*me+Be]=Xe?Xe[3*_e.from[me]+Be]:0;Ue.needsUpdate=!0}}return L?.bends||(ie.bend=!1),M.amp.value=ie.bend?L.amp||1:0,E(),ie.result}function fs(x){return ie.bend=!!x,fi(ie.result),ie.bend}function ni(x,L){if(ie.result<0)return null;let k=rt(x,L);if(!k||!Yn(k.it)||!k.h.face||ie.axis!=="off"&&k.h.face.normal.clone().transformDirection(k.it.mesh.matrixWorld).dot(Oe.ray.direction)>0)return null;let K=k.it.g.geom,Le=K.getAttribute("position"),_e=K.getAttribute("rv"),Ze=k.h.face,Ue=k.it.mesh.worldToLocal(k.h.point.clone()),Xe=new dt,me=[Ze.a,Ze.b,Ze.c].map(Be=>new dt().fromBufferAttribute(Le,Be));return oi.getBarycoord(Ue,...me,Xe)?Xe.x*_e.getX(Ze.a)+Xe.y*_e.getX(Ze.b)+Xe.z*_e.getX(Ze.c):null}function E(){let x=ie.axis!=="off";ie.under&&ne.every(k=>k.on)&&(ie.under=!1,H("side","empty"));for(let k of ne)Ut(k,ie.explode,k.off),k.holder.matrix.makeTranslation(k.off.x,k.off.y,k.off.z),k.body&&k.holder.matrix.premultiply(k.body.M),k.holder.matrixWorldNeedsUpdate=!0,k.holder.visible=Yt(k),k.mesh.material=k.vg?ti(k):k.see?Ei(k):Yn(k)?D(ui(k)):k.mat,k.line.visible=ie.edges&&!ie.photo&&k.p.a>=1&&!k.see&&!k.vg&&!(ie.bend&&Yn(k)),k.line.visible&&k.line.geometry===cf&&(k.line.geometry=k.g.edgesOf()),k.soft&&(k.soft.visible=k.line.visible&&ie.tangent),k.sb.visible=k.sf.visible=x,k.cap.visible=x&&ei(k);(Pe.some(k=>!Yt(ne[k.k]))||ht&&!Yt(ne[ht.k]))&&(Pe=Pe.filter(k=>Yt(ne[k.k])),ht&&!Yt(ne[ht.k])&&(ht=null),an(),H("selection",Pe));let L=new Map(ne.map(k=>[k.p.n,Yt(k)]));for(let k of w.children)k.visible=L.has(k.userData.n)?L.get(k.userData.n):!ie.under;if(!x)f.normal.set(0,0,-1),f.constant=1e9,st.visible=!1;else{m.updateMatrixWorld(!0);let k=new vn().setFromObject(m),K=ie.normal,Le=1/0,_e=-1/0;for(let Be=0;Be<8;Be++){let Je=K.x*(Be&1?k.max.x:k.min.x)+K.y*(Be&2?k.max.y:k.min.y)+K.z*(Be&4?k.max.z:k.min.z);Le=Math.min(Le,Je),_e=Math.max(_e,Je)}pe=[Le-.5,_e+.5];let Ze=Math.min(Math.max(ie.at,pe[0]),pe[1]),Ue=ie.flip?-1:1;f.normal.copy(K).multiplyScalar(Ue),f.constant=-Ue*Ze;let Xe=K.clone().multiplyScalar(Ze),me=Xe.clone().add(f.normal);for(let Be of ne)Be.cap.position.copy(Xe),Be.cap.lookAt(me);cancelAnimationFrame(q),q=requestAnimationFrame(()=>V(Ze))}ce()}let q=0,ae=new Float32Array(0),y=new Lt,A=new dt;function V(x){let L=ie.normal,k=L.x,K=L.y,Le=L.z,_e=new Float32Array(65536),Ze=0,Ue=(Be,Je,xt,ot,ct,tt)=>{let pt=ot/(ot-ct);_e[Ze++]=Be[Je]+(Be[xt]-Be[Je])*pt+tt.x,_e[Ze++]=Be[Je+1]+(Be[xt+1]-Be[Je+1])*pt+tt.y,_e[Ze++]=Be[Je+2]+(Be[xt+2]-Be[Je+2])*pt+tt.z},Xe=new Lt,me=new dt;for(let Be of ne){if(!Yt(Be))continue;let Je=Be.holder.matrix;Xe.copy(Je).invert(),me.copy(L).transformDirection(Xe);let xt=me.x,ot=me.y,ct=me.z,tt=new dt().setFromMatrixPosition(Je),pt=Ze,vt=Be.world,mn=Be.idx,At={x:0,y:0,z:0},zt=x-L.dot(tt);for(let It=0;It<mn.length;It+=3){let wn=mn[It]*3,on=mn[It+1]*3,Jn=mn[It+2]*3,hn=vt[wn]*xt+vt[wn+1]*ot+vt[wn+2]*ct-zt,Bi=vt[on]*xt+vt[on+1]*ot+vt[on+2]*ct-zt,Kn=vt[Jn]*xt+vt[Jn+1]*ot+vt[Jn+2]*ct-zt,mi=hn>0,Ai=Bi>0,en=Kn>0;if(!(mi===Ai&&Ai===en)){if(Ze+9>_e.length){let gn=new Float32Array(_e.length*2);gn.set(_e),_e=gn}mi!==Ai&&Ue(vt,wn,on,hn,Bi,At),Ai!==en&&Ue(vt,on,Jn,Bi,Kn,At),en!==mi&&Ue(vt,Jn,wn,Kn,hn,At)}}if(!Je.equals(y))for(let It=pt;It<Ze;It+=3)A.set(_e[It],_e[It+1],_e[It+2]).applyMatrix4(Je),_e[It]=A.x,_e[It+1]=A.y,_e[It+2]=A.z}st.geometry.dispose(),st.geometry=Yo(_e.slice(0,Ze)),st.visible=ie.axis!=="off"&&Ze>0,ae=_e.subarray(0,Ze),Ne=!0}function he(x){if(!x||x.axis==="off"){ie.axis="off",ie.preset=-1,E();return}x.normal?(ie.normal.set(...x.normal).normalize(),ie.axis="n"):(ie.axis=x.axis,ie.normal.copy(ge["xyz".indexOf(x.axis)])),ie.at=x.at??0,ie.preset=x.preset??-1,ie.flip=x.flip??ie.normal.z>.9,E(),x.face!==!1&&Dt(!0)}function Te(x){let L=X?.views?.[x];if(!L)return!1;let k=X.out===-1?-1:1;if(L.normal)he({normal:L.normal,at:L.at||0,flip:L.flip,preset:x});else if(L.k==="c")he({normal:[0,0,1],at:L.z,flip:k>=0,preset:x});else{let K=(L.deg??90)*xr/180;he({normal:[Math.sin(K),-Math.cos(K),0],at:0,flip:k<=0,preset:x})}return!0}let Oe=new rr;function rt(x,L,k=!1){let K=n.getBoundingClientRect();Oe.setFromCamera({x:(x-K.left)/K.width*2-1,y:-(L-K.top)/K.height*2+1},a);let Le=ne.filter(Xe=>ei(Xe)||k&&Xe.vg),_e=Oe.intersectObjects(Le.map(Xe=>Xe.mesh),!1).filter(Xe=>f.distanceToPoint(Xe.point)>=-1e-6),Ze=Xe=>Le.find(me=>me.mesh===Xe.object),Ue=_e.find(Xe=>Ze(Xe).p.a>=1)||_e[0];return Ue?{h:Ue,it:Ze(Ue)}:null}function et(x){typeof x=="string"&&(x=ne.find(L=>L.p.n===x)||null),typeof x=="number"&&(x=ne[x]||null),Et(x?[{k:x.k,kind:"part"}]:[])}let Pe=[],ht=null,mt=[],Ht=(x,L)=>x&&L&&x.k===L.k&&x.kind===L.kind&&x.i===L.i&&(x.kind!=="point"||x.p.every((k,K)=>Math.abs(k-L.p[K])<1e-6)),Bt=x=>{if(x._segs)return x._segs;let L=x.edges||x.crease||new Float32Array(0),k=x.soft||new Float32Array(0),K=new Float32Array(L.length+k.length);return K.set(L),K.set(k,L.length),x._segs=K},Rt=(x,L)=>{let k=x.edgeInfo;if(!k)return-1;let K=0,Le=k.length-1;for(;K<Le;){let _e=K+Le+1>>1;k[_e].t0<=L?K=_e:Le=_e-1}return K},ft=new Lt,Nt=new dt,_t=new dt;function nn(x,L){let k=rt(x,L);if(!k)return null;let K=k.it,Le=K.src,_e=n.getBoundingClientRect(),Ze=x-_e.left,Ue=L-_e.top,Xe=k.h.face&&k.h.face.normal.clone().transformDirection(K.mesh.matrixWorld).dot(Oe.ray.direction)>0;if(ie.axis!=="off"&&Xe)return{k:K.k,kind:"part",cut:!0};let me=Bt(Le),Be=K.mesh.matrixWorld,Je=k.h.distance+.01*Ie.R;ft.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse).multiply(Be);let xt=(At,zt)=>(Nt.set(me[At],me[At+1],me[At+2]).applyMatrix4(ft),zt[0]=(Nt.x+1)/2*_e.width,zt[1]=(1-Nt.y)/2*_e.height,Nt.z<=1),ot=At=>(_t.set(me[At],me[At+1],me[At+2]).applyMatrix4(Be),_t.distanceTo(Oe.ray.origin)<=Je&&f.distanceToPoint(_t)>=-1e-6),ct={d:5,s:-1,end:null},tt=[0,0],pt=[0,0],vt=ie.tangent?me.length:(Le.edges||Le.crease||me).length;if(Le.edgeInfo){for(let At of Le.edgeInfo)for(let zt of[At.t0*6,(At.t0+At.n)*6-3]){if(zt>=vt||!xt(zt,tt))continue;let It=Math.hypot(tt[0]-Ze,tt[1]-Ue);It<7&&(!ct.end||It<ct.dEnd)&&ot(zt)&&(_t.set(me[zt],me[zt+1],me[zt+2]).applyMatrix4(Be),ct.end=_t.toArray().map(wn=>+wn.toFixed(5)),ct.dEnd=It)}if(ct.end)return{k:K.k,kind:"point",p:ct.end};for(let At=0;At<vt;At+=6){if(!xt(At,tt)||!xt(At+3,pt))continue;let zt=pt[0]-tt[0],It=pt[1]-tt[1],wn=zt*zt+It*It,on=wn?Math.max(0,Math.min(1,((Ze-tt[0])*zt+(Ue-tt[1])*It)/wn)):0,Jn=Math.hypot(tt[0]+on*zt-Ze,tt[1]+on*It-Ue);Jn<ct.d&&(ot(At)||ot(At+3))&&(ct={d:Jn,s:At/6})}if(ct.s>=0)return{k:K.k,kind:"edge",i:Rt(Le,ct.s)}}let mn=sl(Le);return{k:K.k,kind:"face",i:mn.tri[k.h.faceIndex]}}function pi(x){let L=ne[x.k];if(!L)return null;let k=L.src,K=L.mesh.matrixWorld,Le=L.p.n,_e=(ot,ct=0)=>new dt(ot[ct],ot[ct+1],ot[ct+2]).applyMatrix4(K),Ze=(ot,ct)=>new dt(ot[ct],ot[ct+1],ot[ct+2]).transformDirection(K),Ue=(ot,ct)=>{let tt=new Float32Array(ct.length*3);return ct.forEach((pt,vt)=>{Nt.set(ot[3*pt],ot[3*pt+1],ot[3*pt+2]).applyMatrix4(K),tt[3*vt]=Nt.x,tt[3*vt+1]=Nt.y,tt[3*vt+2]=Nt.z}),tt};if(x.kind==="point")return{kind:"point",name:Le,p:new dt(...x.p)};if(x.kind==="part"){let ot=k.pos,ct=new Float32Array(ot.length);for(let tt=0;tt<ot.length;tt+=3)Nt.set(ot[tt],ot[tt+1],ot[tt+2]).applyMatrix4(K),ct[tt]=Nt.x,ct[tt+1]=Nt.y,ct[tt+2]=Nt.z;return{kind:"part",name:Le,...af(ct,k.idx),pts:ct}}if(x.kind==="face"){let ot=sl(k).list[x.i];if(!ot)return null;let ct=new Set;hf(ot,vt=>{ct.add(k.idx[3*vt]),ct.add(k.idx[3*vt+1]),ct.add(k.idx[3*vt+2])});let tt=ot.v,pt={kind:"face",name:Le,type:ot.type,area:ot.size,pts:Ue(k.pos,[...ct])};return ot.type==="p"?Object.assign(pt,{o:_e(tt),n:Ze(tt,3)}):ot.type==="c"?Object.assign(pt,{o:_e(tt),d:Ze(tt,3),r:tt[6],inner:!!tt[7]}):ot.type==="k"?Object.assign(pt,{o:_e(tt),d:Ze(tt,3),half:tt[6],inner:!!tt[7]}):ot.type==="s"?Object.assign(pt,{o:_e(tt),r:tt[3],inner:!!tt[4]}):ot.type==="t"&&Object.assign(pt,{o:_e(tt),d:Ze(tt,3),R:tt[6],r:tt[7]}),pt}let Xe=k.edgeInfo?.[x.i];if(!Xe)return null;let me=Bt(k),Be=[];for(let ot=Xe.t0;ot<Xe.t0+Xe.n;ot++)Be.push(2*ot,2*ot+1);let Je=Xe.v,xt={kind:"edge",name:Le,type:Xe.type,length:Xe.size,pts:Ue(me,Be)};return Xe.type==="l"?Object.assign(xt,{a:_e(Je),b:_e(Je,3)}):Xe.type==="c"&&Object.assign(xt,{o:_e(Je),d:Ze(Je,3),r:Je[6]}),xt}function Cn(x,L){let k=ne[x.k];if(!Yt(k)||k.vg)return null;if(x.kind==="part"){let K=new Jt(k.g.geom,L?Fe:ke);return K.renderOrder=5,[k,K]}if(x.kind==="face"){let K=sl(k.src).list[x.i];if(!K)return null;let Le=k.g.geom,_e=Le.index.array,Ze=K.tris?K.tris.length:K.n,Ue=new Uint32Array(Ze*3),Xe=0;hf(K,Je=>{Ue[Xe++]=_e[3*Je],Ue[Xe++]=_e[3*Je+1],Ue[Xe++]=_e[3*Je+2]});let me=new xn;me.setAttribute("position",Le.attributes.position),me.setAttribute("normal",Le.attributes.normal),me.setIndex(new jt(Ue,1));let Be=new Jt(me,L?Fe:ke);return Be.renderOrder=5,Be.userData.own=!0,[k,Be]}if(x.kind==="edge"){let K=k.src.edgeInfo?.[x.i];if(!K)return null;let Le=new us(Yo(Bt(k.src).slice(K.t0*6,(K.t0+K.n)*6)),L?Qe:je);return Le.renderOrder=6,Le.frustumCulled=!1,Le.userData.own=!0,[k,Le]}return null}function an(){for(let L of mt)if(L.parent?.remove(L),L.userData.own){let k=L.geometry;k.index&&(k.deleteAttribute("position"),k.deleteAttribute("normal")),k.dispose()}mt.length=0;let x=new Set(Pe.filter(L=>L.kind!=="part").map(L=>L.k));for(let L of Pe)L.kind==="part"&&x.delete(L.k);for(let L of x){let k=ne[L];if(Yt(k)&&!k.vg&&!Yn(k)){let K=new Jt(k.g.geom,it);K.renderOrder=4,k.inner.add(K),mt.push(K)}}for(let[L,k]of[...Pe.map(K=>[K,!1]),...ht&&!(ht.kind==="face"&&Yn(ne[ht.k]))&&!Pe.some(K=>Ht(K,ht))?[[ht,!0]]:[]]){let K=Cn(L,k);K&&(K[0].inner.add(K[1]),mt.push(K[1]))}ye=Pe.length===1&&Pe[0].kind==="part"?ne[Pe[0].k]:null,Ne=!0}function Et(x){Pe=x.filter(k=>ne[k.k]),an(),H("selection",Pe);let L=Pe.length?ne[Pe[Pe.length-1].k]:null;H("select",L?{name:L.p.n,group:L.p.g,index:L.k}:null)}function Fn(x){if(!x)return;let L=Pe.findIndex(k=>Ht(k,x));Et(L>=0?Pe.filter((k,K)=>K!==L):[...Pe,x])}function Zt(x){Ht(x,ht)||!x&&!ht||(ht=x,an(),H("hover",x))}let cn=x=>{let L=n.getBoundingClientRect(),k=x.clone().project(a);return[(k.x+1)/2*L.width,(1-k.y)/2*L.height]};function sn(x,L,k){let K=n.getBoundingClientRect(),Le=x-K.left,_e=L-K.top,Ze=rt(x,L),Ue=null,Xe=!1,me=!1;if(ie.axis!=="off"&&Ze){let Be=Oe.ray.intersectPlane(f,new dt);Be&&Be.distanceTo(Oe.ray.origin)<Ze.h.distance-1e-6&&Ze.h.face.normal.clone().transformDirection(Ze.h.object.matrixWorld).dot(Oe.ray.direction)>0&&(Ue=Be,Xe=!0)}if(!Ue&&Ze&&(Ue=Ze.h.point.clone()),!Ue)return null;if(!k){let Be=10,Je=null,xt=12*Ee(),ot=pt=>{let[vt,mn]=cn(pt),At=Math.hypot(vt-Le,mn-_e);At<Be&&(Be=At,Je=pt)};if(Ze&&!Xe){let pt=Ze.h.object.geometry.attributes.position,vt=Ze.h.face;for(let mn of[vt.a,vt.b,vt.c])ot(new dt().fromBufferAttribute(pt,mn).applyMatrix4(Ze.h.object.matrixWorld))}let ct=st.visible&&ae.length?ae:null,tt=(pt,vt)=>pt.set(ct[3*vt],ct[3*vt+1],ct[3*vt+2]);if(ct)for(let pt=0;pt<ct.length/3;pt++){let vt=tt(new dt,pt);vt.distanceTo(Ue)<xt&&ot(vt)}if(!Je&&ct){let pt=xt,vt=new dt,mn=new dt,At=new dt,zt=new dt;for(let It=0;It+1<ct.length/3;It+=2){tt(vt,It),tt(mn,It+1),zt.subVectors(mn,vt);let wn=Math.max(0,Math.min(1,zt.lengthSq()?At.subVectors(Ue,vt).dot(zt)/zt.lengthSq():0));At.copy(vt).addScaledVector(zt,wn);let on=At.distanceTo(Ue);on<pt&&(pt=on,Je=At.clone())}}Je&&(Ue=Je.clone(),me=!0)}return{p:Ue,part:Ze?Ze.it.p.n:"",onCut:Xe,snapped:me}}function Os(x){for(;w.children.length;)w.remove(w.children[0]);for(let Je of ne)Je.mat=Je.base,Je.mesh.material=Je.base;if(!x)return Ne=!0,null;let L=Je=>Je.h||JSON.stringify([Je.m,Je.x,Je.c]),k=Je=>{let xt={};return Je.map(ot=>{let ct=ot.g+"/"+ot.n;return xt[ct]=(xt[ct]||0)+1,[ct+"#"+xt[ct],ot]})},K=k(X.parts),Le=k(x.parts),_e=new Map(K.map(([Je,xt])=>[xt,Je])),Ze=new Map(Le),Ue=new Map(K),Xe=0,me=0;for(let Je of ne){let xt=Ze.get(_e.get(Je.p));(!xt||L(xt)!==L(Je.p)||!Je.p.h&&x.meshes[xt.m]?.pos.length!==X.meshes[Je.p.m].pos.length)&&(Je.mat=j,Je.mesh.material=j,Xe++)}let Be=lf(x);for(let[Je,xt]of Le){let ot=Ue.get(Je);if(ot&&L(ot)===L(xt)&&(xt.h||x.meshes[xt.m].pos.length===X.meshes[ot.m].pos.length))continue;me++;let ct=new En,tt=new En;xt.x&&(tt.matrixAutoUpdate=!1,tt.matrix.set(...xt.x));let pt=new Jt(Be[xt.m].geom,ue);pt.renderOrder=3,tt.add(pt),ct.add(tt),ct.userData.n=xt.n,w.add(ct)}return E(),{added:Xe,removed:me}}let ii=(x,L)=>{let k=n.getBoundingClientRect(),K=Math.max(28,.08*Math.min(k.width,k.height));return x-k.left<K||k.right-x<K||L-k.top<K||k.bottom-L<K},Bs=(x,L)=>{let k=n.getBoundingClientRect();return Math.atan2(L-k.top-k.height/2,x-k.left-k.width/2)},no=x=>Math.atan2(Math.sin(x),Math.cos(x)),_r=(x,L)=>{let k=Hs()?null:rt(x,L);return k?k.h.point.clone():null},zs=null,Ki=null,ji=!1,Qt=null,On=null;function Fi(x,L){let k=n.getBoundingClientRect(),K=Math.abs(L.x-x.x),Le=Math.abs(L.y-x.y);if(K<6||Le<6)return;let _e=(x.x+L.x)/2,Ze=(x.y+L.y)/2,Ue=_r(_e,Ze);le(k.left+k.width/2-_e,k.top+k.height/2-Ze,Ue),Se(Math.max(K/k.width,Le/k.height),k.left+k.width/2,k.top+k.height/2,Ue&&Ue.clone())}let ln=new Map,Bn=null,br=0,Vs=0,wr=0,Mr=0,ps=null,Qi=0,Hs=()=>(X?._tris||0)>(e.hoverLimit??1e7);function Zn(x,L){ps=[x,L],!(Qi||e.hover===!1)&&(Qi=requestAnimationFrame(()=>{Qi=0,!(!ps||ln.size||Hs())&&Zt(nn(...ps))}))}let jo=e.rim!==!1;n.addEventListener("contextmenu",x=>x.preventDefault()),n.addEventListener("pointerdown",x=>{x.preventDefault(),n.focus({preventScroll:!0});try{n.setPointerCapture(x.pointerId)}catch{}if(ln.set(x.pointerId,{x:x.clientX,y:x.clientY}),br=0,Mr=x.button,ln.size===1&&ji&&x.button===0){Bn="box",Qt={x:x.clientX,y:x.clientY},On=Object.assign(document.createElement("div"),{className:"cv-zbox"}),i.append(On);return}if(ln.size===1&&(Bn=x.button===1||x.shiftKey||x.button===2&&(x.ctrlKey||x.metaKey)?"pan":x.altKey||jo&&ii(x.clientX,x.clientY)?"roll":"orbit"),ln.size===1)Bn!=="roll"&&(zs=_r(x.clientX,x.clientY));else{Bn="pinch";let L=[...ln.values()];Vs=Math.hypot(L[0].x-L[1].x,L[0].y-L[1].y),wr=Math.atan2(L[1].y-L[0].y,L[1].x-L[0].x)}i.classList.toggle("cv-rolling",Bn==="roll")}),n.addEventListener("mousedown",x=>{x.button===1&&x.preventDefault()});let Qo=(x,L)=>{Ot={x,y:L}},Ot=null,Oi=null,ea=null,ta=0;window.addEventListener("keydown",ms),window.addEventListener("keyup",ms),window.addEventListener("blur",An);function ms(x){x.key==="Alt"&&(Ot&&x.preventDefault(),x.type==="keyup"&&An())}n.addEventListener("pointermove",x=>{Qo(x.clientX,x.clientY),Tn.length&&!ln.size&&(x.altKey?ta||(ta=requestAnimationFrame(()=>{ta=0,Ot&&Tn.length&&!rt(Ot.x,Ot.y,!0)&&An()})):An());let L=ln.get(x.pointerId);if(!L){ln.size||(jo&&i.classList.toggle("cv-rim",ii(x.clientX,x.clientY)),x.pointerType==="mouse"&&Zn(x.clientX,x.clientY));return}let k=x.clientX-L.x,K=x.clientY-L.y,Le=Bs(L.x,L.y);if(L.x=x.clientX,L.y=x.clientY,br+=Math.abs(k)+Math.abs(K),Bn==="box"){let _e=i.getBoundingClientRect();Object.assign(On.style,{left:Math.min(Qt.x,L.x)-_e.left+"px",top:Math.min(Qt.y,L.y)-_e.top+"px",width:Math.abs(L.x-Qt.x)+"px",height:Math.abs(L.y-Qt.y)+"px"})}else if(Bn==="orbit")at(-k*.0075,-K*.0075,zs);else if(Bn==="roll")B(no(Bs(L.x,L.y)-Le));else if(Bn==="pan")le(k,K,zs);else if(Bn==="pinch"&&ln.size>=2){let _e=[...ln.values()],Ze=Math.hypot(_e[0].x-_e[1].x,_e[0].y-_e[1].y),Ue=Math.atan2(_e[1].y-_e[0].y,_e[1].x-_e[0].x);B(no(Ue-wr)),wr=Ue,le(k/2,K/2),Vs>0&&Ze>0&&Se(Vs/Ze,(_e[0].x+_e[1].x)/2,(_e[0].y+_e[1].y)/2),Vs=Ze}}),n.addEventListener("pointerleave",()=>{ln.size||i.classList.remove("cv-rim"),ps=null,Ot=null,An(),Zt(null)});let gs=x=>{if(!ln.has(x.pointerId))return;if(Bn==="box"){let k=ln.get(x.pointerId);ln.delete(x.pointerId);try{n.releasePointerCapture(x.pointerId)}catch{}On?.remove(),On=null,Bn=null,ra.zoomBox(!1),x.type==="pointerup"&&Fi(Qt,k);return}let L=ln.size===1&&br<6&&x.type==="pointerup";ln.delete(x.pointerId);try{n.releasePointerCapture(x.pointerId)}catch{}Bn=ln.size===1?"orbit":null,zs=null,i.classList.remove("cv-rolling"),L&&Mr===1?Oi&&x.timeStamp-Oi.t<450&&Math.hypot(x.clientX-Oi.x,x.clientY-Oi.y)<8?(Oi=null,gt()):Oi={x:x.clientX,y:x.clientY,t:x.timeStamp}:Oi=null,L&&Mr===2?H("menu",{x:x.clientX,y:x.clientY}):L&&Mr===0&&H("tap",{x:x.clientX,y:x.clientY,shift:x.shiftKey,ctrl:x.ctrlKey||x.metaKey})};n.addEventListener("pointerup",gs),n.addEventListener("pointercancel",gs),n.addEventListener("lostpointercapture",gs),n.addEventListener("wheel",x=>{if(x.altKey&&!x.ctrlKey&&!x.metaKey){x.preventDefault();let k=x.deltaY||x.deltaX;if(!k)return;let K=ea;if(!K||x.timeStamp-K.t>150||Math.sign(k)!==K.s)ea={t:x.timeStamp,s:Math.sign(k),sum:0,last:x.timeStamp};else{if(K.t=x.timeStamp,K.sum+=Math.abs(k)*(x.deltaMode===1?16:1),K.sum<60||x.timeStamp-K.last<90)return;K.sum=0,K.last=x.timeStamp}Gn(x.clientX,x.clientY,k>0);return}if(e.wheel==="ctrl"&&!x.ctrlKey&&!x.metaKey&&!document.fullscreenElement?.contains(i))return;x.preventDefault();let L=x.deltaY*(x.deltaMode===1?16:x.deltaMode===2?120:1);(!Ki||Math.hypot(x.clientX-Ki.x,x.clientY-Ki.y)>3||x.timeStamp-Ki.t>400)&&(Ki={x:x.clientX,y:x.clientY,p:_r(x.clientX,x.clientY)}),Ki.t=x.timeStamp,Se(Math.exp(Math.max(-150,Math.min(150,L))*(x.ctrlKey?.012:.0016)),x.clientX,x.clientY,Ki.p)},{passive:!1}),n.addEventListener("dblclick",()=>{ie.axis!=="off"&&(ie.flip=!ie.flip,E(),Dt())});let io=new Map([[W,1.1],[Z,1],[nt,1.8],[je,3],[Qe,2.5]]),na=()=>{let x=i.clientWidth,L=i.clientHeight;if(!x||!L)return;t.setSize(x,L,!1);let k=t.getDrawingBufferSize(new Ct);for(let K of te)K.resolution.copy(k),K.linewidth=(io.get(K)||1)*N();lt()},Gs=new ResizeObserver(na);Gs.observe(i),function x(){I||(requestAnimationFrame(x),Ne&&(Ne=!1,t.render(s,a),H("frame")))}(),na();let Ti=x=>+x.toFixed(4);function ia(){return{q:Ie.q.toArray().map(Ti),t:Ie.target.toArray().map(Ti),d:Ti(Ie.dist),o:ie.ortho?1:0,e:ie.edges?1:0,te:ie.tangent?1:0,ph:ie.photo?1:0,r:X?.results?.length?ie.result:void 0,x:Ti(ie.explode),s:ie.axis==="off"?null:{n:ie.normal.toArray().map(Ti),at:Ti(ie.at),f:ie.flip?1:0,p:ie.preset},hide:ne.filter(x=>!x.on).map(x=>x.k),see:ne.filter(x=>x.see).map(x=>x.k),pose:di()?Object.fromEntries(Mt.filter(x=>x.joint).map(x=>[x.n,Ti(x.q)])):void 0}}function sa(x){if(x){if(x.q&&Ie.q.fromArray(x.q).normalize(),x.t&&Ie.target.fromArray(x.t),x.d&&(Ie.dist=x.d),x.o!==void 0&&(ie.ortho=!!x.o),x.e!==void 0&&(ie.edges=!!x.e),x.te!==void 0&&(ie.tangent=!!x.te),x.x!==void 0&&(ie.explode=x.x),x.hide){let L=new Set(x.hide);for(let k of ne)k.on=!L.has(k.k)}if(x.see){let L=new Set(x.see);for(let k of ne)k.see=L.has(k.k)}for(let L of Mt)L.joint&&(L.q=x.pose?.[L.n]??L.joint.home??0);Qn(),x.r!==void 0&&x.r!==ie.result&&fi(x.r),x.s?(ie.normal.fromArray(x.s.n),ie.axis="n",ie.at=x.s.at,ie.flip=!!x.s.f,ie.preset=x.s.p??-1):x.s===null&&(ie.axis="off"),x.ph!==void 0&&!!x.ph!==ie.photo&&ze(!!x.ph),E(),lt()}}let ra={THREE:Nh,renderer:t,scene:s,canvas:n,host:i,get camera(){return a},get model(){return X},get items(){return ne},state:ie,cam:Ie,clip:f,cutLines:st,get cutRange(){return pe},edgeMat:W,load(x,L={}){St(x,!!L.keepView)},view:Ve,fit:gt,snap:We,turn:at,roll:B,pan:le,zoom:Se,faceCut:Dt,section:he,preset:Te,place:lt,setExplode(x){ie.explode=+x||0,E(),lt()},setEdges(x){ie.edges=!!x,E()},setTangent(x){ie.tangent=!!x,E()},setPhoto:ze,setOrtho(x){ie.ortho=!!x,lt()},setCut(x){ie.at=x,ie.preset=-1,E()},flipCut(){ie.flip=!ie.flip,E()},show(x,L=!0){let k=new Set([].concat(x));for(let K of ne)(k.has(K.p.n)||k.has(K.k))&&(K.on=L);E()},showAll(){for(let x of ne)x.on=!0;E()},setSeeThrough(x,L){for(let k of[].concat(x))ne[k]&&(ne[k].see=!!L);E()},clearSeeThrough(){for(let x of ne)x.see=!1;E()},get zoomBoxArmed(){return ji},emit:H,get hovered(){return ht},get bodies(){return Mt},get joints(){return Mt.filter(x=>x.joint).map(x=>({n:x.joint.n||x.n,body:x.n,q:x.q,lo:x.joint.lo??-180,hi:x.joint.hi??180,home:x.joint.home??0,type:x.joint.type||"turn"}))},setJoint:un,resetPose(){for(let x of Mt)x.joint&&(x.q=x.joint.home??0);Qn(),E(),lt(),H("pose",null)},zoomBox(x=!0){ji=!!x,i.classList.toggle("cv-boxing",ji)},only(x){let L=new Set([].concat(x));for(let k of ne)k.on=L.has(k.p.n)||L.has(k.k);E()},refresh:E,shown:Yt,get under(){return ie.under},setUnder(x){return x&&ne.every(L=>L.on)?!1:(!!x!==ie.under&&(An(),ie.under=!!x,E(),H("side",ie.under?"under":"up")),!0)},ghostStep(x){return Ot?Gn(Ot.x,Ot.y,x):!1},clearGhosts:An,get ghosts(){return Tn.map(x=>x.k)},setResult:fi,setBend:fs,valueAt:ni,limitOf:ui,resultOn:Yn,select:et,hitAt:rt,pointAt:sn,pickAt:nn,toScreen:cn,perPixel:Ee,compare:Os,getState:ia,setState:sa,theme:ee,get picked(){return ye},get selection(){return Pe},setSelection:Et,toggle:Fn,hover:Zt,entity:pi,marks:mt,facesOf:sl,clearSelection(){Et([])},on(x,L){return(b[x]||(b[x]=[])).push(L),()=>{b[x]=b[x].filter(k=>k!==L)}},redraw(){Ne=!0},renderNow(){t.render(s,a)},dispose(){I=!0,window.removeEventListener("keydown",ms),window.removeEventListener("keyup",ms),window.removeEventListener("blur",An),Gs.disconnect(),t.dispose(),n.remove()}};return ra}async function Jo(i,e={}){let t=i.THREE,{renderer:n,scene:s}=i,r=e.style||"light",o=n.getContext(),a=Math.min(8192,o.getParameter(o.MAX_RENDERBUFFER_SIZE),o.getParameter(o.MAX_TEXTURE_SIZE)),c=i.host.clientWidth||800,h=i.host.clientHeight||600,u=e.scale||2,d=Math.round((e.width||c)*u),f=Math.round((e.height||h)*u),m=Math.min(1,a/d,a/f,Math.sqrt(4e7/(d*f)));if(m<1){if(e.ortho)throw new Error(`${d} x ${f} px is more than this browser renders (${a} px a side)`);d=Math.floor(d*m),f=Math.floor(f*m),u*=m}let l=e.ink??Math.max(1,.9*u),w=Math.cos((e.crease??28)*Math.PI/180),v=e.background??"#ffffff",p=v==="transparent",S=i.camera,R={l:S.left,r:S.right,t:S.top,b:S.bottom,a:S.aspect};if(e.ortho){let le=t.Vector3,Se=e.ortho,ge=new le(...Se.center),Ye=new le(...Se.look).normalize(),Ce=new le(...Se.up).normalize(),at=d/2/Se.pxPerUnit,B=f/2/Se.pxPerUnit,we=new t.Box3;for(let We of i.items)We.holder.visible&&we.expandByObject(We.holder);let oe=we.isEmpty()?1e3:we.getSize(new le).length()+ge.distanceTo(we.getCenter(new le)),ve=2*oe+10;S=new t.OrthographicCamera(-at,at,B,-B,.1,2*ve+2*oe),S.position.copy(ge).addScaledVector(Ye,-ve),S.up.copy(Ce),S.lookAt(ge),S.updateProjectionMatrix(),S.updateMatrixWorld();let Ve=s.children.find(We=>We.isDirectionalLight);Ve&&(Ve.position.copy(S.position).addScaledVector(new le().setFromMatrixColumn(S.matrixWorld,0),-.4*ve).addScaledVector(new le().setFromMatrixColumn(S.matrixWorld,1),.6*ve),Ve.target.position.copy(ge),Ve.target.updateMatrixWorld())}else{if(S.isOrthographicCamera){let le=(S.top-S.bottom)/2;S.left=-le*d/f,S.right=le*d/f}else S.aspect=d/f;S.updateProjectionMatrix()}let M=i.items,O=[],D=le=>{le&&le.visible&&(le.visible=!1,O.push(le))};for(let le of M)D(le.line),D(le.soft);for(let le of i.marks||[])D(le);D(i.cutLines);let N=s.background,U=n.toneMapping,T=n.outputColorSpace,_=new t.WebGLRenderTarget(d,f,{stencilBuffer:!0,depthBuffer:!0}),F=(le,Se,ge)=>{let Ye=M.map(we=>we.mesh.material),Ce=M.map(we=>we.cap.material),at=M.map(we=>we.mesh.visible);M.forEach((we,oe)=>{let ve=le(we,oe);ve?we.mesh.material=ve:we.mesh.visible=!1,we.cap.material=Se(we,oe)}),s.background=new t.Color(ge),n.toneMapping=t.NoToneMapping,n.setRenderTarget(_),n.clear(),n.render(s,S);let B=new Uint8Array(d*f*4);return n.readRenderTargetPixels(_,0,0,d,f,B),n.setRenderTarget(null),M.forEach((we,oe)=>{we.mesh.material=Ye[oe],we.cap.material=Ce[oe],we.mesh.visible=at[oe]}),B},G={clippingPlanes:[i.clip],side:t.DoubleSide},W=(le,Se)=>{let ge=le.capMat.clone();return ge.color=new t.Color(Se),ge.transparent=!1,ge.opacity=1,ge.toneMapped=!1,ge},Z=[],te=le=>(Z.push(le),le),j={},J=performance.now(),Re=le=>{let Se=performance.now();j[le]=Math.round(Se-J),J=Se},Me=F((le,Se)=>le.p.a<1?null:te(new t.MeshBasicMaterial({color:Se+1,toneMapped:!1,...G})),(le,Se)=>te(W(le,8388608|Se+1)),0),Ge=i.clip.normal.clone().transformDirection(S.matrixWorldInverse),nt=new t.Color(Ge.x*.5+.5,Ge.y*.5+.5,Ge.z*.5+.5),st=F(le=>le.p.a<1?null:te(new t.MeshNormalMaterial(G)),le=>te(W(le,nt)),0);_.dispose();let de=null;try{let le=new t.WebGLRenderTarget(d,f,{stencilBuffer:!0,depthBuffer:!0,type:t.FloatType}),Se=B=>{let we=B.capMat,oe=new t.MeshDepthMaterial({side:t.DoubleSide});for(let ve of["stencilWrite","stencilRef","stencilFunc","stencilFail","stencilZFail","stencilZPass","polygonOffset","polygonOffsetFactor","polygonOffsetUnits"])oe[ve]=we[ve];return te(oe)},ge=M.map(B=>B.mesh.material),Ye=M.map(B=>B.cap.material),Ce=M.map(B=>B.mesh.visible);M.forEach(B=>{B.p.a<1||B.see?B.mesh.visible=!1:B.mesh.material=te(new t.MeshDepthMaterial(G)),B.cap.material=Se(B)}),s.background=new t.Color(0),n.setRenderTarget(le),n.clear(),n.render(s,S);let at=new Float32Array(d*f*4);n.readRenderTargetPixels(le,0,0,d,f,at),n.setRenderTarget(null),M.forEach((B,we)=>{B.mesh.material=ge[we],B.cap.material=Ye[we],B.mesh.visible=Ce[we]}),le.dispose(),de=at}catch{de=null}Re("id, normal and depth passes");let xe=document.createElement("canvas");xe.width=d,xe.height=f;let ke=xe.getContext("2d",{willReadFrequently:!0});if(s.background=new t.Color(p?"#ffffff":v),n.toneMapping=U,r==="lines")ke.fillStyle=p?"#ffffff":v,ke.fillRect(0,0,d,f);else{let le=M.map(Ce=>Ce.mesh.material),Se=M.map(Ce=>Ce.cap.material);r==="light"&&M.forEach(Ce=>{let at=new t.Color(Ce.p.c).lerp(new t.Color(1,1,1),.72);Ce.mesh.material=te(new t.MeshStandardMaterial({color:at,roughness:.9,metalness:0,transparent:Ce.p.a<1||!!Ce.see,opacity:Ce.see?.15:Ce.p.a,depthWrite:Ce.p.a>=1&&!Ce.see,...G,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})),Ce.cap.material=te(W(Ce,"#ffffff"))});let ge=n.getPixelRatio(),Ye=n.getSize(new t.Vector2);n.setPixelRatio(1),n.setSize(d,f,!1),n.render(s,S),ke.drawImage(n.domElement,0,0),n.setPixelRatio(ge),n.setSize(Ye.x,Ye.y,!1),M.forEach((Ce,at)=>{Ce.mesh.material=le[at],Ce.cap.material=Se[at]})}for(let le of Z)le.dispose();s.background=N,n.toneMapping=U,n.outputColorSpace=T;for(let le of O)le.visible=!0;e.ortho?i.place():(Object.assign(S,{left:R.l,right:R.r,top:R.t,bottom:R.b}),R.a&&(S.aspect=R.a),S.updateProjectionMatrix()),i.redraw(),Re("shading");let Fe=ke.getImageData(0,0,d,f),it=Fe.data,je=d*f,Qe=new Int32Array(je),ie=new Float32Array(je),Ie=new Float32Array(je),ut=new Float32Array(je);for(let le=0;le<f;le++)for(let Se=0;Se<d;Se++){let ge=((f-1-le)*d+Se)*4,Ye=le*d+Se;Qe[Ye]=Me[ge]<<16|Me[ge+1]<<8|Me[ge+2],ie[Ye]=st[ge]/127.5-1,Ie[Ye]=st[ge+1]/127.5-1,ut[Ye]=st[ge+2]/127.5-1}v0(Qe,d,f);let z=new Uint8Array(je),Mt=(le,Se)=>Qe[le]!==Qe[Se]||Qe[le]&&ie[le]*ie[Se]+Ie[le]*Ie[Se]+ut[le]*ut[Se]<w,X=null,ne=0;if(de){X=new Float32Array(je);let le=S.near,Se=S.far,ge=S.isOrthographicCamera;for(let Ye=0;Ye<f;Ye++)for(let Ce=0;Ce<d;Ce++){let at=1-de[((f-1-Ye)*d+Ce)*4];X[Ye*d+Ce]=ge?le+at*(Se-le):le*Se/(Se-at*(Se-le))}ne=(e.stepPx??1)*(ge?(S.top-S.bottom)/f:2*Math.tan(S.fov*Math.PI/360)/f)}let ye=(le,Se,ge,Ye)=>{if(!X||!Qe[le]||!Qe[Se]||!Qe[ge]||!Qe[Ye])return;let Ce=S.isOrthographicCamera?ne:ne*X[Se],at=X[Se]-X[le],B=X[ge]-X[Se],we=X[Ye]-X[ge];Math.abs(B)>Ce&&Math.abs(B-at)>Ce&&Math.abs(B-we)>Ce&&(z[B>0?Se:ge]=1)};for(let le=0;le<f;le++)for(let Se=0;Se<d;Se++){let ge=le*d+Se;Se+1<d&&Mt(ge,ge+1)&&(z[ge]=1),le+1<f&&Mt(ge,ge+d)&&(z[ge]=1),Se>0&&Se+2<d&&ye(ge-1,ge,ge+1,ge+2),le>0&&le+2<f&&ye(ge-d,ge,ge+d,ge+2*d)}let Ne=y0(z,d,f,l),pe=e.hatch??r!=="shaded",I=Math.max(5,7*u),b=Math.max(.6,.45*u),H=x0(e.inkColor||"#1a1a1a"),ce=r==="shaded"?.6:1;for(let le=0;le<je;le++){let Se=le*4,ge=Ne[le]/255*ce,Ye=Qe[le];if(pe&&Ye&8388608){let Ce=Ye&65535,at=le%d,B=le/d|0,we=(Ce%2?at+B:at-B+1e6)+Ce*2.3*u,oe=Math.abs((we%I+I)%I-I/2);ge=Math.max(ge,Math.min(1,Math.max(0,b-(I/2-oe)+.5))*.55)}if(ge>0)for(let Ce=0;Ce<3;Ce++)it[Se+Ce]=it[Se+Ce]*(1-ge)+H[Ce]*ge;p&&(it[Se+3]=Ye||Ne[le]?255:0)}ke.putImageData(Fe,0,0),Re("ink");let ee=S.isOrthographicCamera,fe=ee?f/(S.top-S.bottom):null;S.updateMatrixWorld();let Ke=le=>new t.Vector3().setFromMatrixColumn(S.matrixWorld,le).normalize(),De=Ke(2).negate(),ze=S.position.clone(),lt=e.ortho?new t.Vector3(...e.ortho.center):i.cam?.target||ze;ze.addScaledVector(De,lt.clone().sub(ze).dot(De));let Ee={right:Ke(0).toArray(),up:Ke(1).toArray(),look:De.toArray(),centre:ze.toArray()};(e.scaleBar??!0)&&ee&&_0(ke,d,f,fe,u,i.model?.units||"mm"),e.label&&(ke.font=`${Math.round(12*u)}px system-ui, sans-serif`,ke.fillStyle="#333",ke.fillText(e.label,14*u,22*u));let $e=await new Promise(le=>xe.toBlob(le,"image/png"));return Re("png"),{blob:$e,width:d,height:f,pxPerUnit:fe,frame:Ee,canvas:xe,ids:e.ids?Qe:void 0,timing:j}}function v0(i,e,t){for(let n=0;n<2;n++){let s=[];for(let r=1;r<t-1;r++)for(let o=1;o<e-1;o++){let a=r*e+o,c=i[a],h=i[a-1],u=i[a+1],d=i[a-e],f=i[a+e];if(!((h===c)+(u===c)+(d===c)+(f===c)>1)){for(let m of[h,u,d,f])if(m!==c&&(h===m)+(u===m)+(d===m)+(f===m)>=3){s.push(a,m);break}}}if(!s.length)break;for(let r=0;r<s.length;r+=2)i[s[r]]=s[r+1]}}function x0(i){let e=parseInt(i.replace("#",""),16);return[e>>16&255,e>>8&255,e&255]}function y0(i,e,t,n){let s=Math.max(0,Math.ceil(n/2)-1),r=new Uint8Array(e*t);if(s===0)for(let a=0;a<i.length;a++)r[a]=i[a]?255:0;else{let a=new Uint8Array(e*t);for(let c=0;c<t;c++){let h=-1e9,u=c*e;for(let d=0;d<e;d++)i[u+d]?h=d:d-h<=s&&(a[u+d]=1);h=1e9;for(let d=e-1;d>=0;d--)i[u+d]?(h=d,a[u+d]=1):h-d<=s&&(a[u+d]=1)}for(let c=0;c<e;c++){let h=-1e9;for(let u=0;u<t;u++){let d=u*e+c;a[d]&&(h=u),u-h<=s&&(r[d]=255)}h=1e9;for(let u=t-1;u>=0;u--){let d=u*e+c;a[d]&&(h=u),h-u<=s&&(r[d]=255)}}}let o=new Uint8Array(e*t);for(let a=1;a<t-1;a++)for(let c=1;c<e-1;c++){let h=a*e+c;if(r[h]){o[h]=255;continue}let u=r[h-1]+r[h+1]+r[h-e]+r[h+e]+(r[h-e-1]+r[h-e+1]+r[h+e-1]+r[h+e+1])/2;o[h]=Math.min(255,u/4)}return o}function _0(i,e,t,n,s,r){let o=e*.18/n,a=10**Math.floor(Math.log10(o)),c=[1,2,5,10].map(m=>m*a).filter(m=>m<=o).pop()||a,h=c*n,u=16*s,d=t-16*s,f=Math.max(1,1.5*s);i.fillStyle="#1a1a1a",i.fillRect(u,d-f,h,f);for(let m of[0,.5,1])i.fillRect(u+m*h-(m===1?f:0),d-(m===.5?4:7)*s,f,(m===.5?4:7)*s);i.font=`${Math.round(11*s)}px system-ui, sans-serif`,i.textBaseline="bottom",i.fillText(`${+c.toPrecision(3)} ${r}`,u,d-9*s)}var Ko=new TextDecoder;async function b0(i){let e=new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"));return new Response(e).arrayBuffer()}async function rl(i,e){if(i instanceof ArrayBuffer)return i;if(ArrayBuffer.isView(i))return i.buffer.slice(i.byteOffset,i.byteOffset+i.byteLength);if(typeof Blob<"u"&&i instanceof Blob)return i.arrayBuffer();let t=await fetch(i,{cache:"no-cache"});if(!t.ok)throw new Error(`${i}: ${t.status} ${t.statusText}`);if(!e||!t.body)return t.arrayBuffer();let n=+t.headers.get("content-length")||0,s=[],r=t.body.getReader(),o=0;for(;;){let{done:h,value:u}=await r.read();if(h)break;s.push(u),o+=u.length,e(o,n)}let a=new Uint8Array(o),c=0;for(let h of s)a.set(h,c),c+=h.length;return a.buffer}async function ol(i,e=""){let t=new Uint8Array(i);t[0]===31&&t[1]===139&&(i=await b0(i),t=new Uint8Array(i));let n=Ko.decode(t.subarray(0,5));if(n.startsWith("CVZ1"))return{kind:"model",model:w0(i)};if(pf(i)||/^solid/i.test(n)&&/\.stl$/i.test(e))return{kind:"model",model:ff(i,e)};let s=Ko.decode(t.subarray(0,64)).trimStart()[0];if(s==="{"||s==="["){let r=JSON.parse(Ko.decode(t));return Array.isArray(r)||r.models?{kind:"index",index:Array.isArray(r)?{models:r}:r}:{kind:"model",model:M0(r)}}if(/^solid/i.test(n))return{kind:"model",model:ff(i,e)};throw new Error(`${e||"file"}: not a model the viewer reads (.cvz, .json, .stl)`)}function w0(i){let e=new DataView(i),t=e.getUint32(4,!0),n=JSON.parse(Ko.decode(new Uint8Array(i,8,t))),s=8+t+(4-t%4)%4,r=(c,h)=>c?new h(i,s+c[0],c[1]/h.BYTES_PER_ELEMENT):null,o=(c,h)=>{let u=new Float32Array(c.length),d=[0,1,2].map(f=>(h[f+3]-h[f])/65535);for(let f=0;f<c.length;f+=3)for(let m=0;m<3;m++)u[f+m]=h[m]+c[f+m]*d[m];return u},a=n.meshes.map(c=>{let h=r(c.i,c.w===2?Uint16Array:Uint32Array);return{pos:o(r(c.p,Uint16Array),c.bb),idx:h instanceof Uint32Array?h.slice():Uint32Array.from(h),edges:c.e?o(r(c.e,Uint16Array),c.bb):null,soft:c.s?o(r(c.s,Uint16Array),c.bb):null,faces:c.f?uf(c.f):null,edgeInfo:c.g?uf(c.g):null}});return(n.results||[]).forEach((c,h)=>{var u,d;for(let[f,[m,l,w,v]]of Object.entries(c.f||{}))((u=a[f]).res||(u.res=[]))[h]=Float32Array.from(r([m,l],Uint16Array),p=>w+p/65535*(v-w));for(let[f,[m,l,w]]of Object.entries(c.d||{}))((d=a[f]).mov||(d.mov=[]))[h]=Float32Array.from(r([m,l],Int16Array),v=>v/32767*w)}),Hh(n,a)}function uf(i){let e=0;return i.map(([t,n,s,...r])=>{let o={t0:e,n:t,type:n,size:s,v:r};return e+=t,o})}function M0(i){let e=s=>{let r=atob(s),o=new Uint8Array(r.length);for(let a=0;a<r.length;a++)o[a]=r.charCodeAt(a);return o.buffer},t=i.meshes.map(s=>({pos:new Float32Array(e(s.p)),idx:s.w===2?Uint32Array.from(new Uint16Array(e(s.i))):new Uint32Array(e(s.i)),edges:null,soft:null})),n=i.parts.map(s=>({...s,e:typeof s.e=="number"&&s.e?[0,0,8*s.e]:s.e}));return Hh({...i,parts:n},t)}function Hh(i,e){return{title:i.title||"",units:i.units||"mm",note:i.note||"",time:i.time||"",v:i.v,views:i.views||[],meta:i.meta||{},out:i.out,bodies:i.bodies||[],results:(i.results||[]).map(({f:t,d:n,...s})=>({...s,bends:!!n})),meshes:e,parts:i.parts.map((t,n)=>({n:t.n||`part ${n+1}`,g:t.g||"",c:t.c||"#a8adb3",a:t.a??1,m:t.m??n,x:t.x||null,e:t.e||null,h:t.h||"",mat:t.mat||"",o:t.o,t:t.t,k:t.k||""}))}}function pf(i){return i.byteLength<84?!1:84+new DataView(i).getUint32(80,!0)*50===i.byteLength}function ff(i,e){let t;if(pf(i)){let a=new DataView(i),c=a.getUint32(80,!0);t=new Float32Array(c*9);for(let h=0;h<c;h++)for(let u=0;u<9;u++)t[h*9+u]=a.getFloat32(84+h*50+12+u*4,!0)}else{let a=[...Ko.decode(i).matchAll(/vertex\s+(\S+)\s+(\S+)\s+(\S+)/g)].flatMap(c=>[+c[1],+c[2],+c[3]]);t=Float32Array.from(a)}let n=new Map,s=[],r=new Uint32Array(t.length/3);for(let a=0;a<t.length;a+=3){let c=t[a]+","+t[a+1]+","+t[a+2],h=n.get(c);h===void 0&&(h=s.length/3,n.set(c,h),s.push(t[a],t[a+1],t[a+2])),r[a/3]=h}let o=e.replace(/\.[^.]+$/,"").split("/").pop()||"mesh";return Hh({title:o,parts:[{n:o,c:"#a8adb3"}]},[{pos:Float32Array.from(s),idx:r,edges:null,soft:null}])}var S0="rgba(255,255,255,0.82)";function Gh(i){let e=1/0,t=1/0,n=-1/0,s=-1/0;for(let[r,o]of i)e=Math.min(e,r),t=Math.min(t,o),n=Math.max(n,r),s=Math.max(s,o);return[Math.floor(e),Math.floor(t),Math.ceil(n)-Math.floor(e)+1,Math.ceil(s)-Math.floor(t)+1]}function mf(i,e,t){let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++)i[s][1]>t!=i[r][1]>t&&e<(i[r][0]-i[s][0])*(t-i[s][1])/(i[r][1]-i[s][1])+i[s][0]&&(n=!n);return n}function gf(i,e,t=0,n=0){i.beginPath(),e.forEach(([s,r],o)=>o?i.lineTo(s-t,r-n):i.moveTo(s-t,r-n)),i.closePath()}function Wh(i,e,t){let[n,s,r,o]=Gh(e),a=document.createElement("canvas");a.width=Math.max(1,r),a.height=Math.max(1,o);let c=a.getContext("2d");gf(c,e,n,s),c.clip();for(let h of i)c.drawImage(h,-n,-s);if(t){let h=c.getImageData(0,0,a.width,a.height),u=h.data;for(let d=0;d<u.length;d+=4)u[d]>244&&u[d+1]>244&&u[d+2]>244&&(u[d+3]=0);c.putImageData(h,0,0)}return{c:a,bx:n,by:s}}function al(i,e,t){let{c:n,bx:s,by:r}=Wh([i.canvas],e.poly,t);i.save(),gf(i,e.poly),t?(i.fillStyle=S0,i.fill()):(i.globalCompositeOperation="destination-out",i.fill()),i.restore(),i.drawImage(n,s+e.dx,r+e.dy)}async function xf(i){if(i){let e=E0(i);if(await e.ping())return e}return Xh()}function E0(i){i=i.replace(/\/$/,"");let e=async s=>{let r=await fetch(i+s,{cache:"no-store",targetAddressSpace:"loopback"});if(!r.ok)throw new Error((await r.json().catch(()=>({}))).error||`${r.status}`);return r},t=async(s,r,o)=>{let a=await fetch(i+s,{method:"POST",body:r,targetAddressSpace:"loopback",...o?{headers:{"Content-Type":"application/json"}}:{}}),c=await a.json().catch(()=>({}));if(!a.ok||c.ok===!1)throw new Error(c.error||`${a.status}`);return c},n=async s=>{let r=new Uint8Array(await s.arrayBuffer()),o="";for(let a=0;a<r.length;a+=32768)o+=String.fromCharCode.apply(null,r.subarray(a,a+32768));return btoa(o)};return{kind:"server",api:i,where:"the sketches folder on this computer",async ping(){try{return(await fetch(i+"/api/ping",{cache:"no-store",signal:AbortSignal.timeout(1500),targetAddressSpace:"loopback"})).ok}catch{return!1}},async importShot(s,r){let o=await t("/api/underlay",JSON.stringify({...s,image_png_b64:await n(r)}),!0);return{set:o.set||"shots",view:o.view}},async sheet(s,r){return{...await(await e(`/api/sheet?set=${encodeURIComponent(s)}&view=${encodeURIComponent(r)}`)).json(),store:"server"}},async underlay(s){return(await e(s.underlay)).blob()},async file(s,r,o){let a={png:".png",json:".pad.json",under:".underlay.png"}[o];try{return await(await e(`${s.stem}${r}${a}?t=${Date.now()}`)).blob()}catch{return null}},async save(s,r,o,a,c=""){await t(`/api/save/${s.set}/${s.view}/${r}.${o}${c}`,a)},async del(s,r){await t(`/api/delete/${s.set}/${s.view}/${r}`,null)},async gallery(){return(await(await e("/api/gallery")).json()).map(r=>({...r,img:async()=>(await e(r.img)).blob()}))},async agents(){return(await e("/api/agents")).json().catch(()=>[])},async send(s){return t("/api/send",JSON.stringify(s),!0)}}}var T0="cadview-sketches",vf=null;function A0(){return vf||(vf=new Promise((i,e)=>{let t=indexedDB.open(T0,1);t.onupgradeneeded=()=>{t.result.createObjectStore("pics",{keyPath:"id"}),t.result.createObjectStore("files")},t.onsuccess=()=>i(t.result),t.onerror=()=>e(t.error)})),vf}async function Ji(i,e,t){let n=await A0();return new Promise((s,r)=>{let o=n.transaction(i,e),a;Promise.resolve(t(...[].concat(i).map(c=>o.objectStore(c)))).then(c=>{a=c}),o.oncomplete=()=>s(a),o.onerror=()=>r(o.error),o.onabort=()=>r(o.error)})}var eo=i=>new Promise((e,t)=>{i.onsuccess=()=>e(i.result),i.onerror=()=>t(i.error)});function Xh(){let i=(t,n,s)=>`${t.view}/${n}.${s}`,e=async t=>{let n=await Ji("files","readonly",s=>eo(s.getAllKeys(IDBKeyRange.bound(t+"/",t+"/\uFFFF"))));return[...new Set(n.map(s=>+(/\/(\d+)\.png$/.exec(s)||[])[1]).filter(Boolean))].sort((s,r)=>s-r)};return{kind:"browser",where:"this browser only, until the sketches server can be reached",async ping(){return!0},async importShot(t,n){let s="b"+Date.now().toString(36),{image_png_b64:r,...o}=t;return await Ji(["pics","files"],"readwrite",(a,c)=>{a.put({id:s,req:o,t:Date.now(),taken:new Date().toISOString().slice(0,19).replace("T"," ")}),c.put(n,s+"/picture")}),{set:"browser",view:s}},async sheet(t,n){let s=await Ji("pics","readonly",o=>eo(o.get(n)));if(!s)throw new Error("no picture "+n+" in this browser");let r=s.req;return{set:"browser",view:n,store:"browser",width_px:r.width_px,height_px:r.height_px,px_per_mm:r.px_per_mm||null,to_scale:!!r.to_scale,model:r.version_name||r.model||"",version:r.version,label:r.view||"",sheets:await e(n),views:[]}},async underlay(t){return Ji("files","readonly",n=>eo(n.get(t.view+"/picture")))},async file(t,n,s){let r=await Ji("files","readonly",o=>eo(o.get(i(t,n,s))));return r?r instanceof Blob?r:new Blob([r]):null},async save(t,n,s,r,o=""){let a=r instanceof Blob?r:new Blob([r],{type:"application/json"});await Ji(["files","pics"],"readwrite",(c,h)=>{if(c.put(a,i(t,n,s)),s==="png"){let u=h.get(t.view);u.onsuccess=()=>{let d=u.result;d&&(d.ink||(d.ink={}),d.ink[n]=/ink=1/.test(o),d.edited||(d.edited={}),d.edited[n]=/edited=1/.test(o),d.t=Date.now(),h.put(d))}}})},async del(t,n){await Ji("files","readwrite",s=>{for(let r of["png","json","under"])s.delete(i(t,n,r))})},async gallery(){let t=await Ji("pics","readonly",s=>eo(s.getAll())),n=[];for(let s of t)for(let r of await e(s.id)){if(!s.ink?.[r])continue;let o=s.req;n.push({set:"browser",view:s.id,n:r,t:s.t/1e3,local:!0,model:o.model||"",version:o.version,version_name:o.version_name||"",taken:s.taken,img:()=>C0(this,s.id,r)})}return n},async agents(){return[]},async send(){throw new Error("the sketches server is not running: the sketch is kept in this browser and goes to the server next time")},async syncTo(t){let n=await Ji("pics","readonly",r=>eo(r.getAll())),s=0;for(let r of n){let o=(await e(r.id)).filter(c=>r.ink?.[c]),a={view:r.id};if(o.length){let c=await this.underlay(a),h=await t.importShot({...r.req,taken:r.taken},c),u=await t.sheet(h.set,h.view);for(let d of o){let f=await this.file(a,d,"under");f&&await t.save(u,d,"under",f),await t.save(u,d,"png",await this.file(a,d,"png"),`?ink=1&edited=${r.edited?.[d]?1:0}`);let m=await this.file(a,d,"json");m&&await t.save(u,d,"json",m)}s++}await Ji(["pics","files"],"readwrite",(c,h)=>{c.delete(r.id),h.delete(IDBKeyRange.bound(r.id+"/",r.id+"/\uFFFF"))})}return s}}}async function C0(i,e,t){let n={view:e},[s,r,o]=await Promise.all([i.underlay(n),i.file(n,t,"under"),i.file(n,t,"png")]),a=await createImageBitmap(r||s),c=new OffscreenCanvas(a.width,a.height),h=c.getContext("2d");return h.drawImage(a,0,0),o&&h.drawImage(await createImageBitmap(o),0,0),c.convertToBlob({type:"image/jpeg",quality:.8})}var cl={red:"rgb(220,40,40)",blue:"rgb(40,80,220)",green:"rgb(40,160,60)",black:"rgb(20,20,20)"},yf=[.3,.6,1.2],_f=5,bf=.45,R0=1200,I0="http://www.w3.org/2000/svg",P0={draw:"Pen draws \xB7 right button + drag pans \xB7 middle button + drag zooms (up = in), middle click fits",lasso1:"Lasso, step 1 of 2: draw a loop round what you want to move",lasso2:"Lasso, step 2 of 2: put the pen down inside the loop and drag \xB7 tap outside to start over \xB7 a colour to draw again",lasso3:"Let go to drop it \xB7 it stays selected, so you can drag again \xB7 undo puts it back",looping:"Close the loop round it, then lift the pen"},wf={erase:'<path d="M4 16l8-8 6 6-5 5H8z M9 19h11"/>',lasso:'<path d="M12 4c5 0 8 2.5 8 5.5S16.5 15 12 15c-1.5 0-3-.3-4-.8" stroke-dasharray="2.5 2.5"/><path d="M8 14.2C5.5 13.3 4 11.6 4 9.5 4 6.5 7.5 4 12 4"/><path d="M7 14.5c-1 1.5-1 3.5 1 4.5"/>',undo:'<path d="M9 7L4 12l5 5 M4 12h11a5 5 0 010 10h-3"/>',redo:'<path d="M15 7l5 5-5 5 M20 12H9a5 5 0 000 10h3"/>',zout:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20 20 M7.5 10.5h6"/>',zin:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20 20 M7.5 10.5h6 M10.5 7.5v6"/>',fit:'<path d="M4 9V4h5 M15 4h5v5 M20 15v5h-5 M9 20H4v-5"/>',fade:'<circle cx="12" cy="12" r="7"/><path d="M12 5v14"/>',bin:'<path d="M5 7h14 M10 7V5h4v2 M7 7l1 12h8l1-12 M10.5 10.5v5.5 M13.5 10.5v5.5"/>'},wt=(i,e={},...t)=>{let n=document.createElement(i);for(let[s,r]of Object.entries(e))r!=null&&r!==!1&&(s==="text"?n.textContent=r:s==="html"?n.innerHTML=r:s.startsWith("on")?n[s]=r:n.setAttribute(s,r===!0?"":r));return n.append(...t.filter(Boolean)),n},Un=(i,e,t={})=>wt("button",{type:"button","data-tip":e,"aria-label":i?null:e.split(/[.:(]/)[0],text:i,...t}),Ns=(i,e,t={})=>Un("",e,{class:"cv-sk-ic",html:`<svg viewBox="0 0 24 24" aria-hidden="true">${wf[i]}</svg>`,...t}),L0=i=>new Promise((e,t)=>{let n=new Image;n.onload=()=>e(n),n.onerror=()=>t(new Error("picture did not load")),n.src=i}),qh=(i,e)=>[(i[0]+e[0])/2,(i[1]+e[1])/2,(i[2]+e[2])/2],ll=i=>new Promise(e=>i.toBlob(e,"image/png"));function Mf(i,e){let t=e.say||(()=>{}),n=null,s={ink:"red",size:1,erase:!1,select:!1},r=null,o=null,a={s:1,x:0,y:0},c=null,h=null,u=!1,d=!1,f=!1,m=[],l=y=>{let A=URL.createObjectURL(y);return m.push(A),A},w=async y=>y?L0(l(y)):null,v=Object.keys(cl).map(y=>Un("",{red:"Red: structure, load path (R)",blue:"Blue: cables, clearance (U)",green:"Green: alternatives, notes (G)",black:"Black: general (K)"}[y],{class:"cv-sk-ink","data-ink":y,onclick:()=>ti(y)})),p=[0,1,2].map(y=>Un("",["Fine (1)","Medium (2)","Bold (3)"][y],{class:"cv-sk-size",html:`<i style="--d:${[4,8,13][y]}px"></i>`,onclick:()=>{s.size=y,rn()}})),S={erase:Ns("erase","Eraser (E). The pen's eraser end works too",{onclick:()=>{s.erase=!s.erase,Gn(!1)}}),lasso:Un("Lasso","Select: draw round an area, then drag from inside it to move picture and ink together (L)",{class:"cv-sk-lasso",html:`<svg viewBox="0 0 24 24" aria-hidden="true">${wf.lasso}</svg><span>Lasso</span>`,onclick:()=>Gn(!s.select)}),undo:Ns("undo","Undo (Cmd+Z)",{onclick:()=>H()}),redo:Ns("redo","Redo (Shift+Cmd+Z)",{onclick:()=>ce()}),zout:Ns("zout","Zoom out (\u2212)",{onclick:()=>ie(1/1.5)}),zpct:wt("span",{class:"cv-sk-pct","data-tip":"100 % is one picture pixel per screen pixel"}),zin:Ns("zin","Zoom in (+)",{onclick:()=>ie(1.5)}),fit:Ns("fit","Fit (0, or a middle click)",{onclick:()=>{je(),ke=!1}}),fade:Ns("fade","Fade the picture under the ink (F)",{onclick:()=>{_.classList.toggle("cv-sk-faded"),S.fade.setAttribute("aria-pressed",String(_.classList.contains("cv-sk-faded")))}}),prev:Un("\u2039","The sheet before ([)",{class:"cv-sk-step",onclick:()=>Ve(-1)}),which:wt("span",{class:"cv-sk-which"}),next:Un("\u203A","The sheet after (])",{class:"cv-sk-step",onclick:()=>Ve(1)}),add:Un("New sheet","A blank sheet on this picture; the one you are on is kept",{onclick:()=>We()}),del:Ns("bin","Delete this sheet (asks first; it is filed away, never erased)",{onclick:()=>gt()}),list:Un("Sketches","Every sketch you have kept, newest first: open one to look at it or draw more",{"aria-expanded":"false",onclick:()=>St()}),copy:Un("Copy","Copy this sheet, picture and ink together, to paste anywhere",{onclick:()=>Gt()}),down:Un("Download","Save this sheet, picture and ink together, as a PNG",{onclick:()=>Qn()}),send:Un("Send to agent","Send this sheet, and a note if you like, to an agent",{"aria-expanded":"false",onclick:()=>Yt(J,S.send)}),help:Un("?","Every pen gesture and tool",{"aria-expanded":"false",onclick:()=>Yt(Re,S.help)}),done:Un("Done","Save and go back to the 3-D view (Esc)",{class:"cv-primary",onclick:()=>ni()})},R=wt("span",{class:"cv-sk-status",role:"status"}),M=wt("span",{class:"cv-sk-where"}),O=wt("span",{class:"cv-sk-local",hidden:!0,text:"In this browser","data-tip":"The sketches server on this computer could not be reached (not running, or Chrome kept this page from it). Your sketch is kept in this browser and moves to the sketches folder the next time sketch mode reaches the server. Start it with: python -m cadview pad"}),D=wt("select",{class:"cv-sk-views",hidden:!0,"data-tip":"The other pictures of this set","aria-label":"Picture",onchange:()=>Dt(r.set,D.value)}),N=(...y)=>wt("div",{class:"cv-sk-grp"},...y),U=wt("div",{class:"cv-sk-bar"},N(...v),N(S.erase,S.lasso),N(...p),N(S.undo,S.redo),N(S.zout,S.zpct,S.zin,S.fit,S.fade),N(D,S.prev,S.which,S.next,S.add,S.del),wt("div",{class:"cv-sk-gap"}),M,O,S.list,S.copy,S.down,S.send,S.help,R,S.done),T=wt("img",{alt:"",draggable:"false"}),_=wt("div",{class:"cv-sk-stage"},T),F=wt("div",{class:"cv-sk-cursor"}),G=wt("div",{class:"cv-sk-board"},_,F),W=wt("div",{class:"cv-sk-hint"}),Z=wt("textarea",{rows:"3",placeholder:"A note, if you like (or just send: the sketch is the message)"}),te=wt("select",{"aria-label":"Who gets it"}),j=wt("span",{class:"cv-sk-msg"}),ue=Un("Send","Save the sheet and send it",{class:"cv-primary",onclick:()=>un()}),J=wt("div",{class:"cv-sk-panel",hidden:!0},wt("b",{text:"Send to agent"}),wt("label",{},wt("span",{text:"To"}),te),Z,wt("div",{class:"cv-sk-row"},j,Un("Cancel","Close this",{onclick:()=>Yt(J,S.send,!1)}),ue)),Re=wt("div",{class:"cv-sk-panel cv-sk-wide",hidden:!0,html:`<b>Sketch</b>
    <h4>Pen</h4><ul><li><b>Draw</b>: pen down. Pressure sets the width.</li><li><b>Pan</b>: hold the pen's lower button and drag.</li>
    <li><b>Zoom</b>: hold the upper button and drag up (in) or down (out). A click of it fits the picture.</li><li><b>Erase</b>: the eraser button, or the pen's eraser end.</li></ul>
    <h4>Move things: the lasso</h4><ol><li>Tap <b>Lasso</b>.</li><li>Draw a loop round what to move.</li><li>Put the pen down inside the loop and drag it.</li><li>It stays selected: drag again to adjust. Tap outside to let go; tap a colour to draw again.</li></ol>
    <p>Picture and ink move together; a faint ghost stays where it came from. Undo puts it back. The agent reads each move in mm.</p>
    <h4>Sheets</h4><p>Each picture keeps its own sheets: \u2039 \u203A steps through them, <b>New sheet</b> starts a blank one, the bin files one away (never erased). It saves by itself, and anything you draw on is kept for good. <b>Sketches</b> lists every one you have kept.</p>
    <h4>Keys (extras)</h4><p>R U G K inks \xB7 E eraser \xB7 L lasso \xB7 1 2 3 sizes \xB7 F fade \xB7 0 fit \xB7 + \u2212 zoom \xB7 [ ] sheets \xB7 Cmd+Z undo \xB7 Esc done</p>`}),Me=wt("div",{class:"cv-sk-list",hidden:!0,role:"listbox","aria-label":"Sketches"}),Ge=[...i.classList].filter(y=>y==="cv-dark"||y==="cv-light").join(" "),nt=wt("div",{class:`cv cv-sk ${Ge}`,role:"dialog","aria-modal":"true","aria-label":"Sketch"},U,G,W,J,Re,Me),st=()=>{let y=document.fullscreenElement||document.body;nt.parentNode!==y&&y.append(nt)};st(),e.tips?.(nt),document.addEventListener("fullscreenchange",st);function de(){let y=U.getBoundingClientRect(),A=y.width&&document.elementFromPoint(y.left+Math.min(40,y.width/2),y.top+y.height/2);return A&&!nt.contains(A)&&(console.error("cadview sketch: toolbar covered by",A),nt.parentNode.append(nt),nt.style.zIndex="2147483647"),!A||nt.contains(A)}let xe=()=>G.getBoundingClientRect(),ke=!1;function Fe(){_.style.transform=`translate(${a.x}px,${a.y}px) scale(${a.s})`,o&&(o.T={...a}),S.zpct.textContent=Math.round(a.s*100)+"%",ei()}let it=()=>{let y=xe();return Math.min((y.width-24)/r.width_px,(y.height-40)/r.height_px)};function je(){if(!r)return;let y=xe(),A=it();a={s:A,x:(y.width-r.width_px*A)/2,y:(y.height-28-r.height_px*A)/2},Fe()}function Qe(y,A,V){ke=!0;let he=Math.min(4,Math.max(it()*.5,a.s*V)),Te=he/a.s;a={s:he,x:y-(y-a.x)*Te,y:A-(A-a.y)*Te},Fe()}let ie=y=>{let A=xe();Qe(A.width/2,A.height/2,y)},Ie=y=>{let A=xe();return[y.clientX-A.left,y.clientY-A.top]},ut=y=>{let[A,V]=Ie(y);return[(A-a.x)/a.s,(V-a.y)/a.s]};function z(y,A){y.globalCompositeOperation=A.erase?"destination-out":"source-over",y.strokeStyle=y.fillStyle=cl[A.ink]||cl.black,y.lineCap=y.lineJoin="round"}function Mt(y,A,V){let he=V===1?A[0]:qh(A[V-2],A[V-1]),Te=A[V-1],Oe=qh(A[V-1],A[V]);y.lineWidth=Math.max(.5,Te[2]),y.beginPath(),y.moveTo(he[0],he[1]),y.quadraticCurveTo(Te[0],Te[1],Oe[0],Oe[1]),y.stroke()}function X(y,A){let V=A.length;if(V===1){y.beginPath(),y.arc(A[0][0],A[0][1],Math.max(.5,A[0][2]/2),0,7),y.fill();return}let he=qh(A[V-2],A[V-1]),Te=A[V-1];y.lineWidth=Math.max(.5,Te[2]),y.beginPath(),y.moveTo(he[0],he[1]),y.lineTo(Te[0],Te[1]),y.stroke()}let ne=(y,A,V)=>{y.save(),z(y,A),V(),y.restore()};function ye(y,A){if(A.move)return al(y,A,!1);ne(y,A,()=>{for(let V=1;V<A.pts.length;V++)Mt(y,A.pts,V);X(y,A.pts)})}function Ne(y){let A=y.ctx;A.clearRect(0,0,y.canvas.width,y.canvas.height),y.base&&A.drawImage(y.base,0,0),y.strokes.forEach(V=>ye(A,V)),(y.uc||y.uEdited||y.strokes.some(V=>V.move))&&Ee(y)}function pe(y){let A=yf[s.size]*(r.px_per_mm||4)*(h&&h.erase?_f:1);return y.pointerType!=="pen"?A*.7:A*(.2+.8*Math.pow(y.pressure||0,.8))}function I(y){let[A,V]=ut(y),he=pe(y),Te=h.pts,Oe=h.sm;h.raw=[A,V,Oe?Oe[2]:he],Oe?(Oe[0]+=(A-Oe[0])*bf,Oe[1]+=(V-Oe[1])*bf,Oe[2]+=(he-Oe[2])*.5):h.sm=[A,V,he];let rt=h.sm.map(Pe=>Math.round(Pe*10)/10),et=Te[Te.length-1];et&&Math.hypot(rt[0]-et[0],rt[1]-et[1])<.6||(Te.push(rt),Te.length>1&&ne(o.ctx,h,()=>Mt(o.ctx,Te,Te.length-1)))}function b(){if(!h)return;let y={ink:h.ink,erase:h.erase,pts:h.pts},A=h.raw;if(h=null,!y.pts.length)return;let V=y.pts[y.pts.length-1];A&&Math.hypot(A[0]-V[0],A[1]-V[1])>=.6&&(y.pts.push(A.map(he=>Math.round(he*10)/10)),ne(o.ctx,y,()=>Mt(o.ctx,y.pts,y.pts.length-1))),ne(o.ctx,y,()=>X(o.ctx,y.pts)),o.strokes.push(y),o.redo=[],ge()}function H(){if(!o?.strokes.length)return;ze();let y=o.strokes.pop();o.uDirty||(o.uDirty=!!y.move),o.redo.push(y),Ne(o),ge()}function ce(){if(!o?.redo.length)return;ze();let y=o.redo.pop();o.uDirty||(o.uDirty=!!y.move),o.strokes.push(y),Ne(o),ge()}let ee={poly:null,lasso:null,grab:null,float:null},fe=document.createElementNS(I0,"svg");fe.setAttribute("class","cv-sk-sel"),fe.innerHTML='<polygon class="hole"/><polygon class="ants"/><polyline class="lasso"/>';let Ke=y=>y?y.map(A=>A.join(",")).join(" "):"";function De(){let[y,A,V]=fe.children;A.setAttribute("points",Ke(ee.poly)),V.setAttribute("points",Ke(ee.lasso)),y.setAttribute("points",Ke(ee.grab?.poly)),Tn()}function ze(){ee.poly=ee.lasso=ee.grab=null,ee.float?.remove(),ee.float=null,De()}async function lt(y){return y.uc||(y.uc=wt("canvas",{class:"cv-sk-uc",width:r.width_px,height:r.height_px}),y.uBase||(y.uBase=T)),y.uc}async function Ee(y){let A=y.strokes.filter(Te=>Te.move);if(!A.length&&!y.uEdited){y.uc&&(y.uc.remove(),y.uc=null),y===o&&B();return}let V=await lt(y),he=V.getContext("2d");he.globalCompositeOperation="source-over",he.clearRect(0,0,V.width,V.height),he.drawImage(y.uBase,0,0),A.forEach(Te=>al(he,Te,!0)),y===o&&B()}function $e(y){let[A,V]=ut(y);if(ee.poly&&mf(ee.poly,A,V)){let he=Wh([o.uc||T,o.canvas],ee.poly,!0);ee.float=he.c,ee.float.className="cv-sk-float",Object.assign(ee.float.style,{left:he.bx+"px",top:he.by+"px"}),ee.grab={x:A,y:V,poly:ee.poly,bx:he.bx,by:he.by,dx:0,dy:0},B(),De();return}ee.poly=null,ee.lasso=[[Math.round(A),Math.round(V)]],De()}function le(y){let[A,V]=ut(y);if(ee.grab){let he=ee.grab;he.dx=Math.round(A-he.x),he.dy=Math.round(V-he.y),Object.assign(ee.float.style,{left:he.bx+he.dx+"px",top:he.by+he.dy+"px"})}else if(ee.lasso){let he=ee.lasso[ee.lasso.length-1];Math.hypot(A-he[0],V-he[1])>2/a.s&&ee.lasso.push([Math.round(A),Math.round(V)]),De()}}async function Se(){if(ee.grab){let y=ee.grab;if(ee.grab=null,ee.float?.remove(),ee.float=null,y.dx||y.dy){let A={move:!0,poly:y.poly,dx:y.dx,dy:y.dy};o.strokes.push(A),o.redo=[],o.uDirty=!0,al(o.ctx,A,!1),await Ee(o),ee.poly=y.poly.map(([V,he])=>[V+y.dx,he+y.dy]),ge()}De()}else if(ee.lasso){let y=ee.lasso;ee.lasso=null;let[,,A,V]=Gh(y);ee.poly=y.length>3&&A*a.s>8&&V*a.s>8?y:null,De()}}function ge(){o&&(o.dirty=!0,Ce("unsaved"),clearTimeout(o.timer),o.timer=setTimeout(()=>Ye(o),R0),rn())}async function Ye(y){if(clearTimeout(y.timer),!(!y.dirty||y.deleted)){y.dirty=!1,Ce("saving");try{y.uDirty&&y.uc&&await n.save(r,y.n,"under",await ll(y.uc)),y.uDirty=!1;let A=y.history.length+y.strokes.length>0||y.base?1:0;await n.save(r,y.n,"png",await ll(y.canvas),`?ink=${A}&edited=${y.uc?1:0}`),await n.save(r,y.n,"json",new Blob([JSON.stringify({strokes:y.history.concat(y.strokes),resumed_from_png:!!y.base})],{type:"application/json"})),r.sheets.includes(y.n)||r.sheets.push(y.n),e.onSaved?.({set:r.set,view:r.view,n:y.n}),Ce(y.dirty?"unsaved":n.kind==="browser"?"saved in this browser":"saved"),ve()}catch(A){y.dirty=!0,Ce("not saved, retrying: "+A.message,!0),clearTimeout(y.timer),y.timer=setTimeout(()=>Ye(y),4e3)}}}function Ce(y,A){R.textContent=y,R.classList.toggle("cv-sk-err",!!A)}async function at(y){let A=wt("canvas",{class:"cv-sk-ink-c",width:r.width_px,height:r.height_px}),V={n:y,canvas:A,ctx:A.getContext("2d"),strokes:[],redo:[],history:[],base:null,dirty:!1,T:null};if(r.sheets.includes(y)){try{V.base=await w(await n.file(r,y,"png"))}catch{}try{V.history=JSON.parse(await(await n.file(r,y,"json"))?.text()||"{}").strokes||[]}catch{}if(V.history.some(he=>he.move)){V.uEdited=!0;try{V.uBase=await w(await n.file(r,y,"under"))||void 0}catch{}}}return Ne(V),V}function B(){for(let y of[..._.children])y!==T&&y.remove();T.style.visibility=o.uc?"hidden":"visible",o.uc&&_.append(o.uc),fe.setAttribute("width",r.width_px),fe.setAttribute("height",r.height_px),fe.setAttribute("viewBox",`0 0 ${r.width_px} ${r.height_px}`),_.append(o.canvas,fe),ee.float&&_.append(ee.float)}function we(y){o=y,ze(),B(),y.T?(a={...y.T},Fe()):je(),ve(),rn()}let oe=()=>[...new Set([...r.sheets,o.n])].sort((y,A)=>y-A);function ve(){if(!o)return;let y=oe(),A=y.indexOf(o.n);S.which.textContent=`sheet ${A+1}/${y.length}`,S.prev.disabled=A<=0,S.next.disabled=A>=y.length-1}async function Ve(y){let A=oe(),V=A[A.indexOf(o.n)+y];if(V===void 0)return;await Ye(o);let he=o.T,Te=await at(V);Te.T=he,we(Te)}async function We(){o.dirty=!0,await Ye(o);let y=await at(Math.max(0,...r.sheets,o.n)+1);y.T=o.T,we(y),y.dirty=!0,await Ye(y)}async function gt(){let y=o;if(!confirm(`Delete sheet ${oe().indexOf(y.n)+1}?

It leaves the list but is kept in the deleted folder, so it can be brought back.`))return;clearTimeout(y.timer),y.dirty=!1,y.deleted=!0,ze();try{await n.del(r,y.n)}catch(he){Ce("not deleted: "+he.message,!0);return}r.sheets=r.sheets.filter(he=>he!==y.n);let A=r.sheets.filter(he=>he<y.n).pop()??r.sheets[0]??1,V=await at(A);V.T=y.T,we(V),Ce("deleted (kept in deleted/)")}async function Dt(y,A,V,he){o?.dirty&&await Ye(o),Ce("loading"),r=await n.sheet(y,A),T.src=l(V||await n.underlay(r)),await T.decode().catch(()=>{}),T.width=r.width_px,T.height=r.height_px,_.style.width=r.width_px+"px",_.style.height=r.height_px+"px",D.hidden=!(r.views?.length>1),D.textContent="";for(let Te of r.views||[])D.append(wt("option",{value:Te,text:Te,selected:Te===r.view}));M.textContent=[r.model||(/^(shots|browser)$/.test(r.set)?"":r.set),r.to_scale?`${+r.px_per_mm.toFixed(2)} px/mm`:"not to scale"].filter(Boolean).join(" \xB7 "),M.dataset.tip=`${r.set} \xB7 ${r.view}`+(r.to_scale?" \xB7 to scale: the ink is read back in mm":" \xB7 orientation only: the ink is read back in pixels")+` \xB7 kept in ${n.where}`,O.hidden=n.kind!=="browser",o=null,ke=!1,we(await at(he??Math.max(1,...r.sheets))),Ce(n.kind==="browser"?"ready (this browser)":"ready"),requestAnimationFrame(de)}let Ut=!1;async function St(y=Me.hidden){if(Me.hidden=!y,S.list.setAttribute("aria-expanded",String(y)),S.list.setAttribute("aria-pressed",String(y)),!!y){Me.textContent="Loading\u2026";try{let A=await n.gallery(),V=(e.model||"").toLowerCase(),he=et=>!V||[et.model,et.version_name].some(Pe=>Pe&&Pe.toLowerCase()===V),Te=Ut?A:A.filter(he);Me.textContent="";let Oe=wt("div",{class:"cv-seg"},...[["This model",!1],["All models",!0]].map(([et,Pe])=>Un(et,Pe?"Every model's sketches":`Sketches of ${e.model||"this model"}`,{"aria-pressed":String(Ut===Pe),onclick:()=>{Ut=Pe,St(!0)}})));Me.append(wt("div",{class:"cv-sk-lhead"},wt("b",{text:"Sketches"}),V?Oe:null,wt("span",{class:"cv-sk-lnote",text:`${Te.length} kept${n.kind==="browser"?" in this browser":""}`}),Un("\u2715","Close the list (Esc)",{class:"cv-x",onclick:()=>St(!1)}))),Te.length||Me.append(wt("p",{text:Ut||!V?"Nothing kept yet: a sheet is kept once you draw on it.":`No sketches of ${e.model} yet. "All models" shows the rest.`}));let rt=new Map;for(let et of Te){let Pe=(Ut?(et.model||et.set)+" \xB7 ":"")+(et.version?"v"+et.version+(et.version_name?" \xB7 "+et.version_name:""):et.version_name||"no version");rt.has(Pe)||rt.set(Pe,[]),rt.get(Pe).push(et)}for(let[et,Pe]of rt){let ht=wt("div",{class:"cv-sk-cards"});Me.append(wt("h4",{text:et}),ht);for(let mt of Pe.slice(0,60)){let Ht=wt("img",{alt:""}),Bt=new Date(mt.t*1e3);ht.append(wt("button",{type:"button",class:"cv-sk-card","data-tip":`${mt.view}, sheet ${mt.n} \xB7 ${Bt.toLocaleString()}${mt.local?" \xB7 in this browser only":""}`,"aria-selected":String(!!r&&mt.set===r.set&&mt.view===r.view&&mt.n===o?.n),onclick:async()=>{St(!1),await Dt(mt.set,mt.view,null,mt.n)}},Ht,wt("span",{text:Bt.toLocaleDateString(void 0,{month:"short",day:"numeric"})+" "+Bt.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"})+(mt.n>1?` \xB7 sheet ${mt.n}`:"")}))),mt.img().then(Rt=>{Ht.src=l(Rt)}).catch(()=>{})}}}catch(A){Me.textContent="Could not list the sketches: "+A.message}}}function dn(){let y=wt("canvas",{width:r.width_px,height:r.height_px}),A=y.getContext("2d");return A.drawImage(o.uc||T,0,0),A.drawImage(o.canvas,0,0),y}async function Gt(){try{await navigator.clipboard.write([new ClipboardItem({"image/png":ll(dn())})]),Ce("copied: paste it anywhere")}catch(y){Ce("not copied ("+y.message+"): use Download",!0)}}async function Qn(){let y=wt("a",{href:l(await ll(dn())),download:`${(r.model||r.set).replace(/[^\w.-]+/g,"_")}_${r.view}_${o.n}.png`});document.body.append(y),y.click(),y.remove()}async function di(){let y=await n.agents().catch(()=>[]);te.textContent="";for(let V of y)te.append(wt("option",{value:V.id,text:V.name}));let A=localStorage.getItem("cadview.agent");A&&y.some(V=>V.id===A)&&(te.value=A),ue.disabled=!y.length,y.length||(j.textContent=n.kind==="browser"?"Sending needs the sketches server on this computer (python -m cadview pad). The sketch is kept; it goes over next time.":"No agent takes sketches yet (agents.json).")}async function un(){let y=te.value;localStorage.setItem("cadview.agent",y),ue.disabled=!0,j.textContent="Saving the sheet\u2026";try{o.dirty=!0,await Ye(o),await new Promise(V=>setTimeout(V,1800));let A=await n.send({agent:y,set:r.set,view:r.view,n:o.n,note:Z.value});Z.value="",j.textContent=`Sent to ${A.to}.`,Ce(`sent to ${A.to}`),setTimeout(()=>Yt(J,S.send,!1),1500)}catch(A){j.textContent="Not sent: "+A.message}ue.disabled=!1}function Yt(y,A,V=y.hidden){for(let[he,Te]of[[J,S.send],[Re,S.help]])he.hidden=he!==y||!V,Te.setAttribute("aria-expanded",String(!he.hidden));V&&y===J&&(j.textContent="",di(),Z.focus())}function Tn(){let y=s.select?ee.grab?"lasso3":ee.lasso?"looping":ee.poly?"lasso2":"lasso1":"draw";W.textContent=P0[y],W.classList.toggle("cv-sk-hl",y!=="draw")}function rn(){v.forEach(y=>y.setAttribute("aria-pressed",String(!s.erase&&!s.select&&y.dataset.ink===s.ink))),p.forEach((y,A)=>y.setAttribute("aria-pressed",String(A===s.size))),S.erase.setAttribute("aria-pressed",String(s.erase&&!s.select)),S.lasso.setAttribute("aria-pressed",String(s.select)),G.classList.toggle("cv-sk-selecting",s.select),o&&(S.undo.disabled=!o.strokes.length,S.redo.disabled=!o.redo.length),Tn(),ei()}function ei(){if(!r)return;let y=Math.max(4,yf[s.size]*(r.px_per_mm||4)*(s.erase?_f:1)*a.s);F.style.width=F.style.height=y+"px",F.style.borderColor=s.erase?"rgba(0,0,0,.6)":cl[s.ink]}let ti=y=>{s.ink=y,s.erase=s.select=!1,ze(),rn()},Gn=y=>{s.select=y,y||ze(),rn()};G.addEventListener("pointerdown",y=>{if(!(!o||c||h)){y.preventDefault();try{G.setPointerCapture(y.pointerId)}catch{}if(d||y.button===1||y.button===2||y.pointerType==="touch"){let[A,V]=Ie(y);c={x:A,y:V,tx:a.x,ty:a.y,s:a.s,zoom:y.button===1&&!d,moved:0},G.classList.add(c.zoom?"cv-sk-zooming":"cv-sk-panning")}else s.select&&y.button===0?(u=!0,$e(y)):(y.button===0||y.button===5)&&(h={ink:s.ink,erase:s.erase||y.button===5||(y.buttons&32)!==0,pts:[],sm:null},I(y))}}),G.addEventListener("pointermove",y=>{let[A,V]=Ie(y);if(F.style.display="block",F.style.left=A+"px",F.style.top=V+"px",c){c.moved=Math.max(c.moved,Math.hypot(A-c.x,V-c.y)),c.zoom?(a={s:c.s,x:c.tx,y:c.ty},Qe(c.x,c.y,Math.exp((c.y-V)/150))):(ke=!0,a.x=c.tx+A-c.x,a.y=c.ty+V-c.y,Fe());return}if(u)return le(y);if(!h)return;let he=y.getCoalescedEvents?y.getCoalescedEvents():[];(he.length?he:[y]).forEach(I)});let An=()=>{c&&(c.zoom&&c.moved<4&&(je(),ke=!1),c=null,G.classList.remove("cv-sk-panning","cv-sk-zooming")),u&&(u=!1,Se()),b()};G.addEventListener("pointerup",An),G.addEventListener("pointercancel",An),G.addEventListener("pointerleave",()=>{h||(F.style.display="none")}),G.addEventListener("contextmenu",y=>y.preventDefault()),G.addEventListener("wheel",y=>{y.preventDefault();let[A,V]=Ie(y);Qe(A,V,Math.exp(-y.deltaY*(y.ctrlKey?.01:.0015)))},{passive:!1});let Ei=new ResizeObserver(()=>{nt.style.setProperty("--cv-sk-bar",U.offsetHeight+"px"),o&&!ke&&je()});Ei.observe(G),Ei.observe(U);let ui=y=>y.target.closest?.("input, textarea, select, [contenteditable]");function Yn(y){if(ui(y))return;y.stopPropagation();let A=y.metaKey||y.ctrlKey,V=y.key.toLowerCase();if(V===" "){d=!0,G.classList.add("cv-sk-pan"),y.preventDefault();return}if(A&&V==="z"){y.preventDefault(),y.shiftKey?ce():H();return}if(A&&V==="y"){y.preventDefault(),ce();return}if(A&&V==="s"){y.preventDefault(),o&&(o.dirty=!0,Ye(o));return}if(A)return;let he={r:()=>ti("red"),u:()=>ti("blue"),g:()=>ti("green"),k:()=>ti("black"),e:()=>S.erase.click(),b:()=>{s.erase=!1,Gn(!1)},l:()=>Gn(!s.select),1:()=>{s.size=0,rn()},2:()=>{s.size=1,rn()},3:()=>{s.size=2,rn()},0:je,"=":()=>ie(1.5),"+":()=>ie(1.5),"-":()=>ie(1/1.5),f:()=>S.fade.click(),"[":()=>Ve(-1),"]":()=>Ve(1),escape:()=>{Me.hidden?!J.hidden||!Re.hidden?Yt(J,S.send,!1):ee.poly||ee.lasso?ze():ni():St(!1)}};he[V]&&(y.preventDefault(),he[V]())}let fi=y=>{!ui(y)&&y.key===" "&&(d=!1,G.classList.remove("cv-sk-pan"))},fs=y=>{o?.dirty&&y.preventDefault()};window.addEventListener("keydown",Yn,!0),window.addEventListener("keyup",fi,!0),window.addEventListener("beforeunload",fs);async function ni(){if(!f){if(o?.dirty&&(Ce("saving"),await Ye(o),o.dirty)){Ce("not saved yet: the server did not answer. Done again closes anyway.",!0),o.dirty=!1;return}f=!0,Ei.disconnect(),window.removeEventListener("keydown",Yn,!0),window.removeEventListener("keyup",fi,!0),window.removeEventListener("beforeunload",fs),document.removeEventListener("fullscreenchange",st),nt.remove(),setTimeout(()=>m.forEach(y=>URL.revokeObjectURL(y)),1e3),e.onClose?.(r&&o?{set:r.set,view:r.view,n:o.n}:null)}}rn(),Ce("loading");async function E(){n=await xf(e.api||""),n.kind==="server"&&q(n);let y=e.set,A=e.view;e.shot&&({set:y,view:A}=await n.importShot(e.shot.req,e.shot.blob)),await Dt(y,A,e.shot?.blob)}async function q(y){try{let A=await Xh().syncTo(y);A&&t(`${A} sketch${A>1?"es":""} kept in this browser went to the sketches folder`)}catch(A){console.warn("cadview sketch: browser sketches not moved yet",A)}}let ae=E().catch(y=>{Ce("could not open the picture: "+y.message,!0),t?.("Sketch: "+y.message),console.error(y)});return{close:ni,ready:ae,checkOnTop:de,get state(){return{meta:r,n:o?.n,T:{...a},dirty:!!o?.dirty,strokes:o?.strokes.length??0,store:n?.kind}},toImg:(y,A)=>{let V=xe();return[(y-V.left-a.x)/a.s,(A-V.top-a.y)/a.s]},save:()=>o&&(o.dirty=!0,Ye(o))}}var k0=[["Front",[0,-1,0],[1,0,0],[0,0,1]],["Back",[0,1,0],[-1,0,0],[0,0,1]],["Right",[1,0,0],[0,1,0],[0,0,1]],["Left",[-1,0,0],[0,-1,0],[0,0,1]],["Top",[0,0,1],[1,0,0],[0,1,0]],["Bottom",[0,0,-1],[1,0,0],[0,-1,0]]],D0=64,U0=260;function Sf(i,e,{onHome:t}={}){let n=i.THREE,s=(M,O,D)=>{let N=document.createElement(M);return O&&(N.className=O),D&&(N.textContent=D),N},r=s("div","cv-cube"),o=s("div","cv-cube-stage"),a=[];r.setAttribute("role","group"),r.setAttribute("aria-label","View cube");for(let[M,O,D,N]of k0){let U=s("div","cv-cube-face");U.append(s("span","cv-cube-label",M));for(let T=0;T<3;T++)for(let _=0;_<3;_++){let F=[0,1,2].map(W=>O[W]+(_-1)*D[W]+(1-T)*N[W]),G=s("i","cv-cube-cell"+(_===1&&T===1?" mid":_!==1&&T!==1?" corner":" edge"));G.dataset.dir=F.join(","),G.dataset.tip=_===1&&T===1?`${M} view`:_!==1&&T!==1?"Look from this corner":"Look from between these two faces",U.append(G)}o.append(U),a.push({f:U,n:new n.Vector3(...O),u:new n.Vector3(...D),w:new n.Vector3(...N)})}let c=(M,O,D)=>{let N=s("button","cv-cube-btn "+M);return N.type="button",N.dataset.tip=O,N.setAttribute("aria-label",O.split(":")[0]),N.innerHTML=`<svg viewBox="0 0 16 16" aria-hidden="true">${D}</svg>`,N},h=c("home","Home: isometric, everything in view (Shift+7, F)",'<path d="M2.5 8 8 3l5.5 5M4.5 6.5V13h7V6.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>'),u=c("rl","Roll the view 90\xB0 to the left",'<path d="M12 5.5A5 5 0 1 0 13 10" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M12.6 2.2 12 5.6 8.7 5" fill="none" stroke="currentColor" stroke-width="1.5"/>'),d=c("rr","Roll the view 90\xB0 to the right",'<path d="M4 5.5A5 5 0 1 1 3 10" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M3.4 2.2 4 5.6 7.3 5" fill="none" stroke="currentColor" stroke-width="1.5"/>');r.append(o,h,u,d),e.append(r);let f=new n.Quaternion,m=new n.Vector3,l=M=>(m.copy(M).applyQuaternion(f),[m.x,-m.y,m.z]);function w(){f.copy(i.cam.q).invert();let M=D0/2;for(let{f:O,n:D,u:N,w:U}of a){let T=l(N),_=l(U).map(G=>-G),F=l(D);O.style.transform=`matrix3d(${T[0]},${T[1]},${T[2]},0,${_[0]},${_[1]},${_[2]},0,${F[0]},${F[1]},${F[2]},0,${F[0]*M},${F[1]*M},${F[2]*M},1)`,O.classList.toggle("back",F[2]<.02)}}let v=0;function p(M,O){let D=i.cam.q.clone(),N=i.cam.target.clone(),U=i.cam.dist;i.view(M);let T=i.cam.q.clone(),_=i.cam.target.clone(),F=i.cam.dist,G=performance.now(),W=++v;i.cam.q.copy(D),i.cam.target.copy(N),i.cam.dist=U,i.place(),function Z(te){if(W!==v)return;let j=Math.min(1,(te-G)/U0),ue=j<.5?2*j*j:1-(-2*j+2)**2/2;i.cam.q.slerpQuaternions(D,T,ue),i.cam.target.lerpVectors(N,_,ue),i.cam.dist=U+(F-U)*ue,i.place(),j<1?requestAnimationFrame(Z):O?.()}(G)}let S=null;r.addEventListener("pointerdown",M=>{M.target.closest(".cv-cube-btn")||(M.preventDefault(),M.stopPropagation(),r.setPointerCapture(M.pointerId),S={x:M.clientX,y:M.clientY,moved:0,cell:M.target.closest(".cv-cube-cell")})}),r.addEventListener("pointermove",M=>{if(!S)return;let O=M.clientX-S.x,D=M.clientY-S.y;S.x=M.clientX,S.y=M.clientY,S.moved+=Math.abs(O)+Math.abs(D),S.moved>3&&(v++,i.turn(-O*.012,-D*.012))});let R=()=>{S&&S.moved<=3&&S.cell&&p(S.cell.dataset.dir.split(",").map(Number)),S=null};return r.addEventListener("pointerup",R),r.addEventListener("pointercancel",()=>{S=null}),r.addEventListener("pointerover",M=>{let O=M.target.closest(".cv-cube-cell");if(r.querySelectorAll(".hot").forEach(D=>D.classList.remove("hot")),O)for(let D of r.querySelectorAll(`[data-dir="${O.dataset.dir}"]`))D.classList.add("hot")}),r.addEventListener("pointerleave",()=>r.querySelectorAll(".hot").forEach(M=>M.classList.remove("hot"))),h.onclick=()=>t?t():p([1,-1,1]),u.onclick=()=>{v++,i.roll(Math.PI/2)},d.onclick=()=>{v++,i.roll(-Math.PI/2)},i.on("frame",w),w(),{el:r,go:p,draw:w}}var to="cadview.views.",N0=/\b(cover|covers|shell|shells|skin|textile|fabric|sleeve|cloth|fairing|fairings)\b/i,Ef=i=>(i.p.g||"")+"/"+(i.label||i.p.n);function Tf(i){let e="",t=[],n=()=>{try{let u=JSON.parse(localStorage.getItem(to+e)||"[]");return Array.isArray(u)?u.filter(d=>d&&d.n&&d.s):[]}catch{return[]}},s=()=>{try{return localStorage.setItem(to+e,JSON.stringify(t)),!0}catch{return!1}};function r(){let u=i.getState(),d=w=>w.map(v=>Ef(i.items[v])),{hide:f,see:m,...l}=u;return{...l,hide:d(f),see:d(m)}}function o(u){let d=new Map(i.items.map(m=>[Ef(m),m.k])),f=m=>(m||[]).map(l=>d.get(l)).filter(l=>l!==void 0);i.setState({...u,x:u.x||0,s:u.s||null,hide:f(u.hide),see:f(u.see)})}function a(){let u=[],d=i.items.filter(l=>N0.test((l.p.g||"").replace(/[_/]/g," ")+" "+l.p.n.replace(/_/g," "))),f={x:0,s:null,see:[],hide:[],pose:i.getState().pose},m=(l,w)=>()=>{i.setState({...f,...l}),i.view("iso"),w?.()};return d.length&&d.length<i.items.length&&u.push({n:"Covers off",go:m({hide:d.map(l=>l.k)})}),u.push({n:"Cut in half",go:m({},()=>{i.section({axis:"y"}),i.view("iso")})}),i.items.length>1&&u.push({n:"Pulled apart",go:m({},()=>{i.setExplode(.6),i.fit()})}),u}function c(u,d=132,f=88){let m=i.getState();try{return u(),h(d,f,!0)}finally{i.setState(m),i.renderNow()}}function h(u=132,d=88,f=!1){i.renderNow();let m=i.canvas,l=document.createElement("canvas");l.width=u*2,l.height=d*2;let w=l.getContext("2d");w.fillStyle=getComputedStyle(i.host).backgroundColor,w.fillRect(0,0,l.width,l.height);let[v,p,S,R]=[0,0,m.width,m.height];if(f){let O=document.createElement("canvas"),D=O.width=160,N=O.height=Math.max(1,Math.round(160*m.height/m.width)),U=O.getContext("2d",{willReadFrequently:!0});U.drawImage(m,0,0,D,N);let T=U.getImageData(0,0,D,N).data,_=D,F=N,G=-1,W=-1;for(let Z=0;Z<N;Z++)for(let te=0;te<D;te++){let j=4*(Z*D+te);Math.abs(T[j]-T[0])+Math.abs(T[j+1]-T[1])+Math.abs(T[j+2]-T[2])+Math.abs(T[j+3]-T[3])>24&&(_=Math.min(_,te),G=Math.max(G,te),F=Math.min(F,Z),W=Math.max(W,Z))}if(G>=_){let Z=m.width/D;[v,p,S,R]=[(_-2)*Z,(F-2)*Z,(G-_+5)*Z,(W-F+5)*Z]}}let M=f?Math.min(l.width/S,l.height/R):Math.max(l.width/S,l.height/R);return w.imageSmoothingQuality="high",w.drawImage(m,v,p,S,R,(l.width-S*M)/2,(l.height-R*M)/2,S*M,R*M),l.toDataURL("image/jpeg",.8)}return{open(u,d){if(u!==e){try{let f=localStorage.getItem(to+d);f&&u!==d&&!localStorage.getItem(to+u)&&(localStorage.setItem(to+u,f),localStorage.removeItem(to+d))}catch{}e=u,t=n()}},get list(){return t},suggested:a,picture:c,apply:o,now:r,add(u){let d={n:u,s:r(),img:h(),at:Date.now()};return t.push(d),s()?d:(t.pop(),null)},nextName(){let u=t.length+1;for(;t.some(d=>d.n==="View "+u);)u++;return"View "+u},remove(u){let d=t.indexOf(u);return d<0?()=>{}:(t.splice(d,1),s(),()=>{t.splice(d,0,u),s()})}}}var Fs="cadview.notes.waiting",$h="cadview.notes.seen",F0="cadview.agent";var yr=(i,e)=>{try{return JSON.parse(localStorage.getItem(i))??e}catch{return e}},hl=(i,e)=>{try{return localStorage.setItem(i,JSON.stringify(e)),!0}catch{return!1}},Af=(i,...e)=>i.append(...e.filter(t=>t||t===0));function Cf({v:i,view:e,el:t,btn:n,api:s,say:r,model:o,what:a,now:c,apply:h,onChange:u}){let d=s.replace(/\/$/,""),f=i.THREE,m=t("div",{class:"cv-notes"}),l=t("div",{class:"cv-notecard",hidden:!0,role:"dialog","aria-label":"Note"});e.append(m,l);let w=[],v=[],p=!1,S=!1,R=null,M=null,O=!1,D=0,N=null,U=!1;async function T(X,ne){let ye=await fetch(d+X,{cache:"no-store",targetAddressSpace:"loopback",signal:AbortSignal.timeout(ne&&X.endsWith("/send")?4e4:6e3),...ne?{method:"POST",body:JSON.stringify(ne),headers:{"Content-Type":"application/json"}}:{}}),Ne=await ye.json().catch(()=>({}));if(!ye.ok||Ne.ok===!1)throw new Error(Ne.error||`the sketches server answered ${ye.status}`);return Ne}let _=()=>yr(Fs,[]).filter(X=>X.model===o().title),F=X=>(X.p.g||"")+"/"+(X.label||X.p.n),G=X=>i.items.find(ne=>F(ne)===(X.group||"")+"/"+X.part),W=X=>{let ne=G(X);return ne&&X.at?new f.Vector3(...X.at).applyMatrix4(ne.holder.matrix):null},Z=X=>yr($h,{})[X.id]||0,te=X=>(X.replies||[]).filter(ne=>ne.by!=="owner").length,j=X=>X.id&&te(X)>Z(X),ue=()=>w.filter(X=>O||X.status!=="done"||X===R);async function J(){let X=o().title,ne=++D;if(X)try{let ye=yr(Fs,[]);if(ye.length){await T("/api/notes?model="+encodeURIComponent(X));for(let I of ye)await T("/api/notes",I),hl(Fs,yr(Fs,[]).filter(b=>b.key!==I.key))}let Ne=await T("/api/notes?model="+encodeURIComponent(X));if(!Array.isArray(Ne))throw new Error("an older sketches server");if(v.length||(v=await T("/api/agents").catch(()=>[])),ne!==D)return;p=!0;let pe=JSON.stringify(w);w=Ne,R?.id&&(R=w.find(I=>I.id===R.id)||null),JSON.stringify(w)!==pe&&(Me(),R&&!l.contains(document.activeElement)?ie():!R&&!M&&(l.hidden=!0))}catch{if(ne!==D)return;p=!1,w=_(),Me()}}setInterval(()=>{!document.hidden&&!U&&i.model&&J()},15e3);let Re=0;function Me(){m.textContent="";for(let X of ue())X._pin=t("button",{type:"button",class:"cv-notepin"+(X.status==="done"?" done":"")+(j(X)?" fresh":"")+(X===R?" on":""),"aria-label":`Note ${X.k??""}: ${X.text.slice(0,60)}`,text:X.k??"\u2022",onclick:()=>Qe(X)}),m.append(X._pin);M&&(M._pin=t("i",{class:"cv-notepin on",text:"+"}),m.append(M._pin)),Ge(),N&&z(),u?.()}function Ge(){for(let X of[...ue(),...M?[M]:[]]){let ne=X._pin&&W(X);if(!X._pin||(X._pin.hidden=!ne||!i.shown(G(X)),X._pin.hidden))continue;let[ye,Ne]=i.toScreen(ne);X._pin.style.transform=`translate(${ye}px, ${Ne}px) translate(-50%, -50%)`}st(),clearTimeout(Re),Re=setTimeout(nt,180)}function nt(){let X=i.canvas.getBoundingClientRect(),ne=i.camera.position;for(let ye of ue()){let Ne=ye._pin&&!ye._pin.hidden&&W(ye);if(!Ne)continue;let[pe,I]=i.toScreen(Ne),b=i.hitAt(pe+X.left,I+X.top);ye._pin.classList.toggle("back",!!b&&b.h.point.distanceTo(ne)<Ne.distanceTo(ne)-.02*i.cam.R)}}function st(){let X=M||R;if(l.hidden||!X)return;let ne=e.clientWidth,ye=e.clientHeight,Ne=l.offsetWidth,pe=l.offsetHeight,I=W(X),[b,H]=I?i.toScreen(I):[ne-Ne-40,140],ce=b+22+Ne<ne-8?b+22:b-22-Ne;l.style.left=Math.max(8,Math.min(ne-Ne-8,ce))+"px",l.style.top=Math.max(8,Math.min(ye-pe-8,H-24))+"px"}function de(X=!0){S=X,e.classList.toggle("cv-noting",X),X&&r("Click the spot the note is about (Esc to stop)")}function xe(X,ne){let ye=i.pointAt(X,ne,!0),Ne=i.hitAt(X,ne);if(!ye||!Ne)return r("Click on a part: a note needs a spot (Esc to stop)");de(!1);let pe=Ne.it,I=pe.holder.matrix.clone().invert(),b=ye.onCut?null:Ne.h.face.normal.clone().transformDirection(pe.mesh.matrixWorld).transformDirection(I),H=o(),ce=ee=>ee.toArray().map(fe=>+fe.toFixed(4));R=null,M={part:pe.label||pe.p.n,group:pe.p.g||"",at:ce(ye.p.clone().applyMatrix4(I)),normal:b&&ce(b),face:ye.onCut?"on the cut face":a(X,ne),units:i.model.units,model:H.title,version:H.version,version_name:H.name,result:i.model.results?.[i.state.result]?.n,view:c()},Me(),ie(),l.querySelector("textarea").focus()}function ke(X){i.renderNow();let ne=i.canvas,ye=Math.min(1,1400/ne.width),Ne=document.createElement("canvas");Ne.width=ne.width*ye,Ne.height=ne.height*ye;let pe=Ne.getContext("2d");pe.fillStyle=getComputedStyle(e).backgroundColor,pe.fillRect(0,0,Ne.width,Ne.height),pe.drawImage(ne,0,0,Ne.width,Ne.height);let I=W(X),b=I&&i.toScreen(I),H=Ne.width/ne.clientWidth;if(b)for(let[ce,ee]of[["#ffffff",7],["#e5484d",3.5]])pe.strokeStyle=ce,pe.lineWidth=ee*H,pe.beginPath(),pe.arc(b[0]*H,b[1]*H,15*H,0,7),pe.stroke();return Ne.toDataURL("image/jpeg",.85).split(",")[1]}let Fe=()=>{let X=localStorage.getItem(F0);return v.find(ne=>ne.id===X)||v[0]};async function it(X,ne){let{_pin:ye,...Ne}=M,pe={...Ne,text:X,key:Date.now().toString(36)+Math.random().toString(36).slice(2,6),picture:ke(M)};try{if(!p)throw new Error("offline");let I=await T("/api/notes",pe);M=null,l.hidden=!0,await J(),ne?await je([I.id]):r(`Note ${I.k} kept. Send it from the Notes menu`)}catch(I){if(p&&I.message!=="offline"&&!/fetch|timed? ?out|abort/i.test(I.message))return r("Not kept: "+I.message);let b={...pe,time:new Date().toLocaleString()};if(!hl(Fs,[...yr(Fs,[]),b])&&(delete b.picture,!hl(Fs,[...yr(Fs,[]),b])))return r("Not kept: this browser has no room");M=null,l.hidden=!0,p=!1,w=_(),Me(),r("The sketches server on your Mac cannot be reached. The note waits in this browser; send it once the server is back")}}async function je(X){let ne=Fe();if(!ne)return r("Kept, not sent: no agent takes notes yet");U=!0,r(`Sending to ${ne.name}\u2026`);try{let ye=await T("/api/notes/send",{ids:X,agent:ne.id});r(ye.told===!1?`In ${ne.name}'s mailbox, but its chat could not be told: ${ye.why||"no reason given"}`:`Sent to ${ye.to}`)}catch(ye){r("Kept, not sent: "+ye.message)}U=!1,await J()}function Qe(X,ne){if(M=null,R===X&&!ne)return R=null,l.hidden=!0,Me();R=X,ne&&X.view&&h(X.view),X.id&&hl($h,{...yr($h,{}),[X.id]:te(X)}),Me(),ie()}function ie(){let X=M||R;if(l.hidden=!X,!X)return;l.textContent="";let ne=n("\u2715","Close",{label:"Close",class:"cv-x",onclick:ut}),ye=Fe(),Ne=`${X.part}${X.face?", "+X.face:""}`;if(M){let pe=t("textarea",{rows:"3","aria-label":"Note",placeholder:"What should change here?"}),I=b=>{let H=pe.value.trim();if(!H)return pe.focus();for(let ce of l.querySelectorAll("button"))ce.disabled=!0;it(H,b).finally(()=>{for(let ce of l.querySelectorAll("button"))ce.disabled=!1})};pe.onkeydown=b=>{b.stopPropagation(),b.key==="Escape"?ut():b.key==="Enter"&&(b.metaKey||b.ctrlKey)&&I(!0)},Af(l,t("div",{class:"cv-khead"},t("b",{text:"New note"}),ne),t("small",{text:Ne}),pe,t("div",{class:"cv-row"},n(p&&ye?`Send to ${ye.name}`:"Keep",p&&ye?"Keep it and send it now":"Keep it in this browser until the sketches server can be reached",{class:"cv-primary","data-key":"Ctrl+Enter",onclick:()=>I(!0)}),p&&ye&&n("Send later","Keep it; the Notes menu sends several together",{onclick:()=>I(!1)})))}else{let pe=(b,H)=>T("/api/notes/change",{id:X.id,do:b,text:H}).then(J).then(()=>{ie()}).catch(ce=>r("Not changed: "+ce.message)),I=t("input",{type:"text",class:"cv-find","aria-label":"Answer",placeholder:"Answer\u2026"});I.onkeydown=b=>{if(b.stopPropagation(),b.key==="Escape")ut();else if(b.key==="Enter"&&I.value.trim()){let H=I.value;I.value="",pe("reply",H).then(()=>je([X.id]))}},Af(l,t("div",{class:"cv-khead"},t("b",{text:X.k?`Note ${X.k}`:"Note, waiting in this browser"}),ne),t("small",{text:`${Ne} \xB7 ${X.version!=null?"v"+X.version+" \xB7 ":""}${X.time||""}`}),t("p",{text:X.text}),...(X.replies||[]).map(b=>t("div",{class:"cv-reply"+(b.by==="owner"?" mine":"")},t("small",{text:`${b.by==="owner"?"You":b.by} \xB7 ${b.time}`}),t("p",{text:b.text}))),!G(X)&&t("small",{text:"This version has no such part."}),X.id&&t("small",{class:"cv-sent",text:Ie(X)}),X.id&&X.sent&&X.status!=="done"&&I,X.id&&t("div",{class:"cv-row"},!X.sent&&ye&&n(`Send to ${ye.name}`,"Send it now",{class:"cv-primary",onclick:()=>je([X.id]).then(ie)}),X.view&&n("Go to view","The view it was written in",{onclick:()=>{h(X.view),ie()}}),n(X.status==="done"?"Reopen":"Done",X.status==="done"?"Open it again":"Dealt with: the pin goes away",{onclick:()=>pe(X.status==="done"?"reopen":"done").then(()=>{R?.status==="done"&&(R=null,l.hidden=!0,Me())})}),n("Delete","Take it off the model",{onclick:()=>{let b=X.id;R=null,l.hidden=!0,pe("delete").then(()=>r("Note deleted",["Undo",()=>T("/api/notes/change",{id:b,do:"restore"}).then(J)]))}})))}st()}let Ie=X=>X.status==="done"?"Done":X.id?te(X)?`${te(X)} answer${te(X)>1?"s":""}`:X.sent?X.sent.told===!1?`In ${X.sent.to}'s mailbox`:`Sent to ${X.sent.to}, ${X.sent.time.slice(5)}`:"Not sent":"Waits in this browser";function ut(){let X=S||M||R;return S&&de(!1),M=R=null,l.hidden=!0,Me(),!!X}function z(){N.textContent="";let X=w.filter(pe=>pe.status!=="done"),ne=O?w:X,ye=X.filter(pe=>pe.id&&!pe.sent),Ne=Fe();N.append(n("+ Write a note","Then click the spot it is about. Or right-click a part",{class:"cv-primary cv-noteadd",onclick:()=>{Mt?.(),de(!0)}})),ne.length||N.append(t("p",{class:"cv-none1",text:"No notes on this model yet. Click a spot, say what should change, and the agent gets it with a picture."})),N.append(t("div",{class:"cv-noterows"},...[...ne].reverse().map(pe=>t("button",{type:"button",class:"cv-noterow"+(j(pe)?" fresh":""),onclick:()=>{Mt?.(),Qe(pe,!0)}},t("i",{text:pe.k??"\u2022",class:pe.status==="done"?"done":""}),t("span",{},t("b",{text:pe.text}),t("small",{text:`${pe.part}${pe.version!=null?" \xB7 v"+pe.version:""} \xB7 ${Ie(pe)}${G(pe)?"":" \xB7 not in this version"}`})))))),ye.length&&Ne&&N.append(n(`Send ${ye.length} to ${Ne.name}`,"Every note not sent yet, together",{onclick:()=>je(ye.map(pe=>pe.id))})),w.some(pe=>pe.status==="done")&&N.append(t("label",{class:"cv-bend"},t("input",{type:"checkbox",checked:O,onchange:pe=>{O=pe.target.checked,Me()}}),"Show the ones that are done")),p||N.append(t("small",{class:"cv-off",text:"The sketches server on your Mac cannot be reached from here: new notes wait in this browser."}))}let Mt=null;return{arm:de,at:xe,load:J,cancel:ut,place:Ge,get arming(){return S},get busy(){return!!(M||R||S)},get list(){return w},get online(){return p},get count(){return w.filter(X=>X.status!=="done").length},get fresh(){return w.some(j)},menu(X,ne){N=X,Mt=ne,z()},forget(){D++,w=[],R=M=null,S=!1,l.hidden=!0,Me(),J()}}}var O0=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Q=(i,e={},...t)=>{let n=document.createElement(i);for(let[s,r]of Object.entries(e))r!=null&&r!==!1&&(s==="text"?n.textContent=r:s.startsWith("on")?n[s]=r:n.setAttribute(s,r===!0?"":r));return n.append(...t.filter(s=>s!=null&&s!==!1)),n},Ft=(i,e,t={})=>Q("button",{type:"button","data-tip":e||null,"aria-label":t.label||(i&&i.trim()?null:e?e.split(":")[0]:null),text:i,...t}),bn=(i,e)=>i&&i.setAttribute("aria-pressed",e?"true":"false"),Nn={eye:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 8s2.6-4.5 7-4.5S15 8 15 8s-2.6 4.5-7 4.5S1 8 1 8z" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="8" cy="8" r="2" fill="currentColor"/></svg>',shut:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 8s2.6-4.5 7-4.5S15 8 15 8s-2.6 4.5-7 4.5S1 8 1 8z" fill="none" stroke="currentColor" stroke-width="1.4" opacity=".45"/><path d="M2.5 13.5l11-11" stroke="currentColor" stroke-width="1.4"/></svg>',full:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M9.5 2H14v4.5M14 2L9.5 6.5M6.5 14H2V9.5M2 14l4.5-4.5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',fit:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',cut:'<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2.5" y="2.5" width="11" height="11" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M2.5 13.5L13.5 2.5V13.5Z" fill="currentColor" opacity=".55"/></svg>',shot:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 5h3l1.2-2h3.6L11 5h3v8H2z" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="8" cy="9" r="2.3" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',help:'<svg viewBox="0 0 16 16" aria-hidden="true"><text x="8" y="12.2" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor" font-family="system-ui">?</text></svg>',tip:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 3h12v7H7l-3 3v-3H2z" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>'};Nn.sun='<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="3" fill="currentColor"/><path d="M8 1v2M8 13v2M1 8h2M13 8h2M3 3l1.4 1.4M11.6 11.6L13 13M3 13l1.4-1.4M11.6 4.4L13 3" stroke="currentColor" stroke-width="1.4"/></svg>';Nn.flip='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2.5v11M5 5.5 8 2.5l3 3M5 10.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';Nn.undo='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 4 2.5 7.5 6 11M2.5 7.5h7a4 4 0 0 1 0 8H8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';Nn.redo='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 4l3.5 3.5L10 11M13.5 7.5h-7a4 4 0 0 0 0 8H8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';Nn.moon='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13.5 10.2A6 6 0 0 1 5.8 2.5a6 6 0 1 0 7.7 7.7z" fill="currentColor"/></svg>';Nn.cube='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.8 13.5 5v6L8 14.2 2.5 11V5zM2.5 5 8 8.1 13.5 5M8 8.1v6.1" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>';Nn.look='<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="5.6" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M8 2.4a5.6 5.6 0 0 1 0 11.2z" fill="currentColor" opacity=".55"/></svg>';Nn.joint='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12.5 7 6.2M8.8 5.6l4 3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="7.6" cy="4.4" r="1.9" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="13" cy="9.4" r="1.2" fill="currentColor"/><path d="M1.8 13.6h5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';Nn.rule='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1.8 11 11 1.8 14.2 5 5 14.2zM4.4 8.4l1.5 1.5M6.6 6.2l2 2M8.8 4l1.5 1.5" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>';Nn.pen='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 13.5l.8-3.2L11 2.6l2.4 2.4-7.7 7.7zM9.5 4.1l2.4 2.4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>';Nn.more='<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="3.2" cy="8" r="1.4" fill="currentColor"/><circle cx="8" cy="8" r="1.4" fill="currentColor"/><circle cx="12.8" cy="8" r="1.4" fill="currentColor"/></svg>';Nn.list='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 3.5h2M6 3.5h8M4 8h2M8 8h6M4 12.5h2M8 12.5h6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';Nn.note='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 14.4S3.2 9.9 3.2 6.3a4.8 4.8 0 0 1 9.6 0C12.8 9.9 8 14.4 8 14.4z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M6 5.3h4M6 7.4h2.6" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>';var $n=(i,e,t={})=>{let n=Ft("",e,{class:"cv-ib",...t});return n.innerHTML=Nn[i],n},B0=[["View",[["Shift+1 \u2026 6","front, back, left, right, top, bottom",1],["Shift+7","isometric",1],["F","zoom to fit",1],["N","normal to the selected face; again to look from the other side",1],["Shift+Z / Z","zoom in / out",1],["W","zoom to a box you drag",1],["\u2190 \u2192 \u2191 \u2193","turn 15\xB0",1],["Shift + arrows","turn 90\xB0",1],["Ctrl + arrows","turn 5\xB0",1],["Ctrl+Shift + arrows","pan",1],["Shift+V","views menu",1],["Shift+N","square up to the nearest straight-on view"],["O","parallel / perspective"],[", .","spin about the page axis"],["+ \u2212","zoom in / out"],["view cube","click a face, edge or corner to look from it; drag it to turn; the house goes home"],["double middle-click","zoom to fit"]]],["Select and measure",[["click","select a face, edge or corner; click again to take it out",1],["Space","deselect everything",1],["[","measure (point to point, snapped to corners and the section outline)",1],["S","the menu at the pointer (Onshape: shortcut toolbar)",1],["right-click","hide, isolate, section here, look at",1],["Esc","leave what you are doing",1]]],["Parts",[["Y","hide the selected parts; upside down, show them again",1],["\u21C5 (bottom right)","upside down: see the hidden parts instead"],["Alt + wheel up","ghost the part under the pointer, then the one behind it; wheel down brings them back; let go of Alt or point at empty space to end"],["Alt+G","one ghosting step"],["Shift+Y","show hidden parts",1],["Ctrl+Z / Ctrl+Y","undo / redo showing, hiding and see-through",1],["Shift+I","isolate: the rest goes see-through; again or Esc to leave",1],["Shift+T","see-through on / off for the selected parts",1]]],["Section",[["Shift+X","section menu",1],["Alt+X Y Z","section across X, Y or Z; again flips it"],["Alt+0","no section"],["1 \u2026 9","the file's section presets"]]],["Display",[["E","edges"],["G","photo rendering"],["C","colour what changed since the version before"],["PageUp / PageDown","older / newer version"]]],["Other",[["Shift+S","sketch over this view (the sketchpad, kept with the model)",1],["R","snapshot to download or copy"],["Enter","sketch on the snapshot (Onshape: commit)",1],["?","this list",1]]]],z0=[["right-drag","turn",1],["middle-drag","pan",1],["wheel","zoom",1],["Shift+1 \u2026 7","front \u2026 bottom, isometric",1],["F","zoom to fit (or double middle-click)",1],["Alt + wheel","ghost what is under the pointer"],["N","normal to the selected face",1],["click / Space","select / deselect",1],["[","measure",1],["Y / Shift+Y","hide / show hidden",1],["Ctrl+Z","bring back what you hid",1],["Shift+I","isolate",1],["Shift+X","section",1],["Shift+S","sketch over the view",1],["?","this list",1]],V0="As in Onshape: right-drag turns about the point under the pointer, middle-drag or Ctrl + right-drag pans, the wheel zooms toward the point under the pointer, and a double middle-click zooms to fit. Left-drag also turns (trackpads, touch) and Shift-drag pans. Drag in the band at the edge of the view, or Alt-drag, to spin about the page axis. Two fingers pinch, pan and twist. Drop a .cvz or .stl file on the view to open it.",H0=[["Isometric","iso","Shift+7"],["Front","front","Shift+1"],["Back","back","Shift+2"],["Left","left","Shift+3"],["Right","right","Shift+4"],["Top","top","Shift+5"],["Bottom","bottom","Shift+6"]],Rf={Digit1:"front",Digit2:"back",Digit3:"left",Digit4:"right",Digit5:"top",Digit6:"bottom",Digit7:"iso"},G0=15e5;function Yh(i,e={}){let t=e.ui||"full",n=t!=="none";i.classList.add("cv","cv-"+t,"cv-"+(e.mode==="internal"?"internal":"public"));let s=Q("div",{class:"cv-view"}),r=Q("div",{class:"cv-msg hb-loading",role:"status"},Q("span",{class:"cv-spin","aria-hidden":"true"}),Q("span",{text:"Loading\u2026"})),o=Q("div",{class:"cv-rimband","aria-hidden":"true"}),a=g=>{let C=document.createElementNS("http://www.w3.org/2000/svg","svg");return C.setAttribute("class",g),C.setAttribute("aria-hidden","true"),C},c=a("cv-triad");c.setAttribute("viewBox","-42 -42 84 84");let h=a("cv-mline"),u=Q("div",{class:"cv-mlabel",hidden:!0}),d=Q("div",{class:"cv-measure",hidden:!0,"aria-live":"polite"}),f=Q("pre",{class:"cv-err",hidden:!0,"data-tip":"Click to close",onclick:()=>{f.hidden=!0}}),m=Q("div",{class:"cv-banner",hidden:!0,role:"status"});s.append(r,o,c,h,u,d,m,f);let l=Vh(s,{wheel:e.wheel,edges:e.edges,tangent:e.tangent,rim:t==="full",hover:n&&e.hover!==!1}),w=null,v="",p=null,S=null,R=null,M=!1,O=!1,D=0,N=e.title||"",U=[],T=new Map,_={},F,G,W,Z,te,j,ue,J,Re,Me,Ge,nt,st=null,de=null,xe=Q("div",{class:"cv-tools",role:"toolbar","aria-label":"View tools"}),ke=Q("div",{class:"cv-corner"});if(t==="full"){F=Q("h1",{text:N||" "}),G=Q("div",{class:"cv-tabs",role:"group","aria-label":"Model",hidden:!0}),Z=Ft("v1 \u25BE","Versions: pick one to load it; the view, the section and the hidden parts stay",{class:"cv-verbtn","data-key":"PageUp / PageDown","aria-expanded":"false",onclick:()=>Kn()}),W=Q("div",{class:"cv-ver",role:"group","aria-label":"Versions",hidden:!0},Z),ue=Ft("Changes","Colour what changed since the version before: new or altered parts green, what they replaced red",{"data-key":"C","aria-pressed":"false",hidden:!0}),_.parts=$n("list","Parts: show, hide and find them",{class:"cv-ib cv-partsbtn",label:"Parts","aria-pressed":"false","aria-expanded":"false"}),_.parts.append(Q("span",{text:"Parts"})),J=Q("div",{class:"cv-stamp",role:"status",hidden:!0}),st=Q("div",{class:"cv-res",hidden:!0});let g=Q("div",{class:"cv-head",role:"banner"},Q("div",{class:"cv-chip"},_.parts,F,G,W,ue),J,st);s.append(g),de=g,Me=Q("div",{class:"cv-tree",role:"tree","aria-label":"Parts"}),Ge=Q("input",{type:"search",placeholder:"Find a part","aria-label":"Find a part",class:"cv-find",hidden:!0}),nt=Q("div",{class:"cv-nohit",hidden:!0,role:"status"}),_.showAll=Ft("Show all","Show every part",{"data-key":"Shift+Y"}),_.expand=Ft("Expand","Open every level of the tree (click again to close them)"),_.treeType=Ft("Type","Group the parts by type: actuators, tubes, structure, fasteners",{"aria-pressed":"true",onclick:()=>br("type")}),_.treeKin=Ft("Kinematics","Group the parts by the rigid body they move with: base, upper shoulder, lower shoulder\u2026, one group each",{"aria-pressed":"false",onclick:()=>br("kin")});let C=Q("div",{class:"cv-seg cv-treemode",role:"group","aria-label":"Group parts by",hidden:!0},_.treeType,_.treeKin);_.treeTitle=Q("b",{text:"Parts"}),_.undoVis=$n("undo","Undo the last show, hide or see-through",{"data-key":"Ctrl+Z",onclick:()=>gs(!1)}),_.redoVis=$n("redo","Redo it",{"data-key":"Ctrl+Y",onclick:()=>gs(!0)}),Re=Q("aside",{class:"cv-side","aria-label":"Parts"},Q("div",{class:"cv-sidehead"},_.treeTitle,C,_.undoVis,_.redoVis,_.expand,_.showAll),Ge,nt,Me),_.modeBox=C,i.append(Q("main",{class:"cv-main"},Re,s))}else i.append(s);if(n){s.append(xe,ke);let g=()=>{s.classList.toggle("cv-tight",s.clientWidth<860),s.style.setProperty("--cv-corner",ke.offsetWidth+"px"),t==="full"&&(s.classList.toggle("cv-stack",s.clientWidth<xe.offsetWidth+380),s.style.setProperty("--cv-strip",xe.offsetWidth+"px"),i.style.setProperty("--cv-top",xe.offsetTop+xe.offsetHeight+8+"px"),de&&i.style.setProperty("--cv-head",de.offsetTop+de.offsetHeight+8+"px")),I()},C=new ResizeObserver(g);C.observe(s),C.observe(ke),C.observe(xe),de&&C.observe(de)}let Fe=null;t==="full"&&(Fe=Sf(l,s),_.flip=$n("flip","Upside down: see the hidden parts instead. Select one and press Y to show it again.",{class:"cv-ib cv-flip","aria-pressed":"false",onclick:()=>jo()}),_.under=Q("div",{class:"cv-underbar",role:"status",hidden:!0}),s.append(_.flip,_.under));let it=(()=>{try{return localStorage.getItem("cadview.tips")!=="0"}catch{return!0}})(),je=0,Qe=null,ie=null;function Ie(g,C,P,$,se=i){if(!g)return;ie=se._tip,ie.textContent="",ie.append(Q("span",{text:g})),C&&ie.append(Q("kbd",{text:C})),ie.hidden=!1;let re=se.getBoundingClientRect(),Ae=ie.offsetWidth,be=ie.offsetHeight;ie.style.left=Math.max(4,Math.min(P-re.left+12,re.width-Ae-4))+"px",ie.style.top=($-re.top+20+be>re.height?$-re.top-be-10:$-re.top+20)+"px"}let ut=()=>{clearTimeout(je),ie&&(ie.hidden=!0),Qe=null};function z(g){g._tip=Q("div",{class:"cv-tip",role:"tooltip",hidden:!0}),g.append(g._tip),g.addEventListener("pointerover",C=>{let P=C.target.closest?.("[data-tip]");!P||P===Qe||!g.contains(P)||(ut(),it&&(Qe=P,je=setTimeout(()=>{Qe===P&&Ie(P.dataset.tip,P.dataset.key,C.clientX,C.clientY,g)},450)))}),g.addEventListener("pointerout",C=>{Qe&&!Qe.contains(C.relatedTarget)&&ut()}),g.addEventListener("pointerdown",ut,!0)}z(i),ie=i._tip;let Mt=null;l.canvas.addEventListener("pointermove",g=>{g.buttons||!it||!n||g.pointerType!=="mouse"||(Mt=[g.clientX,g.clientY],clearTimeout(je),Qe||(ie.hidden=!0),je=setTimeout(()=>{let C=l.pickAt(...Mt);C&&!Qe&&Ie(X(C),"",...Mt)},650))}),l.canvas.addEventListener("pointerleave",()=>{Qe||ut()});function X(g){let C=l.entity(g);if(!C)return"";let P=l.items[g.k],se=C.kind==="face"&&(C.type==="c"||C.type==="s")||C.kind==="edge"&&C.type==="c"?` \u2300${an(2*C.r)}`:C.kind==="edge"?` ${an(C.length)} ${Et()}`:"",re=l.selection.some(He=>He.k===g.k&&He.kind===g.kind&&He.i===g.i),Ae=Mt&&l.valueAt(...Mt),be=l.model.results?.[l.state.result];return Ae!=null&&be?`${Yt(Ae)} ${be.u} ${be.q}${be.limit!==void 0?`, ${Math.round(100*Ae/l.limitOf(P))} % of ${be.limits?"its limit":be.limitName||"the limit"}`:""} \xB7 ${P.label||P.p.n}`:`${P.label||P.p.n} \xB7 ${g.cut?"cut face":$o(C)}${se} \xB7 ${re?"click to deselect":"click to select"}`}let ne=null,ye=null,Ne=!1,pe=()=>{ne&&(ne.pop.hidden=!0,bn(ne.b,!1),ne=null,xe.classList.remove("cv-open")),Ne=!1};function I(){if(!ne)return;let{pop:g,b:C}=ne,P=g.style,$=8;xe.classList.add("cv-open"),P.left=P.top=P.maxHeight="",P.maxWidth=s.clientWidth-2*$+"px";let se=s.getBoundingClientRect(),re=g.parentNode.getBoundingClientRect(),Ae=g.offsetHeight,be=se.bottom-$-(C.getBoundingClientRect().bottom+5),He=Math.min(Ae,Math.max(be,Math.min(220,se.height-2*$)));P.maxHeight=He+"px",P.left=Math.max(se.left+$,Math.min(re.left,se.right-$-g.offsetWidth))-re.left+"px",P.top=Math.min(C.getBoundingClientRect().bottom+5,se.bottom-$-He)-re.top+"px"}let b=()=>{ye?.remove(),ye=null};function H(g,C,P,$,se="",re=null){let Ae=$n(C,null,{class:"cv-ib cv-mb",label:g,"aria-haspopup":"true","aria-pressed":"false"}),be=Q("div",{class:"cv-pop "+se,hidden:!0,role:se?"dialog":"menu","aria-label":g}),He=Q("div",{class:"cv-menu"},Ae,be),Vt=()=>Q("div",{class:"cv-poph"},Q("b",{text:g}),P?Q("kbd",{text:P}):null);be.append(Vt()),$(be,Vt);let Wt=0,vs=es=>{ne?.pop!==be&&(pe(),ut(),re?.(),be.hidden=!1,bn(Ae,!0),ne={pop:be,b:Ae},x(),I()),Ne=Ne||es};return Ae.onclick=()=>{clearTimeout(Wt),ne?.pop===be&&Ne?pe():vs(!0)},be.addEventListener("pointerdown",()=>{ne?.pop===be&&(Ne=!0)}),He.addEventListener("pointerenter",es=>{clearTimeout(Wt),es.pointerType==="mouse"&&!es.buttons&&!Ne&&(Wt=setTimeout(()=>{Ne||vs(!1)},ne?60:140))}),He.addEventListener("pointerleave",()=>{clearTimeout(Wt),Wt=setTimeout(()=>{ne?.pop===be&&!Ne&&pe()},280)}),He}let ce=(g,C,P,$={})=>Q("button",{type:"button",role:"menuitem",class:"cv-mi",onclick:P,...$},Q("span",{text:g}),C?Q("kbd",{text:C}):null),ee=(g,C,P)=>{let $=ce(g,C,P,{role:"menuitemcheckbox","aria-checked":"false"});return $.prepend(Q("i",{class:"ck","aria-hidden":"true"})),$},fe=null,Ke="type",De,ze,lt,Ee,$e,le,Se,ge,Ye,Ce,at,B,we,oe,ve,Ve,We,gt,Dt,Ut=Tf(l),St=null,dn=null,Gt=t==="full"&&e.sketchpad?Cf({v:l,view:s,el:Q,btn:Ft,api:e.sketchpad===!0?"":e.sketchpad,say:(...g)=>Qt(...g),now:()=>Ut.now(),apply:g=>{l.under&&l.setUnder(!1),Ut.apply(g),Zn(),rn()},model:()=>({title:N,version:S?.v??null,name:(p?.versions||[]).find(g=>g.v===S?.v)?.name||""}),what:(g,C)=>{let P=l.pickAt(g,C),$=P&&l.entity(P);return $?$o($).toLowerCase()+($.kind==="face"&&($.type==="c"||$.type==="s")||$.kind==="edge"&&$.type==="c"?` \u2300${an(2*$.r)}`:""):""},onChange:()=>{if(!St)return;let g=St.firstChild,C=g.querySelector("sup");C||g.append(C=Q("sup")),C.textContent=Gt.count||"",C.hidden=!Gt.count,C.classList.toggle("fresh",Gt.fresh)}}):null;t==="full"?(xe.append(ve=H("View","cube","Shift+V",g=>{Dt=Q("div",{class:"cv-saved"}),g.append(Dt,Q("i",{text:"Look from"}),Q("div",{class:"cv-from"},...H0.map(([C,P,$])=>Ft(C,null,{"data-tip":C+" view","data-key":$,onclick:()=>{pe(),l.section(null),l.view(P)}})))),g.append(Q("hr"),ce("Fit everything","F",()=>{pe(),l.fit()}),ce("Look at the selected face","N",()=>{pe(),_r()}),ce("Zoom to a box","W",()=>{pe(),l.zoomBox(!0)}),ce("Square up","Shift+N",()=>{pe(),l.snap()}),Q("hr"),Ce=ee("Parallel projection","O",()=>l.setOrtho(!l.state.ortho)))},"",()=>ni())),xe.append(we=H("Section","cut","Shift+X",g=>{De=Q("div",{class:"cv-seg",role:"group","aria-label":"Section plane"});for(let C of["off","x","y","z"])De.append(Ft(C==="off"?"Off":C.toUpperCase(),C==="off"?"No section":`Section across ${C.toUpperCase()}; press again to flip which side stays`,{"data-key":C==="off"?"Alt+0":"Alt+"+C.toUpperCase(),"data-ax":C,"aria-pressed":"false",onclick:()=>zi(C)}));ze=Q("input",{type:"range",min:0,max:1,step:.001,value:.5,"aria-label":"Section position","data-tip":"Move the plane. Double-click: back to 0",oninput:()=>{let[C,P]=l.cutRange;l.setCut(C+(P-C)*+ze.value)},ondblclick:()=>l.setCut(0)}),lt=Q("input",{type:"number",step:"any",class:"cv-num","aria-label":"Section position","data-tip":"Where the plane is along its normal, in the model's units",onchange:()=>l.setCut(+lt.value||0)}),B=ce("Through the selected face","",()=>{pe(),Ki()}),Ee=Q("div",{class:"cv-presets"}),g.append(De,Q("label",{class:"cv-sl"},ze,lt),Q("div",{class:"cv-row"},Ft("Flip","Keep the other side",{onclick:()=>{l.flipCut(),l.faceCut()}}),Ft("Look at the cut","Square on to the cut face, in parallel projection",{onclick:()=>l.faceCut()})),B,Ee)})),xe.append(oe=H("Display","look","",g=>{Se=ee("Edges","E",()=>l.setEdges(!l.state.edges)),ge=ee("Tangent edges","",()=>l.setTangent(!l.state.tangent)),ge.dataset.tip="Where faces meet smoothly, such as the ends of a fillet. Off by default, as in Onshape",Ye=ee("Photo rendering","G",()=>l.setPhoto(!l.state.photo)),$e=Q("input",{type:"range",min:0,max:1,step:.01,value:0,"aria-label":"Explode",oninput:()=>l.setExplode(+$e.value)}),le=Q("output",{text:"0%"}),at=ee("Show changes","C",()=>en()),at.hidden=!0,g.append(Se,ge,Ye,at,Q("label",{class:"cv-sl","data-tip":"Move the parts apart"},"Explode ",$e,le))})),_.measure=$n("rule","Measure between two points, snapped to corners and to the section outline. Selecting faces and edges measures them too.",{label:"Measure","data-key":"[","aria-pressed":"false",onclick:()=>Bs()}),_.shot=$n("shot","Snapshot: a picture of this view to download or copy, light shading, inked outlines, to scale in parallel views",{label:"Snapshot","data-key":"R","aria-pressed":"false",onclick:()=>nn()}),_.pose=H("Pose","joint","",g=>{fe=g},"cv-posepop",()=>Bn()),_.pose.hidden=!0,_.sketch=$n("pen","Sketch over this view with a pen: lasso, sheets, kept for good with this model and version",{label:"Sketch","data-key":"Shift+S",hidden:!e.sketchpad,onclick:()=>_t()}),xe.append(...[_.pose,Q("span",{class:"cv-sep"}),_.measure,_.sketch,Gt?St=H("Notes","note","",g=>{g.append(dn=Q("div",{class:"cv-notelist"}))},"cv-notespop",()=>{Gt.menu(dn,pe),Gt.load()}):null,_.shot].filter(Boolean))):t==="min"&&(_.fit=$n("fit","Back to the starting view",{onclick:()=>{l.section(null),vt(e.view||"iso")}}),_.sec=$n("cut","Section on / off",{"aria-pressed":"false",onclick:()=>l.state.axis==="off"?l.model?.views?.length?l.preset(0):l.section({axis:"x"}):(l.section(null),vt(e.view||"iso"))}),_.shot=$n("shot","Snapshot to download",{"aria-pressed":"false",onclick:()=>nn()}),xe.append(_.fit,_.sec,_.shot));let Qn=()=>getComputedStyle(i).colorScheme==="dark";if(n){let g=()=>{it=!it,bn(_.tips,it),x();try{localStorage.setItem("cadview.tips",it?"1":"0")}catch{}ut()},C=$=>{i.classList.toggle("cv-dark",$==="dark"),i.classList.toggle("cv-light",$==="light"),_.theme&&(_.theme.innerHTML=Nn[Qn()?"sun":"moon"]),l.theme(),x()},P=()=>{let $=Qn()?"light":"dark";try{localStorage.setItem("cadview.theme",$)}catch{}C($)};if(t==="full"?(Ve=H("More","more","",$=>{$.append(We=ee("Dark","",P),gt=ee("Hover tips","",g),Q("hr"),ce("Mouse and keyboard shortcuts","?",()=>{pe(),y()}))}),ke.append(Q("span",{class:"cv-sep"}),Ve)):(_.tips=$n("tip","Hover tips on / off",{"aria-pressed":String(it),onclick:g}),_.keys=$n("help","Mouse and keyboard shortcuts",{"data-key":"?","aria-pressed":"false",onclick:()=>y()}),_.theme=$n("moon","Light / dark",{onclick:P}),ke.append(_.theme,_.tips,_.keys)),t==="full"&&document.fullscreenEnabled){let $=()=>!!document.fullscreenElement?.contains(i);_.full=$n("full","Full screen (Esc to leave)",{class:"cv-ib cv-fullbtn","aria-pressed":"false",onclick:()=>($()?document.exitFullscreen():i.requestFullscreen()).catch(se=>Qt("Full screen was refused: "+se.message))}),document.addEventListener("fullscreenchange",()=>bn(_.full,$())),_.full.append(Q("span",{text:"Full screen"})),ke.append(_.full)}t==="full"&&xe.append(ke);try{let $=localStorage.getItem("cadview.theme");requestAnimationFrame(()=>C($||""))}catch{requestAnimationFrame(()=>C(""))}}document.addEventListener("pointerdown",g=>{ne&&!ne.pop.parentNode.contains(g.target)&&pe(),ye&&!ye.contains(g.target)&&b()},!0);let di=Q("div",{class:"cv-scale",hidden:!0}),un=Q("div",{class:"cv-pins",hidden:!0});t==="full"&&s.append(di,un);let Yt=g=>(Math.abs(g)>=100?Math.round(g):+g.toPrecision(3)).toString(),Tn={holds:"Holds",marginal:"Marginal",fails:"Fails","not judged":"Not judged"};function rn(){if(!st)return;let g=l.model?.results||[],C=l.state.result,P=g[C];if(st.hidden=!g.length,di.hidden=un.hidden=!P,i.classList.toggle("cv-hasres",!!P),!g.length||(st.textContent="",st.append(Q("div",{class:"cv-cases",role:"group","aria-label":"Load case"},...g.map((He,Vt)=>Ft(He.n,He.load||null,{"aria-pressed":String(Vt===C),"data-s":He.status,onclick:()=>ei(Vt)})),Ft("No colours","The parts in their own colours",{"aria-pressed":String(!P),onclick:()=>ei(-1)}))),un.textContent="",!P))return;let $=[P.tested?"Tested":"Simulated, not tested",P.shape,P.mesh,P.date].filter(Boolean).join(" \xB7 ");st.append(Q("div",{class:"cv-verdict",role:"status"},Q("b",{class:"cv-stat","data-s":P.status,text:Tn[P.status]||P.status}),Q("p",{text:P.verdict}),Q("small",{text:$}),P.bends&&Q("label",{class:"cv-bend"},Q("input",{type:"checkbox",checked:l.state.bend,onchange:He=>{l.setBend(He.target.checked),rn()}}),`Show the bending, ${Yt(P.amp||1)} times larger than it is`)));let se=P.limit!==void 0,re=He=>Math.max(0,Math.min(100,(He-P.lo)/(P.hi-P.lo)*100)),Ae=(P.hi-P.lo)/5,be=[...new Set(Object.values(P.limits||{}))].filter(He=>He!==P.limit);di.textContent="",di.append(...[Q("b",{text:`${P.q}, ${P.u}`}),Q("div",{class:"cv-ramp"},Q("i",{style:`background: linear-gradient(90deg, ${Zo.join(", ")})`}),se&&Q("i",{class:"over",style:`background: ${zh}`})),Q("div",{class:"cv-ticks"},...[0,1,2,3,4].map(He=>Q("span",{style:`left: ${re(P.lo+He*Ae)}%`,text:Yt(P.lo+He*Ae)})),Q("span",{style:"left: 100%",text:Yt(P.hi)})),se&&Q("small",{text:`Red: past ${Yt(P.limit)}${P.limitName?`, ${P.limitName}`:""}${be.length?` (other metals at their own: ${be.map(Yt).join(", ")})`:""}.${P.reads?" "+P.reads:""}`}),!se&&P.reads&&Q("small",{text:P.reads})].filter(Boolean));for(let He of P.pins||[])un.append(Q("div",{class:"cv-pin"},Q("i"),Q("span",{text:He.t})));Gn(),Ei()}let ei=g=>{l.setResult(g),rn()},ti=g=>{let C=l.items.find($=>l.resultOn($)),P=new l.THREE.Vector3(...g.at);return C?P.applyMatrix4(C.holder.matrix):P};function Gn(){let g=l.model?.results?.[l.state.result];if(!g||un.hidden)return;let C=s.clientWidth,P=s.clientHeight,$=[];(g.pins||[]).forEach((se,re)=>{let Ae=un.children[re],be=l.toScreen(ti(se));if(!Ae||!be)return;let[He,Vt]=be,Wt=He<0||Vt<0||He>C||Vt>P;if(Ae.hidden=Wt,Wt)return;let vs=Ae.lastChild,es=vs.offsetWidth,ro=vs.offsetHeight,oa=He>C/2?He+46+es<C-8:He-46-es<8,oo=Math.max(8,Math.min(P-ro-8,Vt-46-ro/2));for(;$.some(td=>td.right===oa&&Math.abs(td.y-oo)<ro+6);)oo+=ro+6;$.push({right:oa,y:oo});let ml=oa?He+46:He-46-es,Qh=oa?ml:ml+es,ed=oo+ro/2;Ae.firstChild.style.cssText=`left:${He}px;top:${Vt}px;width:${Math.hypot(Qh-He,ed-Vt)}px;transform:rotate(${Math.atan2(ed-Vt,Qh-He)}rad)`,vs.style.cssText=`left:${ml}px;top:${oo}px`})}let An=0;function Ei(){clearTimeout(An),An=setTimeout(()=>{let g=l.model?.results?.[l.state.result];if(!g||un.hidden)return;let C=l.canvas.getBoundingClientRect();(g.pins||[]).forEach((P,$)=>{let se=ti(P),re=l.toScreen(se),Ae=l.hitAt(re[0]+C.left,re[1]+C.top);un.children[$]?.classList.toggle("back",!!Ae&&Ae.h.point.distanceTo(l.camera.position)<se.distanceTo(l.camera.position)-.03*l.cam.R)})},180)}l.on("change",()=>{Gn(),Ei(),Gt?.place()});let ui=new Map,Yn=null,fi="",fs=()=>{let g=w&&p?w.base:v;return(g?new URL(g,location.href).pathname+"#":"")+(w&&p?p.id||p.title:N)};function ni(){if(!Dt||!l.model)return;Dt.textContent="",Ut.open(fs(),N);let g=getComputedStyle(s).backgroundColor;(Yn!==l.model||fi!==g)&&(Yn=l.model,fi=g,ui=new Map);let C=be=>()=>{pe(),l.under&&l.setUnder(!1),be(),Zn()},P=(be,He,Vt,Wt)=>Q("div",{class:"cv-sv"},Q("button",{type:"button",class:"cv-svb","aria-label":be,onclick:C(Vt)},He?Q("img",{src:He,alt:""}):Q("em",{text:"3-D"}),Q("span",{text:be})),Wt&&Ft("\u2715","Remove this view",{label:"Remove "+be,class:"cv-svx",onclick:Wt})),$=Q("div",{class:"cv-svgrid"});for(let be of Ut.suggested())!ui.has(be.n)&&!l.under&&E(()=>ui.set(be.n,Ut.picture(be.go))),$.append(P(be.n,ui.get(be.n),be.go));for(let be of Ut.list)$.append(P(be.n,be.img,()=>Ut.apply(be.s),()=>{let He=Ut.remove(be);ni(),I(),Qt(`Removed \u201C${be.n}\u201D`,["Undo",()=>{He(),ni(),I()}])}));let se=Q("input",{type:"text",class:"cv-find cv-svname","aria-label":"Name of the view",maxlength:40,hidden:!0,value:Ut.nextName()}),re=Ft("+ Save this view","Keep the camera, section, hidden parts, explode and pose under a name, in this browser",{class:"cv-svadd",onclick:()=>{se.hidden?(se.hidden=!1,re.textContent="Save",se.focus(),se.select(),I()):Ae()}}),Ae=()=>{let be=Ut.add(se.value.trim()||Ut.nextName());ni(),I(),Qt(be?`Saved \u201C${be.n}\u201D in this browser`:"This browser has no room or does not allow saving")};se.onkeydown=be=>{be.stopPropagation(),be.key==="Enter"?Ae():be.key==="Escape"&&(ni(),I())},Dt.append($,Q("div",{class:"cv-row cv-svrow"},se,re))}function E(g){let C=Ot.busy,P=k;Ot.busy=k=!0;try{g()}finally{Ot.busy=C,k=P}}let q=Q("div",{class:"cv-keys",hidden:!0,role:"dialog","aria-label":"Shortcuts"},Q("div",{class:"cv-khead"},Q("b",{text:"Mouse and keys"}),Ft("\u2715","Close",{label:"Close",class:"cv-x",onclick:()=>y(!1)})),Q("div",{class:"cv-common"},ae(z0)),Q("div",{class:"cv-allkeys"},Q("p",{text:V0}),...B0.map(([g,C])=>Q("section",{},Q("h3",{text:g}),ae(C)))),Q("p",{class:"cv-kfoot"},"Same as Onshape, except ",Q("i",{class:"cv-own",text:"*"})," (this viewer only). ",Q("button",{type:"button",class:"cv-link",onclick:g=>{let C=q.classList.toggle("cv-all");g.target.textContent=C?"Fewer keys":"All keys"}},"All keys")));function ae(g){return Q("div",{class:"cv-kgrid"},...g.filter(([C])=>e.sketchpad||!/^(Shift\+S|Enter)$/.test(C)).flatMap(([C,P,$])=>[Q("kbd",{text:C}),Q("span",{},P,$?null:Q("i",{class:"cv-own",text:"*","aria-label":"this viewer only"}))]))}s.append(q);function y(g=q.hidden){q.hidden=!g,bn(_.keys,g)}let A=Q("div",{class:"cv-shot",hidden:!0,role:"dialog","aria-label":"Snapshot"}),V=(g,C,P)=>Q("div",{class:"cv-seg",role:"radiogroup","aria-label":g},...C.map(([$,se])=>Ft(se,`${g}: ${se}`,{"data-v":$,"aria-pressed":$===P?"true":"false",onclick:re=>{for(let Ae of re.target.parentNode.children)bn(Ae,Ae===re.target)}}))),he=V("Style",[["light","Light"],["lines","Lines"],["shaded","Shaded"]],"light"),Te=V("Size",[["1","1\xD7"],["2","2\xD7"],["3","3\xD7"],["4","4\xD7"]],"3"),Oe=V("Background",[["#ffffff","White"],["transparent","None"]],"#ffffff"),rt=Q("input",{type:"checkbox",checked:!0}),et=Ft("Download PNG","Save the picture"),Pe=Ft("Copy","Copy the picture to the clipboard"),ht=Q("div",{class:"cv-note"}),mt=Ft("Sketch on it","Draw on this picture (sketch mode); it is kept with this model and version, and a parallel view keeps its scale so the ink reads back in mm",{"data-key":"Enter",class:"cv-primary",hidden:!e.sketchpad,onclick:()=>_t()});A.append(Q("div",{class:"cv-khead"},Q("b",{text:"Snapshot"}),Ft("\u2715","Close",{label:"Close",class:"cv-x",onclick:()=>nn(!1)})),Q("div",{class:"cv-row"},Q("span",{text:"Style"}),he),Q("div",{class:"cv-row"},Q("span",{text:"Size"}),Te),Q("div",{class:"cv-row"},Q("span",{text:"Background"}),Oe),Q("label",{class:"cv-row","data-tip":"To scale: the panel says how many pixels make a millimetre"},rt,Q("span",{text:"Parallel projection, with a scale bar"})),Q("div",{class:"cv-row"},et,Pe,mt),ht),s.append(A);let Ht=g=>[...g.children].find(C=>C.getAttribute("aria-pressed")==="true")?.dataset.v;async function Bt(){let g=l.state.ortho;rt.checked&&!g&&l.setOrtho(!0),ht.textContent="Rendering\u2026";try{let C=await Jo(l,{style:Ht(he),scale:+Ht(Te),background:Ht(Oe)});return ht.textContent=`${C.width} \xD7 ${C.height} px`+(C.pxPerUnit?` \xB7 ${C.pxPerUnit.toFixed(2)} px per ${Et()}`:""),C}finally{!g&&rt.checked&&l.setOrtho(!1)}}let Rt=()=>`${(N||"model").replace(/[^\w.-]+/g,"_")}_${new Date().toISOString().slice(0,16).replace(/[-:T]/g,"")}.png`;et.onclick=async()=>{let g=await Bt(),C=Q("a",{href:URL.createObjectURL(g.blob),download:Rt()});document.body.append(C),C.click(),C.remove(),setTimeout(()=>URL.revokeObjectURL(C.href),5e3)},Pe.onclick=async()=>{try{let g=await Bt();await navigator.clipboard.write([new ClipboardItem({"image/png":g.blob})]),ht.textContent+=" \xB7 copied"}catch(g){ht.textContent="Copy is not allowed here: use Download. ("+g.message+")"}};async function ft(){let g=await Bt(),C=g.frame,P=(re,Ae)=>re[0]*Ae[0]+re[1]*Ae[1]+re[2]*Ae[2],$=(p?.versions||[]).find(re=>re.v===S?.v)?.name||"";return{req:{source:"cadview",name:[N||"model",S?.v?"v"+S.v:""].filter(Boolean).join(" "),view:"cadview",width_px:g.width,height_px:g.height,to_scale:!!g.pxPerUnit,px_per_mm:g.pxPerUnit||null,right:C.right,up:C.up,look:C.look,center_uv_mm:[P(C.centre,C.right),P(C.centre,C.up)],plane_point_mm:C.centre,units:Et(),model:N||"",version:S?.v??null,version_name:$,hidden:l.items.filter(re=>!l.shown(re)).map(re=>re.p.n),section:l.state.axis&&l.state.axis!=="off"?l.state.axis:null},blob:g.blob}}let Nt=null;async function _t(g,C){if(Nt||!e.sketchpad)return;let P=null;if(!g){if(!l.model)return;Qt("Taking the picture for the sketch\u2026");try{P=await ft()}catch($){Qt("Could not take the picture: "+$.message);return}nn(!1)}i.classList.add("cv-sketching"),pe?.(),ut(),Nt=Mf(i,{api:e.sketchpad===!0?"":e.sketchpad,shot:P,set:g,view:C,model:N,say:Qt,tips:z,onClose:()=>{Nt=null,pl.sketch=null,i.classList.remove("cv-sketching")}}),pl.sketch=Nt}function nn(g=A.hidden){A.hidden=!g,bn(_.shot,g),ht.textContent=""}let pi=[["X","#e5484d"],["Y","#30a46c"],["Z","#3e63dd"]];function Cn(){let g=l.cam.q.clone().invert(),C=[[1,0,0],[0,1,0],[0,0,1]].map((P,$)=>({v:new l.THREE.Vector3(...P).applyQuaternion(g),k:$})).sort((P,$)=>P.v.z-$.v.z);c.innerHTML=C.map(({v:P,k:$})=>`<line x1="0" y1="0" x2="${(26*P.x).toFixed(1)}" y2="${(-26*P.y).toFixed(1)}" stroke="${pi[$][1]}" stroke-width="2.4" stroke-linecap="round"/><text x="${(34*P.x).toFixed(1)}" y="${(-34*P.y+3.5).toFixed(1)}" fill="${pi[$][1]}">${pi[$][0]}</text>`).join("")}let an=g=>(Math.abs(g)<5e-7?0:g).toFixed(Math.abs(g)>=1e3?1:2),Et=()=>l.model?.units||"mm",Fn=(g,C)=>C==="\xB0"?"\xB0":C==="\xB2"?" "+Et()+"\xB2":C==="\xB3"?" "+Et()+"\xB3":C===""?/^(x|y|z|Δ)/.test(g)?" "+Et():"":" "+Et(),Zt=null,cn=([g,C,P])=>Q("div",{class:"cv-mr"+(/^(Distance|Minimum|Diameter|Area|Angle|Length|Volume|Total|Centre)/.test(g)?" key":"")},Q("span",{text:g}),Q("b",{text:typeof C=="number"?an(C)+Fn(g,P):C+(P===""?" "+Et():"")}));function sn(){let g=[],C=l.selection;if(Zt=null,O){if(g.push(Q("div",{class:"cv-mh"},Q("b",{text:"Point to point"}),Ft("\u2715","Leave point-to-point measuring",{label:"Leave point-to-point measuring",class:"cv-x","data-key":"[",onclick:()=>Bs(!1)}))),U.length||g.push(Q("p",{class:"cv-hint",text:"Click a point: it snaps to the nearest corner or section-outline point within 10 px; Shift-click places it freely."})),U.forEach((P,$)=>g.push(Q("p",{class:"cv-ent"},Q("b",{text:`P${$+1} `}),`${an(P.p.x)}, ${an(P.p.y)}, ${an(P.p.z)}`,Q("span",{text:(P.onCut?" \xB7 on the cut":"")+(P.part?" \xB7 "+P.part:"")})))),U.length===2){let[P,$]=U.map(re=>re.p),se=$.clone().sub(P);Zt=[P,$];for(let re of[["Distance",se.length()],["\u0394x",se.x,""],["\u0394y",se.y,""],["\u0394z",se.z,""]])g.push(cn(re))}}else if(C.length){let P=C.map(se=>l.entity(se)),$=Bh(P.filter(Boolean));if(Zt=$.line||null,g.push(Q("div",{class:"cv-mh"},Q("b",{text:C.length===1&&P[0]?$o(P[0])+(C[0].kind==="part"?": "+(l.items[C[0].k].label||""):""):`${C.length} selected`}),Ft("Copy","Copy these values",{class:"cv-copy",onclick:Os}),Ft("\u2715","Clear the selection",{label:"Clear the selection",class:"cv-x","data-key":"Space",onclick:()=>l.clearSelection()}))),!(C.length===1&&C[0].kind==="part")){let se=Q("ul",{class:"cv-sel"});C.forEach((re,Ae)=>{let be=l.items[re.k],He=P[Ae];!He||!be||se.append(Q("li",{onpointerenter:()=>l.hover(re),onpointerleave:()=>l.hover(null)},Q("span",{text:$o(He)}),Q("span",{class:"pn",text:be.label||be.p.n}),Ft("\xD7","Take it out of the selection",{label:"Take it out of the selection",class:"cv-x",onclick:()=>l.toggle(re)})))}),g.push(se)}for(let se of $.rows)g.push(cn(se));$.rows.length||g.push(Q("p",{class:"cv-hint",text:"Nothing to measure between these."})),C.length===1&&C[0].kind!=="part"&&g.push(Q("p",{class:"cv-hint",text:"Click another face, edge or corner to measure between them."}))}d.textContent="",d.append(...g),d.hidden=!g.length||t==="none",ii()}function Os(){let g=[...d.querySelectorAll(".cv-mr")].map(C=>C.children[0].textContent+"	"+C.children[1].textContent).join(`
`);navigator.clipboard?.writeText(g).catch(()=>{})}function ii(){let g=s.clientWidth,C=s.clientHeight,P="",$=O?U.map(se=>se.p):l.selection.filter(se=>se.kind==="point").map(se=>new l.THREE.Vector3(...se.p));if(Zt){let[se,re]=Zt.map(Ae=>l.toScreen(Ae));P+=`<line x1="${se[0]}" y1="${se[1]}" x2="${re[0]}" y2="${re[1]}"/>`,u.textContent=an(Zt[0].distanceTo(Zt[1]))+" "+Et(),u.style.left=(se[0]+re[0])/2+"px",u.style.top=(se[1]+re[1])/2+"px"}u.hidden=!Zt;for(let se of $){let[re,Ae]=l.toScreen(se);P+=`<circle cx="${re}" cy="${Ae}" r="4.5"/>`}h.setAttribute("viewBox",`0 0 ${g||1} ${C||1}`),h.innerHTML=P}function Bs(g=!O){O=g,bn(_.measure,O),s.classList.toggle("cv-measuring",O),U.length=0,O&&l.clearSelection(),sn()}l.on("frame",()=>{Cn(),(Zt||U.length||l.selection.some(g=>g.kind==="point"))&&ii()}),l.on("selection",()=>{sn(),io(),x(),fl({event:"selection",selection:l.selection})}),l.on("tap",g=>{if(b(),Gt?.arming)return Gt.at(g.x,g.y);if(O){let P=l.pointAt(g.x,g.y,g.shift);if(!P)return;U.length>=2&&(U.length=0),U.push(P),sn();return}if(t==="none")return;let C=l.pickAt(g.x,g.y);if(!C){l.clearSelection();return}l.toggle(C),na(l.items[C.k])}),l.on("select",g=>{g&&(e.onSelect?.(g),fl({event:"select",part:g}))}),l.on("menu",g=>{if(b(),t==="none")return;let C=l.pickAt(g.x,g.y),P=C&&l.items[C.k],$=C&&l.entity(C),se=s.getBoundingClientRect(),re=l.selection,Ae=new Set(re.map(He=>He.k));P&&Ae.add(P.k);let be=[];if(P){let He=Ae.size>1?`${Ae.size} parts`:P.label||P.p.n;be.push(ce(`${l.under?"Show":"Hide"} ${He}${l.under?" again":""}`,"Y",()=>{for(let Vt of Ae)l.items[Vt].on=l.under;Zn(),b()})),be.push(ce(`Isolate ${He}`,"Shift+I",()=>{b(),l.setSeeThrough(l.items.filter(Vt=>l.shown(Vt)&&!Ae.has(Vt.k)).map(Vt=>Vt.k),!0)})),be.push(ce(`Make ${He} see-through`,"Shift+T",()=>{b(),l.setSeeThrough([...Ae],!0)})),l.under||be.push(ce(`Show only ${He}`,"",()=>{for(let Vt of l.items)Vt.on=Ae.has(Vt.k);Zn(),b(),l.fit()})),Gt&&be.push(ce("Write a note here","",()=>{b(),Gt.at(g.x,g.y)})),be.push(ce("Select the whole part","",()=>{l.setSelection([{k:P.k,kind:"part"}]),b()})),$&&$.kind==="face"&&$.type==="p"&&be.push(ce("Section through this face","",()=>{b(),zs($)})),$&&($.n||$.d)&&be.push(ce("Look at this face","N",()=>{b(),no($)}))}l.items.some(He=>He.see)&&be.push(ce("Leave isolate / see-through","Esc",()=>{l.clearSeeThrough(),b()})),be.push(ce("Show all parts","Shift+Y",()=>{Gs(),b()})),re.length&&be.push(ce("Clear the selection","Space",()=>{l.clearSelection(),b()})),l.state.axis!=="off"&&be.push(ce("No section","Alt+0",()=>{zi("off"),b()})),ye=Q("div",{class:"cv-pop cv-ctx",role:"menu"},...be),ye.style.maxHeight=se.height-10+"px",s.append(ye),ye.style.left=Math.max(4,Math.min(g.x-se.left,se.width-ye.offsetWidth-6))+"px",ye.style.top=Math.max(4,Math.min(g.y-se.top,se.height-ye.offsetHeight-6))+"px"});function no(g,C=!1){let P=g.n||g.d||g.a&&g.b&&g.b.clone().sub(g.a).normalize();if(!P)return!1;let $=C?-1:1;return l.view([$*P.x,$*P.y,$*P.z],!0),!0}function _r(){let g=l.selection[l.selection.length-1]||l.hovered,C=g&&l.entity(g),P=g&&JSON.stringify(g),$=JSON.stringify(l.getState().q),se=!!Vi&&Vi.key===P&&Vi.q===$&&!Vi.flip;if(!C||!no(C,se))return Vi=null,Qt("Select or point at a flat face, a cylinder or a straight edge, then press N");Vi={key:P,q:JSON.stringify(l.getState().q),flip:se}}function zs(g){l.section({normal:g.n.toArray(),at:g.n.dot(g.o),flip:!0})}function Ki(){let g=l.selection.map(C=>l.entity(C)).find(C=>C&&C.kind==="face"&&C.type==="p");g?zs(g):Qt("Select a flat face first")}let ji=0;function Qt(g,C){m.textContent=g,C&&m.append(Ft(C[0],null,{onclick:()=>{m.hidden=!0,C[1]()}})),m.hidden=!1,m.classList.add("brief"),clearTimeout(ji),ji=setTimeout(()=>{m.hidden=!0,m.classList.remove("brief")},C?6e3:2600)}let On=[],Fi=null;function ln(g){return Ke!=="kin"||!l.bodies.length?(g.p.g||"").split("/").filter(Boolean):[(l.items[g.k].listedWith||l.bodies[0]).n]}function Bn(){if(!fe)return;fe.textContent="";let g=Q("div",{class:"cv-mh"},Q("b",{text:"Pose"}),Ft("Home","Every joint back to the pose in the file",{onclick:()=>{l.resetPose(),Bn()}}));fe.append(g);for(let C of l.joints){let P=C.type==="slide"?Et():"\xB0",$=C.type==="slide"?.5:1,se=Q("input",{type:"number",step:$,value:+C.q.toFixed(1),"aria-label":C.n+" "+P,class:"cv-num"}),re=Q("input",{type:"range",min:C.lo,max:C.hi,step:$,value:C.q,"aria-label":C.n});re.oninput=()=>{l.setJoint(C.body,+re.value),se.value=+(+re.value).toFixed(1)},se.onchange=()=>{l.setJoint(C.body,+se.value),re.value=se.value},fe.append(Q("label",{class:"cv-sl cv-joint","data-tip":`${C.body}: ${C.lo} to ${C.hi}${P}`},Q("span",{text:C.n}),re,se,Q("span",{class:"cv-u",text:P})))}}function br(g){Ke=g,bn(_.treeType,g==="type"),bn(_.treeKin,g==="kin"),l.model&&Vs(l.model)}function Vs(g){if(_.modeBox){let re=!!l.bodies.length;_.modeBox.hidden=!re,_.treeTitle.hidden=re,!re&&Ke==="kin"&&(Ke="type",bn(_.treeType,!0),bn(_.treeKin,!1))}_.pose&&(_.pose.hidden=!l.joints.length);for(let re of l.items)re.row=null,re.visBtn=null;let C={},P={};for(let re of l.items)C[re.p.g+"/"+re.p.n]=(C[re.p.g+"/"+re.p.n]||0)+1;for(let re of l.items){let Ae=re.p.g+"/"+re.p.n;P[Ae]=(P[Ae]||0)+1,re.label=C[Ae]>1?`${re.p.n} <${P[Ae]}>`:re.p.n}if(!Me)return;if(Fi={name:g.title||"Model",kids:new Map,leaves:[],open:!0,depth:0},On=[Fi],Ke==="kin")for(let re of l.bodies){if(!l.items.some(be=>(be.listedWith||l.bodies[0])===re))continue;let Ae={name:re.n,kids:new Map,leaves:[],open:!1,up:Fi,depth:1};Fi.kids.set(re.n,Ae),On.push(Ae)}for(let re of l.items){let Ae=Fi;for(let be of ln(re)){if(!Ae.kids.has(be)){let He={name:be,kids:new Map,leaves:[],open:!1,up:Ae,depth:Ae.depth+1};Ae.kids.set(be,He),On.push(He)}Ae=Ae.kids.get(be)}Ae.leaves.push(re),re.node=Ae}let $=re=>re.all=re.leaves.concat(...[...re.kids.values()].map($));if($(Fi),l.items.length<=60)for(let re of On)re.open=!0;Me.textContent="";let se=Q("ul",{role:"group"});Me.append(se),wr(Fi,se),Ge.hidden=l.items.length<15,Ge.value="",nt&&(nt.hidden=!0),Me.hidden=!1,_.expand.hidden=On.length<2,_.expand.textContent=On.slice(1).every(re=>re.open)?"Collapse":"Expand",io()}function wr(g,C){let P=Ft(g.open?"\u25BE":"\u25B8","",{class:"tw",label:"Open or close "+g.name,"aria-expanded":String(g.open)}),$=Ft("","Show or hide "+g.name,{class:"vis"}),se=Q("span",{class:"nm grp",text:g.name,"data-tip":"Click: select all of it. Double-click: open or close"}),re=Ft("only","Show only "+g.name,{class:"only"}),Ae=Q("div",{class:"row",role:"treeitem"},P,$,se,Q("span",{class:"ct",text:g.all.length}),re),be=Q("ul",{role:"group",hidden:!g.open});C.append(Q("li",{},Ae,be)),Object.assign(g,{row:Ae,vis:$,tw:P,ul:be,drawn:!1}),g.fill=()=>{if(!g.drawn){g.drawn=!0;for(let He of g.kids.values())wr(He,be);for(let He of g.leaves)Mr(He,be);Hs(),io()}},g.open&&g.fill(),P.onclick=()=>Qi(g,!g.open),$.onclick=()=>{let He=!g.all.every(l.shown);for(let Vt of g.all)Vt.on=He!==l.under;Zn()},se.onclick=()=>l.setSelection(g.all.filter(l.shown).map(He=>({k:He.k,kind:"part"}))),se.ondblclick=()=>Qi(g,!g.open),re.onclick=()=>{for(let He of l.items)He.on=!1;for(let He of g.all)He.on=!0;Zn(),l.fit()}}function Mr(g,C){let P=Ft("","Show or hide this part",{class:"vis"}),$=Q("span",{class:"sw"});$.style.background=g.p.c;let se=Q("span",{class:"nm",text:g.label}),re=Ft("only","Show only this part",{class:"only"}),Ae=Q("div",{class:"row",role:"treeitem"},Q("span",{class:"tw leaf","aria-hidden":"true"}),P,$,se,re);C.append(Q("li",{},Ae)),g.row=Ae,g.visBtn=P,P.onclick=()=>{g.on=!g.on,Zn()},se.onclick=be=>{let He={k:g.k,kind:"part"};be.shiftKey||be.metaKey||be.ctrlKey?l.toggle(He):l.setSelection([He])},re.onclick=()=>{for(let be of l.items)be.on=!1;g.on=!0,Zn(),l.fit()},Ae.onpointerenter=()=>{l.shown(g)&&l.hover({k:g.k,kind:"part"})},Ae.onpointerleave=()=>l.hover(null),ps(P,l.shown(g))}let ps=(g,C,P)=>{g&&(g.innerHTML=C||P?Nn.eye:Nn.shut,g.classList.toggle("off",!C),g.classList.toggle("some",!!P&&!C),g.setAttribute("aria-pressed",String(!!C)))};function Qi(g,C){g.open=C,C&&g.fill(),g.ul.hidden=!C,g.tw.textContent=C?"\u25BE":"\u25B8",g.tw.setAttribute("aria-expanded",String(C))}function Hs(){for(let g of l.items)ps(g.visBtn,l.shown(g));for(let g of On)if(g.vis){let C=g.all.filter(l.shown).length;ps(g.vis,C===g.all.length,C>0)}}function Zn(){l.refresh(),Hs()}function jo(){l.setUnder(!l.under)||Qt("Nothing is hidden, so there is nothing upside down")}function Qo(){if(!_.flip)return;let g=l.under?l.items.filter(C=>!C.on).length:0;bn(_.flip,l.under),i.classList.toggle("cv-isunder",l.under),_.under.hidden=!l.under,_.under.textContent=`Upside down: ${g} hidden ${g===1?"part":"parts"}. Y shows the selected one again.`}l.on("side",g=>{m.hidden=!0,Qo(),Hs(),g==="empty"&&Qt("Nothing is hidden any more: back the right way up")});let Ot={undo:[],redo:[],last:"",busy:!1},Oi=()=>{let g="";for(let C of l.items)g+=C.on?C.see?"S":"1":C.see?"s":"0";return g};function ea(){if(Ot.busy||!l.items.length)return;let g=Oi();g!==Ot.last&&(Ot.last.length===g.length&&(Ot.undo.push(Ot.last),Ot.undo.length>200&&Ot.undo.shift(),Ot.redo=[]),Ot.last=g,ms())}function ta(){Ot.undo=[],Ot.redo=[],Ot.last=Oi(),ms()}function ms(){_.undoVis&&(_.undoVis.disabled=!Ot.undo.length,_.redoVis.disabled=!Ot.redo.length)}function gs(g){let C=g?Ot.redo:Ot.undo,P=g?Ot.undo:Ot.redo;if(!C.length)return Qt(g?"Nothing to redo":"Nothing to undo: hiding, showing and see-through can be undone");P.push(Ot.last);let $=C.pop();Ot.busy=!0,l.items.forEach((se,re)=>{se.on=$[re]==="1"||$[re]==="S",se.see=$[re]==="S"||$[re]==="s"}),l.refresh(),Hs(),Ot.busy=!1,Ot.last=$,ms()}function io(){let g=new Set(l.selection.map(C=>C.k));for(let C of l.items)C.row?.classList.toggle("sel",g.has(C.k))}function na(g){if(!g?.node||!Me)return;let C=[];for(let P=g.node;P;P=P.up)C.unshift(P);for(let P of C)P.open||Qi(P,!0);g.row?.scrollIntoView({block:"nearest"})}let Gs=()=>{l.showAll(),Zn()},Ti=()=>On.slice(1).filter(g=>!Ge.value.trim()||g.match),ia=()=>Ti().length>0&&Ti().every(g=>g.open),sa=()=>{_.expand.textContent=ia()?"Collapse":"Expand"};function ra(g){let C=g.trim().toLowerCase().split(/\s+/).filter(Boolean);g=C.join(" ");for(let $ of On)$.match=!1;for(let $ of l.items){let se=($.label+" "+ln($).join(" ")).toLowerCase();if($.hit=C.every(re=>se.includes(re)),$.hit&&g){let re=[];for(let Ae=$.node;Ae;Ae=Ae.up)re.unshift(Ae);for(let Ae of re)Ae.match=!0,Ae.open||Qi(Ae,!0)}}for(let $ of l.items)$.row&&($.row.parentNode.hidden=!$.hit);for(let $ of On)$.row&&$!==Fi&&($.row.parentNode.hidden=!!g&&!$.match);let P=!!g&&!l.items.some($=>$.hit);nt.hidden=!P,Me.hidden=P,nt.textContent=`No part matches \u201C${g}\u201D`,sa()}function x(){let g=l.state;bn(_.sec,g.axis!=="off");let C=(P,$)=>P&&P.setAttribute("aria-checked",String(!!$));if(C(Ce,g.ortho),C(Se,g.edges),C(ge,g.tangent),ge&&(ge.disabled=!g.edges),C(Ye,g.photo),C(at,M),We&&(C(We,Qn()),C(gt,it)),$e&&($e.value=g.explode,le.textContent=Math.round(g.explode*100)+"%"),De)for(let P of De.children){let $=P.dataset.ax,se=$===g.axis||$==="off"&&g.axis==="off";bn(P,se),$!=="off"&&(P.textContent=(se&&g.flip?"\u2212":"")+$.toUpperCase())}if(Ee)for(let P of Ee.children)P.classList.toggle("on",+P.dataset.i===g.preset);if(ze){let P=g.axis!=="off",[$,se]=l.cutRange;ze.disabled=lt.disabled=!P,P?(ze.value=(g.at-$)/(se-$),document.activeElement!==lt&&(lt.value=+g.at.toFixed(3))):lt.value=""}B&&(B.disabled=!l.selection.some(P=>P.kind==="face"&&l.entity(P)?.type==="p")),we?.firstChild.classList.toggle("on",g.axis!=="off"),oe?.firstChild.classList.toggle("on",g.photo||g.explode>0||M||!g.edges)}l.on("change",()=>{x(),K(),ea(),Qo()});let L=0,k=!1;function K(){!e.hash||k||(clearTimeout(L),L=setTimeout(()=>{let g=l.getState(),C=new URLSearchParams(location.hash.slice(1));C.set("view",btoa(JSON.stringify(g)).replace(/=+$/,""));try{history.replaceState(history.state,"","#"+C.toString())}catch{}},400))}function Le(){try{let g=new URLSearchParams(location.hash.slice(1)).get("view");return g?JSON.parse(atob(g)):null}catch{return null}}let _e=()=>new URLSearchParams(location.hash.slice(1)).get("m"),Ze=g=>{r.classList.remove("hb-loading"),r.hidden=!1,r.lastChild.textContent=g,r.firstChild.hidden=!0},Ue=(g="Loading\u2026")=>{r.hidden=!1,r.firstChild.hidden=!1,r.classList.add("hb-loading"),r.lastChild.textContent=g},Xe=()=>{r.hidden=!0,r.classList.remove("hb-loading"),typeof Je<"u"&&(Je.hidden=!0)},me=(g,C)=>new URL(g,C||location.href).href,Be=g=>(g/1048576).toFixed(g<10485760?1:0)+" MB",Je=Q("div",{class:"cv-loadbar",hidden:!0,role:"progressbar","aria-label":"Loading the next model"},Q("i"));s.append(Je);function xt(g="Loading\u2026",C=null){if(!l.model)return Ue(g);Je.hidden=!1,Je.dataset.tip=g,Je.classList.toggle("cv-indet",C===null),Je.firstChild.style.width=C===null?"":Math.max(3,C*100).toFixed(1)+"%"}let ot=(g,C)=>{(g>2e6||l.model)&&xt(C?`Loading ${Be(g)} of ${Be(C)}\u2026`:`Loading ${Be(g)}\u2026`,C?g/C:null)},ct=8e6;async function tt(g){let C=T.get(g);C||(C={p:rl(g,ot).then(se=>ol(se,g))},C.p.catch(()=>T.delete(g))),T.delete(g),T.set(g,C);let P=(await C.p).model;C.m=P,C.tris=P._tris||0;let $=0;for(let[se,re]of[...T.entries()].reverse())$+=re.tris||0,$>ct&&re.m&&re.m!==P&&re.m!==S&&T.delete(se);return P}function pt(g,C,P){S=g;let $=!l.model;l.load(g,{keepView:C}),N=e.title||(w&&p?p.title:"")||g.title||N,F&&(F.textContent=N),t!=="full"&&N&&s.setAttribute("aria-label",N+" (3-D view)"),Vs(g),mn(g),ta(),rn(),Gt?.forget();let se=g.results?.[0]?.look;if($){let Ae=e.hash?Le():null;Ae?(k=!0,l.setState(Ae),k=!1,Zn()):e.view?vt(e.view):se&&l.view(se)}let re=g._tris||0;J&&(J.textContent=[g.v?"v"+g.v:"",g.time,g.note,g.parts.length+(g.parts.length===1?" body":" bodies"),re>=1e5?(re/1e6).toFixed(1)+" M triangles":""].filter(Boolean).join(" \xB7 "),F.dataset.tip=J.textContent,J.hidden=!0),re>G0&&t==="full"?(m.textContent="",m.append(Q("b",{text:"Large model"}),`: ${(re/1e6).toFixed(1)} million triangles. It works, but turns slowly on small computers and is heavy for a web page. For the site, export it lighter (detail="coarse", fasteners hidden, or only the parts that matter).${re>1e7?" Highlighting under the pointer is off at this size.":""} `,Ft("OK","Close this note",{onclick:()=>{m.hidden=!0}})),m.hidden=!1,m.classList.remove("brief"),clearTimeout(ji),ji=setTimeout(()=>{m.hidden=!0},7e3)):m.classList.contains("brief")||(m.hidden=!0),M&&Ai(),x(),sn(),Xe(),fl({event:"load",title:N,parts:g.parts.length,src:P})}function vt(g){/^section-?[xyz]$/.test(g)?l.section({axis:g.slice(-1)}):/^preset-?\d+$/.test(g)?l.preset(+g.replace(/\D/g,"")-1):l.view(g)}function mn(g){Ee&&(Ee.textContent="",g.views?.length&&Ee.append(Q("i",{text:"From the file"})),(g.views||[]).forEach((C,P)=>Ee.append(ce(C.n||"Section "+(P+1),P<9?String(P+1):"",()=>{pe(),l.preset(P)},{"data-i":P}))))}async function At(g){if(typeof g!="string"||!(e.maxMB>0))return;let C=0;try{C=+(await fetch(g,{method:"HEAD"})).headers.get("content-length")||0}catch{return}!C||C<=e.maxMB*1048576||(r.classList.remove("hb-loading"),r.hidden=!1,r.firstChild.hidden=!0,r.lastChild.textContent="",r.classList.add("cv-gate"),await new Promise(P=>r.lastChild.append(Ft(`Load the 3-D model (${Be(C)})`,"A large model: it may take a while on a slow connection",{class:"cv-load",onclick:P}))),r.classList.remove("cv-gate"))}async function zt(g,C=!1){let P=++D;try{if(await At(g),P!==D)return;xt();let $=typeof g=="string"?g:g&&g.name||"",se=await ol(await rl(g,ot),$);if(P!==D)return;se.kind==="index"?(w={...se.index,base:typeof g=="string"?me(g):location.href},wn(),await on(_e()||e.model||w.models[0].id)):(w=null,p=null,v=typeof g=="string"?me(g):"",G&&(G.hidden=!0,F.hidden=!1),W&&(W.hidden=!0,ue.hidden=!0),pt(se.model,C,$))}catch($){P===D&&It("This model could not be loaded: "+$.message),console.error($)}}function It(g){l.model?(Je.hidden=!0,Qt(g)):Ze(g)}function wn(){if(G){G.textContent="",G.hidden=w.models.length<2;for(let g of w.models)G.append(Ft(g.title||g.id,"Open "+(g.title||g.id),{"data-id":g.id,"aria-pressed":"false",onclick:()=>on(g.id)}))}}async function on(g,C){let P=w.models.find(be=>be.id===g)||w.models[0],$=!!p&&p.id===P.id,se=P.versions||[{v:1,file:P.file}],re=se.find(be=>be.v===C)||se[se.length-1],Ae=++D;xt(`Loading v${re.v}${re.name?" \xB7 "+re.name:""}\u2026`);try{let be=await tt(me(re.file,w.base));if(Ae!==D)return;let He=$?l.selection.map(Wt=>({...Wt,n:l.items[Wt.k]?.p.n})):[];p=P,be.v=be.v??re.v,be.note=be.note||re.note||"",be.time=be.time||re.time||"";let Vt=l.model&&!$?l.cam.R:0;if(pt(be,!!S||!!e.hash&&!!Le()),Vt&&(l.cam.R>2*Vt||l.cam.R<Vt/2)&&(l.section(null),l.view(be.results?.[0]?.look||"iso")),He.length&&l.setSelection(He.filter(Wt=>l.items[Wt.k]?.p.n===Wt.n).map(({n:Wt,...vs})=>vs)),Z&&Jn(se,re.v),G)for(let Wt of G.children)bn(Wt,Wt.dataset.id===P.id);if(G&&F){F.hidden=!G.hidden&&N===(P.title||P.id);for(let Wt of G.children)Wt.dataset.tip=Wt.dataset.id===P.id?F.dataset.tip:"Open "+Wt.textContent}if(e.hash&&w.models.length>1&&_e()!==P.id){let Wt=new URLSearchParams(location.hash.slice(1));Wt.set("m",P.id),Wt.delete("view"),location.hash=Wt.toString()}}catch(be){Ae===D&&It("This model could not be loaded: "+be.message)}}function Jn(g,C){let P=g.find(se=>se.v===C),$=g.length>1&&C===g[g.length-1].v;Z.textContent=`v${C}${P?.name?" \xB7 "+P.name:""}${$?" (newest)":""} \u25BE`,Z.dataset.tip=(P?.note?P.note+" \xB7 ":"")+(P?.time?P.time+" \xB7 ":"")+"all versions, as pictures; pick one to load it",W.hidden=g.length<2,ue.hidden=g.length<2,at&&(at.hidden=g.length<2),hn.hidden||Bi()}let hn=Q("div",{class:"cv-verfly",hidden:!0,role:"listbox","aria-label":"Versions"});async function Bi(){if(p?.versions){if(p.id==="live"&&gn)try{let g=await fetch(me("versions",me(gn)),{cache:"no-store"});g.ok&&(p.versions=await g.json())}catch{}hn.textContent="";for(let g of[...p.versions].reverse()){let C=Q("button",{type:"button",class:"cv-vcard",role:"option","aria-selected":String(g.v===S?.v),"data-tip":[g.note,g.time].filter(Boolean).join(" \xB7 "),onclick:()=>{Kn(!1),g.v!==S?.v&&on(p.id,g.v)}},g.thumb?Q("img",{src:me(g.thumb,w.base),alt:"",loading:"lazy",decoding:"async"}):Q("i",{class:"cv-vnone",text:"v"+g.v}),Q("b",{text:`v${g.v}`}),Q("span",{text:g.name||""}));hn.append(C)}}}function Kn(g=hn.hidden){hn.hidden=!g,Z?.setAttribute("aria-expanded",String(g)),bn(Z,g),g&&Bi().then(()=>hn.querySelector('[aria-selected="true"]')?.scrollIntoView({inline:"center",block:"nearest"}))}let mi=g=>{if(!p?.versions)return;let C=p.versions,P=C.findIndex($=>$.v===S.v)+g;P>=0&&P<C.length&&on(p.id,C[P].v)};async function Ai(){if(!M){l.compare(null);return}let g=R;if(p?.versions){let P=p.versions,$=P.findIndex(se=>se.v===S.v);g=$>0?await tt(me(P[$-1].file,w.base)):null}let C=l.compare(g);J&&C&&(J.innerHTML=O0(J.textContent.split(" \xB7 changes")[0])+` \xB7 changes: <span class="add">${C.added} new or changed (green)</span>, <span class="del">${C.removed} as they were (red)</span>`),J&&(J.hidden=!C)}let en=()=>{!ue||ue.hidden||(M=!M,bn(ue,M),Ai(),x())},gn=null;function gi(g){gn=g;let C=new EventSource(g),P=0;return C.addEventListener("model",async $=>{let se=JSON.parse($.data);P++;let re=null;try{let He=await fetch(me("versions",me(g)),{cache:"no-store"});He.ok&&(re=await He.json())}catch{}if(Array.isArray(re)&&re.length&&t==="full")return T.delete(me(se.file,me(g))),w={models:[{id:"live",title:e.title||"",versions:re}],base:me(g)},f.hidden=!0,on("live",se.v);let Ae=await tt(me(se.file));R=S,Ae.v=se.v,Ae.time=se.time,Ae.note=se.note||Ae.note;let be=l.selection.map(He=>({...He,n:l.items[He.k]?.p.n}));pt(Ae,!!l.model),l.setSelection(be.filter(He=>l.items[He.k]?.p.n===He.n).map(({n:He,...Vt})=>Vt)),ue&&P>1&&(ue.hidden=!1,at&&(at.hidden=!1)),f.hidden=!0}),C.addEventListener("log",$=>{let se=JSON.parse($.data);se.level==="error"&&(f.textContent=se.text,f.hidden=!1,Xe())}),C.onerror=()=>{J&&!J.textContent.includes("(server stopped?)")&&(J.textContent+=" (server stopped?)",J.hidden=!1)},C}if(t==="full"){ue.onclick=en,s.append(hn),hn.addEventListener("wheel",P=>{Math.abs(P.deltaY)>Math.abs(P.deltaX)&&hn.scrollWidth>hn.clientWidth&&(hn.scrollLeft+=P.deltaY,P.preventDefault())},{passive:!1}),document.addEventListener("pointerdown",P=>{!hn.hidden&&!hn.contains(P.target)&&!Z.contains(P.target)&&Kn(!1)},!0),_.showAll.onclick=Gs,_.expand.onclick=()=>{let P=!ia();for(let $ of Ti())Qi($,P);sa()},Ge.oninput=()=>ra(Ge.value);let g=(P,$)=>{if(Re.classList.toggle("closed",!P),bn(_.parts,P),_.parts.setAttribute("aria-expanded",String(P)),$)try{localStorage.setItem("cadview.parts",P?"1":"0")}catch{}};_.parts.onclick=()=>g(Re.classList.contains("closed"),!0);let C=!1;try{C=localStorage.getItem("cadview.parts")==="1"}catch{}g(C&&i.clientWidth>760)}function zi(g){if(g==="off")return l.section(null);g===l.state.axis?(l.flipCut(),l.faceCut()):l.section({axis:g})}let Vi=null;function so(g){if(t==="none"||Nt||/^(INPUT|TEXTAREA|SELECT)$/.test(g.target.tagName)||!i.contains(document.activeElement)&&document.activeElement!==document.body||g.key===" "&&g.target.tagName==="BUTTON")return;let C=g.key.length===1?g.key.toLowerCase():g.key,P=g.shiftKey,$=g.code,se=g.ctrlKey||g.metaKey,re={ArrowLeft:[1,0],ArrowRight:[-1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[g.key],Ae;if(se){if(C==="z"||C==="y")return g.preventDefault(),gs(C==="y"||P);if(!re)return;if(P){let be=s.clientHeight*.1;Ae=()=>l.pan(-re[0]*be,-re[1]*be)}else{let be=5*Math.PI/180;Ae=()=>l.turn(re[0]*be,re[1]*be)}}else if(g.altKey)Ae={KeyX:()=>zi("x"),KeyY:()=>zi("y"),KeyZ:()=>zi("z"),KeyG:()=>l.ghostStep(),Digit0:()=>zi("off")}[$];else if(P&&Rf[$])Ae=()=>{l.section(null),l.view(Rf[$])};else if(re){let be=(P?90:15)*Math.PI/180;Ae=()=>l.turn(re[0]*be,re[1]*be)}else P?Ae={z:()=>l.zoom(.8),n:()=>l.snap(),y:Gs,t:Nf,i:Ff,s:()=>_t(),x:()=>Zh(we),v:()=>Zh(ve),"?":()=>y(),"{":()=>mi(-1),"}":()=>mi(1)}[C]:/^[1-9]$/.test(C)&&l.model?.views?.[+C-1]?Ae=()=>l.preset(+C-1):Ae={f:()=>l.fit(),n:_r,z:()=>l.zoom(1.25),w:()=>{l.zoomBox(!0),Qt("Drag a box to zoom to (Esc to cancel)")},y:Uf,s:()=>Of(),"[":()=>t==="full"&&Bs()," ":()=>{l.clearSelection(),O&&(U.length=0,sn())},o:()=>l.setOrtho(!l.state.ortho),e:()=>l.setEdges(!l.state.edges),g:()=>l.setPhoto(!l.state.photo),c:()=>en(),r:()=>nn(),Enter:()=>{A.hidden||_t()},PageUp:()=>mi(-1),PageDown:()=>mi(1),Escape:()=>{hn.hidden?l.zoomBoxArmed?l.zoomBox(!1):ye?b():ne?pe():Gt?.busy?Gt.cancel():q.hidden?A.hidden?O&&U.length?(U.length=0,sn()):O?Bs(!1):l.items.some(be=>be.see)?l.clearSeeThrough():l.clearSelection():nn(!1):y(!1):Kn(!1)},",":()=>l.roll(15*Math.PI/180),".":()=>l.roll(-15*Math.PI/180),"+":()=>l.zoom(.85),"=":()=>l.zoom(.85),"-":()=>l.zoom(1/.85),"?":()=>y()}[C];Ae&&(g.preventDefault(),Ae())}let ul=()=>new Set(l.selection.map(g=>g.k));function Uf(){let g=ul();if(!g.size)return Qt("Select a part, face or edge first, then press Y");for(let C of g)l.items[C].on=l.under;Zn()}function Nf(){let g=ul();if(!g.size)return Qt("Select a part, face or edge first, then press Shift+T");let C=![...g].every(P=>l.items[P].see);l.setSeeThrough([...g],C),l.clearSelection()}function Ff(){if(l.items.some(C=>C.see))return l.clearSeeThrough();let g=ul();if(!g.size)return Qt("Select a part, face or edge first, then press Shift+I");l.setSeeThrough(l.items.filter(C=>l.shown(C)&&!g.has(C.k)).map(C=>C.k),!0)}function Zh(g){if(!g)return;let C=g.firstChild;C.getAttribute("aria-pressed")!=="true"&&C.click()}let Jh=null;s.addEventListener("pointermove",g=>{Jh={x:g.clientX,y:g.clientY}});function Of(){let g=s.getBoundingClientRect();l.emit("menu",Jh||{x:g.left+g.width/2,y:g.top+g.height/2})}window.addEventListener("keydown",so);let Kh=()=>l.theme();matchMedia("(prefers-color-scheme: dark)").addEventListener("change",Kh),new MutationObserver(Kh).observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme","class"]}),s.addEventListener("dragover",g=>{g.preventDefault(),s.classList.add("cv-drop")}),s.addEventListener("dragleave",()=>s.classList.remove("cv-drop")),s.addEventListener("drop",g=>{g.preventDefault(),s.classList.remove("cv-drop");let C=g.dataTransfer.files[0];C&&zt(C)});function fl(g){if(window.parent!==window)try{window.parent.postMessage({cadview:JSON.parse(JSON.stringify(g))},"*")}catch{}}let jh=()=>Bh(l.selection.map(g=>l.entity(g)).filter(Boolean));window.addEventListener("message",async g=>{if(g.source!==window.parent||!g.data||!g.data.cadview)return;let C=g.data.cadview,P=se=>g.source.postMessage({cadview:{id:C.id,result:se}},g.origin==="null"?"*":g.origin),$={view:se=>vt(se),section:se=>l.section(se),explode:se=>l.setExplode(se),edges:se=>l.setEdges(se),tangent:se=>l.setTangent(se),photo:se=>l.setPhoto(se),ortho:se=>l.setOrtho(se),only:se=>{l.only(se),Zn()},showAll:Gs,select:se=>l.select(se),getState:()=>l.getState(),setState:se=>l.setState(se),selection:()=>l.selection,measure:()=>jh().rows,snapshot:async se=>{let re=await Jo(l,se||{});return{width:re.width,height:re.height,pxPerUnit:re.pxPerUnit,png:await re.blob.arrayBuffer(),ids:re.ids&&re.ids.buffer}}};if($[C.do])try{P(await $[C.do](C.arg))}catch(se){P({error:se.message})}}),l.theme();let pl={viewer:l,cube:Fe,undoVis:gs,open:zt,live:gi,snapshot:g=>Jo(l,g),show:on,toggleShot:nn,applyView:vt,measure:jh,sketchMode:_t,sketch:null};if(e.src?zt(e.src).then(()=>{e.live&&gi(e.live)}):e.live?gi(e.live):e.sketch||Ze(t==="full"?"Drop a .cvz, .json or .stl file here, or open the page with ?src=model.cvz":"No model given"),e.sketch&&e.sketchpad){let[g,C]=e.sketch.split("/");g&&C&&_t(g,C)}return pl}function Pf(){if(document.getElementById("cv-style"))return;let i=document.createElement("style");i.id="cv-style",i.textContent=nd,document.head.append(i)}var Lf="http://127.0.0.1:8779",dl=i=>i!=null&&i!=="0"&&i!=="false";function kf(i){return{src:i("src"),ui:i("ui")||void 0,view:i("view")||void 0,title:i("title")||void 0,model:i("model")||void 0,live:i("live")||void 0,edges:i("edges")===null?void 0:dl(i("edges")),tangent:dl(i("tangent")),wheel:i("wheel")||void 0,maxMB:i("max-mb")===null?void 0:+i("max-mb"),hover:i("hover")===null?void 0:dl(i("hover")),mode:i("mode")||void 0,sketchpad:/^(1|on|true)$/.test(i("sketchpad")||"")?Lf:i("sketchpad")||void 0,sketch:i("sketch")||void 0}}function Df(i,e){let t=e&&/^(127\.0\.0\.1|localhost|\[::1\])$/.test(location.hostname),n=i.sketchpad&&i.sketchpad!=="0",s=i.mode==="public"||i.sketchpad==="0"?"public":i.mode==="internal"||n||t?"internal":"public",r=s!=="internal"?void 0:n?i.sketchpad:i.sketch&&t?location.origin:Lf;return{...i,mode:s,sketchpad:r}}typeof customElements<"u"&&!customElements.get("cad-view")&&customElements.define("cad-view",class extends HTMLElement{connectedCallback(){if(this.app)return;Pf(),this.style.display||(this.style.display="flex"),!this.style.height&&!this.getAttribute("height")&&(this.style.height="420px");let i=kf(e=>this.getAttribute(e));i.src&&(i.src=new URL(i.src,document.baseURI).href),this.app=Yh(this,{...Df(i,!1),ui:i.ui||"min",wheel:i.wheel||"ctrl",maxMB:i.maxMB??15})}});var If=()=>{let i=document.getElementById("cadview");if(!i||i.app)return;Pf();let e=new URLSearchParams(location.search),t=kf(s=>e.get(s));!t.src&&i.dataset.src&&(t.src=i.dataset.src);let n=!0;try{n=window.top!==window}catch{}i.app=Yh(i,{...Df(t,!0),hash:!n||dl(e.get("hash"))}),window.cadview=i.app};typeof document<"u"&&(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",If):If());export{rl as bytesOf,Vh as createViewer,Yh as mountApp,ol as parse,Jo as snapshot};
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

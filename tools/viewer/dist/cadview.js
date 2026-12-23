var Hd=Object.defineProperty;var Gd=(i,e)=>{for(var t in e)Hd(i,t,{get:e[t],enumerable:!0})};var ph=`/* The viewer's look. Colours are the site's (humblehustle.dev): light and dark follow <html data-theme> or the system,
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
.cv [hidden] { display: none !important; }
.cv button { font: 500 12.5px/1 var(--cv-f); color: var(--cv-ink); background: var(--cv-soft); border: 1px solid var(--cv-line); border-radius: 7px; padding: 6px 9px; cursor: pointer; white-space: nowrap; }
.cv button:hover { border-color: var(--cv-muted); }
.cv button:disabled { opacity: .45; cursor: default; }
.cv button[aria-pressed="true"] { background: var(--cv-accent); border-color: var(--cv-accent); color: var(--cv-accent-ink); }
.cv button:focus-visible, .cv input:focus-visible { outline: 2px solid var(--cv-accent); outline-offset: 2px; }
.cv kbd { font: 600 11px/1 var(--cv-f); border: 1px solid var(--cv-line); border-bottom-width: 2px; border-radius: 4px; padding: 2px 5px; background: var(--cv-soft); white-space: nowrap; justify-self: start; }
.cv-bar { background: var(--cv-panel); padding: 7px max(14px, env(safe-area-inset-right, 0px)) 7px max(14px, env(safe-area-inset-left, 0px)); display: flex; flex-wrap: wrap; gap: 6px 12px; align-items: center; }
.cv-head { border-bottom: 1px solid var(--cv-line); }
.cv-head h1 { font-size: 16px; font-weight: 650; margin: 0; white-space: nowrap; letter-spacing: -.005em; }
.cv-tabs, .cv-seg { display: inline-flex; gap: 3px; flex-wrap: wrap; }
.cv-seg button { padding: 6px 8px; }
.cv-stamp { color: var(--cv-muted); font-size: 12px; flex: 1 1 260px; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.cv-stamp .add { color: var(--cv-add); font-weight: 600; } .cv-stamp .del { color: var(--cv-del); font-weight: 600; }
.cv-sl { display: flex; align-items: center; gap: 7px; color: var(--cv-muted); font-size: 12px; flex: 1 1 180px; min-width: 0; }
.cv-sl input[type=range] { flex: 1 1 110px; width: 110px; min-width: 60px; accent-color: var(--cv-accent); }
.cv-sl output { color: var(--cv-ink); min-width: 3.4em; text-align: right; flex: none; }
.cv-ver { display: inline-flex; align-items: center; min-width: 0; flex: 0 1 auto; }
.cv-ver[hidden] { display: none; }
.cv .cv-verbtn { padding: 4px 8px; font-size: 12px; max-width: 260px; overflow: hidden; text-overflow: ellipsis; }
/* the versions strip slides down over the top of the view */
.cv-verfly { position: absolute; left: 0; right: 0; top: 0; z-index: 8; display: flex; gap: 8px; overflow-x: auto; padding: 10px 12px 12px;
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
.cv-main { flex: 1 1 auto; min-height: 0; display: flex; position: relative; }
.cv-side { width: 270px; flex: none; background: var(--cv-panel); border-right: 1px solid var(--cv-line); display: flex; flex-direction: column; min-height: 0; }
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
.cv-partsbtn { display: none; padding: 5px 9px; font-size: 15px; }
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
.cv-corner { position: absolute; right: 10px; top: 10px; display: flex; gap: 5px; z-index: 3; }
.cv .cv-ib { width: 30px; height: 30px; padding: 6px; background: var(--cv-panel); box-shadow: 0 1px 3px rgb(0 0 0 / .12); border-radius: 8px; }
.cv .cv-ib svg { width: 100%; height: 100%; display: block; }
.cv-min .cv-tools { left: auto; right: 80px; }
.cv-tools.cv-open { z-index: 7; }   /* an open menu lies over the view cube, the measurements and the messages */
.cv-menu { position: relative; }
.cv-pop { position: absolute; left: 0; top: calc(100% + 5px); z-index: 6; background: var(--cv-panel); border: 1px solid var(--cv-line); border-radius: 9px; padding: 5px;
  box-shadow: 0 8px 28px rgb(0 0 0 / .18); min-width: 220px; display: grid; gap: 1px; box-sizing: border-box; overflow: auto; }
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
.cv-banner.brief { border-left-color: var(--cv-accent); bottom: auto; top: 54px; }
.cv-msg { position: absolute; inset: 0; display: flex; gap: 10px; align-items: center; justify-content: center; color: var(--cv-muted); font-size: 14px; text-align: center; padding: 20px; pointer-events: none; }
.cv-msg.cv-gate { pointer-events: auto; }
.cv .cv-load { font-size: 14px; padding: 10px 16px; background: var(--cv-panel); }
.cv-spin { width: 16px; height: 16px; border: 2px solid var(--cv-line); border-top-color: var(--cv-accent); border-radius: 50%; animation: cv-spin .8s linear infinite; flex: none; }
@keyframes cv-spin { to { transform: rotate(360deg); } }
.cv-mlabel { position: absolute; transform: translate(-50%, -130%); background: var(--cv-measure); color: #fff; font: 600 12px/1 var(--cv-f); padding: 4px 7px; border-radius: 5px; pointer-events: none; white-space: nowrap; }
.cv-mline { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; overflow: visible; }
.cv-mline line { stroke: var(--cv-measure); stroke-width: 2; } .cv-mline circle { fill: var(--cv-measure); stroke: #fff; stroke-width: 1.5; }
/* shortcuts */
.cv-keys { position: absolute; right: 10px; top: 48px; z-index: 7; background: var(--cv-panel); border: 1px solid var(--cv-line); border-radius: 10px; padding: 10px 14px 12px; font-size: 12px;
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
.cv-shot { position: absolute; right: 10px; top: 48px; z-index: 7; background: var(--cv-panel); border: 1px solid var(--cv-line); border-radius: 9px; padding: 10px 12px; display: grid; gap: 8px;
  box-shadow: 0 6px 24px rgb(0 0 0 / .14); max-width: calc(100% - 20px); }
.cv-shot .cv-row { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
.cv-shot .cv-row > span:first-child { color: var(--cv-muted); min-width: 74px; }
.cv-shot input { accent-color: var(--cv-accent); margin: 0; }
.cv-note { color: var(--cv-muted); font-size: 12px; min-height: 1em; }
.cv-min .cv-triad, .cv-none .cv-triad { width: 52px; height: 52px; }
.cv-min .cv-measure { max-width: calc(100% - 80px); font-size: 12px; }
@media (max-width: 760px) {
  .cv-partsbtn { display: inline-block; }
  .cv-side { position: absolute; z-index: 8; top: 0; bottom: 0; left: 0; width: min(300px, 86%); box-shadow: 0 0 24px rgb(0 0 0 / .35); }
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
.cv-cube { position: absolute; right: 14px; top: 52px; width: 108px; height: 104px; z-index: 3; touch-action: none; user-select: none; -webkit-user-select: none; }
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
`;var ih={};Gd(ih,{ACESFilmicToneMapping:()=>wr,AlwaysStencilFunc:()=>Ps,BackSide:()=>cn,Box3:()=>dn,BufferAttribute:()=>tn,BufferGeometry:()=>fn,Color:()=>mt,ColorManagement:()=>Dt,DecrementWrapStencilOp:()=>fo,DirectionalLight:()=>us,DoubleSide:()=>Sn,EdgesGeometry:()=>Ls,Float32BufferAttribute:()=>Qt,FloatType:()=>oi,FrontSide:()=>Zn,Group:()=>bn,HemisphereLight:()=>Ns,IncrementWrapStencilOp:()=>uo,LineBasicMaterial:()=>_r,LineMaterial:()=>gs,LineSegments:()=>Jr,LineSegments2:()=>$i,LineSegmentsGeometry:()=>Ai,LinearSRGBColorSpace:()=>ni,Matrix4:()=>Lt,Mesh:()=>$t,MeshBasicMaterial:()=>si,MeshDepthMaterial:()=>br,MeshNormalMaterial:()=>Qr,MeshPhysicalMaterial:()=>Us,MeshStandardMaterial:()=>ls,NoToneMapping:()=>jn,NotEqualStencilFunc:()=>po,OrthographicCamera:()=>Xi,PCFSoftShadowMap:()=>Mr,PMREMGenerator:()=>ms,PerspectiveCamera:()=>_n,Plane:()=>Wn,PlaneGeometry:()=>xi,Quaternion:()=>Bn,Raycaster:()=>Fs,ReplaceStencilOp:()=>Vs,SRGBColorSpace:()=>Mn,Scene:()=>as,SphereGeometry:()=>Ds,Vector2:()=>It,Vector3:()=>X,WebGLRenderTarget:()=>ii,WebGLRenderer:()=>Rr});var wa="171";var Gh=0,fc=1,Wh=2;var pc=1,Mr=2,Ei=3,Zn=0,cn=1,Sn=2,qi=0,Cs=1,mc=2,gc=3,vc=4,Xh=5,os=100,qh=101,Yh=102,$h=103,Zh=104,Jh=200,Kh=201,jh=202,Qh=203,Ko=204,jo=205,eu=206,tu=207,nu=208,iu=209,su=210,ru=211,ou=212,au=213,lu=214,Sa=0,Ea=1,Ta=2,Rs=3,Aa=4,Ca=5,Ra=6,Ia=7,xc=0,cu=1,hu=2,jn=0,uu=1,du=2,fu=3,wr=4,pu=5,mu=6,gu=7;var yc=300,Os=301,Bs=302,Pa=303,La=304,so=306,Qo=1e3,rs=1001,ea=1002,ti=1003,vu=1004;var ro=1005;var pi=1006,Da=1007;var fs=1008;var Ti=1009,_c=1010,bc=1011,Sr=1012,Ua=1013,ps=1014,oi=1015,Er=1016,ka=1017,Na=1018,zs=1020,Mc=35902,wc=1021,Sc=1022,ai=1023,Ec=1024,Tc=1025,As=1026,Is=1027,Ac=1028,Fa=1029,Cc=1030,Oa=1031;var Ba=1033,oo=33776,ao=33777,lo=33778,co=33779,za=35840,Va=35841,Ha=35842,Ga=35843,Wa=36196,Xa=37492,qa=37496,Ya=37808,$a=37809,Za=37810,Ja=37811,Ka=37812,ja=37813,Qa=37814,el=37815,tl=37816,nl=37817,il=37818,sl=37819,rl=37820,ol=37821,ho=36492,al=36494,ll=36495,Rc=36283,cl=36284,hl=36285,ul=36286;var zr=2300,ta=2301,Jo=2302,oc=2400,ac=2401,lc=2402;var xu=3200,yu=3201;var dl=0,_u=1,Yi="",Mn="srgb",ni="srgb-linear",Vr="linear",Gt="srgb";var Ts=7680,Vs=7681;var uo=34055,fo=34056;var po=517;var Ps=519,bu=512,Mu=513,wu=514,Ic=515,Su=516,Eu=517,Tu=518,Au=519,na=35044;var Pc="300 es",wi=2e3,Hr=2001,Wi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mh=1234567,fr=Math.PI/180,mr=180/Math.PI;function Hi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]+"-"+Dn[e&255]+Dn[e>>8&255]+"-"+Dn[e>>16&15|64]+Dn[e>>24&255]+"-"+Dn[t&63|128]+Dn[t>>8&255]+"-"+Dn[t>>16&255]+Dn[t>>24&255]+Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]).toLowerCase()}function Pt(i,e,t){return Math.max(e,Math.min(t,i))}function Lc(i,e){return(i%e+e)%e}function Xd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function qd(i,e,t){return i!==e?(t-i)/(e-i):0}function Br(i,e,t){return(1-t)*i+t*e}function Yd(i,e,t,n){return Br(i,e,1-Math.exp(-t*n))}function $d(i,e=1){return e-Math.abs(Lc(i,e*2)-e)}function Zd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Jd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Kd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function jd(i,e){return i+Math.random()*(e-i)}function Qd(i){return i*(.5-Math.random())}function ef(i){i!==void 0&&(mh=i);let e=mh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function tf(i){return i*fr}function nf(i){return i*mr}function sf(i){return(i&i-1)===0&&i!==0}function rf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function of(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function af(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),d=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),m=r((n-e)/2),u=o((n-e)/2);switch(s){case"XYX":i.set(a*d,l*h,l*f,a*c);break;case"YZY":i.set(l*f,a*d,l*h,a*c);break;case"ZXZ":i.set(l*h,l*f,a*d,a*c);break;case"XZX":i.set(a*d,l*u,l*m,a*c);break;case"YXY":i.set(l*m,a*d,l*u,a*c);break;case"ZYZ":i.set(l*u,l*m,a*d,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ht(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Dc={DEG2RAD:fr,RAD2DEG:mr,generateUUID:Hi,clamp:Pt,euclideanModulo:Lc,mapLinear:Xd,inverseLerp:qd,lerp:Br,damp:Yd,pingpong:$d,smoothstep:Zd,smootherstep:Jd,randInt:Kd,randFloat:jd,randFloatSpread:Qd,seededRandom:ef,degToRad:tf,radToDeg:nf,isPowerOfTwo:sf,ceilPowerOfTwo:rf,floorPowerOfTwo:of,setQuaternionFromProperEuler:af,normalize:Ht,denormalize:fi},It=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wt=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let d=this.elements;return d[0]=e,d[1]=s,d[2]=a,d[3]=t,d[4]=r,d[5]=l,d[6]=n,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],d=n[4],h=n[7],f=n[2],m=n[5],u=n[8],b=s[0],g=s[3],p=s[6],E=s[1],R=s[4],w=s[7],B=s[2],L=s[5],I=s[8];return r[0]=o*b+a*E+l*B,r[3]=o*g+a*R+l*L,r[6]=o*p+a*w+l*I,r[1]=c*b+d*E+h*B,r[4]=c*g+d*R+h*L,r[7]=c*p+d*w+h*I,r[2]=f*b+m*E+u*B,r[5]=f*g+m*R+u*L,r[8]=f*p+m*w+u*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8];return t*o*d-t*a*c-n*r*d+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],h=d*o-a*c,f=a*l-d*r,m=c*r-o*l,u=t*h+n*f+s*m;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/u;return e[0]=h*b,e[1]=(s*c-d*n)*b,e[2]=(a*n-s*o)*b,e[3]=f*b,e[4]=(d*t-s*l)*b,e[5]=(s*r-a*t)*b,e[6]=m*b,e[7]=(n*l-c*t)*b,e[8]=(o*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Fl.makeScale(e,t)),this}rotate(e){return this.premultiply(Fl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Fl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Fl=new wt;function Uc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Gr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Cu(){let i=Gr("canvas");return i.style.display="block",i}var gh={};function Hs(i){i in gh||(gh[i]=!0,console.warn(i))}function Ru(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Iu(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Pu(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var vh=new wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xh=new wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lf(){let i={enabled:!0,workingColorSpace:ni,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Gt&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Gt&&(s.r=pr(s.r),s.g=pr(s.g),s.b=pr(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yi?Vr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ni]:{primaries:e,whitePoint:n,transfer:Vr,toXYZ:vh,fromXYZ:xh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:e,whitePoint:n,transfer:Gt,toXYZ:vh,fromXYZ:xh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),i}var Dt=lf();function Gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function pr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var tr,ia=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{tr===void 0&&(tr=Gr("canvas")),tr.width=e.width,tr.height=e.height;let n=tr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=tr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Gr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Gi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Gi(t[n]/255)*255):t[n]=Gi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},cf=0,Wr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=Hi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ol(s[o].image)):r.push(Ol(s[o]))}else r=Ol(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ol(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ia.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var hf=0,Jn=class i extends Wi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=rs,s=rs,r=pi,o=fs,a=ai,l=Ti,c=i.DEFAULT_ANISOTROPY,d=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=Hi(),this.name="",this.source=new Wr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qo:e.x=e.x-Math.floor(e.x);break;case rs:e.x=e.x<0?0:1;break;case ea:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qo:e.y=e.y-Math.floor(e.y);break;case rs:e.y=e.y<0?0:1;break;case ea:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jn.DEFAULT_IMAGE=null;Jn.DEFAULT_MAPPING=yc;Jn.DEFAULT_ANISOTROPY=1;var Wt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],d=l[4],h=l[8],f=l[1],m=l[5],u=l[9],b=l[2],g=l[6],p=l[10];if(Math.abs(d-f)<.01&&Math.abs(h-b)<.01&&Math.abs(u-g)<.01){if(Math.abs(d+f)<.1&&Math.abs(h+b)<.1&&Math.abs(u+g)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(c+1)/2,w=(m+1)/2,B=(p+1)/2,L=(d+f)/4,I=(h+b)/4,z=(u+g)/4;return R>w&&R>B?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=L/n,r=I/n):w>B?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=L/s,r=z/s):B<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(B),n=I/r,s=z/r),this.set(n,s,r,t),this}let E=Math.sqrt((g-u)*(g-u)+(h-b)*(h-b)+(f-d)*(f-d));return Math.abs(E)<.001&&(E=1),this.x=(g-u)/E,this.y=(h-b)/E,this.z=(f-d)/E,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this.w=Pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this.w=Pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sa=class extends Wi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Wt(0,0,e,t),this.scissorTest=!1,this.viewport=new Wt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Jn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Wr(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ii=class extends sa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Xr=class extends Jn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ti,this.minFilter=ti,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ra=class extends Jn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ti,this.minFilter=ti,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],d=n[s+2],h=n[s+3],f=r[o+0],m=r[o+1],u=r[o+2],b=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=m,e[t+2]=u,e[t+3]=b;return}if(h!==b||l!==f||c!==m||d!==u){let g=1-a,p=l*f+c*m+d*u+h*b,E=p>=0?1:-1,R=1-p*p;if(R>Number.EPSILON){let B=Math.sqrt(R),L=Math.atan2(B,p*E);g=Math.sin(g*L)/B,a=Math.sin(a*L)/B}let w=a*E;if(l=l*g+f*w,c=c*g+m*w,d=d*g+u*w,h=h*g+b*w,g===1-a){let B=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=B,c*=B,d*=B,h*=B}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],d=n[s+3],h=r[o],f=r[o+1],m=r[o+2],u=r[o+3];return e[t]=a*u+d*h+l*m-c*f,e[t+1]=l*u+d*f+c*h-a*m,e[t+2]=c*u+d*m+a*f-l*h,e[t+3]=d*u-a*h-l*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),d=a(s/2),h=a(r/2),f=l(n/2),m=l(s/2),u=l(r/2);switch(o){case"XYZ":this._x=f*d*h+c*m*u,this._y=c*m*h-f*d*u,this._z=c*d*u+f*m*h,this._w=c*d*h-f*m*u;break;case"YXZ":this._x=f*d*h+c*m*u,this._y=c*m*h-f*d*u,this._z=c*d*u-f*m*h,this._w=c*d*h+f*m*u;break;case"ZXY":this._x=f*d*h-c*m*u,this._y=c*m*h+f*d*u,this._z=c*d*u+f*m*h,this._w=c*d*h-f*m*u;break;case"ZYX":this._x=f*d*h-c*m*u,this._y=c*m*h+f*d*u,this._z=c*d*u-f*m*h,this._w=c*d*h+f*m*u;break;case"YZX":this._x=f*d*h+c*m*u,this._y=c*m*h+f*d*u,this._z=c*d*u-f*m*h,this._w=c*d*h-f*m*u;break;case"XZY":this._x=f*d*h-c*m*u,this._y=c*m*h-f*d*u,this._z=c*d*u+f*m*h,this._w=c*d*h+f*m*u;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],d=t[6],h=t[10],f=n+a+h;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(d-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(n>a&&n>h){let m=2*Math.sqrt(1+n-a-h);this._w=(d-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>h){let m=2*Math.sqrt(1+a-n-h);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+d)/m}else{let m=2*Math.sqrt(1+h-n-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+d)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+o*a+s*c-r*l,this._y=s*d+o*l+r*a-n*c,this._z=r*d+o*c+n*l-s*a,this._w=o*d-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),d=Math.atan2(c,a),h=Math.sin((1-t)*d)/c,f=Math.sin(t*d)/c;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),d=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*d,this.y=n+l*d+a*c-r*h,this.z=s+l*h+r*d-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Bl.copy(this).projectOnVector(e),this.sub(Bl)}reflect(e){return this.sub(Bl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bl=new X,yh=new Bn,dn=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,hi):hi.fromBufferAttribute(r,o),hi.applyMatrix4(e.matrixWorld),this.expandByPoint(hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),To.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),To.copy(n.boundingBox)),To.applyMatrix4(e.matrixWorld),this.union(To)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hi),hi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ur),Ao.subVectors(this.max,Ur),nr.subVectors(e.a,Ur),ir.subVectors(e.b,Ur),sr.subVectors(e.c,Ur),Qi.subVectors(ir,nr),es.subVectors(sr,ir),Ms.subVectors(nr,sr);let t=[0,-Qi.z,Qi.y,0,-es.z,es.y,0,-Ms.z,Ms.y,Qi.z,0,-Qi.x,es.z,0,-es.x,Ms.z,0,-Ms.x,-Qi.y,Qi.x,0,-es.y,es.x,0,-Ms.y,Ms.x,0];return!zl(t,nr,ir,sr,Ao)||(t=[1,0,0,0,1,0,0,0,1],!zl(t,nr,ir,sr,Ao))?!1:(Co.crossVectors(Qi,es),t=[Co.x,Co.y,Co.z],zl(t,nr,ir,sr,Ao))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ni=[new X,new X,new X,new X,new X,new X,new X,new X],hi=new X,To=new dn,nr=new X,ir=new X,sr=new X,Qi=new X,es=new X,Ms=new X,Ur=new X,Ao=new X,Co=new X,ws=new X;function zl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ws.fromArray(i,r);let a=s.x*Math.abs(ws.x)+s.y*Math.abs(ws.y)+s.z*Math.abs(ws.z),l=e.dot(ws),c=t.dot(ws),d=n.dot(ws);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}var uf=new dn,kr=new X,Vl=new X,mi=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):uf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;kr.subVectors(e,this.center);let t=kr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(kr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(kr.copy(e.center).add(Vl)),this.expandByPoint(kr.copy(e.center).sub(Vl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Fi=new X,Hl=new X,Ro=new X,ts=new X,Gl=new X,Io=new X,Wl=new X,gr=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fi.copy(this.origin).addScaledVector(this.direction,t),Fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Hl.copy(e).add(t).multiplyScalar(.5),Ro.copy(t).sub(e).normalize(),ts.copy(this.origin).sub(Hl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ro),a=ts.dot(this.direction),l=-ts.dot(Ro),c=ts.lengthSq(),d=Math.abs(1-o*o),h,f,m,u;if(d>0)if(h=o*l-a,f=o*a-l,u=r*d,h>=0)if(f>=-u)if(f<=u){let b=1/d;h*=b,f*=b,m=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*l)+c;else f<=-u?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),m=-h*h+f*(f+2*l)+c):f<=u?(h=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),m=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Hl).addScaledVector(Ro,f),m}intersectSphere(e,t){Fi.subVectors(e.center,this.origin);let n=Fi.dot(this.direction),s=Fi.dot(Fi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),d>=0?(r=(e.min.y-f.y)*d,o=(e.max.y-f.y)*d):(r=(e.max.y-f.y)*d,o=(e.min.y-f.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Fi)!==null}intersectTriangle(e,t,n,s,r){Gl.subVectors(t,e),Io.subVectors(n,e),Wl.crossVectors(Gl,Io);let o=this.direction.dot(Wl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ts.subVectors(this.origin,e);let l=a*this.direction.dot(Io.crossVectors(ts,Io));if(l<0)return null;let c=a*this.direction.dot(Gl.cross(ts));if(c<0||l+c>o)return null;let d=-a*ts.dot(Wl);return d<0?null:this.at(d/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Lt=class i{constructor(e,t,n,s,r,o,a,l,c,d,h,f,m,u,b,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,d,h,f,m,u,b,g)}set(e,t,n,s,r,o,a,l,c,d,h,f,m,u,b,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=d,p[10]=h,p[14]=f,p[3]=m,p[7]=u,p[11]=b,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/rr.setFromMatrixColumn(e,0).length(),r=1/rr.setFromMatrixColumn(e,1).length(),o=1/rr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*d,m=o*h,u=a*d,b=a*h;t[0]=l*d,t[4]=-l*h,t[8]=c,t[1]=m+u*c,t[5]=f-b*c,t[9]=-a*l,t[2]=b-f*c,t[6]=u+m*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*d,m=l*h,u=c*d,b=c*h;t[0]=f+b*a,t[4]=u*a-m,t[8]=o*c,t[1]=o*h,t[5]=o*d,t[9]=-a,t[2]=m*a-u,t[6]=b+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*d,m=l*h,u=c*d,b=c*h;t[0]=f-b*a,t[4]=-o*h,t[8]=u+m*a,t[1]=m+u*a,t[5]=o*d,t[9]=b-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*d,m=o*h,u=a*d,b=a*h;t[0]=l*d,t[4]=u*c-m,t[8]=f*c+b,t[1]=l*h,t[5]=b*c+f,t[9]=m*c-u,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,m=o*c,u=a*l,b=a*c;t[0]=l*d,t[4]=b-f*h,t[8]=u*h+m,t[1]=h,t[5]=o*d,t[9]=-a*d,t[2]=-c*d,t[6]=m*h+u,t[10]=f-b*h}else if(e.order==="XZY"){let f=o*l,m=o*c,u=a*l,b=a*c;t[0]=l*d,t[4]=-h,t[8]=c*d,t[1]=f*h+b,t[5]=o*d,t[9]=m*h-u,t[2]=u*h-m,t[6]=a*d,t[10]=b*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(df,e,ff)}lookAt(e,t,n){let s=this.elements;return Yn.subVectors(e,t),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),ns.crossVectors(n,Yn),ns.lengthSq()===0&&(Math.abs(n.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),ns.crossVectors(n,Yn)),ns.normalize(),Po.crossVectors(Yn,ns),s[0]=ns.x,s[4]=Po.x,s[8]=Yn.x,s[1]=ns.y,s[5]=Po.y,s[9]=Yn.y,s[2]=ns.z,s[6]=Po.z,s[10]=Yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],d=n[1],h=n[5],f=n[9],m=n[13],u=n[2],b=n[6],g=n[10],p=n[14],E=n[3],R=n[7],w=n[11],B=n[15],L=s[0],I=s[4],z=s[8],_=s[12],M=s[1],F=s[5],W=s[9],G=s[13],Z=s[2],oe=s[6],q=s[10],de=s[14],J=s[3],Me=s[7],_e=s[11],Xe=s[15];return r[0]=o*L+a*M+l*Z+c*J,r[4]=o*I+a*F+l*oe+c*Me,r[8]=o*z+a*W+l*q+c*_e,r[12]=o*_+a*G+l*de+c*Xe,r[1]=d*L+h*M+f*Z+m*J,r[5]=d*I+h*F+f*oe+m*Me,r[9]=d*z+h*W+f*q+m*_e,r[13]=d*_+h*G+f*de+m*Xe,r[2]=u*L+b*M+g*Z+p*J,r[6]=u*I+b*F+g*oe+p*Me,r[10]=u*z+b*W+g*q+p*_e,r[14]=u*_+b*G+g*de+p*Xe,r[3]=E*L+R*M+w*Z+B*J,r[7]=E*I+R*F+w*oe+B*Me,r[11]=E*z+R*W+w*q+B*_e,r[15]=E*_+R*G+w*de+B*Xe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],d=e[2],h=e[6],f=e[10],m=e[14],u=e[3],b=e[7],g=e[11],p=e[15];return u*(+r*l*h-s*c*h-r*a*f+n*c*f+s*a*m-n*l*m)+b*(+t*l*m-t*c*f+r*o*f-s*o*m+s*c*d-r*l*d)+g*(+t*c*h-t*a*m-r*o*h+n*o*m+r*a*d-n*c*d)+p*(-s*a*d-t*l*h+t*a*f+s*o*h-n*o*f+n*l*d)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],h=e[9],f=e[10],m=e[11],u=e[12],b=e[13],g=e[14],p=e[15],E=h*g*c-b*f*c+b*l*m-a*g*m-h*l*p+a*f*p,R=u*f*c-d*g*c-u*l*m+o*g*m+d*l*p-o*f*p,w=d*b*c-u*h*c+u*a*m-o*b*m-d*a*p+o*h*p,B=u*h*l-d*b*l-u*a*f+o*b*f+d*a*g-o*h*g,L=t*E+n*R+s*w+r*B;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/L;return e[0]=E*I,e[1]=(b*f*r-h*g*r-b*s*m+n*g*m+h*s*p-n*f*p)*I,e[2]=(a*g*r-b*l*r+b*s*c-n*g*c-a*s*p+n*l*p)*I,e[3]=(h*l*r-a*f*r-h*s*c+n*f*c+a*s*m-n*l*m)*I,e[4]=R*I,e[5]=(d*g*r-u*f*r+u*s*m-t*g*m-d*s*p+t*f*p)*I,e[6]=(u*l*r-o*g*r-u*s*c+t*g*c+o*s*p-t*l*p)*I,e[7]=(o*f*r-d*l*r+d*s*c-t*f*c-o*s*m+t*l*m)*I,e[8]=w*I,e[9]=(u*h*r-d*b*r-u*n*m+t*b*m+d*n*p-t*h*p)*I,e[10]=(o*b*r-u*a*r+u*n*c-t*b*c-o*n*p+t*a*p)*I,e[11]=(d*a*r-o*h*r-d*n*c+t*h*c+o*n*m-t*a*m)*I,e[12]=B*I,e[13]=(d*b*s-u*h*s+u*n*f-t*b*f-d*n*g+t*h*g)*I,e[14]=(u*a*s-o*b*s-u*n*l+t*b*l+o*n*g-t*a*g)*I,e[15]=(o*h*s-d*a*s+d*n*l-t*h*l-o*n*f+t*a*f)*I,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,d=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,d*a+n,d*l-s*o,0,c*l-s*a,d*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,d=o+o,h=a+a,f=r*c,m=r*d,u=r*h,b=o*d,g=o*h,p=a*h,E=l*c,R=l*d,w=l*h,B=n.x,L=n.y,I=n.z;return s[0]=(1-(b+p))*B,s[1]=(m+w)*B,s[2]=(u-R)*B,s[3]=0,s[4]=(m-w)*L,s[5]=(1-(f+p))*L,s[6]=(g+E)*L,s[7]=0,s[8]=(u+R)*I,s[9]=(g-E)*I,s[10]=(1-(f+b))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=rr.set(s[0],s[1],s[2]).length(),o=rr.set(s[4],s[5],s[6]).length(),a=rr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ui.copy(this);let c=1/r,d=1/o,h=1/a;return ui.elements[0]*=c,ui.elements[1]*=c,ui.elements[2]*=c,ui.elements[4]*=d,ui.elements[5]*=d,ui.elements[6]*=d,ui.elements[8]*=h,ui.elements[9]*=h,ui.elements[10]*=h,t.setFromRotationMatrix(ui),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=wi){let l=this.elements,c=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s),m,u;if(a===wi)m=-(o+r)/(o-r),u=-2*o*r/(o-r);else if(a===Hr)m=-o/(o-r),u=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=u,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=wi){let l=this.elements,c=1/(t-e),d=1/(n-s),h=1/(o-r),f=(t+e)*c,m=(n+s)*d,u,b;if(a===wi)u=(o+r)*h,b=-2*h;else if(a===Hr)u=r*h,b=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=b,l[14]=-u,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},rr=new X,ui=new Lt,df=new X(0,0,0),ff=new X(1,1,1),ns=new X,Po=new X,Yn=new X,_h=new Lt,bh=new Bn,gi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],d=s[9],h=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Pt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Pt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _h.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_h,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bh.setFromEuler(this),this.setFromQuaternion(bh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gi.DEFAULT_ORDER="XYZ";var vr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},pf=0,Mh=new X,or=new Bn,Oi=new Lt,Lo=new X,Nr=new X,mf=new X,gf=new Bn,wh=new X(1,0,0),Sh=new X(0,1,0),Eh=new X(0,0,1),Th={type:"added"},vf={type:"removed"},ar={type:"childadded",child:null},Xl={type:"childremoved",child:null},wn=class i extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=Hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new X,t=new gi,n=new Bn,s=new X(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Lt},normalMatrix:{value:new wt}}),this.matrix=new Lt,this.matrixWorld=new Lt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return or.setFromAxisAngle(e,t),this.quaternion.multiply(or),this}rotateOnWorldAxis(e,t){return or.setFromAxisAngle(e,t),this.quaternion.premultiply(or),this}rotateX(e){return this.rotateOnAxis(wh,e)}rotateY(e){return this.rotateOnAxis(Sh,e)}rotateZ(e){return this.rotateOnAxis(Eh,e)}translateOnAxis(e,t){return Mh.copy(e).applyQuaternion(this.quaternion),this.position.add(Mh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wh,e)}translateY(e){return this.translateOnAxis(Sh,e)}translateZ(e){return this.translateOnAxis(Eh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Lo.copy(e):Lo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(Nr,Lo,this.up):Oi.lookAt(Lo,Nr,this.up),this.quaternion.setFromRotationMatrix(Oi),s&&(Oi.extractRotation(s.matrixWorld),or.setFromRotationMatrix(Oi),this.quaternion.premultiply(or.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Th),ar.child=e,this.dispatchEvent(ar),ar.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vf),Xl.child=e,this.dispatchEvent(Xl),Xl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Th),ar.child=e,this.dispatchEvent(ar),ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,e,mf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,gf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),d=o(e.images),h=o(e.shapes),f=o(e.skeletons),m=o(e.animations),u=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),u.length>0&&(n.nodes=u)}return n.object=s,n;function o(a){let l=[];for(let c in a){let d=a[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};wn.DEFAULT_UP=new X(0,1,0);wn.DEFAULT_MATRIX_AUTO_UPDATE=!0;wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var di=new X,Bi=new X,ql=new X,zi=new X,lr=new X,cr=new X,Ah=new X,Yl=new X,$l=new X,Zl=new X,Jl=new Wt,Kl=new Wt,jl=new Wt,Vi=class i{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),di.subVectors(e,t),s.cross(di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){di.subVectors(s,t),Bi.subVectors(n,t),ql.subVectors(e,t);let o=di.dot(di),a=di.dot(Bi),l=di.dot(ql),c=Bi.dot(Bi),d=Bi.dot(ql),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,m=(c*l-a*d)*f,u=(o*d-a*l)*f;return r.set(1-m-u,u,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zi.x),l.addScaledVector(o,zi.y),l.addScaledVector(a,zi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Jl.setScalar(0),Kl.setScalar(0),jl.setScalar(0),Jl.fromBufferAttribute(e,t),Kl.fromBufferAttribute(e,n),jl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Jl,r.x),o.addScaledVector(Kl,r.y),o.addScaledVector(jl,r.z),o}static isFrontFacing(e,t,n,s){return di.subVectors(n,t),Bi.subVectors(e,t),di.cross(Bi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return di.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),di.cross(Bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;lr.subVectors(s,n),cr.subVectors(r,n),Yl.subVectors(e,n);let l=lr.dot(Yl),c=cr.dot(Yl);if(l<=0&&c<=0)return t.copy(n);$l.subVectors(e,s);let d=lr.dot($l),h=cr.dot($l);if(d>=0&&h<=d)return t.copy(s);let f=l*h-d*c;if(f<=0&&l>=0&&d<=0)return o=l/(l-d),t.copy(n).addScaledVector(lr,o);Zl.subVectors(e,r);let m=lr.dot(Zl),u=cr.dot(Zl);if(u>=0&&m<=u)return t.copy(r);let b=m*c-l*u;if(b<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(n).addScaledVector(cr,a);let g=d*u-m*h;if(g<=0&&h-d>=0&&m-u>=0)return Ah.subVectors(r,s),a=(h-d)/(h-d+(m-u)),t.copy(s).addScaledVector(Ah,a);let p=1/(g+b+f);return o=b*p,a=f*p,t.copy(n).addScaledVector(lr,o).addScaledVector(cr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Lu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},is={h:0,s:0,l:0},Do={h:0,s:0,l:0};function Ql(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var mt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Dt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Dt.workingColorSpace){if(e=Lc(e,1),t=Pt(t,0,1),n=Pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ql(o,r,e+1/3),this.g=Ql(o,r,e),this.b=Ql(o,r,e-1/3)}return Dt.toWorkingColorSpace(this,s),this}setStyle(e,t=Mn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mn){let n=Lu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}copyLinearToSRGB(e){return this.r=pr(e.r),this.g=pr(e.g),this.b=pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mn){return Dt.fromWorkingColorSpace(Un.copy(this),e),Math.round(Pt(Un.r*255,0,255))*65536+Math.round(Pt(Un.g*255,0,255))*256+Math.round(Pt(Un.b*255,0,255))}getHexString(e=Mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.fromWorkingColorSpace(Un.copy(this),t);let n=Un.r,s=Un.g,r=Un.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,d=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=d<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=Dt.workingColorSpace){return Dt.fromWorkingColorSpace(Un.copy(this),t),e.r=Un.r,e.g=Un.g,e.b=Un.b,e}getStyle(e=Mn){Dt.fromWorkingColorSpace(Un.copy(this),e);let t=Un.r,n=Un.g,s=Un.b;return e!==Mn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(is),this.setHSL(is.h+e,is.s+t,is.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(is),e.getHSL(Do);let n=Br(is.h,Do.h,t),s=Br(is.s,Do.s,t),r=Br(is.l,Do.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new mt;mt.NAMES=Lu;var xf=0,Si=class extends Wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=Hi(),this.name="",this.type="Material",this.blending=Cs,this.side=Zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ko,this.blendDst=jo,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ps,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ts,this.stencilZFail=Ts,this.stencilZPass=Ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Cs&&(n.blending=this.blending),this.side!==Zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ko&&(n.blendSrc=this.blendSrc),this.blendDst!==jo&&(n.blendDst=this.blendDst),this.blendEquation!==os&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Rs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ps&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ts&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ts&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ts&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},si=class extends Si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var ln=new X,Uo=new It,tn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=na,this.updateRanges=[],this.gpuType=oi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Uo.fromBufferAttribute(this,t),Uo.applyMatrix3(e),this.setXY(t,Uo.x,Uo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix3(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=fi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ht(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=fi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=fi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=fi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=fi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array),s=Ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array),s=Ht(s,this.array),r=Ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==na&&(e.usage=this.usage),e}};var qr=class extends tn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Yr=class extends tn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Qt=class extends tn{constructor(e,t,n){super(new Float32Array(e),t,n)}},yf=0,ei=new Lt,ec=new wn,hr=new X,$n=new dn,Fr=new dn,yn=new X,fn=class i extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=Hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Uc(e)?Yr:qr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new wt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ei.makeRotationFromQuaternion(e),this.applyMatrix4(ei),this}rotateX(e){return ei.makeRotationX(e),this.applyMatrix4(ei),this}rotateY(e){return ei.makeRotationY(e),this.applyMatrix4(ei),this}rotateZ(e){return ei.makeRotationZ(e),this.applyMatrix4(ei),this}translate(e,t,n){return ei.makeTranslation(e,t,n),this.applyMatrix4(ei),this}scale(e,t,n){return ei.makeScale(e,t,n),this.applyMatrix4(ei),this}lookAt(e){return ec.lookAt(e),ec.updateMatrix(),this.applyMatrix4(ec.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hr).negate(),this.translate(hr.x,hr.y,hr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];$n.setFromBufferAttribute(r),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let n=this.boundingSphere.center;if($n.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Fr.setFromBufferAttribute(a),this.morphTargetsRelative?(yn.addVectors($n.min,Fr.min),$n.expandByPoint(yn),yn.addVectors($n.max,Fr.max),$n.expandByPoint(yn)):($n.expandByPoint(Fr.min),$n.expandByPoint(Fr.max))}$n.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)yn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(yn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)yn.fromBufferAttribute(a,c),l&&(hr.fromBufferAttribute(e,c),yn.add(hr)),s=Math.max(s,n.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let z=0;z<n.count;z++)a[z]=new X,l[z]=new X;let c=new X,d=new X,h=new X,f=new It,m=new It,u=new It,b=new X,g=new X;function p(z,_,M){c.fromBufferAttribute(n,z),d.fromBufferAttribute(n,_),h.fromBufferAttribute(n,M),f.fromBufferAttribute(r,z),m.fromBufferAttribute(r,_),u.fromBufferAttribute(r,M),d.sub(c),h.sub(c),m.sub(f),u.sub(f);let F=1/(m.x*u.y-u.x*m.y);isFinite(F)&&(b.copy(d).multiplyScalar(u.y).addScaledVector(h,-m.y).multiplyScalar(F),g.copy(h).multiplyScalar(m.x).addScaledVector(d,-u.x).multiplyScalar(F),a[z].add(b),a[_].add(b),a[M].add(b),l[z].add(g),l[_].add(g),l[M].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let z=0,_=E.length;z<_;++z){let M=E[z],F=M.start,W=M.count;for(let G=F,Z=F+W;G<Z;G+=3)p(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let R=new X,w=new X,B=new X,L=new X;function I(z){B.fromBufferAttribute(s,z),L.copy(B);let _=a[z];R.copy(_),R.sub(B.multiplyScalar(B.dot(_))).normalize(),w.crossVectors(L,_);let F=w.dot(l[z])<0?-1:1;o.setXYZW(z,R.x,R.y,R.z,F)}for(let z=0,_=E.length;z<_;++z){let M=E[z],F=M.start,W=M.count;for(let G=F,Z=F+W;G<Z;G+=3)I(e.getX(G+0)),I(e.getX(G+1)),I(e.getX(G+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new tn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new X,r=new X,o=new X,a=new X,l=new X,c=new X,d=new X,h=new X;if(e)for(let f=0,m=e.count;f<m;f+=3){let u=e.getX(f+0),b=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,u),r.fromBufferAttribute(t,b),o.fromBufferAttribute(t,g),d.subVectors(o,r),h.subVectors(s,r),d.cross(h),a.fromBufferAttribute(n,u),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,g),a.add(d),l.add(d),c.add(d),n.setXYZ(u,a.x,a.y,a.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),d.subVectors(o,r),h.subVectors(s,r),d.cross(h),n.setXYZ(f+0,d.x,d.y,d.z),n.setXYZ(f+1,d.x,d.y,d.z),n.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yn.fromBufferAttribute(e,t),yn.normalize(),e.setXYZ(t,yn.x,yn.y,yn.z)}toNonIndexed(){function e(a,l){let c=a.array,d=a.itemSize,h=a.normalized,f=new c.constructor(l.length*d),m=0,u=0;for(let b=0,g=l.length;b<g;b++){a.isInterleavedBufferAttribute?m=l[b]*a.data.stride+a.offset:m=l[b]*d;for(let p=0;p<d;p++)f[u++]=c[m++]}return new tn(f,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let d=0,h=c.length;d<h;d++){let f=c[d],m=e(f,n);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let h=0,f=c.length;h<f;h++){let m=c[h];d.push(m.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(t))}let r=e.morphAttributes;for(let c in r){let d=[],h=r[c];for(let f=0,m=h.length;f<m;f++)d.push(h[f].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,d=o.length;c<d;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ch=new Lt,Ss=new gr,ko=new mi,Rh=new X,No=new X,Fo=new X,Oo=new X,tc=new X,Bo=new X,Ih=new X,zo=new X,$t=class extends wn{constructor(e=new fn,t=new si){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Bo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let d=a[l],h=r[l];d!==0&&(tc.fromBufferAttribute(h,e),o?Bo.addScaledVector(tc,d):Bo.addScaledVector(tc.sub(t),d))}t.add(Bo)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ko.copy(n.boundingSphere),ko.applyMatrix4(r),Ss.copy(e.ray).recast(e.near),!(ko.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(ko,Rh)===null||Ss.origin.distanceToSquared(Rh)>(e.far-e.near)**2))&&(Ch.copy(r).invert(),Ss.copy(e.ray).applyMatrix4(Ch),!(n.boundingBox!==null&&Ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ss)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let u=0,b=f.length;u<b;u++){let g=f[u],p=o[g.materialIndex],E=Math.max(g.start,m.start),R=Math.min(a.count,Math.min(g.start+g.count,m.start+m.count));for(let w=E,B=R;w<B;w+=3){let L=a.getX(w),I=a.getX(w+1),z=a.getX(w+2);s=Vo(this,p,e,n,c,d,h,L,I,z),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let u=Math.max(0,m.start),b=Math.min(a.count,m.start+m.count);for(let g=u,p=b;g<p;g+=3){let E=a.getX(g),R=a.getX(g+1),w=a.getX(g+2);s=Vo(this,o,e,n,c,d,h,E,R,w),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let u=0,b=f.length;u<b;u++){let g=f[u],p=o[g.materialIndex],E=Math.max(g.start,m.start),R=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let w=E,B=R;w<B;w+=3){let L=w,I=w+1,z=w+2;s=Vo(this,p,e,n,c,d,h,L,I,z),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let u=Math.max(0,m.start),b=Math.min(l.count,m.start+m.count);for(let g=u,p=b;g<p;g+=3){let E=g,R=g+1,w=g+2;s=Vo(this,o,e,n,c,d,h,E,R,w),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function _f(i,e,t,n,s,r,o,a){let l;if(e.side===cn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Zn,a),l===null)return null;zo.copy(a),zo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(zo);return c<t.near||c>t.far?null:{distance:c,point:zo.clone(),object:i}}function Vo(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,No),i.getVertexPosition(l,Fo),i.getVertexPosition(c,Oo);let d=_f(i,e,t,n,No,Fo,Oo,Ih);if(d){let h=new X;Vi.getBarycoord(Ih,No,Fo,Oo,h),s&&(d.uv=Vi.getInterpolatedAttribute(s,a,l,c,h,new It)),r&&(d.uv1=Vi.getInterpolatedAttribute(r,a,l,c,h,new It)),o&&(d.normal=Vi.getInterpolatedAttribute(o,a,l,c,h,new X),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new X,materialIndex:0};Vi.getNormal(No,Fo,Oo,f.normal),d.face=f,d.barycoord=h}return d}var xr=class i extends fn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],d=[],h=[],f=0,m=0;u("z","y","x",-1,-1,n,t,e,o,r,0),u("z","y","x",1,-1,n,t,-e,o,r,1),u("x","z","y",1,1,e,n,t,s,o,2),u("x","z","y",1,-1,e,n,-t,s,o,3),u("x","y","z",1,-1,e,t,n,s,r,4),u("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(d,3)),this.setAttribute("uv",new Qt(h,2));function u(b,g,p,E,R,w,B,L,I,z,_){let M=w/I,F=B/z,W=w/2,G=B/2,Z=L/2,oe=I+1,q=z+1,de=0,J=0,Me=new X;for(let _e=0;_e<q;_e++){let Xe=_e*F-G;for(let $e=0;$e<oe;$e++){let gt=$e*M-W;Me[b]=gt*E,Me[g]=Xe*R,Me[p]=Z,c.push(Me.x,Me.y,Me.z),Me[b]=0,Me[g]=0,Me[p]=L>0?1:-1,d.push(Me.x,Me.y,Me.z),h.push($e/I),h.push(1-_e/z),de+=1}}for(let _e=0;_e<z;_e++)for(let Xe=0;Xe<I;Xe++){let $e=f+Xe+oe*_e,gt=f+Xe+oe*(_e+1),ae=f+(Xe+1)+oe*(_e+1),ye=f+(Xe+1)+oe*_e;l.push($e,gt,ye),l.push(gt,ae,ye),J+=6}a.addGroup(m,J,_),m+=J,f+=de}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Gs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function kn(i){let e={};for(let t=0;t<i.length;t++){let n=Gs(i[t]);for(let s in n)e[s]=n[s]}return e}function bf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function kc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Dt.workingColorSpace}var mo={clone:Gs,merge:kn},Mf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kn=class extends Si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mf,this.fragmentShader=wf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gs(e.uniforms),this.uniformsGroups=bf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},$r=class extends wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Lt,this.projectionMatrix=new Lt,this.projectionMatrixInverse=new Lt,this.coordinateSystem=wi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ss=new X,Ph=new It,Lh=new It,_n=class extends $r{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=mr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mr*2*Math.atan(Math.tan(fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ss.x,ss.y).multiplyScalar(-e/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ss.x,ss.y).multiplyScalar(-e/ss.z)}getViewSize(e,t){return this.getViewBounds(e,Ph,Lh),t.subVectors(Lh,Ph)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ur=-90,dr=1,oa=class extends wn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _n(ur,dr,e,t);s.layers=this.layers,this.add(s);let r=new _n(ur,dr,e,t);r.layers=this.layers,this.add(r);let o=new _n(ur,dr,e,t);o.layers=this.layers,this.add(o);let a=new _n(ur,dr,e,t);a.layers=this.layers,this.add(a);let l=new _n(ur,dr,e,t);l.layers=this.layers,this.add(l);let c=new _n(ur,dr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===wi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,d]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),u=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,s),e.render(t,d),e.setRenderTarget(h,f,m),e.xr.enabled=u,n.texture.needsPMREMUpdate=!0}},Zr=class extends Jn{constructor(e,t,n,s,r,o,a,l,c,d){e=e!==void 0?e:[],t=t!==void 0?t:Os,super(e,t,n,s,r,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},aa=class extends ii{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Zr(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:pi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xr(5,5,5),r=new Kn({name:"CubemapFromEquirect",uniforms:Gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:qi});r.uniforms.tEquirect.value=t;let o=new $t(s,r),a=t.minFilter;return t.minFilter===fs&&(t.minFilter=pi),new oa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}};var as=class extends wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},la=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=na,this.updateRanges=[],this.version=0,this.uuid=Hi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},On=new X,vi=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)On.fromBufferAttribute(this,t),On.applyMatrix4(e),this.setXYZ(t,On.x,On.y,On.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)On.fromBufferAttribute(this,t),On.applyNormalMatrix(e),this.setXYZ(t,On.x,On.y,On.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)On.fromBufferAttribute(this,t),On.transformDirection(e),this.setXYZ(t,On.x,On.y,On.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=fi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ht(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ht(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=fi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=fi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=fi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=fi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array),s=Ht(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array),s=Ht(s,this.array),r=Ht(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new tn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var nc=new X,Sf=new X,Ef=new wt,Wn=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=nc.subVectors(n,t).cross(Sf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(nc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ef.getNormalMatrix(e),s=this.coplanarPoint(nc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Es=new mi,Ho=new X,yr=class{constructor(e=new Wn,t=new Wn,n=new Wn,s=new Wn,r=new Wn,o=new Wn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wi){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],d=s[5],h=s[6],f=s[7],m=s[8],u=s[9],b=s[10],g=s[11],p=s[12],E=s[13],R=s[14],w=s[15];if(n[0].setComponents(l-r,f-c,g-m,w-p).normalize(),n[1].setComponents(l+r,f+c,g+m,w+p).normalize(),n[2].setComponents(l+o,f+d,g+u,w+E).normalize(),n[3].setComponents(l-o,f-d,g-u,w-E).normalize(),n[4].setComponents(l-a,f-h,g-b,w-R).normalize(),t===wi)n[5].setComponents(l+a,f+h,g+b,w+R).normalize();else if(t===Hr)n[5].setComponents(a,h,b,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(e){return Es.center.set(0,0,0),Es.radius=.7071067811865476,Es.applyMatrix4(e.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ho.x=s.normal.x>0?e.max.x:e.min.x,Ho.y=s.normal.y>0?e.max.y:e.min.y,Ho.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ho)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var _r=class extends Si{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ca=new X,ha=new X,Dh=new Lt,Or=new gr,Go=new mi,ic=new X,Uh=new X,ua=class extends wn{constructor(e=new fn,t=new _r){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ca.fromBufferAttribute(t,s-1),ha.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ca.distanceTo(ha);e.setAttribute("lineDistance",new Qt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Go.copy(n.boundingSphere),Go.applyMatrix4(s),Go.radius+=r,e.ray.intersectsSphere(Go)===!1)return;Dh.copy(s).invert(),Or.copy(e.ray).applyMatrix4(Dh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,d=n.index,f=n.attributes.position;if(d!==null){let m=Math.max(0,o.start),u=Math.min(d.count,o.start+o.count);for(let b=m,g=u-1;b<g;b+=c){let p=d.getX(b),E=d.getX(b+1),R=Wo(this,e,Or,l,p,E);R&&t.push(R)}if(this.isLineLoop){let b=d.getX(u-1),g=d.getX(m),p=Wo(this,e,Or,l,b,g);p&&t.push(p)}}else{let m=Math.max(0,o.start),u=Math.min(f.count,o.start+o.count);for(let b=m,g=u-1;b<g;b+=c){let p=Wo(this,e,Or,l,b,b+1);p&&t.push(p)}if(this.isLineLoop){let b=Wo(this,e,Or,l,u-1,m);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Wo(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(ca.fromBufferAttribute(o,s),ha.fromBufferAttribute(o,r),t.distanceSqToSegment(ca,ha,ic,Uh)>n)return;ic.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ic);if(!(l<e.near||l>e.far))return{distance:l,point:Uh.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var kh=new X,Nh=new X,Jr=class extends ua{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)kh.fromBufferAttribute(t,s),Nh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+kh.distanceTo(Nh);e.setAttribute("lineDistance",new Qt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var bn=class extends wn{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Kr=class extends Jn{constructor(e,t,n,s,r,o,a,l,c,d=As){if(d!==As&&d!==Is)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===As&&(n=ps),n===void 0&&d===Is&&(n=zs),super(null,s,r,o,a,l,d,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:ti,this.minFilter=l!==void 0?l:ti,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var Xo=new X,qo=new X,sc=new X,Yo=new Vi,Ls=class extends fn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(fr*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],d=["a","b","c"],h=new Array(3),f={},m=[];for(let u=0;u<l;u+=3){o?(c[0]=o.getX(u),c[1]=o.getX(u+1),c[2]=o.getX(u+2)):(c[0]=u,c[1]=u+1,c[2]=u+2);let{a:b,b:g,c:p}=Yo;if(b.fromBufferAttribute(a,c[0]),g.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),Yo.getNormal(sc),h[0]=`${Math.round(b.x*s)},${Math.round(b.y*s)},${Math.round(b.z*s)}`,h[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,h[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let E=0;E<3;E++){let R=(E+1)%3,w=h[E],B=h[R],L=Yo[d[E]],I=Yo[d[R]],z=`${w}_${B}`,_=`${B}_${w}`;_ in f&&f[_]?(sc.dot(f[_].normal)<=r&&(m.push(L.x,L.y,L.z),m.push(I.x,I.y,I.z)),f[_]=null):z in f||(f[z]={index0:c[E],index1:c[R],normal:sc.clone()})}}for(let u in f)if(f[u]){let{index0:b,index1:g}=f[u];Xo.fromBufferAttribute(a,b),qo.fromBufferAttribute(a,g),m.push(Xo.x,Xo.y,Xo.z),m.push(qo.x,qo.y,qo.z)}this.setAttribute("position",new Qt(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var xi=class i extends fn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,d=l+1,h=e/a,f=t/l,m=[],u=[],b=[],g=[];for(let p=0;p<d;p++){let E=p*f-o;for(let R=0;R<c;R++){let w=R*h-r;u.push(w,-E,0),b.push(0,0,1),g.push(R/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let E=0;E<a;E++){let R=E+c*p,w=E+c*(p+1),B=E+1+c*(p+1),L=E+1+c*p;m.push(R,w,L),m.push(w,B,L)}this.setIndex(m),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(b,3)),this.setAttribute("uv",new Qt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ds=class i extends fn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,d=[],h=new X,f=new X,m=[],u=[],b=[],g=[];for(let p=0;p<=n;p++){let E=[],R=p/n,w=0;p===0&&o===0?w=.5/t:p===n&&l===Math.PI&&(w=-.5/t);for(let B=0;B<=t;B++){let L=B/t;h.x=-e*Math.cos(s+L*r)*Math.sin(o+R*a),h.y=e*Math.cos(o+R*a),h.z=e*Math.sin(s+L*r)*Math.sin(o+R*a),u.push(h.x,h.y,h.z),f.copy(h).normalize(),b.push(f.x,f.y,f.z),g.push(L+w,1-R),E.push(c++)}d.push(E)}for(let p=0;p<n;p++)for(let E=0;E<t;E++){let R=d[p][E+1],w=d[p][E],B=d[p+1][E],L=d[p+1][E+1];(p!==0||o>0)&&m.push(R,w,L),(p!==n-1||l<Math.PI)&&m.push(w,B,L)}this.setIndex(m),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(b,3)),this.setAttribute("uv",new Qt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var jr=class extends fn{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,s=new X,r=new X;if(e.index!==null){let o=e.attributes.position,a=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,d=l.length;c<d;++c){let h=l[c],f=h.start,m=h.count;for(let u=f,b=f+m;u<b;u+=3)for(let g=0;g<3;g++){let p=a.getX(u+g),E=a.getX(u+(g+1)%3);s.fromBufferAttribute(o,p),r.fromBufferAttribute(o,E),Fh(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{let o=e.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let d=3*a+c,h=3*a+(c+1)%3;s.fromBufferAttribute(o,d),r.fromBufferAttribute(o,h),Fh(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Qt(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Fh(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)===!0||t.has(s)===!0?!1:(t.add(n),t.add(s),!0)}var ls=class extends Si{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dl,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Us=class extends ls{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new It(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Pt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new mt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new mt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new mt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Qr=class extends Si{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dl,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};var br=class extends Si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},da=class extends Si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function $o(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Tf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ks=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fa=class extends ks{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:oc,endingEnd:oc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ac:r=e,a=2*t-n;break;case lc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ac:o=e,l=2*n-t;break;case lc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,d=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,m=this._weightNext,u=(n-t)/(s-t),b=u*u,g=b*u,p=-f*g+2*f*b-f*u,E=(1+f)*g+(-1.5-2*f)*b+(-.5+f)*u+1,R=(-1-m)*g+(1.5+m)*b+.5*u,w=m*g-m*b;for(let B=0;B!==a;++B)r[B]=p*o[d+B]+E*o[c+B]+R*o[l+B]+w*o[h+B];return r}},pa=class extends ks{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=(n-t)/(s-t),h=1-d;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*d;return r}},ma=class extends ks{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ri=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$o(t,this.TimeBufferType),this.values=$o(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:$o(e.times,Array),values:$o(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ma(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case zr:t=this.InterpolantFactoryMethodDiscrete;break;case ta:t=this.InterpolantFactoryMethodLinear;break;case Jo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zr;case this.InterpolantFactoryMethodLinear:return ta;case this.InterpolantFactoryMethodSmooth:return Jo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Tf(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Jo,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],d=e[a+1];if(c!==d&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,f=h-n,m=h+n;for(let u=0;u!==n;++u){let b=t[h+u];if(b!==t[f+u]||b!==t[m+u]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let m=0;m!==n;++m)t[f+m]=t[h+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=ta;var cs=class extends ri{constructor(e,t,n){super(e,t,n)}};cs.prototype.ValueTypeName="bool";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=zr;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var ga=class extends ri{};ga.prototype.ValueTypeName="color";var va=class extends ri{};va.prototype.ValueTypeName="number";var xa=class extends ks{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let d=c+a;c!==d;c+=4)Bn.slerpFlat(r,0,o,c-a,o,c,l);return r}},eo=class extends ri{InterpolantFactoryMethodLinear(e){return new xa(this.times,this.values,this.getValueSize(),e)}};eo.prototype.ValueTypeName="quaternion";eo.prototype.InterpolantFactoryMethodSmooth=void 0;var hs=class extends ri{constructor(e,t,n){super(e,t,n)}};hs.prototype.ValueTypeName="string";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=zr;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var ya=class extends ri{};ya.prototype.ValueTypeName="vector";var _a=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(d){a++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,h){return c.push(d,h),this},this.removeHandler=function(d){let h=c.indexOf(d);return h!==-1&&c.splice(h,2),this},this.getHandler=function(d){for(let h=0,f=c.length;h<f;h+=2){let m=c[h],u=c[h+1];if(m.global&&(m.lastIndex=0),m.test(d))return u}return null}}},Du=new _a,ba=class{constructor(e){this.manager=e!==void 0?e:Du,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ba.DEFAULT_MATERIAL_NAME="__DEFAULT";var to=class extends wn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new mt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ns=class extends to{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new mt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},rc=new Lt,Oh=new X,Bh=new X,cc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.map=null,this.mapPass=null,this.matrix=new Lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yr,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new Wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Oh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Oh),Bh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bh),t.updateMatrixWorld(),rc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(rc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Xi=class extends $r{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},hc=class extends cc{constructor(){super(new Xi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},us=class extends to{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.target=new wn,this.shadow=new hc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var no=class extends fn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Ma=class extends _n{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var Nc="\\[\\]\\.:\\/",Af=new RegExp("["+Nc+"]","g"),Fc="[^"+Nc+"]",Cf="[^"+Nc.replace("\\.","")+"]",Rf=/((?:WC+[\/:])*)/.source.replace("WC",Fc),If=/(WCOD+)?/.source.replace("WCOD",Cf),Pf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fc),Lf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fc),Df=new RegExp("^"+Rf+If+Pf+Lf+"$"),Uf=["material","materials","bones","map"],uc=class{constructor(e,t,n){let s=n||Zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Zt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Af,"")}static parseTrackName(e){let t=Df.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Uf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Zt.Composite=uc;Zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Zt.prototype.GetterByBindingType=[Zt.prototype._getValue_direct,Zt.prototype._getValue_array,Zt.prototype._getValue_arrayElement,Zt.prototype._getValue_toArray];Zt.prototype.SetterByBindingTypeAndVersioning=[[Zt.prototype._setValue_direct,Zt.prototype._setValue_direct_setNeedsUpdate,Zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_array,Zt.prototype._setValue_array_setNeedsUpdate,Zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_arrayElement,Zt.prototype._setValue_arrayElement_setNeedsUpdate,Zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_fromArray,Zt.prototype._setValue_fromArray_setNeedsUpdate,Zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $0=new Float32Array(1);var ds=class extends la{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var zh=new Lt,Fs=class{constructor(e,t,n=0,s=1/0){this.ray=new gr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new vr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return zh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(zh),this}intersectObject(e,t=!0,n=[]){return dc(e,this,n,t),n.sort(Vh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)dc(e[s],this,n,t);return n.sort(Vh),n}};function Vh(i,e){return i.distance-e.distance}function dc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)dc(r[o],e,t,!0)}}var Hh=new X,Zo=new X,io=class{constructor(e=new X,t=new X){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Hh.subVectors(e,this.start),Zo.subVectors(this.end,this.start);let n=Zo.dot(Zo),r=Zo.dot(Hh)/n;return t&&(r=Pt(r,0,1)),r}closestPointToPoint(e,t,n){let s=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(s).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function Oc(i,e,t,n){let s=kf(n);switch(t){case wc:return i*e;case Ec:return i*e;case Tc:return i*e*2;case Ac:return i*e/s.components*s.byteLength;case Fa:return i*e/s.components*s.byteLength;case Cc:return i*e*2/s.components*s.byteLength;case Oa:return i*e*2/s.components*s.byteLength;case Sc:return i*e*3/s.components*s.byteLength;case ai:return i*e*4/s.components*s.byteLength;case Ba:return i*e*4/s.components*s.byteLength;case oo:case ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case lo:case co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Va:case Ga:return Math.max(i,16)*Math.max(e,8)/4;case za:case Ha:return Math.max(i,8)*Math.max(e,8)/2;case Wa:case Xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $a:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Za:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ja:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ka:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ja:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Qa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case el:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case tl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case nl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case il:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case sl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case rl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ol:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ho:case al:case ll:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Rc:case cl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case hl:case ul:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function kf(i){switch(i){case Ti:case _c:return{byteLength:1,components:1};case Sr:case bc:case Er:return{byteLength:2,components:1};case ka:case Na:return{byteLength:2,components:4};case ps:case Ua:case oi:return{byteLength:4,components:1};case Mc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wa);function id(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Nf(i){let e=new WeakMap;function t(a,l){let c=a.array,d=a.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,d),a.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let d=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,d);else{h.sort((m,u)=>m.start-u.start);let f=0;for(let m=1;m<h.length;m++){let u=h[f],b=h[m];b.start<=u.start+u.count+1?u.count=Math.max(u.count,b.start+b.count-u.start):(++f,h[f]=b)}h.length=f+1;for(let m=0,u=h.length;m<u;m++){let b=h[m];i.bufferSubData(c,b.start*d.BYTES_PER_ELEMENT,d,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let d=e.get(a);(!d||d.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Ff=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Of=`#ifdef USE_ALPHAHASH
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
#endif`,Bf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gf=`#ifdef USE_AOMAP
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
#endif`,Wf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xf=`#ifdef USE_BATCHING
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
#endif`,qf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$f=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jf=`#ifdef USE_IRIDESCENCE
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
#endif`,Kf=`#ifdef USE_BUMPMAP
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
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,np=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ip=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,sp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,rp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,op=`#define PI 3.141592653589793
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
} // validated`,ap=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,lp=`vec3 transformedNormal = objectNormal;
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
#endif`,cp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,up=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fp="gl_FragColor = linearToOutputTexel( gl_FragColor );",pp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mp=`#ifdef USE_ENVMAP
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
#endif`,gp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vp=`#ifdef USE_ENVMAP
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
#endif`,xp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yp=`#ifdef USE_ENVMAP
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
#endif`,_p=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sp=`#ifdef USE_GRADIENTMAP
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
}`,Ep=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cp=`uniform bool receiveShadow;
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
#endif`,Rp=`#ifdef USE_ENVMAP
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
#endif`,Ip=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Up=`PhysicalMaterial material;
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
#endif`,kp=`struct PhysicalMaterial {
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
}`,Np=`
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
#endif`,Fp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Op=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qp=`#if defined( USE_POINTS_UV )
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
#endif`,Yp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$p=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jp=`#ifdef USE_MORPHTARGETS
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
#endif`,Qp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,em=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,rm=`#ifdef USE_NORMALMAP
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
#endif`,om=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,am=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,um=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ym=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_m=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bm=`float getShadowMask() {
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
}`,Mm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wm=`#ifdef USE_SKINNING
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
#endif`,Sm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Em=`#ifdef USE_SKINNING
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
#endif`,Tm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Am=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Im=`#ifdef USE_TRANSMISSION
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
#endif`,Pm=`#ifdef USE_TRANSMISSION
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
#endif`,Lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,km=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Nm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fm=`uniform sampler2D t2D;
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
}`,Om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hm=`#include <common>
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
}`,Gm=`#if DEPTH_PACKING == 3200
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
}`,Wm=`#define DISTANCE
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
}`,Xm=`#define DISTANCE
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
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ym=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$m=`uniform float scale;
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
}`,Zm=`uniform vec3 diffuse;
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
}`,Jm=`#include <common>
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
}`,Km=`uniform vec3 diffuse;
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
}`,jm=`#define LAMBERT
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
}`,Qm=`#define LAMBERT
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
}`,eg=`#define MATCAP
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
}`,tg=`#define MATCAP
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
}`,ng=`#define NORMAL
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
}`,ig=`#define NORMAL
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
}`,sg=`#define PHONG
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
}`,rg=`#define PHONG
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
}`,og=`#define STANDARD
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
}`,ag=`#define STANDARD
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
}`,lg=`#define TOON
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
}`,cg=`#define TOON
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
}`,hg=`uniform float size;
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
}`,ug=`uniform vec3 diffuse;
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
}`,dg=`#include <common>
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
}`,fg=`uniform vec3 color;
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
}`,pg=`uniform float rotation;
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
}`,mg=`uniform vec3 diffuse;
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
}`,At={alphahash_fragment:Ff,alphahash_pars_fragment:Of,alphamap_fragment:Bf,alphamap_pars_fragment:zf,alphatest_fragment:Vf,alphatest_pars_fragment:Hf,aomap_fragment:Gf,aomap_pars_fragment:Wf,batching_pars_vertex:Xf,batching_vertex:qf,begin_vertex:Yf,beginnormal_vertex:$f,bsdfs:Zf,iridescence_fragment:Jf,bumpmap_pars_fragment:Kf,clipping_planes_fragment:jf,clipping_planes_pars_fragment:Qf,clipping_planes_pars_vertex:ep,clipping_planes_vertex:tp,color_fragment:np,color_pars_fragment:ip,color_pars_vertex:sp,color_vertex:rp,common:op,cube_uv_reflection_fragment:ap,defaultnormal_vertex:lp,displacementmap_pars_vertex:cp,displacementmap_vertex:hp,emissivemap_fragment:up,emissivemap_pars_fragment:dp,colorspace_fragment:fp,colorspace_pars_fragment:pp,envmap_fragment:mp,envmap_common_pars_fragment:gp,envmap_pars_fragment:vp,envmap_pars_vertex:xp,envmap_physical_pars_fragment:Rp,envmap_vertex:yp,fog_vertex:_p,fog_pars_vertex:bp,fog_fragment:Mp,fog_pars_fragment:wp,gradientmap_pars_fragment:Sp,lightmap_pars_fragment:Ep,lights_lambert_fragment:Tp,lights_lambert_pars_fragment:Ap,lights_pars_begin:Cp,lights_toon_fragment:Ip,lights_toon_pars_fragment:Pp,lights_phong_fragment:Lp,lights_phong_pars_fragment:Dp,lights_physical_fragment:Up,lights_physical_pars_fragment:kp,lights_fragment_begin:Np,lights_fragment_maps:Fp,lights_fragment_end:Op,logdepthbuf_fragment:Bp,logdepthbuf_pars_fragment:zp,logdepthbuf_pars_vertex:Vp,logdepthbuf_vertex:Hp,map_fragment:Gp,map_pars_fragment:Wp,map_particle_fragment:Xp,map_particle_pars_fragment:qp,metalnessmap_fragment:Yp,metalnessmap_pars_fragment:$p,morphinstance_vertex:Zp,morphcolor_vertex:Jp,morphnormal_vertex:Kp,morphtarget_pars_vertex:jp,morphtarget_vertex:Qp,normal_fragment_begin:em,normal_fragment_maps:tm,normal_pars_fragment:nm,normal_pars_vertex:im,normal_vertex:sm,normalmap_pars_fragment:rm,clearcoat_normal_fragment_begin:om,clearcoat_normal_fragment_maps:am,clearcoat_pars_fragment:lm,iridescence_pars_fragment:cm,opaque_fragment:hm,packing:um,premultiplied_alpha_fragment:dm,project_vertex:fm,dithering_fragment:pm,dithering_pars_fragment:mm,roughnessmap_fragment:gm,roughnessmap_pars_fragment:vm,shadowmap_pars_fragment:xm,shadowmap_pars_vertex:ym,shadowmap_vertex:_m,shadowmask_pars_fragment:bm,skinbase_vertex:Mm,skinning_pars_vertex:wm,skinning_vertex:Sm,skinnormal_vertex:Em,specularmap_fragment:Tm,specularmap_pars_fragment:Am,tonemapping_fragment:Cm,tonemapping_pars_fragment:Rm,transmission_fragment:Im,transmission_pars_fragment:Pm,uv_pars_fragment:Lm,uv_pars_vertex:Dm,uv_vertex:Um,worldpos_vertex:km,background_vert:Nm,background_frag:Fm,backgroundCube_vert:Om,backgroundCube_frag:Bm,cube_vert:zm,cube_frag:Vm,depth_vert:Hm,depth_frag:Gm,distanceRGBA_vert:Wm,distanceRGBA_frag:Xm,equirect_vert:qm,equirect_frag:Ym,linedashed_vert:$m,linedashed_frag:Zm,meshbasic_vert:Jm,meshbasic_frag:Km,meshlambert_vert:jm,meshlambert_frag:Qm,meshmatcap_vert:eg,meshmatcap_frag:tg,meshnormal_vert:ng,meshnormal_frag:ig,meshphong_vert:sg,meshphong_frag:rg,meshphysical_vert:og,meshphysical_frag:ag,meshtoon_vert:lg,meshtoon_frag:cg,points_vert:hg,points_frag:ug,shadow_vert:dg,shadow_frag:fg,sprite_vert:pg,sprite_frag:mg},Ne={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new wt}},envmap:{envMap:{value:null},envMapRotation:{value:new wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new wt},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0},uvTransform:{value:new wt}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}}},zn={basic:{uniforms:kn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:At.meshbasic_vert,fragmentShader:At.meshbasic_frag},lambert:{uniforms:kn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new mt(0)}}]),vertexShader:At.meshlambert_vert,fragmentShader:At.meshlambert_frag},phong:{uniforms:kn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30}}]),vertexShader:At.meshphong_vert,fragmentShader:At.meshphong_frag},standard:{uniforms:kn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:At.meshphysical_vert,fragmentShader:At.meshphysical_frag},toon:{uniforms:kn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new mt(0)}}]),vertexShader:At.meshtoon_vert,fragmentShader:At.meshtoon_frag},matcap:{uniforms:kn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:At.meshmatcap_vert,fragmentShader:At.meshmatcap_frag},points:{uniforms:kn([Ne.points,Ne.fog]),vertexShader:At.points_vert,fragmentShader:At.points_frag},dashed:{uniforms:kn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:At.linedashed_vert,fragmentShader:At.linedashed_frag},depth:{uniforms:kn([Ne.common,Ne.displacementmap]),vertexShader:At.depth_vert,fragmentShader:At.depth_frag},normal:{uniforms:kn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:At.meshnormal_vert,fragmentShader:At.meshnormal_frag},sprite:{uniforms:kn([Ne.sprite,Ne.fog]),vertexShader:At.sprite_vert,fragmentShader:At.sprite_frag},background:{uniforms:{uvTransform:{value:new wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:At.background_vert,fragmentShader:At.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new wt}},vertexShader:At.backgroundCube_vert,fragmentShader:At.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:At.cube_vert,fragmentShader:At.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:At.equirect_vert,fragmentShader:At.equirect_frag},distanceRGBA:{uniforms:kn([Ne.common,Ne.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:At.distanceRGBA_vert,fragmentShader:At.distanceRGBA_frag},shadow:{uniforms:kn([Ne.lights,Ne.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:At.shadow_vert,fragmentShader:At.shadow_frag}};zn.physical={uniforms:kn([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new wt},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new wt},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new wt},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new wt},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new wt},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new wt}}]),vertexShader:At.meshphysical_vert,fragmentShader:At.meshphysical_frag};var fl={r:0,b:0,g:0},Ws=new gi,gg=new Lt;function vg(i,e,t,n,s,r,o){let a=new mt(0),l=r===!0?0:1,c,d,h=null,f=0,m=null;function u(R){let w=R.isScene===!0?R.background:null;return w&&w.isTexture&&(w=(R.backgroundBlurriness>0?t:e).get(w)),w}function b(R){let w=!1,B=u(R);B===null?p(a,l):B&&B.isColor&&(p(B,1),w=!0);let L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(R,w){let B=u(w);B&&(B.isCubeTexture||B.mapping===so)?(d===void 0&&(d=new $t(new xr(1,1,1),new Kn({name:"BackgroundCubeMaterial",uniforms:Gs(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(L,I,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),Ws.copy(w.backgroundRotation),Ws.x*=-1,Ws.y*=-1,Ws.z*=-1,B.isCubeTexture&&B.isRenderTargetTexture===!1&&(Ws.y*=-1,Ws.z*=-1),d.material.uniforms.envMap.value=B,d.material.uniforms.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(gg.makeRotationFromEuler(Ws)),d.material.toneMapped=Dt.getTransfer(B.colorSpace)!==Gt,(h!==B||f!==B.version||m!==i.toneMapping)&&(d.material.needsUpdate=!0,h=B,f=B.version,m=i.toneMapping),d.layers.enableAll(),R.unshift(d,d.geometry,d.material,0,0,null)):B&&B.isTexture&&(c===void 0&&(c=new $t(new xi(2,2),new Kn({name:"BackgroundMaterial",uniforms:Gs(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=B,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=Dt.getTransfer(B.colorSpace)!==Gt,B.matrixAutoUpdate===!0&&B.updateMatrix(),c.material.uniforms.uvTransform.value.copy(B.matrix),(h!==B||f!==B.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,h=B,f=B.version,m=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null))}function p(R,w){R.getRGB(fl,kc(i)),n.buffers.color.setClear(fl.r,fl.g,fl.b,w,o)}function E(){d!==void 0&&(d.geometry.dispose(),d.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(R,w=1){a.set(R),l=w,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(R){l=R,p(a,l)},render:b,addToRenderList:g,dispose:E}}function xg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(M,F,W,G,Z){let oe=!1,q=h(G,W,F);r!==q&&(r=q,c(r.object)),oe=m(M,G,W,Z),oe&&u(M,G,W,Z),Z!==null&&e.update(Z,i.ELEMENT_ARRAY_BUFFER),(oe||o)&&(o=!1,w(M,F,W,G),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function d(M){return i.deleteVertexArray(M)}function h(M,F,W){let G=W.wireframe===!0,Z=n[M.id];Z===void 0&&(Z={},n[M.id]=Z);let oe=Z[F.id];oe===void 0&&(oe={},Z[F.id]=oe);let q=oe[G];return q===void 0&&(q=f(l()),oe[G]=q),q}function f(M){let F=[],W=[],G=[];for(let Z=0;Z<t;Z++)F[Z]=0,W[Z]=0,G[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:W,attributeDivisors:G,object:M,attributes:{},index:null}}function m(M,F,W,G){let Z=r.attributes,oe=F.attributes,q=0,de=W.getAttributes();for(let J in de)if(de[J].location>=0){let _e=Z[J],Xe=oe[J];if(Xe===void 0&&(J==="instanceMatrix"&&M.instanceMatrix&&(Xe=M.instanceMatrix),J==="instanceColor"&&M.instanceColor&&(Xe=M.instanceColor)),_e===void 0||_e.attribute!==Xe||Xe&&_e.data!==Xe.data)return!0;q++}return r.attributesNum!==q||r.index!==G}function u(M,F,W,G){let Z={},oe=F.attributes,q=0,de=W.getAttributes();for(let J in de)if(de[J].location>=0){let _e=oe[J];_e===void 0&&(J==="instanceMatrix"&&M.instanceMatrix&&(_e=M.instanceMatrix),J==="instanceColor"&&M.instanceColor&&(_e=M.instanceColor));let Xe={};Xe.attribute=_e,_e&&_e.data&&(Xe.data=_e.data),Z[J]=Xe,q++}r.attributes=Z,r.attributesNum=q,r.index=G}function b(){let M=r.newAttributes;for(let F=0,W=M.length;F<W;F++)M[F]=0}function g(M){p(M,0)}function p(M,F){let W=r.newAttributes,G=r.enabledAttributes,Z=r.attributeDivisors;W[M]=1,G[M]===0&&(i.enableVertexAttribArray(M),G[M]=1),Z[M]!==F&&(i.vertexAttribDivisor(M,F),Z[M]=F)}function E(){let M=r.newAttributes,F=r.enabledAttributes;for(let W=0,G=F.length;W<G;W++)F[W]!==M[W]&&(i.disableVertexAttribArray(W),F[W]=0)}function R(M,F,W,G,Z,oe,q){q===!0?i.vertexAttribIPointer(M,F,W,Z,oe):i.vertexAttribPointer(M,F,W,G,Z,oe)}function w(M,F,W,G){b();let Z=G.attributes,oe=W.getAttributes(),q=F.defaultAttributeValues;for(let de in oe){let J=oe[de];if(J.location>=0){let Me=Z[de];if(Me===void 0&&(de==="instanceMatrix"&&M.instanceMatrix&&(Me=M.instanceMatrix),de==="instanceColor"&&M.instanceColor&&(Me=M.instanceColor)),Me!==void 0){let _e=Me.normalized,Xe=Me.itemSize,$e=e.get(Me);if($e===void 0)continue;let gt=$e.buffer,ae=$e.type,ye=$e.bytesPerElement,Ce=ae===i.INT||ae===i.UNSIGNED_INT||Me.gpuType===Ua;if(Me.isInterleavedBufferAttribute){let Ee=Me.data,re=Ee.stride,ve=Me.offset;if(Ee.isInstancedInterleavedBuffer){for(let Ye=0;Ye<J.locationSize;Ye++)p(J.location+Ye,Ee.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Ee.meshPerAttribute*Ee.count)}else for(let Ye=0;Ye<J.locationSize;Ye++)g(J.location+Ye);i.bindBuffer(i.ARRAY_BUFFER,gt);for(let Ye=0;Ye<J.locationSize;Ye++)R(J.location+Ye,Xe/J.locationSize,ae,_e,re*ye,(ve+Xe/J.locationSize*Ye)*ye,Ce)}else{if(Me.isInstancedBufferAttribute){for(let Ee=0;Ee<J.locationSize;Ee++)p(J.location+Ee,Me.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let Ee=0;Ee<J.locationSize;Ee++)g(J.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,gt);for(let Ee=0;Ee<J.locationSize;Ee++)R(J.location+Ee,Xe/J.locationSize,ae,_e,Xe*ye,Xe/J.locationSize*Ee*ye,Ce)}}else if(q!==void 0){let _e=q[de];if(_e!==void 0)switch(_e.length){case 2:i.vertexAttrib2fv(J.location,_e);break;case 3:i.vertexAttrib3fv(J.location,_e);break;case 4:i.vertexAttrib4fv(J.location,_e);break;default:i.vertexAttrib1fv(J.location,_e)}}}}E()}function B(){z();for(let M in n){let F=n[M];for(let W in F){let G=F[W];for(let Z in G)d(G[Z].object),delete G[Z];delete F[W]}delete n[M]}}function L(M){if(n[M.id]===void 0)return;let F=n[M.id];for(let W in F){let G=F[W];for(let Z in G)d(G[Z].object),delete G[Z];delete F[W]}delete n[M.id]}function I(M){for(let F in n){let W=n[F];if(W[M.id]===void 0)continue;let G=W[M.id];for(let Z in G)d(G[Z].object),delete G[Z];delete W[M.id]}}function z(){_(),o=!0,r!==s&&(r=s,c(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:z,resetDefaultState:_,dispose:B,releaseStatesOfGeometry:L,releaseStatesOfProgram:I,initAttributes:b,enableAttribute:g,disableUnusedAttributes:E}}function yg(i,e,t){let n;function s(c){n=c}function r(c,d){i.drawArrays(n,c,d),t.update(d,n,1)}function o(c,d,h){h!==0&&(i.drawArraysInstanced(n,c,d,h),t.update(d,n,h))}function a(c,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,h);let m=0;for(let u=0;u<h;u++)m+=d[u];t.update(m,n,1)}function l(c,d,h,f){if(h===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<c.length;u++)o(c[u],d[u],f[u]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,d,0,f,0,h);let u=0;for(let b=0;b<h;b++)u+=d[b]*f[b];t.update(u,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function _g(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==ai&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let z=I===Er&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==Ti&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==oi&&!z)}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),B=u>0,L=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:u,maxTextureSize:b,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:E,maxVaryings:R,maxFragmentUniforms:w,vertexTextures:B,maxSamples:L}}function bg(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Wn,a=new wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let m=h.length!==0||f||n!==0||s;return s=f,n=h.length,m},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=d(h,f,0)},this.setState=function(h,f,m){let u=h.clippingPlanes,b=h.clipIntersection,g=h.clipShadows,p=i.get(h);if(!s||u===null||u.length===0||r&&!g)r?d(null):c();else{let E=r?0:n,R=E*4,w=p.clippingState||null;l.value=w,w=d(u,f,R,m);for(let B=0;B!==R;++B)w[B]=t[B];p.clippingState=w,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(h,f,m,u){let b=h!==null?h.length:0,g=null;if(b!==0){if(g=l.value,u!==!0||g===null){let p=m+b*4,E=f.matrixWorldInverse;a.getNormalMatrix(E),(g===null||g.length<p)&&(g=new Float32Array(p));for(let R=0,w=m;R!==b;++R,w+=4)o.copy(h[R]).applyMatrix4(E,a),o.normal.toArray(g,w),g[w+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}function Mg(i){let e=new WeakMap;function t(o,a){return a===Pa?o.mapping=Os:a===La&&(o.mapping=Bs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Pa||a===La)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new aa(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ar=4,Uu=[.125,.215,.35,.446,.526,.582],Ys=20,Bc=new Xi,ku=new mt,zc=null,Vc=0,Hc=0,Gc=!1,qs=(1+Math.sqrt(5))/2,Tr=1/qs,Nu=[new X(-qs,Tr,0),new X(qs,Tr,0),new X(-Tr,0,qs),new X(Tr,0,qs),new X(0,qs,-Tr),new X(0,qs,Tr),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],ms=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){zc=this._renderer.getRenderTarget(),Vc=this._renderer.getActiveCubeFace(),Hc=this._renderer.getActiveMipmapLevel(),Gc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ou(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(zc,Vc,Hc),this._renderer.xr.enabled=Gc,e.scissorTest=!1,pl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Os||e.mapping===Bs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),zc=this._renderer.getRenderTarget(),Vc=this._renderer.getActiveCubeFace(),Hc=this._renderer.getActiveMipmapLevel(),Gc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:pi,minFilter:pi,generateMipmaps:!1,type:Er,format:ai,colorSpace:ni,depthBuffer:!1},s=Fu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wg(r)),this._blurMaterial=Sg(r,e,t)}return s}_compileMaterial(e){let t=new $t(this._lodPlanes[0],e);this._renderer.compile(t,Bc)}_sceneToCubeUV(e,t,n,s){let a=new _n(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,f=d.toneMapping;d.getClearColor(ku),d.toneMapping=jn,d.autoClear=!1;let m=new si({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),u=new $t(new xr,m),b=!1,g=e.background;g?g.isColor&&(m.color.copy(g),e.background=null,b=!0):(m.color.copy(ku),b=!0);for(let p=0;p<6;p++){let E=p%3;E===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):E===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let R=this._cubeSize;pl(s,E*R,p>2?R:0,R,R),d.setRenderTarget(s),b&&d.render(u,a),d.render(e,a)}u.geometry.dispose(),u.material.dispose(),d.toneMapping=f,d.autoClear=h,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Os||e.mapping===Bs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ou());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new $t(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;pl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Bc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Nu[(s-r-1)%Nu.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,h=new $t(this._lodPlanes[s],c),f=c.uniforms,m=this._sizeLods[n]-1,u=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Ys-1),b=r/u,g=isFinite(r)?1+Math.floor(d*b):Ys;g>Ys&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ys}`);let p=[],E=0;for(let I=0;I<Ys;++I){let z=I/b,_=Math.exp(-z*z/2);p.push(_),I===0?E+=_:I<g&&(E+=2*_)}for(let I=0;I<p.length;I++)p[I]=p[I]/E;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:R}=this;f.dTheta.value=u,f.mipInt.value=R-n;let w=this._sizeLods[s],B=3*w*(s>R-Ar?s-R+Ar:0),L=4*(this._cubeSize-w);pl(t,B,L,3*w,2*w),l.setRenderTarget(t),l.render(h,Bc)}};function wg(i){let e=[],t=[],n=[],s=i,r=i-Ar+1+Uu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Ar?l=Uu[o-i+Ar-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),d=-c,h=1+c,f=[d,d,h,d,h,h,d,d,h,h,d,h],m=6,u=6,b=3,g=2,p=1,E=new Float32Array(b*u*m),R=new Float32Array(g*u*m),w=new Float32Array(p*u*m);for(let L=0;L<m;L++){let I=L%3*2/3-1,z=L>2?0:-1,_=[I,z,0,I+2/3,z,0,I+2/3,z+1,0,I,z,0,I+2/3,z+1,0,I,z+1,0];E.set(_,b*u*L),R.set(f,g*u*L);let M=[L,L,L,L,L,L];w.set(M,p*u*L)}let B=new fn;B.setAttribute("position",new tn(E,b)),B.setAttribute("uv",new tn(R,g)),B.setAttribute("faceIndex",new tn(w,p)),e.push(B),s>Ar&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Fu(i,e,t){let n=new ii(i,e,t);return n.texture.mapping=so,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function pl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Sg(i,e,t){let n=new Float32Array(Ys),s=new X(0,1,0);return new Kn({name:"SphericalGaussianBlur",defines:{n:Ys,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Qc(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Ou(){return new Kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qc(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Bu(){return new Kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Qc(){return`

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
	`}function Eg(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Pa||l===La,d=l===Os||l===Bs;if(c||d){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new ms(i)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let m=a.image;return c&&m&&m.height>0||d&&m&&s(m)?(t===null&&(t=new ms(i)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let d=0;d<c;d++)a[d]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Tg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Hs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Ag(i,e,t,n){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let u in f.attributes)e.remove(f.attributes[u]);f.removeEventListener("dispose",o),delete s[f.id];let m=r.get(f);m&&(e.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let m in f)e.update(f[m],i.ARRAY_BUFFER)}function c(h){let f=[],m=h.index,u=h.attributes.position,b=0;if(m!==null){let E=m.array;b=m.version;for(let R=0,w=E.length;R<w;R+=3){let B=E[R+0],L=E[R+1],I=E[R+2];f.push(B,L,L,I,I,B)}}else if(u!==void 0){let E=u.array;b=u.version;for(let R=0,w=E.length/3-1;R<w;R+=3){let B=R+0,L=R+1,I=R+2;f.push(B,L,L,I,I,B)}}else return;let g=new(Uc(f)?Yr:qr)(f,1);g.version=b;let p=r.get(h);p&&e.remove(p),r.set(h,g)}function d(h){let f=r.get(h);if(f){let m=h.index;m!==null&&f.version<m.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:d}}function Cg(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,m){i.drawElements(n,m,r,f*o),t.update(m,n,1)}function c(f,m,u){u!==0&&(i.drawElementsInstanced(n,m,r,f*o,u),t.update(m,n,u))}function d(f,m,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,u);let g=0;for(let p=0;p<u;p++)g+=m[p];t.update(g,n,1)}function h(f,m,u,b){if(u===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,m[p],b[p]);else{g.multiDrawElementsInstancedWEBGL(n,m,0,r,f,0,b,0,u);let p=0;for(let E=0;E<u;E++)p+=m[E]*b[E];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function Rg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ig(i,e,t){let n=new WeakMap,s=new Wt;function r(o,a,l){let c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0,f=n.get(a);if(f===void 0||f.count!==h){let _=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",_)};f!==void 0&&f.texture.dispose();let m=a.morphAttributes.position!==void 0,u=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],R=0;m===!0&&(R=1),u===!0&&(R=2),b===!0&&(R=3);let w=a.attributes.position.count*R,B=1;w>e.maxTextureSize&&(B=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let L=new Float32Array(w*B*4*h),I=new Xr(L,w,B,h);I.type=oi,I.needsUpdate=!0;let z=R*4;for(let M=0;M<h;M++){let F=g[M],W=p[M],G=E[M],Z=w*B*4*M;for(let oe=0;oe<F.count;oe++){let q=oe*z;m===!0&&(s.fromBufferAttribute(F,oe),L[Z+q+0]=s.x,L[Z+q+1]=s.y,L[Z+q+2]=s.z,L[Z+q+3]=0),u===!0&&(s.fromBufferAttribute(W,oe),L[Z+q+4]=s.x,L[Z+q+5]=s.y,L[Z+q+6]=s.z,L[Z+q+7]=0),b===!0&&(s.fromBufferAttribute(G,oe),L[Z+q+8]=s.x,L[Z+q+9]=s.y,L[Z+q+10]=s.z,L[Z+q+11]=G.itemSize===4?s.w:1)}}f={count:h,texture:I,size:new It(w,B)},n.set(a,f),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let m=0;for(let b=0;b<c.length;b++)m+=c[b];let u=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",u),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Pg(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,d=l.geometry,h=e.get(l,d);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var sd=new Jn,zu=new Kr(1,1),rd=new Xr,od=new ra,ad=new Zr,Vu=[],Hu=[],Gu=new Float32Array(16),Wu=new Float32Array(9),Xu=new Float32Array(4);function Ir(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Vu[s];if(r===void 0&&(r=new Float32Array(s),Vu[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function pn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function mn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function gl(i,e){let t=Hu[e];t===void 0&&(t=new Int32Array(e),Hu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Lg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2fv(this.addr,e),mn(t,e)}}function Ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pn(t,e))return;i.uniform3fv(this.addr,e),mn(t,e)}}function kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4fv(this.addr,e),mn(t,e)}}function Ng(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;Xu.set(n),i.uniformMatrix2fv(this.addr,!1,Xu),mn(t,n)}}function Fg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;Wu.set(n),i.uniformMatrix3fv(this.addr,!1,Wu),mn(t,n)}}function Og(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;Gu.set(n),i.uniformMatrix4fv(this.addr,!1,Gu),mn(t,n)}}function Bg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2iv(this.addr,e),mn(t,e)}}function Vg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;i.uniform3iv(this.addr,e),mn(t,e)}}function Hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4iv(this.addr,e),mn(t,e)}}function Gg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Wg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2uiv(this.addr,e),mn(t,e)}}function Xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;i.uniform3uiv(this.addr,e),mn(t,e)}}function qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4uiv(this.addr,e),mn(t,e)}}function Yg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(zu.compareFunction=Ic,r=zu):r=sd,t.setTexture2D(e||r,s)}function $g(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||od,s)}function Zg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||ad,s)}function Jg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||rd,s)}function Kg(i){switch(i){case 5126:return Lg;case 35664:return Dg;case 35665:return Ug;case 35666:return kg;case 35674:return Ng;case 35675:return Fg;case 35676:return Og;case 5124:case 35670:return Bg;case 35667:case 35671:return zg;case 35668:case 35672:return Vg;case 35669:case 35673:return Hg;case 5125:return Gg;case 36294:return Wg;case 36295:return Xg;case 36296:return qg;case 35678:case 36198:case 36298:case 36306:case 35682:return Yg;case 35679:case 36299:case 36307:return $g;case 35680:case 36300:case 36308:case 36293:return Zg;case 36289:case 36303:case 36311:case 36292:return Jg}}function jg(i,e){i.uniform1fv(this.addr,e)}function Qg(i,e){let t=Ir(e,this.size,2);i.uniform2fv(this.addr,t)}function ev(i,e){let t=Ir(e,this.size,3);i.uniform3fv(this.addr,t)}function tv(i,e){let t=Ir(e,this.size,4);i.uniform4fv(this.addr,t)}function nv(i,e){let t=Ir(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function iv(i,e){let t=Ir(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function sv(i,e){let t=Ir(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function rv(i,e){i.uniform1iv(this.addr,e)}function ov(i,e){i.uniform2iv(this.addr,e)}function av(i,e){i.uniform3iv(this.addr,e)}function lv(i,e){i.uniform4iv(this.addr,e)}function cv(i,e){i.uniform1uiv(this.addr,e)}function hv(i,e){i.uniform2uiv(this.addr,e)}function uv(i,e){i.uniform3uiv(this.addr,e)}function dv(i,e){i.uniform4uiv(this.addr,e)}function fv(i,e,t){let n=this.cache,s=e.length,r=gl(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||sd,r[o])}function pv(i,e,t){let n=this.cache,s=e.length,r=gl(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||od,r[o])}function mv(i,e,t){let n=this.cache,s=e.length,r=gl(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||ad,r[o])}function gv(i,e,t){let n=this.cache,s=e.length,r=gl(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||rd,r[o])}function vv(i){switch(i){case 5126:return jg;case 35664:return Qg;case 35665:return ev;case 35666:return tv;case 35674:return nv;case 35675:return iv;case 35676:return sv;case 5124:case 35670:return rv;case 35667:case 35671:return ov;case 35668:case 35672:return av;case 35669:case 35673:return lv;case 5125:return cv;case 36294:return hv;case 36295:return uv;case 36296:return dv;case 35678:case 36198:case 36298:case 36306:case 35682:return fv;case 35679:case 36299:case 36307:return pv;case 35680:case 36300:case 36308:case 36293:return mv;case 36289:case 36303:case 36311:case 36292:return gv}}var Xc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Kg(t.type)}},qc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vv(t.type)}},Yc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Wc=/(\w+)(\])?(\[|\.)?/g;function qu(i,e){i.seq.push(e),i.map[e.id]=e}function xv(i,e,t){let n=i.name,s=n.length;for(Wc.lastIndex=0;;){let r=Wc.exec(n),o=Wc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){qu(t,c===void 0?new Xc(a,i,e):new qc(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Yc(a),qu(t,h)),t=h}}}var Cr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);xv(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Yu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var yv=37297,_v=0;function bv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var $u=new wt;function Mv(i){Dt._getMatrix($u,Dt.workingColorSpace,i);let e=`mat3( ${$u.elements.map(t=>t.toFixed(4))} )`;switch(Dt.getTransfer(i)){case Vr:return[e,"LinearTransferOETF"];case Gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Zu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+bv(i.getShaderSource(e),o)}else return s}function wv(i,e){let t=Mv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Sv(i,e){let t;switch(e){case uu:t="Linear";break;case du:t="Reinhard";break;case fu:t="Cineon";break;case wr:t="ACESFilmic";break;case mu:t="AgX";break;case gu:t="Neutral";break;case pu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ml=new X;function Ev(){Dt.getLuminanceCoefficients(ml);let i=ml.x.toFixed(4),e=ml.y.toFixed(4),t=ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(go).join(`
`)}function Av(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Cv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function go(i){return i!==""}function Ju(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ku(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Rv=/^[ \t]*#include +<([\w\d./]+)>/gm;function $c(i){return i.replace(Rv,Pv)}var Iv=new Map;function Pv(i,e){let t=At[e];if(t===void 0){let n=Iv.get(e);if(n!==void 0)t=At[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return $c(t)}var Lv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ju(i){return i.replace(Lv,Dv)}function Dv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Uv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===pc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Mr?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ei&&(e="SHADOWMAP_TYPE_VSM"),e}function kv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Os:case Bs:e="ENVMAP_TYPE_CUBE";break;case so:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Nv(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Bs:e="ENVMAP_MODE_REFRACTION";break}return e}function Fv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case xc:e="ENVMAP_BLENDING_MULTIPLY";break;case cu:e="ENVMAP_BLENDING_MIX";break;case hu:e="ENVMAP_BLENDING_ADD";break}return e}function Ov(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Bv(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Uv(t),c=kv(t),d=Nv(t),h=Fv(t),f=Ov(t),m=Tv(t),u=Av(r),b=s.createProgram(),g,p,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(go).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(go).join(`
`),p.length>0&&(p+=`
`)):(g=[Qu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(go).join(`
`),p=[Qu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==jn?"#define TONE_MAPPING":"",t.toneMapping!==jn?At.tonemapping_pars_fragment:"",t.toneMapping!==jn?Sv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",At.colorspace_pars_fragment,wv("linearToOutputTexel",t.outputColorSpace),Ev(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(go).join(`
`)),o=$c(o),o=Ju(o,t),o=Ku(o,t),a=$c(a),a=Ju(a,t),a=Ku(a,t),o=ju(o),a=ju(a),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Pc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Pc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let R=E+g+o,w=E+p+a,B=Yu(s,s.VERTEX_SHADER,R),L=Yu(s,s.FRAGMENT_SHADER,w);s.attachShader(b,B),s.attachShader(b,L),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function I(F){if(i.debug.checkShaderErrors){let W=s.getProgramInfoLog(b).trim(),G=s.getShaderInfoLog(B).trim(),Z=s.getShaderInfoLog(L).trim(),oe=!0,q=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(oe=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,b,B,L);else{let de=Zu(s,B,"vertex"),J=Zu(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+W+`
`+de+`
`+J)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(G===""||Z==="")&&(q=!1);q&&(F.diagnostics={runnable:oe,programLog:W,vertexShader:{log:G,prefix:g},fragmentShader:{log:Z,prefix:p}})}s.deleteShader(B),s.deleteShader(L),z=new Cr(s,b),_=Cv(s,b)}let z;this.getUniforms=function(){return z===void 0&&I(this),z};let _;this.getAttributes=function(){return _===void 0&&I(this),_};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(b,yv)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_v++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=B,this.fragmentShader=L,this}var zv=0,Zc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Jc(e),t.set(e,n)),n}},Jc=class{constructor(e){this.id=zv++,this.code=e,this.usedTimes=0}};function Vv(i,e,t,n,s,r,o){let a=new vr,l=new Zc,c=new Set,d=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,M,F,W,G){let Z=W.fog,oe=G.geometry,q=_.isMeshStandardMaterial?W.environment:null,de=(_.isMeshStandardMaterial?t:e).get(_.envMap||q),J=de&&de.mapping===so?de.image.height:null,Me=u[_.type];_.precision!==null&&(m=s.getMaxPrecision(_.precision),m!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",m,"instead."));let _e=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,Xe=_e!==void 0?_e.length:0,$e=0;oe.morphAttributes.position!==void 0&&($e=1),oe.morphAttributes.normal!==void 0&&($e=2),oe.morphAttributes.color!==void 0&&($e=3);let gt,ae,ye,Ce;if(Me){let yt=zn[Me];gt=yt.vertexShader,ae=yt.fragmentShader}else gt=_.vertexShader,ae=_.fragmentShader,l.update(_),ye=l.getVertexShaderID(_),Ce=l.getFragmentShaderID(_);let Ee=i.getRenderTarget(),re=i.state.buffers.depth.getReversed(),ve=G.isInstancedMesh===!0,Ye=G.isBatchedMesh===!0,Et=!!_.map,lt=!!_.matcap,ht=!!de,D=!!_.aoMap,Ut=!!_.lightMap,it=!!_.bumpMap,tt=!!_.normalMap,Qe=!!_.displacementMap,rt=!!_.emissiveMap,Oe=!!_.metalnessMap,P=!!_.roughnessMap,S=_.anisotropy>0,Y=_.clearcoat>0,fe=_.dispersion>0,K=_.iridescence>0,le=_.sheen>0,Re=_.transmission>0,Te=S&&!!_.anisotropyMap,Ie=Y&&!!_.clearcoatMap,ut=Y&&!!_.clearcoatNormalMap,we=Y&&!!_.clearcoatRoughnessMap,We=K&&!!_.iridescenceMap,Q=K&&!!_.iridescenceThicknessMap,xe=le&&!!_.sheenColorMap,he=le&&!!_.sheenRoughnessMap,Be=!!_.specularMap,be=!!_.specularColorMap,st=!!_.specularIntensityMap,O=Re&&!!_.transmissionMap,me=Re&&!!_.thicknessMap,j=!!_.gradientMap,ce=!!_.alphaMap,Pe=_.alphaTest>0,Ue=!!_.alphaHash,ft=!!_.extensions,Ot=jn;_.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(Ot=i.toneMapping);let zt={shaderID:Me,shaderType:_.type,shaderName:_.name,vertexShader:gt,fragmentShader:ae,defines:_.defines,customVertexShaderID:ye,customFragmentShaderID:Ce,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:m,batching:Ye,batchingColor:Ye&&G._colorsTexture!==null,instancing:ve,instancingColor:ve&&G.instanceColor!==null,instancingMorph:ve&&G.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Ee===null?i.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:ni,alphaToCoverage:!!_.alphaToCoverage,map:Et,matcap:lt,envMap:ht,envMapMode:ht&&de.mapping,envMapCubeUVHeight:J,aoMap:D,lightMap:Ut,bumpMap:it,normalMap:tt,displacementMap:f&&Qe,emissiveMap:rt,normalMapObjectSpace:tt&&_.normalMapType===_u,normalMapTangentSpace:tt&&_.normalMapType===dl,metalnessMap:Oe,roughnessMap:P,anisotropy:S,anisotropyMap:Te,clearcoat:Y,clearcoatMap:Ie,clearcoatNormalMap:ut,clearcoatRoughnessMap:we,dispersion:fe,iridescence:K,iridescenceMap:We,iridescenceThicknessMap:Q,sheen:le,sheenColorMap:xe,sheenRoughnessMap:he,specularMap:Be,specularColorMap:be,specularIntensityMap:st,transmission:Re,transmissionMap:O,thicknessMap:me,gradientMap:j,opaque:_.transparent===!1&&_.blending===Cs&&_.alphaToCoverage===!1,alphaMap:ce,alphaTest:Pe,alphaHash:Ue,combine:_.combine,mapUv:Et&&b(_.map.channel),aoMapUv:D&&b(_.aoMap.channel),lightMapUv:Ut&&b(_.lightMap.channel),bumpMapUv:it&&b(_.bumpMap.channel),normalMapUv:tt&&b(_.normalMap.channel),displacementMapUv:Qe&&b(_.displacementMap.channel),emissiveMapUv:rt&&b(_.emissiveMap.channel),metalnessMapUv:Oe&&b(_.metalnessMap.channel),roughnessMapUv:P&&b(_.roughnessMap.channel),anisotropyMapUv:Te&&b(_.anisotropyMap.channel),clearcoatMapUv:Ie&&b(_.clearcoatMap.channel),clearcoatNormalMapUv:ut&&b(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&b(_.clearcoatRoughnessMap.channel),iridescenceMapUv:We&&b(_.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&b(_.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&b(_.sheenColorMap.channel),sheenRoughnessMapUv:he&&b(_.sheenRoughnessMap.channel),specularMapUv:Be&&b(_.specularMap.channel),specularColorMapUv:be&&b(_.specularColorMap.channel),specularIntensityMapUv:st&&b(_.specularIntensityMap.channel),transmissionMapUv:O&&b(_.transmissionMap.channel),thicknessMapUv:me&&b(_.thicknessMap.channel),alphaMapUv:ce&&b(_.alphaMap.channel),vertexTangents:!!oe.attributes.tangent&&(tt||S),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!oe.attributes.uv&&(Et||ce),fog:!!Z,useFog:_.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:re,skinning:G.isSkinnedMesh===!0,morphTargets:oe.morphAttributes.position!==void 0,morphNormals:oe.morphAttributes.normal!==void 0,morphColors:oe.morphAttributes.color!==void 0,morphTargetsCount:Xe,morphTextureStride:$e,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ot,decodeVideoTexture:Et&&_.map.isVideoTexture===!0&&Dt.getTransfer(_.map.colorSpace)===Gt,decodeVideoTextureEmissive:rt&&_.emissiveMap.isVideoTexture===!0&&Dt.getTransfer(_.emissiveMap.colorSpace)===Gt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Sn,flipSided:_.side===cn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ft&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ft&&_.extensions.multiDraw===!0||Ye)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return zt.vertexUv1s=c.has(1),zt.vertexUv2s=c.has(2),zt.vertexUv3s=c.has(3),c.clear(),zt}function p(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let F in _.defines)M.push(F),M.push(_.defines[F]);return _.isRawShaderMaterial===!1&&(E(M,_),R(M,_),M.push(i.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function E(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapCubeUVHeight),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.morphAttributeCount),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function R(_,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),_.push(a.mask)}function w(_){let M=u[_.type],F;if(M){let W=zn[M];F=mo.clone(W.uniforms)}else F=_.uniforms;return F}function B(_,M){let F;for(let W=0,G=d.length;W<G;W++){let Z=d[W];if(Z.cacheKey===M){F=Z,++F.usedTimes;break}}return F===void 0&&(F=new Bv(i,M,_,r),d.push(F)),F}function L(_){if(--_.usedTimes===0){let M=d.indexOf(_);d[M]=d[d.length-1],d.pop(),_.destroy()}}function I(_){l.remove(_)}function z(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:w,acquireProgram:B,releaseProgram:L,releaseShaderCache:I,programs:d,dispose:z}}function Hv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Gv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function ed(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function td(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,f,m,u,b,g){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:m,groupOrder:u,renderOrder:h.renderOrder,z:b,group:g},i[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=m,p.groupOrder=u,p.renderOrder=h.renderOrder,p.z=b,p.group=g),e++,p}function a(h,f,m,u,b,g){let p=o(h,f,m,u,b,g);m.transmission>0?n.push(p):m.transparent===!0?s.push(p):t.push(p)}function l(h,f,m,u,b,g){let p=o(h,f,m,u,b,g);m.transmission>0?n.unshift(p):m.transparent===!0?s.unshift(p):t.unshift(p)}function c(h,f){t.length>1&&t.sort(h||Gv),n.length>1&&n.sort(f||ed),s.length>1&&s.sort(f||ed)}function d(){for(let h=e,f=i.length;h<f;h++){let m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:d,sort:c}}function Wv(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new td,i.set(n,[o])):s>=r.length?(o=new td,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Xv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new X,color:new mt};break;case"SpotLight":t={position:new X,direction:new X,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new mt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":t={color:new mt,position:new X,halfWidth:new X,halfHeight:new X};break}return i[e.id]=t,t}}}function qv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Yv=0;function $v(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Zv(i){let e=new Xv,t=qv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new X);let s=new X,r=new Lt,o=new Lt;function a(c){let d=0,h=0,f=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let m=0,u=0,b=0,g=0,p=0,E=0,R=0,w=0,B=0,L=0,I=0;c.sort($v);for(let _=0,M=c.length;_<M;_++){let F=c[_],W=F.color,G=F.intensity,Z=F.distance,oe=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)d+=W.r*G,h+=W.g*G,f+=W.b*G;else if(F.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(F.sh.coefficients[q],G);I++}else if(F.isDirectionalLight){let q=e.get(F);if(q.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let de=F.shadow,J=t.get(F);J.shadowIntensity=de.intensity,J.shadowBias=de.bias,J.shadowNormalBias=de.normalBias,J.shadowRadius=de.radius,J.shadowMapSize=de.mapSize,n.directionalShadow[m]=J,n.directionalShadowMap[m]=oe,n.directionalShadowMatrix[m]=F.shadow.matrix,E++}n.directional[m]=q,m++}else if(F.isSpotLight){let q=e.get(F);q.position.setFromMatrixPosition(F.matrixWorld),q.color.copy(W).multiplyScalar(G),q.distance=Z,q.coneCos=Math.cos(F.angle),q.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),q.decay=F.decay,n.spot[b]=q;let de=F.shadow;if(F.map&&(n.spotLightMap[B]=F.map,B++,de.updateMatrices(F),F.castShadow&&L++),n.spotLightMatrix[b]=de.matrix,F.castShadow){let J=t.get(F);J.shadowIntensity=de.intensity,J.shadowBias=de.bias,J.shadowNormalBias=de.normalBias,J.shadowRadius=de.radius,J.shadowMapSize=de.mapSize,n.spotShadow[b]=J,n.spotShadowMap[b]=oe,w++}b++}else if(F.isRectAreaLight){let q=e.get(F);q.color.copy(W).multiplyScalar(G),q.halfWidth.set(F.width*.5,0,0),q.halfHeight.set(0,F.height*.5,0),n.rectArea[g]=q,g++}else if(F.isPointLight){let q=e.get(F);if(q.color.copy(F.color).multiplyScalar(F.intensity),q.distance=F.distance,q.decay=F.decay,F.castShadow){let de=F.shadow,J=t.get(F);J.shadowIntensity=de.intensity,J.shadowBias=de.bias,J.shadowNormalBias=de.normalBias,J.shadowRadius=de.radius,J.shadowMapSize=de.mapSize,J.shadowCameraNear=de.camera.near,J.shadowCameraFar=de.camera.far,n.pointShadow[u]=J,n.pointShadowMap[u]=oe,n.pointShadowMatrix[u]=F.shadow.matrix,R++}n.point[u]=q,u++}else if(F.isHemisphereLight){let q=e.get(F);q.skyColor.copy(F.color).multiplyScalar(G),q.groundColor.copy(F.groundColor).multiplyScalar(G),n.hemi[p]=q,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=f;let z=n.hash;(z.directionalLength!==m||z.pointLength!==u||z.spotLength!==b||z.rectAreaLength!==g||z.hemiLength!==p||z.numDirectionalShadows!==E||z.numPointShadows!==R||z.numSpotShadows!==w||z.numSpotMaps!==B||z.numLightProbes!==I)&&(n.directional.length=m,n.spot.length=b,n.rectArea.length=g,n.point.length=u,n.hemi.length=p,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=R,n.pointShadowMap.length=R,n.spotShadow.length=w,n.spotShadowMap.length=w,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=R,n.spotLightMatrix.length=w+B-L,n.spotLightMap.length=B,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=I,z.directionalLength=m,z.pointLength=u,z.spotLength=b,z.rectAreaLength=g,z.hemiLength=p,z.numDirectionalShadows=E,z.numPointShadows=R,z.numSpotShadows=w,z.numSpotMaps=B,z.numLightProbes=I,n.version=Yv++)}function l(c,d){let h=0,f=0,m=0,u=0,b=0,g=d.matrixWorldInverse;for(let p=0,E=c.length;p<E;p++){let R=c[p];if(R.isDirectionalLight){let w=n.directional[h];w.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),h++}else if(R.isSpotLight){let w=n.spot[m];w.position.setFromMatrixPosition(R.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),m++}else if(R.isRectAreaLight){let w=n.rectArea[u];w.position.setFromMatrixPosition(R.matrixWorld),w.position.applyMatrix4(g),o.identity(),r.copy(R.matrixWorld),r.premultiply(g),o.extractRotation(r),w.halfWidth.set(R.width*.5,0,0),w.halfHeight.set(0,R.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),u++}else if(R.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(R.matrixWorld),w.position.applyMatrix4(g),f++}else if(R.isHemisphereLight){let w=n.hemi[b];w.direction.setFromMatrixPosition(R.matrixWorld),w.direction.transformDirection(g),b++}}}return{setup:a,setupView:l,state:n}}function nd(i){let e=new Zv(i),t=[],n=[];function s(d){c.camera=d,t.length=0,n.length=0}function r(d){t.push(d)}function o(d){n.push(d)}function a(){e.setup(t)}function l(d){e.setupView(t,d)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Jv(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new nd(i),e.set(s,[a])):r>=o.length?(a=new nd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Kv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jv=`uniform sampler2D shadow_pass;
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
}`;function Qv(i,e,t){let n=new yr,s=new It,r=new It,o=new Wt,a=new br({depthPacking:yu}),l=new da,c={},d=t.maxTextureSize,h={[Zn]:cn,[cn]:Zn,[Sn]:Sn},f=new Kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:Kv,fragmentShader:jv}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let u=new fn;u.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new $t(u,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pc;let p=this.type;this.render=function(L,I,z){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||L.length===0)return;let _=i.getRenderTarget(),M=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),W=i.state;W.setBlending(qi),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let G=p!==Ei&&this.type===Ei,Z=p===Ei&&this.type!==Ei;for(let oe=0,q=L.length;oe<q;oe++){let de=L[oe],J=de.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",de,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let Me=J.getFrameExtents();if(s.multiply(Me),r.copy(J.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/Me.x),s.x=r.x*Me.x,J.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/Me.y),s.y=r.y*Me.y,J.mapSize.y=r.y)),J.map===null||G===!0||Z===!0){let Xe=this.type!==Ei?{minFilter:ti,magFilter:ti}:{};J.map!==null&&J.map.dispose(),J.map=new ii(s.x,s.y,Xe),J.map.texture.name=de.name+".shadowMap",J.camera.updateProjectionMatrix()}i.setRenderTarget(J.map),i.clear();let _e=J.getViewportCount();for(let Xe=0;Xe<_e;Xe++){let $e=J.getViewport(Xe);o.set(r.x*$e.x,r.y*$e.y,r.x*$e.z,r.y*$e.w),W.viewport(o),J.updateMatrices(de,Xe),n=J.getFrustum(),w(I,z,J.camera,de,this.type)}J.isPointLightShadow!==!0&&this.type===Ei&&E(J,z),J.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(_,M,F)};function E(L,I){let z=e.update(b);f.defines.VSM_SAMPLES!==L.blurSamples&&(f.defines.VSM_SAMPLES=L.blurSamples,m.defines.VSM_SAMPLES=L.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new ii(s.x,s.y)),f.uniforms.shadow_pass.value=L.map.texture,f.uniforms.resolution.value=L.mapSize,f.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(I,null,z,f,b,null),m.uniforms.shadow_pass.value=L.mapPass.texture,m.uniforms.resolution.value=L.mapSize,m.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(I,null,z,m,b,null)}function R(L,I,z,_){let M=null,F=z.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(F!==void 0)M=F;else if(M=z.isPointLight===!0?l:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let W=M.uuid,G=I.uuid,Z=c[W];Z===void 0&&(Z={},c[W]=Z);let oe=Z[G];oe===void 0&&(oe=M.clone(),Z[G]=oe,I.addEventListener("dispose",B)),M=oe}if(M.visible=I.visible,M.wireframe=I.wireframe,_===Ei?M.side=I.shadowSide!==null?I.shadowSide:I.side:M.side=I.shadowSide!==null?I.shadowSide:h[I.side],M.alphaMap=I.alphaMap,M.alphaTest=I.alphaTest,M.map=I.map,M.clipShadows=I.clipShadows,M.clippingPlanes=I.clippingPlanes,M.clipIntersection=I.clipIntersection,M.displacementMap=I.displacementMap,M.displacementScale=I.displacementScale,M.displacementBias=I.displacementBias,M.wireframeLinewidth=I.wireframeLinewidth,M.linewidth=I.linewidth,z.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let W=i.properties.get(M);W.light=z}return M}function w(L,I,z,_,M){if(L.visible===!1)return;if(L.layers.test(I.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&M===Ei)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,L.matrixWorld);let G=e.update(L),Z=L.material;if(Array.isArray(Z)){let oe=G.groups;for(let q=0,de=oe.length;q<de;q++){let J=oe[q],Me=Z[J.materialIndex];if(Me&&Me.visible){let _e=R(L,Me,_,M);L.onBeforeShadow(i,L,I,z,G,_e,J),i.renderBufferDirect(z,null,G,_e,L,J),L.onAfterShadow(i,L,I,z,G,_e,J)}}}else if(Z.visible){let oe=R(L,Z,_,M);L.onBeforeShadow(i,L,I,z,G,oe,null),i.renderBufferDirect(z,null,G,oe,L,null),L.onAfterShadow(i,L,I,z,G,oe,null)}}let W=L.children;for(let G=0,Z=W.length;G<Z;G++)w(W[G],I,z,_,M)}function B(L){L.target.removeEventListener("dispose",B);for(let z in c){let _=c[z],M=L.target.uuid;M in _&&(_[M].dispose(),delete _[M])}}}var e0={[Sa]:Ea,[Ta]:Ra,[Aa]:Ia,[Rs]:Ca,[Ea]:Sa,[Ra]:Ta,[Ia]:Aa,[Ca]:Rs};function t0(i,e){function t(){let O=!1,me=new Wt,j=null,ce=new Wt(0,0,0,0);return{setMask:function(Pe){j!==Pe&&!O&&(i.colorMask(Pe,Pe,Pe,Pe),j=Pe)},setLocked:function(Pe){O=Pe},setClear:function(Pe,Ue,ft,Ot,zt){zt===!0&&(Pe*=Ot,Ue*=Ot,ft*=Ot),me.set(Pe,Ue,ft,Ot),ce.equals(me)===!1&&(i.clearColor(Pe,Ue,ft,Ot),ce.copy(me))},reset:function(){O=!1,j=null,ce.set(-1,0,0,0)}}}function n(){let O=!1,me=!1,j=null,ce=null,Pe=null;return{setReversed:function(Ue){if(me!==Ue){let ft=e.get("EXT_clip_control");me?ft.clipControlEXT(ft.LOWER_LEFT_EXT,ft.ZERO_TO_ONE_EXT):ft.clipControlEXT(ft.LOWER_LEFT_EXT,ft.NEGATIVE_ONE_TO_ONE_EXT);let Ot=Pe;Pe=null,this.setClear(Ot)}me=Ue},getReversed:function(){return me},setTest:function(Ue){Ue?Ee(i.DEPTH_TEST):re(i.DEPTH_TEST)},setMask:function(Ue){j!==Ue&&!O&&(i.depthMask(Ue),j=Ue)},setFunc:function(Ue){if(me&&(Ue=e0[Ue]),ce!==Ue){switch(Ue){case Sa:i.depthFunc(i.NEVER);break;case Ea:i.depthFunc(i.ALWAYS);break;case Ta:i.depthFunc(i.LESS);break;case Rs:i.depthFunc(i.LEQUAL);break;case Aa:i.depthFunc(i.EQUAL);break;case Ca:i.depthFunc(i.GEQUAL);break;case Ra:i.depthFunc(i.GREATER);break;case Ia:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ce=Ue}},setLocked:function(Ue){O=Ue},setClear:function(Ue){Pe!==Ue&&(me&&(Ue=1-Ue),i.clearDepth(Ue),Pe=Ue)},reset:function(){O=!1,j=null,ce=null,Pe=null,me=!1}}}function s(){let O=!1,me=null,j=null,ce=null,Pe=null,Ue=null,ft=null,Ot=null,zt=null;return{setTest:function(yt){O||(yt?Ee(i.STENCIL_TEST):re(i.STENCIL_TEST))},setMask:function(yt){me!==yt&&!O&&(i.stencilMask(yt),me=yt)},setFunc:function(yt,Jt,Nn){(j!==yt||ce!==Jt||Pe!==Nn)&&(i.stencilFunc(yt,Jt,Nn),j=yt,ce=Jt,Pe=Nn)},setOp:function(yt,Jt,Nn){(Ue!==yt||ft!==Jt||Ot!==Nn)&&(i.stencilOp(yt,Jt,Nn),Ue=yt,ft=Jt,Ot=Nn)},setLocked:function(yt){O=yt},setClear:function(yt){zt!==yt&&(i.clearStencil(yt),zt=yt)},reset:function(){O=!1,me=null,j=null,ce=null,Pe=null,Ue=null,ft=null,Ot=null,zt=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,d={},h={},f=new WeakMap,m=[],u=null,b=!1,g=null,p=null,E=null,R=null,w=null,B=null,L=null,I=new mt(0,0,0),z=0,_=!1,M=null,F=null,W=null,G=null,Z=null,oe=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,de=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(de=parseFloat(/^WebGL (\d)/.exec(J)[1]),q=de>=1):J.indexOf("OpenGL ES")!==-1&&(de=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),q=de>=2);let Me=null,_e={},Xe=i.getParameter(i.SCISSOR_BOX),$e=i.getParameter(i.VIEWPORT),gt=new Wt().fromArray(Xe),ae=new Wt().fromArray($e);function ye(O,me,j,ce){let Pe=new Uint8Array(4),Ue=i.createTexture();i.bindTexture(O,Ue),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ft=0;ft<j;ft++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(me,0,i.RGBA,1,1,ce,0,i.RGBA,i.UNSIGNED_BYTE,Pe):i.texImage2D(me+ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pe);return Ue}let Ce={};Ce[i.TEXTURE_2D]=ye(i.TEXTURE_2D,i.TEXTURE_2D,1),Ce[i.TEXTURE_CUBE_MAP]=ye(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[i.TEXTURE_2D_ARRAY]=ye(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ce[i.TEXTURE_3D]=ye(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Ee(i.DEPTH_TEST),o.setFunc(Rs),it(!1),tt(fc),Ee(i.CULL_FACE),D(qi);function Ee(O){d[O]!==!0&&(i.enable(O),d[O]=!0)}function re(O){d[O]!==!1&&(i.disable(O),d[O]=!1)}function ve(O,me){return h[O]!==me?(i.bindFramebuffer(O,me),h[O]=me,O===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=me),O===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=me),!0):!1}function Ye(O,me){let j=m,ce=!1;if(O){j=f.get(me),j===void 0&&(j=[],f.set(me,j));let Pe=O.textures;if(j.length!==Pe.length||j[0]!==i.COLOR_ATTACHMENT0){for(let Ue=0,ft=Pe.length;Ue<ft;Ue++)j[Ue]=i.COLOR_ATTACHMENT0+Ue;j.length=Pe.length,ce=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,ce=!0);ce&&i.drawBuffers(j)}function Et(O){return u!==O?(i.useProgram(O),u=O,!0):!1}let lt={[os]:i.FUNC_ADD,[qh]:i.FUNC_SUBTRACT,[Yh]:i.FUNC_REVERSE_SUBTRACT};lt[$h]=i.MIN,lt[Zh]=i.MAX;let ht={[Jh]:i.ZERO,[Kh]:i.ONE,[jh]:i.SRC_COLOR,[Ko]:i.SRC_ALPHA,[su]:i.SRC_ALPHA_SATURATE,[nu]:i.DST_COLOR,[eu]:i.DST_ALPHA,[Qh]:i.ONE_MINUS_SRC_COLOR,[jo]:i.ONE_MINUS_SRC_ALPHA,[iu]:i.ONE_MINUS_DST_COLOR,[tu]:i.ONE_MINUS_DST_ALPHA,[ru]:i.CONSTANT_COLOR,[ou]:i.ONE_MINUS_CONSTANT_COLOR,[au]:i.CONSTANT_ALPHA,[lu]:i.ONE_MINUS_CONSTANT_ALPHA};function D(O,me,j,ce,Pe,Ue,ft,Ot,zt,yt){if(O===qi){b===!0&&(re(i.BLEND),b=!1);return}if(b===!1&&(Ee(i.BLEND),b=!0),O!==Xh){if(O!==g||yt!==_){if((p!==os||w!==os)&&(i.blendEquation(i.FUNC_ADD),p=os,w=os),yt)switch(O){case Cs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mc:i.blendFunc(i.ONE,i.ONE);break;case gc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Cs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case gc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}E=null,R=null,B=null,L=null,I.set(0,0,0),z=0,g=O,_=yt}return}Pe=Pe||me,Ue=Ue||j,ft=ft||ce,(me!==p||Pe!==w)&&(i.blendEquationSeparate(lt[me],lt[Pe]),p=me,w=Pe),(j!==E||ce!==R||Ue!==B||ft!==L)&&(i.blendFuncSeparate(ht[j],ht[ce],ht[Ue],ht[ft]),E=j,R=ce,B=Ue,L=ft),(Ot.equals(I)===!1||zt!==z)&&(i.blendColor(Ot.r,Ot.g,Ot.b,zt),I.copy(Ot),z=zt),g=O,_=!1}function Ut(O,me){O.side===Sn?re(i.CULL_FACE):Ee(i.CULL_FACE);let j=O.side===cn;me&&(j=!j),it(j),O.blending===Cs&&O.transparent===!1?D(qi):D(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let ce=O.stencilWrite;a.setTest(ce),ce&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),rt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Ee(i.SAMPLE_ALPHA_TO_COVERAGE):re(i.SAMPLE_ALPHA_TO_COVERAGE)}function it(O){M!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),M=O)}function tt(O){O!==Gh?(Ee(i.CULL_FACE),O!==F&&(O===fc?i.cullFace(i.BACK):O===Wh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):re(i.CULL_FACE),F=O}function Qe(O){O!==W&&(q&&i.lineWidth(O),W=O)}function rt(O,me,j){O?(Ee(i.POLYGON_OFFSET_FILL),(G!==me||Z!==j)&&(i.polygonOffset(me,j),G=me,Z=j)):re(i.POLYGON_OFFSET_FILL)}function Oe(O){O?Ee(i.SCISSOR_TEST):re(i.SCISSOR_TEST)}function P(O){O===void 0&&(O=i.TEXTURE0+oe-1),Me!==O&&(i.activeTexture(O),Me=O)}function S(O,me,j){j===void 0&&(Me===null?j=i.TEXTURE0+oe-1:j=Me);let ce=_e[j];ce===void 0&&(ce={type:void 0,texture:void 0},_e[j]=ce),(ce.type!==O||ce.texture!==me)&&(Me!==j&&(i.activeTexture(j),Me=j),i.bindTexture(O,me||Ce[O]),ce.type=O,ce.texture=me)}function Y(){let O=_e[Me];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function fe(){try{i.compressedTexImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function K(){try{i.compressedTexImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function le(){try{i.texSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Re(){try{i.texSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Te(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ie(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ut(){try{i.texStorage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function we(){try{i.texStorage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function We(){try{i.texImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{i.texImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function xe(O){gt.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),gt.copy(O))}function he(O){ae.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),ae.copy(O))}function Be(O,me){let j=c.get(me);j===void 0&&(j=new WeakMap,c.set(me,j));let ce=j.get(O);ce===void 0&&(ce=i.getUniformBlockIndex(me,O.name),j.set(O,ce))}function be(O,me){let ce=c.get(me).get(O);l.get(me)!==ce&&(i.uniformBlockBinding(me,ce,O.__bindingPointIndex),l.set(me,ce))}function st(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},Me=null,_e={},h={},f=new WeakMap,m=[],u=null,b=!1,g=null,p=null,E=null,R=null,w=null,B=null,L=null,I=new mt(0,0,0),z=0,_=!1,M=null,F=null,W=null,G=null,Z=null,gt.set(0,0,i.canvas.width,i.canvas.height),ae.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Ee,disable:re,bindFramebuffer:ve,drawBuffers:Ye,useProgram:Et,setBlending:D,setMaterial:Ut,setFlipSided:it,setCullFace:tt,setLineWidth:Qe,setPolygonOffset:rt,setScissorTest:Oe,activeTexture:P,bindTexture:S,unbindTexture:Y,compressedTexImage2D:fe,compressedTexImage3D:K,texImage2D:We,texImage3D:Q,updateUBOMapping:Be,uniformBlockBinding:be,texStorage2D:ut,texStorage3D:we,texSubImage2D:le,texSubImage3D:Re,compressedTexSubImage2D:Te,compressedTexSubImage3D:Ie,scissor:xe,viewport:he,reset:st}}function n0(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new It,d=new WeakMap,h,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(P,S){return m?new OffscreenCanvas(P,S):Gr("canvas")}function b(P,S,Y){let fe=1,K=Oe(P);if((K.width>Y||K.height>Y)&&(fe=Y/Math.max(K.width,K.height)),fe<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let le=Math.floor(fe*K.width),Re=Math.floor(fe*K.height);h===void 0&&(h=u(le,Re));let Te=S?u(le,Re):h;return Te.width=le,Te.height=Re,Te.getContext("2d").drawImage(P,0,0,le,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+le+"x"+Re+")."),Te}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function E(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(P,S,Y,fe,K=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let le=S;if(S===i.RED&&(Y===i.FLOAT&&(le=i.R32F),Y===i.HALF_FLOAT&&(le=i.R16F),Y===i.UNSIGNED_BYTE&&(le=i.R8)),S===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(le=i.R8UI),Y===i.UNSIGNED_SHORT&&(le=i.R16UI),Y===i.UNSIGNED_INT&&(le=i.R32UI),Y===i.BYTE&&(le=i.R8I),Y===i.SHORT&&(le=i.R16I),Y===i.INT&&(le=i.R32I)),S===i.RG&&(Y===i.FLOAT&&(le=i.RG32F),Y===i.HALF_FLOAT&&(le=i.RG16F),Y===i.UNSIGNED_BYTE&&(le=i.RG8)),S===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(le=i.RG8UI),Y===i.UNSIGNED_SHORT&&(le=i.RG16UI),Y===i.UNSIGNED_INT&&(le=i.RG32UI),Y===i.BYTE&&(le=i.RG8I),Y===i.SHORT&&(le=i.RG16I),Y===i.INT&&(le=i.RG32I)),S===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(le=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(le=i.RGB16UI),Y===i.UNSIGNED_INT&&(le=i.RGB32UI),Y===i.BYTE&&(le=i.RGB8I),Y===i.SHORT&&(le=i.RGB16I),Y===i.INT&&(le=i.RGB32I)),S===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(le=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(le=i.RGBA16UI),Y===i.UNSIGNED_INT&&(le=i.RGBA32UI),Y===i.BYTE&&(le=i.RGBA8I),Y===i.SHORT&&(le=i.RGBA16I),Y===i.INT&&(le=i.RGBA32I)),S===i.RGB&&Y===i.UNSIGNED_INT_5_9_9_9_REV&&(le=i.RGB9_E5),S===i.RGBA){let Re=K?Vr:Dt.getTransfer(fe);Y===i.FLOAT&&(le=i.RGBA32F),Y===i.HALF_FLOAT&&(le=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(le=Re===Gt?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(le=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(le=i.RGB5_A1)}return(le===i.R16F||le===i.R32F||le===i.RG16F||le===i.RG32F||le===i.RGBA16F||le===i.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function w(P,S){let Y;return P?S===null||S===ps||S===zs?Y=i.DEPTH24_STENCIL8:S===oi?Y=i.DEPTH32F_STENCIL8:S===Sr&&(Y=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ps||S===zs?Y=i.DEPTH_COMPONENT24:S===oi?Y=i.DEPTH_COMPONENT32F:S===Sr&&(Y=i.DEPTH_COMPONENT16),Y}function B(P,S){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==ti&&P.minFilter!==pi?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function L(P){let S=P.target;S.removeEventListener("dispose",L),z(S),S.isVideoTexture&&d.delete(S)}function I(P){let S=P.target;S.removeEventListener("dispose",I),M(S)}function z(P){let S=n.get(P);if(S.__webglInit===void 0)return;let Y=P.source,fe=f.get(Y);if(fe){let K=fe[S.__cacheKey];K.usedTimes--,K.usedTimes===0&&_(P),Object.keys(fe).length===0&&f.delete(Y)}n.remove(P)}function _(P){let S=n.get(P);i.deleteTexture(S.__webglTexture);let Y=P.source,fe=f.get(Y);delete fe[S.__cacheKey],o.memory.textures--}function M(P){let S=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let fe=0;fe<6;fe++){if(Array.isArray(S.__webglFramebuffer[fe]))for(let K=0;K<S.__webglFramebuffer[fe].length;K++)i.deleteFramebuffer(S.__webglFramebuffer[fe][K]);else i.deleteFramebuffer(S.__webglFramebuffer[fe]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[fe])}else{if(Array.isArray(S.__webglFramebuffer))for(let fe=0;fe<S.__webglFramebuffer.length;fe++)i.deleteFramebuffer(S.__webglFramebuffer[fe]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let fe=0;fe<S.__webglColorRenderbuffer.length;fe++)S.__webglColorRenderbuffer[fe]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[fe]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let Y=P.textures;for(let fe=0,K=Y.length;fe<K;fe++){let le=n.get(Y[fe]);le.__webglTexture&&(i.deleteTexture(le.__webglTexture),o.memory.textures--),n.remove(Y[fe])}n.remove(P)}let F=0;function W(){F=0}function G(){let P=F;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),F+=1,P}function Z(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function oe(P,S){let Y=n.get(P);if(P.isVideoTexture&&Qe(P),P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){let fe=P.image;if(fe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ae(Y,P,S);return}}t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+S)}function q(P,S){let Y=n.get(P);if(P.version>0&&Y.__version!==P.version){ae(Y,P,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+S)}function de(P,S){let Y=n.get(P);if(P.version>0&&Y.__version!==P.version){ae(Y,P,S);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+S)}function J(P,S){let Y=n.get(P);if(P.version>0&&Y.__version!==P.version){ye(Y,P,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+S)}let Me={[Qo]:i.REPEAT,[rs]:i.CLAMP_TO_EDGE,[ea]:i.MIRRORED_REPEAT},_e={[ti]:i.NEAREST,[vu]:i.NEAREST_MIPMAP_NEAREST,[ro]:i.NEAREST_MIPMAP_LINEAR,[pi]:i.LINEAR,[Da]:i.LINEAR_MIPMAP_NEAREST,[fs]:i.LINEAR_MIPMAP_LINEAR},Xe={[bu]:i.NEVER,[Au]:i.ALWAYS,[Mu]:i.LESS,[Ic]:i.LEQUAL,[wu]:i.EQUAL,[Tu]:i.GEQUAL,[Su]:i.GREATER,[Eu]:i.NOTEQUAL};function $e(P,S){if(S.type===oi&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===pi||S.magFilter===Da||S.magFilter===ro||S.magFilter===fs||S.minFilter===pi||S.minFilter===Da||S.minFilter===ro||S.minFilter===fs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Me[S.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Me[S.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Me[S.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,_e[S.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,_e[S.minFilter]),S.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Xe[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ti||S.minFilter!==ro&&S.minFilter!==fs||S.type===oi&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function gt(P,S){let Y=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",L));let fe=S.source,K=f.get(fe);K===void 0&&(K={},f.set(fe,K));let le=Z(S);if(le!==P.__cacheKey){K[le]===void 0&&(K[le]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),K[le].usedTimes++;let Re=K[P.__cacheKey];Re!==void 0&&(K[P.__cacheKey].usedTimes--,Re.usedTimes===0&&_(S)),P.__cacheKey=le,P.__webglTexture=K[le].texture}return Y}function ae(P,S,Y){let fe=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(fe=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(fe=i.TEXTURE_3D);let K=gt(P,S),le=S.source;t.bindTexture(fe,P.__webglTexture,i.TEXTURE0+Y);let Re=n.get(le);if(le.version!==Re.__version||K===!0){t.activeTexture(i.TEXTURE0+Y);let Te=Dt.getPrimaries(Dt.workingColorSpace),Ie=S.colorSpace===Yi?null:Dt.getPrimaries(S.colorSpace),ut=S.colorSpace===Yi||Te===Ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let we=b(S.image,!1,s.maxTextureSize);we=rt(S,we);let We=r.convert(S.format,S.colorSpace),Q=r.convert(S.type),xe=R(S.internalFormat,We,Q,S.colorSpace,S.isVideoTexture);$e(fe,S);let he,Be=S.mipmaps,be=S.isVideoTexture!==!0,st=Re.__version===void 0||K===!0,O=le.dataReady,me=B(S,we);if(S.isDepthTexture)xe=w(S.format===Is,S.type),st&&(be?t.texStorage2D(i.TEXTURE_2D,1,xe,we.width,we.height):t.texImage2D(i.TEXTURE_2D,0,xe,we.width,we.height,0,We,Q,null));else if(S.isDataTexture)if(Be.length>0){be&&st&&t.texStorage2D(i.TEXTURE_2D,me,xe,Be[0].width,Be[0].height);for(let j=0,ce=Be.length;j<ce;j++)he=Be[j],be?O&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,he.width,he.height,We,Q,he.data):t.texImage2D(i.TEXTURE_2D,j,xe,he.width,he.height,0,We,Q,he.data);S.generateMipmaps=!1}else be?(st&&t.texStorage2D(i.TEXTURE_2D,me,xe,we.width,we.height),O&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,we.width,we.height,We,Q,we.data)):t.texImage2D(i.TEXTURE_2D,0,xe,we.width,we.height,0,We,Q,we.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){be&&st&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,xe,Be[0].width,Be[0].height,we.depth);for(let j=0,ce=Be.length;j<ce;j++)if(he=Be[j],S.format!==ai)if(We!==null)if(be){if(O)if(S.layerUpdates.size>0){let Pe=Oc(he.width,he.height,S.format,S.type);for(let Ue of S.layerUpdates){let ft=he.data.subarray(Ue*Pe/he.data.BYTES_PER_ELEMENT,(Ue+1)*Pe/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,Ue,he.width,he.height,1,We,ft)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,he.width,he.height,we.depth,We,he.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,xe,he.width,he.height,we.depth,0,he.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?O&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,he.width,he.height,we.depth,We,Q,he.data):t.texImage3D(i.TEXTURE_2D_ARRAY,j,xe,he.width,he.height,we.depth,0,We,Q,he.data)}else{be&&st&&t.texStorage2D(i.TEXTURE_2D,me,xe,Be[0].width,Be[0].height);for(let j=0,ce=Be.length;j<ce;j++)he=Be[j],S.format!==ai?We!==null?be?O&&t.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,he.width,he.height,We,he.data):t.compressedTexImage2D(i.TEXTURE_2D,j,xe,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?O&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,he.width,he.height,We,Q,he.data):t.texImage2D(i.TEXTURE_2D,j,xe,he.width,he.height,0,We,Q,he.data)}else if(S.isDataArrayTexture)if(be){if(st&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,xe,we.width,we.height,we.depth),O)if(S.layerUpdates.size>0){let j=Oc(we.width,we.height,S.format,S.type);for(let ce of S.layerUpdates){let Pe=we.data.subarray(ce*j/we.data.BYTES_PER_ELEMENT,(ce+1)*j/we.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ce,we.width,we.height,1,We,Q,Pe)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,we.width,we.height,we.depth,We,Q,we.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,xe,we.width,we.height,we.depth,0,We,Q,we.data);else if(S.isData3DTexture)be?(st&&t.texStorage3D(i.TEXTURE_3D,me,xe,we.width,we.height,we.depth),O&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,we.width,we.height,we.depth,We,Q,we.data)):t.texImage3D(i.TEXTURE_3D,0,xe,we.width,we.height,we.depth,0,We,Q,we.data);else if(S.isFramebufferTexture){if(st)if(be)t.texStorage2D(i.TEXTURE_2D,me,xe,we.width,we.height);else{let j=we.width,ce=we.height;for(let Pe=0;Pe<me;Pe++)t.texImage2D(i.TEXTURE_2D,Pe,xe,j,ce,0,We,Q,null),j>>=1,ce>>=1}}else if(Be.length>0){if(be&&st){let j=Oe(Be[0]);t.texStorage2D(i.TEXTURE_2D,me,xe,j.width,j.height)}for(let j=0,ce=Be.length;j<ce;j++)he=Be[j],be?O&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,We,Q,he):t.texImage2D(i.TEXTURE_2D,j,xe,We,Q,he);S.generateMipmaps=!1}else if(be){if(st){let j=Oe(we);t.texStorage2D(i.TEXTURE_2D,me,xe,j.width,j.height)}O&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,We,Q,we)}else t.texImage2D(i.TEXTURE_2D,0,xe,We,Q,we);g(S)&&p(fe),Re.__version=le.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function ye(P,S,Y){if(S.image.length!==6)return;let fe=gt(P,S),K=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+Y);let le=n.get(K);if(K.version!==le.__version||fe===!0){t.activeTexture(i.TEXTURE0+Y);let Re=Dt.getPrimaries(Dt.workingColorSpace),Te=S.colorSpace===Yi?null:Dt.getPrimaries(S.colorSpace),Ie=S.colorSpace===Yi||Re===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let ut=S.isCompressedTexture||S.image[0].isCompressedTexture,we=S.image[0]&&S.image[0].isDataTexture,We=[];for(let ce=0;ce<6;ce++)!ut&&!we?We[ce]=b(S.image[ce],!0,s.maxCubemapSize):We[ce]=we?S.image[ce].image:S.image[ce],We[ce]=rt(S,We[ce]);let Q=We[0],xe=r.convert(S.format,S.colorSpace),he=r.convert(S.type),Be=R(S.internalFormat,xe,he,S.colorSpace),be=S.isVideoTexture!==!0,st=le.__version===void 0||fe===!0,O=K.dataReady,me=B(S,Q);$e(i.TEXTURE_CUBE_MAP,S);let j;if(ut){be&&st&&t.texStorage2D(i.TEXTURE_CUBE_MAP,me,Be,Q.width,Q.height);for(let ce=0;ce<6;ce++){j=We[ce].mipmaps;for(let Pe=0;Pe<j.length;Pe++){let Ue=j[Pe];S.format!==ai?xe!==null?be?O&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Pe,0,0,Ue.width,Ue.height,xe,Ue.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Pe,Be,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):be?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Pe,0,0,Ue.width,Ue.height,xe,he,Ue.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Pe,Be,Ue.width,Ue.height,0,xe,he,Ue.data)}}}else{if(j=S.mipmaps,be&&st){j.length>0&&me++;let ce=Oe(We[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,me,Be,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(we){be?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,We[ce].width,We[ce].height,xe,he,We[ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Be,We[ce].width,We[ce].height,0,xe,he,We[ce].data);for(let Pe=0;Pe<j.length;Pe++){let ft=j[Pe].image[ce].image;be?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Pe+1,0,0,ft.width,ft.height,xe,he,ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Pe+1,Be,ft.width,ft.height,0,xe,he,ft.data)}}else{be?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,xe,he,We[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Be,xe,he,We[ce]);for(let Pe=0;Pe<j.length;Pe++){let Ue=j[Pe];be?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Pe+1,0,0,xe,he,Ue.image[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Pe+1,Be,xe,he,Ue.image[ce])}}}g(S)&&p(i.TEXTURE_CUBE_MAP),le.__version=K.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function Ce(P,S,Y,fe,K,le){let Re=r.convert(Y.format,Y.colorSpace),Te=r.convert(Y.type),Ie=R(Y.internalFormat,Re,Te,Y.colorSpace),ut=n.get(S),we=n.get(Y);if(we.__renderTarget=S,!ut.__hasExternalTextures){let We=Math.max(1,S.width>>le),Q=Math.max(1,S.height>>le);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,le,Ie,We,Q,S.depth,0,Re,Te,null):t.texImage2D(K,le,Ie,We,Q,0,Re,Te,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),tt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,K,we.__webglTexture,0,it(S)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,fe,K,we.__webglTexture,le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ee(P,S,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,P),S.depthBuffer){let fe=S.depthTexture,K=fe&&fe.isDepthTexture?fe.type:null,le=w(S.stencilBuffer,K),Re=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=it(S);tt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te,le,S.width,S.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te,le,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,le,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,P)}else{let fe=S.textures;for(let K=0;K<fe.length;K++){let le=fe[K],Re=r.convert(le.format,le.colorSpace),Te=r.convert(le.type),Ie=R(le.internalFormat,Re,Te,le.colorSpace),ut=it(S);Y&&tt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,Ie,S.width,S.height):tt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut,Ie,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Ie,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function re(P,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let fe=n.get(S.depthTexture);fe.__renderTarget=S,(!fe.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),oe(S.depthTexture,0);let K=fe.__webglTexture,le=it(S);if(S.depthTexture.format===As)tt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(S.depthTexture.format===Is)tt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function ve(P){let S=n.get(P),Y=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let fe=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),fe){let K=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,fe.removeEventListener("dispose",K)};fe.addEventListener("dispose",K),S.__depthDisposeCallback=K}S.__boundDepthTexture=fe}if(P.depthTexture&&!S.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");re(S.__webglFramebuffer,P)}else if(Y){S.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[fe]),S.__webglDepthbuffer[fe]===void 0)S.__webglDepthbuffer[fe]=i.createRenderbuffer(),Ee(S.__webglDepthbuffer[fe],P,!1);else{let K=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=S.__webglDepthbuffer[fe];i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,le)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Ee(S.__webglDepthbuffer,P,!1);else{let fe=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,K)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ye(P,S,Y){let fe=n.get(P);S!==void 0&&Ce(fe.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&ve(P)}function Et(P){let S=P.texture,Y=n.get(P),fe=n.get(S);P.addEventListener("dispose",I);let K=P.textures,le=P.isWebGLCubeRenderTarget===!0,Re=K.length>1;if(Re||(fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture()),fe.__version=S.version,o.memory.textures++),le){Y.__webglFramebuffer=[];for(let Te=0;Te<6;Te++)if(S.mipmaps&&S.mipmaps.length>0){Y.__webglFramebuffer[Te]=[];for(let Ie=0;Ie<S.mipmaps.length;Ie++)Y.__webglFramebuffer[Te][Ie]=i.createFramebuffer()}else Y.__webglFramebuffer[Te]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Te=0;Te<S.mipmaps.length;Te++)Y.__webglFramebuffer[Te]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Re)for(let Te=0,Ie=K.length;Te<Ie;Te++){let ut=n.get(K[Te]);ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&tt(P)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Te=0;Te<K.length;Te++){let Ie=K[Te];Y.__webglColorRenderbuffer[Te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[Te]);let ut=r.convert(Ie.format,Ie.colorSpace),we=r.convert(Ie.type),We=R(Ie.internalFormat,ut,we,Ie.colorSpace,P.isXRRenderTarget===!0),Q=it(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,We,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,Y.__webglColorRenderbuffer[Te])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),Ee(Y.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(le){t.bindTexture(i.TEXTURE_CUBE_MAP,fe.__webglTexture),$e(i.TEXTURE_CUBE_MAP,S);for(let Te=0;Te<6;Te++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ie=0;Ie<S.mipmaps.length;Ie++)Ce(Y.__webglFramebuffer[Te][Ie],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ie);else Ce(Y.__webglFramebuffer[Te],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0);g(S)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let Te=0,Ie=K.length;Te<Ie;Te++){let ut=K[Te],we=n.get(ut);t.bindTexture(i.TEXTURE_2D,we.__webglTexture),$e(i.TEXTURE_2D,ut),Ce(Y.__webglFramebuffer,P,ut,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,0),g(ut)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let Te=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Te=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Te,fe.__webglTexture),$e(Te,S),S.mipmaps&&S.mipmaps.length>0)for(let Ie=0;Ie<S.mipmaps.length;Ie++)Ce(Y.__webglFramebuffer[Ie],P,S,i.COLOR_ATTACHMENT0,Te,Ie);else Ce(Y.__webglFramebuffer,P,S,i.COLOR_ATTACHMENT0,Te,0);g(S)&&p(Te),t.unbindTexture()}P.depthBuffer&&ve(P)}function lt(P){let S=P.textures;for(let Y=0,fe=S.length;Y<fe;Y++){let K=S[Y];if(g(K)){let le=E(P),Re=n.get(K).__webglTexture;t.bindTexture(le,Re),p(le),t.unbindTexture()}}}let ht=[],D=[];function Ut(P){if(P.samples>0){if(tt(P)===!1){let S=P.textures,Y=P.width,fe=P.height,K=i.COLOR_BUFFER_BIT,le=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(P),Te=S.length>1;if(Te)for(let Ie=0;Ie<S.length;Ie++)t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Ie=0;Ie<S.length;Ie++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),Te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[Ie]);let ut=n.get(S[Ie]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ut,0)}i.blitFramebuffer(0,0,Y,fe,0,0,Y,fe,K,i.NEAREST),l===!0&&(ht.length=0,D.length=0,ht.push(i.COLOR_ATTACHMENT0+Ie),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ht.push(le),D.push(le),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ht))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Te)for(let Ie=0;Ie<S.length;Ie++){t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,Re.__webglColorRenderbuffer[Ie]);let ut=n.get(S[Ie]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,ut,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let S=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function it(P){return Math.min(s.maxSamples,P.samples)}function tt(P){let S=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Qe(P){let S=o.render.frame;d.get(P)!==S&&(d.set(P,S),P.update())}function rt(P,S){let Y=P.colorSpace,fe=P.format,K=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Y!==ni&&Y!==Yi&&(Dt.getTransfer(Y)===Gt?(fe!==ai||K!==Ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),S}function Oe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=W,this.setTexture2D=oe,this.setTexture2DArray=q,this.setTexture3D=de,this.setTextureCube=J,this.rebindTextures=Ye,this.setupRenderTarget=Et,this.updateRenderTargetMipmap=lt,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=tt}function i0(i,e){function t(n,s=Yi){let r,o=Dt.getTransfer(s);if(n===Ti)return i.UNSIGNED_BYTE;if(n===ka)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Na)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Mc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_c)return i.BYTE;if(n===bc)return i.SHORT;if(n===Sr)return i.UNSIGNED_SHORT;if(n===Ua)return i.INT;if(n===ps)return i.UNSIGNED_INT;if(n===oi)return i.FLOAT;if(n===Er)return i.HALF_FLOAT;if(n===wc)return i.ALPHA;if(n===Sc)return i.RGB;if(n===ai)return i.RGBA;if(n===Ec)return i.LUMINANCE;if(n===Tc)return i.LUMINANCE_ALPHA;if(n===As)return i.DEPTH_COMPONENT;if(n===Is)return i.DEPTH_STENCIL;if(n===Ac)return i.RED;if(n===Fa)return i.RED_INTEGER;if(n===Cc)return i.RG;if(n===Oa)return i.RG_INTEGER;if(n===Ba)return i.RGBA_INTEGER;if(n===oo||n===ao||n===lo||n===co)if(o===Gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===oo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===oo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===za||n===Va||n===Ha||n===Ga)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===za)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ha)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wa||n===Xa||n===qa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wa||n===Xa)return o===Gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qa)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ya||n===$a||n===Za||n===Ja||n===Ka||n===ja||n===Qa||n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===ol)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ya)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$a)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Za)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ja)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ka)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ja)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qa)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===el)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tl)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nl)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===il)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sl)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rl)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ol)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ho||n===al||n===ll)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ho)return o===Gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rc||n===cl||n===hl||n===ul)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ho)return r.COMPRESSED_RED_RGTC1_EXT;if(n===cl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===hl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var s0={type:"move"},vo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let b of e.hand.values()){let g=t.getJointPose(b,n),p=this._getHandJoint(c,b);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=d.position.distanceTo(h.position),m=.02,u=.005;c.inputState.pinching&&f>m+u?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-u&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(s0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new bn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},r0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o0=`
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

}`,Kc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Jn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Kn({vertexShader:r0,fragmentShader:o0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $t(new xi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jc=class extends Wi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,d=null,h=null,f=null,m=null,u=null,b=new Kc,g=t.getContextAttributes(),p=null,E=null,R=[],w=[],B=new It,L=null,I=new _n;I.viewport=new Wt;let z=new _n;z.viewport=new Wt;let _=[I,z],M=new Ma,F=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let ye=R[ae];return ye===void 0&&(ye=new vo,R[ae]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(ae){let ye=R[ae];return ye===void 0&&(ye=new vo,R[ae]=ye),ye.getGripSpace()},this.getHand=function(ae){let ye=R[ae];return ye===void 0&&(ye=new vo,R[ae]=ye),ye.getHandSpace()};function G(ae){let ye=w.indexOf(ae.inputSource);if(ye===-1)return;let Ce=R[ye];Ce!==void 0&&(Ce.update(ae.inputSource,ae.frame,c||o),Ce.dispatchEvent({type:ae.type,data:ae.inputSource}))}function Z(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",oe);for(let ae=0;ae<R.length;ae++){let ye=w[ae];ye!==null&&(w[ae]=null,R[ae].disconnect(ye))}F=null,W=null,b.reset(),e.setRenderTarget(p),m=null,f=null,h=null,s=null,E=null,gt.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(B.width,B.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){r=ae,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){a=ae,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ae){c=ae},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return h},this.getFrame=function(){return u},this.getSession=function(){return s},this.setSession=async function(ae){if(s=ae,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",oe),g.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(B),s.renderState.layers===void 0){let ye={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,ye),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),E=new ii(m.framebufferWidth,m.framebufferHeight,{format:ai,type:Ti,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let ye=null,Ce=null,Ee=null;g.depth&&(Ee=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=g.stencil?Is:As,Ce=g.stencil?zs:ps);let re={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:r};h=new XRWebGLBinding(s,t),f=h.createProjectionLayer(re),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),E=new ii(f.textureWidth,f.textureHeight,{format:ai,type:Ti,depthTexture:new Kr(f.textureWidth,f.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),gt.setContext(s),gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function oe(ae){for(let ye=0;ye<ae.removed.length;ye++){let Ce=ae.removed[ye],Ee=w.indexOf(Ce);Ee>=0&&(w[Ee]=null,R[Ee].disconnect(Ce))}for(let ye=0;ye<ae.added.length;ye++){let Ce=ae.added[ye],Ee=w.indexOf(Ce);if(Ee===-1){for(let ve=0;ve<R.length;ve++)if(ve>=w.length){w.push(Ce),Ee=ve;break}else if(w[ve]===null){w[ve]=Ce,Ee=ve;break}if(Ee===-1)break}let re=R[Ee];re&&re.connect(Ce)}}let q=new X,de=new X;function J(ae,ye,Ce){q.setFromMatrixPosition(ye.matrixWorld),de.setFromMatrixPosition(Ce.matrixWorld);let Ee=q.distanceTo(de),re=ye.projectionMatrix.elements,ve=Ce.projectionMatrix.elements,Ye=re[14]/(re[10]-1),Et=re[14]/(re[10]+1),lt=(re[9]+1)/re[5],ht=(re[9]-1)/re[5],D=(re[8]-1)/re[0],Ut=(ve[8]+1)/ve[0],it=Ye*D,tt=Ye*Ut,Qe=Ee/(-D+Ut),rt=Qe*-D;if(ye.matrixWorld.decompose(ae.position,ae.quaternion,ae.scale),ae.translateX(rt),ae.translateZ(Qe),ae.matrixWorld.compose(ae.position,ae.quaternion,ae.scale),ae.matrixWorldInverse.copy(ae.matrixWorld).invert(),re[10]===-1)ae.projectionMatrix.copy(ye.projectionMatrix),ae.projectionMatrixInverse.copy(ye.projectionMatrixInverse);else{let Oe=Ye+Qe,P=Et+Qe,S=it-rt,Y=tt+(Ee-rt),fe=lt*Et/P*Oe,K=ht*Et/P*Oe;ae.projectionMatrix.makePerspective(S,Y,fe,K,Oe,P),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert()}}function Me(ae,ye){ye===null?ae.matrixWorld.copy(ae.matrix):ae.matrixWorld.multiplyMatrices(ye.matrixWorld,ae.matrix),ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(s===null)return;let ye=ae.near,Ce=ae.far;b.texture!==null&&(b.depthNear>0&&(ye=b.depthNear),b.depthFar>0&&(Ce=b.depthFar)),M.near=z.near=I.near=ye,M.far=z.far=I.far=Ce,(F!==M.near||W!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),F=M.near,W=M.far),I.layers.mask=ae.layers.mask|2,z.layers.mask=ae.layers.mask|4,M.layers.mask=I.layers.mask|z.layers.mask;let Ee=ae.parent,re=M.cameras;Me(M,Ee);for(let ve=0;ve<re.length;ve++)Me(re[ve],Ee);re.length===2?J(M,I,z):M.projectionMatrix.copy(I.projectionMatrix),_e(ae,M,Ee)};function _e(ae,ye,Ce){Ce===null?ae.matrix.copy(ye.matrixWorld):(ae.matrix.copy(Ce.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(ye.matrixWorld)),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(ye.projectionMatrix),ae.projectionMatrixInverse.copy(ye.projectionMatrixInverse),ae.isPerspectiveCamera&&(ae.fov=mr*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(ae){l=ae,f!==null&&(f.fixedFoveation=ae),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ae)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(M)};let Xe=null;function $e(ae,ye){if(d=ye.getViewerPose(c||o),u=ye,d!==null){let Ce=d.views;m!==null&&(e.setRenderTargetFramebuffer(E,m.framebuffer),e.setRenderTarget(E));let Ee=!1;Ce.length!==M.cameras.length&&(M.cameras.length=0,Ee=!0);for(let ve=0;ve<Ce.length;ve++){let Ye=Ce[ve],Et=null;if(m!==null)Et=m.getViewport(Ye);else{let ht=h.getViewSubImage(f,Ye);Et=ht.viewport,ve===0&&(e.setRenderTargetTextures(E,ht.colorTexture,f.ignoreDepthValues?void 0:ht.depthStencilTexture),e.setRenderTarget(E))}let lt=_[ve];lt===void 0&&(lt=new _n,lt.layers.enable(ve),lt.viewport=new Wt,_[ve]=lt),lt.matrix.fromArray(Ye.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(Ye.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(Et.x,Et.y,Et.width,Et.height),ve===0&&(M.matrix.copy(lt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Ee===!0&&M.cameras.push(lt)}let re=s.enabledFeatures;if(re&&re.includes("depth-sensing")){let ve=h.getDepthInformation(Ce[0]);ve&&ve.isValid&&ve.texture&&b.init(e,ve,s.renderState)}}for(let Ce=0;Ce<R.length;Ce++){let Ee=w[Ce],re=R[Ce];Ee!==null&&re!==void 0&&re.update(Ee,ye,c||o)}Xe&&Xe(ae,ye),ye.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ye}),u=null}let gt=new id;gt.setAnimationLoop($e),this.setAnimationLoop=function(ae){Xe=ae},this.dispose=function(){}}},Xs=new gi,a0=new Lt;function l0(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,kc(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,E,R,w){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),d(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&m(g,p,w)):p.isMeshMatcapMaterial?(r(g,p),u(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),b(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,E,R):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===cn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===cn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let E=e.get(p),R=E.envMap,w=E.envMapRotation;R&&(g.envMap.value=R,Xs.copy(w),Xs.x*=-1,Xs.y*=-1,Xs.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Xs.y*=-1,Xs.z*=-1),g.envMapRotation.value.setFromMatrix4(a0.makeRotationFromEuler(Xs)),g.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,E,R){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*E,g.scale.value=R*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function d(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function m(g,p,E){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===cn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function u(g,p){p.matcap&&(g.matcap.value=p.matcap)}function b(g,p){let E=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function c0(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,R){let w=R.program;n.uniformBlockBinding(E,w)}function c(E,R){let w=s[E.id];w===void 0&&(u(E),w=d(E),s[E.id]=w,E.addEventListener("dispose",g));let B=R.program;n.updateUBOMapping(E,B);let L=e.render.frame;r[E.id]!==L&&(f(E),r[E.id]=L)}function d(E){let R=h();E.__bindingPointIndex=R;let w=i.createBuffer(),B=E.__size,L=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,B,L),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,R,w),w}function h(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){let R=s[E.id],w=E.uniforms,B=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let L=0,I=w.length;L<I;L++){let z=Array.isArray(w[L])?w[L]:[w[L]];for(let _=0,M=z.length;_<M;_++){let F=z[_];if(m(F,L,_,B)===!0){let W=F.__offset,G=Array.isArray(F.value)?F.value:[F.value],Z=0;for(let oe=0;oe<G.length;oe++){let q=G[oe],de=b(q);typeof q=="number"||typeof q=="boolean"?(F.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,W+Z,F.__data)):q.isMatrix3?(F.__data[0]=q.elements[0],F.__data[1]=q.elements[1],F.__data[2]=q.elements[2],F.__data[3]=0,F.__data[4]=q.elements[3],F.__data[5]=q.elements[4],F.__data[6]=q.elements[5],F.__data[7]=0,F.__data[8]=q.elements[6],F.__data[9]=q.elements[7],F.__data[10]=q.elements[8],F.__data[11]=0):(q.toArray(F.__data,Z),Z+=de.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,F.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(E,R,w,B){let L=E.value,I=R+"_"+w;if(B[I]===void 0)return typeof L=="number"||typeof L=="boolean"?B[I]=L:B[I]=L.clone(),!0;{let z=B[I];if(typeof L=="number"||typeof L=="boolean"){if(z!==L)return B[I]=L,!0}else if(z.equals(L)===!1)return z.copy(L),!0}return!1}function u(E){let R=E.uniforms,w=0,B=16;for(let I=0,z=R.length;I<z;I++){let _=Array.isArray(R[I])?R[I]:[R[I]];for(let M=0,F=_.length;M<F;M++){let W=_[M],G=Array.isArray(W.value)?W.value:[W.value];for(let Z=0,oe=G.length;Z<oe;Z++){let q=G[Z],de=b(q),J=w%B,Me=J%de.boundary,_e=J+Me;w+=Me,_e!==0&&B-_e<de.storage&&(w+=B-_e),W.__data=new Float32Array(de.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=w,w+=de.storage}}}let L=w%B;return L>0&&(w+=B-L),E.__size=w,E.__cache={},this}function b(E){let R={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(R.boundary=4,R.storage=4):E.isVector2?(R.boundary=8,R.storage=8):E.isVector3||E.isColor?(R.boundary=16,R.storage=12):E.isVector4?(R.boundary=16,R.storage=16):E.isMatrix3?(R.boundary=48,R.storage=48):E.isMatrix4?(R.boundary=64,R.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),R}function g(E){let R=E.target;R.removeEventListener("dispose",g);let w=o.indexOf(R.__bindingPointIndex);o.splice(w,1),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function p(){for(let E in s)i.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Rr=class{constructor(e={}){let{canvas:t=Cu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let u=new Uint32Array(4),b=new Int32Array(4),g=null,p=null,E=[],R=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Mn,this.toneMapping=jn,this.toneMappingExposure=1;let w=this,B=!1,L=0,I=0,z=null,_=-1,M=null,F=new Wt,W=new Wt,G=null,Z=new mt(0),oe=0,q=t.width,de=t.height,J=1,Me=null,_e=null,Xe=new Wt(0,0,q,de),$e=new Wt(0,0,q,de),gt=!1,ae=new yr,ye=!1,Ce=!1,Ee=new Lt,re=new Lt,ve=new X,Ye=new Wt,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function ht(){return z===null?J:1}let D=n;function Ut(A,H){return t.getContext(A,H)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${wa}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),D===null){let H="webgl2";if(D=Ut(H,A),D===null)throw Ut(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let it,tt,Qe,rt,Oe,P,S,Y,fe,K,le,Re,Te,Ie,ut,we,We,Q,xe,he,Be,be,st,O;function me(){it=new Tg(D),it.init(),be=new i0(D,it),tt=new _g(D,it,e,be),Qe=new t0(D,it),tt.reverseDepthBuffer&&f&&Qe.buffers.depth.setReversed(!0),rt=new Rg(D),Oe=new Hv,P=new n0(D,it,Qe,Oe,tt,be,rt),S=new Mg(w),Y=new Eg(w),fe=new Nf(D),st=new xg(D,fe),K=new Ag(D,fe,rt,st),le=new Pg(D,K,fe,rt),xe=new Ig(D,tt,P),we=new bg(Oe),Re=new Vv(w,S,Y,it,tt,st,we),Te=new l0(w,Oe),Ie=new Wv,ut=new Jv(it),Q=new vg(w,S,Y,Qe,le,m,l),We=new Qv(w,le,tt),O=new c0(D,rt,tt,Qe),he=new yg(D,it,rt),Be=new Cg(D,it,rt),rt.programs=Re.programs,w.capabilities=tt,w.extensions=it,w.properties=Oe,w.renderLists=Ie,w.shadowMap=We,w.state=Qe,w.info=rt}me();let j=new jc(w,D);this.xr=j,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let A=it.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=it.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(A){A!==void 0&&(J=A,this.setSize(q,de,!1))},this.getSize=function(A){return A.set(q,de)},this.setSize=function(A,H,ee=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=A,de=H,t.width=Math.floor(A*J),t.height=Math.floor(H*J),ee===!0&&(t.style.width=A+"px",t.style.height=H+"px"),this.setViewport(0,0,A,H)},this.getDrawingBufferSize=function(A){return A.set(q*J,de*J).floor()},this.setDrawingBufferSize=function(A,H,ee){q=A,de=H,J=ee,t.width=Math.floor(A*ee),t.height=Math.floor(H*ee),this.setViewport(0,0,A,H)},this.getCurrentViewport=function(A){return A.copy(F)},this.getViewport=function(A){return A.copy(Xe)},this.setViewport=function(A,H,ee,v){A.isVector4?Xe.set(A.x,A.y,A.z,A.w):Xe.set(A,H,ee,v),Qe.viewport(F.copy(Xe).multiplyScalar(J).round())},this.getScissor=function(A){return A.copy($e)},this.setScissor=function(A,H,ee,v){A.isVector4?$e.set(A.x,A.y,A.z,A.w):$e.set(A,H,ee,v),Qe.scissor(W.copy($e).multiplyScalar(J).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(A){Qe.setScissorTest(gt=A)},this.setOpaqueSort=function(A){Me=A},this.setTransparentSort=function(A){_e=A},this.getClearColor=function(A){return A.copy(Q.getClearColor())},this.setClearColor=function(){Q.setClearColor.apply(Q,arguments)},this.getClearAlpha=function(){return Q.getClearAlpha()},this.setClearAlpha=function(){Q.setClearAlpha.apply(Q,arguments)},this.clear=function(A=!0,H=!0,ee=!0){let v=0;if(A){let T=!1;if(z!==null){let V=z.texture.format;T=V===Ba||V===Oa||V===Fa}if(T){let V=z.texture.type,ie=V===Ti||V===ps||V===Sr||V===zs||V===ka||V===Na,pe=Q.getClearColor(),Ae=Q.getClearAlpha(),Ze=pe.r,Fe=pe.g,He=pe.b;ie?(u[0]=Ze,u[1]=Fe,u[2]=He,u[3]=Ae,D.clearBufferuiv(D.COLOR,0,u)):(b[0]=Ze,b[1]=Fe,b[2]=He,b[3]=Ae,D.clearBufferiv(D.COLOR,0,b))}else v|=D.COLOR_BUFFER_BIT}H&&(v|=D.DEPTH_BUFFER_BIT),ee&&(v|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(v)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),Q.dispose(),Ie.dispose(),ut.dispose(),Oe.dispose(),S.dispose(),Y.dispose(),le.dispose(),st.dispose(),O.dispose(),Re.dispose(),j.dispose(),j.removeEventListener("sessionstart",on),j.removeEventListener("sessionend",gn),Rn.stop()};function ce(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function Pe(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;let A=rt.autoReset,H=We.enabled,ee=We.autoUpdate,v=We.needsUpdate,T=We.type;me(),rt.autoReset=A,We.enabled=H,We.autoUpdate=ee,We.needsUpdate=v,We.type=T}function Ue(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ft(A){let H=A.target;H.removeEventListener("dispose",ft),Ot(H)}function Ot(A){zt(A),Oe.remove(A)}function zt(A){let H=Oe.get(A).programs;H!==void 0&&(H.forEach(function(ee){Re.releaseProgram(ee)}),A.isShaderMaterial&&Re.releaseShaderCache(A))}this.renderBufferDirect=function(A,H,ee,v,T,V){H===null&&(H=Et);let ie=T.isMesh&&T.matrixWorld.determinant()<0,pe=Ji(A,H,ee,v,T);Qe.setMaterial(v,ie);let Ae=ee.index,Ze=1;if(v.wireframe===!0){if(Ae=K.getWireframeAttribute(ee),Ae===void 0)return;Ze=2}let Fe=ee.drawRange,He=ee.attributes.position,_t=Fe.start*Ze,dt=(Fe.start+Fe.count)*Ze;V!==null&&(_t=Math.max(_t,V.start*Ze),dt=Math.min(dt,(V.start+V.count)*Ze)),Ae!==null?(_t=Math.max(_t,0),dt=Math.min(dt,Ae.count)):He!=null&&(_t=Math.max(_t,0),dt=Math.min(dt,He.count));let Xt=dt-_t;if(Xt<0||Xt===1/0)return;st.setup(T,v,pe,ee,Ae);let Nt,bt=he;if(Ae!==null&&(Nt=fe.get(Ae),bt=Be,bt.setIndex(Nt)),T.isMesh)v.wireframe===!0?(Qe.setLineWidth(v.wireframeLinewidth*ht()),bt.setMode(D.LINES)):bt.setMode(D.TRIANGLES);else if(T.isLine){let ot=v.linewidth;ot===void 0&&(ot=1),Qe.setLineWidth(ot*ht()),T.isLineSegments?bt.setMode(D.LINES):T.isLineLoop?bt.setMode(D.LINE_LOOP):bt.setMode(D.LINE_STRIP)}else T.isPoints?bt.setMode(D.POINTS):T.isSprite&&bt.setMode(D.TRIANGLES);if(T.isBatchedMesh)if(T._multiDrawInstances!==null)bt.renderMultiDrawInstances(T._multiDrawStarts,T._multiDrawCounts,T._multiDrawCount,T._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))bt.renderMultiDraw(T._multiDrawStarts,T._multiDrawCounts,T._multiDrawCount);else{let ot=T._multiDrawStarts,Yt=T._multiDrawCounts,xt=T._multiDrawCount,Fn=Ae?fe.get(Ae).bytesPerElement:1,li=Oe.get(v).currentProgram.getUniforms();for(let Ct=0;Ct<xt;Ct++)li.setValue(D,"_gl_DrawID",Ct),bt.render(ot[Ct]/Fn,Yt[Ct])}else if(T.isInstancedMesh)bt.renderInstances(_t,Xt,T.count);else if(ee.isInstancedBufferGeometry){let ot=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Yt=Math.min(ee.instanceCount,ot);bt.renderInstances(_t,Xt,Yt)}else bt.render(_t,Xt)};function yt(A,H,ee){A.transparent===!0&&A.side===Sn&&A.forceSinglePass===!1?(A.side=cn,A.needsUpdate=!0,kt(A,H,ee),A.side=Zn,A.needsUpdate=!0,kt(A,H,ee),A.side=Sn):kt(A,H,ee)}this.compile=function(A,H,ee=null){ee===null&&(ee=A),p=ut.get(ee),p.init(H),R.push(p),ee.traverseVisible(function(T){T.isLight&&T.layers.test(H.layers)&&(p.pushLight(T),T.castShadow&&p.pushShadow(T))}),A!==ee&&A.traverseVisible(function(T){T.isLight&&T.layers.test(H.layers)&&(p.pushLight(T),T.castShadow&&p.pushShadow(T))}),p.setupLights();let v=new Set;return A.traverse(function(T){if(!(T.isMesh||T.isPoints||T.isLine||T.isSprite))return;let V=T.material;if(V)if(Array.isArray(V))for(let ie=0;ie<V.length;ie++){let pe=V[ie];yt(pe,ee,T),v.add(pe)}else yt(V,ee,T),v.add(V)}),R.pop(),p=null,v},this.compileAsync=function(A,H,ee=null){let v=this.compile(A,H,ee);return new Promise(T=>{function V(){if(v.forEach(function(ie){Oe.get(ie).currentProgram.isReady()&&v.delete(ie)}),v.size===0){T(A);return}setTimeout(V,10)}it.get("KHR_parallel_shader_compile")!==null?V():setTimeout(V,10)})};let Jt=null;function Nn(A){Jt&&Jt(A)}function on(){Rn.stop()}function gn(){Rn.start()}let Rn=new id;Rn.setAnimationLoop(Nn),typeof self<"u"&&Rn.setContext(self),this.setAnimationLoop=function(A){Jt=A,j.setAnimationLoop(A),A===null?Rn.stop():Rn.start()},j.addEventListener("sessionstart",on),j.addEventListener("sessionend",gn),this.render=function(A,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(H),H=j.getCamera()),A.isScene===!0&&A.onBeforeRender(w,A,H,z),p=ut.get(A,R.length),p.init(H),R.push(p),re.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),ae.setFromProjectionMatrix(re),Ce=this.localClippingEnabled,ye=we.init(this.clippingPlanes,Ce),g=Ie.get(A,E.length),g.init(),E.push(g),j.enabled===!0&&j.isPresenting===!0){let V=w.xr.getDepthSensingMesh();V!==null&&Vn(V,H,-1/0,w.sortObjects)}Vn(A,H,0,w.sortObjects),g.finish(),w.sortObjects===!0&&g.sort(Me,_e),lt=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,lt&&Q.addToRenderList(g,A),this.info.render.frame++,ye===!0&&we.beginShadows();let ee=p.state.shadowsArray;We.render(ee,A,H),ye===!0&&we.endShadows(),this.info.autoReset===!0&&this.info.reset();let v=g.opaque,T=g.transmissive;if(p.setupLights(),H.isArrayCamera){let V=H.cameras;if(T.length>0)for(let ie=0,pe=V.length;ie<pe;ie++){let Ae=V[ie];nn(v,T,A,Ae)}lt&&Q.render(A);for(let ie=0,pe=V.length;ie<pe;ie++){let Ae=V[ie];Xn(g,A,Ae,Ae.viewport)}}else T.length>0&&nn(v,T,A,H),lt&&Q.render(A),Xn(g,A,H);z!==null&&(P.updateMultisampleRenderTarget(z),P.updateRenderTargetMipmap(z)),A.isScene===!0&&A.onAfterRender(w,A,H),st.resetDefaultState(),_=-1,M=null,R.pop(),R.length>0?(p=R[R.length-1],ye===!0&&we.setGlobalState(w.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?g=E[E.length-1]:g=null};function Vn(A,H,ee,v){if(A.visible===!1)return;if(A.layers.test(H.layers)){if(A.isGroup)ee=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(H);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||ae.intersectsSprite(A)){v&&Ye.setFromMatrixPosition(A.matrixWorld).applyMatrix4(re);let ie=le.update(A),pe=A.material;pe.visible&&g.push(A,ie,pe,ee,Ye.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||ae.intersectsObject(A))){let ie=le.update(A),pe=A.material;if(v&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ye.copy(A.boundingSphere.center)):(ie.boundingSphere===null&&ie.computeBoundingSphere(),Ye.copy(ie.boundingSphere.center)),Ye.applyMatrix4(A.matrixWorld).applyMatrix4(re)),Array.isArray(pe)){let Ae=ie.groups;for(let Ze=0,Fe=Ae.length;Ze<Fe;Ze++){let He=Ae[Ze],_t=pe[He.materialIndex];_t&&_t.visible&&g.push(A,ie,_t,ee,Ye.z,He)}}else pe.visible&&g.push(A,ie,pe,ee,Ye.z,null)}}let V=A.children;for(let ie=0,pe=V.length;ie<pe;ie++)Vn(V[ie],H,ee,v)}function Xn(A,H,ee,v){let T=A.opaque,V=A.transmissive,ie=A.transparent;p.setupLightsView(ee),ye===!0&&we.setGlobalState(w.clippingPlanes,ee),v&&Qe.viewport(F.copy(v)),T.length>0&&Kt(T,H,ee),V.length>0&&Kt(V,H,ee),ie.length>0&&Kt(ie,H,ee),Qe.buffers.depth.setTest(!0),Qe.buffers.depth.setMask(!0),Qe.buffers.color.setMask(!0),Qe.setPolygonOffset(!1)}function nn(A,H,ee,v){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[v.id]===void 0&&(p.state.transmissionRenderTarget[v.id]=new ii(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?Er:Ti,minFilter:fs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Dt.workingColorSpace}));let V=p.state.transmissionRenderTarget[v.id],ie=v.viewport||F;V.setSize(ie.z,ie.w);let pe=w.getRenderTarget();w.setRenderTarget(V),w.getClearColor(Z),oe=w.getClearAlpha(),oe<1&&w.setClearColor(16777215,.5),w.clear(),lt&&Q.render(ee);let Ae=w.toneMapping;w.toneMapping=jn;let Ze=v.viewport;if(v.viewport!==void 0&&(v.viewport=void 0),p.setupLightsView(v),ye===!0&&we.setGlobalState(w.clippingPlanes,v),Kt(A,ee,v),P.updateMultisampleRenderTarget(V),P.updateRenderTargetMipmap(V),it.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let He=0,_t=H.length;He<_t;He++){let dt=H[He],Xt=dt.object,Nt=dt.geometry,bt=dt.material,ot=dt.group;if(bt.side===Sn&&Xt.layers.test(v.layers)){let Yt=bt.side;bt.side=cn,bt.needsUpdate=!0,Hn(Xt,ee,v,Nt,bt,ot),bt.side=Yt,bt.needsUpdate=!0,Fe=!0}}Fe===!0&&(P.updateMultisampleRenderTarget(V),P.updateRenderTargetMipmap(V))}w.setRenderTarget(pe),w.setClearColor(Z,oe),Ze!==void 0&&(v.viewport=Ze),w.toneMapping=Ae}function Kt(A,H,ee){let v=H.isScene===!0?H.overrideMaterial:null;for(let T=0,V=A.length;T<V;T++){let ie=A[T],pe=ie.object,Ae=ie.geometry,Ze=v===null?ie.material:v,Fe=ie.group;pe.layers.test(ee.layers)&&Hn(pe,H,ee,Ae,Ze,Fe)}}function Hn(A,H,ee,v,T,V){A.onBeforeRender(w,H,ee,v,T,V),A.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),T.onBeforeRender(w,H,ee,v,A,V),T.transparent===!0&&T.side===Sn&&T.forceSinglePass===!1?(T.side=cn,T.needsUpdate=!0,w.renderBufferDirect(ee,H,v,T,A,V),T.side=Zn,T.needsUpdate=!0,w.renderBufferDirect(ee,H,v,T,A,V),T.side=Sn):w.renderBufferDirect(ee,H,v,T,A,V),A.onAfterRender(w,H,ee,v,T,V)}function kt(A,H,ee){H.isScene!==!0&&(H=Et);let v=Oe.get(A),T=p.state.lights,V=p.state.shadowsArray,ie=T.state.version,pe=Re.getParameters(A,T.state,V,H,ee),Ae=Re.getProgramCacheKey(pe),Ze=v.programs;v.environment=A.isMeshStandardMaterial?H.environment:null,v.fog=H.fog,v.envMap=(A.isMeshStandardMaterial?Y:S).get(A.envMap||v.environment),v.envMapRotation=v.environment!==null&&A.envMap===null?H.environmentRotation:A.envMapRotation,Ze===void 0&&(A.addEventListener("dispose",ft),Ze=new Map,v.programs=Ze);let Fe=Ze.get(Ae);if(Fe!==void 0){if(v.currentProgram===Fe&&v.lightsStateVersion===ie)return sn(A,pe),Fe}else pe.uniforms=Re.getUniforms(A),A.onBeforeCompile(pe,w),Fe=Re.acquireProgram(pe,Ae),Ze.set(Ae,Fe),v.uniforms=pe.uniforms;let He=v.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(He.clippingPlanes=we.uniform),sn(A,pe),v.needsLights=Di(A),v.lightsStateVersion=ie,v.needsLights&&(He.ambientLightColor.value=T.state.ambient,He.lightProbe.value=T.state.probe,He.directionalLights.value=T.state.directional,He.directionalLightShadows.value=T.state.directionalShadow,He.spotLights.value=T.state.spot,He.spotLightShadows.value=T.state.spotShadow,He.rectAreaLights.value=T.state.rectArea,He.ltc_1.value=T.state.rectAreaLTC1,He.ltc_2.value=T.state.rectAreaLTC2,He.pointLights.value=T.state.point,He.pointLightShadows.value=T.state.pointShadow,He.hemisphereLights.value=T.state.hemi,He.directionalShadowMap.value=T.state.directionalShadowMap,He.directionalShadowMatrix.value=T.state.directionalShadowMatrix,He.spotShadowMap.value=T.state.spotShadowMap,He.spotLightMatrix.value=T.state.spotLightMatrix,He.spotLightMap.value=T.state.spotLightMap,He.pointShadowMap.value=T.state.pointShadowMap,He.pointShadowMatrix.value=T.state.pointShadowMatrix),v.currentProgram=Fe,v.uniformsList=null,Fe}function In(A){if(A.uniformsList===null){let H=A.currentProgram.getUniforms();A.uniformsList=Cr.seqWithValue(H.seq,A.uniforms)}return A.uniformsList}function sn(A,H){let ee=Oe.get(A);ee.outputColorSpace=H.outputColorSpace,ee.batching=H.batching,ee.batchingColor=H.batchingColor,ee.instancing=H.instancing,ee.instancingColor=H.instancingColor,ee.instancingMorph=H.instancingMorph,ee.skinning=H.skinning,ee.morphTargets=H.morphTargets,ee.morphNormals=H.morphNormals,ee.morphColors=H.morphColors,ee.morphTargetsCount=H.morphTargetsCount,ee.numClippingPlanes=H.numClippingPlanes,ee.numIntersection=H.numClipIntersection,ee.vertexAlphas=H.vertexAlphas,ee.vertexTangents=H.vertexTangents,ee.toneMapping=H.toneMapping}function Ji(A,H,ee,v,T){H.isScene!==!0&&(H=Et),P.resetTextureUnits();let V=H.fog,ie=v.isMeshStandardMaterial?H.environment:null,pe=z===null?w.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:ni,Ae=(v.isMeshStandardMaterial?Y:S).get(v.envMap||ie),Ze=v.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,Fe=!!ee.attributes.tangent&&(!!v.normalMap||v.anisotropy>0),He=!!ee.morphAttributes.position,_t=!!ee.morphAttributes.normal,dt=!!ee.morphAttributes.color,Xt=jn;v.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Xt=w.toneMapping);let Nt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,bt=Nt!==void 0?Nt.length:0,ot=Oe.get(v),Yt=p.state.lights;if(ye===!0&&(Ce===!0||A!==M)){let qt=A===M&&v.id===_;we.setState(v,A,qt)}let xt=!1;v.version===ot.__version?(ot.needsLights&&ot.lightsStateVersion!==Yt.state.version||ot.outputColorSpace!==pe||T.isBatchedMesh&&ot.batching===!1||!T.isBatchedMesh&&ot.batching===!0||T.isBatchedMesh&&ot.batchingColor===!0&&T.colorTexture===null||T.isBatchedMesh&&ot.batchingColor===!1&&T.colorTexture!==null||T.isInstancedMesh&&ot.instancing===!1||!T.isInstancedMesh&&ot.instancing===!0||T.isSkinnedMesh&&ot.skinning===!1||!T.isSkinnedMesh&&ot.skinning===!0||T.isInstancedMesh&&ot.instancingColor===!0&&T.instanceColor===null||T.isInstancedMesh&&ot.instancingColor===!1&&T.instanceColor!==null||T.isInstancedMesh&&ot.instancingMorph===!0&&T.morphTexture===null||T.isInstancedMesh&&ot.instancingMorph===!1&&T.morphTexture!==null||ot.envMap!==Ae||v.fog===!0&&ot.fog!==V||ot.numClippingPlanes!==void 0&&(ot.numClippingPlanes!==we.numPlanes||ot.numIntersection!==we.numIntersection)||ot.vertexAlphas!==Ze||ot.vertexTangents!==Fe||ot.morphTargets!==He||ot.morphNormals!==_t||ot.morphColors!==dt||ot.toneMapping!==Xt||ot.morphTargetsCount!==bt)&&(xt=!0):(xt=!0,ot.__version=v.version);let Fn=ot.currentProgram;xt===!0&&(Fn=kt(v,H,T));let li=!1,Ct=!1,ci=!1,Vt=Fn.getUniforms(),vn=ot.uniforms;if(Qe.useProgram(Fn.program)&&(li=!0,Ct=!0,ci=!0),v.id!==_&&(_=v.id,Ct=!0),li||M!==A){Qe.buffers.depth.getReversed()?(Ee.copy(A.projectionMatrix),Iu(Ee),Pu(Ee),Vt.setValue(D,"projectionMatrix",Ee)):Vt.setValue(D,"projectionMatrix",A.projectionMatrix),Vt.setValue(D,"viewMatrix",A.matrixWorldInverse);let en=Vt.map.cameraPosition;en!==void 0&&en.setValue(D,ve.setFromMatrixPosition(A.matrixWorld)),tt.logarithmicDepthBuffer&&Vt.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(v.isMeshPhongMaterial||v.isMeshToonMaterial||v.isMeshLambertMaterial||v.isMeshBasicMaterial||v.isMeshStandardMaterial||v.isShaderMaterial)&&Vt.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),M!==A&&(M=A,Ct=!0,ci=!0)}if(T.isSkinnedMesh){Vt.setOptional(D,T,"bindMatrix"),Vt.setOptional(D,T,"bindMatrixInverse");let qt=T.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),Vt.setValue(D,"boneTexture",qt.boneTexture,P))}T.isBatchedMesh&&(Vt.setOptional(D,T,"batchingTexture"),Vt.setValue(D,"batchingTexture",T._matricesTexture,P),Vt.setOptional(D,T,"batchingIdTexture"),Vt.setValue(D,"batchingIdTexture",T._indirectTexture,P),Vt.setOptional(D,T,"batchingColorTexture"),T._colorsTexture!==null&&Vt.setValue(D,"batchingColorTexture",T._colorsTexture,P));let rn=ee.morphAttributes;if((rn.position!==void 0||rn.normal!==void 0||rn.color!==void 0)&&xe.update(T,ee,Fn),(Ct||ot.receiveShadow!==T.receiveShadow)&&(ot.receiveShadow=T.receiveShadow,Vt.setValue(D,"receiveShadow",T.receiveShadow)),v.isMeshGouraudMaterial&&v.envMap!==null&&(vn.envMap.value=Ae,vn.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),v.isMeshStandardMaterial&&v.envMap===null&&H.environment!==null&&(vn.envMapIntensity.value=H.environmentIntensity),Ct&&(Vt.setValue(D,"toneMappingExposure",w.toneMappingExposure),ot.needsLights&&un(vn,ci),V&&v.fog===!0&&Te.refreshFogUniforms(vn,V),Te.refreshMaterialUniforms(vn,v,J,de,p.state.transmissionRenderTarget[A.id]),Cr.upload(D,In(ot),vn,P)),v.isShaderMaterial&&v.uniformsNeedUpdate===!0&&(Cr.upload(D,In(ot),vn,P),v.uniformsNeedUpdate=!1),v.isSpriteMaterial&&Vt.setValue(D,"center",T.center),Vt.setValue(D,"modelViewMatrix",T.modelViewMatrix),Vt.setValue(D,"normalMatrix",T.normalMatrix),Vt.setValue(D,"modelMatrix",T.matrixWorld),v.isShaderMaterial||v.isRawShaderMaterial){let qt=v.uniformsGroups;for(let en=0,Qn=qt.length;en<Qn;en++){let xn=qt[en];O.update(xn,Fn),O.bind(xn,Fn)}}return Fn}function un(A,H){A.ambientLightColor.needsUpdate=H,A.lightProbe.needsUpdate=H,A.directionalLights.needsUpdate=H,A.directionalLightShadows.needsUpdate=H,A.pointLights.needsUpdate=H,A.pointLightShadows.needsUpdate=H,A.spotLights.needsUpdate=H,A.spotLightShadows.needsUpdate=H,A.rectAreaLights.needsUpdate=H,A.hemisphereLights.needsUpdate=H}function Di(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(A,H,ee){Oe.get(A.texture).__webglTexture=H,Oe.get(A.depthTexture).__webglTexture=ee;let v=Oe.get(A);v.__hasExternalTextures=!0,v.__autoAllocateDepthBuffer=ee===void 0,v.__autoAllocateDepthBuffer||it.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),v.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,H){let ee=Oe.get(A);ee.__webglFramebuffer=H,ee.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(A,H=0,ee=0){z=A,L=H,I=ee;let v=!0,T=null,V=!1,ie=!1;if(A){let Ae=Oe.get(A);if(Ae.__useDefaultFramebuffer!==void 0)Qe.bindFramebuffer(D.FRAMEBUFFER,null),v=!1;else if(Ae.__webglFramebuffer===void 0)P.setupRenderTarget(A);else if(Ae.__hasExternalTextures)P.rebindTextures(A,Oe.get(A.texture).__webglTexture,Oe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let He=A.depthTexture;if(Ae.__boundDepthTexture!==He){if(He!==null&&Oe.has(He)&&(A.width!==He.image.width||A.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(A)}}let Ze=A.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(ie=!0);let Fe=Oe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Fe[H])?T=Fe[H][ee]:T=Fe[H],V=!0):A.samples>0&&P.useMultisampledRTT(A)===!1?T=Oe.get(A).__webglMultisampledFramebuffer:Array.isArray(Fe)?T=Fe[ee]:T=Fe,F.copy(A.viewport),W.copy(A.scissor),G=A.scissorTest}else F.copy(Xe).multiplyScalar(J).floor(),W.copy($e).multiplyScalar(J).floor(),G=gt;if(Qe.bindFramebuffer(D.FRAMEBUFFER,T)&&v&&Qe.drawBuffers(A,T),Qe.viewport(F),Qe.scissor(W),Qe.setScissorTest(G),V){let Ae=Oe.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ae.__webglTexture,ee)}else if(ie){let Ae=Oe.get(A.texture),Ze=H||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ae.__webglTexture,ee||0,Ze)}_=-1},this.readRenderTargetPixels=function(A,H,ee,v,T,V,ie){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pe=Oe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ie!==void 0&&(pe=pe[ie]),pe){Qe.bindFramebuffer(D.FRAMEBUFFER,pe);try{let Ae=A.texture,Ze=Ae.format,Fe=Ae.type;if(!tt.textureFormatReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!tt.textureTypeReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=A.width-v&&ee>=0&&ee<=A.height-T&&D.readPixels(H,ee,v,T,be.convert(Ze),be.convert(Fe),V)}finally{let Ae=z!==null?Oe.get(z).__webglFramebuffer:null;Qe.bindFramebuffer(D.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(A,H,ee,v,T,V,ie){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pe=Oe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ie!==void 0&&(pe=pe[ie]),pe){let Ae=A.texture,Ze=Ae.format,Fe=Ae.type;if(!tt.textureFormatReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!tt.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=A.width-v&&ee>=0&&ee<=A.height-T){Qe.bindFramebuffer(D.FRAMEBUFFER,pe);let He=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,He),D.bufferData(D.PIXEL_PACK_BUFFER,V.byteLength,D.STREAM_READ),D.readPixels(H,ee,v,T,be.convert(Ze),be.convert(Fe),0);let _t=z!==null?Oe.get(z).__webglFramebuffer:null;Qe.bindFramebuffer(D.FRAMEBUFFER,_t);let dt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Ru(D,dt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,He),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,V),D.deleteBuffer(He),D.deleteSync(dt),V}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,H=null,ee=0){A.isTexture!==!0&&(Hs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,A=arguments[1]);let v=Math.pow(2,-ee),T=Math.floor(A.image.width*v),V=Math.floor(A.image.height*v),ie=H!==null?H.x:0,pe=H!==null?H.y:0;P.setTexture2D(A,0),D.copyTexSubImage2D(D.TEXTURE_2D,ee,0,0,ie,pe,T,V),Qe.unbindTexture()};let Pn=D.createFramebuffer(),Ui=D.createFramebuffer();this.copyTextureToTexture=function(A,H,ee=null,v=null,T=0,V=null){A.isTexture!==!0&&(Hs("WebGLRenderer: copyTextureToTexture function signature has changed."),v=arguments[0]||null,A=arguments[1],H=arguments[2],V=arguments[3]||0,ee=null),V===null&&(T!==0?(Hs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),V=T,T=0):V=0);let ie,pe,Ae,Ze,Fe,He,_t,dt,Xt,Nt=A.isCompressedTexture?A.mipmaps[V]:A.image;if(ee!==null)ie=ee.max.x-ee.min.x,pe=ee.max.y-ee.min.y,Ae=ee.isBox3?ee.max.z-ee.min.z:1,Ze=ee.min.x,Fe=ee.min.y,He=ee.isBox3?ee.min.z:0;else{let rn=Math.pow(2,-T);ie=Math.floor(Nt.width*rn),pe=Math.floor(Nt.height*rn),A.isDataArrayTexture?Ae=Nt.depth:A.isData3DTexture?Ae=Math.floor(Nt.depth*rn):Ae=1,Ze=0,Fe=0,He=0}v!==null?(_t=v.x,dt=v.y,Xt=v.z):(_t=0,dt=0,Xt=0);let bt=be.convert(H.format),ot=be.convert(H.type),Yt;H.isData3DTexture?(P.setTexture3D(H,0),Yt=D.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(P.setTexture2DArray(H,0),Yt=D.TEXTURE_2D_ARRAY):(P.setTexture2D(H,0),Yt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,H.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,H.unpackAlignment);let xt=D.getParameter(D.UNPACK_ROW_LENGTH),Fn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),li=D.getParameter(D.UNPACK_SKIP_PIXELS),Ct=D.getParameter(D.UNPACK_SKIP_ROWS),ci=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Nt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Nt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ze),D.pixelStorei(D.UNPACK_SKIP_ROWS,Fe),D.pixelStorei(D.UNPACK_SKIP_IMAGES,He);let Vt=A.isDataArrayTexture||A.isData3DTexture,vn=H.isDataArrayTexture||H.isData3DTexture;if(A.isDepthTexture){let rn=Oe.get(A),qt=Oe.get(H),en=Oe.get(rn.__renderTarget),Qn=Oe.get(qt.__renderTarget);Qe.bindFramebuffer(D.READ_FRAMEBUFFER,en.__webglFramebuffer),Qe.bindFramebuffer(D.DRAW_FRAMEBUFFER,Qn.__webglFramebuffer);for(let xn=0;xn<Ae;xn++)Vt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Oe.get(A).__webglTexture,T,He+xn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Oe.get(H).__webglTexture,V,Xt+xn)),D.blitFramebuffer(Ze,Fe,ie,pe,_t,dt,ie,pe,D.DEPTH_BUFFER_BIT,D.NEAREST);Qe.bindFramebuffer(D.READ_FRAMEBUFFER,null),Qe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(T!==0||A.isRenderTargetTexture||Oe.has(A)){let rn=Oe.get(A),qt=Oe.get(H);Qe.bindFramebuffer(D.READ_FRAMEBUFFER,Pn),Qe.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ui);for(let en=0;en<Ae;en++)Vt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,rn.__webglTexture,T,He+en):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,rn.__webglTexture,T),vn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,qt.__webglTexture,V,Xt+en):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,qt.__webglTexture,V),T!==0?D.blitFramebuffer(Ze,Fe,ie,pe,_t,dt,ie,pe,D.COLOR_BUFFER_BIT,D.NEAREST):vn?D.copyTexSubImage3D(Yt,V,_t,dt,Xt+en,Ze,Fe,ie,pe):D.copyTexSubImage2D(Yt,V,_t,dt,Ze,Fe,ie,pe);Qe.bindFramebuffer(D.READ_FRAMEBUFFER,null),Qe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else vn?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(Yt,V,_t,dt,Xt,ie,pe,Ae,bt,ot,Nt.data):H.isCompressedArrayTexture?D.compressedTexSubImage3D(Yt,V,_t,dt,Xt,ie,pe,Ae,bt,Nt.data):D.texSubImage3D(Yt,V,_t,dt,Xt,ie,pe,Ae,bt,ot,Nt):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,V,_t,dt,ie,pe,bt,ot,Nt.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,V,_t,dt,Nt.width,Nt.height,bt,Nt.data):D.texSubImage2D(D.TEXTURE_2D,V,_t,dt,ie,pe,bt,ot,Nt);D.pixelStorei(D.UNPACK_ROW_LENGTH,xt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Fn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,li),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ct),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ci),V===0&&H.generateMipmaps&&D.generateMipmap(Yt),Qe.unbindTexture()},this.copyTextureToTexture3D=function(A,H,ee=null,v=null,T=0){return A.isTexture!==!0&&(Hs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ee=arguments[0]||null,v=arguments[1]||null,A=arguments[2],H=arguments[3],T=arguments[4]||0),Hs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,H,ee,v,T)},this.initRenderTarget=function(A){Oe.get(A).__webglFramebuffer===void 0&&P.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?P.setTextureCube(A,0):A.isData3DTexture?P.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?P.setTexture2DArray(A,0):P.setTexture2D(A,0),Qe.unbindTexture()},this.resetState=function(){L=0,I=0,z=null,Qe.reset(),st.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Dt._getUnpackColorSpace()}};var ld=new dn,vl=new X,Ai=class extends no{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new Qt(e,3)),this.setAttribute("uv",new Qt(t,2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new ds(t,6,1);return this.setAttribute("instanceStart",new vi(n,3,0)),this.setAttribute("instanceEnd",new vi(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new ds(t,6,1);return this.setAttribute("instanceColorStart",new vi(n,3,0)),this.setAttribute("instanceColorEnd",new vi(n,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new jr(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dn);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),ld.setFromBufferAttribute(t),this.boundingBox.union(ld))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)vl.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(vl)),vl.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(vl));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}};Ne.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new It(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};zn.line={uniforms:mo.merge([Ne.common,Ne.fog,Ne.line]),vertexShader:`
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
		`};var gs=class extends Kn{constructor(e){super({type:"LineMaterial",uniforms:mo.clone(zn.line.uniforms),vertexShader:zn.line.vertexShader,fragmentShader:zn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var eh=new Wt,cd=new X,hd=new X,En=new Wt,Tn=new Wt,Ci=new Wt,th=new X,nh=new Lt,An=new io,ud=new X,xl=new dn,yl=new mi,Ri=new Wt,Ii,$s;function dd(i,e,t){return Ri.set(0,0,-e,1).applyMatrix4(i.projectionMatrix),Ri.multiplyScalar(1/Ri.w),Ri.x=$s/t.width,Ri.y=$s/t.height,Ri.applyMatrix4(i.projectionMatrixInverse),Ri.multiplyScalar(1/Ri.w),Math.abs(Math.max(Ri.x,Ri.y))}function h0(i,e){let t=i.matrixWorld,n=i.geometry,s=n.attributes.instanceStart,r=n.attributes.instanceEnd,o=Math.min(n.instanceCount,s.count);for(let a=0,l=o;a<l;a++){An.start.fromBufferAttribute(s,a),An.end.fromBufferAttribute(r,a),An.applyMatrix4(t);let c=new X,d=new X;Ii.distanceSqToSegment(An.start,An.end,d,c),d.distanceTo(c)<$s*.5&&e.push({point:d,pointOnLine:c,distance:Ii.origin.distanceTo(d),object:i,face:null,faceIndex:a,uv:null,uv1:null})}}function u0(i,e,t){let n=e.projectionMatrix,r=i.material.resolution,o=i.matrixWorld,a=i.geometry,l=a.attributes.instanceStart,c=a.attributes.instanceEnd,d=Math.min(a.instanceCount,l.count),h=-e.near;Ii.at(1,Ci),Ci.w=1,Ci.applyMatrix4(e.matrixWorldInverse),Ci.applyMatrix4(n),Ci.multiplyScalar(1/Ci.w),Ci.x*=r.x/2,Ci.y*=r.y/2,Ci.z=0,th.copy(Ci),nh.multiplyMatrices(e.matrixWorldInverse,o);for(let f=0,m=d;f<m;f++){if(En.fromBufferAttribute(l,f),Tn.fromBufferAttribute(c,f),En.w=1,Tn.w=1,En.applyMatrix4(nh),Tn.applyMatrix4(nh),En.z>h&&Tn.z>h)continue;if(En.z>h){let R=En.z-Tn.z,w=(En.z-h)/R;En.lerp(Tn,w)}else if(Tn.z>h){let R=Tn.z-En.z,w=(Tn.z-h)/R;Tn.lerp(En,w)}En.applyMatrix4(n),Tn.applyMatrix4(n),En.multiplyScalar(1/En.w),Tn.multiplyScalar(1/Tn.w),En.x*=r.x/2,En.y*=r.y/2,Tn.x*=r.x/2,Tn.y*=r.y/2,An.start.copy(En),An.start.z=0,An.end.copy(Tn),An.end.z=0;let b=An.closestPointToPointParameter(th,!0);An.at(b,ud);let g=Dc.lerp(En.z,Tn.z,b),p=g>=-1&&g<=1,E=th.distanceTo(ud)<$s*.5;if(p&&E){An.start.fromBufferAttribute(l,f),An.end.fromBufferAttribute(c,f),An.start.applyMatrix4(o),An.end.applyMatrix4(o);let R=new X,w=new X;Ii.distanceSqToSegment(An.start,An.end,w,R),t.push({point:w,pointOnLine:R,distance:Ii.origin.distanceTo(w),object:i,face:null,faceIndex:f,uv:null,uv1:null})}}}var $i=class extends $t{constructor(e=new Ai,t=new gs({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,s=new Float32Array(2*t.count);for(let o=0,a=0,l=t.count;o<l;o++,a+=2)cd.fromBufferAttribute(t,o),hd.fromBufferAttribute(n,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+cd.distanceTo(hd);let r=new ds(s,2,1);return e.setAttribute("instanceDistanceStart",new vi(r,1,0)),e.setAttribute("instanceDistanceEnd",new vi(r,1,1)),this}raycast(e,t){let n=this.material.worldUnits,s=e.camera;s===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;Ii=e.ray;let o=this.matrixWorld,a=this.geometry,l=this.material;$s=l.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),yl.copy(a.boundingSphere).applyMatrix4(o);let c;if(n)c=$s*.5;else{let h=Math.max(s.near,yl.distanceToPoint(Ii.origin));c=dd(s,h,l.resolution)}if(yl.radius+=c,Ii.intersectsSphere(yl)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),xl.copy(a.boundingBox).applyMatrix4(o);let d;if(n)d=$s*.5;else{let h=Math.max(s.near,xl.distanceToPoint(Ii.origin));d=dd(s,h,l.resolution)}xl.expandByScalar(d),Ii.intersectsBox(xl)!==!1&&(n?h0(this,t):u0(this,s,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(eh),this.material.uniforms.resolution.value.set(eh.z,eh.w))}};var gd=180/Math.PI,Zs=1e-4,fd=i=>i.kind==="face"&&(i.type==="c"||i.type==="k"||i.type==="t")||i.kind==="edge"&&i.type==="c"?{o:i.o,d:i.d}:null,sh=i=>i.kind==="point"?i.p:i.kind==="face"&&i.type==="s"||i.kind==="edge"&&i.type==="c"?i.o:null,yo=i=>i.kind==="face"&&(i.type==="c"||i.type==="s")||i.kind==="edge"&&i.type==="c"?i.r:i.kind==="point"?0:null,pd=i=>i.kind==="face"&&i.type==="p"?{o:i.o,n:i.n}:null,md=i=>i.kind==="edge"&&i.type==="l"?{o:i.a,d:i.b.clone().sub(i.a).normalize()}:null;function bl(i,e){let t=i.o.clone().sub(e.o),n=new X().crossVectors(i.d,e.d),s=n.length();return s<Zs?t.sub(i.d.clone().multiplyScalar(t.dot(i.d))).length():Math.abs(t.dot(n))/s}var d0=(i,e)=>{let t=i.clone().sub(e.o);return t.sub(e.d.clone().multiplyScalar(t.dot(e.d))).length()},_l=(i,e)=>Math.acos(Math.min(1,Math.abs(i.dot(e))))*gd;function rh(i,e,t){let n=1/0,s=-1/0,r=i.pts;if(!r||!r.length){let a=(sh(i)||t).clone().sub(t).dot(e);return[a,a]}for(let o=0;o<r.length;o+=3){let a=(r[o]-t.x)*e.x+(r[o+1]-t.y)*e.y+(r[o+2]-t.z)*e.z;a<n&&(n=a),a>s&&(s=a)}return[n,s]}function vd(i,e){let t=i.length/3,n=e.length/3,s=Math.max(1,Math.ceil(Math.sqrt(t*n/4e6))),r=1/0,o=0,a=0;for(let d=0;d<t;d+=s){let h=i[3*d],f=i[3*d+1],m=i[3*d+2];for(let u=0;u<n;u+=s){let b=e[3*u]-h,g=e[3*u+1]-f,p=e[3*u+2]-m,E=b*b+g*g+p*p;E<r&&(r=E,o=d,a=u)}}let l=new X(i[3*o],i[3*o+1],i[3*o+2]),c=new X(e[3*a],e[3*a+1],e[3*a+2]);return{d:Math.sqrt(r),p:l,q:c,approx:s>1}}var f0={p:"Plane",c:"Cylinder",k:"Cone",s:"Sphere",t:"Torus",o:"Surface",l:"Line",a:"Arc"};function Ml(i){if(i.kind==="part")return"Part";if(i.kind==="point")return"Point";if(i.kind==="edge")return i.type==="c"?Math.abs(i.length-2*Math.PI*i.r)<.001*i.r?"Circle":"Arc":i.type==="l"?"Line":"Edge";let e=f0[i.type]||"Face";return(i.type==="c"||i.type==="k"||i.type==="s")&&i.inner?e+" (hole)":e}function p0(i){let e=[];if(i.kind==="part")return i.volume&&e.push(["Volume",i.volume,"\xB3"]),i.area&&e.push(["Surface area",i.area,"\xB2"]),i.size&&e.push(["Size",i.size.map(t=>t.toFixed(2)).join(" \xD7 "),""]),e;if(i.kind==="point")return[["x",i.p.x,""],["y",i.p.y,""],["z",i.p.z,""]];if(i.kind==="edge"){if(i.type==="c"){let t=Math.abs(i.length-2*Math.PI*i.r)<.001*i.r;e.push(["Diameter",2*i.r],["Radius",i.r]),t||e.push(["Arc length",i.length])}else e.push(["Length",i.length]);return e}if(i.type==="c"&&e.push(["Diameter",2*i.r]),i.type==="s"&&e.push(["Diameter",2*i.r]),i.type==="k"&&e.push(["Half-angle",i.half*gd,"\xB0"]),i.type==="t"&&e.push(["Major radius",i.R],["Minor radius",i.r]),e.push(["Area",i.area,"\xB2"]),i.type==="c"&&i.pts){let[t,n]=rh(i,i.d,i.o);e.push(["Length along axis",n-t])}return e}function m0(i,e,t,n){let s=bl(t,n),r=yo(i),o=yo(e),a,l=s+r+o;s>=r+o?a=s-r-o:s<=Math.abs(r-o)?a=Math.abs(r-o)-s:a=0;let[c,d]=rh(i,t.d,t.o),[h,f]=rh(e,t.d,t.o),m=Math.max(0,h-d,c-f),u=Math.max(Math.abs(f-c),Math.abs(d-h)),b=[["Centre distance",s]];return m>1e-6&&b.push(["Axial gap",m]),b.unshift(["Minimum distance",Math.hypot(a,m)]),b.push(["Maximum distance",Math.hypot(l,u)]),b}function g0(i,e){let t=pd(i),n=pd(e),s=fd(i),r=fd(e),o=md(i),a=md(e),l=sh(i),c=sh(e);if(t&&n)return Math.abs(t.n.dot(n.n))>1-Zs?[["Distance",Math.abs(n.o.clone().sub(t.o).dot(t.n))]]:[["Angle",_l(t.n,n.n),"\xB0"],...xo(i,e)];let d=t||n,h=t?r||a:s||o,f=t?e:i;if(d&&h){let g=Math.abs(h.d.dot(d.n));if(g<Zs){let p=Math.abs(h.o.clone().sub(d.o).dot(d.n)),E=yo(f);return E?[["Minimum distance",Math.max(0,p-E)],["Centre distance",p],["Maximum distance",p+E]]:[["Distance",p]]}return g>1-Zs&&f.kind==="edge"&&f.type==="c"?[["Distance",Math.abs(f.o.clone().sub(d.o).dot(d.n))]]:[["Angle",90-_l(h.d,d.n),"\xB0"],...xo(i,e)]}if(s&&r)return Math.abs(s.d.dot(r.d))>1-Zs?m0(i,e,s,r):[["Angle between axes",_l(s.d,r.d),"\xB0"],["Axis distance",bl(s,r)],...xo(i,e)];let m=g=>g.kind==="point"?g.p:null,u=m(i),b=m(e);if(u&&(r||a)||b&&(s||o)){let g=u||b,p=u?r||a:s||o,E=u?e:i,R=d0(g,p),w=yo(E);return w?[["Minimum distance",Math.abs(R-w)],["Distance to axis",R],["Maximum distance",R+w]]:[["Distance",R]]}if(u&&n||b&&t){let g=u||b,p=t||n;return[["Distance",Math.abs(g.clone().sub(p.o).dot(p.n))]]}if(o&&a)return Math.abs(o.d.dot(a.d))>1-Zs?[["Distance",bl(o,a)]]:[["Angle",_l(o.d,a.d),"\xB0"],...xo(i,e)];if(o&&r||a&&s){let g=o||a,p=s||r;if(Math.abs(g.d.dot(p.d))>1-Zs){let E=s?i:e,R=bl(g,p);return[["Minimum distance",Math.max(0,R-yo(E))],["Distance to axis",R]]}}if(l&&c){let g=[["Centre distance",l.distanceTo(c)]],p=c.clone().sub(l);return g.push(["\u0394x",p.x],["\u0394y",p.y],["\u0394z",p.z]),g}return xo(i,e)}function xo(i,e){if(!i.pts||!e.pts)return[];let t=vd(i.pts,e.pts),n=t.q.clone().sub(t.p);return[["Minimum distance"+(t.approx?" (approx.)":""),t.d],["\u0394x",n.x],["\u0394y",n.y],["\u0394z",n.z]]}function oh(i){if(!i.length)return{rows:[]};if(i.length===1)return{rows:p0(i[0])};if(i.length===2){let s=g0(i[0],i[1]),r=null,[o,a]=i;if(o.kind==="point"&&a.kind==="point"){r=[o.p,a.p];let l=a.p.clone().sub(o.p);return{rows:[["Distance",l.length()],["\u0394x",l.x],["\u0394y",l.y],["\u0394z",l.z]],line:r}}if(s.some(l=>/^Minimum/.test(l[0]))&&o.pts&&a.pts){let l=vd(o.pts,a.pts);l.d>1e-6&&(r=[l.p,l.q])}return{rows:s,line:r}}let e=i.filter(s=>s.kind==="face"),t=i.filter(s=>s.kind==="edge"),n=[];return e.length&&n.push([`Total area (${e.length} faces)`,e.reduce((s,r)=>s+r.area,0),"\xB2"]),t.length&&n.push([`Total length (${t.length} edges)`,t.reduce((s,r)=>s+r.length,0)]),{rows:n}}function xd(i,e){let t=0,n=0,s=[1/0,1/0,1/0],r=[-1/0,-1/0,-1/0];for(let o=0;o<i.length;o+=3)for(let a=0;a<3;a++)s[a]=Math.min(s[a],i[o+a]),r[a]=Math.max(r[a],i[o+a]);for(let o=0;o<e.length;o+=3){let a=e[o]*3,l=e[o+1]*3,c=e[o+2]*3,d=i[a],h=i[a+1],f=i[a+2],m=i[l],u=i[l+1],b=i[l+2],g=i[c],p=i[c+1],E=i[c+2];t+=(d*(u*E-b*p)-h*(m*E-b*g)+f*(m*p-u*g))/6;let R=m-d,w=u-h,B=b-f,L=g-d,I=p-h,z=E-f;n+=Math.hypot(w*z-B*I,B*L-R*z,R*I-w*L)/2}return{volume:Math.abs(t),area:n,size:[0,1,2].map(o=>r[o]-s[o])}}var at=X,Js=Math.PI,wl=30*Js/180;function v0(i,e){let t=i.length/3,n=new Int32Array(i.buffer,i.byteOffset,i.length),s=16;for(;s<t*2;)s*=2;let r=new Int32Array(s).fill(-1),o=new Uint32Array(t),a=0;for(let l=0;l<t;l++){let c=n[3*l],d=n[3*l+1],h=n[3*l+2],f=Math.imul(Math.imul(Math.imul(c,73856093)^d,19349663)^h,83492791);for(f=(f^f>>>15)&s-1;r[f]>=0;f=f+1&s-1){let m=r[f];if(n[3*m]===c&&n[3*m+1]===d&&n[3*m+2]===h)break}r[f]<0?r[f]=l:a++,o[l]=r[f]}return a?Uint32Array.from(e,l=>o[l]):e}function x0(i,e,t=null){let n=v0(i,e),s=n.length/3,r=i.length/3,o=new Float32Array(s*3),a=new Float32Array(s*3),l=Math.cos(35*Js/180);for(let I=0;I<s;I++){let z=n[3*I]*3,_=n[3*I+1]*3,M=n[3*I+2]*3,F=i[_]-i[z],W=i[_+1]-i[z+1],G=i[_+2]-i[z+2],Z=i[M]-i[z],oe=i[M+1]-i[z+1],q=i[M+2]-i[z+2],de=W*q-G*oe,J=G*Z-F*q,Me=F*oe-W*Z,_e=Math.hypot(de,J,Me)||1;o[3*I]=de,o[3*I+1]=J,o[3*I+2]=Me,a[3*I]=de/_e,a[3*I+1]=J/_e,a[3*I+2]=Me/_e}let c=new Uint32Array(r+1);for(let I=0;I<n.length;I++)c[n[I]+1]++;for(let I=0;I<r;I++)c[I+1]+=c[I];let d=c.slice(0,r),h=new Uint32Array(n.length);for(let I=0;I<n.length;I++)h[d[n[I]]++]=I;let f=t?new Int32Array(s).fill(-1):null,m=[0,0,0];t&&t.forEach((I,z)=>{I.v?.length&&f.fill(z,I.t0,I.t0+I.n)});let u=(I,z)=>{let _=a[3*I],M=a[3*I+1],F=a[3*I+2],W=f&&f[I]>=0?t[f[I]]:null,G=0,Z=0,oe=0;if(W){let q=W.v,de=i[3*z]-q[0],J=i[3*z+1]-q[1],Me=i[3*z+2]-q[2];if(W.type==="p")G=q[3],Z=q[4],oe=q[5];else if(W.type==="s")G=de,Z=J,oe=Me;else{let $e=de*q[3]+J*q[4]+Me*q[5];G=de-$e*q[3],Z=J-$e*q[4],oe=Me-$e*q[5];let gt=Math.hypot(G,Z,oe);if(gt<.001)G=Z=oe=0;else if(W.type==="k"){let ae=Math.sign($e)*Math.sin(Math.abs(q[6])),ye=Math.cos(q[6])/gt;G=G*ye-ae*q[3],Z=Z*ye-ae*q[4],oe=oe*ye-ae*q[5]}else if(W.type==="t"){let ae=q[6]/gt;G=de-G*ae,Z=J-Z*ae,oe=Me-oe*ae}}let _e=Math.hypot(G,Z,oe),Xe=_e&&(G*_+Z*M+oe*F)/_e;if(Math.abs(Xe)>.5){let $e=Math.sign(Xe)/_e;return m[0]=G*$e,m[1]=Z*$e,m[2]=oe*$e,m}}return m[0]=_,m[1]=M,m[2]=F,m},b=I=>{let z=I-I%3,_=n[I]*3,M=n[z+(I+1)%3]*3,F=n[z+(I+2)%3]*3,W=i[M]-i[_],G=i[M+1]-i[_+1],Z=i[M+2]-i[_+2],oe=i[F]-i[_],q=i[F+1]-i[_+1],de=i[F+2]-i[_+2];return Math.atan2(Math.hypot(G*de-Z*q,Z*oe-W*de,W*q-G*oe),W*oe+G*q+Z*de)},g=new Uint32Array(n.length),p=[],E=[],R=new Float32Array(Math.max(9,r*3*1.5)|0),w=new Float32Array(R.length),B=0;for(let I=0;I<r;I++){p.length=0,E.length=0;let z=B;for(let _=c[I];_<c[I+1];_++){let M=h[_],F=M/3|0,W=0;for(;W<p.length;W++){let oe=p[W];if(a[3*F]*a[3*oe]+a[3*F+1]*a[3*oe+1]+a[3*F+2]*a[3*oe+2]>=l)break}W===p.length&&(p.push(F),E.push(0,0,0));let G=b(M),Z=u(F,I);E[3*W]+=G*Z[0],E[3*W+1]+=G*Z[1],E[3*W+2]+=G*Z[2],g[M]=z+W}if((B+p.length)*3>R.length){let _=M=>{let F=new Float32Array(M.length*2);return F.set(M),F};R=_(R),w=_(w)}for(let _=0;_<p.length;_++){let M=E[3*_],F=E[3*_+1],W=E[3*_+2],G=Math.hypot(M,F,W)||1,Z=3*B++;R[Z]=i[3*I],R[Z+1]=i[3*I+1],R[Z+2]=i[3*I+2],w[Z]=M/G,w[Z+1]=F/G,w[Z+2]=W/G}}let L=new fn;return L.setAttribute("position",new tn(R.slice(0,3*B),3)),L.setAttribute("normal",new tn(w.slice(0,3*B),3)),L.setIndex(new tn(B>65535?g:Uint16Array.from(g),1)),L.computeBoundingSphere(),L}function _o(i){return new Ai().setPositions(i)}var yd=new Ai;function _d(i){return i._g?i._g:i._g=i.meshes.map(e=>{let t=e.edges?_o(e.edges):null,n=()=>t||(t=(()=>{let s=new fn;return s.setAttribute("position",new tn(e.pos,3)),s.setIndex(new tn(e.idx,1)),e.crease=new Ls(s,30).attributes.position.array,_o(e.crease)})());return{geom:x0(e.pos,e.idx,e.faces),edgesOf:n,soft:e.soft?_o(e.soft):null}})}function Sl(i){if(i._faces)return i._faces;let e=i.idx.length/3,t=new Int32Array(e);if(i.faces)return i.faces.forEach((h,f)=>t.fill(f,h.t0,h.t0+h.n)),i._faces={list:i.faces,tri:t,cad:!0};let n=i.pos,s=i.idx,r=new Float32Array(e*3),o=new Float32Array(e);for(let h=0;h<e;h++){let f=s[3*h]*3,m=s[3*h+1]*3,u=s[3*h+2]*3,b=n[m]-n[f],g=n[m+1]-n[f+1],p=n[m+2]-n[f+2],E=n[u]-n[f],R=n[u+1]-n[f+1],w=n[u+2]-n[f+2],B=g*w-p*R,L=p*E-b*w,I=b*R-g*E,z=Math.hypot(B,L,I)||1;r[3*h]=B/z,r[3*h+1]=L/z,r[3*h+2]=I/z,o[h]=z/2}let a=new Map;for(let h=0;h<e;h++)for(let f=0;f<3;f++){let m=s[3*h+f],u=s[3*h+(f+1)%3],b=m<u?m*4294967296+u:u*4294967296+m,g=a.get(b);g?g.push(h):a.set(b,[h])}t.fill(-1);let l=[],c=Math.cos(30*Js/180),d=[];for(let h=0;h<e;h++){if(t[h]>=0)continue;let f=l.length,m=[],u=!0,b=0;for(t[h]=f,d.push(h);d.length;){let p=d.pop();m.push(p),b+=o[p],r[3*p]*r[3*h]+r[3*p+1]*r[3*h+1]+r[3*p+2]*r[3*h+2]<.99995&&(u=!1);for(let E=0;E<3;E++){let R=s[3*p+E],w=s[3*p+(E+1)%3],B=R<w?R*4294967296+w:w*4294967296+R;for(let L of a.get(B))t[L]<0&&r[3*p]*r[3*L]+r[3*p+1]*r[3*L+1]+r[3*p+2]*r[3*L+2]>=c&&(t[L]=f,d.push(L))}}let g=s[3*h]*3;l.push(u?{tris:Uint32Array.from(m),type:"p",size:b,v:[n[g],n[g+1],n[g+2],r[3*h],r[3*h+1],r[3*h+2]]}:{tris:Uint32Array.from(m),type:"o",size:b,v:[]})}return i._faces={list:l,tri:t,cad:!1}}function bd(i,e){if(i.tris)for(let t of i.tris)e(t);else for(let t=i.t0;t<i.t0+i.n;t++)e(t)}var Md={steel:["#a9aeb3",1,.3],stainless:["#c2c6ca",1,.25],aluminium:["#c4c8cd",.95,.42],aluminum:["#c4c8cd",.95,.42],anodized:[null,.6,.45],brass:["#c9a85a",1,.3],copper:["#c47a48",1,.3],chrome:["#d9dde0",1,.12],iron:["#6d7176",1,.5],plastic:[null,0,.55],rubber:[null,0,.9],pcb:[null,0,.42],glass:["#e8f0f4",0,.05]},y0=[[/bearing|\bballs?\b|\broller/i,"chrome"],[/magnet/i,"steel"],[/screw|bolt|\bnut\b|washer|dowel|\bpins?\b|stud|shaft|spring|\bkey\b/i,"steel"],[/pcb|board|chip|connector|capacitor/i,"pcb"],[/copper|coil|wire/i,"copper"],[/brass/i,"brass"],[/rubber|o-?ring|tyre|tire|belt/i,"rubber"],[/print|pla\b|petg|nylon|pa11|pa12|abs\b|plastic|cover/i,"plastic"],[/housing|plate|bracket|carrier|frame|extrusion|profile|hub|flange|body/i,"aluminium"]],_0=i=>Md[i.mat]||Md[(y0.find(e=>e[0].test(i.n.split(/[:,(]/)[0]))||[])[1]]||[null,.15,.5];function ah(i,e={}){Dt.enabled=!1;let t=new Rr({antialias:!0,stencil:!0,alpha:!1});t.setPixelRatio(Math.min(window.devicePixelRatio||1,e.maxPixelRatio||2)),t.outputColorSpace=ni,t.localClippingEnabled=!0;let n=t.domElement;n.tabIndex=0,n.style.display="block",n.style.width=n.style.height="100%",n.style.outline="none",n.style.touchAction="none",i.insertBefore(n,i.firstChild);let s=new as,r=new _n(30,1,.1,5e3),o=new Xi(-1,1,1,-1,.1,5e3),a=r,l={hemi:.5*Js,sun:.85*Js,fill:.25*Js},c=new Ns(16777215,5593696,l.hemi),d=new us(16777215,l.sun),h=new us(14674175,l.fill);s.add(c,d,d.target,h,h.target),t.shadowMap.type=Mr,d.shadow.mapSize.set(2048,2048),d.shadow.bias=-4e-4,d.shadow.normalBias=.04;let f=new Wn(new at(0,0,-1),1e9),m=new bn,u=new bn,b=new bn;s.add(m,u,b);let g={value:0},p={value:0},E={value:0},R=y=>{let U=new ls(Object.assign({metalness:.15,roughness:.42,side:Sn,clippingPlanes:[f],polygonOffset:!0,polygonOffsetFactor:0,polygonOffsetUnits:1},y));return U.onBeforeCompile=k=>{Object.assign(k.uniforms,{faceK:g,faceC:p,faceHi:E}),k.vertexShader=`uniform float faceK, faceC, faceHi;
`+k.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
      { vec3 nv = normalize( normalMatrix * normal ); vec4 q = mvPosition;
        q.z -= min( faceHi, ( faceC - faceK * q.z ) * length( nv.xy ) / max( abs( nv.z ), 0.02 ) );
        q = projectionMatrix * q; gl_Position.z = q.z / q.w * gl_Position.w; }`)},U},w=()=>t.getPixelRatio(),B=.06,L={value:0},I={value:0},z={value:0},_=y=>{let U=new gs(Object.assign({color:0,linewidth:1,transparent:!0,depthWrite:!1,clippingPlanes:[f]},y));return U.onBeforeCompile=k=>{Object.assign(k.uniforms,{lineBias:L,lineK:I,lineHi:z}),k.vertexShader=`uniform float lineBias, lineK, lineHi;
`+k.vertexShader.replace("vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );","vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 ); start.z += min(lineHi, lineBias - lineK * start.z); end.z += min(lineHi, lineBias - lineK * end.z);")},U},M=_({transparent:!1}),F=_({transparent:!1}),W=[M,F],G=R({color:3126106}),Z=R({color:14696506,transparent:!0,opacity:.3,depthWrite:!1}),oe=(y,U)=>new si({depthWrite:!1,depthTest:!1,colorWrite:!1,stencilWrite:!0,stencilFunc:Ps,side:y,clippingPlanes:[f],stencilFail:U,stencilZFail:U,stencilZPass:U}),q=oe(cn,uo),de=oe(Zn,fo),J=new xi(1,1),Me=_({transparent:!1,depthWrite:!0,clippingPlanes:[]});W.push(Me);let _e=new $i(new Ai,Me);_e.renderOrder=1e7,_e.frustumCulled=!1,_e.visible=!1,s.add(_e);let Xe=new bn;s.add(Xe);let $e=(y,U)=>R({color:y,emissive:y,emissiveIntensity:.35,transparent:!0,opacity:U,depthWrite:!1,polygonOffsetUnits:-4}),gt=$e(15764480,.85),ae=$e(16101441,.45),ye=$e(16761963,.32),Ce=_({color:15227148,transparent:!1}),Ee=_({color:16097024,transparent:!1});W.push(Ce,Ee);let re={under:!1,edges:e.edges!==!1,tangent:e.tangent===!0,photo:!1,ortho:!1,explode:0,axis:"off",normal:new at(1,0,0),at:0,flip:!1,preset:-1},ve={target:new at,dist:100,q:new Bn,R:50,C:new at},Ye=new dn,Et=new at,lt=[],ht=null,D=[],Ut=null,it=!0,tt=[-1,1],Qe=!1,rt={},Oe=(y,U)=>(rt[y]||[]).forEach(k=>k(U)),P=()=>{it=!0,Oe("change")};function S(){let y=getComputedStyle(i),U=(k,$)=>y.getPropertyValue(k).trim()||$;s.background=new mt(e.background||U("--cv-view","#dfe3e8")),M.color.set(U("--cv-edge","#2b3033")),F.color.set(U("--cv-soft-edge","#9aa3a8")),Me.color.set(U("--cv-cut","#000000")),it=!0}S();let Y=null;function fe(){let y=new as,U=new Ds(100,32,16),k=U.attributes.position,$=[];for(let ke=0;ke<k.count;ke++){let Ge=.5+.5*k.getZ(ke)/100;$.push(.16+.5*Ge,.17+.5*Ge,.19+.52*Ge)}U.setAttribute("color",new Qt($,3)),y.add(new $t(U,new si({vertexColors:!0,side:cn})));let Le=(ke,Ge,ge,ze,qe,vt)=>{let et=new $t(new xi(ke,Ge),new si({color:new mt(vt,vt,vt),side:Sn}));et.position.set(ge,ze,qe),et.lookAt(0,0,0),y.add(et)};Le(60,40,0,40,70,6),Le(40,30,-70,-30,20,3),Le(40,30,75,-20,10,2.5),Le(80,20,0,60,-60,1.2);let Se=new ms(t),je=Se.fromScene(y,.035).texture;return Se.dispose(),je}function K(y){let[U,k,$]=_0(y);return new Us({color:new mt(U||y.c).convertSRGBToLinear(),metalness:k,roughness:$,clearcoat:k?0:.25,clearcoatRoughness:.4,transparent:y.a<1,opacity:y.a,depthWrite:y.a>=1,side:Sn,clippingPlanes:[f],clipShadows:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})}function le(y){re.photo=!!y,y&&!Y&&(Y=fe()),t.toneMapping=y?wr:jn,t.toneMappingExposure=.85,t.outputColorSpace=y?Mn:ni,t.shadowMap.enabled=y,s.environment=y?Y:null,d.castShadow=y,d.intensity=y?1.5:l.sun,c.intensity=y?.25:l.hemi,h.intensity=y?0:l.fill;for(let U of D)y&&!U.pm&&(U.pm=K(U.p)),U.base=y?U.pm:U.sm,U.mat!==G&&(U.mat=U.base),U.mesh.material=U.mat,U.mesh.castShadow=U.mesh.receiveShadow=y&&U.p.a>=1,U.capMat.color.copy(U.capSrgb),y&&U.capMat.color.convertSRGBToLinear();s.traverse(U=>{U.material&&(U.material.needsUpdate=!0)}),kt(),Re()}function Re(){let y=i.clientWidth||1,U=i.clientHeight||1,k=y/U,$=new at(0,0,1).applyQuaternion(ve.q),Le=ve.dist*Math.tan(wl/2),Se=ve.R*(1+1.3*re.explode)*(Jt()?2:1);a=re.ortho?o:r;let je=ve.target.distanceTo(ve.C),ke=re.ortho?Math.max(ve.dist,4*Se+je):ve.dist;a.position.copy(ve.target).addScaledVector($,ke),a.quaternion.copy(ve.q);let Ge=ke+$.dot(new at().subVectors(ve.target,ve.C));re.ortho?Object.assign(o,{left:-Le*k,right:Le*k,top:Le,bottom:-Le,near:Math.max(.01,Ge-3*Se),far:Ge+4*Se}):Object.assign(r,{aspect:k,near:Ge>3.2*Se?Ge-3*Se:Math.max(.05,Math.min(ke,Math.max(Ge,0))/300),far:Ge+4*Se}),a.updateProjectionMatrix(),a.updateMatrixWorld();let ge=3*2*Math.tan(wl/2)/U;if(L.value=re.ortho?ge*ve.dist:0,I.value=re.ortho?0:ge,z.value=Math.min(.004*Se,B),p.value=L.value/3,g.value=I.value/3,E.value=5*z.value,d.position.copy(a.position).addScaledVector(new at().setFromMatrixColumn(a.matrixWorld,0),-.4*ke).addScaledVector(new at().setFromMatrixColumn(a.matrixWorld,1),.6*ke),d.target.position.copy(ve.target),d.target.updateMatrixWorld(),h.position.copy(a.position).addScaledVector(new at().setFromMatrixColumn(a.matrixWorld,0),.7*ke).addScaledVector(new at().setFromMatrixColumn(a.matrixWorld,1),-.3*ke),h.target.position.copy(ve.target),h.target.updateMatrixWorld(),re.photo){let ze=d.shadow.camera;ze.left=ze.bottom=-1.3*Se,ze.right=ze.top=1.3*Se,ze.near=.1,ze.far=2*ke+6*Se,ze.updateProjectionMatrix()}P()}let Te=()=>2*ve.dist*Math.tan(wl/2)/(i.clientHeight||1),Ie=y=>new at().setFromMatrixColumn(a.matrixWorld,y);function ut(y,U,k){let $=Te();if(k&&!re.ortho){let Le=new at().subVectors(k,a.position).dot(Ie(2))*-1;Le>0&&($*=Le/ve.dist)}ve.target.addScaledVector(Ie(0),-y*$).addScaledVector(Ie(1),U*$),Re()}function we(y,U,k,$){if($){let ze=Math.min(Math.max(ve.dist*y,ve.R*.002),ve.R*30),qe=ze/ve.dist;ve.target.sub($).multiplyScalar(qe).add($),ve.dist=ze,Re();return}let Le=n.getBoundingClientRect(),Se=(U??Le.left+Le.width/2)-Le.left-Le.width/2,je=(k??Le.top+Le.height/2)-Le.top-Le.height/2,ke=Math.min(Math.max(ve.dist*y,ve.R*.01),ve.R*30),Ge=1-ke/ve.dist,ge=Te();ve.target.addScaledVector(Ie(0),Se*ge*Ge).addScaledVector(Ie(1),-je*ge*Ge),ve.dist=ke,Re()}let We=[new at(1,0,0),new at(0,1,0),new at(0,0,1)],Q=new Bn,xe=new Bn;function he(y,U,k){xe.copy(ve.q).invert(),ve.q.multiply(Q.setFromAxisAngle(We[1],y)).multiply(Q.setFromAxisAngle(We[0],U)).normalize(),k&&ve.target.sub(k).applyQuaternion(xe.premultiply(ve.q)).add(k),Re()}function Be(y){ve.q.multiply(Q.setFromAxisAngle(We[2],y)).normalize(),Re()}function be(y,U,k){ve.q.setFromRotationMatrix(new Lt().makeBasis(y,U,k))}let st={front:[0,-1,0],back:[0,1,0],left:[-1,0,0],right:[1,0,0],top:[0,0,1],bottom:[0,0,-1],iso:[1,-1,1],"iso-back":[-1,1,1],"iso-left":[-1,-1,1],"iso-right":[1,1,1]};function O(y,U){let k=new at(...y).normalize(),$=new at(...U||(Math.abs(k.z)>.99?[0,k.z>0?1:-1,0]:[0,0,1]));Math.abs(k.z)>.99&&!U&&$.set(0,1,0);let Le=new at().crossVectors($,k).normalize();$.crossVectors(k,Le),be(Le,$,k)}function me(y,U){if(Array.isArray(y))O(y);else if(st[y])O(st[y]);else return!1;return U?Re():ce(),!0}function j(){let y=new Lt().makeRotationFromQuaternion(ve.q),U=(Se,je)=>{let ke=-1;for(let Ge=0;Ge<3;Ge++)Ge!==je&&(ke<0||Math.abs(Se.getComponent(Ge))>Math.abs(Se.getComponent(ke)))&&(ke=Ge);return[new at().setComponent(ke,Se.getComponent(ke)<0?-1:1),ke]},[k,$]=U(new at().setFromMatrixColumn(y,2),-1),[Le]=U(new at().setFromMatrixColumn(y,1),$);be(new at().crossVectors(Le,k),Le,k),Re()}function ce(){Ye.makeEmpty();for(let ge of D)ge.holder.visible&&Ye.expandByObject(ge.holder);Ye.isEmpty()&&Ye.setFromObject(m),Ye.isEmpty()&&Ye.set(new at(-50,-50,-50),new at(50,50,50)),ve.target.copy(Ye.getCenter(new at));let y=(i.clientWidth||1)/(i.clientHeight||1),U=new Lt().makeRotationFromQuaternion(ve.q),k=new at().setFromMatrixColumn(U,0),$=new at().setFromMatrixColumn(U,1),Le=new at().setFromMatrixColumn(U,2),Se=Math.tan(wl/2),je=1.08,ke=new at,Ge=0;for(let ge=0;ge<8;ge++){ke.set(ge&1?Ye.max.x:Ye.min.x,ge&2?Ye.max.y:Ye.min.y,ge&4?Ye.max.z:Ye.min.z).sub(ve.target);let ze=Math.max(Math.abs(ke.dot($)),Math.abs(ke.dot(k))/y)*je;Ge=Math.max(Ge,re.ortho?ze/Se:ze/Se+ke.dot(Le))}ve.dist=Math.max(Ge,.001),Re()}function Pe(y=!1){let U=f.normal.clone().negate(),k=new at,$=new at;Math.abs(U.z)<.7?($.set(0,0,1),k.crossVectors($,U).normalize(),$.crossVectors(U,k)):($.set(0,1,0),k.crossVectors($,U).normalize(),$.crossVectors(U,k)),be(k,$,U),re.ortho=!0,y?ce():Re()}function Ue(y,U,k){if(!U)return k.set(0,0,0);let $=y.p.e;return Array.isArray($)?k.set($[0],$[1],$[2]).multiplyScalar(U):k.copy(y.center).sub(Et).multiplyScalar(1.2*U)}function ft(y,U){for(let ge of[m,u,b])for(;ge.children.length;)ge.remove(ge.children[0]);let k=new Map(D.map(ge=>[ge.p.n,ge.on]));D=[],gn=[],Ut=null,v=[],T=null,Nt();let $=_d(y),Le={};lt=[];let Se=new Map;for(let ge of y.bodies||[]){let ze=ge.joint||null,qe={n:ge.n,parent:Se.get(ge.parent)||null,joint:ze,q:ze?ze.home??0:0,M:new Lt,kids:[]};ze&&(qe.o=new at(...ze.o),qe.d=new at(...ze.d).normalize()),lt.push(qe),Se.set(ge.n,qe),qe.parent?.kids.push(qe)}y.parts.forEach((ge,ze)=>{let qe=ge.c+"|"+ge.a,vt=Le[qe]||(Le[qe]=R({color:ge.c,transparent:ge.a<1,opacity:ge.a,depthWrite:ge.a>=1})),et=new bn,nt=new bn,Je=$[ge.m],ct=y.meshes[ge.m].pos;if(ge.x){nt.matrixAutoUpdate=!1,nt.matrix.set(...ge.x);let Ke=ct,Mt=ge.x;ct=new Float32Array(Ke.length);for(let Mi=0;Mi<Ke.length;Mi+=3){let Ul=Ke[Mi],kl=Ke[Mi+1],Nl=Ke[Mi+2];ct[Mi]=Mt[0]*Ul+Mt[1]*kl+Mt[2]*Nl+Mt[3],ct[Mi+1]=Mt[4]*Ul+Mt[5]*kl+Mt[6]*Nl+Mt[7],ct[Mi+2]=Mt[8]*Ul+Mt[9]*kl+Mt[10]*Nl+Mt[11]}}let pt=re.photo?K(ge):null,an=pt||vt,Tt=new $t(Je.geom,an);Tt.renderOrder=ge.a<1?2:0,Tt.castShadow=Tt.receiveShadow=re.photo&&ge.a>=1;let Bt=new $i(yd,M),Rt=Je.soft?new $i(Je.soft,F):null;Bt.frustumCulled=!1,Bt.renderOrder=1,Rt&&(Rt.frustumCulled=!1,Rt.renderOrder=1);let x=new $t(Je.geom,q),C=new $t(Je.geom,de),N=(ge.t?ze+y.parts.length:ze)*3;x.renderOrder=N+1,C.renderOrder=N+2;let se=new mt(ge.c).multiplyScalar(.92),te=new si({color:se.clone(),transparent:ge.a<1,opacity:ge.a<1?.3:1,depthWrite:ge.a>=1,stencilWrite:!0,stencilRef:0,stencilFunc:po,stencilFail:Vs,stencilZFail:Vs,stencilZPass:Vs,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:2,side:Sn,toneMapped:!1});re.photo&&te.color.convertSRGBToLinear();let ne=new $t(J,te);ne.renderOrder=N+3,ne.onAfterRender=Ke=>Ke.clearStencil(),ne.frustumCulled=!1,nt.add(Tt,Bt,x,C),Rt&&nt.add(Rt),et.add(nt),m.add(et),u.add(ne);let De=new at(1/0,1/0,1/0),Ve=new at(-1/0,-1/0,-1/0);for(let Ke=0;Ke<ct.length;Ke+=3)De.min(new at(ct[Ke],ct[Ke+1],ct[Ke+2])),Ve.max(new at(ct[Ke],ct[Ke+1],ct[Ke+2]));D.push({k:ze,p:ge,g:Je,holder:et,inner:nt,mesh:Tt,line:Bt,soft:Rt,sb:x,sf:C,cap:ne,capMat:te,capSrgb:se,mat:an,base:an,sm:vt,pm:pt,world:ct,idx:y.meshes[ge.m].idx,src:y.meshes[ge.m],center:De.clone().add(Ve).multiplyScalar(.5),lo:De,hi:Ve,off:new at,on:U&&k.has(ge.n)?k.get(ge.n):ge.o!==0})});for(let ge of D)ge.body=Se.get(ge.p.k)||null,ge.holder.matrixAutoUpdate=!1;let je=new Set(D.map(ge=>ge.p.g+`
`+(ge.body?.n??"")));for(let ge of D){let ze=ge.body?.parent;ge.listedWith=ze&&ge.p.g&&je.has(ge.p.g+`
`+ze.n)?ze:ge.body}yt(),m.updateMatrixWorld(!0);let ke=new dn;for(let ge of D)ke.expandByPoint(ge.lo),ke.expandByPoint(ge.hi);ke.isEmpty()&&ke.set(new at(-1,-1,-1),new at(1,1,1)),ke.getCenter(Et);let Ge=ke.getSize(new at).length()||100;ve.C.copy(Et),ve.R=Ge/2,J.dispose(),J=new xi(Ge*3,Ge*3);for(let ge of D)ge.cap.geometry=J;B=.06*({m:.001,cm:.1,in:1/25.4,inch:1/25.4}[y.units]||1),ht=y,y._tris=y.parts.reduce((ge,ze)=>ge+(y.meshes[ze.m]?.idx.length||0)/3,0),U?kt():(re.axis="off",re.preset=-1,re.explode=0,kt(),me("iso")),Oe("load",y)}let Ot=new Lt,zt=new Lt;function yt(){for(let y of lt){if(y.M.copy(y.parent?y.parent.M:Ot.identity()),!y.joint)continue;let U=y.q-(y.joint.home??0);y.joint.type==="slide"?y.M.multiply(zt.makeTranslation(y.d.x*U,y.d.y*U,y.d.z*U)):y.M.multiply(zt.makeTranslation(y.o.x,y.o.y,y.o.z)).multiply(Ot.makeRotationAxis(y.d,U*Math.PI/180)).multiply(zt.makeTranslation(-y.o.x,-y.o.y,-y.o.z))}}let Jt=()=>lt.some(y=>y.joint&&y.q!==(y.joint.home??0));function Nn(y,U){let k=typeof y=="number"?lt.filter(Le=>Le.joint)[y]:lt.find(Le=>Le.n===y||Le.joint?.n===y);if(!k?.joint)return!1;let $=k.joint;return k.q=Math.min($.hi??1/0,Math.max($.lo??-1/0,+U||0)),yt(),kt(),Re(),Oe("pose",k),!0}let on=y=>!!y&&!!y.on!==re.under,gn=[],Rn=new Map,Vn=y=>on(y)&&!y.see&&!y.vg;function Xn(y){let U=Rn.get(y.mat);return U||(U=y.mat.clone(),Object.assign(U,{transparent:!0,opacity:.07,depthWrite:!1}),Rn.set(y.mat,U)),U}function nn(y,U,k=!1){if(k){let $=gn.pop();if(!$)return!1;$.vg=!1}else{let $=H(y,U);if(!$)return!1;$.it.vg=!0,gn.push($.it)}return kt(),Nt(),Yt(_t(y,U)),!0}function Kt(){if(gn.length){for(let y of gn)y.vg=!1;gn=[];for(let y of Rn.values())y.dispose();Rn.clear(),kt(),Nt()}}function Hn(y){return y.seeM&&y.seeFor===y.mat||(y.seeM?.dispose(),y.seeFor=y.mat,y.seeM=y.mat.clone(),Object.assign(y.seeM,{transparent:!0,opacity:.15,depthWrite:!1})),y.seeM}function kt(){let y=re.axis!=="off";re.under&&D.every(k=>k.on)&&(re.under=!1,Oe("side","empty"));for(let k of D)Ue(k,re.explode,k.off),k.holder.matrix.makeTranslation(k.off.x,k.off.y,k.off.z),k.body&&k.holder.matrix.premultiply(k.body.M),k.holder.matrixWorldNeedsUpdate=!0,k.holder.visible=on(k),k.mesh.material=k.vg?Xn(k):k.see?Hn(k):k.mat,k.line.visible=re.edges&&!re.photo&&k.p.a>=1&&!k.see&&!k.vg,k.line.visible&&k.line.geometry===yd&&(k.line.geometry=k.g.edgesOf()),k.soft&&(k.soft.visible=k.line.visible&&re.tangent),k.sb.visible=k.sf.visible=y,k.cap.visible=y&&Vn(k);(v.some(k=>!on(D[k.k]))||T&&!on(D[T.k]))&&(v=v.filter(k=>on(D[k.k])),T&&!on(D[T.k])&&(T=null),Nt(),Oe("selection",v));let U=new Map(D.map(k=>[k.p.n,on(k)]));for(let k of b.children)k.visible=U.has(k.userData.n)?U.get(k.userData.n):!re.under;if(!y)f.normal.set(0,0,-1),f.constant=1e9,_e.visible=!1;else{m.updateMatrixWorld(!0);let k=new dn().setFromObject(m),$=re.normal,Le=1/0,Se=-1/0;for(let ze=0;ze<8;ze++){let qe=$.x*(ze&1?k.max.x:k.min.x)+$.y*(ze&2?k.max.y:k.min.y)+$.z*(ze&4?k.max.z:k.min.z);Le=Math.min(Le,qe),Se=Math.max(Se,qe)}tt=[Le-.5,Se+.5];let je=Math.min(Math.max(re.at,tt[0]),tt[1]),ke=re.flip?-1:1;f.normal.copy($).multiplyScalar(ke),f.constant=-ke*je;let Ge=$.clone().multiplyScalar(je),ge=Ge.clone().add(f.normal);for(let ze of D)ze.cap.position.copy(Ge),ze.cap.lookAt(ge);cancelAnimationFrame(In),In=requestAnimationFrame(()=>Di(je))}P()}let In=0,sn=new Float32Array(0),Ji=new Lt,un=new at;function Di(y){let U=re.normal,k=U.x,$=U.y,Le=U.z,Se=new Float32Array(65536),je=0,ke=(ze,qe,vt,et,nt,Je)=>{let ct=et/(et-nt);Se[je++]=ze[qe]+(ze[vt]-ze[qe])*ct+Je.x,Se[je++]=ze[qe+1]+(ze[vt+1]-ze[qe+1])*ct+Je.y,Se[je++]=ze[qe+2]+(ze[vt+2]-ze[qe+2])*ct+Je.z},Ge=new Lt,ge=new at;for(let ze of D){if(!on(ze))continue;let qe=ze.holder.matrix;Ge.copy(qe).invert(),ge.copy(U).transformDirection(Ge);let vt=ge.x,et=ge.y,nt=ge.z,Je=new at().setFromMatrixPosition(qe),ct=je,pt=ze.world,an=ze.idx,Tt={x:0,y:0,z:0},Bt=y-U.dot(Je);for(let Rt=0;Rt<an.length;Rt+=3){let x=an[Rt]*3,C=an[Rt+1]*3,N=an[Rt+2]*3,se=pt[x]*vt+pt[x+1]*et+pt[x+2]*nt-Bt,te=pt[C]*vt+pt[C+1]*et+pt[C+2]*nt-Bt,ne=pt[N]*vt+pt[N+1]*et+pt[N+2]*nt-Bt,De=se>0,Ve=te>0,Ke=ne>0;if(!(De===Ve&&Ve===Ke)){if(je+9>Se.length){let Mt=new Float32Array(Se.length*2);Mt.set(Se),Se=Mt}De!==Ve&&ke(pt,x,C,se,te,Tt),Ve!==Ke&&ke(pt,C,N,te,ne,Tt),Ke!==De&&ke(pt,N,x,ne,se,Tt)}}if(!qe.equals(Ji))for(let Rt=ct;Rt<je;Rt+=3)un.set(Se[Rt],Se[Rt+1],Se[Rt+2]).applyMatrix4(qe),Se[Rt]=un.x,Se[Rt+1]=un.y,Se[Rt+2]=un.z}_e.geometry.dispose(),_e.geometry=_o(Se.slice(0,je)),_e.visible=re.axis!=="off"&&je>0,sn=Se.subarray(0,je),it=!0}function Pn(y){if(!y||y.axis==="off"){re.axis="off",re.preset=-1,kt();return}y.normal?(re.normal.set(...y.normal).normalize(),re.axis="n"):(re.axis=y.axis,re.normal.copy(We["xyz".indexOf(y.axis)])),re.at=y.at??0,re.preset=y.preset??-1,re.flip=y.flip??re.normal.z>.9,kt(),y.face!==!1&&Pe(!0)}function Ui(y){let U=ht?.views?.[y];if(!U)return!1;let k=ht.out===-1?-1:1;if(U.normal)Pn({normal:U.normal,at:U.at||0,flip:U.flip,preset:y});else if(U.k==="c")Pn({normal:[0,0,1],at:U.z,flip:k>=0,preset:y});else{let $=(U.deg??90)*Js/180;Pn({normal:[Math.sin($),-Math.cos($),0],at:0,flip:k<=0,preset:y})}return!0}let A=new Fs;function H(y,U,k=!1){let $=n.getBoundingClientRect();A.setFromCamera({x:(y-$.left)/$.width*2-1,y:-(U-$.top)/$.height*2+1},a);let Le=D.filter(Ge=>Vn(Ge)||k&&Ge.vg),Se=A.intersectObjects(Le.map(Ge=>Ge.mesh),!1).filter(Ge=>f.distanceToPoint(Ge.point)>=-1e-6),je=Ge=>Le.find(ge=>ge.mesh===Ge.object),ke=Se.find(Ge=>je(Ge).p.a>=1)||Se[0];return ke?{h:ke,it:je(ke)}:null}function ee(y){typeof y=="string"&&(y=D.find(U=>U.p.n===y)||null),typeof y=="number"&&(y=D[y]||null),bt(y?[{k:y.k,kind:"part"}]:[])}let v=[],T=null,V=[],ie=(y,U)=>y&&U&&y.k===U.k&&y.kind===U.kind&&y.i===U.i&&(y.kind!=="point"||y.p.every((k,$)=>Math.abs(k-U.p[$])<1e-6)),pe=y=>{if(y._segs)return y._segs;let U=y.edges||y.crease||new Float32Array(0),k=y.soft||new Float32Array(0),$=new Float32Array(U.length+k.length);return $.set(U),$.set(k,U.length),y._segs=$},Ae=(y,U)=>{let k=y.edgeInfo;if(!k)return-1;let $=0,Le=k.length-1;for(;$<Le;){let Se=$+Le+1>>1;k[Se].t0<=U?$=Se:Le=Se-1}return $},Ze=new Lt,Fe=new at,He=new at;function _t(y,U){let k=H(y,U);if(!k)return null;let $=k.it,Le=$.src,Se=n.getBoundingClientRect(),je=y-Se.left,ke=U-Se.top,Ge=k.h.face&&k.h.face.normal.clone().transformDirection($.mesh.matrixWorld).dot(A.ray.direction)>0;if(re.axis!=="off"&&Ge)return{k:$.k,kind:"part",cut:!0};let ge=pe(Le),ze=$.mesh.matrixWorld,qe=k.h.distance+.01*ve.R;Ze.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse).multiply(ze);let vt=(Tt,Bt)=>(Fe.set(ge[Tt],ge[Tt+1],ge[Tt+2]).applyMatrix4(Ze),Bt[0]=(Fe.x+1)/2*Se.width,Bt[1]=(1-Fe.y)/2*Se.height,Fe.z<=1),et=Tt=>(He.set(ge[Tt],ge[Tt+1],ge[Tt+2]).applyMatrix4(ze),He.distanceTo(A.ray.origin)<=qe&&f.distanceToPoint(He)>=-1e-6),nt={d:5,s:-1,end:null},Je=[0,0],ct=[0,0],pt=re.tangent?ge.length:(Le.edges||Le.crease||ge).length;if(Le.edgeInfo){for(let Tt of Le.edgeInfo)for(let Bt of[Tt.t0*6,(Tt.t0+Tt.n)*6-3]){if(Bt>=pt||!vt(Bt,Je))continue;let Rt=Math.hypot(Je[0]-je,Je[1]-ke);Rt<7&&(!nt.end||Rt<nt.dEnd)&&et(Bt)&&(He.set(ge[Bt],ge[Bt+1],ge[Bt+2]).applyMatrix4(ze),nt.end=He.toArray().map(x=>+x.toFixed(5)),nt.dEnd=Rt)}if(nt.end)return{k:$.k,kind:"point",p:nt.end};for(let Tt=0;Tt<pt;Tt+=6){if(!vt(Tt,Je)||!vt(Tt+3,ct))continue;let Bt=ct[0]-Je[0],Rt=ct[1]-Je[1],x=Bt*Bt+Rt*Rt,C=x?Math.max(0,Math.min(1,((je-Je[0])*Bt+(ke-Je[1])*Rt)/x)):0,N=Math.hypot(Je[0]+C*Bt-je,Je[1]+C*Rt-ke);N<nt.d&&(et(Tt)||et(Tt+3))&&(nt={d:N,s:Tt/6})}if(nt.s>=0)return{k:$.k,kind:"edge",i:Ae(Le,nt.s)}}let an=Sl(Le);return{k:$.k,kind:"face",i:an.tri[k.h.faceIndex]}}function dt(y){let U=D[y.k];if(!U)return null;let k=U.src,$=U.mesh.matrixWorld,Le=U.p.n,Se=(et,nt=0)=>new at(et[nt],et[nt+1],et[nt+2]).applyMatrix4($),je=(et,nt)=>new at(et[nt],et[nt+1],et[nt+2]).transformDirection($),ke=(et,nt)=>{let Je=new Float32Array(nt.length*3);return nt.forEach((ct,pt)=>{Fe.set(et[3*ct],et[3*ct+1],et[3*ct+2]).applyMatrix4($),Je[3*pt]=Fe.x,Je[3*pt+1]=Fe.y,Je[3*pt+2]=Fe.z}),Je};if(y.kind==="point")return{kind:"point",name:Le,p:new at(...y.p)};if(y.kind==="part"){let et=k.pos,nt=new Float32Array(et.length);for(let Je=0;Je<et.length;Je+=3)Fe.set(et[Je],et[Je+1],et[Je+2]).applyMatrix4($),nt[Je]=Fe.x,nt[Je+1]=Fe.y,nt[Je+2]=Fe.z;return{kind:"part",name:Le,...xd(nt,k.idx),pts:nt}}if(y.kind==="face"){let et=Sl(k).list[y.i];if(!et)return null;let nt=new Set;bd(et,pt=>{nt.add(k.idx[3*pt]),nt.add(k.idx[3*pt+1]),nt.add(k.idx[3*pt+2])});let Je=et.v,ct={kind:"face",name:Le,type:et.type,area:et.size,pts:ke(k.pos,[...nt])};return et.type==="p"?Object.assign(ct,{o:Se(Je),n:je(Je,3)}):et.type==="c"?Object.assign(ct,{o:Se(Je),d:je(Je,3),r:Je[6],inner:!!Je[7]}):et.type==="k"?Object.assign(ct,{o:Se(Je),d:je(Je,3),half:Je[6],inner:!!Je[7]}):et.type==="s"?Object.assign(ct,{o:Se(Je),r:Je[3],inner:!!Je[4]}):et.type==="t"&&Object.assign(ct,{o:Se(Je),d:je(Je,3),R:Je[6],r:Je[7]}),ct}let Ge=k.edgeInfo?.[y.i];if(!Ge)return null;let ge=pe(k),ze=[];for(let et=Ge.t0;et<Ge.t0+Ge.n;et++)ze.push(2*et,2*et+1);let qe=Ge.v,vt={kind:"edge",name:Le,type:Ge.type,length:Ge.size,pts:ke(ge,ze)};return Ge.type==="l"?Object.assign(vt,{a:Se(qe),b:Se(qe,3)}):Ge.type==="c"&&Object.assign(vt,{o:Se(qe),d:je(qe,3),r:qe[6]}),vt}function Xt(y,U){let k=D[y.k];if(!on(k)||k.vg)return null;if(y.kind==="part"){let $=new $t(k.g.geom,U?ae:gt);return $.renderOrder=5,[k,$]}if(y.kind==="face"){let $=Sl(k.src).list[y.i];if(!$)return null;let Le=k.g.geom,Se=Le.index.array,je=$.tris?$.tris.length:$.n,ke=new Uint32Array(je*3),Ge=0;bd($,qe=>{ke[Ge++]=Se[3*qe],ke[Ge++]=Se[3*qe+1],ke[Ge++]=Se[3*qe+2]});let ge=new fn;ge.setAttribute("position",Le.attributes.position),ge.setAttribute("normal",Le.attributes.normal),ge.setIndex(new tn(ke,1));let ze=new $t(ge,U?ae:gt);return ze.renderOrder=5,ze.userData.own=!0,[k,ze]}if(y.kind==="edge"){let $=k.src.edgeInfo?.[y.i];if(!$)return null;let Le=new $i(_o(pe(k.src).slice($.t0*6,($.t0+$.n)*6)),U?Ee:Ce);return Le.renderOrder=6,Le.frustumCulled=!1,Le.userData.own=!0,[k,Le]}return null}function Nt(){for(let U of V)if(U.parent?.remove(U),U.userData.own){let k=U.geometry;k.index&&(k.deleteAttribute("position"),k.deleteAttribute("normal")),k.dispose()}V.length=0;let y=new Set(v.filter(U=>U.kind!=="part").map(U=>U.k));for(let U of v)U.kind==="part"&&y.delete(U.k);for(let U of y){let k=D[U];if(on(k)&&!k.vg){let $=new $t(k.g.geom,ye);$.renderOrder=4,k.inner.add($),V.push($)}}for(let[U,k]of[...v.map($=>[$,!1]),...T&&!v.some($=>ie($,T))?[[T,!0]]:[]]){let $=Xt(U,k);$&&($[0].inner.add($[1]),V.push($[1]))}Ut=v.length===1&&v[0].kind==="part"?D[v[0].k]:null,it=!0}function bt(y){v=y.filter(k=>D[k.k]),Nt(),Oe("selection",v);let U=v.length?D[v[v.length-1].k]:null;Oe("select",U?{name:U.p.n,group:U.p.g,index:U.k}:null)}function ot(y){if(!y)return;let U=v.findIndex(k=>ie(k,y));bt(U>=0?v.filter((k,$)=>$!==U):[...v,y])}function Yt(y){ie(y,T)||!y&&!T||(T=y,Nt(),Oe("hover",y))}let xt=y=>{let U=n.getBoundingClientRect(),k=y.clone().project(a);return[(k.x+1)/2*U.width,(1-k.y)/2*U.height]};function Fn(y,U,k){let $=n.getBoundingClientRect(),Le=y-$.left,Se=U-$.top,je=H(y,U),ke=null,Ge=!1,ge=!1;if(re.axis!=="off"&&je){let ze=A.ray.intersectPlane(f,new at);ze&&ze.distanceTo(A.ray.origin)<je.h.distance-1e-6&&je.h.face.normal.clone().transformDirection(je.h.object.matrixWorld).dot(A.ray.direction)>0&&(ke=ze,Ge=!0)}if(!ke&&je&&(ke=je.h.point.clone()),!ke)return null;if(!k){let ze=10,qe=null,vt=12*Te(),et=ct=>{let[pt,an]=xt(ct),Tt=Math.hypot(pt-Le,an-Se);Tt<ze&&(ze=Tt,qe=ct)};if(je&&!Ge){let ct=je.h.object.geometry.attributes.position,pt=je.h.face;for(let an of[pt.a,pt.b,pt.c])et(new at().fromBufferAttribute(ct,an).applyMatrix4(je.h.object.matrixWorld))}let nt=_e.visible&&sn.length?sn:null,Je=(ct,pt)=>ct.set(nt[3*pt],nt[3*pt+1],nt[3*pt+2]);if(nt)for(let ct=0;ct<nt.length/3;ct++){let pt=Je(new at,ct);pt.distanceTo(ke)<vt&&et(pt)}if(!qe&&nt){let ct=vt,pt=new at,an=new at,Tt=new at,Bt=new at;for(let Rt=0;Rt+1<nt.length/3;Rt+=2){Je(pt,Rt),Je(an,Rt+1),Bt.subVectors(an,pt);let x=Math.max(0,Math.min(1,Bt.lengthSq()?Tt.subVectors(ke,pt).dot(Bt)/Bt.lengthSq():0));Tt.copy(pt).addScaledVector(Bt,x);let C=Tt.distanceTo(ke);C<ct&&(ct=C,qe=Tt.clone())}}qe&&(ke=qe.clone(),ge=!0)}return{p:ke,part:je?je.it.p.n:"",onCut:Ge,snapped:ge}}function li(y){for(;b.children.length;)b.remove(b.children[0]);for(let qe of D)qe.mat=qe.base,qe.mesh.material=qe.base;if(!y)return it=!0,null;let U=qe=>qe.h||JSON.stringify([qe.m,qe.x,qe.c]),k=qe=>{let vt={};return qe.map(et=>{let nt=et.g+"/"+et.n;return vt[nt]=(vt[nt]||0)+1,[nt+"#"+vt[nt],et]})},$=k(ht.parts),Le=k(y.parts),Se=new Map($.map(([qe,vt])=>[vt,qe])),je=new Map(Le),ke=new Map($),Ge=0,ge=0;for(let qe of D){let vt=je.get(Se.get(qe.p));(!vt||U(vt)!==U(qe.p)||!qe.p.h&&y.meshes[vt.m]?.pos.length!==ht.meshes[qe.p.m].pos.length)&&(qe.mat=G,qe.mesh.material=G,Ge++)}let ze=_d(y);for(let[qe,vt]of Le){let et=ke.get(qe);if(et&&U(et)===U(vt)&&(vt.h||y.meshes[vt.m].pos.length===ht.meshes[et.m].pos.length))continue;ge++;let nt=new bn,Je=new bn;vt.x&&(Je.matrixAutoUpdate=!1,Je.matrix.set(...vt.x));let ct=new $t(ze[vt.m].geom,Z);ct.renderOrder=3,Je.add(ct),nt.add(Je),nt.userData.n=vt.n,b.add(nt)}return kt(),{added:Ge,removed:ge}}let Ct=(y,U)=>{let k=n.getBoundingClientRect(),$=Math.max(28,.08*Math.min(k.width,k.height));return y-k.left<$||k.right-y<$||U-k.top<$||k.bottom-U<$},ci=(y,U)=>{let k=n.getBoundingClientRect();return Math.atan2(U-k.top-k.height/2,y-k.left-k.width/2)},Vt=y=>Math.atan2(Math.sin(y),Math.cos(y)),vn=(y,U)=>{let k=Dr()?null:H(y,U);return k?k.h.point.clone():null},rn=null,qt=null,en=!1,Qn=null,xn=null;function Pl(y,U){let k=n.getBoundingClientRect(),$=Math.abs(U.x-y.x),Le=Math.abs(U.y-y.y);if($<6||Le<6)return;let Se=(y.x+U.x)/2,je=(y.y+U.y)/2,ke=vn(Se,je);ut(k.left+k.width/2-Se,k.top+k.height/2-je,ke),we(Math.max($/k.width,Le/k.height),k.left+k.width/2,k.top+k.height/2,ke&&ke.clone())}let jt=new Map,Ln=null,xs=0,Ks=0,js=0,ys=0,_s=null,Lr=0,Dr=()=>(ht?._tris||0)>(e.hoverLimit??1e7);function Gn(y,U){_s=[y,U],!(Lr||e.hover===!1)&&(Lr=requestAnimationFrame(()=>{Lr=0,!(!_s||jt.size||Dr())&&Yt(_t(..._s))}))}let bs=e.rim!==!1;n.addEventListener("contextmenu",y=>y.preventDefault()),n.addEventListener("pointerdown",y=>{y.preventDefault(),n.focus({preventScroll:!0});try{n.setPointerCapture(y.pointerId)}catch{}if(jt.set(y.pointerId,{x:y.clientX,y:y.clientY}),xs=0,ys=y.button,jt.size===1&&en&&y.button===0){Ln="box",Qn={x:y.clientX,y:y.clientY},xn=Object.assign(document.createElement("div"),{className:"cv-zbox"}),i.append(xn);return}if(jt.size===1&&(Ln=y.button===1||y.shiftKey||y.button===2&&(y.ctrlKey||y.metaKey)?"pan":y.altKey||bs&&Ct(y.clientX,y.clientY)?"roll":"orbit"),jt.size===1)Ln!=="roll"&&(rn=vn(y.clientX,y.clientY));else{Ln="pinch";let U=[...jt.values()];Ks=Math.hypot(U[0].x-U[1].x,U[0].y-U[1].y),js=Math.atan2(U[1].y-U[0].y,U[1].x-U[0].x)}i.classList.toggle("cv-rolling",Ln==="roll")}),n.addEventListener("mousedown",y=>{y.button===1&&y.preventDefault()});let yi=(y,U)=>{qn={x:y,y:U}},qn=null,_i=null,wo=null,Qs=0;window.addEventListener("keydown",Ki),window.addEventListener("keyup",Ki),window.addEventListener("blur",Kt);function Ki(y){y.key==="Alt"&&(qn&&y.preventDefault(),y.type==="keyup"&&Kt())}n.addEventListener("pointermove",y=>{yi(y.clientX,y.clientY),gn.length&&!jt.size&&(y.altKey?Qs||(Qs=requestAnimationFrame(()=>{Qs=0,qn&&gn.length&&!H(qn.x,qn.y,!0)&&Kt()})):Kt());let U=jt.get(y.pointerId);if(!U){jt.size||(bs&&i.classList.toggle("cv-rim",Ct(y.clientX,y.clientY)),y.pointerType==="mouse"&&Gn(y.clientX,y.clientY));return}let k=y.clientX-U.x,$=y.clientY-U.y,Le=ci(U.x,U.y);if(U.x=y.clientX,U.y=y.clientY,xs+=Math.abs(k)+Math.abs($),Ln==="box"){let Se=i.getBoundingClientRect();Object.assign(xn.style,{left:Math.min(Qn.x,U.x)-Se.left+"px",top:Math.min(Qn.y,U.y)-Se.top+"px",width:Math.abs(U.x-Qn.x)+"px",height:Math.abs(U.y-Qn.y)+"px"})}else if(Ln==="orbit")he(-k*.0075,-$*.0075,rn);else if(Ln==="roll")Be(Vt(ci(U.x,U.y)-Le));else if(Ln==="pan")ut(k,$,rn);else if(Ln==="pinch"&&jt.size>=2){let Se=[...jt.values()],je=Math.hypot(Se[0].x-Se[1].x,Se[0].y-Se[1].y),ke=Math.atan2(Se[1].y-Se[0].y,Se[1].x-Se[0].x);Be(Vt(ke-js)),js=ke,ut(k/2,$/2),Ks>0&&je>0&&we(Ks/je,(Se[0].x+Se[1].x)/2,(Se[0].y+Se[1].y)/2),Ks=je}}),n.addEventListener("pointerleave",()=>{jt.size||i.classList.remove("cv-rim"),_s=null,qn=null,Kt(),Yt(null)});let ki=y=>{if(!jt.has(y.pointerId))return;if(Ln==="box"){let k=jt.get(y.pointerId);jt.delete(y.pointerId);try{n.releasePointerCapture(y.pointerId)}catch{}xn?.remove(),xn=null,Ln=null,Eo.zoomBox(!1),y.type==="pointerup"&&Pl(Qn,k);return}let U=jt.size===1&&xs<6&&y.type==="pointerup";jt.delete(y.pointerId);try{n.releasePointerCapture(y.pointerId)}catch{}Ln=jt.size===1?"orbit":null,rn=null,i.classList.remove("cv-rolling"),U&&ys===1?_i&&y.timeStamp-_i.t<450&&Math.hypot(y.clientX-_i.x,y.clientY-_i.y)<8?(_i=null,ce()):_i={x:y.clientX,y:y.clientY,t:y.timeStamp}:_i=null,U&&ys===2?Oe("menu",{x:y.clientX,y:y.clientY}):U&&ys===0&&Oe("tap",{x:y.clientX,y:y.clientY,shift:y.shiftKey,ctrl:y.ctrlKey||y.metaKey})};n.addEventListener("pointerup",ki),n.addEventListener("pointercancel",ki),n.addEventListener("lostpointercapture",ki),n.addEventListener("wheel",y=>{if(y.altKey&&!y.ctrlKey&&!y.metaKey){y.preventDefault();let k=y.deltaY||y.deltaX;if(!k)return;let $=wo;if(!$||y.timeStamp-$.t>150||Math.sign(k)!==$.s)wo={t:y.timeStamp,s:Math.sign(k),sum:0,last:y.timeStamp};else{if($.t=y.timeStamp,$.sum+=Math.abs(k)*(y.deltaMode===1?16:1),$.sum<60||y.timeStamp-$.last<90)return;$.sum=0,$.last=y.timeStamp}nn(y.clientX,y.clientY,k>0);return}if(e.wheel==="ctrl"&&!y.ctrlKey&&!y.metaKey&&!document.fullscreenElement?.contains(i))return;y.preventDefault();let U=y.deltaY*(y.deltaMode===1?16:y.deltaMode===2?120:1);(!qt||Math.hypot(y.clientX-qt.x,y.clientY-qt.y)>3||y.timeStamp-qt.t>400)&&(qt={x:y.clientX,y:y.clientY,p:vn(y.clientX,y.clientY)}),qt.t=y.timeStamp,we(Math.exp(Math.max(-150,Math.min(150,U))*(y.ctrlKey?.012:.0016)),y.clientX,y.clientY,qt.p)},{passive:!1}),n.addEventListener("dblclick",()=>{re.axis!=="off"&&(re.flip=!re.flip,kt(),Pe())});let Ll=new Map([[M,1.1],[F,1],[Me,1.8],[Ce,3],[Ee,2.5]]),So=()=>{let y=i.clientWidth,U=i.clientHeight;if(!y||!U)return;t.setSize(y,U,!1);let k=t.getDrawingBufferSize(new It);for(let $ of W)$.resolution.copy(k),$.linewidth=(Ll.get($)||1)*w();Re()},er=new ResizeObserver(So);er.observe(i),function y(){Qe||(requestAnimationFrame(y),it&&(it=!1,t.render(s,a),Oe("frame")))}(),So();let bi=y=>+y.toFixed(4);function Dl(){return{q:ve.q.toArray().map(bi),t:ve.target.toArray().map(bi),d:bi(ve.dist),o:re.ortho?1:0,e:re.edges?1:0,te:re.tangent?1:0,ph:re.photo?1:0,x:bi(re.explode),s:re.axis==="off"?null:{n:re.normal.toArray().map(bi),at:bi(re.at),f:re.flip?1:0,p:re.preset},hide:D.filter(y=>!y.on).map(y=>y.k),see:D.filter(y=>y.see).map(y=>y.k),pose:Jt()?Object.fromEntries(lt.filter(y=>y.joint).map(y=>[y.n,bi(y.q)])):void 0}}function ji(y){if(y){if(y.q&&ve.q.fromArray(y.q).normalize(),y.t&&ve.target.fromArray(y.t),y.d&&(ve.dist=y.d),y.o!==void 0&&(re.ortho=!!y.o),y.e!==void 0&&(re.edges=!!y.e),y.te!==void 0&&(re.tangent=!!y.te),y.x!==void 0&&(re.explode=y.x),y.hide){let U=new Set(y.hide);for(let k of D)k.on=!U.has(k.k)}if(y.see){let U=new Set(y.see);for(let k of D)k.see=U.has(k.k)}for(let U of lt)U.joint&&(U.q=y.pose?.[U.n]??U.joint.home??0);yt(),y.s?(re.normal.fromArray(y.s.n),re.axis="n",re.at=y.s.at,re.flip=!!y.s.f,re.preset=y.s.p??-1):y.s===null&&(re.axis="off"),y.ph!==void 0&&!!y.ph!==re.photo&&le(!!y.ph),kt(),Re()}}let Eo={THREE:ih,renderer:t,scene:s,canvas:n,host:i,get camera(){return a},get model(){return ht},get items(){return D},state:re,cam:ve,clip:f,cutLines:_e,get cutRange(){return tt},edgeMat:M,load(y,U={}){ft(y,!!U.keepView)},view:me,fit:ce,snap:j,turn:he,roll:Be,pan:ut,zoom:we,faceCut:Pe,section:Pn,preset:Ui,place:Re,setExplode(y){re.explode=+y||0,kt(),Re()},setEdges(y){re.edges=!!y,kt()},setTangent(y){re.tangent=!!y,kt()},setPhoto:le,setOrtho(y){re.ortho=!!y,Re()},setCut(y){re.at=y,re.preset=-1,kt()},flipCut(){re.flip=!re.flip,kt()},show(y,U=!0){let k=new Set([].concat(y));for(let $ of D)(k.has($.p.n)||k.has($.k))&&($.on=U);kt()},showAll(){for(let y of D)y.on=!0;kt()},setSeeThrough(y,U){for(let k of[].concat(y))D[k]&&(D[k].see=!!U);kt()},clearSeeThrough(){for(let y of D)y.see=!1;kt()},get zoomBoxArmed(){return en},emit:Oe,get hovered(){return T},get bodies(){return lt},get joints(){return lt.filter(y=>y.joint).map(y=>({n:y.joint.n||y.n,body:y.n,q:y.q,lo:y.joint.lo??-180,hi:y.joint.hi??180,home:y.joint.home??0,type:y.joint.type||"turn"}))},setJoint:Nn,resetPose(){for(let y of lt)y.joint&&(y.q=y.joint.home??0);yt(),kt(),Re(),Oe("pose",null)},zoomBox(y=!0){en=!!y,i.classList.toggle("cv-boxing",en)},only(y){let U=new Set([].concat(y));for(let k of D)k.on=U.has(k.p.n)||U.has(k.k);kt()},refresh:kt,shown:on,get under(){return re.under},setUnder(y){return y&&D.every(U=>U.on)?!1:(!!y!==re.under&&(Kt(),re.under=!!y,kt(),Oe("side",re.under?"under":"up")),!0)},ghostStep(y){return qn?nn(qn.x,qn.y,y):!1},clearGhosts:Kt,get ghosts(){return gn.map(y=>y.k)},select:ee,hitAt:H,pointAt:Fn,pickAt:_t,toScreen:xt,perPixel:Te,compare:li,getState:Dl,setState:ji,theme:S,get picked(){return Ut},get selection(){return v},setSelection:bt,toggle:ot,hover:Yt,entity:dt,marks:V,facesOf:Sl,clearSelection(){bt([])},on(y,U){return(rt[y]||(rt[y]=[])).push(U),()=>{rt[y]=rt[y].filter(k=>k!==U)}},redraw(){it=!0},renderNow(){t.render(s,a)},dispose(){Qe=!0,window.removeEventListener("keydown",Ki),window.removeEventListener("keyup",Ki),window.removeEventListener("blur",Kt),er.disconnect(),t.dispose(),n.remove()}};return Eo}async function bo(i,e={}){let t=i.THREE,{renderer:n,scene:s}=i,r=e.style||"light",o=n.getContext(),a=Math.min(8192,o.getParameter(o.MAX_RENDERBUFFER_SIZE),o.getParameter(o.MAX_TEXTURE_SIZE)),l=i.host.clientWidth||800,c=i.host.clientHeight||600,d=e.scale||2,h=Math.round((e.width||l)*d),f=Math.round((e.height||c)*d),m=Math.min(1,a/h,a/f,Math.sqrt(4e7/(h*f)));if(m<1){if(e.ortho)throw new Error(`${h} x ${f} px is more than this browser renders (${a} px a side)`);h=Math.floor(h*m),f=Math.floor(f*m),d*=m}let u=e.ink??Math.max(1,.9*d),b=Math.cos((e.crease??28)*Math.PI/180),g=e.background??"#ffffff",p=g==="transparent",E=i.camera,R={l:E.left,r:E.right,t:E.top,b:E.bottom,a:E.aspect};if(e.ortho){let Q=t.Vector3,xe=e.ortho,he=new Q(...xe.center),Be=new Q(...xe.look).normalize(),be=new Q(...xe.up).normalize(),st=h/2/xe.pxPerUnit,O=f/2/xe.pxPerUnit,me=new t.Box3;for(let Ue of i.items)Ue.holder.visible&&me.expandByObject(Ue.holder);let j=me.isEmpty()?1e3:me.getSize(new Q).length()+he.distanceTo(me.getCenter(new Q)),ce=2*j+10;E=new t.OrthographicCamera(-st,st,O,-O,.1,2*ce+2*j),E.position.copy(he).addScaledVector(Be,-ce),E.up.copy(be),E.lookAt(he),E.updateProjectionMatrix(),E.updateMatrixWorld();let Pe=s.children.find(Ue=>Ue.isDirectionalLight);Pe&&(Pe.position.copy(E.position).addScaledVector(new Q().setFromMatrixColumn(E.matrixWorld,0),-.4*ce).addScaledVector(new Q().setFromMatrixColumn(E.matrixWorld,1),.6*ce),Pe.target.position.copy(he),Pe.target.updateMatrixWorld())}else{if(E.isOrthographicCamera){let Q=(E.top-E.bottom)/2;E.left=-Q*h/f,E.right=Q*h/f}else E.aspect=h/f;E.updateProjectionMatrix()}let w=i.items,B=[],L=Q=>{Q&&Q.visible&&(Q.visible=!1,B.push(Q))};for(let Q of w)L(Q.line),L(Q.soft);for(let Q of i.marks||[])L(Q);L(i.cutLines);let I=s.background,z=n.toneMapping,_=n.outputColorSpace,M=new t.WebGLRenderTarget(h,f,{stencilBuffer:!0,depthBuffer:!0}),F=(Q,xe,he)=>{let Be=w.map(me=>me.mesh.material),be=w.map(me=>me.cap.material),st=w.map(me=>me.mesh.visible);w.forEach((me,j)=>{let ce=Q(me,j);ce?me.mesh.material=ce:me.mesh.visible=!1,me.cap.material=xe(me,j)}),s.background=new t.Color(he),n.toneMapping=t.NoToneMapping,n.setRenderTarget(M),n.clear(),n.render(s,E);let O=new Uint8Array(h*f*4);return n.readRenderTargetPixels(M,0,0,h,f,O),n.setRenderTarget(null),w.forEach((me,j)=>{me.mesh.material=Be[j],me.cap.material=be[j],me.mesh.visible=st[j]}),O},W={clippingPlanes:[i.clip],side:t.DoubleSide},G=(Q,xe)=>{let he=Q.capMat.clone();return he.color=new t.Color(xe),he.transparent=!1,he.opacity=1,he.toneMapped=!1,he},Z=[],oe=Q=>(Z.push(Q),Q),q={},J=performance.now(),Me=Q=>{let xe=performance.now();q[Q]=Math.round(xe-J),J=xe},_e=F((Q,xe)=>Q.p.a<1?null:oe(new t.MeshBasicMaterial({color:xe+1,toneMapped:!1,...W})),(Q,xe)=>oe(G(Q,8388608|xe+1)),0),Xe=i.clip.normal.clone().transformDirection(E.matrixWorldInverse),$e=new t.Color(Xe.x*.5+.5,Xe.y*.5+.5,Xe.z*.5+.5),gt=F(Q=>Q.p.a<1?null:oe(new t.MeshNormalMaterial(W)),Q=>oe(G(Q,$e)),0);M.dispose();let ae=null;try{let Q=new t.WebGLRenderTarget(h,f,{stencilBuffer:!0,depthBuffer:!0,type:t.FloatType}),xe=O=>{let me=O.capMat,j=new t.MeshDepthMaterial({side:t.DoubleSide});for(let ce of["stencilWrite","stencilRef","stencilFunc","stencilFail","stencilZFail","stencilZPass","polygonOffset","polygonOffsetFactor","polygonOffsetUnits"])j[ce]=me[ce];return oe(j)},he=w.map(O=>O.mesh.material),Be=w.map(O=>O.cap.material),be=w.map(O=>O.mesh.visible);w.forEach(O=>{O.p.a<1||O.see?O.mesh.visible=!1:O.mesh.material=oe(new t.MeshDepthMaterial(W)),O.cap.material=xe(O)}),s.background=new t.Color(0),n.setRenderTarget(Q),n.clear(),n.render(s,E);let st=new Float32Array(h*f*4);n.readRenderTargetPixels(Q,0,0,h,f,st),n.setRenderTarget(null),w.forEach((O,me)=>{O.mesh.material=he[me],O.cap.material=Be[me],O.mesh.visible=be[me]}),Q.dispose(),ae=st}catch{ae=null}Me("id, normal and depth passes");let ye=document.createElement("canvas");ye.width=h,ye.height=f;let Ce=ye.getContext("2d",{willReadFrequently:!0});if(s.background=new t.Color(p?"#ffffff":g),n.toneMapping=z,r==="lines")Ce.fillStyle=p?"#ffffff":g,Ce.fillRect(0,0,h,f);else{let Q=w.map(be=>be.mesh.material),xe=w.map(be=>be.cap.material);r==="light"&&w.forEach(be=>{let st=new t.Color(be.p.c).lerp(new t.Color(1,1,1),.72);be.mesh.material=oe(new t.MeshStandardMaterial({color:st,roughness:.9,metalness:0,transparent:be.p.a<1||!!be.see,opacity:be.see?.15:be.p.a,depthWrite:be.p.a>=1&&!be.see,...W,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})),be.cap.material=oe(G(be,"#ffffff"))});let he=n.getPixelRatio(),Be=n.getSize(new t.Vector2);n.setPixelRatio(1),n.setSize(h,f,!1),n.render(s,E),Ce.drawImage(n.domElement,0,0),n.setPixelRatio(he),n.setSize(Be.x,Be.y,!1),w.forEach((be,st)=>{be.mesh.material=Q[st],be.cap.material=xe[st]})}for(let Q of Z)Q.dispose();s.background=I,n.toneMapping=z,n.outputColorSpace=_;for(let Q of B)Q.visible=!0;e.ortho?i.place():(Object.assign(E,{left:R.l,right:R.r,top:R.t,bottom:R.b}),R.a&&(E.aspect=R.a),E.updateProjectionMatrix()),i.redraw(),Me("shading");let Ee=Ce.getImageData(0,0,h,f),re=Ee.data,ve=h*f,Ye=new Int32Array(ve),Et=new Float32Array(ve),lt=new Float32Array(ve),ht=new Float32Array(ve);for(let Q=0;Q<f;Q++)for(let xe=0;xe<h;xe++){let he=((f-1-Q)*h+xe)*4,Be=Q*h+xe;Ye[Be]=_e[he]<<16|_e[he+1]<<8|_e[he+2],Et[Be]=gt[he]/127.5-1,lt[Be]=gt[he+1]/127.5-1,ht[Be]=gt[he+2]/127.5-1}b0(Ye,h,f);let D=new Uint8Array(ve),Ut=(Q,xe)=>Ye[Q]!==Ye[xe]||Ye[Q]&&Et[Q]*Et[xe]+lt[Q]*lt[xe]+ht[Q]*ht[xe]<b,it=null,tt=0;if(ae){it=new Float32Array(ve);let Q=E.near,xe=E.far,he=E.isOrthographicCamera;for(let Be=0;Be<f;Be++)for(let be=0;be<h;be++){let st=1-ae[((f-1-Be)*h+be)*4];it[Be*h+be]=he?Q+st*(xe-Q):Q*xe/(xe-st*(xe-Q))}tt=(e.stepPx??1)*(he?(E.top-E.bottom)/f:2*Math.tan(E.fov*Math.PI/360)/f)}let Qe=(Q,xe,he,Be)=>{if(!it||!Ye[Q]||!Ye[xe]||!Ye[he]||!Ye[Be])return;let be=E.isOrthographicCamera?tt:tt*it[xe],st=it[xe]-it[Q],O=it[he]-it[xe],me=it[Be]-it[he];Math.abs(O)>be&&Math.abs(O-st)>be&&Math.abs(O-me)>be&&(D[O>0?xe:he]=1)};for(let Q=0;Q<f;Q++)for(let xe=0;xe<h;xe++){let he=Q*h+xe;xe+1<h&&Ut(he,he+1)&&(D[he]=1),Q+1<f&&Ut(he,he+h)&&(D[he]=1),xe>0&&xe+2<h&&Qe(he-1,he,he+1,he+2),Q>0&&Q+2<f&&Qe(he-h,he,he+h,he+2*h)}let rt=w0(D,h,f,u),Oe=e.hatch??r!=="shaded",P=Math.max(5,7*d),S=Math.max(.6,.45*d),Y=M0(e.inkColor||"#1a1a1a"),fe=r==="shaded"?.6:1;for(let Q=0;Q<ve;Q++){let xe=Q*4,he=rt[Q]/255*fe,Be=Ye[Q];if(Oe&&Be&8388608){let be=Be&65535,st=Q%h,O=Q/h|0,me=(be%2?st+O:st-O+1e6)+be*2.3*d,j=Math.abs((me%P+P)%P-P/2);he=Math.max(he,Math.min(1,Math.max(0,S-(P/2-j)+.5))*.55)}if(he>0)for(let be=0;be<3;be++)re[xe+be]=re[xe+be]*(1-he)+Y[be]*he;p&&(re[xe+3]=Be||rt[Q]?255:0)}Ce.putImageData(Ee,0,0),Me("ink");let K=E.isOrthographicCamera,le=K?f/(E.top-E.bottom):null;E.updateMatrixWorld();let Re=Q=>new t.Vector3().setFromMatrixColumn(E.matrixWorld,Q).normalize(),Te=Re(2).negate(),Ie=E.position.clone(),ut=e.ortho?new t.Vector3(...e.ortho.center):i.cam?.target||Ie;Ie.addScaledVector(Te,ut.clone().sub(Ie).dot(Te));let we={right:Re(0).toArray(),up:Re(1).toArray(),look:Te.toArray(),centre:Ie.toArray()};(e.scaleBar??!0)&&K&&S0(Ce,h,f,le,d,i.model?.units||"mm"),e.label&&(Ce.font=`${Math.round(12*d)}px system-ui, sans-serif`,Ce.fillStyle="#333",Ce.fillText(e.label,14*d,22*d));let We=await new Promise(Q=>ye.toBlob(Q,"image/png"));return Me("png"),{blob:We,width:h,height:f,pxPerUnit:le,frame:we,canvas:ye,ids:e.ids?Ye:void 0,timing:q}}function b0(i,e,t){for(let n=0;n<2;n++){let s=[];for(let r=1;r<t-1;r++)for(let o=1;o<e-1;o++){let a=r*e+o,l=i[a],c=i[a-1],d=i[a+1],h=i[a-e],f=i[a+e];if(!((c===l)+(d===l)+(h===l)+(f===l)>1)){for(let m of[c,d,h,f])if(m!==l&&(c===m)+(d===m)+(h===m)+(f===m)>=3){s.push(a,m);break}}}if(!s.length)break;for(let r=0;r<s.length;r+=2)i[s[r]]=s[r+1]}}function M0(i){let e=parseInt(i.replace("#",""),16);return[e>>16&255,e>>8&255,e&255]}function w0(i,e,t,n){let s=Math.max(0,Math.ceil(n/2)-1),r=new Uint8Array(e*t);if(s===0)for(let a=0;a<i.length;a++)r[a]=i[a]?255:0;else{let a=new Uint8Array(e*t);for(let l=0;l<t;l++){let c=-1e9,d=l*e;for(let h=0;h<e;h++)i[d+h]?c=h:h-c<=s&&(a[d+h]=1);c=1e9;for(let h=e-1;h>=0;h--)i[d+h]?(c=h,a[d+h]=1):c-h<=s&&(a[d+h]=1)}for(let l=0;l<e;l++){let c=-1e9;for(let d=0;d<t;d++){let h=d*e+l;a[h]&&(c=d),d-c<=s&&(r[h]=255)}c=1e9;for(let d=t-1;d>=0;d--){let h=d*e+l;a[h]&&(c=d),c-d<=s&&(r[h]=255)}}}let o=new Uint8Array(e*t);for(let a=1;a<t-1;a++)for(let l=1;l<e-1;l++){let c=a*e+l;if(r[c]){o[c]=255;continue}let d=r[c-1]+r[c+1]+r[c-e]+r[c+e]+(r[c-e-1]+r[c-e+1]+r[c+e-1]+r[c+e+1])/2;o[c]=Math.min(255,d/4)}return o}function S0(i,e,t,n,s,r){let o=e*.18/n,a=10**Math.floor(Math.log10(o)),l=[1,2,5,10].map(m=>m*a).filter(m=>m<=o).pop()||a,c=l*n,d=16*s,h=t-16*s,f=Math.max(1,1.5*s);i.fillStyle="#1a1a1a",i.fillRect(d,h-f,c,f);for(let m of[0,.5,1])i.fillRect(d+m*c-(m===1?f:0),h-(m===.5?4:7)*s,f,(m===.5?4:7)*s);i.font=`${Math.round(11*s)}px system-ui, sans-serif`,i.textBaseline="bottom",i.fillText(`${+l.toPrecision(3)} ${r}`,d,h-9*s)}var Mo=new TextDecoder;async function E0(i){let e=new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"));return new Response(e).arrayBuffer()}async function El(i,e){if(i instanceof ArrayBuffer)return i;if(ArrayBuffer.isView(i))return i.buffer.slice(i.byteOffset,i.byteOffset+i.byteLength);if(typeof Blob<"u"&&i instanceof Blob)return i.arrayBuffer();let t=await fetch(i,{cache:"no-cache"});if(!t.ok)throw new Error(`${i}: ${t.status} ${t.statusText}`);if(!e||!t.body)return t.arrayBuffer();let n=+t.headers.get("content-length")||0,s=[],r=t.body.getReader(),o=0;for(;;){let{done:c,value:d}=await r.read();if(c)break;s.push(d),o+=d.length,e(o,n)}let a=new Uint8Array(o),l=0;for(let c of s)a.set(c,l),l+=c.length;return a.buffer}async function Tl(i,e=""){let t=new Uint8Array(i);t[0]===31&&t[1]===139&&(i=await E0(i),t=new Uint8Array(i));let n=Mo.decode(t.subarray(0,5));if(n.startsWith("CVZ1"))return{kind:"model",model:T0(i)};if(Ed(i)||/^solid/i.test(n)&&/\.stl$/i.test(e))return{kind:"model",model:Sd(i,e)};let s=Mo.decode(t.subarray(0,64)).trimStart()[0];if(s==="{"||s==="["){let r=JSON.parse(Mo.decode(t));return Array.isArray(r)||r.models?{kind:"index",index:Array.isArray(r)?{models:r}:r}:{kind:"model",model:A0(r)}}if(/^solid/i.test(n))return{kind:"model",model:Sd(i,e)};throw new Error(`${e||"file"}: not a model the viewer reads (.cvz, .json, .stl)`)}function T0(i){let e=new DataView(i),t=e.getUint32(4,!0),n=JSON.parse(Mo.decode(new Uint8Array(i,8,t))),s=8+t+(4-t%4)%4,r=(l,c)=>l?new c(i,s+l[0],l[1]/c.BYTES_PER_ELEMENT):null,o=(l,c)=>{let d=new Float32Array(l.length),h=[0,1,2].map(f=>(c[f+3]-c[f])/65535);for(let f=0;f<l.length;f+=3)for(let m=0;m<3;m++)d[f+m]=c[m]+l[f+m]*h[m];return d},a=n.meshes.map(l=>{let c=r(l.i,l.w===2?Uint16Array:Uint32Array);return{pos:o(r(l.p,Uint16Array),l.bb),idx:c instanceof Uint32Array?c.slice():Uint32Array.from(c),edges:l.e?o(r(l.e,Uint16Array),l.bb):null,soft:l.s?o(r(l.s,Uint16Array),l.bb):null,faces:l.f?wd(l.f):null,edgeInfo:l.g?wd(l.g):null}});return lh(n,a)}function wd(i){let e=0;return i.map(([t,n,s,...r])=>{let o={t0:e,n:t,type:n,size:s,v:r};return e+=t,o})}function A0(i){let e=s=>{let r=atob(s),o=new Uint8Array(r.length);for(let a=0;a<r.length;a++)o[a]=r.charCodeAt(a);return o.buffer},t=i.meshes.map(s=>({pos:new Float32Array(e(s.p)),idx:s.w===2?Uint32Array.from(new Uint16Array(e(s.i))):new Uint32Array(e(s.i)),edges:null,soft:null})),n=i.parts.map(s=>({...s,e:typeof s.e=="number"&&s.e?[0,0,8*s.e]:s.e}));return lh({...i,parts:n},t)}function lh(i,e){return{title:i.title||"",units:i.units||"mm",note:i.note||"",time:i.time||"",v:i.v,views:i.views||[],meta:i.meta||{},out:i.out,bodies:i.bodies||[],meshes:e,parts:i.parts.map((t,n)=>({n:t.n||`part ${n+1}`,g:t.g||"",c:t.c||"#a8adb3",a:t.a??1,m:t.m??n,x:t.x||null,e:t.e||null,h:t.h||"",mat:t.mat||"",o:t.o,t:t.t,k:t.k||""}))}}function Ed(i){return i.byteLength<84?!1:84+new DataView(i).getUint32(80,!0)*50===i.byteLength}function Sd(i,e){let t;if(Ed(i)){let a=new DataView(i),l=a.getUint32(80,!0);t=new Float32Array(l*9);for(let c=0;c<l;c++)for(let d=0;d<9;d++)t[c*9+d]=a.getFloat32(84+c*50+12+d*4,!0)}else{let a=[...Mo.decode(i).matchAll(/vertex\s+(\S+)\s+(\S+)\s+(\S+)/g)].flatMap(l=>[+l[1],+l[2],+l[3]]);t=Float32Array.from(a)}let n=new Map,s=[],r=new Uint32Array(t.length/3);for(let a=0;a<t.length;a+=3){let l=t[a]+","+t[a+1]+","+t[a+2],c=n.get(l);c===void 0&&(c=s.length/3,n.set(l,c),s.push(t[a],t[a+1],t[a+2])),r[a/3]=c}let o=e.replace(/\.[^.]+$/,"").split("/").pop()||"mesh";return lh({title:o,parts:[{n:o,c:"#a8adb3"}]},[{pos:Float32Array.from(s),idx:r,edges:null,soft:null}])}var C0="rgba(255,255,255,0.82)";function ch(i){let e=1/0,t=1/0,n=-1/0,s=-1/0;for(let[r,o]of i)e=Math.min(e,r),t=Math.min(t,o),n=Math.max(n,r),s=Math.max(s,o);return[Math.floor(e),Math.floor(t),Math.ceil(n)-Math.floor(e)+1,Math.ceil(s)-Math.floor(t)+1]}function Td(i,e,t){let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++)i[s][1]>t!=i[r][1]>t&&e<(i[r][0]-i[s][0])*(t-i[s][1])/(i[r][1]-i[s][1])+i[s][0]&&(n=!n);return n}function Ad(i,e,t=0,n=0){i.beginPath(),e.forEach(([s,r],o)=>o?i.lineTo(s-t,r-n):i.moveTo(s-t,r-n)),i.closePath()}function hh(i,e,t){let[n,s,r,o]=ch(e),a=document.createElement("canvas");a.width=Math.max(1,r),a.height=Math.max(1,o);let l=a.getContext("2d");Ad(l,e,n,s),l.clip();for(let c of i)l.drawImage(c,-n,-s);if(t){let c=l.getImageData(0,0,a.width,a.height),d=c.data;for(let h=0;h<d.length;h+=4)d[h]>244&&d[h+1]>244&&d[h+2]>244&&(d[h+3]=0);l.putImageData(c,0,0)}return{c:a,bx:n,by:s}}function Al(i,e,t){let{c:n,bx:s,by:r}=hh([i.canvas],e.poly,t);i.save(),Ad(i,e.poly),t?(i.fillStyle=C0,i.fill()):(i.globalCompositeOperation="destination-out",i.fill()),i.restore(),i.drawImage(n,s+e.dx,r+e.dy)}async function Rd(i){if(i){let e=R0(i);if(await e.ping())return e}return uh()}function R0(i){i=i.replace(/\/$/,"");let e=async s=>{let r=await fetch(i+s,{cache:"no-store",targetAddressSpace:"loopback"});if(!r.ok)throw new Error((await r.json().catch(()=>({}))).error||`${r.status}`);return r},t=async(s,r,o)=>{let a=await fetch(i+s,{method:"POST",body:r,targetAddressSpace:"loopback",...o?{headers:{"Content-Type":"application/json"}}:{}}),l=await a.json().catch(()=>({}));if(!a.ok||l.ok===!1)throw new Error(l.error||`${a.status}`);return l},n=async s=>{let r=new Uint8Array(await s.arrayBuffer()),o="";for(let a=0;a<r.length;a+=32768)o+=String.fromCharCode.apply(null,r.subarray(a,a+32768));return btoa(o)};return{kind:"server",api:i,where:"the sketches folder on this computer",async ping(){try{return(await fetch(i+"/api/ping",{cache:"no-store",signal:AbortSignal.timeout(1500),targetAddressSpace:"loopback"})).ok}catch{return!1}},async importShot(s,r){let o=await t("/api/underlay",JSON.stringify({...s,image_png_b64:await n(r)}),!0);return{set:o.set||"shots",view:o.view}},async sheet(s,r){return{...await(await e(`/api/sheet?set=${encodeURIComponent(s)}&view=${encodeURIComponent(r)}`)).json(),store:"server"}},async underlay(s){return(await e(s.underlay)).blob()},async file(s,r,o){let a={png:".png",json:".pad.json",under:".underlay.png"}[o];try{return await(await e(`${s.stem}${r}${a}?t=${Date.now()}`)).blob()}catch{return null}},async save(s,r,o,a,l=""){await t(`/api/save/${s.set}/${s.view}/${r}.${o}${l}`,a)},async del(s,r){await t(`/api/delete/${s.set}/${s.view}/${r}`,null)},async gallery(){return(await(await e("/api/gallery")).json()).map(r=>({...r,img:async()=>(await e(r.img)).blob()}))},async agents(){return(await e("/api/agents")).json().catch(()=>[])},async send(s){return t("/api/send",JSON.stringify(s),!0)}}}var I0="cadview-sketches",Cd=null;function P0(){return Cd||(Cd=new Promise((i,e)=>{let t=indexedDB.open(I0,1);t.onupgradeneeded=()=>{t.result.createObjectStore("pics",{keyPath:"id"}),t.result.createObjectStore("files")},t.onsuccess=()=>i(t.result),t.onerror=()=>e(t.error)})),Cd}async function Pi(i,e,t){let n=await P0();return new Promise((s,r)=>{let o=n.transaction(i,e),a;Promise.resolve(t(...[].concat(i).map(l=>o.objectStore(l)))).then(l=>{a=l}),o.oncomplete=()=>s(a),o.onerror=()=>r(o.error),o.onabort=()=>r(o.error)})}var Pr=i=>new Promise((e,t)=>{i.onsuccess=()=>e(i.result),i.onerror=()=>t(i.error)});function uh(){let i=(t,n,s)=>`${t.view}/${n}.${s}`,e=async t=>{let n=await Pi("files","readonly",s=>Pr(s.getAllKeys(IDBKeyRange.bound(t+"/",t+"/\uFFFF"))));return[...new Set(n.map(s=>+(/\/(\d+)\.png$/.exec(s)||[])[1]).filter(Boolean))].sort((s,r)=>s-r)};return{kind:"browser",where:"this browser only, until the sketches server can be reached",async ping(){return!0},async importShot(t,n){let s="b"+Date.now().toString(36),{image_png_b64:r,...o}=t;return await Pi(["pics","files"],"readwrite",(a,l)=>{a.put({id:s,req:o,t:Date.now(),taken:new Date().toISOString().slice(0,19).replace("T"," ")}),l.put(n,s+"/picture")}),{set:"browser",view:s}},async sheet(t,n){let s=await Pi("pics","readonly",o=>Pr(o.get(n)));if(!s)throw new Error("no picture "+n+" in this browser");let r=s.req;return{set:"browser",view:n,store:"browser",width_px:r.width_px,height_px:r.height_px,px_per_mm:r.px_per_mm||null,to_scale:!!r.to_scale,model:r.version_name||r.model||"",version:r.version,label:r.view||"",sheets:await e(n),views:[]}},async underlay(t){return Pi("files","readonly",n=>Pr(n.get(t.view+"/picture")))},async file(t,n,s){let r=await Pi("files","readonly",o=>Pr(o.get(i(t,n,s))));return r?r instanceof Blob?r:new Blob([r]):null},async save(t,n,s,r,o=""){let a=r instanceof Blob?r:new Blob([r],{type:"application/json"});await Pi(["files","pics"],"readwrite",(l,c)=>{if(l.put(a,i(t,n,s)),s==="png"){let d=c.get(t.view);d.onsuccess=()=>{let h=d.result;h&&(h.ink||(h.ink={}),h.ink[n]=/ink=1/.test(o),h.edited||(h.edited={}),h.edited[n]=/edited=1/.test(o),h.t=Date.now(),c.put(h))}}})},async del(t,n){await Pi("files","readwrite",s=>{for(let r of["png","json","under"])s.delete(i(t,n,r))})},async gallery(){let t=await Pi("pics","readonly",s=>Pr(s.getAll())),n=[];for(let s of t)for(let r of await e(s.id)){if(!s.ink?.[r])continue;let o=s.req;n.push({set:"browser",view:s.id,n:r,t:s.t/1e3,local:!0,model:o.model||"",version:o.version,version_name:o.version_name||"",taken:s.taken,img:()=>L0(this,s.id,r)})}return n},async agents(){return[]},async send(){throw new Error("the sketches server is not running: the sketch is kept in this browser and goes to the server next time")},async syncTo(t){let n=await Pi("pics","readonly",r=>Pr(r.getAll())),s=0;for(let r of n){let o=(await e(r.id)).filter(l=>r.ink?.[l]),a={view:r.id};if(o.length){let l=await this.underlay(a),c=await t.importShot({...r.req,taken:r.taken},l),d=await t.sheet(c.set,c.view);for(let h of o){let f=await this.file(a,h,"under");f&&await t.save(d,h,"under",f),await t.save(d,h,"png",await this.file(a,h,"png"),`?ink=1&edited=${r.edited?.[h]?1:0}`);let m=await this.file(a,h,"json");m&&await t.save(d,h,"json",m)}s++}await Pi(["pics","files"],"readwrite",(l,c)=>{l.delete(r.id),c.delete(IDBKeyRange.bound(r.id+"/",r.id+"/\uFFFF"))})}return s}}}async function L0(i,e,t){let n={view:e},[s,r,o]=await Promise.all([i.underlay(n),i.file(n,t,"under"),i.file(n,t,"png")]),a=await createImageBitmap(r||s),l=new OffscreenCanvas(a.width,a.height),c=l.getContext("2d");return c.drawImage(a,0,0),o&&c.drawImage(await createImageBitmap(o),0,0),l.convertToBlob({type:"image/jpeg",quality:.8})}var Cl={red:"rgb(220,40,40)",blue:"rgb(40,80,220)",green:"rgb(40,160,60)",black:"rgb(20,20,20)"},Id=[.3,.6,1.2],Pd=5,Ld=.45,D0=1200,U0="http://www.w3.org/2000/svg",k0={draw:"Pen draws \xB7 right button + drag pans \xB7 middle button + drag zooms (up = in), middle click fits",lasso1:"Lasso, step 1 of 2: draw a loop round what you want to move",lasso2:"Lasso, step 2 of 2: put the pen down inside the loop and drag \xB7 tap outside to start over \xB7 a colour to draw again",lasso3:"Let go to drop it \xB7 it stays selected, so you can drag again \xB7 undo puts it back",looping:"Close the loop round it, then lift the pen"},Dd={erase:'<path d="M4 16l8-8 6 6-5 5H8z M9 19h11"/>',lasso:'<path d="M12 4c5 0 8 2.5 8 5.5S16.5 15 12 15c-1.5 0-3-.3-4-.8" stroke-dasharray="2.5 2.5"/><path d="M8 14.2C5.5 13.3 4 11.6 4 9.5 4 6.5 7.5 4 12 4"/><path d="M7 14.5c-1 1.5-1 3.5 1 4.5"/>',undo:'<path d="M9 7L4 12l5 5 M4 12h11a5 5 0 010 10h-3"/>',redo:'<path d="M15 7l5 5-5 5 M20 12H9a5 5 0 000 10h3"/>',zout:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20 20 M7.5 10.5h6"/>',zin:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20 20 M7.5 10.5h6 M10.5 7.5v6"/>',fit:'<path d="M4 9V4h5 M15 4h5v5 M20 15v5h-5 M9 20H4v-5"/>',fade:'<circle cx="12" cy="12" r="7"/><path d="M12 5v14"/>',bin:'<path d="M5 7h14 M10 7V5h4v2 M7 7l1 12h8l1-12 M10.5 10.5v5.5 M13.5 10.5v5.5"/>'},St=(i,e={},...t)=>{let n=document.createElement(i);for(let[s,r]of Object.entries(e))r!=null&&r!==!1&&(s==="text"?n.textContent=r:s==="html"?n.innerHTML=r:s.startsWith("on")?n[s]=r:n.setAttribute(s,r===!0?"":r));return n.append(...t.filter(Boolean)),n},Cn=(i,e,t={})=>St("button",{type:"button","data-tip":e,"aria-label":i?null:e.split(/[.:(]/)[0],text:i,...t}),vs=(i,e,t={})=>Cn("",e,{class:"cv-sk-ic",html:`<svg viewBox="0 0 24 24" aria-hidden="true">${Dd[i]}</svg>`,...t}),N0=i=>new Promise((e,t)=>{let n=new Image;n.onload=()=>e(n),n.onerror=()=>t(new Error("picture did not load")),n.src=i}),dh=(i,e)=>[(i[0]+e[0])/2,(i[1]+e[1])/2,(i[2]+e[2])/2],Rl=i=>new Promise(e=>i.toBlob(e,"image/png"));function Ud(i,e){let t=e.say||(()=>{}),n=null,s={ink:"red",size:1,erase:!1,select:!1},r=null,o=null,a={s:1,x:0,y:0},l=null,c=null,d=!1,h=!1,f=!1,m=[],u=v=>{let T=URL.createObjectURL(v);return m.push(T),T},b=async v=>v?N0(u(v)):null,g=Object.keys(Cl).map(v=>Cn("",{red:"Red: structure, load path (R)",blue:"Blue: cables, clearance (U)",green:"Green: alternatives, notes (G)",black:"Black: general (K)"}[v],{class:"cv-sk-ink","data-ink":v,onclick:()=>Hn(v)})),p=[0,1,2].map(v=>Cn("",["Fine (1)","Medium (2)","Bold (3)"][v],{class:"cv-sk-size",html:`<i style="--d:${[4,8,13][v]}px"></i>`,onclick:()=>{s.size=v,nn()}})),E={erase:vs("erase","Eraser (E). The pen's eraser end works too",{onclick:()=>{s.erase=!s.erase,kt(!1)}}),lasso:Cn("Lasso","Select: draw round an area, then drag from inside it to move picture and ink together (L)",{class:"cv-sk-lasso",html:`<svg viewBox="0 0 24 24" aria-hidden="true">${Dd.lasso}</svg><span>Lasso</span>`,onclick:()=>kt(!s.select)}),undo:vs("undo","Undo (Cmd+Z)",{onclick:()=>Y()}),redo:vs("redo","Redo (Shift+Cmd+Z)",{onclick:()=>fe()}),zout:vs("zout","Zoom out (\u2212)",{onclick:()=>Et(1/1.5)}),zpct:St("span",{class:"cv-sk-pct","data-tip":"100 % is one picture pixel per screen pixel"}),zin:vs("zin","Zoom in (+)",{onclick:()=>Et(1.5)}),fit:vs("fit","Fit (0, or a middle click)",{onclick:()=>{ve(),Ce=!1}}),fade:vs("fade","Fade the picture under the ink (F)",{onclick:()=>{M.classList.toggle("cv-sk-faded"),E.fade.setAttribute("aria-pressed",String(M.classList.contains("cv-sk-faded")))}}),prev:Cn("\u2039","The sheet before ([)",{class:"cv-sk-step",onclick:()=>Pe(-1)}),which:St("span",{class:"cv-sk-which"}),next:Cn("\u203A","The sheet after (])",{class:"cv-sk-step",onclick:()=>Pe(1)}),add:Cn("New sheet","A blank sheet on this picture; the one you are on is kept",{onclick:()=>Ue()}),del:vs("bin","Delete this sheet (asks first; it is filed away, never erased)",{onclick:()=>ft()}),list:Cn("Sketches","Every sketch you have kept, newest first: open one to look at it or draw more",{"aria-expanded":"false",onclick:()=>yt()}),copy:Cn("Copy","Copy this sheet, picture and ink together, to paste anywhere",{onclick:()=>Nn()}),down:Cn("Download","Save this sheet, picture and ink together, as a PNG",{onclick:()=>on()}),send:Cn("Send to agent","Send this sheet, and a note if you like, to an agent",{"aria-expanded":"false",onclick:()=>Vn(J,E.send)}),help:Cn("?","Every pen gesture and tool",{"aria-expanded":"false",onclick:()=>Vn(Me,E.help)}),done:Cn("Done","Save and go back to the 3-D view (Esc)",{class:"cv-primary",onclick:()=>Ui()})},R=St("span",{class:"cv-sk-status",role:"status"}),w=St("span",{class:"cv-sk-where"}),B=St("span",{class:"cv-sk-local",hidden:!0,text:"In this browser","data-tip":"The sketches server on this computer could not be reached (not running, or Chrome kept this page from it). Your sketch is kept in this browser and moves to the sketches folder the next time sketch mode reaches the server. Start it with: python -m cadview pad"}),L=St("select",{class:"cv-sk-views",hidden:!0,"data-tip":"The other pictures of this set","aria-label":"Picture",onchange:()=>Ot(r.set,L.value)}),I=(...v)=>St("div",{class:"cv-sk-grp"},...v),z=St("div",{class:"cv-sk-bar"},I(...g),I(E.erase,E.lasso),I(...p),I(E.undo,E.redo),I(E.zout,E.zpct,E.zin,E.fit,E.fade),I(L,E.prev,E.which,E.next,E.add,E.del),St("div",{class:"cv-sk-gap"}),w,B,E.list,E.copy,E.down,E.send,E.help,R,E.done),_=St("img",{alt:"",draggable:"false"}),M=St("div",{class:"cv-sk-stage"},_),F=St("div",{class:"cv-sk-cursor"}),W=St("div",{class:"cv-sk-board"},M,F),G=St("div",{class:"cv-sk-hint"}),Z=St("textarea",{rows:"3",placeholder:"A note, if you like (or just send: the sketch is the message)"}),oe=St("select",{"aria-label":"Who gets it"}),q=St("span",{class:"cv-sk-msg"}),de=Cn("Send","Save the sheet and send it",{class:"cv-primary",onclick:()=>Rn()}),J=St("div",{class:"cv-sk-panel",hidden:!0},St("b",{text:"Send to agent"}),St("label",{},St("span",{text:"To"}),oe),Z,St("div",{class:"cv-sk-row"},q,Cn("Cancel","Close this",{onclick:()=>Vn(J,E.send,!1)}),de)),Me=St("div",{class:"cv-sk-panel cv-sk-wide",hidden:!0,html:`<b>Sketch</b>
    <h4>Pen</h4><ul><li><b>Draw</b>: pen down. Pressure sets the width.</li><li><b>Pan</b>: hold the pen's lower button and drag.</li>
    <li><b>Zoom</b>: hold the upper button and drag up (in) or down (out). A click of it fits the picture.</li><li><b>Erase</b>: the eraser button, or the pen's eraser end.</li></ul>
    <h4>Move things: the lasso</h4><ol><li>Tap <b>Lasso</b>.</li><li>Draw a loop round what to move.</li><li>Put the pen down inside the loop and drag it.</li><li>It stays selected: drag again to adjust. Tap outside to let go; tap a colour to draw again.</li></ol>
    <p>Picture and ink move together; a faint ghost stays where it came from. Undo puts it back. The agent reads each move in mm.</p>
    <h4>Sheets</h4><p>Each picture keeps its own sheets: \u2039 \u203A steps through them, <b>New sheet</b> starts a blank one, the bin files one away (never erased). It saves by itself, and anything you draw on is kept for good. <b>Sketches</b> lists every one you have kept.</p>
    <h4>Keys (extras)</h4><p>R U G K inks \xB7 E eraser \xB7 L lasso \xB7 1 2 3 sizes \xB7 F fade \xB7 0 fit \xB7 + \u2212 zoom \xB7 [ ] sheets \xB7 Cmd+Z undo \xB7 Esc done</p>`}),_e=St("div",{class:"cv-sk-list",hidden:!0,role:"listbox","aria-label":"Sketches"}),Xe=[...i.classList].filter(v=>v==="cv-dark"||v==="cv-light").join(" "),$e=St("div",{class:`cv cv-sk ${Xe}`,role:"dialog","aria-modal":"true","aria-label":"Sketch"},z,W,G,J,Me,_e),gt=()=>{let v=document.fullscreenElement||document.body;$e.parentNode!==v&&v.append($e)};gt(),e.tips?.($e),document.addEventListener("fullscreenchange",gt);function ae(){let v=z.getBoundingClientRect(),T=v.width&&document.elementFromPoint(v.left+Math.min(40,v.width/2),v.top+v.height/2);return T&&!$e.contains(T)&&(console.error("cadview sketch: toolbar covered by",T),$e.parentNode.append($e),$e.style.zIndex="2147483647"),!T||$e.contains(T)}let ye=()=>W.getBoundingClientRect(),Ce=!1;function Ee(){M.style.transform=`translate(${a.x}px,${a.y}px) scale(${a.s})`,o&&(o.T={...a}),E.zpct.textContent=Math.round(a.s*100)+"%",Kt()}let re=()=>{let v=ye();return Math.min((v.width-24)/r.width_px,(v.height-40)/r.height_px)};function ve(){if(!r)return;let v=ye(),T=re();a={s:T,x:(v.width-r.width_px*T)/2,y:(v.height-28-r.height_px*T)/2},Ee()}function Ye(v,T,V){Ce=!0;let ie=Math.min(4,Math.max(re()*.5,a.s*V)),pe=ie/a.s;a={s:ie,x:v-(v-a.x)*pe,y:T-(T-a.y)*pe},Ee()}let Et=v=>{let T=ye();Ye(T.width/2,T.height/2,v)},lt=v=>{let T=ye();return[v.clientX-T.left,v.clientY-T.top]},ht=v=>{let[T,V]=lt(v);return[(T-a.x)/a.s,(V-a.y)/a.s]};function D(v,T){v.globalCompositeOperation=T.erase?"destination-out":"source-over",v.strokeStyle=v.fillStyle=Cl[T.ink]||Cl.black,v.lineCap=v.lineJoin="round"}function Ut(v,T,V){let ie=V===1?T[0]:dh(T[V-2],T[V-1]),pe=T[V-1],Ae=dh(T[V-1],T[V]);v.lineWidth=Math.max(.5,pe[2]),v.beginPath(),v.moveTo(ie[0],ie[1]),v.quadraticCurveTo(pe[0],pe[1],Ae[0],Ae[1]),v.stroke()}function it(v,T){let V=T.length;if(V===1){v.beginPath(),v.arc(T[0][0],T[0][1],Math.max(.5,T[0][2]/2),0,7),v.fill();return}let ie=dh(T[V-2],T[V-1]),pe=T[V-1];v.lineWidth=Math.max(.5,pe[2]),v.beginPath(),v.moveTo(ie[0],ie[1]),v.lineTo(pe[0],pe[1]),v.stroke()}let tt=(v,T,V)=>{v.save(),D(v,T),V(),v.restore()};function Qe(v,T){if(T.move)return Al(v,T,!1);tt(v,T,()=>{for(let V=1;V<T.pts.length;V++)Ut(v,T.pts,V);it(v,T.pts)})}function rt(v){let T=v.ctx;T.clearRect(0,0,v.canvas.width,v.canvas.height),v.base&&T.drawImage(v.base,0,0),v.strokes.forEach(V=>Qe(T,V)),(v.uc||v.uEdited||v.strokes.some(V=>V.move))&&we(v)}function Oe(v){let T=Id[s.size]*(r.px_per_mm||4)*(c&&c.erase?Pd:1);return v.pointerType!=="pen"?T*.7:T*(.2+.8*Math.pow(v.pressure||0,.8))}function P(v){let[T,V]=ht(v),ie=Oe(v),pe=c.pts,Ae=c.sm;c.raw=[T,V,Ae?Ae[2]:ie],Ae?(Ae[0]+=(T-Ae[0])*Ld,Ae[1]+=(V-Ae[1])*Ld,Ae[2]+=(ie-Ae[2])*.5):c.sm=[T,V,ie];let Ze=c.sm.map(He=>Math.round(He*10)/10),Fe=pe[pe.length-1];Fe&&Math.hypot(Ze[0]-Fe[0],Ze[1]-Fe[1])<.6||(pe.push(Ze),pe.length>1&&tt(o.ctx,c,()=>Ut(o.ctx,pe,pe.length-1)))}function S(){if(!c)return;let v={ink:c.ink,erase:c.erase,pts:c.pts},T=c.raw;if(c=null,!v.pts.length)return;let V=v.pts[v.pts.length-1];T&&Math.hypot(T[0]-V[0],T[1]-V[1])>=.6&&(v.pts.push(T.map(ie=>Math.round(ie*10)/10)),tt(o.ctx,v,()=>Ut(o.ctx,v.pts,v.pts.length-1))),tt(o.ctx,v,()=>it(o.ctx,v.pts)),o.strokes.push(v),o.redo=[],he()}function Y(){if(!o?.strokes.length)return;Ie();let v=o.strokes.pop();o.uDirty||(o.uDirty=!!v.move),o.redo.push(v),rt(o),he()}function fe(){if(!o?.redo.length)return;Ie();let v=o.redo.pop();o.uDirty||(o.uDirty=!!v.move),o.strokes.push(v),rt(o),he()}let K={poly:null,lasso:null,grab:null,float:null},le=document.createElementNS(U0,"svg");le.setAttribute("class","cv-sk-sel"),le.innerHTML='<polygon class="hole"/><polygon class="ants"/><polyline class="lasso"/>';let Re=v=>v?v.map(T=>T.join(",")).join(" "):"";function Te(){let[v,T,V]=le.children;T.setAttribute("points",Re(K.poly)),V.setAttribute("points",Re(K.lasso)),v.setAttribute("points",Re(K.grab?.poly)),Xn()}function Ie(){K.poly=K.lasso=K.grab=null,K.float?.remove(),K.float=null,Te()}async function ut(v){return v.uc||(v.uc=St("canvas",{class:"cv-sk-uc",width:r.width_px,height:r.height_px}),v.uBase||(v.uBase=_)),v.uc}async function we(v){let T=v.strokes.filter(pe=>pe.move);if(!T.length&&!v.uEdited){v.uc&&(v.uc.remove(),v.uc=null),v===o&&O();return}let V=await ut(v),ie=V.getContext("2d");ie.globalCompositeOperation="source-over",ie.clearRect(0,0,V.width,V.height),ie.drawImage(v.uBase,0,0),T.forEach(pe=>Al(ie,pe,!0)),v===o&&O()}function We(v){let[T,V]=ht(v);if(K.poly&&Td(K.poly,T,V)){let ie=hh([o.uc||_,o.canvas],K.poly,!0);K.float=ie.c,K.float.className="cv-sk-float",Object.assign(K.float.style,{left:ie.bx+"px",top:ie.by+"px"}),K.grab={x:T,y:V,poly:K.poly,bx:ie.bx,by:ie.by,dx:0,dy:0},O(),Te();return}K.poly=null,K.lasso=[[Math.round(T),Math.round(V)]],Te()}function Q(v){let[T,V]=ht(v);if(K.grab){let ie=K.grab;ie.dx=Math.round(T-ie.x),ie.dy=Math.round(V-ie.y),Object.assign(K.float.style,{left:ie.bx+ie.dx+"px",top:ie.by+ie.dy+"px"})}else if(K.lasso){let ie=K.lasso[K.lasso.length-1];Math.hypot(T-ie[0],V-ie[1])>2/a.s&&K.lasso.push([Math.round(T),Math.round(V)]),Te()}}async function xe(){if(K.grab){let v=K.grab;if(K.grab=null,K.float?.remove(),K.float=null,v.dx||v.dy){let T={move:!0,poly:v.poly,dx:v.dx,dy:v.dy};o.strokes.push(T),o.redo=[],o.uDirty=!0,Al(o.ctx,T,!1),await we(o),K.poly=v.poly.map(([V,ie])=>[V+v.dx,ie+v.dy]),he()}Te()}else if(K.lasso){let v=K.lasso;K.lasso=null;let[,,T,V]=ch(v);K.poly=v.length>3&&T*a.s>8&&V*a.s>8?v:null,Te()}}function he(){o&&(o.dirty=!0,be("unsaved"),clearTimeout(o.timer),o.timer=setTimeout(()=>Be(o),D0),nn())}async function Be(v){if(clearTimeout(v.timer),!(!v.dirty||v.deleted)){v.dirty=!1,be("saving");try{v.uDirty&&v.uc&&await n.save(r,v.n,"under",await Rl(v.uc)),v.uDirty=!1;let T=v.history.length+v.strokes.length>0||v.base?1:0;await n.save(r,v.n,"png",await Rl(v.canvas),`?ink=${T}&edited=${v.uc?1:0}`),await n.save(r,v.n,"json",new Blob([JSON.stringify({strokes:v.history.concat(v.strokes),resumed_from_png:!!v.base})],{type:"application/json"})),r.sheets.includes(v.n)||r.sheets.push(v.n),e.onSaved?.({set:r.set,view:r.view,n:v.n}),be(v.dirty?"unsaved":n.kind==="browser"?"saved in this browser":"saved"),ce()}catch(T){v.dirty=!0,be("not saved, retrying: "+T.message,!0),clearTimeout(v.timer),v.timer=setTimeout(()=>Be(v),4e3)}}}function be(v,T){R.textContent=v,R.classList.toggle("cv-sk-err",!!T)}async function st(v){let T=St("canvas",{class:"cv-sk-ink-c",width:r.width_px,height:r.height_px}),V={n:v,canvas:T,ctx:T.getContext("2d"),strokes:[],redo:[],history:[],base:null,dirty:!1,T:null};if(r.sheets.includes(v)){try{V.base=await b(await n.file(r,v,"png"))}catch{}try{V.history=JSON.parse(await(await n.file(r,v,"json"))?.text()||"{}").strokes||[]}catch{}if(V.history.some(ie=>ie.move)){V.uEdited=!0;try{V.uBase=await b(await n.file(r,v,"under"))||void 0}catch{}}}return rt(V),V}function O(){for(let v of[...M.children])v!==_&&v.remove();_.style.visibility=o.uc?"hidden":"visible",o.uc&&M.append(o.uc),le.setAttribute("width",r.width_px),le.setAttribute("height",r.height_px),le.setAttribute("viewBox",`0 0 ${r.width_px} ${r.height_px}`),M.append(o.canvas,le),K.float&&M.append(K.float)}function me(v){o=v,Ie(),O(),v.T?(a={...v.T},Ee()):ve(),ce(),nn()}let j=()=>[...new Set([...r.sheets,o.n])].sort((v,T)=>v-T);function ce(){if(!o)return;let v=j(),T=v.indexOf(o.n);E.which.textContent=`sheet ${T+1}/${v.length}`,E.prev.disabled=T<=0,E.next.disabled=T>=v.length-1}async function Pe(v){let T=j(),V=T[T.indexOf(o.n)+v];if(V===void 0)return;await Be(o);let ie=o.T,pe=await st(V);pe.T=ie,me(pe)}async function Ue(){o.dirty=!0,await Be(o);let v=await st(Math.max(0,...r.sheets,o.n)+1);v.T=o.T,me(v),v.dirty=!0,await Be(v)}async function ft(){let v=o;if(!confirm(`Delete sheet ${j().indexOf(v.n)+1}?

It leaves the list but is kept in the deleted folder, so it can be brought back.`))return;clearTimeout(v.timer),v.dirty=!1,v.deleted=!0,Ie();try{await n.del(r,v.n)}catch(ie){be("not deleted: "+ie.message,!0);return}r.sheets=r.sheets.filter(ie=>ie!==v.n);let T=r.sheets.filter(ie=>ie<v.n).pop()??r.sheets[0]??1,V=await st(T);V.T=v.T,me(V),be("deleted (kept in deleted/)")}async function Ot(v,T,V,ie){o?.dirty&&await Be(o),be("loading"),r=await n.sheet(v,T),_.src=u(V||await n.underlay(r)),await _.decode().catch(()=>{}),_.width=r.width_px,_.height=r.height_px,M.style.width=r.width_px+"px",M.style.height=r.height_px+"px",L.hidden=!(r.views?.length>1),L.textContent="";for(let pe of r.views||[])L.append(St("option",{value:pe,text:pe,selected:pe===r.view}));w.textContent=[r.model||(/^(shots|browser)$/.test(r.set)?"":r.set),r.to_scale?`${+r.px_per_mm.toFixed(2)} px/mm`:"not to scale"].filter(Boolean).join(" \xB7 "),w.dataset.tip=`${r.set} \xB7 ${r.view}`+(r.to_scale?" \xB7 to scale: the ink is read back in mm":" \xB7 orientation only: the ink is read back in pixels")+` \xB7 kept in ${n.where}`,B.hidden=n.kind!=="browser",o=null,Ce=!1,me(await st(ie??Math.max(1,...r.sheets))),be(n.kind==="browser"?"ready (this browser)":"ready"),requestAnimationFrame(ae)}let zt=!1;async function yt(v=_e.hidden){if(_e.hidden=!v,E.list.setAttribute("aria-expanded",String(v)),E.list.setAttribute("aria-pressed",String(v)),!!v){_e.textContent="Loading\u2026";try{let T=await n.gallery(),V=(e.model||"").toLowerCase(),ie=Fe=>!V||[Fe.model,Fe.version_name].some(He=>He&&He.toLowerCase()===V),pe=zt?T:T.filter(ie);_e.textContent="";let Ae=St("div",{class:"cv-seg"},...[["This model",!1],["All models",!0]].map(([Fe,He])=>Cn(Fe,He?"Every model's sketches":`Sketches of ${e.model||"this model"}`,{"aria-pressed":String(zt===He),onclick:()=>{zt=He,yt(!0)}})));_e.append(St("div",{class:"cv-sk-lhead"},St("b",{text:"Sketches"}),V?Ae:null,St("span",{class:"cv-sk-lnote",text:`${pe.length} kept${n.kind==="browser"?" in this browser":""}`}),Cn("\u2715","Close the list (Esc)",{class:"cv-x",onclick:()=>yt(!1)}))),pe.length||_e.append(St("p",{text:zt||!V?"Nothing kept yet: a sheet is kept once you draw on it.":`No sketches of ${e.model} yet. "All models" shows the rest.`}));let Ze=new Map;for(let Fe of pe){let He=(zt?(Fe.model||Fe.set)+" \xB7 ":"")+(Fe.version?"v"+Fe.version+(Fe.version_name?" \xB7 "+Fe.version_name:""):Fe.version_name||"no version");Ze.has(He)||Ze.set(He,[]),Ze.get(He).push(Fe)}for(let[Fe,He]of Ze){let _t=St("div",{class:"cv-sk-cards"});_e.append(St("h4",{text:Fe}),_t);for(let dt of He.slice(0,60)){let Xt=St("img",{alt:""}),Nt=new Date(dt.t*1e3);_t.append(St("button",{type:"button",class:"cv-sk-card","data-tip":`${dt.view}, sheet ${dt.n} \xB7 ${Nt.toLocaleString()}${dt.local?" \xB7 in this browser only":""}`,"aria-selected":String(!!r&&dt.set===r.set&&dt.view===r.view&&dt.n===o?.n),onclick:async()=>{yt(!1),await Ot(dt.set,dt.view,null,dt.n)}},Xt,St("span",{text:Nt.toLocaleDateString(void 0,{month:"short",day:"numeric"})+" "+Nt.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"})+(dt.n>1?` \xB7 sheet ${dt.n}`:"")}))),dt.img().then(bt=>{Xt.src=u(bt)}).catch(()=>{})}}}catch(T){_e.textContent="Could not list the sketches: "+T.message}}}function Jt(){let v=St("canvas",{width:r.width_px,height:r.height_px}),T=v.getContext("2d");return T.drawImage(o.uc||_,0,0),T.drawImage(o.canvas,0,0),v}async function Nn(){try{await navigator.clipboard.write([new ClipboardItem({"image/png":Rl(Jt())})]),be("copied: paste it anywhere")}catch(v){be("not copied ("+v.message+"): use Download",!0)}}async function on(){let v=St("a",{href:u(await Rl(Jt())),download:`${(r.model||r.set).replace(/[^\w.-]+/g,"_")}_${r.view}_${o.n}.png`});document.body.append(v),v.click(),v.remove()}async function gn(){let v=await n.agents().catch(()=>[]);oe.textContent="";for(let V of v)oe.append(St("option",{value:V.id,text:V.name}));let T=localStorage.getItem("cadview.agent");T&&v.some(V=>V.id===T)&&(oe.value=T),de.disabled=!v.length,v.length||(q.textContent=n.kind==="browser"?"Sending needs the sketches server on this computer (python -m cadview pad). The sketch is kept; it goes over next time.":"No agent takes sketches yet (agents.json).")}async function Rn(){let v=oe.value;localStorage.setItem("cadview.agent",v),de.disabled=!0,q.textContent="Saving the sheet\u2026";try{o.dirty=!0,await Be(o),await new Promise(V=>setTimeout(V,1800));let T=await n.send({agent:v,set:r.set,view:r.view,n:o.n,note:Z.value});Z.value="",q.textContent=`Sent to ${T.to}.`,be(`sent to ${T.to}`),setTimeout(()=>Vn(J,E.send,!1),1500)}catch(T){q.textContent="Not sent: "+T.message}de.disabled=!1}function Vn(v,T,V=v.hidden){for(let[ie,pe]of[[J,E.send],[Me,E.help]])ie.hidden=ie!==v||!V,pe.setAttribute("aria-expanded",String(!ie.hidden));V&&v===J&&(q.textContent="",gn(),Z.focus())}function Xn(){let v=s.select?K.grab?"lasso3":K.lasso?"looping":K.poly?"lasso2":"lasso1":"draw";G.textContent=k0[v],G.classList.toggle("cv-sk-hl",v!=="draw")}function nn(){g.forEach(v=>v.setAttribute("aria-pressed",String(!s.erase&&!s.select&&v.dataset.ink===s.ink))),p.forEach((v,T)=>v.setAttribute("aria-pressed",String(T===s.size))),E.erase.setAttribute("aria-pressed",String(s.erase&&!s.select)),E.lasso.setAttribute("aria-pressed",String(s.select)),W.classList.toggle("cv-sk-selecting",s.select),o&&(E.undo.disabled=!o.strokes.length,E.redo.disabled=!o.redo.length),Xn(),Kt()}function Kt(){if(!r)return;let v=Math.max(4,Id[s.size]*(r.px_per_mm||4)*(s.erase?Pd:1)*a.s);F.style.width=F.style.height=v+"px",F.style.borderColor=s.erase?"rgba(0,0,0,.6)":Cl[s.ink]}let Hn=v=>{s.ink=v,s.erase=s.select=!1,Ie(),nn()},kt=v=>{s.select=v,v||Ie(),nn()};W.addEventListener("pointerdown",v=>{if(!(!o||l||c)){v.preventDefault();try{W.setPointerCapture(v.pointerId)}catch{}if(h||v.button===1||v.button===2||v.pointerType==="touch"){let[T,V]=lt(v);l={x:T,y:V,tx:a.x,ty:a.y,s:a.s,zoom:v.button===1&&!h,moved:0},W.classList.add(l.zoom?"cv-sk-zooming":"cv-sk-panning")}else s.select&&v.button===0?(d=!0,We(v)):(v.button===0||v.button===5)&&(c={ink:s.ink,erase:s.erase||v.button===5||(v.buttons&32)!==0,pts:[],sm:null},P(v))}}),W.addEventListener("pointermove",v=>{let[T,V]=lt(v);if(F.style.display="block",F.style.left=T+"px",F.style.top=V+"px",l){l.moved=Math.max(l.moved,Math.hypot(T-l.x,V-l.y)),l.zoom?(a={s:l.s,x:l.tx,y:l.ty},Ye(l.x,l.y,Math.exp((l.y-V)/150))):(Ce=!0,a.x=l.tx+T-l.x,a.y=l.ty+V-l.y,Ee());return}if(d)return Q(v);if(!c)return;let ie=v.getCoalescedEvents?v.getCoalescedEvents():[];(ie.length?ie:[v]).forEach(P)});let In=()=>{l&&(l.zoom&&l.moved<4&&(ve(),Ce=!1),l=null,W.classList.remove("cv-sk-panning","cv-sk-zooming")),d&&(d=!1,xe()),S()};W.addEventListener("pointerup",In),W.addEventListener("pointercancel",In),W.addEventListener("pointerleave",()=>{c||(F.style.display="none")}),W.addEventListener("contextmenu",v=>v.preventDefault()),W.addEventListener("wheel",v=>{v.preventDefault();let[T,V]=lt(v);Ye(T,V,Math.exp(-v.deltaY*(v.ctrlKey?.01:.0015)))},{passive:!1});let sn=new ResizeObserver(()=>{$e.style.setProperty("--cv-sk-bar",z.offsetHeight+"px"),o&&!Ce&&ve()});sn.observe(W),sn.observe(z);let Ji=v=>v.target.closest?.("input, textarea, select, [contenteditable]");function un(v){if(Ji(v))return;v.stopPropagation();let T=v.metaKey||v.ctrlKey,V=v.key.toLowerCase();if(V===" "){h=!0,W.classList.add("cv-sk-pan"),v.preventDefault();return}if(T&&V==="z"){v.preventDefault(),v.shiftKey?fe():Y();return}if(T&&V==="y"){v.preventDefault(),fe();return}if(T&&V==="s"){v.preventDefault(),o&&(o.dirty=!0,Be(o));return}if(T)return;let ie={r:()=>Hn("red"),u:()=>Hn("blue"),g:()=>Hn("green"),k:()=>Hn("black"),e:()=>E.erase.click(),b:()=>{s.erase=!1,kt(!1)},l:()=>kt(!s.select),1:()=>{s.size=0,nn()},2:()=>{s.size=1,nn()},3:()=>{s.size=2,nn()},0:ve,"=":()=>Et(1.5),"+":()=>Et(1.5),"-":()=>Et(1/1.5),f:()=>E.fade.click(),"[":()=>Pe(-1),"]":()=>Pe(1),escape:()=>{_e.hidden?!J.hidden||!Me.hidden?Vn(J,E.send,!1):K.poly||K.lasso?Ie():Ui():yt(!1)}};ie[V]&&(v.preventDefault(),ie[V]())}let Di=v=>{!Ji(v)&&v.key===" "&&(h=!1,W.classList.remove("cv-sk-pan"))},Pn=v=>{o?.dirty&&v.preventDefault()};window.addEventListener("keydown",un,!0),window.addEventListener("keyup",Di,!0),window.addEventListener("beforeunload",Pn);async function Ui(){if(!f){if(o?.dirty&&(be("saving"),await Be(o),o.dirty)){be("not saved yet: the server did not answer. Done again closes anyway.",!0),o.dirty=!1;return}f=!0,sn.disconnect(),window.removeEventListener("keydown",un,!0),window.removeEventListener("keyup",Di,!0),window.removeEventListener("beforeunload",Pn),document.removeEventListener("fullscreenchange",gt),$e.remove(),setTimeout(()=>m.forEach(v=>URL.revokeObjectURL(v)),1e3),e.onClose?.(r&&o?{set:r.set,view:r.view,n:o.n}:null)}}nn(),be("loading");async function A(){n=await Rd(e.api||""),n.kind==="server"&&H(n);let v=e.set,T=e.view;e.shot&&({set:v,view:T}=await n.importShot(e.shot.req,e.shot.blob)),await Ot(v,T,e.shot?.blob)}async function H(v){try{let T=await uh().syncTo(v);T&&t(`${T} sketch${T>1?"es":""} kept in this browser went to the sketches folder`)}catch(T){console.warn("cadview sketch: browser sketches not moved yet",T)}}let ee=A().catch(v=>{be("could not open the picture: "+v.message,!0),t?.("Sketch: "+v.message),console.error(v)});return{close:Ui,ready:ee,checkOnTop:ae,get state(){return{meta:r,n:o?.n,T:{...a},dirty:!!o?.dirty,strokes:o?.strokes.length??0,store:n?.kind}},toImg:(v,T)=>{let V=ye();return[(v-V.left-a.x)/a.s,(T-V.top-a.y)/a.s]},save:()=>o&&(o.dirty=!0,Be(o))}}var F0=[["Front",[0,-1,0],[1,0,0],[0,0,1]],["Back",[0,1,0],[-1,0,0],[0,0,1]],["Right",[1,0,0],[0,1,0],[0,0,1]],["Left",[-1,0,0],[0,-1,0],[0,0,1]],["Top",[0,0,1],[1,0,0],[0,1,0]],["Bottom",[0,0,-1],[1,0,0],[0,-1,0]]],O0=64,B0=260;function kd(i,e,{onHome:t}={}){let n=i.THREE,s=(w,B,L)=>{let I=document.createElement(w);return B&&(I.className=B),L&&(I.textContent=L),I},r=s("div","cv-cube"),o=s("div","cv-cube-stage"),a=[];r.setAttribute("role","group"),r.setAttribute("aria-label","View cube");for(let[w,B,L,I]of F0){let z=s("div","cv-cube-face");z.append(s("span","cv-cube-label",w));for(let _=0;_<3;_++)for(let M=0;M<3;M++){let F=[0,1,2].map(G=>B[G]+(M-1)*L[G]+(1-_)*I[G]),W=s("i","cv-cube-cell"+(M===1&&_===1?" mid":M!==1&&_!==1?" corner":" edge"));W.dataset.dir=F.join(","),W.dataset.tip=M===1&&_===1?`${w} view`:M!==1&&_!==1?"Look from this corner":"Look from between these two faces",z.append(W)}o.append(z),a.push({f:z,n:new n.Vector3(...B),u:new n.Vector3(...L),w:new n.Vector3(...I)})}let l=(w,B,L)=>{let I=s("button","cv-cube-btn "+w);return I.type="button",I.dataset.tip=B,I.setAttribute("aria-label",B.split(":")[0]),I.innerHTML=`<svg viewBox="0 0 16 16" aria-hidden="true">${L}</svg>`,I},c=l("home","Home: isometric, everything in view (Shift+7, F)",'<path d="M2.5 8 8 3l5.5 5M4.5 6.5V13h7V6.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>'),d=l("rl","Roll the view 90\xB0 to the left",'<path d="M12 5.5A5 5 0 1 0 13 10" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M12.6 2.2 12 5.6 8.7 5" fill="none" stroke="currentColor" stroke-width="1.5"/>'),h=l("rr","Roll the view 90\xB0 to the right",'<path d="M4 5.5A5 5 0 1 1 3 10" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M3.4 2.2 4 5.6 7.3 5" fill="none" stroke="currentColor" stroke-width="1.5"/>');r.append(o,c,d,h),e.append(r);let f=new n.Quaternion,m=new n.Vector3,u=w=>(m.copy(w).applyQuaternion(f),[m.x,-m.y,m.z]);function b(){f.copy(i.cam.q).invert();let w=O0/2;for(let{f:B,n:L,u:I,w:z}of a){let _=u(I),M=u(z).map(W=>-W),F=u(L);B.style.transform=`matrix3d(${_[0]},${_[1]},${_[2]},0,${M[0]},${M[1]},${M[2]},0,${F[0]},${F[1]},${F[2]},0,${F[0]*w},${F[1]*w},${F[2]*w},1)`,B.classList.toggle("back",F[2]<.02)}}let g=0;function p(w,B){let L=i.cam.q.clone(),I=i.cam.target.clone(),z=i.cam.dist;i.view(w);let _=i.cam.q.clone(),M=i.cam.target.clone(),F=i.cam.dist,W=performance.now(),G=++g;i.cam.q.copy(L),i.cam.target.copy(I),i.cam.dist=z,i.place(),function Z(oe){if(G!==g)return;let q=Math.min(1,(oe-W)/B0),de=q<.5?2*q*q:1-(-2*q+2)**2/2;i.cam.q.slerpQuaternions(L,_,de),i.cam.target.lerpVectors(I,M,de),i.cam.dist=z+(F-z)*de,i.place(),q<1?requestAnimationFrame(Z):B?.()}(W)}let E=null;r.addEventListener("pointerdown",w=>{w.target.closest(".cv-cube-btn")||(w.preventDefault(),w.stopPropagation(),r.setPointerCapture(w.pointerId),E={x:w.clientX,y:w.clientY,moved:0,cell:w.target.closest(".cv-cube-cell")})}),r.addEventListener("pointermove",w=>{if(!E)return;let B=w.clientX-E.x,L=w.clientY-E.y;E.x=w.clientX,E.y=w.clientY,E.moved+=Math.abs(B)+Math.abs(L),E.moved>3&&(g++,i.turn(-B*.012,-L*.012))});let R=()=>{E&&E.moved<=3&&E.cell&&p(E.cell.dataset.dir.split(",").map(Number)),E=null};return r.addEventListener("pointerup",R),r.addEventListener("pointercancel",()=>{E=null}),r.addEventListener("pointerover",w=>{let B=w.target.closest(".cv-cube-cell");if(r.querySelectorAll(".hot").forEach(L=>L.classList.remove("hot")),B)for(let L of r.querySelectorAll(`[data-dir="${B.dataset.dir}"]`))L.classList.add("hot")}),r.addEventListener("pointerleave",()=>r.querySelectorAll(".hot").forEach(w=>w.classList.remove("hot"))),c.onclick=()=>t?t():p([1,-1,1]),d.onclick=()=>{g++,i.roll(Math.PI/2)},h.onclick=()=>{g++,i.roll(-Math.PI/2)},i.on("frame",b),b(),{el:r,go:p,draw:b}}var z0=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),ue=(i,e={},...t)=>{let n=document.createElement(i);for(let[s,r]of Object.entries(e))r!=null&&r!==!1&&(s==="text"?n.textContent=r:s.startsWith("on")?n[s]=r:n.setAttribute(s,r===!0?"":r));return n.append(...t.filter(s=>s!=null&&s!==!1)),n},Ft=(i,e,t={})=>ue("button",{type:"button","data-tip":e||null,"aria-label":t.label||(i&&i.trim()?null:e?e.split(":")[0]:null),text:i,...t}),hn=(i,e)=>i&&i.setAttribute("aria-pressed",e?"true":"false"),Zi={eye:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 8s2.6-4.5 7-4.5S15 8 15 8s-2.6 4.5-7 4.5S1 8 1 8z" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="8" cy="8" r="2" fill="currentColor"/></svg>',shut:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 8s2.6-4.5 7-4.5S15 8 15 8s-2.6 4.5-7 4.5S1 8 1 8z" fill="none" stroke="currentColor" stroke-width="1.4" opacity=".45"/><path d="M2.5 13.5l11-11" stroke="currentColor" stroke-width="1.4"/></svg>',full:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M9.5 2H14v4.5M14 2L9.5 6.5M6.5 14H2V9.5M2 14l4.5-4.5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',fit:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',cut:'<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2.5" y="2.5" width="11" height="11" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M2.5 13.5L13.5 2.5V13.5Z" fill="currentColor" opacity=".55"/></svg>',shot:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 5h3l1.2-2h3.6L11 5h3v8H2z" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="8" cy="9" r="2.3" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',help:'<svg viewBox="0 0 16 16" aria-hidden="true"><text x="8" y="12.2" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor" font-family="system-ui">?</text></svg>',tip:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 3h12v7H7l-3 3v-3H2z" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>'};Zi.sun='<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="3" fill="currentColor"/><path d="M8 1v2M8 13v2M1 8h2M13 8h2M3 3l1.4 1.4M11.6 11.6L13 13M3 13l1.4-1.4M11.6 4.4L13 3" stroke="currentColor" stroke-width="1.4"/></svg>';Zi.flip='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2.5v11M5 5.5 8 2.5l3 3M5 10.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';Zi.undo='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 4 2.5 7.5 6 11M2.5 7.5h7a4 4 0 0 1 0 8H8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';Zi.redo='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 4l3.5 3.5L10 11M13.5 7.5h-7a4 4 0 0 0 0 8H8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';Zi.moon='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13.5 10.2A6 6 0 0 1 5.8 2.5a6 6 0 1 0 7.7 7.7z" fill="currentColor"/></svg>';var Li=(i,e,t={})=>{let n=Ft("",e,{class:"cv-ib",...t});return n.innerHTML=Zi[i],n},V0=[["View",[["Shift+1 \u2026 6","front, back, left, right, top, bottom",1],["Shift+7","isometric",1],["F","zoom to fit",1],["N","normal to the selected face; again to look from the other side",1],["Shift+Z / Z","zoom in / out",1],["W","zoom to a box you drag",1],["\u2190 \u2192 \u2191 \u2193","turn 15\xB0",1],["Shift + arrows","turn 90\xB0",1],["Ctrl + arrows","turn 5\xB0",1],["Ctrl+Shift + arrows","pan",1],["Shift+V","views menu",1],["Shift+N","square up to the nearest straight-on view"],["O","parallel / perspective"],[", .","spin about the page axis"],["+ \u2212","zoom in / out"],["view cube","click a face, edge or corner to look from it; drag it to turn; the house goes home"],["double middle-click","zoom to fit"]]],["Select and measure",[["click","select a face, edge or corner; click again to take it out",1],["Space","deselect everything",1],["[","measure (point to point, snapped to corners and the section outline)",1],["S","the menu at the pointer (Onshape: shortcut toolbar)",1],["right-click","hide, isolate, section here, look at",1],["Esc","leave what you are doing",1]]],["Parts",[["Y","hide the selected parts; upside down, show them again",1],["\u21C5 (bottom right)","upside down: see the hidden parts instead"],["Alt + wheel up","ghost the part under the pointer, then the one behind it; wheel down brings them back; let go of Alt or point at empty space to end"],["Alt+G","one ghosting step"],["Shift+Y","show hidden parts",1],["Ctrl+Z / Ctrl+Y","undo / redo showing, hiding and see-through",1],["Shift+I","isolate: the rest goes see-through; again or Esc to leave",1],["Shift+T","see-through on / off for the selected parts",1]]],["Section",[["Shift+X","section menu",1],["Alt+X Y Z","section across X, Y or Z; again flips it"],["Alt+0","no section"],["1 \u2026 9","the file's section presets"]]],["Display",[["E","edges"],["G","photo rendering"],["C","colour what changed since the version before"],["PageUp / PageDown","older / newer version"]]],["Other",[["Shift+S","sketch over this view (the sketchpad, kept with the model)",1],["R","snapshot to download or copy"],["Enter","sketch on the snapshot (Onshape: commit)",1],["?","this list",1]]]],H0=[["right-drag","turn",1],["middle-drag","pan",1],["wheel","zoom",1],["Shift+1 \u2026 7","front \u2026 bottom, isometric",1],["F","zoom to fit (or double middle-click)",1],["Alt + wheel","ghost what is under the pointer"],["N","normal to the selected face",1],["click / Space","select / deselect",1],["[","measure",1],["Y / Shift+Y","hide / show hidden",1],["Ctrl+Z","bring back what you hid",1],["Shift+I","isolate",1],["Shift+X","section",1],["Shift+S","sketch over the view",1],["?","this list",1]],G0="As in Onshape: right-drag turns about the point under the pointer, middle-drag or Ctrl + right-drag pans, the wheel zooms toward the point under the pointer, and a double middle-click zooms to fit. Left-drag also turns (trackpads, touch) and Shift-drag pans. Drag in the band at the edge of the view, or Alt-drag, to spin about the page axis. Two fingers pinch, pan and twist. Drop a .cvz or .stl file on the view to open it.",W0=[["Isometric","iso","Shift+7"],["Front","front","Shift+1"],["Back","back","Shift+2"],["Left","left","Shift+3"],["Right","right","Shift+4"],["Top","top","Shift+5"],["Bottom","bottom","Shift+6"]],Nd={Digit1:"front",Digit2:"back",Digit3:"left",Digit4:"right",Digit5:"top",Digit6:"bottom",Digit7:"iso"},X0=15e5;function fh(i,e={}){let t=e.ui||"full",n=t!=="none";i.classList.add("cv","cv-"+t,"cv-"+(e.mode==="internal"?"internal":"public"));let s=ue("div",{class:"cv-view"}),r=ue("div",{class:"cv-msg hb-loading",role:"status"},ue("span",{class:"cv-spin","aria-hidden":"true"}),ue("span",{text:"Loading\u2026"})),o=ue("div",{class:"cv-rimband","aria-hidden":"true"}),a=x=>{let C=document.createElementNS("http://www.w3.org/2000/svg","svg");return C.setAttribute("class",x),C.setAttribute("aria-hidden","true"),C},l=a("cv-triad");l.setAttribute("viewBox","-42 -42 84 84");let c=a("cv-mline"),d=ue("div",{class:"cv-mlabel",hidden:!0}),h=ue("div",{class:"cv-measure",hidden:!0,"aria-live":"polite"}),f=ue("pre",{class:"cv-err",hidden:!0,"data-tip":"Click to close",onclick:()=>{f.hidden=!0}}),m=ue("div",{class:"cv-banner",hidden:!0,role:"status"});s.append(r,o,l,c,d,h,m,f);let u=ah(s,{wheel:e.wheel,edges:e.edges,tangent:e.tangent,rim:t==="full",hover:n&&e.hover!==!1}),b=null,g=null,p=null,E=null,R=!1,w=!1,B=0,L=e.title||"",I=[],z=new Map,_={},M,F,W,G,Z,oe,q,de,J,Me,_e,Xe=ue("div",{class:"cv-tools",role:"toolbar","aria-label":"View tools"}),$e=ue("div",{class:"cv-corner"});if(t==="full"){M=ue("h1",{text:L||" "}),F=ue("div",{class:"cv-tabs",role:"group","aria-label":"Model",hidden:!0}),G=Ft("v1 \u25BE","Versions: pick one to load it; the view, the section and the hidden parts stay",{class:"cv-verbtn","data-key":"PageUp / PageDown","aria-expanded":"false",onclick:()=>k()}),W=ue("div",{class:"cv-ver",role:"group","aria-label":"Versions",hidden:!0},G),q=Ft("Changes","Colour what changed since the version before: new or altered parts green, what they replaced red",{"data-key":"C","aria-pressed":"false",hidden:!0}),_.parts=Ft("\u2630","Parts list",{class:"cv-partsbtn",label:"Parts list","aria-pressed":"false"}),de=ue("div",{class:"cv-stamp"});let x=ue("div",{class:"cv-bar cv-head",role:"banner"},_.parts,M,F,W,q,de);Me=ue("div",{class:"cv-tree",role:"tree","aria-label":"Parts"}),_e=ue("input",{type:"search",placeholder:"Find a part","aria-label":"Find a part",class:"cv-find",hidden:!0}),_.showAll=Ft("Show all","Show every part",{"data-key":"Shift+Y"}),_.expand=Ft("Expand","Open every level of the tree (click again to close them)"),_.treeType=Ft("Type","Group the parts by type: actuators, tubes, structure, fasteners",{"aria-pressed":"true",onclick:()=>_t("type")}),_.treeKin=Ft("Kinematics","Group the parts by the rigid body they move with: base, upper shoulder, lower shoulder\u2026, one group each",{"aria-pressed":"false",onclick:()=>_t("kin")});let C=ue("div",{class:"cv-seg cv-treemode",role:"group","aria-label":"Group parts by",hidden:!0},_.treeType,_.treeKin);_.treeTitle=ue("b",{text:"Parts"}),_.undoVis=Li("undo","Undo the last show, hide or see-through",{"data-key":"Ctrl+Z",onclick:()=>qt(!1)}),_.redoVis=Li("redo","Redo it",{"data-key":"Ctrl+Y",onclick:()=>qt(!0)}),J=ue("aside",{class:"cv-side","aria-label":"Parts"},ue("div",{class:"cv-sidehead"},_.treeTitle,C,_.undoVis,_.redoVis,_.expand,_.showAll),_e,Me),_.modeBox=C,i.append(x,ue("main",{class:"cv-main"},J,s))}else i.append(s);if(n){s.append(Xe,$e);let x=()=>{s.classList.toggle("cv-tight",s.clientWidth<860),s.style.setProperty("--cv-corner",$e.offsetWidth+"px"),it()},C=new ResizeObserver(x);C.observe(s),C.observe($e)}let gt=null;t==="full"&&(gt=kd(u,s),_.flip=Li("flip","Upside down: see the hidden parts instead. Select one and press Y to show it again.",{class:"cv-ib cv-flip","aria-pressed":"false",onclick:()=>Fn()}),_.under=ue("div",{class:"cv-underbar",role:"status",hidden:!0}),s.append(_.flip,_.under));let ae=(()=>{try{return localStorage.getItem("cadview.tips")!=="0"}catch{return!0}})(),ye=0,Ce=null,Ee=null;function re(x,C,N,se,te=i){if(!x)return;Ee=te._tip,Ee.textContent="",Ee.append(ue("span",{text:x})),C&&Ee.append(ue("kbd",{text:C})),Ee.hidden=!1;let ne=te.getBoundingClientRect(),De=Ee.offsetWidth,Ve=Ee.offsetHeight;Ee.style.left=Math.max(4,Math.min(N-ne.left+12,ne.width-De-4))+"px",Ee.style.top=(se-ne.top+20+Ve>ne.height?se-ne.top-Ve-10:se-ne.top+20)+"px"}let ve=()=>{clearTimeout(ye),Ee&&(Ee.hidden=!0),Ce=null};function Ye(x){x._tip=ue("div",{class:"cv-tip",role:"tooltip",hidden:!0}),x.append(x._tip),x.addEventListener("pointerover",C=>{let N=C.target.closest?.("[data-tip]");!N||N===Ce||!x.contains(N)||(ve(),ae&&(Ce=N,ye=setTimeout(()=>{Ce===N&&re(N.dataset.tip,N.dataset.key,C.clientX,C.clientY,x)},450)))}),x.addEventListener("pointerout",C=>{Ce&&!Ce.contains(C.relatedTarget)&&ve()}),x.addEventListener("pointerdown",ve,!0)}Ye(i),Ee=i._tip;let Et=null;u.canvas.addEventListener("pointermove",x=>{x.buttons||!ae||!n||x.pointerType!=="mouse"||(Et=[x.clientX,x.clientY],clearTimeout(ye),Ce||(Ee.hidden=!0),ye=setTimeout(()=>{let C=u.pickAt(...Et);C&&!Ce&&re(lt(C),"",...Et)},650))}),u.canvas.addEventListener("pointerleave",()=>{Ce||ve()});function lt(x){let C=u.entity(x);if(!C)return"";let N=u.items[x.k],te=C.kind==="face"&&(C.type==="c"||C.type==="s")||C.kind==="edge"&&C.type==="c"?` \u2300${In(2*C.r)}`:C.kind==="edge"?` ${In(C.length)} ${sn()}`:"",ne=u.selection.some(De=>De.k===x.k&&De.kind===x.kind&&De.i===x.i);return`${N.label||N.p.n} \xB7 ${x.cut?"cut face":Ml(C)}${te} \xB7 ${ne?"click to deselect":"click to select"}`}let ht=null,D=null,Ut=()=>{ht&&(ht.pop.hidden=!0,hn(ht.b,!1),ht=null,Xe.classList.remove("cv-open"))};function it(){if(!ht)return;let{pop:x,b:C}=ht,N=x.style,se=8;Xe.classList.add("cv-open"),N.left=N.top=N.maxHeight="",N.maxWidth=s.clientWidth-2*se+"px";let te=s.getBoundingClientRect(),ne=x.parentNode.getBoundingClientRect(),De=x.offsetHeight,Ve=te.bottom-se-(C.getBoundingClientRect().bottom+5),Ke=Math.min(De,Math.max(Ve,Math.min(220,te.height-2*se)));N.maxHeight=Ke+"px",N.left=Math.max(te.left+se,Math.min(ne.left,te.right-se-x.offsetWidth))-ne.left+"px",N.top=Math.min(C.getBoundingClientRect().bottom+5,te.bottom-se-Ke)-ne.top+"px"}let tt=()=>{D?.remove(),D=null};function Qe(x,C,N,se){let te=Ft(x+" \u25BE",C,{"data-key":N||null,"aria-haspopup":"true","aria-pressed":"false",class:"cv-mb"}),ne=ue("div",{class:"cv-pop",hidden:!0,role:"menu"});se(ne);let De=ue("div",{class:"cv-menu"},te,ne);return te.onclick=()=>{let Ve=ht?.pop===ne;Ut(),Ve||(ne.hidden=!1,hn(te,!0),ht={pop:ne,b:te},jt(),it())},De}let rt=(x,C,N,se={})=>ue("button",{type:"button",role:"menuitem",class:"cv-mi",onclick:N,...se},ue("span",{text:x}),C?ue("kbd",{text:C}):null),Oe=(x,C,N)=>{let se=rt(x,C,N,{role:"menuitemcheckbox","aria-checked":"false"});return se.prepend(ue("i",{class:"ck","aria-hidden":"true"})),se},P=null,S="type",Y,fe,K,le,Re,Te,Ie,ut,we,We,Q,xe,he,Be,be;if(t==="full"){Xe.append(be=Qe("View","Standard views, fit, projection","Shift+V",C=>{for(let[N,se,te]of W0)C.append(rt(N,te,()=>{Ut(),u.section(null),u.view(se)}));C.append(ue("hr"),rt("Fit everything","F",()=>{Ut(),u.fit()}),rt("Look at the selected face","N",()=>{Ut(),v()}),rt("Zoom to a box","W",()=>{Ut(),u.zoomBox(!0)}),rt("Square up","Shift+N",()=>{Ut(),u.snap()}),ue("hr"),We=Oe("Parallel projection","O",()=>u.setOrtho(!u.state.ortho)))})),Xe.append(he=Qe("Section","Cut the model open along a plane","Shift+X",C=>{Y=ue("div",{class:"cv-seg",role:"group","aria-label":"Section plane"});for(let N of["off","x","y","z"])Y.append(Ft(N==="off"?"Off":N.toUpperCase(),N==="off"?"No section":`Section across ${N.toUpperCase()}; press again to flip which side stays`,{"data-key":N==="off"?"Alt+0":"Alt+"+N.toUpperCase(),"data-ax":N,"aria-pressed":"false",onclick:()=>Ge(N)}));fe=ue("input",{type:"range",min:0,max:1,step:.001,value:.5,"aria-label":"Section position","data-tip":"Move the plane. Double-click: back to 0",oninput:()=>{let[N,se]=u.cutRange;u.setCut(N+(se-N)*+fe.value)},ondblclick:()=>u.setCut(0)}),K=ue("input",{type:"number",step:"any",class:"cv-num","aria-label":"Section position","data-tip":"Where the plane is along its normal, in the model's units",onchange:()=>u.setCut(+K.value||0)}),xe=rt("Through the selected face","",()=>{Ut(),V()}),le=ue("div",{class:"cv-presets"}),C.append(Y,ue("label",{class:"cv-sl"},fe,K),ue("div",{class:"cv-row"},Ft("Flip","Keep the other side",{onclick:()=>{u.flipCut(),u.faceCut()}}),Ft("Look at the cut","Square on to the cut face, in parallel projection",{onclick:()=>u.faceCut()})),xe,le)})),Xe.append(Be=Qe("Display","Edges, photo rendering, explode","",C=>{Ie=Oe("Edges","E",()=>u.setEdges(!u.state.edges)),ut=Oe("Tangent edges","",()=>u.setTangent(!u.state.tangent)),ut.dataset.tip="Where faces meet smoothly, such as the ends of a fillet. Off by default, as in Onshape",we=Oe("Photo rendering","G",()=>u.setPhoto(!u.state.photo)),Re=ue("input",{type:"range",min:0,max:1,step:.01,value:0,"aria-label":"Explode",oninput:()=>u.setExplode(+Re.value)}),Te=ue("output",{text:"0%"}),Q=Oe("Show changes","C",()=>Se()),Q.hidden=!0,C.append(Ie,ut,we,Q,ue("label",{class:"cv-sl","data-tip":"Move the parts apart"},"Explode ",Re,Te))})),_.measure=Ft("Measure","Measure between two points, snapped to corners and to the section outline. Selecting faces and edges measures them too.",{"data-key":"[","aria-pressed":"false",onclick:()=>H()}),_.shot=Ft("Snapshot","A picture of this view to sketch on: light shading, inked outlines, to scale in parallel views",{"data-key":"R","aria-pressed":"false",onclick:()=>Kt()}),_.pose=ue("div",{class:"cv-menu",hidden:!0});let x=Ft("Pose \u25BE","Move the joints: a slider each, Home puts them back",{class:"cv-mb","aria-haspopup":"true","aria-pressed":"false"});P=ue("div",{class:"cv-pop cv-posepop",hidden:!0,role:"dialog","aria-label":"Pose"}),x.onclick=()=>{let C=ht?.pop===P;Ut(),C||(He(),P.hidden=!1,hn(x,!0),ht={pop:P,b:x},it())},_.pose.append(x,P),_.sketch=Ft("Sketch","Sketch over this view with a pen: lasso, sheets, kept for good with this model and version",{"data-key":"Shift+S",hidden:!e.sketchpad,onclick:()=>nn()}),Xe.append(_.measure,_.shot,_.sketch,_.pose)}else t==="min"&&(_.fit=Li("fit","Back to the starting view",{onclick:()=>{u.section(null),ki(e.view||"iso")}}),_.sec=Li("cut","Section on / off",{"aria-pressed":"false",onclick:()=>u.state.axis==="off"?u.model?.views?.length?u.preset(0):u.section({axis:"x"}):(u.section(null),ki(e.view||"iso"))}),_.shot=Li("shot","Snapshot to download",{"aria-pressed":"false",onclick:()=>Kt()}),Xe.append(_.fit,_.sec,_.shot));if(n){_.tips=Li("tip","Hover tips on / off",{"aria-pressed":String(ae),onclick:()=>{ae=!ae,hn(_.tips,ae);try{localStorage.setItem("cadview.tips",ae?"1":"0")}catch{}ve()}}),_.keys=Li("help","Mouse and keyboard shortcuts",{"data-key":"?","aria-pressed":"false",onclick:()=>me()});let x=()=>getComputedStyle(i).colorScheme==="dark",C=N=>{i.classList.toggle("cv-dark",N==="dark"),i.classList.toggle("cv-light",N==="light"),_.theme.innerHTML=Zi[x()?"sun":"moon"],u.theme()};if(_.theme=Li("moon","Light / dark",{onclick:()=>{let N=x()?"light":"dark";try{localStorage.setItem("cadview.theme",N)}catch{}C(N)}}),$e.append(_.theme,_.tips,_.keys),t==="full"&&document.fullscreenEnabled){let N=()=>!!document.fullscreenElement?.contains(i);_.full=Li("full","Full screen (Esc to leave)",{class:"cv-ib cv-fullbtn","aria-pressed":"false",onclick:()=>(N()?document.exitFullscreen():i.requestFullscreen()).catch(se=>pe("Full screen was refused: "+se.message))}),document.addEventListener("fullscreenchange",()=>hn(_.full,N())),_.full.append(ue("span",{text:"Full screen"})),$e.append(_.full)}try{let N=localStorage.getItem("cadview.theme");requestAnimationFrame(()=>C(N||""))}catch{requestAnimationFrame(()=>C(""))}}document.addEventListener("pointerdown",x=>{ht&&!ht.pop.parentNode.contains(x.target)&&Ut(),D&&!D.contains(x.target)&&tt()},!0);let st=ue("div",{class:"cv-keys",hidden:!0,role:"dialog","aria-label":"Shortcuts"},ue("div",{class:"cv-khead"},ue("b",{text:"Mouse and keys"}),Ft("\u2715","Close",{label:"Close",class:"cv-x",onclick:()=>me(!1)})),ue("div",{class:"cv-common"},O(H0)),ue("div",{class:"cv-allkeys"},ue("p",{text:G0}),...V0.map(([x,C])=>ue("section",{},ue("h3",{text:x}),O(C)))),ue("p",{class:"cv-kfoot"},"Same as Onshape, except ",ue("i",{class:"cv-own",text:"*"})," (this viewer only). ",ue("button",{type:"button",class:"cv-link",onclick:x=>{let C=st.classList.toggle("cv-all");x.target.textContent=C?"Fewer keys":"All keys"}},"All keys")));function O(x){return ue("div",{class:"cv-kgrid"},...x.filter(([C])=>e.sketchpad||!/^(Shift\+S|Enter)$/.test(C)).flatMap(([C,N,se])=>[ue("kbd",{text:C}),ue("span",{},N,se?null:ue("i",{class:"cv-own",text:"*","aria-label":"this viewer only"}))]))}s.append(st);function me(x=st.hidden){st.hidden=!x,hn(_.keys,x)}let j=ue("div",{class:"cv-shot",hidden:!0,role:"dialog","aria-label":"Snapshot"}),ce=(x,C,N)=>ue("div",{class:"cv-seg",role:"radiogroup","aria-label":x},...C.map(([se,te])=>Ft(te,`${x}: ${te}`,{"data-v":se,"aria-pressed":se===N?"true":"false",onclick:ne=>{for(let De of ne.target.parentNode.children)hn(De,De===ne.target)}}))),Pe=ce("Style",[["light","Light"],["lines","Lines"],["shaded","Shaded"]],"light"),Ue=ce("Size",[["1","1\xD7"],["2","2\xD7"],["3","3\xD7"],["4","4\xD7"]],"3"),ft=ce("Background",[["#ffffff","White"],["transparent","None"]],"#ffffff"),Ot=ue("input",{type:"checkbox",checked:!0}),zt=Ft("Download PNG","Save the picture"),yt=Ft("Copy","Copy the picture to the clipboard"),Jt=ue("div",{class:"cv-note"}),Nn=Ft("Sketch on it","Draw on this picture (sketch mode); it is kept with this model and version, and a parallel view keeps its scale so the ink reads back in mm",{"data-key":"Enter",class:"cv-primary",hidden:!e.sketchpad,onclick:()=>nn()});j.append(ue("div",{class:"cv-khead"},ue("b",{text:"Snapshot to sketch on"}),Ft("\u2715","Close",{label:"Close",class:"cv-x",onclick:()=>Kt(!1)})),ue("div",{class:"cv-row"},ue("span",{text:"Style"}),Pe),ue("div",{class:"cv-row"},ue("span",{text:"Size"}),Ue),ue("div",{class:"cv-row"},ue("span",{text:"Background"}),ft),ue("label",{class:"cv-row","data-tip":"To scale: the panel says how many pixels make a millimetre"},Ot,ue("span",{text:"Parallel projection, with a scale bar"})),ue("div",{class:"cv-row"},zt,yt,Nn),Jt),s.append(j);let on=x=>[...x.children].find(C=>C.getAttribute("aria-pressed")==="true")?.dataset.v;async function gn(){let x=u.state.ortho;Ot.checked&&!x&&u.setOrtho(!0),Jt.textContent="Rendering\u2026";try{let C=await bo(u,{style:on(Pe),scale:+on(Ue),background:on(ft)});return Jt.textContent=`${C.width} \xD7 ${C.height} px`+(C.pxPerUnit?` \xB7 ${C.pxPerUnit.toFixed(2)} px per ${sn()}`:""),C}finally{!x&&Ot.checked&&u.setOrtho(!1)}}let Rn=()=>`${(L||"model").replace(/[^\w.-]+/g,"_")}_${new Date().toISOString().slice(0,16).replace(/[-:T]/g,"")}.png`;zt.onclick=async()=>{let x=await gn(),C=ue("a",{href:URL.createObjectURL(x.blob),download:Rn()});document.body.append(C),C.click(),C.remove(),setTimeout(()=>URL.revokeObjectURL(C.href),5e3)},yt.onclick=async()=>{try{let x=await gn();await navigator.clipboard.write([new ClipboardItem({"image/png":x.blob})]),Jt.textContent+=" \xB7 copied"}catch(x){Jt.textContent="Copy is not allowed here: use Download. ("+x.message+")"}};async function Vn(){let x=await gn(),C=x.frame,N=(ne,De)=>ne[0]*De[0]+ne[1]*De[1]+ne[2]*De[2],se=(g?.versions||[]).find(ne=>ne.v===p?.v)?.name||"";return{req:{source:"cadview",name:[L||"model",p?.v?"v"+p.v:""].filter(Boolean).join(" "),view:"cadview",width_px:x.width,height_px:x.height,to_scale:!!x.pxPerUnit,px_per_mm:x.pxPerUnit||null,right:C.right,up:C.up,look:C.look,center_uv_mm:[N(C.centre,C.right),N(C.centre,C.up)],plane_point_mm:C.centre,units:sn(),model:L||"",version:p?.v??null,version_name:se,hidden:u.items.filter(ne=>!u.shown(ne)).map(ne=>ne.p.n),section:u.state.axis&&u.state.axis!=="off"?u.state.axis:null},blob:x.blob}}let Xn=null;async function nn(x,C){if(Xn||!e.sketchpad)return;let N=null;if(!x){if(!u.model)return;pe("Taking the picture for the sketch\u2026");try{N=await Vn()}catch(se){pe("Could not take the picture: "+se.message);return}Kt(!1)}i.classList.add("cv-sketching"),Ut?.(),ve(),Xn=Ud(i,{api:e.sketchpad===!0?"":e.sketchpad,shot:N,set:x,view:C,model:L,say:pe,tips:Ye,onClose:()=>{Xn=null,Rt.sketch=null,i.classList.remove("cv-sketching")}}),Rt.sketch=Xn}function Kt(x=j.hidden){j.hidden=!x,hn(_.shot,x),Jt.textContent=""}let Hn=[["X","#e5484d"],["Y","#30a46c"],["Z","#3e63dd"]];function kt(){let x=u.cam.q.clone().invert(),C=[[1,0,0],[0,1,0],[0,0,1]].map((N,se)=>({v:new u.THREE.Vector3(...N).applyQuaternion(x),k:se})).sort((N,se)=>N.v.z-se.v.z);l.innerHTML=C.map(({v:N,k:se})=>`<line x1="0" y1="0" x2="${(26*N.x).toFixed(1)}" y2="${(-26*N.y).toFixed(1)}" stroke="${Hn[se][1]}" stroke-width="2.4" stroke-linecap="round"/><text x="${(34*N.x).toFixed(1)}" y="${(-34*N.y+3.5).toFixed(1)}" fill="${Hn[se][1]}">${Hn[se][0]}</text>`).join("")}let In=x=>(Math.abs(x)<5e-7?0:x).toFixed(Math.abs(x)>=1e3?1:2),sn=()=>u.model?.units||"mm",Ji=(x,C)=>C==="\xB0"?"\xB0":C==="\xB2"?" "+sn()+"\xB2":C==="\xB3"?" "+sn()+"\xB3":C===""?/^(x|y|z|Δ)/.test(x)?" "+sn():"":" "+sn(),un=null,Di=([x,C,N])=>ue("div",{class:"cv-mr"+(/^(Distance|Minimum|Diameter|Area|Angle|Length|Volume|Total|Centre)/.test(x)?" key":"")},ue("span",{text:x}),ue("b",{text:typeof C=="number"?In(C)+Ji(x,N):C+(N===""?" "+sn():"")}));function Pn(){let x=[],C=u.selection;if(un=null,w){if(x.push(ue("div",{class:"cv-mh"},ue("b",{text:"Point to point"}),Ft("\u2715","Leave point-to-point measuring",{label:"Leave point-to-point measuring",class:"cv-x","data-key":"[",onclick:()=>H(!1)}))),I.length||x.push(ue("p",{class:"cv-hint",text:"Click a point: it snaps to the nearest corner or section-outline point within 10 px; Shift-click places it freely."})),I.forEach((N,se)=>x.push(ue("p",{class:"cv-ent"},ue("b",{text:`P${se+1} `}),`${In(N.p.x)}, ${In(N.p.y)}, ${In(N.p.z)}`,ue("span",{text:(N.onCut?" \xB7 on the cut":"")+(N.part?" \xB7 "+N.part:"")})))),I.length===2){let[N,se]=I.map(ne=>ne.p),te=se.clone().sub(N);un=[N,se];for(let ne of[["Distance",te.length()],["\u0394x",te.x,""],["\u0394y",te.y,""],["\u0394z",te.z,""]])x.push(Di(ne))}}else if(C.length){let N=C.map(te=>u.entity(te)),se=oh(N.filter(Boolean));if(un=se.line||null,x.push(ue("div",{class:"cv-mh"},ue("b",{text:C.length===1&&N[0]?Ml(N[0])+(C[0].kind==="part"?": "+(u.items[C[0].k].label||""):""):`${C.length} selected`}),Ft("Copy","Copy these values",{class:"cv-copy",onclick:Ui}),Ft("\u2715","Clear the selection",{label:"Clear the selection",class:"cv-x","data-key":"Space",onclick:()=>u.clearSelection()}))),!(C.length===1&&C[0].kind==="part")){let te=ue("ul",{class:"cv-sel"});C.forEach((ne,De)=>{let Ve=u.items[ne.k],Ke=N[De];!Ke||!Ve||te.append(ue("li",{onpointerenter:()=>u.hover(ne),onpointerleave:()=>u.hover(null)},ue("span",{text:Ml(Ke)}),ue("span",{class:"pn",text:Ve.label||Ve.p.n}),Ft("\xD7","Take it out of the selection",{label:"Take it out of the selection",class:"cv-x",onclick:()=>u.toggle(ne)})))}),x.push(te)}for(let te of se.rows)x.push(Di(te));se.rows.length||x.push(ue("p",{class:"cv-hint",text:"Nothing to measure between these."})),C.length===1&&C[0].kind!=="part"&&x.push(ue("p",{class:"cv-hint",text:"Click another face, edge or corner to measure between them."}))}h.textContent="",h.append(...x),h.hidden=!x.length||t==="none",A()}function Ui(){let x=[...h.querySelectorAll(".cv-mr")].map(C=>C.children[0].textContent+"	"+C.children[1].textContent).join(`
`);navigator.clipboard?.writeText(x).catch(()=>{})}function A(){let x=s.clientWidth,C=s.clientHeight,N="",se=w?I.map(te=>te.p):u.selection.filter(te=>te.kind==="point").map(te=>new u.THREE.Vector3(...te.p));if(un){let[te,ne]=un.map(De=>u.toScreen(De));N+=`<line x1="${te[0]}" y1="${te[1]}" x2="${ne[0]}" y2="${ne[1]}"/>`,d.textContent=In(un[0].distanceTo(un[1]))+" "+sn(),d.style.left=(te[0]+ne[0])/2+"px",d.style.top=(te[1]+ne[1])/2+"px"}d.hidden=!un;for(let te of se){let[ne,De]=u.toScreen(te);N+=`<circle cx="${ne}" cy="${De}" r="4.5"/>`}c.setAttribute("viewBox",`0 0 ${x||1} ${C||1}`),c.innerHTML=N}function H(x=!w){w=x,hn(_.measure,w),s.classList.toggle("cv-measuring",w),I.length=0,w&&u.clearSelection(),Pn()}u.on("frame",()=>{kt(),(un||I.length||u.selection.some(x=>x.kind==="point"))&&A()}),u.on("selection",()=>{Pn(),en(),jt(),Tt({event:"selection",selection:u.selection})}),u.on("tap",x=>{if(tt(),w){let N=u.pointAt(x.x,x.y,x.shift);if(!N)return;I.length>=2&&(I.length=0),I.push(N),Pn();return}if(t==="none")return;let C=u.pickAt(x.x,x.y);if(!C){u.clearSelection();return}u.toggle(C),Qn(u.items[C.k])}),u.on("select",x=>{x&&(e.onSelect?.(x),Tt({event:"select",part:x}))}),u.on("menu",x=>{if(tt(),t==="none")return;let C=u.pickAt(x.x,x.y),N=C&&u.items[C.k],se=C&&u.entity(C),te=s.getBoundingClientRect(),ne=u.selection,De=new Set(ne.map(Ke=>Ke.k));N&&De.add(N.k);let Ve=[];if(N){let Ke=De.size>1?`${De.size} parts`:N.label||N.p.n;Ve.push(rt(`${u.under?"Show":"Hide"} ${Ke}${u.under?" again":""}`,"Y",()=>{for(let Mt of De)u.items[Mt].on=u.under;xt(),tt()})),Ve.push(rt(`Isolate ${Ke}`,"Shift+I",()=>{tt(),u.setSeeThrough(u.items.filter(Mt=>u.shown(Mt)&&!De.has(Mt.k)).map(Mt=>Mt.k),!0)})),Ve.push(rt(`Make ${Ke} see-through`,"Shift+T",()=>{tt(),u.setSeeThrough([...De],!0)})),u.under||Ve.push(rt(`Show only ${Ke}`,"",()=>{for(let Mt of u.items)Mt.on=De.has(Mt.k);xt(),tt(),u.fit()})),Ve.push(rt("Select the whole part","",()=>{u.setSelection([{k:N.k,kind:"part"}]),tt()})),se&&se.kind==="face"&&se.type==="p"&&Ve.push(rt("Section through this face","",()=>{tt(),T(se)})),se&&(se.n||se.d)&&Ve.push(rt("Look at this face","N",()=>{tt(),ee(se)}))}u.items.some(Ke=>Ke.see)&&Ve.push(rt("Leave isolate / see-through","Esc",()=>{u.clearSeeThrough(),tt()})),Ve.push(rt("Show all parts","Shift+Y",()=>{xn(),tt()})),ne.length&&Ve.push(rt("Clear the selection","Space",()=>{u.clearSelection(),tt()})),u.state.axis!=="off"&&Ve.push(rt("No section","Alt+0",()=>{Ge("off"),tt()})),D=ue("div",{class:"cv-pop cv-ctx",role:"menu"},...Ve),D.style.maxHeight=te.height-10+"px",s.append(D),D.style.left=Math.max(4,Math.min(x.x-te.left,te.width-D.offsetWidth-6))+"px",D.style.top=Math.max(4,Math.min(x.y-te.top,te.height-D.offsetHeight-6))+"px"});function ee(x,C=!1){let N=x.n||x.d||x.a&&x.b&&x.b.clone().sub(x.a).normalize();if(!N)return!1;let se=C?-1:1;return u.view([se*N.x,se*N.y,se*N.z],!0),!0}function v(){let x=u.selection[u.selection.length-1]||u.hovered,C=x&&u.entity(x),N=x&&JSON.stringify(x),se=JSON.stringify(u.getState().q),te=!!ge&&ge.key===N&&ge.q===se&&!ge.flip;if(!C||!ee(C,te))return ge=null,pe("Select or point at a flat face, a cylinder or a straight edge, then press N");ge={key:N,q:JSON.stringify(u.getState().q),flip:te}}function T(x){u.section({normal:x.n.toArray(),at:x.n.dot(x.o),flip:!0})}function V(){let x=u.selection.map(C=>u.entity(C)).find(C=>C&&C.kind==="face"&&C.type==="p");x?T(x):pe("Select a flat face first")}let ie=0;function pe(x){m.textContent=x,m.hidden=!1,m.classList.add("brief"),clearTimeout(ie),ie=setTimeout(()=>{m.hidden=!0,m.classList.remove("brief")},2600)}let Ae=[],Ze=null;function Fe(x){return S!=="kin"||!u.bodies.length?(x.p.g||"").split("/").filter(Boolean):[(u.items[x.k].listedWith||u.bodies[0]).n]}function He(){if(!P)return;P.textContent="";let x=ue("div",{class:"cv-mh"},ue("b",{text:"Pose"}),Ft("Home","Every joint back to the pose in the file",{onclick:()=>{u.resetPose(),He()}}));P.append(x);for(let C of u.joints){let N=C.type==="slide"?sn():"\xB0",se=C.type==="slide"?.5:1,te=ue("input",{type:"number",step:se,value:+C.q.toFixed(1),"aria-label":C.n+" "+N,class:"cv-num"}),ne=ue("input",{type:"range",min:C.lo,max:C.hi,step:se,value:C.q,"aria-label":C.n});ne.oninput=()=>{u.setJoint(C.body,+ne.value),te.value=+(+ne.value).toFixed(1)},te.onchange=()=>{u.setJoint(C.body,+te.value),ne.value=te.value},P.append(ue("label",{class:"cv-sl cv-joint","data-tip":`${C.body}: ${C.lo} to ${C.hi}${N}`},ue("span",{text:C.n}),ne,te,ue("span",{class:"cv-u",text:N})))}}function _t(x){S=x,hn(_.treeType,x==="type"),hn(_.treeKin,x==="kin"),u.model&&dt(u.model)}function dt(x){if(_.modeBox){let ne=!!u.bodies.length;_.modeBox.hidden=!ne,_.treeTitle.hidden=ne,!ne&&S==="kin"&&(S="type",hn(_.treeType,!0),hn(_.treeKin,!1))}_.pose&&(_.pose.hidden=!u.joints.length);for(let ne of u.items)ne.row=null,ne.visBtn=null;let C={},N={};for(let ne of u.items)C[ne.p.g+"/"+ne.p.n]=(C[ne.p.g+"/"+ne.p.n]||0)+1;for(let ne of u.items){let De=ne.p.g+"/"+ne.p.n;N[De]=(N[De]||0)+1,ne.label=C[De]>1?`${ne.p.n} <${N[De]}>`:ne.p.n}if(!Me)return;if(Ze={name:x.title||"Model",kids:new Map,leaves:[],open:!0,depth:0},Ae=[Ze],S==="kin")for(let ne of u.bodies){if(!u.items.some(Ve=>(Ve.listedWith||u.bodies[0])===ne))continue;let De={name:ne.n,kids:new Map,leaves:[],open:!1,up:Ze,depth:1};Ze.kids.set(ne.n,De),Ae.push(De)}for(let ne of u.items){let De=Ze;for(let Ve of Fe(ne)){if(!De.kids.has(Ve)){let Ke={name:Ve,kids:new Map,leaves:[],open:!1,up:De,depth:De.depth+1};De.kids.set(Ve,Ke),Ae.push(Ke)}De=De.kids.get(Ve)}De.leaves.push(ne),ne.node=De}let se=ne=>ne.all=ne.leaves.concat(...[...ne.kids.values()].map(se));if(se(Ze),u.items.length<=60)for(let ne of Ae)ne.open=!0;Me.textContent="";let te=ue("ul",{role:"group"});Me.append(te),Xt(Ze,te),_e.hidden=u.items.length<15,_e.value="",_.expand.hidden=Ae.length<2,_.expand.textContent=Ae.slice(1).every(ne=>ne.open)?"Collapse":"Expand",en()}function Xt(x,C){let N=Ft(x.open?"\u25BE":"\u25B8","",{class:"tw",label:"Open or close "+x.name,"aria-expanded":String(x.open)}),se=Ft("","Show or hide "+x.name,{class:"vis"}),te=ue("span",{class:"nm grp",text:x.name,"data-tip":"Click: select all of it. Double-click: open or close"}),ne=Ft("only","Show only "+x.name,{class:"only"}),De=ue("div",{class:"row",role:"treeitem"},N,se,te,ue("span",{class:"ct",text:x.all.length}),ne),Ve=ue("ul",{role:"group",hidden:!x.open});C.append(ue("li",{},De,Ve)),Object.assign(x,{row:De,vis:se,tw:N,ul:Ve,drawn:!1}),x.fill=()=>{if(!x.drawn){x.drawn=!0;for(let Ke of x.kids.values())Xt(Ke,Ve);for(let Ke of x.leaves)Nt(Ke,Ve);Yt(),en()}},x.open&&x.fill(),N.onclick=()=>ot(x,!x.open),se.onclick=()=>{let Ke=!x.all.every(u.shown);for(let Mt of x.all)Mt.on=Ke!==u.under;xt()},te.onclick=()=>u.setSelection(x.all.filter(u.shown).map(Ke=>({k:Ke.k,kind:"part"}))),te.ondblclick=()=>ot(x,!x.open),ne.onclick=()=>{for(let Ke of u.items)Ke.on=!1;for(let Ke of x.all)Ke.on=!0;xt(),u.fit()}}function Nt(x,C){let N=Ft("","Show or hide this part",{class:"vis"}),se=ue("span",{class:"sw"});se.style.background=x.p.c;let te=ue("span",{class:"nm",text:x.label}),ne=Ft("only","Show only this part",{class:"only"}),De=ue("div",{class:"row",role:"treeitem"},ue("span",{class:"tw leaf","aria-hidden":"true"}),N,se,te,ne);C.append(ue("li",{},De)),x.row=De,x.visBtn=N,N.onclick=()=>{x.on=!x.on,xt()},te.onclick=Ve=>{let Ke={k:x.k,kind:"part"};Ve.shiftKey||Ve.metaKey||Ve.ctrlKey?u.toggle(Ke):u.setSelection([Ke])},ne.onclick=()=>{for(let Ve of u.items)Ve.on=!1;x.on=!0,xt(),u.fit()},De.onpointerenter=()=>{u.shown(x)&&u.hover({k:x.k,kind:"part"})},De.onpointerleave=()=>u.hover(null),bt(N,u.shown(x))}let bt=(x,C,N)=>{x&&(x.innerHTML=C||N?Zi.eye:Zi.shut,x.classList.toggle("off",!C),x.classList.toggle("some",!!N&&!C),x.setAttribute("aria-pressed",String(!!C)))};function ot(x,C){x.open=C,C&&x.fill(),x.ul.hidden=!C,x.tw.textContent=C?"\u25BE":"\u25B8",x.tw.setAttribute("aria-expanded",String(C))}function Yt(){for(let x of u.items)bt(x.visBtn,u.shown(x));for(let x of Ae)if(x.vis){let C=x.all.filter(u.shown).length;bt(x.vis,C===x.all.length,C>0)}}function xt(){u.refresh(),Yt()}function Fn(){u.setUnder(!u.under)||pe("Nothing is hidden, so there is nothing upside down")}function li(){if(!_.flip)return;let x=u.under?u.items.filter(C=>!C.on).length:0;hn(_.flip,u.under),i.classList.toggle("cv-isunder",u.under),_.under.hidden=!u.under,_.under.textContent=`Upside down: ${x} hidden ${x===1?"part":"parts"}. Y shows the selected one again.`}u.on("side",x=>{m.hidden=!0,li(),Yt(),x==="empty"&&pe("Nothing is hidden any more: back the right way up")});let Ct={undo:[],redo:[],last:"",busy:!1},ci=()=>{let x="";for(let C of u.items)x+=C.on?C.see?"S":"1":C.see?"s":"0";return x};function Vt(){if(Ct.busy||!u.items.length)return;let x=ci();x!==Ct.last&&(Ct.last.length===x.length&&(Ct.undo.push(Ct.last),Ct.undo.length>200&&Ct.undo.shift(),Ct.redo=[]),Ct.last=x,rn())}function vn(){Ct.undo=[],Ct.redo=[],Ct.last=ci(),rn()}function rn(){_.undoVis&&(_.undoVis.disabled=!Ct.undo.length,_.redoVis.disabled=!Ct.redo.length)}function qt(x){let C=x?Ct.redo:Ct.undo,N=x?Ct.undo:Ct.redo;if(!C.length)return pe(x?"Nothing to redo":"Nothing to undo: hiding, showing and see-through can be undone");N.push(Ct.last);let se=C.pop();Ct.busy=!0,u.items.forEach((te,ne)=>{te.on=se[ne]==="1"||se[ne]==="S",te.see=se[ne]==="S"||se[ne]==="s"}),u.refresh(),Yt(),Ct.busy=!1,Ct.last=se,rn()}function en(){let x=new Set(u.selection.map(C=>C.k));for(let C of u.items)C.row?.classList.toggle("sel",x.has(C.k))}function Qn(x){if(!x?.node||!Me)return;let C=[];for(let N=x.node;N;N=N.up)C.unshift(N);for(let N of C)N.open||ot(N,!0);x.row?.scrollIntoView({block:"nearest"})}let xn=()=>{u.showAll(),xt()};function Pl(x){x=x.trim().toLowerCase();for(let C of Ae)C.match=!1;for(let C of u.items)if(C.hit=!x||C.label.toLowerCase().includes(x)||(C.p.g||"").toLowerCase().includes(x),C.hit&&x)for(let N=C.node;N;N=N.up)N.match=!0,N.open||ot(N,!0);for(let C of u.items)C.row&&(C.row.parentNode.hidden=!C.hit);for(let C of Ae)C.row&&C!==Ze&&(C.row.parentNode.hidden=!!x&&!C.match)}function jt(){let x=u.state;hn(_.sec,x.axis!=="off");let C=(N,se)=>N&&N.setAttribute("aria-checked",String(!!se));if(C(We,x.ortho),C(Ie,x.edges),C(ut,x.tangent),ut&&(ut.disabled=!x.edges),C(we,x.photo),C(Q,R),Re&&(Re.value=x.explode,Te.textContent=Math.round(x.explode*100)+"%"),Y)for(let N of Y.children){let se=N.dataset.ax,te=se===x.axis||se==="off"&&x.axis==="off";hn(N,te),se!=="off"&&(N.textContent=(te&&x.flip?"\u2212":"")+se.toUpperCase())}if(le)for(let N of le.children)N.classList.toggle("on",+N.dataset.i===x.preset);if(fe){let N=x.axis!=="off",[se,te]=u.cutRange;fe.disabled=K.disabled=!N,N?(fe.value=(x.at-se)/(te-se),document.activeElement!==K&&(K.value=+x.at.toFixed(3))):K.value=""}xe&&(xe.disabled=!u.selection.some(N=>N.kind==="face"&&u.entity(N)?.type==="p")),he?.firstChild.classList.toggle("on",x.axis!=="off"),Be?.firstChild.classList.toggle("on",x.photo||x.explode>0||R||!x.edges)}u.on("change",()=>{jt(),Ks(),Vt(),li()});let Ln=0,xs=!1;function Ks(){!e.hash||xs||(clearTimeout(Ln),Ln=setTimeout(()=>{let x=u.getState(),C=new URLSearchParams(location.hash.slice(1));C.set("view",btoa(JSON.stringify(x)).replace(/=+$/,""));try{history.replaceState(history.state,"","#"+C.toString())}catch{}},400))}function js(){try{let x=new URLSearchParams(location.hash.slice(1)).get("view");return x?JSON.parse(atob(x)):null}catch{return null}}let ys=()=>new URLSearchParams(location.hash.slice(1)).get("m"),_s=x=>{r.classList.remove("hb-loading"),r.hidden=!1,r.lastChild.textContent=x,r.firstChild.hidden=!0},Lr=(x="Loading\u2026")=>{r.hidden=!1,r.firstChild.hidden=!1,r.classList.add("hb-loading"),r.lastChild.textContent=x},Dr=()=>{r.hidden=!0,r.classList.remove("hb-loading"),typeof yi<"u"&&(yi.hidden=!0)},Gn=(x,C)=>new URL(x,C||location.href).href,bs=x=>(x/1048576).toFixed(x<10485760?1:0)+" MB",yi=ue("div",{class:"cv-loadbar",hidden:!0,role:"progressbar","aria-label":"Loading the next model"},ue("i"));s.append(yi);function qn(x="Loading\u2026",C=null){if(!u.model)return Lr(x);yi.hidden=!1,yi.dataset.tip=x,yi.classList.toggle("cv-indet",C===null),yi.firstChild.style.width=C===null?"":Math.max(3,C*100).toFixed(1)+"%"}let _i=(x,C)=>{(x>2e6||u.model)&&qn(C?`Loading ${bs(x)} of ${bs(C)}\u2026`:`Loading ${bs(x)}\u2026`,C?x/C:null)},wo=8e6;async function Qs(x){let C=z.get(x);C||(C={p:El(x,_i).then(te=>Tl(te,x))},C.p.catch(()=>z.delete(x))),z.delete(x),z.set(x,C);let N=(await C.p).model;C.m=N,C.tris=N._tris||0;let se=0;for(let[te,ne]of[...z.entries()].reverse())se+=ne.tris||0,se>wo&&ne.m&&ne.m!==N&&ne.m!==p&&z.delete(te);return N}function Ki(x,C,N){p=x;let se=!u.model;if(u.load(x,{keepView:C}),L=e.title||(b&&g?g.title:"")||x.title||L,M&&(M.textContent=L),t!=="full"&&L&&s.setAttribute("aria-label",L+" (3-D view)"),dt(x),Ll(x),vn(),se){let ne=e.hash?js():null;ne?(xs=!0,u.setState(ne),xs=!1,xt()):e.view&&ki(e.view)}let te=x._tris||0;de&&(de.textContent=[x.v?"v"+x.v:"",x.time,x.note,x.parts.length+(x.parts.length===1?" body":" bodies"),te>=1e5?(te/1e6).toFixed(1)+" M triangles":""].filter(Boolean).join(" \xB7 "),de.dataset.tip=de.textContent),te>X0&&t==="full"?(m.textContent="",m.append(ue("b",{text:"Large model"}),`: ${(te/1e6).toFixed(1)} million triangles. It works, but turns slowly on small computers and is heavy for a web page. For the site, export it lighter (detail="coarse", fasteners hidden, or only the parts that matter).${te>1e7?" Highlighting under the pointer is off at this size.":""} `,Ft("OK","Close this note",{onclick:()=>{m.hidden=!0}})),m.hidden=!1,m.classList.remove("brief")):m.classList.contains("brief")||(m.hidden=!0),R&&Le(),jt(),Pn(),Dr(),Tt({event:"load",title:L,parts:x.parts.length,src:N})}function ki(x){/^section-?[xyz]$/.test(x)?u.section({axis:x.slice(-1)}):/^preset-?\d+$/.test(x)?u.preset(+x.replace(/\D/g,"")-1):u.view(x)}function Ll(x){le&&(le.textContent="",x.views?.length&&le.append(ue("i",{text:"From the file"})),(x.views||[]).forEach((C,N)=>le.append(rt(C.n||"Section "+(N+1),N<9?String(N+1):"",()=>{Ut(),u.preset(N)},{"data-i":N}))))}async function So(x){if(typeof x!="string"||!(e.maxMB>0))return;let C=0;try{C=+(await fetch(x,{method:"HEAD"})).headers.get("content-length")||0}catch{return}!C||C<=e.maxMB*1048576||(r.classList.remove("hb-loading"),r.hidden=!1,r.firstChild.hidden=!0,r.lastChild.textContent="",r.classList.add("cv-gate"),await new Promise(N=>r.lastChild.append(Ft(`Load the 3-D model (${bs(C)})`,"A large model: it may take a while on a slow connection",{class:"cv-load",onclick:N}))),r.classList.remove("cv-gate"))}async function er(x,C=!1){let N=++B;try{if(await So(x),N!==B)return;qn();let se=typeof x=="string"?x:x&&x.name||"",te=await Tl(await El(x,_i),se);if(N!==B)return;te.kind==="index"?(b={...te.index,base:typeof x=="string"?Gn(x):location.href},Dl(),await ji(ys()||e.model||b.models[0].id)):(b=null,g=null,F&&(F.hidden=!0),W&&(W.hidden=!0,q.hidden=!0),Ki(te.model,C,se))}catch(se){N===B&&bi("This model could not be loaded: "+se.message),console.error(se)}}function bi(x){u.model?(yi.hidden=!0,pe(x)):_s(x)}function Dl(){if(F){F.textContent="",F.hidden=b.models.length<2;for(let x of b.models)F.append(Ft(x.title||x.id,"Open "+(x.title||x.id),{"data-id":x.id,"aria-pressed":"false",onclick:()=>ji(x.id)}))}}async function ji(x,C){let N=b.models.find(Ve=>Ve.id===x)||b.models[0],se=!!g&&g.id===N.id,te=N.versions||[{v:1,file:N.file}],ne=te.find(Ve=>Ve.v===C)||te[te.length-1],De=++B;qn(`Loading v${ne.v}${ne.name?" \xB7 "+ne.name:""}\u2026`);try{let Ve=await Qs(Gn(ne.file,b.base));if(De!==B)return;let Ke=se?u.selection.map(Mt=>({...Mt,n:u.items[Mt.k]?.p.n})):[];if(g=N,Ve.v=Ve.v??ne.v,Ve.note=Ve.note||ne.note||"",Ve.time=Ve.time||ne.time||"",Ki(Ve,!!p||!!e.hash&&!!js()),Ke.length&&u.setSelection(Ke.filter(Mt=>u.items[Mt.k]?.p.n===Mt.n).map(({n:Mt,...Mi})=>Mi)),G&&Eo(te,ne.v),F)for(let Mt of F.children)hn(Mt,Mt.dataset.id===N.id);if(e.hash&&b.models.length>1&&ys()!==N.id){let Mt=new URLSearchParams(location.hash.slice(1));Mt.set("m",N.id),Mt.delete("view"),location.hash=Mt.toString()}}catch(Ve){De===B&&bi("This model could not be loaded: "+Ve.message)}}function Eo(x,C){let N=x.find(te=>te.v===C),se=x.length>1&&C===x[x.length-1].v;G.textContent=`v${C}${N?.name?" \xB7 "+N.name:""}${se?" (newest)":""} \u25BE`,G.dataset.tip=(N?.note?N.note+" \xB7 ":"")+(N?.time?N.time+" \xB7 ":"")+"all versions, as pictures; pick one to load it",W.hidden=x.length<2,q.hidden=x.length<2,Q&&(Q.hidden=x.length<2),y.hidden||U()}let y=ue("div",{class:"cv-verfly",hidden:!0,role:"listbox","aria-label":"Versions"});async function U(){if(g?.versions){if(g.id==="live"&&je)try{let x=await fetch(Gn("versions",Gn(je)),{cache:"no-store"});x.ok&&(g.versions=await x.json())}catch{}y.textContent="";for(let x of[...g.versions].reverse()){let C=ue("button",{type:"button",class:"cv-vcard",role:"option","aria-selected":String(x.v===p?.v),"data-tip":[x.note,x.time].filter(Boolean).join(" \xB7 "),onclick:()=>{k(!1),x.v!==p?.v&&ji(g.id,x.v)}},x.thumb?ue("img",{src:Gn(x.thumb,b.base),alt:"",loading:"lazy",decoding:"async"}):ue("i",{class:"cv-vnone",text:"v"+x.v}),ue("b",{text:`v${x.v}`}),ue("span",{text:x.name||""}));y.append(C)}}}function k(x=y.hidden){y.hidden=!x,G?.setAttribute("aria-expanded",String(x)),hn(G,x),x&&U().then(()=>y.querySelector('[aria-selected="true"]')?.scrollIntoView({inline:"center",block:"nearest"}))}let $=x=>{if(!g?.versions)return;let C=g.versions,N=C.findIndex(se=>se.v===p.v)+x;N>=0&&N<C.length&&ji(g.id,C[N].v)};async function Le(){if(!R){u.compare(null);return}let x=E;if(g?.versions){let N=g.versions,se=N.findIndex(te=>te.v===p.v);x=se>0?await Qs(Gn(N[se-1].file,b.base)):null}let C=u.compare(x);de&&C&&(de.innerHTML=z0(de.textContent.split(" \xB7 changes")[0])+` \xB7 changes: <span class="add">${C.added} new or changed (green)</span>, <span class="del">${C.removed} as they were (red)</span>`)}let Se=()=>{!q||q.hidden||(R=!R,hn(q,R),Le(),jt())},je=null;function ke(x){je=x;let C=new EventSource(x),N=0;return C.addEventListener("model",async se=>{let te=JSON.parse(se.data);N++;let ne=null;try{let Ke=await fetch(Gn("versions",Gn(x)),{cache:"no-store"});Ke.ok&&(ne=await Ke.json())}catch{}if(Array.isArray(ne)&&ne.length&&t==="full")return z.delete(Gn(te.file,Gn(x))),b={models:[{id:"live",title:e.title||"",versions:ne}],base:Gn(x)},f.hidden=!0,ji("live",te.v);let De=await Qs(Gn(te.file));E=p,De.v=te.v,De.time=te.time,De.note=te.note||De.note;let Ve=u.selection.map(Ke=>({...Ke,n:u.items[Ke.k]?.p.n}));Ki(De,!!u.model),u.setSelection(Ve.filter(Ke=>u.items[Ke.k]?.p.n===Ke.n).map(({n:Ke,...Mt})=>Mt)),q&&N>1&&(q.hidden=!1,Q&&(Q.hidden=!1)),f.hidden=!0}),C.addEventListener("log",se=>{let te=JSON.parse(se.data);te.level==="error"&&(f.textContent=te.text,f.hidden=!1,Dr())}),C.onerror=()=>{de&&!de.textContent.includes("(server stopped?)")&&(de.textContent+=" (server stopped?)")},C}if(t==="full"){q.onclick=Se,s.append(y),y.addEventListener("wheel",N=>{Math.abs(N.deltaY)>Math.abs(N.deltaX)&&y.scrollWidth>y.clientWidth&&(y.scrollLeft+=N.deltaY,N.preventDefault())},{passive:!1}),document.addEventListener("pointerdown",N=>{!y.hidden&&!y.contains(N.target)&&!G.contains(N.target)&&k(!1)},!0),_.showAll.onclick=xn,_.expand.onclick=()=>{let N=!Ae.slice(1).every(se=>se.open);for(let se of Ae)se!==Ze&&ot(se,N);_.expand.textContent=N?"Collapse":"Expand"},_e.oninput=()=>Pl(_e.value);let x=matchMedia("(min-width: 761px)"),C=N=>{J.classList.toggle("closed",!N),hn(_.parts,N)};_.parts.onclick=()=>C(J.classList.contains("closed")),C(x.matches),x.addEventListener("change",()=>C(x.matches))}function Ge(x){if(x==="off")return u.section(null);x===u.state.axis?(u.flipCut(),u.faceCut()):u.section({axis:x})}let ge=null;function ze(x){if(t==="none"||Xn||/^(INPUT|TEXTAREA|SELECT)$/.test(x.target.tagName)||!i.contains(document.activeElement)&&document.activeElement!==document.body||x.key===" "&&x.target.tagName==="BUTTON")return;let C=x.key.length===1?x.key.toLowerCase():x.key,N=x.shiftKey,se=x.code,te=x.ctrlKey||x.metaKey,ne={ArrowLeft:[1,0],ArrowRight:[-1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[x.key],De;if(te){if(C==="z"||C==="y")return x.preventDefault(),qt(C==="y"||N);if(!ne)return;if(N){let Ve=s.clientHeight*.1;De=()=>u.pan(-ne[0]*Ve,-ne[1]*Ve)}else{let Ve=5*Math.PI/180;De=()=>u.turn(ne[0]*Ve,ne[1]*Ve)}}else if(x.altKey)De={KeyX:()=>Ge("x"),KeyY:()=>Ge("y"),KeyZ:()=>Ge("z"),KeyG:()=>u.ghostStep(),Digit0:()=>Ge("off")}[se];else if(N&&Nd[se])De=()=>{u.section(null),u.view(Nd[se])};else if(ne){let Ve=(N?90:15)*Math.PI/180;De=()=>u.turn(ne[0]*Ve,ne[1]*Ve)}else N?De={z:()=>u.zoom(.8),n:()=>u.snap(),y:xn,t:et,i:nt,s:()=>nn(),x:()=>Je(he),v:()=>Je(be),"?":()=>me(),"{":()=>$(-1),"}":()=>$(1)}[C]:/^[1-9]$/.test(C)&&u.model?.views?.[+C-1]?De=()=>u.preset(+C-1):De={f:()=>u.fit(),n:v,z:()=>u.zoom(1.25),w:()=>{u.zoomBox(!0),pe("Drag a box to zoom to (Esc to cancel)")},y:vt,s:()=>pt(),"[":()=>t==="full"&&H()," ":()=>{u.clearSelection(),w&&(I.length=0,Pn())},o:()=>u.setOrtho(!u.state.ortho),e:()=>u.setEdges(!u.state.edges),g:()=>u.setPhoto(!u.state.photo),c:()=>Se(),r:()=>Kt(),Enter:()=>{j.hidden||nn()},PageUp:()=>$(-1),PageDown:()=>$(1),Escape:()=>{y.hidden?u.zoomBoxArmed?u.zoomBox(!1):D?tt():ht?Ut():st.hidden?j.hidden?w&&I.length?(I.length=0,Pn()):w?H(!1):u.items.some(Ve=>Ve.see)?u.clearSeeThrough():u.clearSelection():Kt(!1):me(!1):k(!1)},",":()=>u.roll(15*Math.PI/180),".":()=>u.roll(-15*Math.PI/180),"+":()=>u.zoom(.85),"=":()=>u.zoom(.85),"-":()=>u.zoom(1/.85),"?":()=>me()}[C];De&&(x.preventDefault(),De())}let qe=()=>new Set(u.selection.map(x=>x.k));function vt(){let x=qe();if(!x.size)return pe("Select a part, face or edge first, then press Y");for(let C of x)u.items[C].on=u.under;xt()}function et(){let x=qe();if(!x.size)return pe("Select a part, face or edge first, then press Shift+T");let C=![...x].every(N=>u.items[N].see);u.setSeeThrough([...x],C),u.clearSelection()}function nt(){if(u.items.some(C=>C.see))return u.clearSeeThrough();let x=qe();if(!x.size)return pe("Select a part, face or edge first, then press Shift+I");u.setSeeThrough(u.items.filter(C=>u.shown(C)&&!x.has(C.k)).map(C=>C.k),!0)}function Je(x){if(!x)return;let C=x.firstChild;C.getAttribute("aria-pressed")!=="true"&&C.click()}let ct=null;s.addEventListener("pointermove",x=>{ct={x:x.clientX,y:x.clientY}});function pt(){let x=s.getBoundingClientRect();u.emit("menu",ct||{x:x.left+x.width/2,y:x.top+x.height/2})}window.addEventListener("keydown",ze);let an=()=>u.theme();matchMedia("(prefers-color-scheme: dark)").addEventListener("change",an),new MutationObserver(an).observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme","class"]}),s.addEventListener("dragover",x=>{x.preventDefault(),s.classList.add("cv-drop")}),s.addEventListener("dragleave",()=>s.classList.remove("cv-drop")),s.addEventListener("drop",x=>{x.preventDefault(),s.classList.remove("cv-drop");let C=x.dataTransfer.files[0];C&&er(C)});function Tt(x){if(window.parent!==window)try{window.parent.postMessage({cadview:JSON.parse(JSON.stringify(x))},"*")}catch{}}let Bt=()=>oh(u.selection.map(x=>u.entity(x)).filter(Boolean));window.addEventListener("message",async x=>{if(x.source!==window.parent||!x.data||!x.data.cadview)return;let C=x.data.cadview,N=te=>x.source.postMessage({cadview:{id:C.id,result:te}},x.origin==="null"?"*":x.origin),se={view:te=>ki(te),section:te=>u.section(te),explode:te=>u.setExplode(te),edges:te=>u.setEdges(te),tangent:te=>u.setTangent(te),photo:te=>u.setPhoto(te),ortho:te=>u.setOrtho(te),only:te=>{u.only(te),xt()},showAll:xn,select:te=>u.select(te),getState:()=>u.getState(),setState:te=>u.setState(te),selection:()=>u.selection,measure:()=>Bt().rows,snapshot:async te=>{let ne=await bo(u,te||{});return{width:ne.width,height:ne.height,pxPerUnit:ne.pxPerUnit,png:await ne.blob.arrayBuffer(),ids:ne.ids&&ne.ids.buffer}}};if(se[C.do])try{N(await se[C.do](C.arg))}catch(te){N({error:te.message})}}),u.theme();let Rt={viewer:u,cube:gt,undoVis:qt,open:er,live:ke,snapshot:x=>bo(u,x),show:ji,toggleShot:Kt,applyView:ki,measure:Bt,sketchMode:nn,sketch:null};if(e.src?er(e.src).then(()=>{e.live&&ke(e.live)}):e.live?ke(e.live):e.sketch||_s(t==="full"?"Drop a .cvz, .json or .stl file here, or open the page with ?src=model.cvz":"No model given"),e.sketch&&e.sketchpad){let[x,C]=e.sketch.split("/");x&&C&&nn(x,C)}return Rt}function Od(){if(document.getElementById("cv-style"))return;let i=document.createElement("style");i.id="cv-style",i.textContent=ph,document.head.append(i)}var Bd="http://127.0.0.1:8779",Il=i=>i!=null&&i!=="0"&&i!=="false";function zd(i){return{src:i("src"),ui:i("ui")||void 0,view:i("view")||void 0,title:i("title")||void 0,model:i("model")||void 0,live:i("live")||void 0,edges:i("edges")===null?void 0:Il(i("edges")),tangent:Il(i("tangent")),wheel:i("wheel")||void 0,maxMB:i("max-mb")===null?void 0:+i("max-mb"),hover:i("hover")===null?void 0:Il(i("hover")),mode:i("mode")||void 0,sketchpad:/^(1|on|true)$/.test(i("sketchpad")||"")?Bd:i("sketchpad")||void 0,sketch:i("sketch")||void 0}}function Vd(i,e){let t=e&&/^(127\.0\.0\.1|localhost|\[::1\])$/.test(location.hostname),n=i.sketchpad&&i.sketchpad!=="0",s=i.mode==="public"||i.sketchpad==="0"?"public":i.mode==="internal"||n||t?"internal":"public",r=s!=="internal"?void 0:n?i.sketchpad:i.sketch&&t?location.origin:Bd;return{...i,mode:s,sketchpad:r}}typeof customElements<"u"&&!customElements.get("cad-view")&&customElements.define("cad-view",class extends HTMLElement{connectedCallback(){if(this.app)return;Od(),this.style.display||(this.style.display="flex"),!this.style.height&&!this.getAttribute("height")&&(this.style.height="420px");let i=zd(e=>this.getAttribute(e));i.src&&(i.src=new URL(i.src,document.baseURI).href),this.app=fh(this,{...Vd(i,!1),ui:i.ui||"min",wheel:i.wheel||"ctrl",maxMB:i.maxMB??15})}});var Fd=()=>{let i=document.getElementById("cadview");if(!i||i.app)return;Od();let e=new URLSearchParams(location.search),t=zd(s=>e.get(s));!t.src&&i.dataset.src&&(t.src=i.dataset.src);let n=!0;try{n=window.top!==window}catch{}i.app=fh(i,{...Vd(t,!0),hash:!n||Il(e.get("hash"))}),window.cadview=i.app};typeof document<"u"&&(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Fd):Fd());export{El as bytesOf,ah as createViewer,fh as mountApp,Tl as parse,bo as snapshot};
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

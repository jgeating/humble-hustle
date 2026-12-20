var Nu=Object.defineProperty;var Fu=(i,e)=>{for(var t in e)Nu(i,t,{get:e[t],enumerable:!0})};var ah=`/* The viewer's look. Colours are the site's (humblehustle.dev): light and dark follow <html data-theme> or the system,
   or the viewer's own switch (the sun/moon button), remembered per browser. */
.cv {
  --cv-bg: #f3f5f4; --cv-panel: #ffffff; --cv-soft: #eef1f0; --cv-ink: #121816; --cv-muted: #6b7672; --cv-line: #e2e7e5; --cv-accent: #0e7c74; --cv-accent-ink: #ffffff;
  --cv-view: #dde3e1; --cv-edge: #2b3033; --cv-soft-edge: #a3abaf; --cv-cut: #000000; --cv-sel: #fff1b8; --cv-add: #23955a; --cv-del: #d0453a; --cv-measure: #ff7a1a;
  --cv-f: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  position: relative; display: flex; flex-direction: column; min-height: 0; overflow: hidden;
  background: var(--cv-bg); color: var(--cv-ink); font: 13px/1.4 var(--cv-f); font-variant-numeric: tabular-nums;
}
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
.cv-sl input[type=range] { flex: 1; min-width: 110px; accent-color: var(--cv-accent); }
.cv-sl output { color: var(--cv-ink); min-width: 3.4em; text-align: right; }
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
.cv-tools { position: absolute; left: 10px; top: 10px; display: flex; gap: 6px; flex-wrap: wrap; max-width: calc(100% - 100px); align-items: flex-start; z-index: 3; }
.cv-tools > button, .cv-mb { background: var(--cv-panel); box-shadow: 0 1px 3px rgb(0 0 0 / .12); }
.cv-mb.on:not([aria-pressed="true"]) { border-color: var(--cv-accent); color: var(--cv-accent); }
.cv-corner { position: absolute; right: 10px; top: 10px; display: flex; gap: 5px; z-index: 3; }
.cv .cv-ib { width: 30px; height: 30px; padding: 6px; background: var(--cv-panel); box-shadow: 0 1px 3px rgb(0 0 0 / .12); border-radius: 8px; }
.cv .cv-ib svg { width: 100%; height: 100%; display: block; }
.cv-min .cv-tools { left: auto; right: 80px; }
.cv-menu { position: relative; }
.cv-pop { position: absolute; left: 0; top: calc(100% + 5px); z-index: 6; background: var(--cv-panel); border: 1px solid var(--cv-line); border-radius: 9px; padding: 5px;
  box-shadow: 0 8px 28px rgb(0 0 0 / .18); min-width: 220px; display: grid; gap: 1px; max-height: calc(100vh - 120px); overflow: auto; }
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
  .cv-tools { max-width: calc(100% - 90px); }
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
.cv-posepop { min-width: 300px; max-height: 70vh; overflow-y: auto; }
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
/* upside down, bottom right (3DEXPERIENCE); the measure panel sits above it */
.cv .cv-flip { position: absolute; right: 10px; bottom: 10px; z-index: 4; }
.cv-full .cv-measure { bottom: 52px; }
.cv .cv-sidehead .cv-ib { width: 26px; height: 26px; padding: 4px; flex: none; box-shadow: none; background: var(--cv-soft); }
.cv-sidehead { flex-wrap: wrap; row-gap: 6px; } .cv-sidehead .cv-seg { margin-right: auto; }

/* loading the next model in the background: a thin bar along the top of the view (the model on screen stays live) */
.cv-loadbar { position: absolute; left: 0; right: 0; top: 0; height: 3px; z-index: 6; background: color-mix(in srgb, var(--cv-accent) 18%, transparent); overflow: hidden; }
.cv-loadbar i { display: block; height: 100%; width: 0; background: var(--cv-accent); transition: width .15s linear; }
.cv-loadbar.cv-indet i { width: 30%; animation: cv-indet 1.1s ease-in-out infinite; }
@keyframes cv-indet { from { transform: translateX(-100%); } to { transform: translateX(340%); } }
`;var Jl={};Fu(Jl,{ACESFilmicToneMapping:()=>Mr,AlwaysStencilFunc:()=>Ls,BackSide:()=>hn,Box3:()=>pn,BufferAttribute:()=>tn,BufferGeometry:()=>mn,Color:()=>mt,ColorManagement:()=>Dt,DecrementWrapStencilOp:()=>fo,DirectionalLight:()=>fs,DoubleSide:()=>In,EdgesGeometry:()=>Ds,Float32BufferAttribute:()=>jt,FloatType:()=>ci,FrontSide:()=>Jn,Group:()=>Sn,HemisphereLight:()=>Fs,IncrementWrapStencilOp:()=>uo,LineBasicMaterial:()=>yr,LineMaterial:()=>xs,LineSegments:()=>Jr,LineSegments2:()=>ji,LineSegmentsGeometry:()=>Li,LinearSRGBColorSpace:()=>si,Matrix4:()=>Pt,Mesh:()=>$t,MeshBasicMaterial:()=>oi,MeshDepthMaterial:()=>_r,MeshNormalMaterial:()=>Qr,MeshPhysicalMaterial:()=>ks,MeshStandardMaterial:()=>hs,NoToneMapping:()=>Qn,NotEqualStencilFunc:()=>po,OrthographicCamera:()=>Zi,PCFSoftShadowMap:()=>br,PMREMGenerator:()=>vs,PerspectiveCamera:()=>wn,Plane:()=>Wn,PlaneGeometry:()=>Si,Quaternion:()=>zn,Raycaster:()=>Os,ReplaceStencilOp:()=>Hs,SRGBColorSpace:()=>Cn,Scene:()=>ls,SphereGeometry:()=>Us,Vector2:()=>Ct,Vector3:()=>X,WebGLRenderTarget:()=>ri,WebGLRenderer:()=>Cr});var Ma="171";var Nh=0,ol=1,Fh=2;var al=1,br=2,Ii=3,Jn=0,hn=1,In=2,Ji=0,Rs=1,cl=2,ll=3,hl=4,Oh=5,cs=100,Bh=101,zh=102,Vh=103,Hh=104,Gh=200,Wh=201,Xh=202,qh=203,Jo=204,Ko=205,Yh=206,$h=207,Zh=208,Jh=209,Kh=210,jh=211,Qh=212,ed=213,td=214,wa=0,Sa=1,Ea=2,Is=3,Ta=4,Aa=5,Ca=6,Ra=7,dl=0,nd=1,id=2,Qn=0,sd=1,rd=2,od=3,Mr=4,ad=5,cd=6,ld=7;var ul=300,Bs=301,zs=302,Ia=303,Pa=304,so=306,jo=1e3,as=1001,Qo=1002,ii=1003,hd=1004;var ro=1005;var _i=1006,La=1007;var ms=1008;var Pi=1009,fl=1010,pl=1011,wr=1012,Da=1013,gs=1014,ci=1015,Sr=1016,Ua=1017,ka=1018,Vs=1020,ml=35902,gl=1021,vl=1022,li=1023,xl=1024,yl=1025,Cs=1026,Ps=1027,_l=1028,Na=1029,bl=1030,Fa=1031;var Oa=1033,oo=33776,ao=33777,co=33778,lo=33779,Ba=35840,za=35841,Va=35842,Ha=35843,Ga=36196,Wa=37492,Xa=37496,qa=37808,Ya=37809,$a=37810,Za=37811,Ja=37812,Ka=37813,ja=37814,Qa=37815,ec=37816,tc=37817,nc=37818,ic=37819,sc=37820,rc=37821,ho=36492,oc=36494,ac=36495,Ml=36283,cc=36284,lc=36285,hc=36286;var zr=2300,ea=2301,Zo=2302,Qc=2400,el=2401,tl=2402;var dd=3200,ud=3201;var dc=0,fd=1,Ki="",Cn="srgb",si="srgb-linear",Vr="linear",Wt="srgb";var As=7680,Hs=7681;var uo=34055,fo=34056;var po=517;var Ls=519,pd=512,md=513,gd=514,wl=515,vd=516,xd=517,yd=518,_d=519,ta=35044;var Sl="300 es",Ci=2e3,Hr=2001,$i=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ch=1234567,ur=Math.PI/180,pr=180/Math.PI;function qi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nn[i&255]+Nn[i>>8&255]+Nn[i>>16&255]+Nn[i>>24&255]+"-"+Nn[e&255]+Nn[e>>8&255]+"-"+Nn[e>>16&15|64]+Nn[e>>24&255]+"-"+Nn[t&63|128]+Nn[t>>8&255]+"-"+Nn[t>>16&255]+Nn[t>>24&255]+Nn[n&255]+Nn[n>>8&255]+Nn[n>>16&255]+Nn[n>>24&255]).toLowerCase()}function It(i,e,t){return Math.max(e,Math.min(t,i))}function El(i,e){return(i%e+e)%e}function Bu(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function zu(i,e,t){return i!==e?(t-i)/(e-i):0}function Br(i,e,t){return(1-t)*i+t*e}function Vu(i,e,t,n){return Br(i,e,1-Math.exp(-t*n))}function Hu(i,e=1){return e-Math.abs(El(i,e*2)-e)}function Gu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Wu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Xu(i,e){return i+Math.floor(Math.random()*(e-i+1))}function qu(i,e){return i+Math.random()*(e-i)}function Yu(i){return i*(.5-Math.random())}function $u(i){i!==void 0&&(ch=i);let e=ch+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Zu(i){return i*ur}function Ju(i){return i*pr}function Ku(i){return(i&i-1)===0&&i!==0}function ju(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Qu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ef(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),d=o((e+n)/2),h=r((e-n)/2),p=o((e-n)/2),m=r((n-e)/2),u=o((n-e)/2);switch(s){case"XYX":i.set(a*d,c*h,c*p,a*l);break;case"YZY":i.set(c*p,a*d,c*h,a*l);break;case"ZXZ":i.set(c*h,c*p,a*d,a*l);break;case"XZX":i.set(a*d,c*u,c*m,a*l);break;case"YXY":i.set(c*m,a*d,c*u,a*l);break;case"ZYZ":i.set(c*u,c*m,a*d,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function yi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Gt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Tl={DEG2RAD:ur,RAD2DEG:pr,generateUUID:qi,clamp:It,euclideanModulo:El,mapLinear:Bu,inverseLerp:zu,lerp:Br,damp:Vu,pingpong:Hu,smoothstep:Gu,smootherstep:Wu,randInt:Xu,randFloat:qu,randFloatSpread:Yu,seededRandom:$u,degToRad:Zu,radToDeg:Ju,isPowerOfTwo:Ku,ceilPowerOfTwo:ju,floorPowerOfTwo:Qu,setQuaternionFromProperEuler:ef,normalize:Gt,denormalize:yi},Ct=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(It(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yt=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let d=this.elements;return d[0]=e,d[1]=s,d[2]=a,d[3]=t,d[4]=r,d[5]=c,d[6]=n,d[7]=o,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],d=n[4],h=n[7],p=n[2],m=n[5],u=n[8],_=s[0],g=s[3],f=s[6],S=s[1],A=s[4],M=s[7],k=s[2],L=s[5],D=s[8];return r[0]=o*_+a*S+c*k,r[3]=o*g+a*A+c*L,r[6]=o*f+a*M+c*D,r[1]=l*_+d*S+h*k,r[4]=l*g+d*A+h*L,r[7]=l*f+d*M+h*D,r[2]=p*_+m*S+u*k,r[5]=p*g+m*A+u*L,r[8]=p*f+m*M+u*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],d=e[8];return t*o*d-t*a*l-n*r*d+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],d=e[8],h=d*o-a*l,p=a*c-d*r,m=l*r-o*c,u=t*h+n*p+s*m;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/u;return e[0]=h*_,e[1]=(s*l-d*n)*_,e[2]=(a*n-s*o)*_,e[3]=p*_,e[4]=(d*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=m*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ic.makeScale(e,t)),this}rotate(e){return this.premultiply(Ic.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ic.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ic=new yt;function Al(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Gr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function bd(){let i=Gr("canvas");return i.style.display="block",i}var lh={};function Gs(i){i in lh||(lh[i]=!0,console.warn(i))}function Md(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function wd(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Sd(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var hh=new yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dh=new yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tf(){let i={enabled:!0,workingColorSpace:si,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Wt&&(s.r=Yi(s.r),s.g=Yi(s.g),s.b=Yi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Wt&&(s.r=fr(s.r),s.g=fr(s.g),s.b=fr(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ki?Vr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[si]:{primaries:e,whitePoint:n,transfer:Vr,toXYZ:hh,fromXYZ:dh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Cn},outputColorSpaceConfig:{drawingBufferColorSpace:Cn}},[Cn]:{primaries:e,whitePoint:n,transfer:Wt,toXYZ:hh,fromXYZ:dh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Cn}}}),i}var Dt=tf();function Yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var er,na=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{er===void 0&&(er=Gr("canvas")),er.width=e.width,er.height=e.height;let n=er.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=er}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Gr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Yi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Yi(t[n]/255)*255):t[n]=Yi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},nf=0,Wr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=qi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Pc(s[o].image)):r.push(Pc(s[o]))}else r=Pc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Pc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?na.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var sf=0,Kn=class i extends $i{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=as,s=as,r=_i,o=ms,a=li,c=Pi,l=i.DEFAULT_ANISOTROPY,d=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=qi(),this.name="",this.source=new Wr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ul)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case jo:e.x=e.x-Math.floor(e.x);break;case as:e.x=e.x<0?0:1;break;case Qo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case jo:e.y=e.y-Math.floor(e.y);break;case as:e.y=e.y<0?0:1;break;case Qo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kn.DEFAULT_IMAGE=null;Kn.DEFAULT_MAPPING=ul;Kn.DEFAULT_ANISOTROPY=1;var Xt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],d=c[4],h=c[8],p=c[1],m=c[5],u=c[9],_=c[2],g=c[6],f=c[10];if(Math.abs(d-p)<.01&&Math.abs(h-_)<.01&&Math.abs(u-g)<.01){if(Math.abs(d+p)<.1&&Math.abs(h+_)<.1&&Math.abs(u+g)<.1&&Math.abs(l+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(l+1)/2,M=(m+1)/2,k=(f+1)/2,L=(d+p)/4,D=(h+_)/4,V=(u+g)/4;return A>M&&A>k?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=L/n,r=D/n):M>k?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=L/s,r=V/s):k<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(k),n=D/r,s=V/r),this.set(n,s,r,t),this}let S=Math.sqrt((g-u)*(g-u)+(h-_)*(h-_)+(p-d)*(p-d));return Math.abs(S)<.001&&(S=1),this.x=(g-u)/S,this.y=(h-_)/S,this.z=(p-d)/S,this.w=Math.acos((l+m+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this.z=It(this.z,e.z,t.z),this.w=It(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this.z=It(this.z,e,t),this.w=It(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ia=class extends $i{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Xt(0,0,e,t),this.scissorTest=!1,this.viewport=new Xt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_i,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Kn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Wr(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ri=class extends ia{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Xr=class extends Kn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ii,this.minFilter=ii,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var sa=class extends Kn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ii,this.minFilter=ii,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],d=n[s+2],h=n[s+3],p=r[o+0],m=r[o+1],u=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=d,e[t+3]=h;return}if(a===1){e[t+0]=p,e[t+1]=m,e[t+2]=u,e[t+3]=_;return}if(h!==_||c!==p||l!==m||d!==u){let g=1-a,f=c*p+l*m+d*u+h*_,S=f>=0?1:-1,A=1-f*f;if(A>Number.EPSILON){let k=Math.sqrt(A),L=Math.atan2(k,f*S);g=Math.sin(g*L)/k,a=Math.sin(a*L)/k}let M=a*S;if(c=c*g+p*M,l=l*g+m*M,d=d*g+u*M,h=h*g+_*M,g===1-a){let k=1/Math.sqrt(c*c+l*l+d*d+h*h);c*=k,l*=k,d*=k,h*=k}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],d=n[s+3],h=r[o],p=r[o+1],m=r[o+2],u=r[o+3];return e[t]=a*u+d*h+c*m-l*p,e[t+1]=c*u+d*p+l*h-a*m,e[t+2]=l*u+d*m+a*p-c*h,e[t+3]=d*u-a*h-c*p-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),d=a(s/2),h=a(r/2),p=c(n/2),m=c(s/2),u=c(r/2);switch(o){case"XYZ":this._x=p*d*h+l*m*u,this._y=l*m*h-p*d*u,this._z=l*d*u+p*m*h,this._w=l*d*h-p*m*u;break;case"YXZ":this._x=p*d*h+l*m*u,this._y=l*m*h-p*d*u,this._z=l*d*u-p*m*h,this._w=l*d*h+p*m*u;break;case"ZXY":this._x=p*d*h-l*m*u,this._y=l*m*h+p*d*u,this._z=l*d*u+p*m*h,this._w=l*d*h-p*m*u;break;case"ZYX":this._x=p*d*h-l*m*u,this._y=l*m*h+p*d*u,this._z=l*d*u-p*m*h,this._w=l*d*h+p*m*u;break;case"YZX":this._x=p*d*h+l*m*u,this._y=l*m*h+p*d*u,this._z=l*d*u-p*m*h,this._w=l*d*h-p*m*u;break;case"XZY":this._x=p*d*h-l*m*u,this._y=l*m*h-p*d*u,this._z=l*d*u+p*m*h,this._w=l*d*h+p*m*u;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],d=t[6],h=t[10],p=n+a+h;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(d-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(n>a&&n>h){let m=2*Math.sqrt(1+n-a-h);this._w=(d-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>h){let m=2*Math.sqrt(1+a-n-h);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+d)/m}else{let m=2*Math.sqrt(1+h-n-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+d)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(It(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,d=t._w;return this._x=n*d+o*a+s*l-r*c,this._y=s*d+o*c+r*a-n*l,this._z=r*d+o*l+n*c-s*a,this._w=o*d-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),d=Math.atan2(l,a),h=Math.sin((1-t)*d)/l,p=Math.sin(t*d)/l;return this._w=o*h+this._w*p,this._x=n*h+this._x*p,this._y=s*h+this._y*p,this._z=r*h+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(uh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(uh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),d=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*d,this.y=n+c*d+a*l-r*h,this.z=s+c*h+r*d-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this.z=It(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this.z=It(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Lc.copy(this).projectOnVector(e),this.sub(Lc)}reflect(e){return this.sub(Lc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(It(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Lc=new X,uh=new zn,pn=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,gi):gi.fromBufferAttribute(r,o),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Eo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Eo.copy(n.boundingBox)),Eo.applyMatrix4(e.matrixWorld),this.union(Eo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ur),To.subVectors(this.max,Ur),tr.subVectors(e.a,Ur),nr.subVectors(e.b,Ur),ir.subVectors(e.c,Ur),ts.subVectors(nr,tr),ns.subVectors(ir,nr),ws.subVectors(tr,ir);let t=[0,-ts.z,ts.y,0,-ns.z,ns.y,0,-ws.z,ws.y,ts.z,0,-ts.x,ns.z,0,-ns.x,ws.z,0,-ws.x,-ts.y,ts.x,0,-ns.y,ns.x,0,-ws.y,ws.x,0];return!Dc(t,tr,nr,ir,To)||(t=[1,0,0,0,1,0,0,0,1],!Dc(t,tr,nr,ir,To))?!1:(Ao.crossVectors(ts,ns),t=[Ao.x,Ao.y,Ao.z],Dc(t,tr,nr,ir,To))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},zi=[new X,new X,new X,new X,new X,new X,new X,new X],gi=new X,Eo=new pn,tr=new X,nr=new X,ir=new X,ts=new X,ns=new X,ws=new X,Ur=new X,To=new X,Ao=new X,Ss=new X;function Dc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ss.fromArray(i,r);let a=s.x*Math.abs(Ss.x)+s.y*Math.abs(Ss.y)+s.z*Math.abs(Ss.z),c=e.dot(Ss),l=t.dot(Ss),d=n.dot(Ss);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>a)return!1}return!0}var rf=new pn,kr=new X,Uc=new X,bi=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):rf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;kr.subVectors(e,this.center);let t=kr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(kr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Uc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(kr.copy(e.center).add(Uc)),this.expandByPoint(kr.copy(e.center).sub(Uc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Vi=new X,kc=new X,Co=new X,is=new X,Nc=new X,Ro=new X,Fc=new X,mr=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vi.copy(this.origin).addScaledVector(this.direction,t),Vi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){kc.copy(e).add(t).multiplyScalar(.5),Co.copy(t).sub(e).normalize(),is.copy(this.origin).sub(kc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Co),a=is.dot(this.direction),c=-is.dot(Co),l=is.lengthSq(),d=Math.abs(1-o*o),h,p,m,u;if(d>0)if(h=o*c-a,p=o*a-c,u=r*d,h>=0)if(p>=-u)if(p<=u){let _=1/d;h*=_,p*=_,m=h*(h+o*p+2*a)+p*(o*h+p+2*c)+l}else p=r,h=Math.max(0,-(o*p+a)),m=-h*h+p*(p+2*c)+l;else p=-r,h=Math.max(0,-(o*p+a)),m=-h*h+p*(p+2*c)+l;else p<=-u?(h=Math.max(0,-(-o*r+a)),p=h>0?-r:Math.min(Math.max(-r,-c),r),m=-h*h+p*(p+2*c)+l):p<=u?(h=0,p=Math.min(Math.max(-r,-c),r),m=p*(p+2*c)+l):(h=Math.max(0,-(o*r+a)),p=h>0?r:Math.min(Math.max(-r,-c),r),m=-h*h+p*(p+2*c)+l);else p=o>0?-r:r,h=Math.max(0,-(o*p+a)),m=-h*h+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(kc).addScaledVector(Co,p),m}intersectSphere(e,t){Vi.subVectors(e.center,this.origin);let n=Vi.dot(this.direction),s=Vi.dot(Vi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,p=this.origin;return l>=0?(n=(e.min.x-p.x)*l,s=(e.max.x-p.x)*l):(n=(e.max.x-p.x)*l,s=(e.min.x-p.x)*l),d>=0?(r=(e.min.y-p.y)*d,o=(e.max.y-p.y)*d):(r=(e.max.y-p.y)*d,o=(e.min.y-p.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-p.z)*h,c=(e.max.z-p.z)*h):(a=(e.max.z-p.z)*h,c=(e.min.z-p.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Vi)!==null}intersectTriangle(e,t,n,s,r){Nc.subVectors(t,e),Ro.subVectors(n,e),Fc.crossVectors(Nc,Ro);let o=this.direction.dot(Fc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;is.subVectors(this.origin,e);let c=a*this.direction.dot(Ro.crossVectors(is,Ro));if(c<0)return null;let l=a*this.direction.dot(Nc.cross(is));if(l<0||c+l>o)return null;let d=-a*is.dot(Fc);return d<0?null:this.at(d/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pt=class i{constructor(e,t,n,s,r,o,a,c,l,d,h,p,m,u,_,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,d,h,p,m,u,_,g)}set(e,t,n,s,r,o,a,c,l,d,h,p,m,u,_,g){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=d,f[10]=h,f[14]=p,f[3]=m,f[7]=u,f[11]=_,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/sr.setFromMatrixColumn(e,0).length(),r=1/sr.setFromMatrixColumn(e,1).length(),o=1/sr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),d=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let p=o*d,m=o*h,u=a*d,_=a*h;t[0]=c*d,t[4]=-c*h,t[8]=l,t[1]=m+u*l,t[5]=p-_*l,t[9]=-a*c,t[2]=_-p*l,t[6]=u+m*l,t[10]=o*c}else if(e.order==="YXZ"){let p=c*d,m=c*h,u=l*d,_=l*h;t[0]=p+_*a,t[4]=u*a-m,t[8]=o*l,t[1]=o*h,t[5]=o*d,t[9]=-a,t[2]=m*a-u,t[6]=_+p*a,t[10]=o*c}else if(e.order==="ZXY"){let p=c*d,m=c*h,u=l*d,_=l*h;t[0]=p-_*a,t[4]=-o*h,t[8]=u+m*a,t[1]=m+u*a,t[5]=o*d,t[9]=_-p*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let p=o*d,m=o*h,u=a*d,_=a*h;t[0]=c*d,t[4]=u*l-m,t[8]=p*l+_,t[1]=c*h,t[5]=_*l+p,t[9]=m*l-u,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let p=o*c,m=o*l,u=a*c,_=a*l;t[0]=c*d,t[4]=_-p*h,t[8]=u*h+m,t[1]=h,t[5]=o*d,t[9]=-a*d,t[2]=-l*d,t[6]=m*h+u,t[10]=p-_*h}else if(e.order==="XZY"){let p=o*c,m=o*l,u=a*c,_=a*l;t[0]=c*d,t[4]=-h,t[8]=l*d,t[1]=p*h+_,t[5]=o*d,t[9]=m*h-u,t[2]=u*h-m,t[6]=a*d,t[10]=_*h+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(of,e,af)}lookAt(e,t,n){let s=this.elements;return $n.subVectors(e,t),$n.lengthSq()===0&&($n.z=1),$n.normalize(),ss.crossVectors(n,$n),ss.lengthSq()===0&&(Math.abs(n.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),ss.crossVectors(n,$n)),ss.normalize(),Io.crossVectors($n,ss),s[0]=ss.x,s[4]=Io.x,s[8]=$n.x,s[1]=ss.y,s[5]=Io.y,s[9]=$n.y,s[2]=ss.z,s[6]=Io.z,s[10]=$n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],d=n[1],h=n[5],p=n[9],m=n[13],u=n[2],_=n[6],g=n[10],f=n[14],S=n[3],A=n[7],M=n[11],k=n[15],L=s[0],D=s[4],V=s[8],b=s[12],E=s[1],B=s[5],Z=s[9],$=s[13],re=s[2],ue=s[6],J=s[10],ge=s[14],ee=s[3],Ee=s[7],Te=s[11],$e=s[15];return r[0]=o*L+a*E+c*re+l*ee,r[4]=o*D+a*B+c*ue+l*Ee,r[8]=o*V+a*Z+c*J+l*Te,r[12]=o*b+a*$+c*ge+l*$e,r[1]=d*L+h*E+p*re+m*ee,r[5]=d*D+h*B+p*ue+m*Ee,r[9]=d*V+h*Z+p*J+m*Te,r[13]=d*b+h*$+p*ge+m*$e,r[2]=u*L+_*E+g*re+f*ee,r[6]=u*D+_*B+g*ue+f*Ee,r[10]=u*V+_*Z+g*J+f*Te,r[14]=u*b+_*$+g*ge+f*$e,r[3]=S*L+A*E+M*re+k*ee,r[7]=S*D+A*B+M*ue+k*Ee,r[11]=S*V+A*Z+M*J+k*Te,r[15]=S*b+A*$+M*ge+k*$e,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],d=e[2],h=e[6],p=e[10],m=e[14],u=e[3],_=e[7],g=e[11],f=e[15];return u*(+r*c*h-s*l*h-r*a*p+n*l*p+s*a*m-n*c*m)+_*(+t*c*m-t*l*p+r*o*p-s*o*m+s*l*d-r*c*d)+g*(+t*l*h-t*a*m-r*o*h+n*o*m+r*a*d-n*l*d)+f*(-s*a*d-t*c*h+t*a*p+s*o*h-n*o*p+n*c*d)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],d=e[8],h=e[9],p=e[10],m=e[11],u=e[12],_=e[13],g=e[14],f=e[15],S=h*g*l-_*p*l+_*c*m-a*g*m-h*c*f+a*p*f,A=u*p*l-d*g*l-u*c*m+o*g*m+d*c*f-o*p*f,M=d*_*l-u*h*l+u*a*m-o*_*m-d*a*f+o*h*f,k=u*h*c-d*_*c-u*a*p+o*_*p+d*a*g-o*h*g,L=t*S+n*A+s*M+r*k;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/L;return e[0]=S*D,e[1]=(_*p*r-h*g*r-_*s*m+n*g*m+h*s*f-n*p*f)*D,e[2]=(a*g*r-_*c*r+_*s*l-n*g*l-a*s*f+n*c*f)*D,e[3]=(h*c*r-a*p*r-h*s*l+n*p*l+a*s*m-n*c*m)*D,e[4]=A*D,e[5]=(d*g*r-u*p*r+u*s*m-t*g*m-d*s*f+t*p*f)*D,e[6]=(u*c*r-o*g*r-u*s*l+t*g*l+o*s*f-t*c*f)*D,e[7]=(o*p*r-d*c*r+d*s*l-t*p*l-o*s*m+t*c*m)*D,e[8]=M*D,e[9]=(u*h*r-d*_*r-u*n*m+t*_*m+d*n*f-t*h*f)*D,e[10]=(o*_*r-u*a*r+u*n*l-t*_*l-o*n*f+t*a*f)*D,e[11]=(d*a*r-o*h*r-d*n*l+t*h*l+o*n*m-t*a*m)*D,e[12]=k*D,e[13]=(d*_*s-u*h*s+u*n*p-t*_*p-d*n*g+t*h*g)*D,e[14]=(u*a*s-o*_*s-u*n*c+t*_*c+o*n*g-t*a*g)*D,e[15]=(o*h*s-d*a*s+d*n*c-t*h*c-o*n*p+t*a*p)*D,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,d=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,d*a+n,d*c-s*o,0,l*c-s*a,d*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,d=o+o,h=a+a,p=r*l,m=r*d,u=r*h,_=o*d,g=o*h,f=a*h,S=c*l,A=c*d,M=c*h,k=n.x,L=n.y,D=n.z;return s[0]=(1-(_+f))*k,s[1]=(m+M)*k,s[2]=(u-A)*k,s[3]=0,s[4]=(m-M)*L,s[5]=(1-(p+f))*L,s[6]=(g+S)*L,s[7]=0,s[8]=(u+A)*D,s[9]=(g-S)*D,s[10]=(1-(p+_))*D,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=sr.set(s[0],s[1],s[2]).length(),o=sr.set(s[4],s[5],s[6]).length(),a=sr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],vi.copy(this);let l=1/r,d=1/o,h=1/a;return vi.elements[0]*=l,vi.elements[1]*=l,vi.elements[2]*=l,vi.elements[4]*=d,vi.elements[5]*=d,vi.elements[6]*=d,vi.elements[8]*=h,vi.elements[9]*=h,vi.elements[10]*=h,t.setFromRotationMatrix(vi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Ci){let c=this.elements,l=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),p=(n+s)/(n-s),m,u;if(a===Ci)m=-(o+r)/(o-r),u=-2*o*r/(o-r);else if(a===Hr)m=-o/(o-r),u=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=u,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Ci){let c=this.elements,l=1/(t-e),d=1/(n-s),h=1/(o-r),p=(t+e)*l,m=(n+s)*d,u,_;if(a===Ci)u=(o+r)*h,_=-2*h;else if(a===Hr)u=r*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=_,c[14]=-u,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},sr=new X,vi=new Pt,of=new X(0,0,0),af=new X(1,1,1),ss=new X,Io=new X,$n=new X,fh=new Pt,ph=new zn,Mi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],d=s[9],h=s[2],p=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(It(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-It(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(It(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-It(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(It(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-It(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ph.setFromEuler(this),this.setFromQuaternion(ph,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mi.DEFAULT_ORDER="XYZ";var gr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},cf=0,mh=new X,rr=new zn,Hi=new Pt,Po=new X,Nr=new X,lf=new X,hf=new zn,gh=new X(1,0,0),vh=new X(0,1,0),xh=new X(0,0,1),yh={type:"added"},df={type:"removed"},or={type:"childadded",child:null},Oc={type:"childremoved",child:null},Rn=class i extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new X,t=new Mi,n=new zn,s=new X(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pt},normalMatrix:{value:new yt}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rr.setFromAxisAngle(e,t),this.quaternion.multiply(rr),this}rotateOnWorldAxis(e,t){return rr.setFromAxisAngle(e,t),this.quaternion.premultiply(rr),this}rotateX(e){return this.rotateOnAxis(gh,e)}rotateY(e){return this.rotateOnAxis(vh,e)}rotateZ(e){return this.rotateOnAxis(xh,e)}translateOnAxis(e,t){return mh.copy(e).applyQuaternion(this.quaternion),this.position.add(mh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gh,e)}translateY(e){return this.translateOnAxis(vh,e)}translateZ(e){return this.translateOnAxis(xh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Po.copy(e):Po.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(Nr,Po,this.up):Hi.lookAt(Po,Nr,this.up),this.quaternion.setFromRotationMatrix(Hi),s&&(Hi.extractRotation(s.matrixWorld),rr.setFromRotationMatrix(Hi),this.quaternion.premultiply(rr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yh),or.child=e,this.dispatchEvent(or),or.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(df),Oc.child=e,this.dispatchEvent(Oc),Oc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yh),or.child=e,this.dispatchEvent(or),or.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,e,lf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,hf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),d=o(e.images),h=o(e.shapes),p=o(e.skeletons),m=o(e.animations),u=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),u.length>0&&(n.nodes=u)}return n.object=s,n;function o(a){let c=[];for(let l in a){let d=a[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Rn.DEFAULT_UP=new X(0,1,0);Rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xi=new X,Gi=new X,Bc=new X,Wi=new X,ar=new X,cr=new X,_h=new X,zc=new X,Vc=new X,Hc=new X,Gc=new Xt,Wc=new Xt,Xc=new Xt,Xi=class i{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),xi.subVectors(e,t),s.cross(xi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){xi.subVectors(s,t),Gi.subVectors(n,t),Bc.subVectors(e,t);let o=xi.dot(xi),a=xi.dot(Gi),c=xi.dot(Bc),l=Gi.dot(Gi),d=Gi.dot(Bc),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let p=1/h,m=(l*c-a*d)*p,u=(o*d-a*c)*p;return r.set(1-m-u,u,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Wi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Wi.x),c.addScaledVector(o,Wi.y),c.addScaledVector(a,Wi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Gc.setScalar(0),Wc.setScalar(0),Xc.setScalar(0),Gc.fromBufferAttribute(e,t),Wc.fromBufferAttribute(e,n),Xc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Gc,r.x),o.addScaledVector(Wc,r.y),o.addScaledVector(Xc,r.z),o}static isFrontFacing(e,t,n,s){return xi.subVectors(n,t),Gi.subVectors(e,t),xi.cross(Gi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),xi.cross(Gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;ar.subVectors(s,n),cr.subVectors(r,n),zc.subVectors(e,n);let c=ar.dot(zc),l=cr.dot(zc);if(c<=0&&l<=0)return t.copy(n);Vc.subVectors(e,s);let d=ar.dot(Vc),h=cr.dot(Vc);if(d>=0&&h<=d)return t.copy(s);let p=c*h-d*l;if(p<=0&&c>=0&&d<=0)return o=c/(c-d),t.copy(n).addScaledVector(ar,o);Hc.subVectors(e,r);let m=ar.dot(Hc),u=cr.dot(Hc);if(u>=0&&m<=u)return t.copy(r);let _=m*l-c*u;if(_<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(cr,a);let g=d*u-m*h;if(g<=0&&h-d>=0&&m-u>=0)return _h.subVectors(r,s),a=(h-d)/(h-d+(m-u)),t.copy(s).addScaledVector(_h,a);let f=1/(g+_+p);return o=_*f,a=p*f,t.copy(n).addScaledVector(ar,o).addScaledVector(cr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ed={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rs={h:0,s:0,l:0},Lo={h:0,s:0,l:0};function qc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var mt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Dt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Dt.workingColorSpace){if(e=El(e,1),t=It(t,0,1),n=It(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=qc(o,r,e+1/3),this.g=qc(o,r,e),this.b=qc(o,r,e-1/3)}return Dt.toWorkingColorSpace(this,s),this}setStyle(e,t=Cn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Cn){let n=Ed[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}copyLinearToSRGB(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Cn){return Dt.fromWorkingColorSpace(Fn.copy(this),e),Math.round(It(Fn.r*255,0,255))*65536+Math.round(It(Fn.g*255,0,255))*256+Math.round(It(Fn.b*255,0,255))}getHexString(e=Cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.fromWorkingColorSpace(Fn.copy(this),t);let n=Fn.r,s=Fn.g,r=Fn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,d=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=d<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=Dt.workingColorSpace){return Dt.fromWorkingColorSpace(Fn.copy(this),t),e.r=Fn.r,e.g=Fn.g,e.b=Fn.b,e}getStyle(e=Cn){Dt.fromWorkingColorSpace(Fn.copy(this),e);let t=Fn.r,n=Fn.g,s=Fn.b;return e!==Cn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(rs),this.setHSL(rs.h+e,rs.s+t,rs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(rs),e.getHSL(Lo);let n=Br(rs.h,Lo.h,t),s=Br(rs.s,Lo.s,t),r=Br(rs.l,Lo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new mt;mt.NAMES=Ed;var uf=0,Ri=class extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=qi(),this.name="",this.type="Material",this.blending=Rs,this.side=Jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jo,this.blendDst=Ko,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ls,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=As,this.stencilZFail=As,this.stencilZPass=As,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Rs&&(n.blending=this.blending),this.side!==Jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Jo&&(n.blendSrc=this.blendSrc),this.blendDst!==Ko&&(n.blendDst=this.blendDst),this.blendEquation!==cs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Is&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ls&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==As&&(n.stencilFail=this.stencilFail),this.stencilZFail!==As&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==As&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},oi=class extends Ri{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=dl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var ln=new X,Do=new Ct,tn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ta,this.updateRanges=[],this.gpuType=ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Do.fromBufferAttribute(this,t),Do.applyMatrix3(e),this.setXY(t,Do.x,Do.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix3(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=yi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=yi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=yi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=yi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=yi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),s=Gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),s=Gt(s,this.array),r=Gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ta&&(e.usage=this.usage),e}};var qr=class extends tn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Yr=class extends tn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var jt=class extends tn{constructor(e,t,n){super(new Float32Array(e),t,n)}},ff=0,ni=new Pt,Yc=new Rn,lr=new X,Zn=new pn,Fr=new pn,Mn=new X,mn=class i extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Al(e)?Yr:qr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new yt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ni.makeRotationFromQuaternion(e),this.applyMatrix4(ni),this}rotateX(e){return ni.makeRotationX(e),this.applyMatrix4(ni),this}rotateY(e){return ni.makeRotationY(e),this.applyMatrix4(ni),this}rotateZ(e){return ni.makeRotationZ(e),this.applyMatrix4(ni),this}translate(e,t,n){return ni.makeTranslation(e,t,n),this.applyMatrix4(ni),this}scale(e,t,n){return ni.makeScale(e,t,n),this.applyMatrix4(ni),this}lookAt(e){return Yc.lookAt(e),Yc.updateMatrix(),this.applyMatrix4(Yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lr).negate(),this.translate(lr.x,lr.y,lr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new jt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Zn.setFromBufferAttribute(r),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let n=this.boundingSphere.center;if(Zn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Fr.setFromBufferAttribute(a),this.morphTargetsRelative?(Mn.addVectors(Zn.min,Fr.min),Zn.expandByPoint(Mn),Mn.addVectors(Zn.max,Fr.max),Zn.expandByPoint(Mn)):(Zn.expandByPoint(Fr.min),Zn.expandByPoint(Fr.max))}Zn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Mn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Mn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,d=a.count;l<d;l++)Mn.fromBufferAttribute(a,l),c&&(lr.fromBufferAttribute(e,l),Mn.add(lr)),s=Math.max(s,n.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let V=0;V<n.count;V++)a[V]=new X,c[V]=new X;let l=new X,d=new X,h=new X,p=new Ct,m=new Ct,u=new Ct,_=new X,g=new X;function f(V,b,E){l.fromBufferAttribute(n,V),d.fromBufferAttribute(n,b),h.fromBufferAttribute(n,E),p.fromBufferAttribute(r,V),m.fromBufferAttribute(r,b),u.fromBufferAttribute(r,E),d.sub(l),h.sub(l),m.sub(p),u.sub(p);let B=1/(m.x*u.y-u.x*m.y);isFinite(B)&&(_.copy(d).multiplyScalar(u.y).addScaledVector(h,-m.y).multiplyScalar(B),g.copy(h).multiplyScalar(m.x).addScaledVector(d,-u.x).multiplyScalar(B),a[V].add(_),a[b].add(_),a[E].add(_),c[V].add(g),c[b].add(g),c[E].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let V=0,b=S.length;V<b;++V){let E=S[V],B=E.start,Z=E.count;for(let $=B,re=B+Z;$<re;$+=3)f(e.getX($+0),e.getX($+1),e.getX($+2))}let A=new X,M=new X,k=new X,L=new X;function D(V){k.fromBufferAttribute(s,V),L.copy(k);let b=a[V];A.copy(b),A.sub(k.multiplyScalar(k.dot(b))).normalize(),M.crossVectors(L,b);let B=M.dot(c[V])<0?-1:1;o.setXYZW(V,A.x,A.y,A.z,B)}for(let V=0,b=S.length;V<b;++V){let E=S[V],B=E.start,Z=E.count;for(let $=B,re=B+Z;$<re;$+=3)D(e.getX($+0)),D(e.getX($+1)),D(e.getX($+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new tn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);let s=new X,r=new X,o=new X,a=new X,c=new X,l=new X,d=new X,h=new X;if(e)for(let p=0,m=e.count;p<m;p+=3){let u=e.getX(p+0),_=e.getX(p+1),g=e.getX(p+2);s.fromBufferAttribute(t,u),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),d.subVectors(o,r),h.subVectors(s,r),d.cross(h),a.fromBufferAttribute(n,u),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),a.add(d),c.add(d),l.add(d),n.setXYZ(u,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let p=0,m=t.count;p<m;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),d.subVectors(o,r),h.subVectors(s,r),d.cross(h),n.setXYZ(p+0,d.x,d.y,d.z),n.setXYZ(p+1,d.x,d.y,d.z),n.setXYZ(p+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Mn.fromBufferAttribute(e,t),Mn.normalize(),e.setXYZ(t,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function e(a,c){let l=a.array,d=a.itemSize,h=a.normalized,p=new l.constructor(c.length*d),m=0,u=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?m=c[_]*a.data.stride+a.offset:m=c[_]*d;for(let f=0;f<d;f++)p[u++]=l[m++]}return new tn(p,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let d=0,h=l.length;d<h;d++){let p=l[d],m=e(p,n);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],d=[];for(let h=0,p=l.length;h<p;h++){let m=l[h];d.push(m.toJSON(e.data))}d.length>0&&(s[c]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let d=s[l];this.setAttribute(l,d.clone(t))}let r=e.morphAttributes;for(let l in r){let d=[],h=r[l];for(let p=0,m=h.length;p<m;p++)d.push(h[p].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,d=o.length;l<d;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},bh=new Pt,Es=new mr,Uo=new bi,Mh=new X,ko=new X,No=new X,Fo=new X,$c=new X,Oo=new X,wh=new X,Bo=new X,$t=class extends Rn{constructor(e=new mn,t=new oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Oo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let d=a[c],h=r[c];d!==0&&($c.fromBufferAttribute(h,e),o?Oo.addScaledVector($c,d):Oo.addScaledVector($c.sub(t),d))}t.add(Oo)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Uo.copy(n.boundingSphere),Uo.applyMatrix4(r),Es.copy(e.ray).recast(e.near),!(Uo.containsPoint(Es.origin)===!1&&(Es.intersectSphere(Uo,Mh)===null||Es.origin.distanceToSquared(Mh)>(e.far-e.near)**2))&&(bh.copy(r).invert(),Es.copy(e.ray).applyMatrix4(bh),!(n.boundingBox!==null&&Es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Es)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,p=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let u=0,_=p.length;u<_;u++){let g=p[u],f=o[g.materialIndex],S=Math.max(g.start,m.start),A=Math.min(a.count,Math.min(g.start+g.count,m.start+m.count));for(let M=S,k=A;M<k;M+=3){let L=a.getX(M),D=a.getX(M+1),V=a.getX(M+2);s=zo(this,f,e,n,l,d,h,L,D,V),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let u=Math.max(0,m.start),_=Math.min(a.count,m.start+m.count);for(let g=u,f=_;g<f;g+=3){let S=a.getX(g),A=a.getX(g+1),M=a.getX(g+2);s=zo(this,o,e,n,l,d,h,S,A,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let u=0,_=p.length;u<_;u++){let g=p[u],f=o[g.materialIndex],S=Math.max(g.start,m.start),A=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let M=S,k=A;M<k;M+=3){let L=M,D=M+1,V=M+2;s=zo(this,f,e,n,l,d,h,L,D,V),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let u=Math.max(0,m.start),_=Math.min(c.count,m.start+m.count);for(let g=u,f=_;g<f;g+=3){let S=g,A=g+1,M=g+2;s=zo(this,o,e,n,l,d,h,S,A,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function pf(i,e,t,n,s,r,o,a){let c;if(e.side===hn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Jn,a),c===null)return null;Bo.copy(a),Bo.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Bo);return l<t.near||l>t.far?null:{distance:l,point:Bo.clone(),object:i}}function zo(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,ko),i.getVertexPosition(c,No),i.getVertexPosition(l,Fo);let d=pf(i,e,t,n,ko,No,Fo,wh);if(d){let h=new X;Xi.getBarycoord(wh,ko,No,Fo,h),s&&(d.uv=Xi.getInterpolatedAttribute(s,a,c,l,h,new Ct)),r&&(d.uv1=Xi.getInterpolatedAttribute(r,a,c,l,h,new Ct)),o&&(d.normal=Xi.getInterpolatedAttribute(o,a,c,l,h,new X),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new X,materialIndex:0};Xi.getNormal(ko,No,Fo,p.normal),d.face=p,d.barycoord=h}return d}var vr=class i extends mn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],d=[],h=[],p=0,m=0;u("z","y","x",-1,-1,n,t,e,o,r,0),u("z","y","x",1,-1,n,t,-e,o,r,1),u("x","z","y",1,1,e,n,t,s,o,2),u("x","z","y",1,-1,e,n,-t,s,o,3),u("x","y","z",1,-1,e,t,n,s,r,4),u("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new jt(l,3)),this.setAttribute("normal",new jt(d,3)),this.setAttribute("uv",new jt(h,2));function u(_,g,f,S,A,M,k,L,D,V,b){let E=M/D,B=k/V,Z=M/2,$=k/2,re=L/2,ue=D+1,J=V+1,ge=0,ee=0,Ee=new X;for(let Te=0;Te<J;Te++){let $e=Te*B-$;for(let at=0;at<ue;at++){let bt=at*E-Z;Ee[_]=bt*S,Ee[g]=$e*A,Ee[f]=re,l.push(Ee.x,Ee.y,Ee.z),Ee[_]=0,Ee[g]=0,Ee[f]=L>0?1:-1,d.push(Ee.x,Ee.y,Ee.z),h.push(at/D),h.push(1-Te/V),ge+=1}}for(let Te=0;Te<V;Te++)for(let $e=0;$e<D;$e++){let at=p+$e+ue*Te,bt=p+$e+ue*(Te+1),H=p+($e+1)+ue*(Te+1),K=p+($e+1)+ue*Te;c.push(at,bt,K),c.push(bt,H,K),ee+=6}a.addGroup(m,ee,b),m+=ee,p+=ge}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ws(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function On(i){let e={};for(let t=0;t<i.length;t++){let n=Ws(i[t]);for(let s in n)e[s]=n[s]}return e}function mf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Cl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Dt.workingColorSpace}var mo={clone:Ws,merge:On},gf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jn=class extends Ri{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gf,this.fragmentShader=vf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ws(e.uniforms),this.uniformsGroups=mf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},$r=class extends Rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=Ci}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},os=new X,Sh=new Ct,Eh=new Ct,wn=class extends $r{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=pr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ur*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pr*2*Math.atan(Math.tan(ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(os.x,os.y).multiplyScalar(-e/os.z),os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(os.x,os.y).multiplyScalar(-e/os.z)}getViewSize(e,t){return this.getViewBounds(e,Sh,Eh),t.subVectors(Eh,Sh)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ur*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},hr=-90,dr=1,ra=class extends Rn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new wn(hr,dr,e,t);s.layers=this.layers,this.add(s);let r=new wn(hr,dr,e,t);r.layers=this.layers,this.add(r);let o=new wn(hr,dr,e,t);o.layers=this.layers,this.add(o);let a=new wn(hr,dr,e,t);a.layers=this.layers,this.add(a);let c=new wn(hr,dr,e,t);c.layers=this.layers,this.add(c);let l=new wn(hr,dr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,d]=this.children,h=e.getRenderTarget(),p=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),u=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,d),e.setRenderTarget(h,p,m),e.xr.enabled=u,n.texture.needsPMREMUpdate=!0}},Zr=class extends Kn{constructor(e,t,n,s,r,o,a,c,l,d){e=e!==void 0?e:[],t=t!==void 0?t:Bs,super(e,t,n,s,r,o,a,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},oa=class extends ri{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Zr(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:_i}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vr(5,5,5),r=new jn({name:"CubemapFromEquirect",uniforms:Ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:Ji});r.uniforms.tEquirect.value=t;let o=new $t(s,r),a=t.minFilter;return t.minFilter===ms&&(t.minFilter=_i),new ra(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}};var ls=class extends Rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mi,this.environmentIntensity=1,this.environmentRotation=new Mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},aa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ta,this.updateRanges=[],this.version=0,this.uuid=qi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Bn=new X,wi=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyMatrix4(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyNormalMatrix(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.transformDirection(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=yi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Gt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Gt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=yi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=yi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=yi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=yi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),s=Gt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),s=Gt(s,this.array),r=Gt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new tn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Zc=new X,xf=new X,yf=new yt,Wn=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Zc.subVectors(n,t).cross(xf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Zc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||yf.getNormalMatrix(e),s=this.coplanarPoint(Zc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ts=new bi,Vo=new X,xr=class{constructor(e=new Wn,t=new Wn,n=new Wn,s=new Wn,r=new Wn,o=new Wn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ci){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],d=s[5],h=s[6],p=s[7],m=s[8],u=s[9],_=s[10],g=s[11],f=s[12],S=s[13],A=s[14],M=s[15];if(n[0].setComponents(c-r,p-l,g-m,M-f).normalize(),n[1].setComponents(c+r,p+l,g+m,M+f).normalize(),n[2].setComponents(c+o,p+d,g+u,M+S).normalize(),n[3].setComponents(c-o,p-d,g-u,M-S).normalize(),n[4].setComponents(c-a,p-h,g-_,M-A).normalize(),t===Ci)n[5].setComponents(c+a,p+h,g+_,M+A).normalize();else if(t===Hr)n[5].setComponents(a,h,_,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(e){return Ts.center.set(0,0,0),Ts.radius=.7071067811865476,Ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Vo.x=s.normal.x>0?e.max.x:e.min.x,Vo.y=s.normal.y>0?e.max.y:e.min.y,Vo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Vo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var yr=class extends Ri{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ca=new X,la=new X,Th=new Pt,Or=new mr,Ho=new bi,Jc=new X,Ah=new X,ha=class extends Rn{constructor(e=new mn,t=new yr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ca.fromBufferAttribute(t,s-1),la.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ca.distanceTo(la);e.setAttribute("lineDistance",new jt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(s),Ho.radius+=r,e.ray.intersectsSphere(Ho)===!1)return;Th.copy(s).invert(),Or.copy(e.ray).applyMatrix4(Th);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,d=n.index,p=n.attributes.position;if(d!==null){let m=Math.max(0,o.start),u=Math.min(d.count,o.start+o.count);for(let _=m,g=u-1;_<g;_+=l){let f=d.getX(_),S=d.getX(_+1),A=Go(this,e,Or,c,f,S);A&&t.push(A)}if(this.isLineLoop){let _=d.getX(u-1),g=d.getX(m),f=Go(this,e,Or,c,_,g);f&&t.push(f)}}else{let m=Math.max(0,o.start),u=Math.min(p.count,o.start+o.count);for(let _=m,g=u-1;_<g;_+=l){let f=Go(this,e,Or,c,_,_+1);f&&t.push(f)}if(this.isLineLoop){let _=Go(this,e,Or,c,u-1,m);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Go(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(ca.fromBufferAttribute(o,s),la.fromBufferAttribute(o,r),t.distanceSqToSegment(ca,la,Jc,Ah)>n)return;Jc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Jc);if(!(c<e.near||c>e.far))return{distance:c,point:Ah.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Ch=new X,Rh=new X,Jr=class extends ha{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Ch.fromBufferAttribute(t,s),Rh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ch.distanceTo(Rh);e.setAttribute("lineDistance",new jt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Sn=class extends Rn{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Kr=class extends Kn{constructor(e,t,n,s,r,o,a,c,l,d=Cs){if(d!==Cs&&d!==Ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===Cs&&(n=gs),n===void 0&&d===Ps&&(n=Vs),super(null,s,r,o,a,c,d,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:ii,this.minFilter=c!==void 0?c:ii,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var Wo=new X,Xo=new X,Kc=new X,qo=new Xi,Ds=class extends mn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(ur*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],d=["a","b","c"],h=new Array(3),p={},m=[];for(let u=0;u<c;u+=3){o?(l[0]=o.getX(u),l[1]=o.getX(u+1),l[2]=o.getX(u+2)):(l[0]=u,l[1]=u+1,l[2]=u+2);let{a:_,b:g,c:f}=qo;if(_.fromBufferAttribute(a,l[0]),g.fromBufferAttribute(a,l[1]),f.fromBufferAttribute(a,l[2]),qo.getNormal(Kc),h[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,h[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,h[2]=`${Math.round(f.x*s)},${Math.round(f.y*s)},${Math.round(f.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let S=0;S<3;S++){let A=(S+1)%3,M=h[S],k=h[A],L=qo[d[S]],D=qo[d[A]],V=`${M}_${k}`,b=`${k}_${M}`;b in p&&p[b]?(Kc.dot(p[b].normal)<=r&&(m.push(L.x,L.y,L.z),m.push(D.x,D.y,D.z)),p[b]=null):V in p||(p[V]={index0:l[S],index1:l[A],normal:Kc.clone()})}}for(let u in p)if(p[u]){let{index0:_,index1:g}=p[u];Wo.fromBufferAttribute(a,_),Xo.fromBufferAttribute(a,g),m.push(Wo.x,Wo.y,Wo.z),m.push(Xo.x,Xo.y,Xo.z)}this.setAttribute("position",new jt(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var Si=class i extends mn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,d=c+1,h=e/a,p=t/c,m=[],u=[],_=[],g=[];for(let f=0;f<d;f++){let S=f*p-o;for(let A=0;A<l;A++){let M=A*h-r;u.push(M,-S,0),_.push(0,0,1),g.push(A/a),g.push(1-f/c)}}for(let f=0;f<c;f++)for(let S=0;S<a;S++){let A=S+l*f,M=S+l*(f+1),k=S+1+l*(f+1),L=S+1+l*f;m.push(A,M,L),m.push(M,k,L)}this.setIndex(m),this.setAttribute("position",new jt(u,3)),this.setAttribute("normal",new jt(_,3)),this.setAttribute("uv",new jt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Us=class i extends mn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,d=[],h=new X,p=new X,m=[],u=[],_=[],g=[];for(let f=0;f<=n;f++){let S=[],A=f/n,M=0;f===0&&o===0?M=.5/t:f===n&&c===Math.PI&&(M=-.5/t);for(let k=0;k<=t;k++){let L=k/t;h.x=-e*Math.cos(s+L*r)*Math.sin(o+A*a),h.y=e*Math.cos(o+A*a),h.z=e*Math.sin(s+L*r)*Math.sin(o+A*a),u.push(h.x,h.y,h.z),p.copy(h).normalize(),_.push(p.x,p.y,p.z),g.push(L+M,1-A),S.push(l++)}d.push(S)}for(let f=0;f<n;f++)for(let S=0;S<t;S++){let A=d[f][S+1],M=d[f][S],k=d[f+1][S],L=d[f+1][S+1];(f!==0||o>0)&&m.push(A,M,L),(f!==n-1||c<Math.PI)&&m.push(M,k,L)}this.setIndex(m),this.setAttribute("position",new jt(u,3)),this.setAttribute("normal",new jt(_,3)),this.setAttribute("uv",new jt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var jr=class extends mn{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,s=new X,r=new X;if(e.index!==null){let o=e.attributes.position,a=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let l=0,d=c.length;l<d;++l){let h=c[l],p=h.start,m=h.count;for(let u=p,_=p+m;u<_;u+=3)for(let g=0;g<3;g++){let f=a.getX(u+g),S=a.getX(u+(g+1)%3);s.fromBufferAttribute(o,f),r.fromBufferAttribute(o,S),Ih(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{let o=e.attributes.position;for(let a=0,c=o.count/3;a<c;a++)for(let l=0;l<3;l++){let d=3*a+l,h=3*a+(l+1)%3;s.fromBufferAttribute(o,d),r.fromBufferAttribute(o,h),Ih(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new jt(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Ih(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)===!0||t.has(s)===!0?!1:(t.add(n),t.add(s),!0)}var hs=class extends Ri{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dc,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ks=class extends hs{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ct(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return It(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new mt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new mt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new mt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Qr=class extends Ri{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dc,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};var _r=class extends Ri{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},da=class extends Ri{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Yo(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function _f(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ns=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ua=class extends Ns{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qc,endingEnd:Qc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case el:r=e,a=2*t-n;break;case tl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case el:o=e,c=2*n-t;break;case tl:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,d=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,d=this._offsetPrev,h=this._offsetNext,p=this._weightPrev,m=this._weightNext,u=(n-t)/(s-t),_=u*u,g=_*u,f=-p*g+2*p*_-p*u,S=(1+p)*g+(-1.5-2*p)*_+(-.5+p)*u+1,A=(-1-m)*g+(1.5+m)*_+.5*u,M=m*g-m*_;for(let k=0;k!==a;++k)r[k]=f*o[d+k]+S*o[l+k]+A*o[c+k]+M*o[h+k];return r}},fa=class extends Ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,d=(n-t)/(s-t),h=1-d;for(let p=0;p!==a;++p)r[p]=o[l+p]*h+o[c+p]*d;return r}},pa=class extends Ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ai=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Yo(t,this.TimeBufferType),this.values=Yo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Yo(e.times,Array),values:Yo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new pa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ua(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case zr:t=this.InterpolantFactoryMethodDiscrete;break;case ea:t=this.InterpolantFactoryMethodLinear;break;case Zo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zr;case this.InterpolantFactoryMethodLinear:return ea;case this.InterpolantFactoryMethodSmooth:return Zo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&_f(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Zo,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],d=e[a+1];if(l!==d&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*n,p=h-n,m=h+n;for(let u=0;u!==n;++u){let _=t[h+u];if(_!==t[p+u]||_!==t[m+u]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,p=o*n;for(let m=0;m!==n;++m)t[p+m]=t[h+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=ea;var ds=class extends ai{constructor(e,t,n){super(e,t,n)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=zr;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var ma=class extends ai{};ma.prototype.ValueTypeName="color";var ga=class extends ai{};ga.prototype.ValueTypeName="number";var va=class extends Ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let d=l+a;l!==d;l+=4)zn.slerpFlat(r,0,o,l-a,o,l,c);return r}},eo=class extends ai{InterpolantFactoryMethodLinear(e){return new va(this.times,this.values,this.getValueSize(),e)}};eo.prototype.ValueTypeName="quaternion";eo.prototype.InterpolantFactoryMethodSmooth=void 0;var us=class extends ai{constructor(e,t,n){super(e,t,n)}};us.prototype.ValueTypeName="string";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=zr;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var xa=class extends ai{};xa.prototype.ValueTypeName="vector";var ya=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(d){a++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,h){return l.push(d,h),this},this.removeHandler=function(d){let h=l.indexOf(d);return h!==-1&&l.splice(h,2),this},this.getHandler=function(d){for(let h=0,p=l.length;h<p;h+=2){let m=l[h],u=l[h+1];if(m.global&&(m.lastIndex=0),m.test(d))return u}return null}}},Td=new ya,_a=class{constructor(e){this.manager=e!==void 0?e:Td,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};_a.DEFAULT_MATERIAL_NAME="__DEFAULT";var to=class extends Rn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new mt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Fs=class extends to{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new mt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},jc=new Pt,Ph=new X,Lh=new X,nl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.map=null,this.mapPass=null,this.matrix=new Pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xr,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new Xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ph.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ph),Lh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Lh),t.updateMatrixWorld(),jc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(jc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Zi=class extends $r{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=d*this.view.offsetY,c=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},il=class extends nl{constructor(){super(new Zi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fs=class extends to{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.target=new Rn,this.shadow=new il}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var no=class extends mn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ba=class extends wn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var Rl="\\[\\]\\.:\\/",bf=new RegExp("["+Rl+"]","g"),Il="[^"+Rl+"]",Mf="[^"+Rl.replace("\\.","")+"]",wf=/((?:WC+[\/:])*)/.source.replace("WC",Il),Sf=/(WCOD+)?/.source.replace("WCOD",Mf),Ef=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Il),Tf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Il),Af=new RegExp("^"+wf+Sf+Ef+Tf+"$"),Cf=["material","materials","bones","map"],sl=class{constructor(e,t,n){let s=n||Kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Kt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(bf,"")}static parseTrackName(e){let t=Af.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Cf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===l){l=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Kt.Composite=sl;Kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Kt.prototype.GetterByBindingType=[Kt.prototype._getValue_direct,Kt.prototype._getValue_array,Kt.prototype._getValue_arrayElement,Kt.prototype._getValue_toArray];Kt.prototype.SetterByBindingTypeAndVersioning=[[Kt.prototype._setValue_direct,Kt.prototype._setValue_direct_setNeedsUpdate,Kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_array,Kt.prototype._setValue_array_setNeedsUpdate,Kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_arrayElement,Kt.prototype._setValue_arrayElement_setNeedsUpdate,Kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_fromArray,Kt.prototype._setValue_fromArray_setNeedsUpdate,Kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var V0=new Float32Array(1);var ps=class extends aa{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var Dh=new Pt,Os=class{constructor(e,t,n=0,s=1/0){this.ray=new mr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new gr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Dh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Dh),this}intersectObject(e,t=!0,n=[]){return rl(e,this,n,t),n.sort(Uh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)rl(e[s],this,n,t);return n.sort(Uh),n}};function Uh(i,e){return i.distance-e.distance}function rl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)rl(r[o],e,t,!0)}}var kh=new X,$o=new X,io=class{constructor(e=new X,t=new X){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){kh.subVectors(e,this.start),$o.subVectors(this.end,this.start);let n=$o.dot($o),r=$o.dot(kh)/n;return t&&(r=It(r,0,1)),r}closestPointToPoint(e,t,n){let s=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(s).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function Pl(i,e,t,n){let s=Rf(n);switch(t){case gl:return i*e;case xl:return i*e;case yl:return i*e*2;case _l:return i*e/s.components*s.byteLength;case Na:return i*e/s.components*s.byteLength;case bl:return i*e*2/s.components*s.byteLength;case Fa:return i*e*2/s.components*s.byteLength;case vl:return i*e*3/s.components*s.byteLength;case li:return i*e*4/s.components*s.byteLength;case Oa:return i*e*4/s.components*s.byteLength;case oo:case ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case co:case lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case za:case Ha:return Math.max(i,16)*Math.max(e,8)/4;case Ba:case Va:return Math.max(i,8)*Math.max(e,8)/2;case Ga:case Wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ya:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case $a:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Za:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ja:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ka:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ja:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Qa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ec:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case tc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case nc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ic:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case sc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case rc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ho:case oc:case ac:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ml:case cc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case lc:case hc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Rf(i){switch(i){case Pi:case fl:return{byteLength:1,components:1};case wr:case pl:case Sr:return{byteLength:2,components:1};case Ua:case ka:return{byteLength:2,components:4};case gs:case Da:case ci:return{byteLength:4,components:1};case ml:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ma}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ma);function Jd(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function If(i){let e=new WeakMap;function t(a,c){let l=a.array,d=a.usage,h=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,d),a.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let d=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,d);else{h.sort((m,u)=>m.start-u.start);let p=0;for(let m=1;m<h.length;m++){let u=h[p],_=h[m];_.start<=u.start+u.count+1?u.count=Math.max(u.count,_.start+_.count-u.start):(++p,h[p]=_)}h.length=p+1;for(let m=0,u=h.length;m<u;m++){let _=h[m];i.bufferSubData(l,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let d=e.get(a);(!d||d.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Pf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lf=`#ifdef USE_ALPHAHASH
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
#endif`,Df=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Uf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ff=`#ifdef USE_AOMAP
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
#endif`,Of=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bf=`#ifdef USE_BATCHING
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
#endif`,zf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wf=`#ifdef USE_IRIDESCENCE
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
#endif`,Xf=`#ifdef USE_BUMPMAP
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
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Kf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ep=`#define PI 3.141592653589793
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
} // validated`,tp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,np=`vec3 transformedNormal = objectNormal;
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
#endif`,ip=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,op=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ap="gl_FragColor = linearToOutputTexel( gl_FragColor );",cp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lp=`#ifdef USE_ENVMAP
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
#endif`,hp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,dp=`#ifdef USE_ENVMAP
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
#endif`,up=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fp=`#ifdef USE_ENVMAP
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
#endif`,pp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xp=`#ifdef USE_GRADIENTMAP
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
}`,yp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_p=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mp=`uniform bool receiveShadow;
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
#endif`,wp=`#ifdef USE_ENVMAP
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
#endif`,Sp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cp=`PhysicalMaterial material;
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
#endif`,Rp=`struct PhysicalMaterial {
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
}`,Ip=`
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
#endif`,Pp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Up=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Np=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Op=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zp=`#if defined( USE_POINTS_UV )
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
#endif`,Vp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qp=`#ifdef USE_MORPHTARGETS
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
#endif`,Yp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$p=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qp=`#ifdef USE_NORMALMAP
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
#endif`,em=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,im=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,om=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,am=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,um=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mm=`float getShadowMask() {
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
}`,gm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vm=`#ifdef USE_SKINNING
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
#endif`,xm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ym=`#ifdef USE_SKINNING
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
#endif`,_m=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sm=`#ifdef USE_TRANSMISSION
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
#endif`,Em=`#ifdef USE_TRANSMISSION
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
#endif`,Tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Im=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pm=`uniform sampler2D t2D;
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
}`,Lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,km=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nm=`#include <common>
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
}`,Fm=`#if DEPTH_PACKING == 3200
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
}`,Om=`#define DISTANCE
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
}`,Bm=`#define DISTANCE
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
}`,zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hm=`uniform float scale;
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
}`,Gm=`uniform vec3 diffuse;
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
}`,Wm=`#include <common>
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
}`,Xm=`uniform vec3 diffuse;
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
}`,qm=`#define LAMBERT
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
}`,Ym=`#define LAMBERT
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
}`,$m=`#define MATCAP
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
}`,Zm=`#define MATCAP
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
}`,Jm=`#define NORMAL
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
}`,Km=`#define NORMAL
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
}`,jm=`#define PHONG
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
}`,Qm=`#define PHONG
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
}`,eg=`#define STANDARD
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
}`,tg=`#define STANDARD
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
}`,ng=`#define TOON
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
}`,ig=`#define TOON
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
}`,sg=`uniform float size;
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
}`,rg=`uniform vec3 diffuse;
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
}`,og=`#include <common>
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
}`,ag=`uniform vec3 color;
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
}`,cg=`uniform float rotation;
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
}`,lg=`uniform vec3 diffuse;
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
}`,Et={alphahash_fragment:Pf,alphahash_pars_fragment:Lf,alphamap_fragment:Df,alphamap_pars_fragment:Uf,alphatest_fragment:kf,alphatest_pars_fragment:Nf,aomap_fragment:Ff,aomap_pars_fragment:Of,batching_pars_vertex:Bf,batching_vertex:zf,begin_vertex:Vf,beginnormal_vertex:Hf,bsdfs:Gf,iridescence_fragment:Wf,bumpmap_pars_fragment:Xf,clipping_planes_fragment:qf,clipping_planes_pars_fragment:Yf,clipping_planes_pars_vertex:$f,clipping_planes_vertex:Zf,color_fragment:Jf,color_pars_fragment:Kf,color_pars_vertex:jf,color_vertex:Qf,common:ep,cube_uv_reflection_fragment:tp,defaultnormal_vertex:np,displacementmap_pars_vertex:ip,displacementmap_vertex:sp,emissivemap_fragment:rp,emissivemap_pars_fragment:op,colorspace_fragment:ap,colorspace_pars_fragment:cp,envmap_fragment:lp,envmap_common_pars_fragment:hp,envmap_pars_fragment:dp,envmap_pars_vertex:up,envmap_physical_pars_fragment:wp,envmap_vertex:fp,fog_vertex:pp,fog_pars_vertex:mp,fog_fragment:gp,fog_pars_fragment:vp,gradientmap_pars_fragment:xp,lightmap_pars_fragment:yp,lights_lambert_fragment:_p,lights_lambert_pars_fragment:bp,lights_pars_begin:Mp,lights_toon_fragment:Sp,lights_toon_pars_fragment:Ep,lights_phong_fragment:Tp,lights_phong_pars_fragment:Ap,lights_physical_fragment:Cp,lights_physical_pars_fragment:Rp,lights_fragment_begin:Ip,lights_fragment_maps:Pp,lights_fragment_end:Lp,logdepthbuf_fragment:Dp,logdepthbuf_pars_fragment:Up,logdepthbuf_pars_vertex:kp,logdepthbuf_vertex:Np,map_fragment:Fp,map_pars_fragment:Op,map_particle_fragment:Bp,map_particle_pars_fragment:zp,metalnessmap_fragment:Vp,metalnessmap_pars_fragment:Hp,morphinstance_vertex:Gp,morphcolor_vertex:Wp,morphnormal_vertex:Xp,morphtarget_pars_vertex:qp,morphtarget_vertex:Yp,normal_fragment_begin:$p,normal_fragment_maps:Zp,normal_pars_fragment:Jp,normal_pars_vertex:Kp,normal_vertex:jp,normalmap_pars_fragment:Qp,clearcoat_normal_fragment_begin:em,clearcoat_normal_fragment_maps:tm,clearcoat_pars_fragment:nm,iridescence_pars_fragment:im,opaque_fragment:sm,packing:rm,premultiplied_alpha_fragment:om,project_vertex:am,dithering_fragment:cm,dithering_pars_fragment:lm,roughnessmap_fragment:hm,roughnessmap_pars_fragment:dm,shadowmap_pars_fragment:um,shadowmap_pars_vertex:fm,shadowmap_vertex:pm,shadowmask_pars_fragment:mm,skinbase_vertex:gm,skinning_pars_vertex:vm,skinning_vertex:xm,skinnormal_vertex:ym,specularmap_fragment:_m,specularmap_pars_fragment:bm,tonemapping_fragment:Mm,tonemapping_pars_fragment:wm,transmission_fragment:Sm,transmission_pars_fragment:Em,uv_pars_fragment:Tm,uv_pars_vertex:Am,uv_vertex:Cm,worldpos_vertex:Rm,background_vert:Im,background_frag:Pm,backgroundCube_vert:Lm,backgroundCube_frag:Dm,cube_vert:Um,cube_frag:km,depth_vert:Nm,depth_frag:Fm,distanceRGBA_vert:Om,distanceRGBA_frag:Bm,equirect_vert:zm,equirect_frag:Vm,linedashed_vert:Hm,linedashed_frag:Gm,meshbasic_vert:Wm,meshbasic_frag:Xm,meshlambert_vert:qm,meshlambert_frag:Ym,meshmatcap_vert:$m,meshmatcap_frag:Zm,meshnormal_vert:Jm,meshnormal_frag:Km,meshphong_vert:jm,meshphong_frag:Qm,meshphysical_vert:eg,meshphysical_frag:tg,meshtoon_vert:ng,meshtoon_frag:ig,points_vert:sg,points_frag:rg,shadow_vert:og,shadow_frag:ag,sprite_vert:cg,sprite_frag:lg},Ne={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new yt}},envmap:{envMap:{value:null},envMapRotation:{value:new yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new yt},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0},uvTransform:{value:new yt}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}}},Vn={basic:{uniforms:On([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:Et.meshbasic_vert,fragmentShader:Et.meshbasic_frag},lambert:{uniforms:On([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new mt(0)}}]),vertexShader:Et.meshlambert_vert,fragmentShader:Et.meshlambert_frag},phong:{uniforms:On([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30}}]),vertexShader:Et.meshphong_vert,fragmentShader:Et.meshphong_frag},standard:{uniforms:On([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag},toon:{uniforms:On([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new mt(0)}}]),vertexShader:Et.meshtoon_vert,fragmentShader:Et.meshtoon_frag},matcap:{uniforms:On([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:Et.meshmatcap_vert,fragmentShader:Et.meshmatcap_frag},points:{uniforms:On([Ne.points,Ne.fog]),vertexShader:Et.points_vert,fragmentShader:Et.points_frag},dashed:{uniforms:On([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Et.linedashed_vert,fragmentShader:Et.linedashed_frag},depth:{uniforms:On([Ne.common,Ne.displacementmap]),vertexShader:Et.depth_vert,fragmentShader:Et.depth_frag},normal:{uniforms:On([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:Et.meshnormal_vert,fragmentShader:Et.meshnormal_frag},sprite:{uniforms:On([Ne.sprite,Ne.fog]),vertexShader:Et.sprite_vert,fragmentShader:Et.sprite_frag},background:{uniforms:{uvTransform:{value:new yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Et.background_vert,fragmentShader:Et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new yt}},vertexShader:Et.backgroundCube_vert,fragmentShader:Et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Et.cube_vert,fragmentShader:Et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Et.equirect_vert,fragmentShader:Et.equirect_frag},distanceRGBA:{uniforms:On([Ne.common,Ne.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Et.distanceRGBA_vert,fragmentShader:Et.distanceRGBA_frag},shadow:{uniforms:On([Ne.lights,Ne.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:Et.shadow_vert,fragmentShader:Et.shadow_frag}};Vn.physical={uniforms:On([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new yt},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new yt},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new yt},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new yt},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new yt},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new yt}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag};var uc={r:0,b:0,g:0},Xs=new Mi,hg=new Pt;function dg(i,e,t,n,s,r,o){let a=new mt(0),c=r===!0?0:1,l,d,h=null,p=0,m=null;function u(A){let M=A.isScene===!0?A.background:null;return M&&M.isTexture&&(M=(A.backgroundBlurriness>0?t:e).get(M)),M}function _(A){let M=!1,k=u(A);k===null?f(a,c):k&&k.isColor&&(f(k,1),M=!0);let L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(A,M){let k=u(M);k&&(k.isCubeTexture||k.mapping===so)?(d===void 0&&(d=new $t(new vr(1,1,1),new jn({name:"BackgroundCubeMaterial",uniforms:Ws(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(L,D,V){this.matrixWorld.copyPosition(V.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),Xs.copy(M.backgroundRotation),Xs.x*=-1,Xs.y*=-1,Xs.z*=-1,k.isCubeTexture&&k.isRenderTargetTexture===!1&&(Xs.y*=-1,Xs.z*=-1),d.material.uniforms.envMap.value=k,d.material.uniforms.flipEnvMap.value=k.isCubeTexture&&k.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(hg.makeRotationFromEuler(Xs)),d.material.toneMapped=Dt.getTransfer(k.colorSpace)!==Wt,(h!==k||p!==k.version||m!==i.toneMapping)&&(d.material.needsUpdate=!0,h=k,p=k.version,m=i.toneMapping),d.layers.enableAll(),A.unshift(d,d.geometry,d.material,0,0,null)):k&&k.isTexture&&(l===void 0&&(l=new $t(new Si(2,2),new jn({name:"BackgroundMaterial",uniforms:Ws(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=k,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Dt.getTransfer(k.colorSpace)!==Wt,k.matrixAutoUpdate===!0&&k.updateMatrix(),l.material.uniforms.uvTransform.value.copy(k.matrix),(h!==k||p!==k.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,h=k,p=k.version,m=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function f(A,M){A.getRGB(uc,Cl(i)),n.buffers.color.setClear(uc.r,uc.g,uc.b,M,o)}function S(){d!==void 0&&(d.geometry.dispose(),d.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(A,M=1){a.set(A),c=M,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(A){c=A,f(a,c)},render:_,addToRenderList:g,dispose:S}}function ug(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(E,B,Z,$,re){let ue=!1,J=h($,Z,B);r!==J&&(r=J,l(r.object)),ue=m(E,$,Z,re),ue&&u(E,$,Z,re),re!==null&&e.update(re,i.ELEMENT_ARRAY_BUFFER),(ue||o)&&(o=!1,M(E,B,Z,$),re!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(re).buffer))}function c(){return i.createVertexArray()}function l(E){return i.bindVertexArray(E)}function d(E){return i.deleteVertexArray(E)}function h(E,B,Z){let $=Z.wireframe===!0,re=n[E.id];re===void 0&&(re={},n[E.id]=re);let ue=re[B.id];ue===void 0&&(ue={},re[B.id]=ue);let J=ue[$];return J===void 0&&(J=p(c()),ue[$]=J),J}function p(E){let B=[],Z=[],$=[];for(let re=0;re<t;re++)B[re]=0,Z[re]=0,$[re]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:Z,attributeDivisors:$,object:E,attributes:{},index:null}}function m(E,B,Z,$){let re=r.attributes,ue=B.attributes,J=0,ge=Z.getAttributes();for(let ee in ge)if(ge[ee].location>=0){let Te=re[ee],$e=ue[ee];if($e===void 0&&(ee==="instanceMatrix"&&E.instanceMatrix&&($e=E.instanceMatrix),ee==="instanceColor"&&E.instanceColor&&($e=E.instanceColor)),Te===void 0||Te.attribute!==$e||$e&&Te.data!==$e.data)return!0;J++}return r.attributesNum!==J||r.index!==$}function u(E,B,Z,$){let re={},ue=B.attributes,J=0,ge=Z.getAttributes();for(let ee in ge)if(ge[ee].location>=0){let Te=ue[ee];Te===void 0&&(ee==="instanceMatrix"&&E.instanceMatrix&&(Te=E.instanceMatrix),ee==="instanceColor"&&E.instanceColor&&(Te=E.instanceColor));let $e={};$e.attribute=Te,Te&&Te.data&&($e.data=Te.data),re[ee]=$e,J++}r.attributes=re,r.attributesNum=J,r.index=$}function _(){let E=r.newAttributes;for(let B=0,Z=E.length;B<Z;B++)E[B]=0}function g(E){f(E,0)}function f(E,B){let Z=r.newAttributes,$=r.enabledAttributes,re=r.attributeDivisors;Z[E]=1,$[E]===0&&(i.enableVertexAttribArray(E),$[E]=1),re[E]!==B&&(i.vertexAttribDivisor(E,B),re[E]=B)}function S(){let E=r.newAttributes,B=r.enabledAttributes;for(let Z=0,$=B.length;Z<$;Z++)B[Z]!==E[Z]&&(i.disableVertexAttribArray(Z),B[Z]=0)}function A(E,B,Z,$,re,ue,J){J===!0?i.vertexAttribIPointer(E,B,Z,re,ue):i.vertexAttribPointer(E,B,Z,$,re,ue)}function M(E,B,Z,$){_();let re=$.attributes,ue=Z.getAttributes(),J=B.defaultAttributeValues;for(let ge in ue){let ee=ue[ge];if(ee.location>=0){let Ee=re[ge];if(Ee===void 0&&(ge==="instanceMatrix"&&E.instanceMatrix&&(Ee=E.instanceMatrix),ge==="instanceColor"&&E.instanceColor&&(Ee=E.instanceColor)),Ee!==void 0){let Te=Ee.normalized,$e=Ee.itemSize,at=e.get(Ee);if(at===void 0)continue;let bt=at.buffer,H=at.type,K=at.bytesPerElement,ye=H===i.INT||H===i.UNSIGNED_INT||Ee.gpuType===Da;if(Ee.isInterleavedBufferAttribute){let Me=Ee.data,He=Me.stride,We=Ee.offset;if(Me.isInstancedInterleavedBuffer){for(let ve=0;ve<ee.locationSize;ve++)f(ee.location+ve,Me.meshPerAttribute);E.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let ve=0;ve<ee.locationSize;ve++)g(ee.location+ve);i.bindBuffer(i.ARRAY_BUFFER,bt);for(let ve=0;ve<ee.locationSize;ve++)A(ee.location+ve,$e/ee.locationSize,H,Te,He*K,(We+$e/ee.locationSize*ve)*K,ye)}else{if(Ee.isInstancedBufferAttribute){for(let Me=0;Me<ee.locationSize;Me++)f(ee.location+Me,Ee.meshPerAttribute);E.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=Ee.meshPerAttribute*Ee.count)}else for(let Me=0;Me<ee.locationSize;Me++)g(ee.location+Me);i.bindBuffer(i.ARRAY_BUFFER,bt);for(let Me=0;Me<ee.locationSize;Me++)A(ee.location+Me,$e/ee.locationSize,H,Te,$e*K,$e/ee.locationSize*Me*K,ye)}}else if(J!==void 0){let Te=J[ge];if(Te!==void 0)switch(Te.length){case 2:i.vertexAttrib2fv(ee.location,Te);break;case 3:i.vertexAttrib3fv(ee.location,Te);break;case 4:i.vertexAttrib4fv(ee.location,Te);break;default:i.vertexAttrib1fv(ee.location,Te)}}}}S()}function k(){V();for(let E in n){let B=n[E];for(let Z in B){let $=B[Z];for(let re in $)d($[re].object),delete $[re];delete B[Z]}delete n[E]}}function L(E){if(n[E.id]===void 0)return;let B=n[E.id];for(let Z in B){let $=B[Z];for(let re in $)d($[re].object),delete $[re];delete B[Z]}delete n[E.id]}function D(E){for(let B in n){let Z=n[B];if(Z[E.id]===void 0)continue;let $=Z[E.id];for(let re in $)d($[re].object),delete $[re];delete Z[E.id]}}function V(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:V,resetDefaultState:b,dispose:k,releaseStatesOfGeometry:L,releaseStatesOfProgram:D,initAttributes:_,enableAttribute:g,disableUnusedAttributes:S}}function fg(i,e,t){let n;function s(l){n=l}function r(l,d){i.drawArrays(n,l,d),t.update(d,n,1)}function o(l,d,h){h!==0&&(i.drawArraysInstanced(n,l,d,h),t.update(d,n,h))}function a(l,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,d,0,h);let m=0;for(let u=0;u<h;u++)m+=d[u];t.update(m,n,1)}function c(l,d,h,p){if(h===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<l.length;u++)o(l[u],d[u],p[u]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,d,0,p,0,h);let u=0;for(let _=0;_<h;_++)u+=d[_]*p[_];t.update(u,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function pg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let D=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(D){return!(D!==li&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(D){let V=D===Sr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==Pi&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==ci&&!V)}function c(D){if(D==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);let h=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),k=u>0,L=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:p,maxTextures:m,maxVertexTextures:u,maxTextureSize:_,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:S,maxVaryings:A,maxFragmentUniforms:M,vertexTextures:k,maxSamples:L}}function mg(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Wn,a=new yt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){let m=h.length!==0||p||n!==0||s;return s=p,n=h.length,m},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,p){t=d(h,p,0)},this.setState=function(h,p,m){let u=h.clippingPlanes,_=h.clipIntersection,g=h.clipShadows,f=i.get(h);if(!s||u===null||u.length===0||r&&!g)r?d(null):l();else{let S=r?0:n,A=S*4,M=f.clippingState||null;c.value=M,M=d(u,p,A,m);for(let k=0;k!==A;++k)M[k]=t[k];f.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(h,p,m,u){let _=h!==null?h.length:0,g=null;if(_!==0){if(g=c.value,u!==!0||g===null){let f=m+_*4,S=p.matrixWorldInverse;a.getNormalMatrix(S),(g===null||g.length<f)&&(g=new Float32Array(f));for(let A=0,M=m;A!==_;++A,M+=4)o.copy(h[A]).applyMatrix4(S,a),o.normal.toArray(g,M),g[M+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function gg(i){let e=new WeakMap;function t(o,a){return a===Ia?o.mapping=Bs:a===Pa&&(o.mapping=zs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ia||a===Pa)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new oa(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Tr=4,Ad=[.125,.215,.35,.446,.526,.582],$s=20,Ll=new Zi,Cd=new mt,Dl=null,Ul=0,kl=0,Nl=!1,Ys=(1+Math.sqrt(5))/2,Er=1/Ys,Rd=[new X(-Ys,Er,0),new X(Ys,Er,0),new X(-Er,0,Ys),new X(Er,0,Ys),new X(0,Ys,-Er),new X(0,Ys,Er),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],vs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Dl=this._renderer.getRenderTarget(),Ul=this._renderer.getActiveCubeFace(),kl=this._renderer.getActiveMipmapLevel(),Nl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ld(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Dl,Ul,kl),this._renderer.xr.enabled=Nl,e.scissorTest=!1,fc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Bs||e.mapping===zs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Dl=this._renderer.getRenderTarget(),Ul=this._renderer.getActiveCubeFace(),kl=this._renderer.getActiveMipmapLevel(),Nl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:_i,minFilter:_i,generateMipmaps:!1,type:Sr,format:li,colorSpace:si,depthBuffer:!1},s=Id(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Id(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vg(r)),this._blurMaterial=xg(r,e,t)}return s}_compileMaterial(e){let t=new $t(this._lodPlanes[0],e);this._renderer.compile(t,Ll)}_sceneToCubeUV(e,t,n,s){let a=new wn(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,p=d.toneMapping;d.getClearColor(Cd),d.toneMapping=Qn,d.autoClear=!1;let m=new oi({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),u=new $t(new vr,m),_=!1,g=e.background;g?g.isColor&&(m.color.copy(g),e.background=null,_=!0):(m.color.copy(Cd),_=!0);for(let f=0;f<6;f++){let S=f%3;S===0?(a.up.set(0,c[f],0),a.lookAt(l[f],0,0)):S===1?(a.up.set(0,0,c[f]),a.lookAt(0,l[f],0)):(a.up.set(0,c[f],0),a.lookAt(0,0,l[f]));let A=this._cubeSize;fc(s,S*A,f>2?A:0,A,A),d.setRenderTarget(s),_&&d.render(u,a),d.render(e,a)}u.geometry.dispose(),u.material.dispose(),d.toneMapping=p,d.autoClear=h,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Bs||e.mapping===zs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ld()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new $t(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;fc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Ll)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Rd[(s-r-1)%Rd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,h=new $t(this._lodPlanes[s],l),p=l.uniforms,m=this._sizeLods[n]-1,u=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*$s-1),_=r/u,g=isFinite(r)?1+Math.floor(d*_):$s;g>$s&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${$s}`);let f=[],S=0;for(let D=0;D<$s;++D){let V=D/_,b=Math.exp(-V*V/2);f.push(b),D===0?S+=b:D<g&&(S+=2*b)}for(let D=0;D<f.length;D++)f[D]=f[D]/S;p.envMap.value=e.texture,p.samples.value=g,p.weights.value=f,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:A}=this;p.dTheta.value=u,p.mipInt.value=A-n;let M=this._sizeLods[s],k=3*M*(s>A-Tr?s-A+Tr:0),L=4*(this._cubeSize-M);fc(t,k,L,3*M,2*M),c.setRenderTarget(t),c.render(h,Ll)}};function vg(i){let e=[],t=[],n=[],s=i,r=i-Tr+1+Ad.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Tr?c=Ad[o-i+Tr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),d=-l,h=1+l,p=[d,d,h,d,h,h,d,d,h,h,d,h],m=6,u=6,_=3,g=2,f=1,S=new Float32Array(_*u*m),A=new Float32Array(g*u*m),M=new Float32Array(f*u*m);for(let L=0;L<m;L++){let D=L%3*2/3-1,V=L>2?0:-1,b=[D,V,0,D+2/3,V,0,D+2/3,V+1,0,D,V,0,D+2/3,V+1,0,D,V+1,0];S.set(b,_*u*L),A.set(p,g*u*L);let E=[L,L,L,L,L,L];M.set(E,f*u*L)}let k=new mn;k.setAttribute("position",new tn(S,_)),k.setAttribute("uv",new tn(A,g)),k.setAttribute("faceIndex",new tn(M,f)),e.push(k),s>Tr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Id(i,e,t){let n=new ri(i,e,t);return n.texture.mapping=so,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function fc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function xg(i,e,t){let n=new Float32Array($s),s=new X(0,1,0);return new jn({name:"SphericalGaussianBlur",defines:{n:$s,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ql(),fragmentShader:`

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
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function Pd(){return new jn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ql(),fragmentShader:`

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
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function Ld(){return new jn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function ql(){return`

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
	`}function yg(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ia||c===Pa,d=c===Bs||c===zs;if(l||d){let h=e.get(a),p=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new vs(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let m=a.image;return l&&m&&m.height>0||d&&m&&s(m)?(t===null&&(t=new vs(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let d=0;d<l;d++)a[d]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function _g(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Gs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function bg(i,e,t,n){let s={},r=new WeakMap;function o(h){let p=h.target;p.index!==null&&e.remove(p.index);for(let u in p.attributes)e.remove(p.attributes[u]);p.removeEventListener("dispose",o),delete s[p.id];let m=r.get(p);m&&(e.remove(m),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(h,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,t.memory.geometries++),p}function c(h){let p=h.attributes;for(let m in p)e.update(p[m],i.ARRAY_BUFFER)}function l(h){let p=[],m=h.index,u=h.attributes.position,_=0;if(m!==null){let S=m.array;_=m.version;for(let A=0,M=S.length;A<M;A+=3){let k=S[A+0],L=S[A+1],D=S[A+2];p.push(k,L,L,D,D,k)}}else if(u!==void 0){let S=u.array;_=u.version;for(let A=0,M=S.length/3-1;A<M;A+=3){let k=A+0,L=A+1,D=A+2;p.push(k,L,L,D,D,k)}}else return;let g=new(Al(p)?Yr:qr)(p,1);g.version=_;let f=r.get(h);f&&e.remove(f),r.set(h,g)}function d(h){let p=r.get(h);if(p){let m=h.index;m!==null&&p.version<m.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:d}}function Mg(i,e,t){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,m){i.drawElements(n,m,r,p*o),t.update(m,n,1)}function l(p,m,u){u!==0&&(i.drawElementsInstanced(n,m,r,p*o,u),t.update(m,n,u))}function d(p,m,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,p,0,u);let g=0;for(let f=0;f<u;f++)g+=m[f];t.update(g,n,1)}function h(p,m,u,_){if(u===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<p.length;f++)l(p[f]/o,m[f],_[f]);else{g.multiDrawElementsInstancedWEBGL(n,m,0,r,p,0,_,0,u);let f=0;for(let S=0;S<u;S++)f+=m[S]*_[S];t.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function wg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Sg(i,e,t){let n=new WeakMap,s=new Xt;function r(o,a,c){let l=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0,p=n.get(a);if(p===void 0||p.count!==h){let b=function(){D.dispose(),n.delete(a),a.removeEventListener("dispose",b)};p!==void 0&&p.texture.dispose();let m=a.morphAttributes.position!==void 0,u=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],A=0;m===!0&&(A=1),u===!0&&(A=2),_===!0&&(A=3);let M=a.attributes.position.count*A,k=1;M>e.maxTextureSize&&(k=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let L=new Float32Array(M*k*4*h),D=new Xr(L,M,k,h);D.type=ci,D.needsUpdate=!0;let V=A*4;for(let E=0;E<h;E++){let B=g[E],Z=f[E],$=S[E],re=M*k*4*E;for(let ue=0;ue<B.count;ue++){let J=ue*V;m===!0&&(s.fromBufferAttribute(B,ue),L[re+J+0]=s.x,L[re+J+1]=s.y,L[re+J+2]=s.z,L[re+J+3]=0),u===!0&&(s.fromBufferAttribute(Z,ue),L[re+J+4]=s.x,L[re+J+5]=s.y,L[re+J+6]=s.z,L[re+J+7]=0),_===!0&&(s.fromBufferAttribute($,ue),L[re+J+8]=s.x,L[re+J+9]=s.y,L[re+J+10]=s.z,L[re+J+11]=$.itemSize===4?s.w:1)}}p={count:h,texture:D,size:new Ct(M,k)},n.set(a,p),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let m=0;for(let _=0;_<l.length;_++)m+=l[_];let u=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",u),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Eg(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,d=c.geometry,h=e.get(c,d);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Kd=new Kn,Dd=new Kr(1,1),jd=new Xr,Qd=new sa,eu=new Zr,Ud=[],kd=[],Nd=new Float32Array(16),Fd=new Float32Array(9),Od=new Float32Array(4);function Rr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ud[s];if(r===void 0&&(r=new Float32Array(s),Ud[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function gn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function vn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function mc(i,e){let t=kd[e];t===void 0&&(t=new Int32Array(e),kd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Tg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2fv(this.addr,e),vn(t,e)}}function Cg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gn(t,e))return;i.uniform3fv(this.addr,e),vn(t,e)}}function Rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4fv(this.addr,e),vn(t,e)}}function Ig(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),vn(t,e)}else{if(gn(t,n))return;Od.set(n),i.uniformMatrix2fv(this.addr,!1,Od),vn(t,n)}}function Pg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),vn(t,e)}else{if(gn(t,n))return;Fd.set(n),i.uniformMatrix3fv(this.addr,!1,Fd),vn(t,n)}}function Lg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),vn(t,e)}else{if(gn(t,n))return;Nd.set(n),i.uniformMatrix4fv(this.addr,!1,Nd),vn(t,n)}}function Dg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2iv(this.addr,e),vn(t,e)}}function kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;i.uniform3iv(this.addr,e),vn(t,e)}}function Ng(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4iv(this.addr,e),vn(t,e)}}function Fg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2uiv(this.addr,e),vn(t,e)}}function Bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;i.uniform3uiv(this.addr,e),vn(t,e)}}function zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4uiv(this.addr,e),vn(t,e)}}function Vg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Dd.compareFunction=wl,r=Dd):r=Kd,t.setTexture2D(e||r,s)}function Hg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Qd,s)}function Gg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||eu,s)}function Wg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||jd,s)}function Xg(i){switch(i){case 5126:return Tg;case 35664:return Ag;case 35665:return Cg;case 35666:return Rg;case 35674:return Ig;case 35675:return Pg;case 35676:return Lg;case 5124:case 35670:return Dg;case 35667:case 35671:return Ug;case 35668:case 35672:return kg;case 35669:case 35673:return Ng;case 5125:return Fg;case 36294:return Og;case 36295:return Bg;case 36296:return zg;case 35678:case 36198:case 36298:case 36306:case 35682:return Vg;case 35679:case 36299:case 36307:return Hg;case 35680:case 36300:case 36308:case 36293:return Gg;case 36289:case 36303:case 36311:case 36292:return Wg}}function qg(i,e){i.uniform1fv(this.addr,e)}function Yg(i,e){let t=Rr(e,this.size,2);i.uniform2fv(this.addr,t)}function $g(i,e){let t=Rr(e,this.size,3);i.uniform3fv(this.addr,t)}function Zg(i,e){let t=Rr(e,this.size,4);i.uniform4fv(this.addr,t)}function Jg(i,e){let t=Rr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Kg(i,e){let t=Rr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function jg(i,e){let t=Rr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Qg(i,e){i.uniform1iv(this.addr,e)}function ev(i,e){i.uniform2iv(this.addr,e)}function tv(i,e){i.uniform3iv(this.addr,e)}function nv(i,e){i.uniform4iv(this.addr,e)}function iv(i,e){i.uniform1uiv(this.addr,e)}function sv(i,e){i.uniform2uiv(this.addr,e)}function rv(i,e){i.uniform3uiv(this.addr,e)}function ov(i,e){i.uniform4uiv(this.addr,e)}function av(i,e,t){let n=this.cache,s=e.length,r=mc(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Kd,r[o])}function cv(i,e,t){let n=this.cache,s=e.length,r=mc(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Qd,r[o])}function lv(i,e,t){let n=this.cache,s=e.length,r=mc(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||eu,r[o])}function hv(i,e,t){let n=this.cache,s=e.length,r=mc(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||jd,r[o])}function dv(i){switch(i){case 5126:return qg;case 35664:return Yg;case 35665:return $g;case 35666:return Zg;case 35674:return Jg;case 35675:return Kg;case 35676:return jg;case 5124:case 35670:return Qg;case 35667:case 35671:return ev;case 35668:case 35672:return tv;case 35669:case 35673:return nv;case 5125:return iv;case 36294:return sv;case 36295:return rv;case 36296:return ov;case 35678:case 36198:case 36298:case 36306:case 35682:return av;case 35679:case 36299:case 36307:return cv;case 35680:case 36300:case 36308:case 36293:return lv;case 36289:case 36303:case 36311:case 36292:return hv}}var Ol=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Xg(t.type)}},Bl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dv(t.type)}},zl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Fl=/(\w+)(\])?(\[|\.)?/g;function Bd(i,e){i.seq.push(e),i.map[e.id]=e}function uv(i,e,t){let n=i.name,s=n.length;for(Fl.lastIndex=0;;){let r=Fl.exec(n),o=Fl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Bd(t,l===void 0?new Ol(a,i,e):new Bl(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new zl(a),Bd(t,h)),t=h}}}var Ar=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);uv(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function zd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var fv=37297,pv=0;function mv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Vd=new yt;function gv(i){Dt._getMatrix(Vd,Dt.workingColorSpace,i);let e=`mat3( ${Vd.elements.map(t=>t.toFixed(4))} )`;switch(Dt.getTransfer(i)){case Vr:return[e,"LinearTransferOETF"];case Wt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Hd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+mv(i.getShaderSource(e),o)}else return s}function vv(i,e){let t=gv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function xv(i,e){let t;switch(e){case sd:t="Linear";break;case rd:t="Reinhard";break;case od:t="Cineon";break;case Mr:t="ACESFilmic";break;case cd:t="AgX";break;case ld:t="Neutral";break;case ad:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var pc=new X;function yv(){Dt.getLuminanceCoefficients(pc);let i=pc.x.toFixed(4),e=pc.y.toFixed(4),t=pc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _v(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(go).join(`
`)}function bv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Mv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function go(i){return i!==""}function Gd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Wd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var wv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vl(i){return i.replace(wv,Ev)}var Sv=new Map;function Ev(i,e){let t=Et[e];if(t===void 0){let n=Sv.get(e);if(n!==void 0)t=Et[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Vl(t)}var Tv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xd(i){return i.replace(Tv,Av)}function Av(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Cv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===al?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===br?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ii&&(e="SHADOWMAP_TYPE_VSM"),e}function Rv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Bs:case zs:e="ENVMAP_TYPE_CUBE";break;case so:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Iv(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case zs:e="ENVMAP_MODE_REFRACTION";break}return e}function Pv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case dl:e="ENVMAP_BLENDING_MULTIPLY";break;case nd:e="ENVMAP_BLENDING_MIX";break;case id:e="ENVMAP_BLENDING_ADD";break}return e}function Lv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Dv(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Cv(t),l=Rv(t),d=Iv(t),h=Pv(t),p=Lv(t),m=_v(t),u=bv(r),_=s.createProgram(),g,f,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(go).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(go).join(`
`),f.length>0&&(f+=`
`)):(g=[qd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(go).join(`
`),f=[qd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qn?"#define TONE_MAPPING":"",t.toneMapping!==Qn?Et.tonemapping_pars_fragment:"",t.toneMapping!==Qn?xv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Et.colorspace_pars_fragment,vv("linearToOutputTexel",t.outputColorSpace),yv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(go).join(`
`)),o=Vl(o),o=Gd(o,t),o=Wd(o,t),a=Vl(a),a=Gd(a,t),a=Wd(a,t),o=Xd(o),a=Xd(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",t.glslVersion===Sl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let A=S+g+o,M=S+f+a,k=zd(s,s.VERTEX_SHADER,A),L=zd(s,s.FRAGMENT_SHADER,M);s.attachShader(_,k),s.attachShader(_,L),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function D(B){if(i.debug.checkShaderErrors){let Z=s.getProgramInfoLog(_).trim(),$=s.getShaderInfoLog(k).trim(),re=s.getShaderInfoLog(L).trim(),ue=!0,J=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(ue=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,k,L);else{let ge=Hd(s,k,"vertex"),ee=Hd(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+Z+`
`+ge+`
`+ee)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):($===""||re==="")&&(J=!1);J&&(B.diagnostics={runnable:ue,programLog:Z,vertexShader:{log:$,prefix:g},fragmentShader:{log:re,prefix:f}})}s.deleteShader(k),s.deleteShader(L),V=new Ar(s,_),b=Mv(s,_)}let V;this.getUniforms=function(){return V===void 0&&D(this),V};let b;this.getAttributes=function(){return b===void 0&&D(this),b};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(_,fv)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=pv++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=k,this.fragmentShader=L,this}var Uv=0,Hl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Gl(e),t.set(e,n)),n}},Gl=class{constructor(e){this.id=Uv++,this.code=e,this.usedTimes=0}};function kv(i,e,t,n,s,r,o){let a=new gr,c=new Hl,l=new Set,d=[],h=s.logarithmicDepthBuffer,p=s.vertexTextures,m=s.precision,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,E,B,Z,$){let re=Z.fog,ue=$.geometry,J=b.isMeshStandardMaterial?Z.environment:null,ge=(b.isMeshStandardMaterial?t:e).get(b.envMap||J),ee=ge&&ge.mapping===so?ge.image.height:null,Ee=u[b.type];b.precision!==null&&(m=s.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));let Te=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,$e=Te!==void 0?Te.length:0,at=0;ue.morphAttributes.position!==void 0&&(at=1),ue.morphAttributes.normal!==void 0&&(at=2),ue.morphAttributes.color!==void 0&&(at=3);let bt,H,K,ye;if(Ee){let et=Vn[Ee];bt=et.vertexShader,H=et.fragmentShader}else bt=b.vertexShader,H=b.fragmentShader,c.update(b),K=c.getVertexShaderID(b),ye=c.getFragmentShaderID(b);let Me=i.getRenderTarget(),He=i.state.buffers.depth.getReversed(),We=$.isInstancedMesh===!0,ve=$.isBatchedMesh===!0,wt=!!b.map,lt=!!b.matcap,xt=!!ge,z=!!b.aoMap,Rt=!!b.lightMap,Fe=!!b.bumpMap,ft=!!b.normalMap,Ie=!!b.displacementMap,St=!!b.emissiveMap,Xe=!!b.metalnessMap,P=!!b.roughnessMap,w=b.anisotropy>0,W=b.clearcoat>0,Y=b.dispersion>0,ce=b.iridescence>0,oe=b.sheen>0,ze=b.transmission>0,Se=w&&!!b.anisotropyMap,De=W&&!!b.clearcoatMap,gt=W&&!!b.clearcoatNormalMap,_e=W&&!!b.clearcoatRoughnessMap,ke=ce&&!!b.iridescenceMap,Q=ce&&!!b.iridescenceThicknessMap,pe=oe&&!!b.sheenColorMap,ne=oe&&!!b.sheenRoughnessMap,Ue=!!b.specularMap,we=!!b.specularColorMap,it=!!b.specularIntensityMap,F=ze&&!!b.transmissionMap,fe=ze&&!!b.thicknessMap,j=!!b.gradientMap,ae=!!b.alphaMap,Pe=b.alphaTest>0,Ce=!!b.alphaHash,ht=!!b.extensions,Ft=Qn;b.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(Ft=i.toneMapping);let Yt={shaderID:Ee,shaderType:b.type,shaderName:b.name,vertexShader:bt,fragmentShader:H,defines:b.defines,customVertexShaderID:K,customFragmentShaderID:ye,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:ve,batchingColor:ve&&$._colorsTexture!==null,instancing:We,instancingColor:We&&$.instanceColor!==null,instancingMorph:We&&$.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Me===null?i.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:si,alphaToCoverage:!!b.alphaToCoverage,map:wt,matcap:lt,envMap:xt,envMapMode:xt&&ge.mapping,envMapCubeUVHeight:ee,aoMap:z,lightMap:Rt,bumpMap:Fe,normalMap:ft,displacementMap:p&&Ie,emissiveMap:St,normalMapObjectSpace:ft&&b.normalMapType===fd,normalMapTangentSpace:ft&&b.normalMapType===dc,metalnessMap:Xe,roughnessMap:P,anisotropy:w,anisotropyMap:Se,clearcoat:W,clearcoatMap:De,clearcoatNormalMap:gt,clearcoatRoughnessMap:_e,dispersion:Y,iridescence:ce,iridescenceMap:ke,iridescenceThicknessMap:Q,sheen:oe,sheenColorMap:pe,sheenRoughnessMap:ne,specularMap:Ue,specularColorMap:we,specularIntensityMap:it,transmission:ze,transmissionMap:F,thicknessMap:fe,gradientMap:j,opaque:b.transparent===!1&&b.blending===Rs&&b.alphaToCoverage===!1,alphaMap:ae,alphaTest:Pe,alphaHash:Ce,combine:b.combine,mapUv:wt&&_(b.map.channel),aoMapUv:z&&_(b.aoMap.channel),lightMapUv:Rt&&_(b.lightMap.channel),bumpMapUv:Fe&&_(b.bumpMap.channel),normalMapUv:ft&&_(b.normalMap.channel),displacementMapUv:Ie&&_(b.displacementMap.channel),emissiveMapUv:St&&_(b.emissiveMap.channel),metalnessMapUv:Xe&&_(b.metalnessMap.channel),roughnessMapUv:P&&_(b.roughnessMap.channel),anisotropyMapUv:Se&&_(b.anisotropyMap.channel),clearcoatMapUv:De&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:gt&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ke&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:ne&&_(b.sheenRoughnessMap.channel),specularMapUv:Ue&&_(b.specularMap.channel),specularColorMapUv:we&&_(b.specularColorMap.channel),specularIntensityMapUv:it&&_(b.specularIntensityMap.channel),transmissionMapUv:F&&_(b.transmissionMap.channel),thicknessMapUv:fe&&_(b.thicknessMap.channel),alphaMapUv:ae&&_(b.alphaMap.channel),vertexTangents:!!ue.attributes.tangent&&(ft||w),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!ue.attributes.uv&&(wt||ae),fog:!!re,useFog:b.fog===!0,fogExp2:!!re&&re.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:He,skinning:$.isSkinnedMesh===!0,morphTargets:ue.morphAttributes.position!==void 0,morphNormals:ue.morphAttributes.normal!==void 0,morphColors:ue.morphAttributes.color!==void 0,morphTargetsCount:$e,morphTextureStride:at,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ft,decodeVideoTexture:wt&&b.map.isVideoTexture===!0&&Dt.getTransfer(b.map.colorSpace)===Wt,decodeVideoTextureEmissive:St&&b.emissiveMap.isVideoTexture===!0&&Dt.getTransfer(b.emissiveMap.colorSpace)===Wt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===In,flipSided:b.side===hn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ht&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ht&&b.extensions.multiDraw===!0||ve)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Yt.vertexUv1s=l.has(1),Yt.vertexUv2s=l.has(2),Yt.vertexUv3s=l.has(3),l.clear(),Yt}function f(b){let E=[];if(b.shaderID?E.push(b.shaderID):(E.push(b.customVertexShaderID),E.push(b.customFragmentShaderID)),b.defines!==void 0)for(let B in b.defines)E.push(B),E.push(b.defines[B]);return b.isRawShaderMaterial===!1&&(S(E,b),A(E,b),E.push(i.outputColorSpace)),E.push(b.customProgramCacheKey),E.join()}function S(b,E){b.push(E.precision),b.push(E.outputColorSpace),b.push(E.envMapMode),b.push(E.envMapCubeUVHeight),b.push(E.mapUv),b.push(E.alphaMapUv),b.push(E.lightMapUv),b.push(E.aoMapUv),b.push(E.bumpMapUv),b.push(E.normalMapUv),b.push(E.displacementMapUv),b.push(E.emissiveMapUv),b.push(E.metalnessMapUv),b.push(E.roughnessMapUv),b.push(E.anisotropyMapUv),b.push(E.clearcoatMapUv),b.push(E.clearcoatNormalMapUv),b.push(E.clearcoatRoughnessMapUv),b.push(E.iridescenceMapUv),b.push(E.iridescenceThicknessMapUv),b.push(E.sheenColorMapUv),b.push(E.sheenRoughnessMapUv),b.push(E.specularMapUv),b.push(E.specularColorMapUv),b.push(E.specularIntensityMapUv),b.push(E.transmissionMapUv),b.push(E.thicknessMapUv),b.push(E.combine),b.push(E.fogExp2),b.push(E.sizeAttenuation),b.push(E.morphTargetsCount),b.push(E.morphAttributeCount),b.push(E.numDirLights),b.push(E.numPointLights),b.push(E.numSpotLights),b.push(E.numSpotLightMaps),b.push(E.numHemiLights),b.push(E.numRectAreaLights),b.push(E.numDirLightShadows),b.push(E.numPointLightShadows),b.push(E.numSpotLightShadows),b.push(E.numSpotLightShadowsWithMaps),b.push(E.numLightProbes),b.push(E.shadowMapType),b.push(E.toneMapping),b.push(E.numClippingPlanes),b.push(E.numClipIntersection),b.push(E.depthPacking)}function A(b,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reverseDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),b.push(a.mask)}function M(b){let E=u[b.type],B;if(E){let Z=Vn[E];B=mo.clone(Z.uniforms)}else B=b.uniforms;return B}function k(b,E){let B;for(let Z=0,$=d.length;Z<$;Z++){let re=d[Z];if(re.cacheKey===E){B=re,++B.usedTimes;break}}return B===void 0&&(B=new Dv(i,E,b,r),d.push(B)),B}function L(b){if(--b.usedTimes===0){let E=d.indexOf(b);d[E]=d[d.length-1],d.pop(),b.destroy()}}function D(b){c.remove(b)}function V(){c.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:M,acquireProgram:k,releaseProgram:L,releaseShaderCache:D,programs:d,dispose:V}}function Nv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Fv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Yd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function $d(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,p,m,u,_,g){let f=i[e];return f===void 0?(f={id:h.id,object:h,geometry:p,material:m,groupOrder:u,renderOrder:h.renderOrder,z:_,group:g},i[e]=f):(f.id=h.id,f.object=h,f.geometry=p,f.material=m,f.groupOrder=u,f.renderOrder=h.renderOrder,f.z=_,f.group=g),e++,f}function a(h,p,m,u,_,g){let f=o(h,p,m,u,_,g);m.transmission>0?n.push(f):m.transparent===!0?s.push(f):t.push(f)}function c(h,p,m,u,_,g){let f=o(h,p,m,u,_,g);m.transmission>0?n.unshift(f):m.transparent===!0?s.unshift(f):t.unshift(f)}function l(h,p){t.length>1&&t.sort(h||Fv),n.length>1&&n.sort(p||Yd),s.length>1&&s.sort(p||Yd)}function d(){for(let h=e,p=i.length;h<p;h++){let m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:d,sort:l}}function Ov(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new $d,i.set(n,[o])):s>=r.length?(o=new $d,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Bv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new X,color:new mt};break;case"SpotLight":t={position:new X,direction:new X,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new mt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":t={color:new mt,position:new X,halfWidth:new X,halfHeight:new X};break}return i[e.id]=t,t}}}function zv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Vv=0;function Hv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Gv(i){let e=new Bv,t=zv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new X);let s=new X,r=new Pt,o=new Pt;function a(l){let d=0,h=0,p=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let m=0,u=0,_=0,g=0,f=0,S=0,A=0,M=0,k=0,L=0,D=0;l.sort(Hv);for(let b=0,E=l.length;b<E;b++){let B=l[b],Z=B.color,$=B.intensity,re=B.distance,ue=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)d+=Z.r*$,h+=Z.g*$,p+=Z.b*$;else if(B.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(B.sh.coefficients[J],$);D++}else if(B.isDirectionalLight){let J=e.get(B);if(J.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let ge=B.shadow,ee=t.get(B);ee.shadowIntensity=ge.intensity,ee.shadowBias=ge.bias,ee.shadowNormalBias=ge.normalBias,ee.shadowRadius=ge.radius,ee.shadowMapSize=ge.mapSize,n.directionalShadow[m]=ee,n.directionalShadowMap[m]=ue,n.directionalShadowMatrix[m]=B.shadow.matrix,S++}n.directional[m]=J,m++}else if(B.isSpotLight){let J=e.get(B);J.position.setFromMatrixPosition(B.matrixWorld),J.color.copy(Z).multiplyScalar($),J.distance=re,J.coneCos=Math.cos(B.angle),J.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),J.decay=B.decay,n.spot[_]=J;let ge=B.shadow;if(B.map&&(n.spotLightMap[k]=B.map,k++,ge.updateMatrices(B),B.castShadow&&L++),n.spotLightMatrix[_]=ge.matrix,B.castShadow){let ee=t.get(B);ee.shadowIntensity=ge.intensity,ee.shadowBias=ge.bias,ee.shadowNormalBias=ge.normalBias,ee.shadowRadius=ge.radius,ee.shadowMapSize=ge.mapSize,n.spotShadow[_]=ee,n.spotShadowMap[_]=ue,M++}_++}else if(B.isRectAreaLight){let J=e.get(B);J.color.copy(Z).multiplyScalar($),J.halfWidth.set(B.width*.5,0,0),J.halfHeight.set(0,B.height*.5,0),n.rectArea[g]=J,g++}else if(B.isPointLight){let J=e.get(B);if(J.color.copy(B.color).multiplyScalar(B.intensity),J.distance=B.distance,J.decay=B.decay,B.castShadow){let ge=B.shadow,ee=t.get(B);ee.shadowIntensity=ge.intensity,ee.shadowBias=ge.bias,ee.shadowNormalBias=ge.normalBias,ee.shadowRadius=ge.radius,ee.shadowMapSize=ge.mapSize,ee.shadowCameraNear=ge.camera.near,ee.shadowCameraFar=ge.camera.far,n.pointShadow[u]=ee,n.pointShadowMap[u]=ue,n.pointShadowMatrix[u]=B.shadow.matrix,A++}n.point[u]=J,u++}else if(B.isHemisphereLight){let J=e.get(B);J.skyColor.copy(B.color).multiplyScalar($),J.groundColor.copy(B.groundColor).multiplyScalar($),n.hemi[f]=J,f++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=p;let V=n.hash;(V.directionalLength!==m||V.pointLength!==u||V.spotLength!==_||V.rectAreaLength!==g||V.hemiLength!==f||V.numDirectionalShadows!==S||V.numPointShadows!==A||V.numSpotShadows!==M||V.numSpotMaps!==k||V.numLightProbes!==D)&&(n.directional.length=m,n.spot.length=_,n.rectArea.length=g,n.point.length=u,n.hemi.length=f,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=A,n.pointShadowMap.length=A,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=A,n.spotLightMatrix.length=M+k-L,n.spotLightMap.length=k,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=D,V.directionalLength=m,V.pointLength=u,V.spotLength=_,V.rectAreaLength=g,V.hemiLength=f,V.numDirectionalShadows=S,V.numPointShadows=A,V.numSpotShadows=M,V.numSpotMaps=k,V.numLightProbes=D,n.version=Vv++)}function c(l,d){let h=0,p=0,m=0,u=0,_=0,g=d.matrixWorldInverse;for(let f=0,S=l.length;f<S;f++){let A=l[f];if(A.isDirectionalLight){let M=n.directional[h];M.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),h++}else if(A.isSpotLight){let M=n.spot[m];M.position.setFromMatrixPosition(A.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),m++}else if(A.isRectAreaLight){let M=n.rectArea[u];M.position.setFromMatrixPosition(A.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(A.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(A.width*.5,0,0),M.halfHeight.set(0,A.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),u++}else if(A.isPointLight){let M=n.point[p];M.position.setFromMatrixPosition(A.matrixWorld),M.position.applyMatrix4(g),p++}else if(A.isHemisphereLight){let M=n.hemi[_];M.direction.setFromMatrixPosition(A.matrixWorld),M.direction.transformDirection(g),_++}}}return{setup:a,setupView:c,state:n}}function Zd(i){let e=new Gv(i),t=[],n=[];function s(d){l.camera=d,t.length=0,n.length=0}function r(d){t.push(d)}function o(d){n.push(d)}function a(){e.setup(t)}function c(d){e.setupView(t,d)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Wv(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Zd(i),e.set(s,[a])):r>=o.length?(a=new Zd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Xv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qv=`uniform sampler2D shadow_pass;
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
}`;function Yv(i,e,t){let n=new xr,s=new Ct,r=new Ct,o=new Xt,a=new _r({depthPacking:ud}),c=new da,l={},d=t.maxTextureSize,h={[Jn]:hn,[hn]:Jn,[In]:In},p=new jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:Xv,fragmentShader:qv}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let u=new mn;u.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new $t(u,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=al;let f=this.type;this.render=function(L,D,V){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||L.length===0)return;let b=i.getRenderTarget(),E=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),Z=i.state;Z.setBlending(Ji),Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let $=f!==Ii&&this.type===Ii,re=f===Ii&&this.type!==Ii;for(let ue=0,J=L.length;ue<J;ue++){let ge=L[ue],ee=ge.shadow;if(ee===void 0){console.warn("THREE.WebGLShadowMap:",ge,"has no shadow.");continue}if(ee.autoUpdate===!1&&ee.needsUpdate===!1)continue;s.copy(ee.mapSize);let Ee=ee.getFrameExtents();if(s.multiply(Ee),r.copy(ee.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/Ee.x),s.x=r.x*Ee.x,ee.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/Ee.y),s.y=r.y*Ee.y,ee.mapSize.y=r.y)),ee.map===null||$===!0||re===!0){let $e=this.type!==Ii?{minFilter:ii,magFilter:ii}:{};ee.map!==null&&ee.map.dispose(),ee.map=new ri(s.x,s.y,$e),ee.map.texture.name=ge.name+".shadowMap",ee.camera.updateProjectionMatrix()}i.setRenderTarget(ee.map),i.clear();let Te=ee.getViewportCount();for(let $e=0;$e<Te;$e++){let at=ee.getViewport($e);o.set(r.x*at.x,r.y*at.y,r.x*at.z,r.y*at.w),Z.viewport(o),ee.updateMatrices(ge,$e),n=ee.getFrustum(),M(D,V,ee.camera,ge,this.type)}ee.isPointLightShadow!==!0&&this.type===Ii&&S(ee,V),ee.needsUpdate=!1}f=this.type,g.needsUpdate=!1,i.setRenderTarget(b,E,B)};function S(L,D){let V=e.update(_);p.defines.VSM_SAMPLES!==L.blurSamples&&(p.defines.VSM_SAMPLES=L.blurSamples,m.defines.VSM_SAMPLES=L.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new ri(s.x,s.y)),p.uniforms.shadow_pass.value=L.map.texture,p.uniforms.resolution.value=L.mapSize,p.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(D,null,V,p,_,null),m.uniforms.shadow_pass.value=L.mapPass.texture,m.uniforms.resolution.value=L.mapSize,m.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(D,null,V,m,_,null)}function A(L,D,V,b){let E=null,B=V.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(B!==void 0)E=B;else if(E=V.isPointLight===!0?c:a,i.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){let Z=E.uuid,$=D.uuid,re=l[Z];re===void 0&&(re={},l[Z]=re);let ue=re[$];ue===void 0&&(ue=E.clone(),re[$]=ue,D.addEventListener("dispose",k)),E=ue}if(E.visible=D.visible,E.wireframe=D.wireframe,b===Ii?E.side=D.shadowSide!==null?D.shadowSide:D.side:E.side=D.shadowSide!==null?D.shadowSide:h[D.side],E.alphaMap=D.alphaMap,E.alphaTest=D.alphaTest,E.map=D.map,E.clipShadows=D.clipShadows,E.clippingPlanes=D.clippingPlanes,E.clipIntersection=D.clipIntersection,E.displacementMap=D.displacementMap,E.displacementScale=D.displacementScale,E.displacementBias=D.displacementBias,E.wireframeLinewidth=D.wireframeLinewidth,E.linewidth=D.linewidth,V.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let Z=i.properties.get(E);Z.light=V}return E}function M(L,D,V,b,E){if(L.visible===!1)return;if(L.layers.test(D.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&E===Ii)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,L.matrixWorld);let $=e.update(L),re=L.material;if(Array.isArray(re)){let ue=$.groups;for(let J=0,ge=ue.length;J<ge;J++){let ee=ue[J],Ee=re[ee.materialIndex];if(Ee&&Ee.visible){let Te=A(L,Ee,b,E);L.onBeforeShadow(i,L,D,V,$,Te,ee),i.renderBufferDirect(V,null,$,Te,L,ee),L.onAfterShadow(i,L,D,V,$,Te,ee)}}}else if(re.visible){let ue=A(L,re,b,E);L.onBeforeShadow(i,L,D,V,$,ue,null),i.renderBufferDirect(V,null,$,ue,L,null),L.onAfterShadow(i,L,D,V,$,ue,null)}}let Z=L.children;for(let $=0,re=Z.length;$<re;$++)M(Z[$],D,V,b,E)}function k(L){L.target.removeEventListener("dispose",k);for(let V in l){let b=l[V],E=L.target.uuid;E in b&&(b[E].dispose(),delete b[E])}}}var $v={[wa]:Sa,[Ea]:Ca,[Ta]:Ra,[Is]:Aa,[Sa]:wa,[Ca]:Ea,[Ra]:Ta,[Aa]:Is};function Zv(i,e){function t(){let F=!1,fe=new Xt,j=null,ae=new Xt(0,0,0,0);return{setMask:function(Pe){j!==Pe&&!F&&(i.colorMask(Pe,Pe,Pe,Pe),j=Pe)},setLocked:function(Pe){F=Pe},setClear:function(Pe,Ce,ht,Ft,Yt){Yt===!0&&(Pe*=Ft,Ce*=Ft,ht*=Ft),fe.set(Pe,Ce,ht,Ft),ae.equals(fe)===!1&&(i.clearColor(Pe,Ce,ht,Ft),ae.copy(fe))},reset:function(){F=!1,j=null,ae.set(-1,0,0,0)}}}function n(){let F=!1,fe=!1,j=null,ae=null,Pe=null;return{setReversed:function(Ce){if(fe!==Ce){let ht=e.get("EXT_clip_control");fe?ht.clipControlEXT(ht.LOWER_LEFT_EXT,ht.ZERO_TO_ONE_EXT):ht.clipControlEXT(ht.LOWER_LEFT_EXT,ht.NEGATIVE_ONE_TO_ONE_EXT);let Ft=Pe;Pe=null,this.setClear(Ft)}fe=Ce},getReversed:function(){return fe},setTest:function(Ce){Ce?Me(i.DEPTH_TEST):He(i.DEPTH_TEST)},setMask:function(Ce){j!==Ce&&!F&&(i.depthMask(Ce),j=Ce)},setFunc:function(Ce){if(fe&&(Ce=$v[Ce]),ae!==Ce){switch(Ce){case wa:i.depthFunc(i.NEVER);break;case Sa:i.depthFunc(i.ALWAYS);break;case Ea:i.depthFunc(i.LESS);break;case Is:i.depthFunc(i.LEQUAL);break;case Ta:i.depthFunc(i.EQUAL);break;case Aa:i.depthFunc(i.GEQUAL);break;case Ca:i.depthFunc(i.GREATER);break;case Ra:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ae=Ce}},setLocked:function(Ce){F=Ce},setClear:function(Ce){Pe!==Ce&&(fe&&(Ce=1-Ce),i.clearDepth(Ce),Pe=Ce)},reset:function(){F=!1,j=null,ae=null,Pe=null,fe=!1}}}function s(){let F=!1,fe=null,j=null,ae=null,Pe=null,Ce=null,ht=null,Ft=null,Yt=null;return{setTest:function(et){F||(et?Me(i.STENCIL_TEST):He(i.STENCIL_TEST))},setMask:function(et){fe!==et&&!F&&(i.stencilMask(et),fe=et)},setFunc:function(et,yn,dn){(j!==et||ae!==yn||Pe!==dn)&&(i.stencilFunc(et,yn,dn),j=et,ae=yn,Pe=dn)},setOp:function(et,yn,dn){(Ce!==et||ht!==yn||Ft!==dn)&&(i.stencilOp(et,yn,dn),Ce=et,ht=yn,Ft=dn)},setLocked:function(et){F=et},setClear:function(et){Yt!==et&&(i.clearStencil(et),Yt=et)},reset:function(){F=!1,fe=null,j=null,ae=null,Pe=null,Ce=null,ht=null,Ft=null,Yt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,d={},h={},p=new WeakMap,m=[],u=null,_=!1,g=null,f=null,S=null,A=null,M=null,k=null,L=null,D=new mt(0,0,0),V=0,b=!1,E=null,B=null,Z=null,$=null,re=null,ue=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,ge=0,ee=i.getParameter(i.VERSION);ee.indexOf("WebGL")!==-1?(ge=parseFloat(/^WebGL (\d)/.exec(ee)[1]),J=ge>=1):ee.indexOf("OpenGL ES")!==-1&&(ge=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),J=ge>=2);let Ee=null,Te={},$e=i.getParameter(i.SCISSOR_BOX),at=i.getParameter(i.VIEWPORT),bt=new Xt().fromArray($e),H=new Xt().fromArray(at);function K(F,fe,j,ae){let Pe=new Uint8Array(4),Ce=i.createTexture();i.bindTexture(F,Ce),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ht=0;ht<j;ht++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(fe,0,i.RGBA,1,1,ae,0,i.RGBA,i.UNSIGNED_BYTE,Pe):i.texImage2D(fe+ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pe);return Ce}let ye={};ye[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),ye[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ye[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Me(i.DEPTH_TEST),o.setFunc(Is),Fe(!1),ft(ol),Me(i.CULL_FACE),z(Ji);function Me(F){d[F]!==!0&&(i.enable(F),d[F]=!0)}function He(F){d[F]!==!1&&(i.disable(F),d[F]=!1)}function We(F,fe){return h[F]!==fe?(i.bindFramebuffer(F,fe),h[F]=fe,F===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=fe),F===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=fe),!0):!1}function ve(F,fe){let j=m,ae=!1;if(F){j=p.get(fe),j===void 0&&(j=[],p.set(fe,j));let Pe=F.textures;if(j.length!==Pe.length||j[0]!==i.COLOR_ATTACHMENT0){for(let Ce=0,ht=Pe.length;Ce<ht;Ce++)j[Ce]=i.COLOR_ATTACHMENT0+Ce;j.length=Pe.length,ae=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,ae=!0);ae&&i.drawBuffers(j)}function wt(F){return u!==F?(i.useProgram(F),u=F,!0):!1}let lt={[cs]:i.FUNC_ADD,[Bh]:i.FUNC_SUBTRACT,[zh]:i.FUNC_REVERSE_SUBTRACT};lt[Vh]=i.MIN,lt[Hh]=i.MAX;let xt={[Gh]:i.ZERO,[Wh]:i.ONE,[Xh]:i.SRC_COLOR,[Jo]:i.SRC_ALPHA,[Kh]:i.SRC_ALPHA_SATURATE,[Zh]:i.DST_COLOR,[Yh]:i.DST_ALPHA,[qh]:i.ONE_MINUS_SRC_COLOR,[Ko]:i.ONE_MINUS_SRC_ALPHA,[Jh]:i.ONE_MINUS_DST_COLOR,[$h]:i.ONE_MINUS_DST_ALPHA,[jh]:i.CONSTANT_COLOR,[Qh]:i.ONE_MINUS_CONSTANT_COLOR,[ed]:i.CONSTANT_ALPHA,[td]:i.ONE_MINUS_CONSTANT_ALPHA};function z(F,fe,j,ae,Pe,Ce,ht,Ft,Yt,et){if(F===Ji){_===!0&&(He(i.BLEND),_=!1);return}if(_===!1&&(Me(i.BLEND),_=!0),F!==Oh){if(F!==g||et!==b){if((f!==cs||M!==cs)&&(i.blendEquation(i.FUNC_ADD),f=cs,M=cs),et)switch(F){case Rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cl:i.blendFunc(i.ONE,i.ONE);break;case ll:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ll:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}S=null,A=null,k=null,L=null,D.set(0,0,0),V=0,g=F,b=et}return}Pe=Pe||fe,Ce=Ce||j,ht=ht||ae,(fe!==f||Pe!==M)&&(i.blendEquationSeparate(lt[fe],lt[Pe]),f=fe,M=Pe),(j!==S||ae!==A||Ce!==k||ht!==L)&&(i.blendFuncSeparate(xt[j],xt[ae],xt[Ce],xt[ht]),S=j,A=ae,k=Ce,L=ht),(Ft.equals(D)===!1||Yt!==V)&&(i.blendColor(Ft.r,Ft.g,Ft.b,Yt),D.copy(Ft),V=Yt),g=F,b=!1}function Rt(F,fe){F.side===In?He(i.CULL_FACE):Me(i.CULL_FACE);let j=F.side===hn;fe&&(j=!j),Fe(j),F.blending===Rs&&F.transparent===!1?z(Ji):z(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let ae=F.stencilWrite;a.setTest(ae),ae&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),St(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Me(i.SAMPLE_ALPHA_TO_COVERAGE):He(i.SAMPLE_ALPHA_TO_COVERAGE)}function Fe(F){E!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),E=F)}function ft(F){F!==Nh?(Me(i.CULL_FACE),F!==B&&(F===ol?i.cullFace(i.BACK):F===Fh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):He(i.CULL_FACE),B=F}function Ie(F){F!==Z&&(J&&i.lineWidth(F),Z=F)}function St(F,fe,j){F?(Me(i.POLYGON_OFFSET_FILL),($!==fe||re!==j)&&(i.polygonOffset(fe,j),$=fe,re=j)):He(i.POLYGON_OFFSET_FILL)}function Xe(F){F?Me(i.SCISSOR_TEST):He(i.SCISSOR_TEST)}function P(F){F===void 0&&(F=i.TEXTURE0+ue-1),Ee!==F&&(i.activeTexture(F),Ee=F)}function w(F,fe,j){j===void 0&&(Ee===null?j=i.TEXTURE0+ue-1:j=Ee);let ae=Te[j];ae===void 0&&(ae={type:void 0,texture:void 0},Te[j]=ae),(ae.type!==F||ae.texture!==fe)&&(Ee!==j&&(i.activeTexture(j),Ee=j),i.bindTexture(F,fe||ye[F]),ae.type=F,ae.texture=fe)}function W(){let F=Te[Ee];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Y(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ce(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function oe(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ze(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Se(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function De(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function gt(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function _e(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ke(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Q(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function pe(F){bt.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),bt.copy(F))}function ne(F){H.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),H.copy(F))}function Ue(F,fe){let j=l.get(fe);j===void 0&&(j=new WeakMap,l.set(fe,j));let ae=j.get(F);ae===void 0&&(ae=i.getUniformBlockIndex(fe,F.name),j.set(F,ae))}function we(F,fe){let ae=l.get(fe).get(F);c.get(fe)!==ae&&(i.uniformBlockBinding(fe,ae,F.__bindingPointIndex),c.set(fe,ae))}function it(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},Ee=null,Te={},h={},p=new WeakMap,m=[],u=null,_=!1,g=null,f=null,S=null,A=null,M=null,k=null,L=null,D=new mt(0,0,0),V=0,b=!1,E=null,B=null,Z=null,$=null,re=null,bt.set(0,0,i.canvas.width,i.canvas.height),H.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Me,disable:He,bindFramebuffer:We,drawBuffers:ve,useProgram:wt,setBlending:z,setMaterial:Rt,setFlipSided:Fe,setCullFace:ft,setLineWidth:Ie,setPolygonOffset:St,setScissorTest:Xe,activeTexture:P,bindTexture:w,unbindTexture:W,compressedTexImage2D:Y,compressedTexImage3D:ce,texImage2D:ke,texImage3D:Q,updateUBOMapping:Ue,uniformBlockBinding:we,texStorage2D:gt,texStorage3D:_e,texSubImage2D:oe,texSubImage3D:ze,compressedTexSubImage2D:Se,compressedTexSubImage3D:De,scissor:pe,viewport:ne,reset:it}}function Jv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ct,d=new WeakMap,h,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(P,w){return m?new OffscreenCanvas(P,w):Gr("canvas")}function _(P,w,W){let Y=1,ce=Xe(P);if((ce.width>W||ce.height>W)&&(Y=W/Math.max(ce.width,ce.height)),Y<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let oe=Math.floor(Y*ce.width),ze=Math.floor(Y*ce.height);h===void 0&&(h=u(oe,ze));let Se=w?u(oe,ze):h;return Se.width=oe,Se.height=ze,Se.getContext("2d").drawImage(P,0,0,oe,ze),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+oe+"x"+ze+")."),Se}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),P;return P}function g(P){return P.generateMipmaps}function f(P){i.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(P,w,W,Y,ce=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let oe=w;if(w===i.RED&&(W===i.FLOAT&&(oe=i.R32F),W===i.HALF_FLOAT&&(oe=i.R16F),W===i.UNSIGNED_BYTE&&(oe=i.R8)),w===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(oe=i.R8UI),W===i.UNSIGNED_SHORT&&(oe=i.R16UI),W===i.UNSIGNED_INT&&(oe=i.R32UI),W===i.BYTE&&(oe=i.R8I),W===i.SHORT&&(oe=i.R16I),W===i.INT&&(oe=i.R32I)),w===i.RG&&(W===i.FLOAT&&(oe=i.RG32F),W===i.HALF_FLOAT&&(oe=i.RG16F),W===i.UNSIGNED_BYTE&&(oe=i.RG8)),w===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(oe=i.RG8UI),W===i.UNSIGNED_SHORT&&(oe=i.RG16UI),W===i.UNSIGNED_INT&&(oe=i.RG32UI),W===i.BYTE&&(oe=i.RG8I),W===i.SHORT&&(oe=i.RG16I),W===i.INT&&(oe=i.RG32I)),w===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(oe=i.RGB8UI),W===i.UNSIGNED_SHORT&&(oe=i.RGB16UI),W===i.UNSIGNED_INT&&(oe=i.RGB32UI),W===i.BYTE&&(oe=i.RGB8I),W===i.SHORT&&(oe=i.RGB16I),W===i.INT&&(oe=i.RGB32I)),w===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(oe=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(oe=i.RGBA16UI),W===i.UNSIGNED_INT&&(oe=i.RGBA32UI),W===i.BYTE&&(oe=i.RGBA8I),W===i.SHORT&&(oe=i.RGBA16I),W===i.INT&&(oe=i.RGBA32I)),w===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(oe=i.RGB9_E5),w===i.RGBA){let ze=ce?Vr:Dt.getTransfer(Y);W===i.FLOAT&&(oe=i.RGBA32F),W===i.HALF_FLOAT&&(oe=i.RGBA16F),W===i.UNSIGNED_BYTE&&(oe=ze===Wt?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(oe=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(oe=i.RGB5_A1)}return(oe===i.R16F||oe===i.R32F||oe===i.RG16F||oe===i.RG32F||oe===i.RGBA16F||oe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function M(P,w){let W;return P?w===null||w===gs||w===Vs?W=i.DEPTH24_STENCIL8:w===ci?W=i.DEPTH32F_STENCIL8:w===wr&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===gs||w===Vs?W=i.DEPTH_COMPONENT24:w===ci?W=i.DEPTH_COMPONENT32F:w===wr&&(W=i.DEPTH_COMPONENT16),W}function k(P,w){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==ii&&P.minFilter!==_i?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function L(P){let w=P.target;w.removeEventListener("dispose",L),V(w),w.isVideoTexture&&d.delete(w)}function D(P){let w=P.target;w.removeEventListener("dispose",D),E(w)}function V(P){let w=n.get(P);if(w.__webglInit===void 0)return;let W=P.source,Y=p.get(W);if(Y){let ce=Y[w.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&b(P),Object.keys(Y).length===0&&p.delete(W)}n.remove(P)}function b(P){let w=n.get(P);i.deleteTexture(w.__webglTexture);let W=P.source,Y=p.get(W);delete Y[w.__cacheKey],o.memory.textures--}function E(P){let w=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(w.__webglFramebuffer[Y]))for(let ce=0;ce<w.__webglFramebuffer[Y].length;ce++)i.deleteFramebuffer(w.__webglFramebuffer[Y][ce]);else i.deleteFramebuffer(w.__webglFramebuffer[Y]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[Y])}else{if(Array.isArray(w.__webglFramebuffer))for(let Y=0;Y<w.__webglFramebuffer.length;Y++)i.deleteFramebuffer(w.__webglFramebuffer[Y]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Y=0;Y<w.__webglColorRenderbuffer.length;Y++)w.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[Y]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let W=P.textures;for(let Y=0,ce=W.length;Y<ce;Y++){let oe=n.get(W[Y]);oe.__webglTexture&&(i.deleteTexture(oe.__webglTexture),o.memory.textures--),n.remove(W[Y])}n.remove(P)}let B=0;function Z(){B=0}function $(){let P=B;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),B+=1,P}function re(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function ue(P,w){let W=n.get(P);if(P.isVideoTexture&&Ie(P),P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){let Y=P.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(W,P,w);return}}t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+w)}function J(P,w){let W=n.get(P);if(P.version>0&&W.__version!==P.version){H(W,P,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+w)}function ge(P,w){let W=n.get(P);if(P.version>0&&W.__version!==P.version){H(W,P,w);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+w)}function ee(P,w){let W=n.get(P);if(P.version>0&&W.__version!==P.version){K(W,P,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+w)}let Ee={[jo]:i.REPEAT,[as]:i.CLAMP_TO_EDGE,[Qo]:i.MIRRORED_REPEAT},Te={[ii]:i.NEAREST,[hd]:i.NEAREST_MIPMAP_NEAREST,[ro]:i.NEAREST_MIPMAP_LINEAR,[_i]:i.LINEAR,[La]:i.LINEAR_MIPMAP_NEAREST,[ms]:i.LINEAR_MIPMAP_LINEAR},$e={[pd]:i.NEVER,[_d]:i.ALWAYS,[md]:i.LESS,[wl]:i.LEQUAL,[gd]:i.EQUAL,[yd]:i.GEQUAL,[vd]:i.GREATER,[xd]:i.NOTEQUAL};function at(P,w){if(w.type===ci&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===_i||w.magFilter===La||w.magFilter===ro||w.magFilter===ms||w.minFilter===_i||w.minFilter===La||w.minFilter===ro||w.minFilter===ms)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Ee[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Ee[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Ee[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Te[w.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Te[w.minFilter]),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,$e[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===ii||w.minFilter!==ro&&w.minFilter!==ms||w.type===ci&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function bt(P,w){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",L));let Y=w.source,ce=p.get(Y);ce===void 0&&(ce={},p.set(Y,ce));let oe=re(w);if(oe!==P.__cacheKey){ce[oe]===void 0&&(ce[oe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ce[oe].usedTimes++;let ze=ce[P.__cacheKey];ze!==void 0&&(ce[P.__cacheKey].usedTimes--,ze.usedTimes===0&&b(w)),P.__cacheKey=oe,P.__webglTexture=ce[oe].texture}return W}function H(P,w,W){let Y=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Y=i.TEXTURE_3D);let ce=bt(P,w),oe=w.source;t.bindTexture(Y,P.__webglTexture,i.TEXTURE0+W);let ze=n.get(oe);if(oe.version!==ze.__version||ce===!0){t.activeTexture(i.TEXTURE0+W);let Se=Dt.getPrimaries(Dt.workingColorSpace),De=w.colorSpace===Ki?null:Dt.getPrimaries(w.colorSpace),gt=w.colorSpace===Ki||Se===De?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let _e=_(w.image,!1,s.maxTextureSize);_e=St(w,_e);let ke=r.convert(w.format,w.colorSpace),Q=r.convert(w.type),pe=A(w.internalFormat,ke,Q,w.colorSpace,w.isVideoTexture);at(Y,w);let ne,Ue=w.mipmaps,we=w.isVideoTexture!==!0,it=ze.__version===void 0||ce===!0,F=oe.dataReady,fe=k(w,_e);if(w.isDepthTexture)pe=M(w.format===Ps,w.type),it&&(we?t.texStorage2D(i.TEXTURE_2D,1,pe,_e.width,_e.height):t.texImage2D(i.TEXTURE_2D,0,pe,_e.width,_e.height,0,ke,Q,null));else if(w.isDataTexture)if(Ue.length>0){we&&it&&t.texStorage2D(i.TEXTURE_2D,fe,pe,Ue[0].width,Ue[0].height);for(let j=0,ae=Ue.length;j<ae;j++)ne=Ue[j],we?F&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,ne.width,ne.height,ke,Q,ne.data):t.texImage2D(i.TEXTURE_2D,j,pe,ne.width,ne.height,0,ke,Q,ne.data);w.generateMipmaps=!1}else we?(it&&t.texStorage2D(i.TEXTURE_2D,fe,pe,_e.width,_e.height),F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e.width,_e.height,ke,Q,_e.data)):t.texImage2D(i.TEXTURE_2D,0,pe,_e.width,_e.height,0,ke,Q,_e.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){we&&it&&t.texStorage3D(i.TEXTURE_2D_ARRAY,fe,pe,Ue[0].width,Ue[0].height,_e.depth);for(let j=0,ae=Ue.length;j<ae;j++)if(ne=Ue[j],w.format!==li)if(ke!==null)if(we){if(F)if(w.layerUpdates.size>0){let Pe=Pl(ne.width,ne.height,w.format,w.type);for(let Ce of w.layerUpdates){let ht=ne.data.subarray(Ce*Pe/ne.data.BYTES_PER_ELEMENT,(Ce+1)*Pe/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,Ce,ne.width,ne.height,1,ke,ht)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,ne.width,ne.height,_e.depth,ke,ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,pe,ne.width,ne.height,_e.depth,0,ne.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else we?F&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,ne.width,ne.height,_e.depth,ke,Q,ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,j,pe,ne.width,ne.height,_e.depth,0,ke,Q,ne.data)}else{we&&it&&t.texStorage2D(i.TEXTURE_2D,fe,pe,Ue[0].width,Ue[0].height);for(let j=0,ae=Ue.length;j<ae;j++)ne=Ue[j],w.format!==li?ke!==null?we?F&&t.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,ne.width,ne.height,ke,ne.data):t.compressedTexImage2D(i.TEXTURE_2D,j,pe,ne.width,ne.height,0,ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?F&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,ne.width,ne.height,ke,Q,ne.data):t.texImage2D(i.TEXTURE_2D,j,pe,ne.width,ne.height,0,ke,Q,ne.data)}else if(w.isDataArrayTexture)if(we){if(it&&t.texStorage3D(i.TEXTURE_2D_ARRAY,fe,pe,_e.width,_e.height,_e.depth),F)if(w.layerUpdates.size>0){let j=Pl(_e.width,_e.height,w.format,w.type);for(let ae of w.layerUpdates){let Pe=_e.data.subarray(ae*j/_e.data.BYTES_PER_ELEMENT,(ae+1)*j/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ae,_e.width,_e.height,1,ke,Q,Pe)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,ke,Q,_e.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,pe,_e.width,_e.height,_e.depth,0,ke,Q,_e.data);else if(w.isData3DTexture)we?(it&&t.texStorage3D(i.TEXTURE_3D,fe,pe,_e.width,_e.height,_e.depth),F&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,ke,Q,_e.data)):t.texImage3D(i.TEXTURE_3D,0,pe,_e.width,_e.height,_e.depth,0,ke,Q,_e.data);else if(w.isFramebufferTexture){if(it)if(we)t.texStorage2D(i.TEXTURE_2D,fe,pe,_e.width,_e.height);else{let j=_e.width,ae=_e.height;for(let Pe=0;Pe<fe;Pe++)t.texImage2D(i.TEXTURE_2D,Pe,pe,j,ae,0,ke,Q,null),j>>=1,ae>>=1}}else if(Ue.length>0){if(we&&it){let j=Xe(Ue[0]);t.texStorage2D(i.TEXTURE_2D,fe,pe,j.width,j.height)}for(let j=0,ae=Ue.length;j<ae;j++)ne=Ue[j],we?F&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,ke,Q,ne):t.texImage2D(i.TEXTURE_2D,j,pe,ke,Q,ne);w.generateMipmaps=!1}else if(we){if(it){let j=Xe(_e);t.texStorage2D(i.TEXTURE_2D,fe,pe,j.width,j.height)}F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ke,Q,_e)}else t.texImage2D(i.TEXTURE_2D,0,pe,ke,Q,_e);g(w)&&f(Y),ze.__version=oe.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function K(P,w,W){if(w.image.length!==6)return;let Y=bt(P,w),ce=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+W);let oe=n.get(ce);if(ce.version!==oe.__version||Y===!0){t.activeTexture(i.TEXTURE0+W);let ze=Dt.getPrimaries(Dt.workingColorSpace),Se=w.colorSpace===Ki?null:Dt.getPrimaries(w.colorSpace),De=w.colorSpace===Ki||ze===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let gt=w.isCompressedTexture||w.image[0].isCompressedTexture,_e=w.image[0]&&w.image[0].isDataTexture,ke=[];for(let ae=0;ae<6;ae++)!gt&&!_e?ke[ae]=_(w.image[ae],!0,s.maxCubemapSize):ke[ae]=_e?w.image[ae].image:w.image[ae],ke[ae]=St(w,ke[ae]);let Q=ke[0],pe=r.convert(w.format,w.colorSpace),ne=r.convert(w.type),Ue=A(w.internalFormat,pe,ne,w.colorSpace),we=w.isVideoTexture!==!0,it=oe.__version===void 0||Y===!0,F=ce.dataReady,fe=k(w,Q);at(i.TEXTURE_CUBE_MAP,w);let j;if(gt){we&&it&&t.texStorage2D(i.TEXTURE_CUBE_MAP,fe,Ue,Q.width,Q.height);for(let ae=0;ae<6;ae++){j=ke[ae].mipmaps;for(let Pe=0;Pe<j.length;Pe++){let Ce=j[Pe];w.format!==li?pe!==null?we?F&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Pe,0,0,Ce.width,Ce.height,pe,Ce.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Pe,Ue,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):we?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Pe,0,0,Ce.width,Ce.height,pe,ne,Ce.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Pe,Ue,Ce.width,Ce.height,0,pe,ne,Ce.data)}}}else{if(j=w.mipmaps,we&&it){j.length>0&&fe++;let ae=Xe(ke[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,fe,Ue,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(_e){we?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,ke[ae].width,ke[ae].height,pe,ne,ke[ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Ue,ke[ae].width,ke[ae].height,0,pe,ne,ke[ae].data);for(let Pe=0;Pe<j.length;Pe++){let ht=j[Pe].image[ae].image;we?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Pe+1,0,0,ht.width,ht.height,pe,ne,ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Pe+1,Ue,ht.width,ht.height,0,pe,ne,ht.data)}}else{we?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,pe,ne,ke[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Ue,pe,ne,ke[ae]);for(let Pe=0;Pe<j.length;Pe++){let Ce=j[Pe];we?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Pe+1,0,0,pe,ne,Ce.image[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Pe+1,Ue,pe,ne,Ce.image[ae])}}}g(w)&&f(i.TEXTURE_CUBE_MAP),oe.__version=ce.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function ye(P,w,W,Y,ce,oe){let ze=r.convert(W.format,W.colorSpace),Se=r.convert(W.type),De=A(W.internalFormat,ze,Se,W.colorSpace),gt=n.get(w),_e=n.get(W);if(_e.__renderTarget=w,!gt.__hasExternalTextures){let ke=Math.max(1,w.width>>oe),Q=Math.max(1,w.height>>oe);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,oe,De,ke,Q,w.depth,0,ze,Se,null):t.texImage2D(ce,oe,De,ke,Q,0,ze,Se,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),ft(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,ce,_e.__webglTexture,0,Fe(w)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,ce,_e.__webglTexture,oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Me(P,w,W){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer){let Y=w.depthTexture,ce=Y&&Y.isDepthTexture?Y.type:null,oe=M(w.stencilBuffer,ce),ze=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=Fe(w);ft(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se,oe,w.width,w.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se,oe,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,oe,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ze,i.RENDERBUFFER,P)}else{let Y=w.textures;for(let ce=0;ce<Y.length;ce++){let oe=Y[ce],ze=r.convert(oe.format,oe.colorSpace),Se=r.convert(oe.type),De=A(oe.internalFormat,ze,Se,oe.colorSpace),gt=Fe(w);W&&ft(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,De,w.width,w.height):ft(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt,De,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,De,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function He(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(w.depthTexture);Y.__renderTarget=w,(!Y.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),ue(w.depthTexture,0);let ce=Y.__webglTexture,oe=Fe(w);if(w.depthTexture.format===Cs)ft(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0);else if(w.depthTexture.format===Ps)ft(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function We(P){let w=n.get(P),W=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let Y=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Y){let ce=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Y.removeEventListener("dispose",ce)};Y.addEventListener("dispose",ce),w.__depthDisposeCallback=ce}w.__boundDepthTexture=Y}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");He(w.__webglFramebuffer,P)}else if(W){w.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[Y]),w.__webglDepthbuffer[Y]===void 0)w.__webglDepthbuffer[Y]=i.createRenderbuffer(),Me(w.__webglDepthbuffer[Y],P,!1);else{let ce=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=w.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,oe)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Me(w.__webglDepthbuffer,P,!1);else{let Y=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,ce)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(P,w,W){let Y=n.get(P);w!==void 0&&ye(Y.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&We(P)}function wt(P){let w=P.texture,W=n.get(P),Y=n.get(w);P.addEventListener("dispose",D);let ce=P.textures,oe=P.isWebGLCubeRenderTarget===!0,ze=ce.length>1;if(ze||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=w.version,o.memory.textures++),oe){W.__webglFramebuffer=[];for(let Se=0;Se<6;Se++)if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer[Se]=[];for(let De=0;De<w.mipmaps.length;De++)W.__webglFramebuffer[Se][De]=i.createFramebuffer()}else W.__webglFramebuffer[Se]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer=[];for(let Se=0;Se<w.mipmaps.length;Se++)W.__webglFramebuffer[Se]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(ze)for(let Se=0,De=ce.length;Se<De;Se++){let gt=n.get(ce[Se]);gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&ft(P)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Se=0;Se<ce.length;Se++){let De=ce[Se];W.__webglColorRenderbuffer[Se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[Se]);let gt=r.convert(De.format,De.colorSpace),_e=r.convert(De.type),ke=A(De.internalFormat,gt,_e,De.colorSpace,P.isXRRenderTarget===!0),Q=Fe(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,ke,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,W.__webglColorRenderbuffer[Se])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Me(W.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(oe){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),at(i.TEXTURE_CUBE_MAP,w);for(let Se=0;Se<6;Se++)if(w.mipmaps&&w.mipmaps.length>0)for(let De=0;De<w.mipmaps.length;De++)ye(W.__webglFramebuffer[Se][De],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,De);else ye(W.__webglFramebuffer[Se],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0);g(w)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ze){for(let Se=0,De=ce.length;Se<De;Se++){let gt=ce[Se],_e=n.get(gt);t.bindTexture(i.TEXTURE_2D,_e.__webglTexture),at(i.TEXTURE_2D,gt),ye(W.__webglFramebuffer,P,gt,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,0),g(gt)&&f(i.TEXTURE_2D)}t.unbindTexture()}else{let Se=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Se=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Se,Y.__webglTexture),at(Se,w),w.mipmaps&&w.mipmaps.length>0)for(let De=0;De<w.mipmaps.length;De++)ye(W.__webglFramebuffer[De],P,w,i.COLOR_ATTACHMENT0,Se,De);else ye(W.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,Se,0);g(w)&&f(Se),t.unbindTexture()}P.depthBuffer&&We(P)}function lt(P){let w=P.textures;for(let W=0,Y=w.length;W<Y;W++){let ce=w[W];if(g(ce)){let oe=S(P),ze=n.get(ce).__webglTexture;t.bindTexture(oe,ze),f(oe),t.unbindTexture()}}}let xt=[],z=[];function Rt(P){if(P.samples>0){if(ft(P)===!1){let w=P.textures,W=P.width,Y=P.height,ce=i.COLOR_BUFFER_BIT,oe=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ze=n.get(P),Se=w.length>1;if(Se)for(let De=0;De<w.length;De++)t.bindFramebuffer(i.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ze.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ze.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let De=0;De<w.length;De++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),Se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ze.__webglColorRenderbuffer[De]);let gt=n.get(w[De]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,gt,0)}i.blitFramebuffer(0,0,W,Y,0,0,W,Y,ce,i.NEAREST),c===!0&&(xt.length=0,z.length=0,xt.push(i.COLOR_ATTACHMENT0+De),P.depthBuffer&&P.resolveDepthBuffer===!1&&(xt.push(oe),z.push(oe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,z)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Se)for(let De=0;De<w.length;De++){t.bindFramebuffer(i.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,ze.__webglColorRenderbuffer[De]);let gt=n.get(w[De]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ze.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,gt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ze.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let w=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Fe(P){return Math.min(s.maxSamples,P.samples)}function ft(P){let w=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ie(P){let w=o.render.frame;d.get(P)!==w&&(d.set(P,w),P.update())}function St(P,w){let W=P.colorSpace,Y=P.format,ce=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==si&&W!==Ki&&(Dt.getTransfer(W)===Wt?(Y!==li||ce!==Pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),w}function Xe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=$,this.resetTextureUnits=Z,this.setTexture2D=ue,this.setTexture2DArray=J,this.setTexture3D=ge,this.setTextureCube=ee,this.rebindTextures=ve,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=lt,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=ft}function Kv(i,e){function t(n,s=Ki){let r,o=Dt.getTransfer(s);if(n===Pi)return i.UNSIGNED_BYTE;if(n===Ua)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ka)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ml)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===fl)return i.BYTE;if(n===pl)return i.SHORT;if(n===wr)return i.UNSIGNED_SHORT;if(n===Da)return i.INT;if(n===gs)return i.UNSIGNED_INT;if(n===ci)return i.FLOAT;if(n===Sr)return i.HALF_FLOAT;if(n===gl)return i.ALPHA;if(n===vl)return i.RGB;if(n===li)return i.RGBA;if(n===xl)return i.LUMINANCE;if(n===yl)return i.LUMINANCE_ALPHA;if(n===Cs)return i.DEPTH_COMPONENT;if(n===Ps)return i.DEPTH_STENCIL;if(n===_l)return i.RED;if(n===Na)return i.RED_INTEGER;if(n===bl)return i.RG;if(n===Fa)return i.RG_INTEGER;if(n===Oa)return i.RGBA_INTEGER;if(n===oo||n===ao||n===co||n===lo)if(o===Wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===oo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===oo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===lo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ba||n===za||n===Va||n===Ha)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ba)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===za)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ha)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ga||n===Wa||n===Xa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ga||n===Wa)return o===Wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xa)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===qa||n===Ya||n===$a||n===Za||n===Ja||n===Ka||n===ja||n===Qa||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qa)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ya)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$a)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Za)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ja)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ka)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ja)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qa)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ec)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tc)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nc)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ic)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sc)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rc)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ho||n===oc||n===ac)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ho)return o===Wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ac)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ml||n===cc||n===lc||n===hc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ho)return r.COMPRESSED_RED_RGTC1_EXT;if(n===cc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===lc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var jv={type:"move"},vo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,n),f=this._getHandJoint(l,_);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],p=d.position.distanceTo(h.position),m=.02,u=.005;l.inputState.pinching&&p>m+u?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=m-u&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(jv)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Sn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Qv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e0=`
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

}`,Wl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Kn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new jn({vertexShader:Qv,fragmentShader:e0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $t(new Si(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xl=class extends $i{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,d=null,h=null,p=null,m=null,u=null,_=new Wl,g=t.getContextAttributes(),f=null,S=null,A=[],M=[],k=new Ct,L=null,D=new wn;D.viewport=new Xt;let V=new wn;V.viewport=new Xt;let b=[D,V],E=new ba,B=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let K=A[H];return K===void 0&&(K=new vo,A[H]=K),K.getTargetRaySpace()},this.getControllerGrip=function(H){let K=A[H];return K===void 0&&(K=new vo,A[H]=K),K.getGripSpace()},this.getHand=function(H){let K=A[H];return K===void 0&&(K=new vo,A[H]=K),K.getHandSpace()};function $(H){let K=M.indexOf(H.inputSource);if(K===-1)return;let ye=A[K];ye!==void 0&&(ye.update(H.inputSource,H.frame,l||o),ye.dispatchEvent({type:H.type,data:H.inputSource}))}function re(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",re),s.removeEventListener("inputsourceschange",ue);for(let H=0;H<A.length;H++){let K=M[H];K!==null&&(M[H]=null,A[H].disconnect(K))}B=null,Z=null,_.reset(),e.setRenderTarget(f),m=null,p=null,h=null,s=null,S=null,bt.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(k.width,k.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return h},this.getFrame=function(){return u},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",re),s.addEventListener("inputsourceschange",ue),g.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(k),s.renderState.layers===void 0){let K={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,K),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new ri(m.framebufferWidth,m.framebufferHeight,{format:li,type:Pi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let K=null,ye=null,Me=null;g.depth&&(Me=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=g.stencil?Ps:Cs,ye=g.stencil?Vs:gs);let He={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};h=new XRWebGLBinding(s,t),p=h.createProjectionLayer(He),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),S=new ri(p.textureWidth,p.textureHeight,{format:li,type:Pi,depthTexture:new Kr(p.textureWidth,p.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),bt.setContext(s),bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ue(H){for(let K=0;K<H.removed.length;K++){let ye=H.removed[K],Me=M.indexOf(ye);Me>=0&&(M[Me]=null,A[Me].disconnect(ye))}for(let K=0;K<H.added.length;K++){let ye=H.added[K],Me=M.indexOf(ye);if(Me===-1){for(let We=0;We<A.length;We++)if(We>=M.length){M.push(ye),Me=We;break}else if(M[We]===null){M[We]=ye,Me=We;break}if(Me===-1)break}let He=A[Me];He&&He.connect(ye)}}let J=new X,ge=new X;function ee(H,K,ye){J.setFromMatrixPosition(K.matrixWorld),ge.setFromMatrixPosition(ye.matrixWorld);let Me=J.distanceTo(ge),He=K.projectionMatrix.elements,We=ye.projectionMatrix.elements,ve=He[14]/(He[10]-1),wt=He[14]/(He[10]+1),lt=(He[9]+1)/He[5],xt=(He[9]-1)/He[5],z=(He[8]-1)/He[0],Rt=(We[8]+1)/We[0],Fe=ve*z,ft=ve*Rt,Ie=Me/(-z+Rt),St=Ie*-z;if(K.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(St),H.translateZ(Ie),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),He[10]===-1)H.projectionMatrix.copy(K.projectionMatrix),H.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let Xe=ve+Ie,P=wt+Ie,w=Fe-St,W=ft+(Me-St),Y=lt*wt/P*Xe,ce=xt*wt/P*Xe;H.projectionMatrix.makePerspective(w,W,Y,ce,Xe,P),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function Ee(H,K){K===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(K.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let K=H.near,ye=H.far;_.texture!==null&&(_.depthNear>0&&(K=_.depthNear),_.depthFar>0&&(ye=_.depthFar)),E.near=V.near=D.near=K,E.far=V.far=D.far=ye,(B!==E.near||Z!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),B=E.near,Z=E.far),D.layers.mask=H.layers.mask|2,V.layers.mask=H.layers.mask|4,E.layers.mask=D.layers.mask|V.layers.mask;let Me=H.parent,He=E.cameras;Ee(E,Me);for(let We=0;We<He.length;We++)Ee(He[We],Me);He.length===2?ee(E,D,V):E.projectionMatrix.copy(D.projectionMatrix),Te(H,E,Me)};function Te(H,K,ye){ye===null?H.matrix.copy(K.matrixWorld):(H.matrix.copy(ye.matrixWorld),H.matrix.invert(),H.matrix.multiply(K.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(K.projectionMatrix),H.projectionMatrixInverse.copy(K.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=pr*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(p===null&&m===null))return c},this.setFoveation=function(H){c=H,p!==null&&(p.fixedFoveation=H),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=H)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(E)};let $e=null;function at(H,K){if(d=K.getViewerPose(l||o),u=K,d!==null){let ye=d.views;m!==null&&(e.setRenderTargetFramebuffer(S,m.framebuffer),e.setRenderTarget(S));let Me=!1;ye.length!==E.cameras.length&&(E.cameras.length=0,Me=!0);for(let We=0;We<ye.length;We++){let ve=ye[We],wt=null;if(m!==null)wt=m.getViewport(ve);else{let xt=h.getViewSubImage(p,ve);wt=xt.viewport,We===0&&(e.setRenderTargetTextures(S,xt.colorTexture,p.ignoreDepthValues?void 0:xt.depthStencilTexture),e.setRenderTarget(S))}let lt=b[We];lt===void 0&&(lt=new wn,lt.layers.enable(We),lt.viewport=new Xt,b[We]=lt),lt.matrix.fromArray(ve.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(ve.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(wt.x,wt.y,wt.width,wt.height),We===0&&(E.matrix.copy(lt.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),Me===!0&&E.cameras.push(lt)}let He=s.enabledFeatures;if(He&&He.includes("depth-sensing")){let We=h.getDepthInformation(ye[0]);We&&We.isValid&&We.texture&&_.init(e,We,s.renderState)}}for(let ye=0;ye<A.length;ye++){let Me=M[ye],He=A[ye];Me!==null&&He!==void 0&&He.update(Me,K,l||o)}$e&&$e(H,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),u=null}let bt=new Jd;bt.setAnimationLoop(at),this.setAnimationLoop=function(H){$e=H},this.dispose=function(){}}},qs=new Mi,t0=new Pt;function n0(i,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,Cl(i)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,S,A,M){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(g,f):f.isMeshToonMaterial?(r(g,f),h(g,f)):f.isMeshPhongMaterial?(r(g,f),d(g,f)):f.isMeshStandardMaterial?(r(g,f),p(g,f),f.isMeshPhysicalMaterial&&m(g,f,M)):f.isMeshMatcapMaterial?(r(g,f),u(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),_(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&a(g,f)):f.isPointsMaterial?c(g,f,S,A):f.isSpriteMaterial?l(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===hn&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===hn&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let S=e.get(f),A=S.envMap,M=S.envMapRotation;A&&(g.envMap.value=A,qs.copy(M),qs.x*=-1,qs.y*=-1,qs.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(qs.y*=-1,qs.z*=-1),g.envMapRotation.value.setFromMatrix4(t0.makeRotationFromEuler(qs)),g.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function a(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function c(g,f,S,A){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*S,g.scale.value=A*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function l(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function d(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function h(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function p(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function m(g,f,S){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===hn&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function u(g,f){f.matcap&&(g.matcap.value=f.matcap)}function _(g,f){let S=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function i0(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,A){let M=A.program;n.uniformBlockBinding(S,M)}function l(S,A){let M=s[S.id];M===void 0&&(u(S),M=d(S),s[S.id]=M,S.addEventListener("dispose",g));let k=A.program;n.updateUBOMapping(S,k);let L=e.render.frame;r[S.id]!==L&&(p(S),r[S.id]=L)}function d(S){let A=h();S.__bindingPointIndex=A;let M=i.createBuffer(),k=S.__size,L=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,k,L),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,M),M}function h(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(S){let A=s[S.id],M=S.uniforms,k=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let L=0,D=M.length;L<D;L++){let V=Array.isArray(M[L])?M[L]:[M[L]];for(let b=0,E=V.length;b<E;b++){let B=V[b];if(m(B,L,b,k)===!0){let Z=B.__offset,$=Array.isArray(B.value)?B.value:[B.value],re=0;for(let ue=0;ue<$.length;ue++){let J=$[ue],ge=_(J);typeof J=="number"||typeof J=="boolean"?(B.__data[0]=J,i.bufferSubData(i.UNIFORM_BUFFER,Z+re,B.__data)):J.isMatrix3?(B.__data[0]=J.elements[0],B.__data[1]=J.elements[1],B.__data[2]=J.elements[2],B.__data[3]=0,B.__data[4]=J.elements[3],B.__data[5]=J.elements[4],B.__data[6]=J.elements[5],B.__data[7]=0,B.__data[8]=J.elements[6],B.__data[9]=J.elements[7],B.__data[10]=J.elements[8],B.__data[11]=0):(J.toArray(B.__data,re),re+=ge.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Z,B.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(S,A,M,k){let L=S.value,D=A+"_"+M;if(k[D]===void 0)return typeof L=="number"||typeof L=="boolean"?k[D]=L:k[D]=L.clone(),!0;{let V=k[D];if(typeof L=="number"||typeof L=="boolean"){if(V!==L)return k[D]=L,!0}else if(V.equals(L)===!1)return V.copy(L),!0}return!1}function u(S){let A=S.uniforms,M=0,k=16;for(let D=0,V=A.length;D<V;D++){let b=Array.isArray(A[D])?A[D]:[A[D]];for(let E=0,B=b.length;E<B;E++){let Z=b[E],$=Array.isArray(Z.value)?Z.value:[Z.value];for(let re=0,ue=$.length;re<ue;re++){let J=$[re],ge=_(J),ee=M%k,Ee=ee%ge.boundary,Te=ee+Ee;M+=Ee,Te!==0&&k-Te<ge.storage&&(M+=k-Te),Z.__data=new Float32Array(ge.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=M,M+=ge.storage}}}let L=M%k;return L>0&&(M+=k-L),S.__size=M,S.__cache={},this}function _(S){let A={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(A.boundary=4,A.storage=4):S.isVector2?(A.boundary=8,A.storage=8):S.isVector3||S.isColor?(A.boundary=16,A.storage=12):S.isVector4?(A.boundary=16,A.storage=16):S.isMatrix3?(A.boundary=48,A.storage=48):S.isMatrix4?(A.boundary=64,A.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),A}function g(S){let A=S.target;A.removeEventListener("dispose",g);let M=o.indexOf(A.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function f(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}var Cr=class{constructor(e={}){let{canvas:t=bd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let u=new Uint32Array(4),_=new Int32Array(4),g=null,f=null,S=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Cn,this.toneMapping=Qn,this.toneMappingExposure=1;let M=this,k=!1,L=0,D=0,V=null,b=-1,E=null,B=new Xt,Z=new Xt,$=null,re=new mt(0),ue=0,J=t.width,ge=t.height,ee=1,Ee=null,Te=null,$e=new Xt(0,0,J,ge),at=new Xt(0,0,J,ge),bt=!1,H=new xr,K=!1,ye=!1,Me=new Pt,He=new Pt,We=new X,ve=new Xt,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function xt(){return V===null?ee:1}let z=n;function Rt(T,G){return t.getContext(T,G)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ma}`),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),z===null){let G="webgl2";if(z=Rt(G,T),z===null)throw Rt(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Fe,ft,Ie,St,Xe,P,w,W,Y,ce,oe,ze,Se,De,gt,_e,ke,Q,pe,ne,Ue,we,it,F;function fe(){Fe=new _g(z),Fe.init(),we=new Kv(z,Fe),ft=new pg(z,Fe,e,we),Ie=new Zv(z,Fe),ft.reverseDepthBuffer&&p&&Ie.buffers.depth.setReversed(!0),St=new wg(z),Xe=new Nv,P=new Jv(z,Fe,Ie,Xe,ft,we,St),w=new gg(M),W=new yg(M),Y=new If(z),it=new ug(z,Y),ce=new bg(z,Y,St,it),oe=new Eg(z,ce,Y,St),pe=new Sg(z,ft,P),_e=new mg(Xe),ze=new kv(M,w,W,Fe,ft,it,_e),Se=new n0(M,Xe),De=new Ov,gt=new Wv(Fe),Q=new dg(M,w,W,Ie,oe,m,c),ke=new Yv(M,oe,ft),F=new i0(z,St,ft,Ie),ne=new fg(z,Fe,St),Ue=new Mg(z,Fe,St),St.programs=ze.programs,M.capabilities=ft,M.extensions=Fe,M.properties=Xe,M.renderLists=De,M.shadowMap=ke,M.state=Ie,M.info=St}fe();let j=new Xl(M,z);this.xr=j,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let T=Fe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Fe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(T){T!==void 0&&(ee=T,this.setSize(J,ge,!1))},this.getSize=function(T){return T.set(J,ge)},this.setSize=function(T,G,v=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=T,ge=G,t.width=Math.floor(T*ee),t.height=Math.floor(G*ee),v===!0&&(t.style.width=T+"px",t.style.height=G+"px"),this.setViewport(0,0,T,G)},this.getDrawingBufferSize=function(T){return T.set(J*ee,ge*ee).floor()},this.setDrawingBufferSize=function(T,G,v){J=T,ge=G,ee=v,t.width=Math.floor(T*v),t.height=Math.floor(G*v),this.setViewport(0,0,T,G)},this.getCurrentViewport=function(T){return T.copy(B)},this.getViewport=function(T){return T.copy($e)},this.setViewport=function(T,G,v,C){T.isVector4?$e.set(T.x,T.y,T.z,T.w):$e.set(T,G,v,C),Ie.viewport(B.copy($e).multiplyScalar(ee).round())},this.getScissor=function(T){return T.copy(at)},this.setScissor=function(T,G,v,C){T.isVector4?at.set(T.x,T.y,T.z,T.w):at.set(T,G,v,C),Ie.scissor(Z.copy(at).multiplyScalar(ee).round())},this.getScissorTest=function(){return bt},this.setScissorTest=function(T){Ie.setScissorTest(bt=T)},this.setOpaqueSort=function(T){Ee=T},this.setTransparentSort=function(T){Te=T},this.getClearColor=function(T){return T.copy(Q.getClearColor())},this.setClearColor=function(){Q.setClearColor.apply(Q,arguments)},this.getClearAlpha=function(){return Q.getClearAlpha()},this.setClearAlpha=function(){Q.setClearAlpha.apply(Q,arguments)},this.clear=function(T=!0,G=!0,v=!0){let C=0;if(T){let I=!1;if(V!==null){let q=V.texture.format;I=q===Oa||q===Fa||q===Na}if(I){let q=V.texture.type,de=q===Pi||q===gs||q===wr||q===Vs||q===Ua||q===ka,be=Q.getClearColor(),Le=Q.getClearAlpha(),qe=be.r,je=be.g,tt=be.b;de?(u[0]=qe,u[1]=je,u[2]=tt,u[3]=Le,z.clearBufferuiv(z.COLOR,0,u)):(_[0]=qe,_[1]=je,_[2]=tt,_[3]=Le,z.clearBufferiv(z.COLOR,0,_))}else C|=z.COLOR_BUFFER_BIT}G&&(C|=z.DEPTH_BUFFER_BIT),v&&(C|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(C)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),Q.dispose(),De.dispose(),gt.dispose(),Xe.dispose(),w.dispose(),W.dispose(),oe.dispose(),it.dispose(),F.dispose(),ze.dispose(),j.dispose(),j.removeEventListener("sessionstart",Ei),j.removeEventListener("sessionend",hi),En.stop()};function ae(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),k=!0}function Pe(){console.log("THREE.WebGLRenderer: Context Restored."),k=!1;let T=St.autoReset,G=ke.enabled,v=ke.autoUpdate,C=ke.needsUpdate,I=ke.type;fe(),St.autoReset=T,ke.enabled=G,ke.autoUpdate=v,ke.needsUpdate=C,ke.type=I}function Ce(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ht(T){let G=T.target;G.removeEventListener("dispose",ht),Ft(G)}function Ft(T){Yt(T),Xe.remove(T)}function Yt(T){let G=Xe.get(T).programs;G!==void 0&&(G.forEach(function(v){ze.releaseProgram(v)}),T.isShaderMaterial&&ze.releaseShaderCache(T))}this.renderBufferDirect=function(T,G,v,C,I,q){G===null&&(G=wt);let de=I.isMesh&&I.matrixWorld.determinant()<0,be=_n(T,G,v,C,I);Ie.setMaterial(C,de);let Le=v.index,qe=1;if(C.wireframe===!0){if(Le=ce.getWireframeAttribute(v),Le===void 0)return;qe=2}let je=v.drawRange,tt=v.attributes.position,ct=je.start*qe,Tt=(je.start+je.count)*qe;q!==null&&(ct=Math.max(ct,q.start*qe),Tt=Math.min(Tt,(q.start+q.count)*qe)),Le!==null?(ct=Math.max(ct,0),Tt=Math.min(Tt,Le.count)):tt!=null&&(ct=Math.max(ct,0),Tt=Math.min(Tt,tt.count));let Vt=Tt-ct;if(Vt<0||Vt===1/0)return;it.setup(I,C,be,v,Le);let Ot,pt=ne;if(Le!==null&&(Ot=Y.get(Le),pt=Ue,pt.setIndex(Ot)),I.isMesh)C.wireframe===!0?(Ie.setLineWidth(C.wireframeLinewidth*xt()),pt.setMode(z.LINES)):pt.setMode(z.TRIANGLES);else if(I.isLine){let nt=C.linewidth;nt===void 0&&(nt=1),Ie.setLineWidth(nt*xt()),I.isLineSegments?pt.setMode(z.LINES):I.isLineLoop?pt.setMode(z.LINE_LOOP):pt.setMode(z.LINE_STRIP)}else I.isPoints?pt.setMode(z.POINTS):I.isSprite&&pt.setMode(z.TRIANGLES);if(I.isBatchedMesh)if(I._multiDrawInstances!==null)pt.renderMultiDrawInstances(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount,I._multiDrawInstances);else if(Fe.get("WEBGL_multi_draw"))pt.renderMultiDraw(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount);else{let nt=I._multiDrawStarts,Ut=I._multiDrawCounts,st=I._multiDrawCount,kn=Le?Y.get(Le).bytesPerElement:1,Zt=Xe.get(C).currentProgram.getUniforms();for(let Ht=0;Ht<st;Ht++)Zt.setValue(z,"_gl_DrawID",Ht),pt.render(nt[Ht]/kn,Ut[Ht])}else if(I.isInstancedMesh)pt.renderInstances(ct,Vt,I.count);else if(v.isInstancedBufferGeometry){let nt=v._maxInstanceCount!==void 0?v._maxInstanceCount:1/0,Ut=Math.min(v.instanceCount,nt);pt.renderInstances(ct,Vt,Ut)}else pt.render(ct,Vt)};function et(T,G,v){T.transparent===!0&&T.side===In&&T.forceSinglePass===!1?(T.side=hn,T.needsUpdate=!0,Lt(T,G,v),T.side=Jn,T.needsUpdate=!0,Lt(T,G,v),T.side=In):Lt(T,G,v)}this.compile=function(T,G,v=null){v===null&&(v=T),f=gt.get(v),f.init(G),A.push(f),v.traverseVisible(function(I){I.isLight&&I.layers.test(G.layers)&&(f.pushLight(I),I.castShadow&&f.pushShadow(I))}),T!==v&&T.traverseVisible(function(I){I.isLight&&I.layers.test(G.layers)&&(f.pushLight(I),I.castShadow&&f.pushShadow(I))}),f.setupLights();let C=new Set;return T.traverse(function(I){if(!(I.isMesh||I.isPoints||I.isLine||I.isSprite))return;let q=I.material;if(q)if(Array.isArray(q))for(let de=0;de<q.length;de++){let be=q[de];et(be,v,I),C.add(be)}else et(q,v,I),C.add(q)}),A.pop(),f=null,C},this.compileAsync=function(T,G,v=null){let C=this.compile(T,G,v);return new Promise(I=>{function q(){if(C.forEach(function(de){Xe.get(de).currentProgram.isReady()&&C.delete(de)}),C.size===0){I(T);return}setTimeout(q,10)}Fe.get("KHR_parallel_shader_compile")!==null?q():setTimeout(q,10)})};let yn=null;function dn(T){yn&&yn(T)}function Ei(){En.stop()}function hi(){En.start()}let En=new Jd;En.setAnimationLoop(dn),typeof self<"u"&&En.setContext(self),this.setAnimationLoop=function(T){yn=T,j.setAnimationLoop(T),T===null?En.stop():En.start()},j.addEventListener("sessionstart",Ei),j.addEventListener("sessionend",hi),this.render=function(T,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(G),G=j.getCamera()),T.isScene===!0&&T.onBeforeRender(M,T,G,V),f=gt.get(T,A.length),f.init(G),A.push(f),He.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),H.setFromProjectionMatrix(He),ye=this.localClippingEnabled,K=_e.init(this.clippingPlanes,ye),g=De.get(T,S.length),g.init(),S.push(g),j.enabled===!0&&j.isPresenting===!0){let q=M.xr.getDepthSensingMesh();q!==null&&Tn(q,G,-1/0,M.sortObjects)}Tn(T,G,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(Ee,Te),lt=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,lt&&Q.addToRenderList(g,T),this.info.render.frame++,K===!0&&_e.beginShadows();let v=f.state.shadowsArray;ke.render(v,T,G),K===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset();let C=g.opaque,I=g.transmissive;if(f.setupLights(),G.isArrayCamera){let q=G.cameras;if(I.length>0)for(let de=0,be=q.length;de<be;de++){let Le=q[de];rn(C,I,T,Le)}lt&&Q.render(T);for(let de=0,be=q.length;de<be;de++){let Le=q[de];sn(g,T,Le,Le.viewport)}}else I.length>0&&rn(C,I,T,G),lt&&Q.render(T),sn(g,T,G);V!==null&&(P.updateMultisampleRenderTarget(V),P.updateRenderTargetMipmap(V)),T.isScene===!0&&T.onAfterRender(M,T,G),it.resetDefaultState(),b=-1,E=null,A.pop(),A.length>0?(f=A[A.length-1],K===!0&&_e.setGlobalState(M.clippingPlanes,f.state.camera)):f=null,S.pop(),S.length>0?g=S[S.length-1]:g=null};function Tn(T,G,v,C){if(T.visible===!1)return;if(T.layers.test(G.layers)){if(T.isGroup)v=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(G);else if(T.isLight)f.pushLight(T),T.castShadow&&f.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||H.intersectsSprite(T)){C&&ve.setFromMatrixPosition(T.matrixWorld).applyMatrix4(He);let de=oe.update(T),be=T.material;be.visible&&g.push(T,de,be,v,ve.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||H.intersectsObject(T))){let de=oe.update(T),be=T.material;if(C&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ve.copy(T.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),ve.copy(de.boundingSphere.center)),ve.applyMatrix4(T.matrixWorld).applyMatrix4(He)),Array.isArray(be)){let Le=de.groups;for(let qe=0,je=Le.length;qe<je;qe++){let tt=Le[qe],ct=be[tt.materialIndex];ct&&ct.visible&&g.push(T,de,ct,v,ve.z,tt)}}else be.visible&&g.push(T,de,be,v,ve.z,null)}}let q=T.children;for(let de=0,be=q.length;de<be;de++)Tn(q[de],G,v,C)}function sn(T,G,v,C){let I=T.opaque,q=T.transmissive,de=T.transparent;f.setupLightsView(v),K===!0&&_e.setGlobalState(M.clippingPlanes,v),C&&Ie.viewport(B.copy(C)),I.length>0&&un(I,G,v),q.length>0&&un(q,G,v),de.length>0&&un(de,G,v),Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function rn(T,G,v,C){if((v.isScene===!0?v.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[C.id]===void 0&&(f.state.transmissionRenderTarget[C.id]=new ri(1,1,{generateMipmaps:!0,type:Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float")?Sr:Pi,minFilter:ms,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Dt.workingColorSpace}));let q=f.state.transmissionRenderTarget[C.id],de=C.viewport||B;q.setSize(de.z,de.w);let be=M.getRenderTarget();M.setRenderTarget(q),M.getClearColor(re),ue=M.getClearAlpha(),ue<1&&M.setClearColor(16777215,.5),M.clear(),lt&&Q.render(v);let Le=M.toneMapping;M.toneMapping=Qn;let qe=C.viewport;if(C.viewport!==void 0&&(C.viewport=void 0),f.setupLightsView(C),K===!0&&_e.setGlobalState(M.clippingPlanes,C),un(T,v,C),P.updateMultisampleRenderTarget(q),P.updateRenderTargetMipmap(q),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let tt=0,ct=G.length;tt<ct;tt++){let Tt=G[tt],Vt=Tt.object,Ot=Tt.geometry,pt=Tt.material,nt=Tt.group;if(pt.side===In&&Vt.layers.test(C.layers)){let Ut=pt.side;pt.side=hn,pt.needsUpdate=!0,di(Vt,v,C,Ot,pt,nt),pt.side=Ut,pt.needsUpdate=!0,je=!0}}je===!0&&(P.updateMultisampleRenderTarget(q),P.updateRenderTargetMipmap(q))}M.setRenderTarget(be),M.setClearColor(re,ue),qe!==void 0&&(C.viewport=qe),M.toneMapping=Le}function un(T,G,v){let C=G.isScene===!0?G.overrideMaterial:null;for(let I=0,q=T.length;I<q;I++){let de=T[I],be=de.object,Le=de.geometry,qe=C===null?de.material:C,je=de.group;be.layers.test(v.layers)&&di(be,G,v,Le,qe,je)}}function di(T,G,v,C,I,q){T.onBeforeRender(M,G,v,C,I,q),T.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),I.onBeforeRender(M,G,v,C,T,q),I.transparent===!0&&I.side===In&&I.forceSinglePass===!1?(I.side=hn,I.needsUpdate=!0,M.renderBufferDirect(v,G,C,I,T,q),I.side=Jn,I.needsUpdate=!0,M.renderBufferDirect(v,G,C,I,T,q),I.side=In):M.renderBufferDirect(v,G,C,I,T,q),T.onAfterRender(M,G,v,C,I,q)}function Lt(T,G,v){G.isScene!==!0&&(G=wt);let C=Xe.get(T),I=f.state.lights,q=f.state.shadowsArray,de=I.state.version,be=ze.getParameters(T,I.state,q,G,v),Le=ze.getProgramCacheKey(be),qe=C.programs;C.environment=T.isMeshStandardMaterial?G.environment:null,C.fog=G.fog,C.envMap=(T.isMeshStandardMaterial?W:w).get(T.envMap||C.environment),C.envMapRotation=C.environment!==null&&T.envMap===null?G.environmentRotation:T.envMapRotation,qe===void 0&&(T.addEventListener("dispose",ht),qe=new Map,C.programs=qe);let je=qe.get(Le);if(je!==void 0){if(C.currentProgram===je&&C.lightsStateVersion===de)return Xn(T,be),je}else be.uniforms=ze.getUniforms(T),T.onBeforeCompile(be,M),je=ze.acquireProgram(be,Le),qe.set(Le,je),C.uniforms=be.uniforms;let tt=C.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(tt.clippingPlanes=_e.uniform),Xn(T,be),C.needsLights=qn(T),C.lightsStateVersion=de,C.needsLights&&(tt.ambientLightColor.value=I.state.ambient,tt.lightProbe.value=I.state.probe,tt.directionalLights.value=I.state.directional,tt.directionalLightShadows.value=I.state.directionalShadow,tt.spotLights.value=I.state.spot,tt.spotLightShadows.value=I.state.spotShadow,tt.rectAreaLights.value=I.state.rectArea,tt.ltc_1.value=I.state.rectAreaLTC1,tt.ltc_2.value=I.state.rectAreaLTC2,tt.pointLights.value=I.state.point,tt.pointLightShadows.value=I.state.pointShadow,tt.hemisphereLights.value=I.state.hemi,tt.directionalShadowMap.value=I.state.directionalShadowMap,tt.directionalShadowMatrix.value=I.state.directionalShadowMatrix,tt.spotShadowMap.value=I.state.spotShadowMap,tt.spotLightMatrix.value=I.state.spotLightMatrix,tt.spotLightMap.value=I.state.spotLightMap,tt.pointShadowMap.value=I.state.pointShadowMap,tt.pointShadowMatrix.value=I.state.pointShadowMatrix),C.currentProgram=je,C.uniformsList=null,je}function zt(T){if(T.uniformsList===null){let G=T.currentProgram.getUniforms();T.uniformsList=Ar.seqWithValue(G.seq,T.uniforms)}return T.uniformsList}function Xn(T,G){let v=Xe.get(T);v.outputColorSpace=G.outputColorSpace,v.batching=G.batching,v.batchingColor=G.batchingColor,v.instancing=G.instancing,v.instancingColor=G.instancingColor,v.instancingMorph=G.instancingMorph,v.skinning=G.skinning,v.morphTargets=G.morphTargets,v.morphNormals=G.morphNormals,v.morphColors=G.morphColors,v.morphTargetsCount=G.morphTargetsCount,v.numClippingPlanes=G.numClippingPlanes,v.numIntersection=G.numClipIntersection,v.vertexAlphas=G.vertexAlphas,v.vertexTangents=G.vertexTangents,v.toneMapping=G.toneMapping}function _n(T,G,v,C,I){G.isScene!==!0&&(G=wt),P.resetTextureUnits();let q=G.fog,de=C.isMeshStandardMaterial?G.environment:null,be=V===null?M.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:si,Le=(C.isMeshStandardMaterial?W:w).get(C.envMap||de),qe=C.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,je=!!v.attributes.tangent&&(!!C.normalMap||C.anisotropy>0),tt=!!v.morphAttributes.position,ct=!!v.morphAttributes.normal,Tt=!!v.morphAttributes.color,Vt=Qn;C.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Vt=M.toneMapping);let Ot=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,pt=Ot!==void 0?Ot.length:0,nt=Xe.get(C),Ut=f.state.lights;if(K===!0&&(ye===!0||T!==E)){let Jt=T===E&&C.id===b;_e.setState(C,T,Jt)}let st=!1;C.version===nt.__version?(nt.needsLights&&nt.lightsStateVersion!==Ut.state.version||nt.outputColorSpace!==be||I.isBatchedMesh&&nt.batching===!1||!I.isBatchedMesh&&nt.batching===!0||I.isBatchedMesh&&nt.batchingColor===!0&&I.colorTexture===null||I.isBatchedMesh&&nt.batchingColor===!1&&I.colorTexture!==null||I.isInstancedMesh&&nt.instancing===!1||!I.isInstancedMesh&&nt.instancing===!0||I.isSkinnedMesh&&nt.skinning===!1||!I.isSkinnedMesh&&nt.skinning===!0||I.isInstancedMesh&&nt.instancingColor===!0&&I.instanceColor===null||I.isInstancedMesh&&nt.instancingColor===!1&&I.instanceColor!==null||I.isInstancedMesh&&nt.instancingMorph===!0&&I.morphTexture===null||I.isInstancedMesh&&nt.instancingMorph===!1&&I.morphTexture!==null||nt.envMap!==Le||C.fog===!0&&nt.fog!==q||nt.numClippingPlanes!==void 0&&(nt.numClippingPlanes!==_e.numPlanes||nt.numIntersection!==_e.numIntersection)||nt.vertexAlphas!==qe||nt.vertexTangents!==je||nt.morphTargets!==tt||nt.morphNormals!==ct||nt.morphColors!==Tt||nt.toneMapping!==Vt||nt.morphTargetsCount!==pt)&&(st=!0):(st=!0,nt.__version=C.version);let kn=nt.currentProgram;st===!0&&(kn=Lt(C,G,I));let Zt=!1,Ht=!1,Yn=!1,Nt=kn.getUniforms(),on=nt.uniforms;if(Ie.useProgram(kn.program)&&(Zt=!0,Ht=!0,Yn=!0),C.id!==b&&(b=C.id,Ht=!0),Zt||E!==T){Ie.buffers.depth.getReversed()?(Me.copy(T.projectionMatrix),wd(Me),Sd(Me),Nt.setValue(z,"projectionMatrix",Me)):Nt.setValue(z,"projectionMatrix",T.projectionMatrix),Nt.setValue(z,"viewMatrix",T.matrixWorldInverse);let an=Nt.map.cameraPosition;an!==void 0&&an.setValue(z,We.setFromMatrixPosition(T.matrixWorld)),ft.logarithmicDepthBuffer&&Nt.setValue(z,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(C.isMeshPhongMaterial||C.isMeshToonMaterial||C.isMeshLambertMaterial||C.isMeshBasicMaterial||C.isMeshStandardMaterial||C.isShaderMaterial)&&Nt.setValue(z,"isOrthographic",T.isOrthographicCamera===!0),E!==T&&(E=T,Ht=!0,Yn=!0)}if(I.isSkinnedMesh){Nt.setOptional(z,I,"bindMatrix"),Nt.setOptional(z,I,"bindMatrixInverse");let Jt=I.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),Nt.setValue(z,"boneTexture",Jt.boneTexture,P))}I.isBatchedMesh&&(Nt.setOptional(z,I,"batchingTexture"),Nt.setValue(z,"batchingTexture",I._matricesTexture,P),Nt.setOptional(z,I,"batchingIdTexture"),Nt.setValue(z,"batchingIdTexture",I._indirectTexture,P),Nt.setOptional(z,I,"batchingColorTexture"),I._colorsTexture!==null&&Nt.setValue(z,"batchingColorTexture",I._colorsTexture,P));let bn=v.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&pe.update(I,v,kn),(Ht||nt.receiveShadow!==I.receiveShadow)&&(nt.receiveShadow=I.receiveShadow,Nt.setValue(z,"receiveShadow",I.receiveShadow)),C.isMeshGouraudMaterial&&C.envMap!==null&&(on.envMap.value=Le,on.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),C.isMeshStandardMaterial&&C.envMap===null&&G.environment!==null&&(on.envMapIntensity.value=G.environmentIntensity),Ht&&(Nt.setValue(z,"toneMappingExposure",M.toneMappingExposure),nt.needsLights&&ui(on,Yn),q&&C.fog===!0&&Se.refreshFogUniforms(on,q),Se.refreshMaterialUniforms(on,C,ee,ge,f.state.transmissionRenderTarget[T.id]),Ar.upload(z,zt(nt),on,P)),C.isShaderMaterial&&C.uniformsNeedUpdate===!0&&(Ar.upload(z,zt(nt),on,P),C.uniformsNeedUpdate=!1),C.isSpriteMaterial&&Nt.setValue(z,"center",I.center),Nt.setValue(z,"modelViewMatrix",I.modelViewMatrix),Nt.setValue(z,"normalMatrix",I.normalMatrix),Nt.setValue(z,"modelMatrix",I.matrixWorld),C.isShaderMaterial||C.isRawShaderMaterial){let Jt=C.uniformsGroups;for(let an=0,ei=Jt.length;an<ei;an++){let ti=Jt[an];F.update(ti,kn),F.bind(ti,kn)}}return kn}function ui(T,G){T.ambientLightColor.needsUpdate=G,T.lightProbe.needsUpdate=G,T.directionalLights.needsUpdate=G,T.directionalLightShadows.needsUpdate=G,T.pointLights.needsUpdate=G,T.pointLightShadows.needsUpdate=G,T.spotLights.needsUpdate=G,T.spotLightShadows.needsUpdate=G,T.rectAreaLights.needsUpdate=G,T.hemisphereLights.needsUpdate=G}function qn(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(T,G,v){Xe.get(T.texture).__webglTexture=G,Xe.get(T.depthTexture).__webglTexture=v;let C=Xe.get(T);C.__hasExternalTextures=!0,C.__autoAllocateDepthBuffer=v===void 0,C.__autoAllocateDepthBuffer||Fe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),C.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,G){let v=Xe.get(T);v.__webglFramebuffer=G,v.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(T,G=0,v=0){V=T,L=G,D=v;let C=!0,I=null,q=!1,de=!1;if(T){let Le=Xe.get(T);if(Le.__useDefaultFramebuffer!==void 0)Ie.bindFramebuffer(z.FRAMEBUFFER,null),C=!1;else if(Le.__webglFramebuffer===void 0)P.setupRenderTarget(T);else if(Le.__hasExternalTextures)P.rebindTextures(T,Xe.get(T.texture).__webglTexture,Xe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let tt=T.depthTexture;if(Le.__boundDepthTexture!==tt){if(tt!==null&&Xe.has(tt)&&(T.width!==tt.image.width||T.height!==tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(T)}}let qe=T.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(de=!0);let je=Xe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(je[G])?I=je[G][v]:I=je[G],q=!0):T.samples>0&&P.useMultisampledRTT(T)===!1?I=Xe.get(T).__webglMultisampledFramebuffer:Array.isArray(je)?I=je[v]:I=je,B.copy(T.viewport),Z.copy(T.scissor),$=T.scissorTest}else B.copy($e).multiplyScalar(ee).floor(),Z.copy(at).multiplyScalar(ee).floor(),$=bt;if(Ie.bindFramebuffer(z.FRAMEBUFFER,I)&&C&&Ie.drawBuffers(T,I),Ie.viewport(B),Ie.scissor(Z),Ie.setScissorTest($),q){let Le=Xe.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+G,Le.__webglTexture,v)}else if(de){let Le=Xe.get(T.texture),qe=G||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Le.__webglTexture,v||0,qe)}b=-1},this.readRenderTargetPixels=function(T,G,v,C,I,q,de){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Xe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&de!==void 0&&(be=be[de]),be){Ie.bindFramebuffer(z.FRAMEBUFFER,be);try{let Le=T.texture,qe=Le.format,je=Le.type;if(!ft.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ft.textureTypeReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=T.width-C&&v>=0&&v<=T.height-I&&z.readPixels(G,v,C,I,we.convert(qe),we.convert(je),q)}finally{let Le=V!==null?Xe.get(V).__webglFramebuffer:null;Ie.bindFramebuffer(z.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(T,G,v,C,I,q,de){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Xe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&de!==void 0&&(be=be[de]),be){let Le=T.texture,qe=Le.format,je=Le.type;if(!ft.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ft.textureTypeReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=T.width-C&&v>=0&&v<=T.height-I){Ie.bindFramebuffer(z.FRAMEBUFFER,be);let tt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,tt),z.bufferData(z.PIXEL_PACK_BUFFER,q.byteLength,z.STREAM_READ),z.readPixels(G,v,C,I,we.convert(qe),we.convert(je),0);let ct=V!==null?Xe.get(V).__webglFramebuffer:null;Ie.bindFramebuffer(z.FRAMEBUFFER,ct);let Tt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Md(z,Tt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,tt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,q),z.deleteBuffer(tt),z.deleteSync(Tt),q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,G=null,v=0){T.isTexture!==!0&&(Gs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,T=arguments[1]);let C=Math.pow(2,-v),I=Math.floor(T.image.width*C),q=Math.floor(T.image.height*C),de=G!==null?G.x:0,be=G!==null?G.y:0;P.setTexture2D(T,0),z.copyTexSubImage2D(z.TEXTURE_2D,v,0,0,de,be,I,q),Ie.unbindTexture()};let Ti=z.createFramebuffer(),fn=z.createFramebuffer();this.copyTextureToTexture=function(T,G,v=null,C=null,I=0,q=null){T.isTexture!==!0&&(Gs("WebGLRenderer: copyTextureToTexture function signature has changed."),C=arguments[0]||null,T=arguments[1],G=arguments[2],q=arguments[3]||0,v=null),q===null&&(I!==0?(Gs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),q=I,I=0):q=0);let de,be,Le,qe,je,tt,ct,Tt,Vt,Ot=T.isCompressedTexture?T.mipmaps[q]:T.image;if(v!==null)de=v.max.x-v.min.x,be=v.max.y-v.min.y,Le=v.isBox3?v.max.z-v.min.z:1,qe=v.min.x,je=v.min.y,tt=v.isBox3?v.min.z:0;else{let bn=Math.pow(2,-I);de=Math.floor(Ot.width*bn),be=Math.floor(Ot.height*bn),T.isDataArrayTexture?Le=Ot.depth:T.isData3DTexture?Le=Math.floor(Ot.depth*bn):Le=1,qe=0,je=0,tt=0}C!==null?(ct=C.x,Tt=C.y,Vt=C.z):(ct=0,Tt=0,Vt=0);let pt=we.convert(G.format),nt=we.convert(G.type),Ut;G.isData3DTexture?(P.setTexture3D(G,0),Ut=z.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(P.setTexture2DArray(G,0),Ut=z.TEXTURE_2D_ARRAY):(P.setTexture2D(G,0),Ut=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,G.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,G.unpackAlignment);let st=z.getParameter(z.UNPACK_ROW_LENGTH),kn=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Zt=z.getParameter(z.UNPACK_SKIP_PIXELS),Ht=z.getParameter(z.UNPACK_SKIP_ROWS),Yn=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Ot.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ot.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,qe),z.pixelStorei(z.UNPACK_SKIP_ROWS,je),z.pixelStorei(z.UNPACK_SKIP_IMAGES,tt);let Nt=T.isDataArrayTexture||T.isData3DTexture,on=G.isDataArrayTexture||G.isData3DTexture;if(T.isDepthTexture){let bn=Xe.get(T),Jt=Xe.get(G),an=Xe.get(bn.__renderTarget),ei=Xe.get(Jt.__renderTarget);Ie.bindFramebuffer(z.READ_FRAMEBUFFER,an.__webglFramebuffer),Ie.bindFramebuffer(z.DRAW_FRAMEBUFFER,ei.__webglFramebuffer);for(let ti=0;ti<Le;ti++)Nt&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Xe.get(T).__webglTexture,I,tt+ti),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Xe.get(G).__webglTexture,q,Vt+ti)),z.blitFramebuffer(qe,je,de,be,ct,Tt,de,be,z.DEPTH_BUFFER_BIT,z.NEAREST);Ie.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(I!==0||T.isRenderTargetTexture||Xe.has(T)){let bn=Xe.get(T),Jt=Xe.get(G);Ie.bindFramebuffer(z.READ_FRAMEBUFFER,Ti),Ie.bindFramebuffer(z.DRAW_FRAMEBUFFER,fn);for(let an=0;an<Le;an++)Nt?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,bn.__webglTexture,I,tt+an):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,bn.__webglTexture,I),on?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Jt.__webglTexture,q,Vt+an):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Jt.__webglTexture,q),I!==0?z.blitFramebuffer(qe,je,de,be,ct,Tt,de,be,z.COLOR_BUFFER_BIT,z.NEAREST):on?z.copyTexSubImage3D(Ut,q,ct,Tt,Vt+an,qe,je,de,be):z.copyTexSubImage2D(Ut,q,ct,Tt,qe,je,de,be);Ie.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else on?T.isDataTexture||T.isData3DTexture?z.texSubImage3D(Ut,q,ct,Tt,Vt,de,be,Le,pt,nt,Ot.data):G.isCompressedArrayTexture?z.compressedTexSubImage3D(Ut,q,ct,Tt,Vt,de,be,Le,pt,Ot.data):z.texSubImage3D(Ut,q,ct,Tt,Vt,de,be,Le,pt,nt,Ot):T.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,q,ct,Tt,de,be,pt,nt,Ot.data):T.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,q,ct,Tt,Ot.width,Ot.height,pt,Ot.data):z.texSubImage2D(z.TEXTURE_2D,q,ct,Tt,de,be,pt,nt,Ot);z.pixelStorei(z.UNPACK_ROW_LENGTH,st),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,kn),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Zt),z.pixelStorei(z.UNPACK_SKIP_ROWS,Ht),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Yn),q===0&&G.generateMipmaps&&z.generateMipmap(Ut),Ie.unbindTexture()},this.copyTextureToTexture3D=function(T,G,v=null,C=null,I=0){return T.isTexture!==!0&&(Gs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),v=arguments[0]||null,C=arguments[1]||null,T=arguments[2],G=arguments[3],I=arguments[4]||0),Gs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,G,v,C,I)},this.initRenderTarget=function(T){Xe.get(T).__webglFramebuffer===void 0&&P.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?P.setTextureCube(T,0):T.isData3DTexture?P.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?P.setTexture2DArray(T,0):P.setTexture2D(T,0),Ie.unbindTexture()},this.resetState=function(){L=0,D=0,V=null,Ie.reset(),it.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Dt._getUnpackColorSpace()}};var tu=new pn,gc=new X,Li=class extends no{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new jt(e,3)),this.setAttribute("uv",new jt(t,2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new ps(t,6,1);return this.setAttribute("instanceStart",new wi(n,3,0)),this.setAttribute("instanceEnd",new wi(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new ps(t,6,1);return this.setAttribute("instanceColorStart",new wi(n,3,0)),this.setAttribute("instanceColorEnd",new wi(n,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new jr(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pn);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),tu.setFromBufferAttribute(t),this.boundingBox.union(tu))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)gc.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(gc)),gc.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(gc));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}};Ne.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Ct(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Vn.line={uniforms:mo.merge([Ne.common,Ne.fog,Ne.line]),vertexShader:`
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
		`};var xs=class extends jn{constructor(e){super({type:"LineMaterial",uniforms:mo.clone(Vn.line.uniforms),vertexShader:Vn.line.vertexShader,fragmentShader:Vn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var Yl=new Xt,nu=new X,iu=new X,Pn=new Xt,Ln=new Xt,Di=new Xt,$l=new X,Zl=new Pt,Dn=new io,su=new X,vc=new pn,xc=new bi,Ui=new Xt,ki,Zs;function ru(i,e,t){return Ui.set(0,0,-e,1).applyMatrix4(i.projectionMatrix),Ui.multiplyScalar(1/Ui.w),Ui.x=Zs/t.width,Ui.y=Zs/t.height,Ui.applyMatrix4(i.projectionMatrixInverse),Ui.multiplyScalar(1/Ui.w),Math.abs(Math.max(Ui.x,Ui.y))}function s0(i,e){let t=i.matrixWorld,n=i.geometry,s=n.attributes.instanceStart,r=n.attributes.instanceEnd,o=Math.min(n.instanceCount,s.count);for(let a=0,c=o;a<c;a++){Dn.start.fromBufferAttribute(s,a),Dn.end.fromBufferAttribute(r,a),Dn.applyMatrix4(t);let l=new X,d=new X;ki.distanceSqToSegment(Dn.start,Dn.end,d,l),d.distanceTo(l)<Zs*.5&&e.push({point:d,pointOnLine:l,distance:ki.origin.distanceTo(d),object:i,face:null,faceIndex:a,uv:null,uv1:null})}}function r0(i,e,t){let n=e.projectionMatrix,r=i.material.resolution,o=i.matrixWorld,a=i.geometry,c=a.attributes.instanceStart,l=a.attributes.instanceEnd,d=Math.min(a.instanceCount,c.count),h=-e.near;ki.at(1,Di),Di.w=1,Di.applyMatrix4(e.matrixWorldInverse),Di.applyMatrix4(n),Di.multiplyScalar(1/Di.w),Di.x*=r.x/2,Di.y*=r.y/2,Di.z=0,$l.copy(Di),Zl.multiplyMatrices(e.matrixWorldInverse,o);for(let p=0,m=d;p<m;p++){if(Pn.fromBufferAttribute(c,p),Ln.fromBufferAttribute(l,p),Pn.w=1,Ln.w=1,Pn.applyMatrix4(Zl),Ln.applyMatrix4(Zl),Pn.z>h&&Ln.z>h)continue;if(Pn.z>h){let A=Pn.z-Ln.z,M=(Pn.z-h)/A;Pn.lerp(Ln,M)}else if(Ln.z>h){let A=Ln.z-Pn.z,M=(Ln.z-h)/A;Ln.lerp(Pn,M)}Pn.applyMatrix4(n),Ln.applyMatrix4(n),Pn.multiplyScalar(1/Pn.w),Ln.multiplyScalar(1/Ln.w),Pn.x*=r.x/2,Pn.y*=r.y/2,Ln.x*=r.x/2,Ln.y*=r.y/2,Dn.start.copy(Pn),Dn.start.z=0,Dn.end.copy(Ln),Dn.end.z=0;let _=Dn.closestPointToPointParameter($l,!0);Dn.at(_,su);let g=Tl.lerp(Pn.z,Ln.z,_),f=g>=-1&&g<=1,S=$l.distanceTo(su)<Zs*.5;if(f&&S){Dn.start.fromBufferAttribute(c,p),Dn.end.fromBufferAttribute(l,p),Dn.start.applyMatrix4(o),Dn.end.applyMatrix4(o);let A=new X,M=new X;ki.distanceSqToSegment(Dn.start,Dn.end,M,A),t.push({point:M,pointOnLine:A,distance:ki.origin.distanceTo(M),object:i,face:null,faceIndex:p,uv:null,uv1:null})}}}var ji=class extends $t{constructor(e=new Li,t=new xs({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,s=new Float32Array(2*t.count);for(let o=0,a=0,c=t.count;o<c;o++,a+=2)nu.fromBufferAttribute(t,o),iu.fromBufferAttribute(n,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+nu.distanceTo(iu);let r=new ps(s,2,1);return e.setAttribute("instanceDistanceStart",new wi(r,1,0)),e.setAttribute("instanceDistanceEnd",new wi(r,1,1)),this}raycast(e,t){let n=this.material.worldUnits,s=e.camera;s===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;ki=e.ray;let o=this.matrixWorld,a=this.geometry,c=this.material;Zs=c.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),xc.copy(a.boundingSphere).applyMatrix4(o);let l;if(n)l=Zs*.5;else{let h=Math.max(s.near,xc.distanceToPoint(ki.origin));l=ru(s,h,c.resolution)}if(xc.radius+=l,ki.intersectsSphere(xc)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),vc.copy(a.boundingBox).applyMatrix4(o);let d;if(n)d=Zs*.5;else{let h=Math.max(s.near,vc.distanceToPoint(ki.origin));d=ru(s,h,c.resolution)}vc.expandByScalar(d),ki.intersectsBox(vc)!==!1&&(n?s0(this,t):r0(this,s,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(Yl),this.material.uniforms.resolution.value.set(Yl.z,Yl.w))}};var lu=180/Math.PI,Js=1e-4,ou=i=>i.kind==="face"&&(i.type==="c"||i.type==="k"||i.type==="t")||i.kind==="edge"&&i.type==="c"?{o:i.o,d:i.d}:null,Kl=i=>i.kind==="point"?i.p:i.kind==="face"&&i.type==="s"||i.kind==="edge"&&i.type==="c"?i.o:null,yo=i=>i.kind==="face"&&(i.type==="c"||i.type==="s")||i.kind==="edge"&&i.type==="c"?i.r:i.kind==="point"?0:null,au=i=>i.kind==="face"&&i.type==="p"?{o:i.o,n:i.n}:null,cu=i=>i.kind==="edge"&&i.type==="l"?{o:i.a,d:i.b.clone().sub(i.a).normalize()}:null;function _c(i,e){let t=i.o.clone().sub(e.o),n=new X().crossVectors(i.d,e.d),s=n.length();return s<Js?t.sub(i.d.clone().multiplyScalar(t.dot(i.d))).length():Math.abs(t.dot(n))/s}var o0=(i,e)=>{let t=i.clone().sub(e.o);return t.sub(e.d.clone().multiplyScalar(t.dot(e.d))).length()},yc=(i,e)=>Math.acos(Math.min(1,Math.abs(i.dot(e))))*lu;function jl(i,e,t){let n=1/0,s=-1/0,r=i.pts;if(!r||!r.length){let a=(Kl(i)||t).clone().sub(t).dot(e);return[a,a]}for(let o=0;o<r.length;o+=3){let a=(r[o]-t.x)*e.x+(r[o+1]-t.y)*e.y+(r[o+2]-t.z)*e.z;a<n&&(n=a),a>s&&(s=a)}return[n,s]}function hu(i,e){let t=i.length/3,n=e.length/3,s=Math.max(1,Math.ceil(Math.sqrt(t*n/4e6))),r=1/0,o=0,a=0;for(let d=0;d<t;d+=s){let h=i[3*d],p=i[3*d+1],m=i[3*d+2];for(let u=0;u<n;u+=s){let _=e[3*u]-h,g=e[3*u+1]-p,f=e[3*u+2]-m,S=_*_+g*g+f*f;S<r&&(r=S,o=d,a=u)}}let c=new X(i[3*o],i[3*o+1],i[3*o+2]),l=new X(e[3*a],e[3*a+1],e[3*a+2]);return{d:Math.sqrt(r),p:c,q:l,approx:s>1}}var a0={p:"Plane",c:"Cylinder",k:"Cone",s:"Sphere",t:"Torus",o:"Surface",l:"Line",a:"Arc"};function bc(i){if(i.kind==="part")return"Part";if(i.kind==="point")return"Point";if(i.kind==="edge")return i.type==="c"?Math.abs(i.length-2*Math.PI*i.r)<.001*i.r?"Circle":"Arc":i.type==="l"?"Line":"Edge";let e=a0[i.type]||"Face";return(i.type==="c"||i.type==="k"||i.type==="s")&&i.inner?e+" (hole)":e}function c0(i){let e=[];if(i.kind==="part")return i.volume&&e.push(["Volume",i.volume,"\xB3"]),i.area&&e.push(["Surface area",i.area,"\xB2"]),i.size&&e.push(["Size",i.size.map(t=>t.toFixed(2)).join(" \xD7 "),""]),e;if(i.kind==="point")return[["x",i.p.x,""],["y",i.p.y,""],["z",i.p.z,""]];if(i.kind==="edge"){if(i.type==="c"){let t=Math.abs(i.length-2*Math.PI*i.r)<.001*i.r;e.push(["Diameter",2*i.r],["Radius",i.r]),t||e.push(["Arc length",i.length])}else e.push(["Length",i.length]);return e}if(i.type==="c"&&e.push(["Diameter",2*i.r]),i.type==="s"&&e.push(["Diameter",2*i.r]),i.type==="k"&&e.push(["Half-angle",i.half*lu,"\xB0"]),i.type==="t"&&e.push(["Major radius",i.R],["Minor radius",i.r]),e.push(["Area",i.area,"\xB2"]),i.type==="c"&&i.pts){let[t,n]=jl(i,i.d,i.o);e.push(["Length along axis",n-t])}return e}function l0(i,e,t,n){let s=_c(t,n),r=yo(i),o=yo(e),a,c=s+r+o;s>=r+o?a=s-r-o:s<=Math.abs(r-o)?a=Math.abs(r-o)-s:a=0;let[l,d]=jl(i,t.d,t.o),[h,p]=jl(e,t.d,t.o),m=Math.max(0,h-d,l-p),u=Math.max(Math.abs(p-l),Math.abs(d-h)),_=[["Centre distance",s]];return m>1e-6&&_.push(["Axial gap",m]),_.unshift(["Minimum distance",Math.hypot(a,m)]),_.push(["Maximum distance",Math.hypot(c,u)]),_}function h0(i,e){let t=au(i),n=au(e),s=ou(i),r=ou(e),o=cu(i),a=cu(e),c=Kl(i),l=Kl(e);if(t&&n)return Math.abs(t.n.dot(n.n))>1-Js?[["Distance",Math.abs(n.o.clone().sub(t.o).dot(t.n))]]:[["Angle",yc(t.n,n.n),"\xB0"],...xo(i,e)];let d=t||n,h=t?r||a:s||o,p=t?e:i;if(d&&h){let g=Math.abs(h.d.dot(d.n));if(g<Js){let f=Math.abs(h.o.clone().sub(d.o).dot(d.n)),S=yo(p);return S?[["Minimum distance",Math.max(0,f-S)],["Centre distance",f],["Maximum distance",f+S]]:[["Distance",f]]}return g>1-Js&&p.kind==="edge"&&p.type==="c"?[["Distance",Math.abs(p.o.clone().sub(d.o).dot(d.n))]]:[["Angle",90-yc(h.d,d.n),"\xB0"],...xo(i,e)]}if(s&&r)return Math.abs(s.d.dot(r.d))>1-Js?l0(i,e,s,r):[["Angle between axes",yc(s.d,r.d),"\xB0"],["Axis distance",_c(s,r)],...xo(i,e)];let m=g=>g.kind==="point"?g.p:null,u=m(i),_=m(e);if(u&&(r||a)||_&&(s||o)){let g=u||_,f=u?r||a:s||o,S=u?e:i,A=o0(g,f),M=yo(S);return M?[["Minimum distance",Math.abs(A-M)],["Distance to axis",A],["Maximum distance",A+M]]:[["Distance",A]]}if(u&&n||_&&t){let g=u||_,f=t||n;return[["Distance",Math.abs(g.clone().sub(f.o).dot(f.n))]]}if(o&&a)return Math.abs(o.d.dot(a.d))>1-Js?[["Distance",_c(o,a)]]:[["Angle",yc(o.d,a.d),"\xB0"],...xo(i,e)];if(o&&r||a&&s){let g=o||a,f=s||r;if(Math.abs(g.d.dot(f.d))>1-Js){let S=s?i:e,A=_c(g,f);return[["Minimum distance",Math.max(0,A-yo(S))],["Distance to axis",A]]}}if(c&&l){let g=[["Centre distance",c.distanceTo(l)]],f=l.clone().sub(c);return g.push(["\u0394x",f.x],["\u0394y",f.y],["\u0394z",f.z]),g}return xo(i,e)}function xo(i,e){if(!i.pts||!e.pts)return[];let t=hu(i.pts,e.pts),n=t.q.clone().sub(t.p);return[["Minimum distance"+(t.approx?" (approx.)":""),t.d],["\u0394x",n.x],["\u0394y",n.y],["\u0394z",n.z]]}function Ql(i){if(!i.length)return{rows:[]};if(i.length===1)return{rows:c0(i[0])};if(i.length===2){let s=h0(i[0],i[1]),r=null,[o,a]=i;if(o.kind==="point"&&a.kind==="point"){r=[o.p,a.p];let c=a.p.clone().sub(o.p);return{rows:[["Distance",c.length()],["\u0394x",c.x],["\u0394y",c.y],["\u0394z",c.z]],line:r}}if(s.some(c=>/^Minimum/.test(c[0]))&&o.pts&&a.pts){let c=hu(o.pts,a.pts);c.d>1e-6&&(r=[c.p,c.q])}return{rows:s,line:r}}let e=i.filter(s=>s.kind==="face"),t=i.filter(s=>s.kind==="edge"),n=[];return e.length&&n.push([`Total area (${e.length} faces)`,e.reduce((s,r)=>s+r.area,0),"\xB2"]),t.length&&n.push([`Total length (${t.length} edges)`,t.reduce((s,r)=>s+r.length,0)]),{rows:n}}function du(i,e){let t=0,n=0,s=[1/0,1/0,1/0],r=[-1/0,-1/0,-1/0];for(let o=0;o<i.length;o+=3)for(let a=0;a<3;a++)s[a]=Math.min(s[a],i[o+a]),r[a]=Math.max(r[a],i[o+a]);for(let o=0;o<e.length;o+=3){let a=e[o]*3,c=e[o+1]*3,l=e[o+2]*3,d=i[a],h=i[a+1],p=i[a+2],m=i[c],u=i[c+1],_=i[c+2],g=i[l],f=i[l+1],S=i[l+2];t+=(d*(u*S-_*f)-h*(m*S-_*g)+p*(m*f-u*g))/6;let A=m-d,M=u-h,k=_-p,L=g-d,D=f-h,V=S-p;n+=Math.hypot(M*V-k*D,k*L-A*V,A*D-M*L)/2}return{volume:Math.abs(t),area:n,size:[0,1,2].map(o=>r[o]-s[o])}}var rt=X,Ks=Math.PI,Mc=30*Ks/180;function d0(i,e){let t=e.length/3,n=i.length/3,s=new Float32Array(t*3),r=new Float32Array(t*3),o=Math.cos(35*Ks/180);for(let f=0;f<t;f++){let S=e[3*f]*3,A=e[3*f+1]*3,M=e[3*f+2]*3,k=i[A]-i[S],L=i[A+1]-i[S+1],D=i[A+2]-i[S+2],V=i[M]-i[S],b=i[M+1]-i[S+1],E=i[M+2]-i[S+2],B=L*E-D*b,Z=D*V-k*E,$=k*b-L*V,re=Math.hypot(B,Z,$)||1;s[3*f]=B,s[3*f+1]=Z,s[3*f+2]=$,r[3*f]=B/re,r[3*f+1]=Z/re,r[3*f+2]=$/re}let a=new Uint32Array(n+1);for(let f=0;f<e.length;f++)a[e[f]+1]++;for(let f=0;f<n;f++)a[f+1]+=a[f];let c=a.slice(0,n),l=new Uint32Array(e.length);for(let f=0;f<e.length;f++)l[c[e[f]]++]=f;let d=new Uint32Array(e.length),h=[],p=[],m=new Float32Array(Math.max(9,n*3*1.5)|0),u=new Float32Array(m.length),_=0;for(let f=0;f<n;f++){h.length=0,p.length=0;let S=_;for(let A=a[f];A<a[f+1];A++){let M=l[A],k=M/3|0,L=0;for(;L<h.length;L++){let D=h[L];if(r[3*k]*r[3*D]+r[3*k+1]*r[3*D+1]+r[3*k+2]*r[3*D+2]>=o)break}L===h.length&&(h.push(k),p.push(0,0,0)),p[3*L]+=s[3*k],p[3*L+1]+=s[3*k+1],p[3*L+2]+=s[3*k+2],d[M]=S+L}if((_+h.length)*3>m.length){let A=M=>{let k=new Float32Array(M.length*2);return k.set(M),k};m=A(m),u=A(u)}for(let A=0;A<h.length;A++){let M=p[3*A],k=p[3*A+1],L=p[3*A+2],D=Math.hypot(M,k,L)||1,V=3*_++;m[V]=i[3*f],m[V+1]=i[3*f+1],m[V+2]=i[3*f+2],u[V]=M/D,u[V+1]=k/D,u[V+2]=L/D}}let g=new mn;return g.setAttribute("position",new tn(m.slice(0,3*_),3)),g.setAttribute("normal",new tn(u.slice(0,3*_),3)),g.setIndex(new tn(_>65535?d:Uint16Array.from(d),1)),g.computeBoundingSphere(),g}function _o(i){return new Li().setPositions(i)}var uu=new Li;function fu(i){return i._g?i._g:i._g=i.meshes.map(e=>{let t=e.edges?_o(e.edges):null,n=()=>t||(t=(()=>{let s=new mn;return s.setAttribute("position",new tn(e.pos,3)),s.setIndex(new tn(e.idx,1)),e.crease=new Ds(s,30).attributes.position.array,_o(e.crease)})());return{geom:d0(e.pos,e.idx),edgesOf:n,soft:e.soft?_o(e.soft):null}})}function wc(i){if(i._faces)return i._faces;let e=i.idx.length/3,t=new Int32Array(e);if(i.faces)return i.faces.forEach((h,p)=>t.fill(p,h.t0,h.t0+h.n)),i._faces={list:i.faces,tri:t,cad:!0};let n=i.pos,s=i.idx,r=new Float32Array(e*3),o=new Float32Array(e);for(let h=0;h<e;h++){let p=s[3*h]*3,m=s[3*h+1]*3,u=s[3*h+2]*3,_=n[m]-n[p],g=n[m+1]-n[p+1],f=n[m+2]-n[p+2],S=n[u]-n[p],A=n[u+1]-n[p+1],M=n[u+2]-n[p+2],k=g*M-f*A,L=f*S-_*M,D=_*A-g*S,V=Math.hypot(k,L,D)||1;r[3*h]=k/V,r[3*h+1]=L/V,r[3*h+2]=D/V,o[h]=V/2}let a=new Map;for(let h=0;h<e;h++)for(let p=0;p<3;p++){let m=s[3*h+p],u=s[3*h+(p+1)%3],_=m<u?m*4294967296+u:u*4294967296+m,g=a.get(_);g?g.push(h):a.set(_,[h])}t.fill(-1);let c=[],l=Math.cos(30*Ks/180),d=[];for(let h=0;h<e;h++){if(t[h]>=0)continue;let p=c.length,m=[],u=!0,_=0;for(t[h]=p,d.push(h);d.length;){let f=d.pop();m.push(f),_+=o[f],r[3*f]*r[3*h]+r[3*f+1]*r[3*h+1]+r[3*f+2]*r[3*h+2]<.99995&&(u=!1);for(let S=0;S<3;S++){let A=s[3*f+S],M=s[3*f+(S+1)%3],k=A<M?A*4294967296+M:M*4294967296+A;for(let L of a.get(k))t[L]<0&&r[3*f]*r[3*L]+r[3*f+1]*r[3*L+1]+r[3*f+2]*r[3*L+2]>=l&&(t[L]=p,d.push(L))}}let g=s[3*h]*3;c.push(u?{tris:Uint32Array.from(m),type:"p",size:_,v:[n[g],n[g+1],n[g+2],r[3*h],r[3*h+1],r[3*h+2]]}:{tris:Uint32Array.from(m),type:"o",size:_,v:[]})}return i._faces={list:c,tri:t,cad:!1}}function pu(i,e){if(i.tris)for(let t of i.tris)e(t);else for(let t=i.t0;t<i.t0+i.n;t++)e(t)}var mu={steel:["#a9aeb3",1,.3],stainless:["#c2c6ca",1,.25],aluminium:["#c4c8cd",.95,.42],aluminum:["#c4c8cd",.95,.42],anodized:[null,.6,.45],brass:["#c9a85a",1,.3],copper:["#c47a48",1,.3],chrome:["#d9dde0",1,.12],iron:["#6d7176",1,.5],plastic:[null,0,.55],rubber:[null,0,.9],pcb:[null,0,.42],glass:["#e8f0f4",0,.05]},u0=[[/bearing|\bballs?\b|\broller/i,"chrome"],[/magnet/i,"steel"],[/screw|bolt|\bnut\b|washer|dowel|\bpins?\b|stud|shaft|spring|\bkey\b/i,"steel"],[/pcb|board|chip|connector|capacitor/i,"pcb"],[/copper|coil|wire/i,"copper"],[/brass/i,"brass"],[/rubber|o-?ring|tyre|tire|belt/i,"rubber"],[/print|pla\b|petg|nylon|pa11|pa12|abs\b|plastic|cover/i,"plastic"],[/housing|plate|bracket|carrier|frame|extrusion|profile|hub|flange|body/i,"aluminium"]],f0=i=>mu[i.mat]||mu[(u0.find(e=>e[0].test(i.n.split(/[:,(]/)[0]))||[])[1]]||[null,.15,.5];function eh(i,e={}){Dt.enabled=!1;let t=new Cr({antialias:!0,stencil:!0,alpha:!1});t.setPixelRatio(Math.min(window.devicePixelRatio||1,e.maxPixelRatio||2)),t.outputColorSpace=si,t.localClippingEnabled=!0;let n=t.domElement;n.tabIndex=0,n.style.display="block",n.style.width=n.style.height="100%",n.style.outline="none",n.style.touchAction="none",i.insertBefore(n,i.firstChild);let s=new ls,r=new wn(30,1,.1,5e3),o=new Zi(-1,1,1,-1,.1,5e3),a=r,c={hemi:.5*Ks,sun:.85*Ks,fill:.25*Ks},l=new Fs(16777215,5593696,c.hemi),d=new fs(16777215,c.sun),h=new fs(14674175,c.fill);s.add(l,d,d.target,h,h.target),t.shadowMap.type=br,d.shadow.mapSize.set(2048,2048),d.shadow.bias=-4e-4,d.shadow.normalBias=.04;let p=new Wn(new rt(0,0,-1),1e9),m=new Sn,u=new Sn,_=new Sn;s.add(m,u,_);let g=y=>new hs(Object.assign({metalness:.15,roughness:.42,side:In,clippingPlanes:[p],polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1},y)),f=()=>t.getPixelRatio(),S={value:0},A={value:0},M={value:0},k=y=>{let U=new xs(Object.assign({color:0,linewidth:1,transparent:!0,depthWrite:!1,clippingPlanes:[p]},y));return U.onBeforeCompile=N=>{Object.assign(N.uniforms,{lineBias:S,lineK:A,lineHi:M}),N.vertexShader=`uniform float lineBias, lineK, lineHi;
`+N.vertexShader.replace("vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );","vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 ); start.z += min(lineHi, lineBias - lineK * start.z); end.z += min(lineHi, lineBias - lineK * end.z);")},U},L=k({transparent:!1}),D=k({transparent:!1}),V=[L,D],b=g({color:3126106}),E=g({color:14696506,transparent:!0,opacity:.3,depthWrite:!1}),B=(y,U)=>new oi({depthWrite:!1,depthTest:!1,colorWrite:!1,stencilWrite:!0,stencilFunc:Ls,side:y,clippingPlanes:[p],stencilFail:U,stencilZFail:U,stencilZPass:U}),Z=B(hn,uo),$=B(Jn,fo),re=new Si(1,1),ue=k({transparent:!1,depthWrite:!0,clippingPlanes:[]});V.push(ue);let J=new ji(new Li,ue);J.renderOrder=1e7,J.frustumCulled=!1,J.visible=!1,s.add(J);let ge=new Sn;s.add(ge);let ee=(y,U)=>g({color:y,emissive:y,emissiveIntensity:.35,transparent:!0,opacity:U,depthWrite:!1,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),Ee=ee(15764480,.85),Te=ee(16101441,.45),$e=ee(16761963,.32),at=k({color:15227148,transparent:!1}),bt=k({color:16097024,transparent:!1});V.push(at,bt);let H={edges:e.edges!==!1,tangent:e.tangent===!0,photo:!1,ortho:!1,explode:0,axis:"off",normal:new rt(1,0,0),at:0,flip:!1,preset:-1},K={target:new rt,dist:100,q:new zn,R:50,C:new rt},ye=new pn,Me=new rt,He=[],We=null,ve=[],wt=null,lt=!0,xt=[-1,1],z=!1,Rt={},Fe=(y,U)=>(Rt[y]||[]).forEach(N=>N(U)),ft=()=>{lt=!0,Fe("change")};function Ie(){let y=getComputedStyle(i),U=(N,te)=>y.getPropertyValue(N).trim()||te;s.background=new mt(e.background||U("--cv-view","#dfe3e8")),L.color.set(U("--cv-edge","#2b3033")),D.color.set(U("--cv-soft-edge","#9aa3a8")),ue.color.set(U("--cv-cut","#000000")),lt=!0}Ie();let St=null;function Xe(){let y=new ls,U=new Us(100,32,16),N=U.attributes.position,te=[];for(let Ae=0;Ae<N.count;Ae++){let Qe=.5+.5*N.getZ(Ae)/100;te.push(.16+.5*Qe,.17+.5*Qe,.19+.52*Qe)}U.setAttribute("color",new jt(te,3)),y.add(new $t(U,new oi({vertexColors:!0,side:hn})));let Re=(Ae,Qe,me,Oe,Ge,dt)=>{let Ke=new $t(new Si(Ae,Qe),new oi({color:new mt(dt,dt,dt),side:In}));Ke.position.set(me,Oe,Ge),Ke.lookAt(0,0,0),y.add(Ke)};Re(60,40,0,40,70,6),Re(40,30,-70,-30,20,3),Re(40,30,75,-20,10,2.5),Re(80,20,0,60,-60,1.2);let xe=new vs(t),Ye=xe.fromScene(y,.035).texture;return xe.dispose(),Ye}function P(y){let[U,N,te]=f0(y);return new ks({color:new mt(U||y.c).convertSRGBToLinear(),metalness:N,roughness:te,clearcoat:N?0:.25,clearcoatRoughness:.4,transparent:y.a<1,opacity:y.a,depthWrite:y.a>=1,side:In,clippingPlanes:[p],clipShadows:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})}function w(y){H.photo=!!y,y&&!St&&(St=Xe()),t.toneMapping=y?Mr:Qn,t.toneMappingExposure=.85,t.outputColorSpace=y?Cn:si,t.shadowMap.enabled=y,s.environment=y?St:null,d.castShadow=y,d.intensity=y?1.5:c.sun,l.intensity=y?.25:c.hemi,h.intensity=y?0:c.fill;for(let U of ve)y&&!U.pm&&(U.pm=P(U.p)),U.base=y?U.pm:U.sm,U.mat!==b&&(U.mat=U.base),U.mesh.material=U.mat,U.mesh.castShadow=U.mesh.receiveShadow=y&&U.p.a>=1,U.capMat.color.copy(U.capSrgb),y&&U.capMat.color.convertSRGBToLinear();s.traverse(U=>{U.material&&(U.material.needsUpdate=!0)}),et(),W()}function W(){let y=i.clientWidth||1,U=i.clientHeight||1,N=y/U,te=new rt(0,0,1).applyQuaternion(K.q),Re=K.dist*Math.tan(Mc/2),xe=K.R*(1+1.3*H.explode)*(ht()?2:1);a=H.ortho?o:r;let Ye=K.target.distanceTo(K.C),Ae=H.ortho?Math.max(K.dist,4*xe+Ye):K.dist;a.position.copy(K.target).addScaledVector(te,Ae),a.quaternion.copy(K.q);let Qe=Ae+te.dot(new rt().subVectors(K.target,K.C));H.ortho?Object.assign(o,{left:-Re*N,right:Re*N,top:Re,bottom:-Re,near:Math.max(.01,Qe-3*xe),far:Qe+4*xe}):Object.assign(r,{aspect:N,near:Qe>3.2*xe?Qe-3*xe:Math.max(.05,Math.min(Ae,Math.max(Qe,0))/300),far:Qe+4*xe}),a.updateProjectionMatrix(),a.updateMatrixWorld();let me=3*2*Math.tan(Mc/2)/U;if(S.value=H.ortho?me*K.dist:0,A.value=H.ortho?0:me,M.value=.004*xe,d.position.copy(a.position).addScaledVector(new rt().setFromMatrixColumn(a.matrixWorld,0),-.4*Ae).addScaledVector(new rt().setFromMatrixColumn(a.matrixWorld,1),.6*Ae),d.target.position.copy(K.target),d.target.updateMatrixWorld(),h.position.copy(a.position).addScaledVector(new rt().setFromMatrixColumn(a.matrixWorld,0),.7*Ae).addScaledVector(new rt().setFromMatrixColumn(a.matrixWorld,1),-.3*Ae),h.target.position.copy(K.target),h.target.updateMatrixWorld(),H.photo){let Oe=d.shadow.camera;Oe.left=Oe.bottom=-1.3*xe,Oe.right=Oe.top=1.3*xe,Oe.near=.1,Oe.far=2*Ae+6*xe,Oe.updateProjectionMatrix()}ft()}let Y=()=>2*K.dist*Math.tan(Mc/2)/(i.clientHeight||1),ce=y=>new rt().setFromMatrixColumn(a.matrixWorld,y);function oe(y,U,N){let te=Y();if(N&&!H.ortho){let Re=new rt().subVectors(N,a.position).dot(ce(2))*-1;Re>0&&(te*=Re/K.dist)}K.target.addScaledVector(ce(0),-y*te).addScaledVector(ce(1),U*te),W()}function ze(y,U,N,te){if(te){let Oe=Math.min(Math.max(K.dist*y,K.R*.002),K.R*30),Ge=Oe/K.dist;K.target.sub(te).multiplyScalar(Ge).add(te),K.dist=Oe,W();return}let Re=n.getBoundingClientRect(),xe=(U??Re.left+Re.width/2)-Re.left-Re.width/2,Ye=(N??Re.top+Re.height/2)-Re.top-Re.height/2,Ae=Math.min(Math.max(K.dist*y,K.R*.01),K.R*30),Qe=1-Ae/K.dist,me=Y();K.target.addScaledVector(ce(0),xe*me*Qe).addScaledVector(ce(1),-Ye*me*Qe),K.dist=Ae,W()}let Se=[new rt(1,0,0),new rt(0,1,0),new rt(0,0,1)],De=new zn,gt=new zn;function _e(y,U,N){gt.copy(K.q).invert(),K.q.multiply(De.setFromAxisAngle(Se[1],y)).multiply(De.setFromAxisAngle(Se[0],U)).normalize(),N&&K.target.sub(N).applyQuaternion(gt.premultiply(K.q)).add(N),W()}function ke(y){K.q.multiply(De.setFromAxisAngle(Se[2],y)).normalize(),W()}function Q(y,U,N){K.q.setFromRotationMatrix(new Pt().makeBasis(y,U,N))}let pe={front:[0,-1,0],back:[0,1,0],left:[-1,0,0],right:[1,0,0],top:[0,0,1],bottom:[0,0,-1],iso:[1,-1,1],"iso-back":[-1,1,1],"iso-left":[-1,-1,1],"iso-right":[1,1,1]};function ne(y,U){let N=new rt(...y).normalize(),te=new rt(...U||(Math.abs(N.z)>.99?[0,N.z>0?1:-1,0]:[0,0,1]));Math.abs(N.z)>.99&&!U&&te.set(0,1,0);let Re=new rt().crossVectors(te,N).normalize();te.crossVectors(N,Re),Q(Re,te,N)}function Ue(y,U){if(Array.isArray(y))ne(y);else if(pe[y])ne(pe[y]);else return!1;return U?W():it(),!0}function we(){let y=new Pt().makeRotationFromQuaternion(K.q),U=(xe,Ye)=>{let Ae=-1;for(let Qe=0;Qe<3;Qe++)Qe!==Ye&&(Ae<0||Math.abs(xe.getComponent(Qe))>Math.abs(xe.getComponent(Ae)))&&(Ae=Qe);return[new rt().setComponent(Ae,xe.getComponent(Ae)<0?-1:1),Ae]},[N,te]=U(new rt().setFromMatrixColumn(y,2),-1),[Re]=U(new rt().setFromMatrixColumn(y,1),te);Q(new rt().crossVectors(Re,N),Re,N),W()}function it(){ye.makeEmpty();for(let me of ve)me.holder.visible&&ye.expandByObject(me.holder);ye.isEmpty()&&ye.setFromObject(m),ye.isEmpty()&&ye.set(new rt(-50,-50,-50),new rt(50,50,50)),K.target.copy(ye.getCenter(new rt));let y=(i.clientWidth||1)/(i.clientHeight||1),U=new Pt().makeRotationFromQuaternion(K.q),N=new rt().setFromMatrixColumn(U,0),te=new rt().setFromMatrixColumn(U,1),Re=new rt().setFromMatrixColumn(U,2),xe=Math.tan(Mc/2),Ye=1.08,Ae=new rt,Qe=0;for(let me=0;me<8;me++){Ae.set(me&1?ye.max.x:ye.min.x,me&2?ye.max.y:ye.min.y,me&4?ye.max.z:ye.min.z).sub(K.target);let Oe=Math.max(Math.abs(Ae.dot(te)),Math.abs(Ae.dot(N))/y)*Ye;Qe=Math.max(Qe,H.ortho?Oe/xe:Oe/xe+Ae.dot(Re))}K.dist=Math.max(Qe,.001),W()}function F(y=!1){let U=p.normal.clone().negate(),N=new rt,te=new rt;Math.abs(U.z)<.7?(te.set(0,0,1),N.crossVectors(te,U).normalize(),te.crossVectors(U,N)):(te.set(0,1,0),N.crossVectors(te,U).normalize(),te.crossVectors(U,N)),Q(N,te,U),H.ortho=!0,y?it():W()}function fe(y,U,N){if(!U)return N.set(0,0,0);let te=y.p.e;return Array.isArray(te)?N.set(te[0],te[1],te[2]).multiplyScalar(U):N.copy(y.center).sub(Me).multiplyScalar(1.2*U)}function j(y,U){for(let me of[m,u,_])for(;me.children.length;)me.remove(me.children[0]);let N=new Map(ve.map(me=>[me.p.n,me.on]));ve=[],wt=null,Lt=[],zt=null,I();let te=fu(y),Re={};He=[];let xe=new Map;for(let me of y.bodies||[]){let Oe=me.joint||null,Ge={n:me.n,parent:xe.get(me.parent)||null,joint:Oe,q:Oe?Oe.home??0:0,M:new Pt,kids:[]};Oe&&(Ge.o=new rt(...Oe.o),Ge.d=new rt(...Oe.d).normalize()),He.push(Ge),xe.set(me.n,Ge),Ge.parent?.kids.push(Ge)}y.parts.forEach((me,Oe)=>{let Ge=me.c+"|"+me.a,dt=Re[Ge]||(Re[Ge]=g({color:me.c,transparent:me.a<1,opacity:me.a,depthWrite:me.a>=1})),Ke=new Sn,Be=new Sn,Ze=te[me.m],ot=y.meshes[me.m].pos;if(me.x){Be.matrixAutoUpdate=!1,Be.matrix.set(...me.x);let en=ot,An=me.x;ot=new Float32Array(en.length);for(let mi=0;mi<en.length;mi+=3){let bs=en[mi],Qs=en[mi+1],Ms=en[mi+2];ot[mi]=An[0]*bs+An[1]*Qs+An[2]*Ms+An[3],ot[mi+1]=An[4]*bs+An[5]*Qs+An[6]*Ms+An[7],ot[mi+2]=An[8]*bs+An[9]*Qs+An[10]*Ms+An[11]}}let ut=H.photo?P(me):null,cn=ut||dt,Mt=new $t(Ze.geom,cn);Mt.renderOrder=me.a<1?2:0,Mt.castShadow=Mt.receiveShadow=H.photo&&me.a>=1;let Bt=new ji(uu,L),At=Ze.soft?new ji(Ze.soft,D):null;Bt.frustumCulled=!1,Bt.renderOrder=1,At&&(At.frustumCulled=!1,At.renderOrder=1);let Qt=new $t(Ze.geom,Z),nn=new $t(Ze.geom,$),Gn=(me.t?Oe+y.parts.length:Oe)*3;Qt.renderOrder=Gn+1,nn.renderOrder=Gn+2;let Ai=new mt(me.c).multiplyScalar(.92),Oi=new oi({color:Ai.clone(),transparent:me.a<1,opacity:me.a<1?.3:1,depthWrite:me.a>=1,stencilWrite:!0,stencilRef:0,stencilFunc:po,stencilFail:Hs,stencilZFail:Hs,stencilZPass:Hs,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:2,side:In,toneMapped:!1});H.photo&&Oi.color.convertSRGBToLinear();let fi=new $t(re,Oi);fi.renderOrder=Gn+3,fi.onAfterRender=en=>en.clearStencil(),fi.frustumCulled=!1,Be.add(Mt,Bt,Qt,nn),At&&Be.add(At),Ke.add(Be),m.add(Ke),u.add(fi);let Bi=new rt(1/0,1/0,1/0),pi=new rt(-1/0,-1/0,-1/0);for(let en=0;en<ot.length;en+=3)Bi.min(new rt(ot[en],ot[en+1],ot[en+2])),pi.max(new rt(ot[en],ot[en+1],ot[en+2]));ve.push({k:Oe,p:me,g:Ze,holder:Ke,inner:Be,mesh:Mt,line:Bt,soft:At,sb:Qt,sf:nn,cap:fi,capMat:Oi,capSrgb:Ai,mat:cn,base:cn,sm:dt,pm:ut,world:ot,idx:y.meshes[me.m].idx,src:y.meshes[me.m],center:Bi.clone().add(pi).multiplyScalar(.5),lo:Bi,hi:pi,off:new rt,on:U&&N.has(me.n)?N.get(me.n):me.o!==0})});for(let me of ve)me.body=xe.get(me.p.k)||null,me.holder.matrixAutoUpdate=!1;let Ye=new Set(ve.map(me=>me.p.g+`
`+(me.body?.n??"")));for(let me of ve){let Oe=me.body?.parent;me.listedWith=Oe&&me.p.g&&Ye.has(me.p.g+`
`+Oe.n)?Oe:me.body}Ce(),m.updateMatrixWorld(!0);let Ae=new pn;for(let me of ve)Ae.expandByPoint(me.lo),Ae.expandByPoint(me.hi);Ae.isEmpty()&&Ae.set(new rt(-1,-1,-1),new rt(1,1,1)),Ae.getCenter(Me);let Qe=Ae.getSize(new rt).length()||100;K.C.copy(Me),K.R=Qe/2,re.dispose(),re=new Si(Qe*3,Qe*3);for(let me of ve)me.cap.geometry=re;We=y,y._tris=y.parts.reduce((me,Oe)=>me+(y.meshes[Oe.m]?.idx.length||0)/3,0),U?et():(H.axis="off",H.preset=-1,H.explode=0,et(),Ue("iso")),Fe("load",y)}let ae=new Pt,Pe=new Pt;function Ce(){for(let y of He){if(y.M.copy(y.parent?y.parent.M:ae.identity()),!y.joint)continue;let U=y.q-(y.joint.home??0);y.joint.type==="slide"?y.M.multiply(Pe.makeTranslation(y.d.x*U,y.d.y*U,y.d.z*U)):y.M.multiply(Pe.makeTranslation(y.o.x,y.o.y,y.o.z)).multiply(ae.makeRotationAxis(y.d,U*Math.PI/180)).multiply(Pe.makeTranslation(-y.o.x,-y.o.y,-y.o.z))}}let ht=()=>He.some(y=>y.joint&&y.q!==(y.joint.home??0));function Ft(y,U){let N=typeof y=="number"?He.filter(Re=>Re.joint)[y]:He.find(Re=>Re.n===y||Re.joint?.n===y);if(!N?.joint)return!1;let te=N.joint;return N.q=Math.min(te.hi??1/0,Math.max(te.lo??-1/0,+U||0)),Ce(),et(),W(),Fe("pose",N),!0}function Yt(y){return y.seeM&&y.seeFor===y.mat||(y.seeM?.dispose(),y.seeFor=y.mat,y.seeM=y.mat.clone(),Object.assign(y.seeM,{transparent:!0,opacity:.15,depthWrite:!1})),y.seeM}function et(){let y=H.axis!=="off";for(let N of ve)fe(N,H.explode,N.off),N.holder.matrix.makeTranslation(N.off.x,N.off.y,N.off.z),N.body&&N.holder.matrix.premultiply(N.body.M),N.holder.matrixWorldNeedsUpdate=!0,N.holder.visible=N.on,N.mesh.material=N.see?Yt(N):N.mat,N.line.visible=H.edges&&!H.photo&&N.p.a>=1&&!N.see,N.line.visible&&N.line.geometry===uu&&(N.line.geometry=N.g.edgesOf()),N.soft&&(N.soft.visible=N.line.visible&&H.tangent),N.sb.visible=N.sf.visible=y,N.cap.visible=y&&N.on&&!N.see;(Lt.some(N=>!ve[N.k]?.on)||zt&&!ve[zt.k]?.on)&&(Lt=Lt.filter(N=>ve[N.k]?.on),zt&&!ve[zt.k]?.on&&(zt=null),I(),Fe("selection",Lt));let U=new Map(ve.map(N=>[N.p.n,N.on]));for(let N of _.children)N.visible=U.has(N.userData.n)?U.get(N.userData.n):!0;if(!y)p.normal.set(0,0,-1),p.constant=1e9,J.visible=!1;else{m.updateMatrixWorld(!0);let N=new pn().setFromObject(m),te=H.normal,Re=1/0,xe=-1/0;for(let Oe=0;Oe<8;Oe++){let Ge=te.x*(Oe&1?N.max.x:N.min.x)+te.y*(Oe&2?N.max.y:N.min.y)+te.z*(Oe&4?N.max.z:N.min.z);Re=Math.min(Re,Ge),xe=Math.max(xe,Ge)}xt=[Re-.5,xe+.5];let Ye=Math.min(Math.max(H.at,xt[0]),xt[1]),Ae=H.flip?-1:1;p.normal.copy(te).multiplyScalar(Ae),p.constant=-Ae*Ye;let Qe=te.clone().multiplyScalar(Ye),me=Qe.clone().add(p.normal);for(let Oe of ve)Oe.cap.position.copy(Qe),Oe.cap.lookAt(me);cancelAnimationFrame(yn),yn=requestAnimationFrame(()=>En(Ye))}ft()}let yn=0,dn=new Float32Array(0),Ei=new Pt,hi=new rt;function En(y){let U=H.normal,N=U.x,te=U.y,Re=U.z,xe=new Float32Array(65536),Ye=0,Ae=(Oe,Ge,dt,Ke,Be,Ze)=>{let ot=Ke/(Ke-Be);xe[Ye++]=Oe[Ge]+(Oe[dt]-Oe[Ge])*ot+Ze.x,xe[Ye++]=Oe[Ge+1]+(Oe[dt+1]-Oe[Ge+1])*ot+Ze.y,xe[Ye++]=Oe[Ge+2]+(Oe[dt+2]-Oe[Ge+2])*ot+Ze.z},Qe=new Pt,me=new rt;for(let Oe of ve){if(!Oe.on)continue;let Ge=Oe.holder.matrix;Qe.copy(Ge).invert(),me.copy(U).transformDirection(Qe);let dt=me.x,Ke=me.y,Be=me.z,Ze=new rt().setFromMatrixPosition(Ge),ot=Ye,ut=Oe.world,cn=Oe.idx,Mt={x:0,y:0,z:0},Bt=y-U.dot(Ze);for(let At=0;At<cn.length;At+=3){let Qt=cn[At]*3,nn=cn[At+1]*3,Gn=cn[At+2]*3,Ai=ut[Qt]*dt+ut[Qt+1]*Ke+ut[Qt+2]*Be-Bt,Oi=ut[nn]*dt+ut[nn+1]*Ke+ut[nn+2]*Be-Bt,fi=ut[Gn]*dt+ut[Gn+1]*Ke+ut[Gn+2]*Be-Bt,Bi=Ai>0,pi=Oi>0,en=fi>0;if(!(Bi===pi&&pi===en)){if(Ye+9>xe.length){let An=new Float32Array(xe.length*2);An.set(xe),xe=An}Bi!==pi&&Ae(ut,Qt,nn,Ai,Oi,Mt),pi!==en&&Ae(ut,nn,Gn,Oi,fi,Mt),en!==Bi&&Ae(ut,Gn,Qt,fi,Ai,Mt)}}if(!Ge.equals(Ei))for(let At=ot;At<Ye;At+=3)hi.set(xe[At],xe[At+1],xe[At+2]).applyMatrix4(Ge),xe[At]=hi.x,xe[At+1]=hi.y,xe[At+2]=hi.z}J.geometry.dispose(),J.geometry=_o(xe.slice(0,Ye)),J.visible=H.axis!=="off"&&Ye>0,dn=xe.subarray(0,Ye),lt=!0}function Tn(y){if(!y||y.axis==="off"){H.axis="off",H.preset=-1,et();return}y.normal?(H.normal.set(...y.normal).normalize(),H.axis="n"):(H.axis=y.axis,H.normal.copy(Se["xyz".indexOf(y.axis)])),H.at=y.at??0,H.preset=y.preset??-1,H.flip=y.flip??H.normal.z>.9,et(),y.face!==!1&&F(!0)}function sn(y){let U=We?.views?.[y];if(!U)return!1;let N=We.out===-1?-1:1;if(U.normal)Tn({normal:U.normal,at:U.at||0,flip:U.flip,preset:y});else if(U.k==="c")Tn({normal:[0,0,1],at:U.z,flip:N>=0,preset:y});else{let te=(U.deg??90)*Ks/180;Tn({normal:[Math.sin(te),-Math.cos(te),0],at:0,flip:N<=0,preset:y})}return!0}let rn=new Os;function un(y,U){let N=n.getBoundingClientRect();rn.setFromCamera({x:(y-N.left)/N.width*2-1,y:-(U-N.top)/N.height*2+1},a);let te=ve.filter(Ae=>Ae.on&&!Ae.see),Re=rn.intersectObjects(te.map(Ae=>Ae.mesh),!1).filter(Ae=>p.distanceToPoint(Ae.point)>=-1e-6),xe=Ae=>te.find(Qe=>Qe.mesh===Ae.object),Ye=Re.find(Ae=>xe(Ae).p.a>=1)||Re[0];return Ye?{h:Ye,it:xe(Ye)}:null}function di(y){typeof y=="string"&&(y=ve.find(U=>U.p.n===y)||null),typeof y=="number"&&(y=ve[y]||null),q(y?[{k:y.k,kind:"part"}]:[])}let Lt=[],zt=null,Xn=[],_n=(y,U)=>y&&U&&y.k===U.k&&y.kind===U.kind&&y.i===U.i&&(y.kind!=="point"||y.p.every((N,te)=>Math.abs(N-U.p[te])<1e-6)),ui=y=>{if(y._segs)return y._segs;let U=y.edges||y.crease||new Float32Array(0),N=y.soft||new Float32Array(0),te=new Float32Array(U.length+N.length);return te.set(U),te.set(N,U.length),y._segs=te},qn=(y,U)=>{let N=y.edgeInfo;if(!N)return-1;let te=0,Re=N.length-1;for(;te<Re;){let xe=te+Re+1>>1;N[xe].t0<=U?te=xe:Re=xe-1}return te},Ti=new Pt,fn=new rt,T=new rt;function G(y,U){let N=un(y,U);if(!N)return null;let te=N.it,Re=te.src,xe=n.getBoundingClientRect(),Ye=y-xe.left,Ae=U-xe.top,Qe=N.h.face&&N.h.face.normal.clone().transformDirection(te.mesh.matrixWorld).dot(rn.ray.direction)>0;if(H.axis!=="off"&&Qe)return{k:te.k,kind:"part",cut:!0};let me=ui(Re),Oe=te.mesh.matrixWorld,Ge=N.h.distance+.01*K.R;Ti.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse).multiply(Oe);let dt=(Mt,Bt)=>(fn.set(me[Mt],me[Mt+1],me[Mt+2]).applyMatrix4(Ti),Bt[0]=(fn.x+1)/2*xe.width,Bt[1]=(1-fn.y)/2*xe.height,fn.z<=1),Ke=Mt=>(T.set(me[Mt],me[Mt+1],me[Mt+2]).applyMatrix4(Oe),T.distanceTo(rn.ray.origin)<=Ge&&p.distanceToPoint(T)>=-1e-6),Be={d:5,s:-1,end:null},Ze=[0,0],ot=[0,0],ut=H.tangent?me.length:(Re.edges||Re.crease||me).length;if(Re.edgeInfo){for(let Mt of Re.edgeInfo)for(let Bt of[Mt.t0*6,(Mt.t0+Mt.n)*6-3]){if(Bt>=ut||!dt(Bt,Ze))continue;let At=Math.hypot(Ze[0]-Ye,Ze[1]-Ae);At<7&&(!Be.end||At<Be.dEnd)&&Ke(Bt)&&(T.set(me[Bt],me[Bt+1],me[Bt+2]).applyMatrix4(Oe),Be.end=T.toArray().map(Qt=>+Qt.toFixed(5)),Be.dEnd=At)}if(Be.end)return{k:te.k,kind:"point",p:Be.end};for(let Mt=0;Mt<ut;Mt+=6){if(!dt(Mt,Ze)||!dt(Mt+3,ot))continue;let Bt=ot[0]-Ze[0],At=ot[1]-Ze[1],Qt=Bt*Bt+At*At,nn=Qt?Math.max(0,Math.min(1,((Ye-Ze[0])*Bt+(Ae-Ze[1])*At)/Qt)):0,Gn=Math.hypot(Ze[0]+nn*Bt-Ye,Ze[1]+nn*At-Ae);Gn<Be.d&&(Ke(Mt)||Ke(Mt+3))&&(Be={d:Gn,s:Mt/6})}if(Be.s>=0)return{k:te.k,kind:"edge",i:qn(Re,Be.s)}}let cn=wc(Re);return{k:te.k,kind:"face",i:cn.tri[N.h.faceIndex]}}function v(y){let U=ve[y.k];if(!U)return null;let N=U.src,te=U.mesh.matrixWorld,Re=U.p.n,xe=(Ke,Be=0)=>new rt(Ke[Be],Ke[Be+1],Ke[Be+2]).applyMatrix4(te),Ye=(Ke,Be)=>new rt(Ke[Be],Ke[Be+1],Ke[Be+2]).transformDirection(te),Ae=(Ke,Be)=>{let Ze=new Float32Array(Be.length*3);return Be.forEach((ot,ut)=>{fn.set(Ke[3*ot],Ke[3*ot+1],Ke[3*ot+2]).applyMatrix4(te),Ze[3*ut]=fn.x,Ze[3*ut+1]=fn.y,Ze[3*ut+2]=fn.z}),Ze};if(y.kind==="point")return{kind:"point",name:Re,p:new rt(...y.p)};if(y.kind==="part"){let Ke=N.pos,Be=new Float32Array(Ke.length);for(let Ze=0;Ze<Ke.length;Ze+=3)fn.set(Ke[Ze],Ke[Ze+1],Ke[Ze+2]).applyMatrix4(te),Be[Ze]=fn.x,Be[Ze+1]=fn.y,Be[Ze+2]=fn.z;return{kind:"part",name:Re,...du(Be,N.idx),pts:Be}}if(y.kind==="face"){let Ke=wc(N).list[y.i];if(!Ke)return null;let Be=new Set;pu(Ke,ut=>{Be.add(N.idx[3*ut]),Be.add(N.idx[3*ut+1]),Be.add(N.idx[3*ut+2])});let Ze=Ke.v,ot={kind:"face",name:Re,type:Ke.type,area:Ke.size,pts:Ae(N.pos,[...Be])};return Ke.type==="p"?Object.assign(ot,{o:xe(Ze),n:Ye(Ze,3)}):Ke.type==="c"?Object.assign(ot,{o:xe(Ze),d:Ye(Ze,3),r:Ze[6],inner:!!Ze[7]}):Ke.type==="k"?Object.assign(ot,{o:xe(Ze),d:Ye(Ze,3),half:Ze[6],inner:!!Ze[7]}):Ke.type==="s"?Object.assign(ot,{o:xe(Ze),r:Ze[3],inner:!!Ze[4]}):Ke.type==="t"&&Object.assign(ot,{o:xe(Ze),d:Ye(Ze,3),R:Ze[6],r:Ze[7]}),ot}let Qe=N.edgeInfo?.[y.i];if(!Qe)return null;let me=ui(N),Oe=[];for(let Ke=Qe.t0;Ke<Qe.t0+Qe.n;Ke++)Oe.push(2*Ke,2*Ke+1);let Ge=Qe.v,dt={kind:"edge",name:Re,type:Qe.type,length:Qe.size,pts:Ae(me,Oe)};return Qe.type==="l"?Object.assign(dt,{a:xe(Ge),b:xe(Ge,3)}):Qe.type==="c"&&Object.assign(dt,{o:xe(Ge),d:Ye(Ge,3),r:Ge[6]}),dt}function C(y,U){let N=ve[y.k];if(!N||!N.on)return null;if(y.kind==="part"){let te=new $t(N.g.geom,U?Te:Ee);return te.renderOrder=5,[N,te]}if(y.kind==="face"){let te=wc(N.src).list[y.i];if(!te)return null;let Re=N.g.geom,xe=Re.index.array,Ye=te.tris?te.tris.length:te.n,Ae=new Uint32Array(Ye*3),Qe=0;pu(te,Ge=>{Ae[Qe++]=xe[3*Ge],Ae[Qe++]=xe[3*Ge+1],Ae[Qe++]=xe[3*Ge+2]});let me=new mn;me.setAttribute("position",Re.attributes.position),me.setAttribute("normal",Re.attributes.normal),me.setIndex(new tn(Ae,1));let Oe=new $t(me,U?Te:Ee);return Oe.renderOrder=5,Oe.userData.own=!0,[N,Oe]}if(y.kind==="edge"){let te=N.src.edgeInfo?.[y.i];if(!te)return null;let Re=new ji(_o(ui(N.src).slice(te.t0*6,(te.t0+te.n)*6)),U?bt:at);return Re.renderOrder=6,Re.frustumCulled=!1,Re.userData.own=!0,[N,Re]}return null}function I(){for(let U of Xn)if(U.parent?.remove(U),U.userData.own){let N=U.geometry;N.index&&(N.deleteAttribute("position"),N.deleteAttribute("normal")),N.dispose()}Xn.length=0;let y=new Set(Lt.filter(U=>U.kind!=="part").map(U=>U.k));for(let U of Lt)U.kind==="part"&&y.delete(U.k);for(let U of y){let N=ve[U];if(N?.on){let te=new $t(N.g.geom,$e);te.renderOrder=4,N.inner.add(te),Xn.push(te)}}for(let[U,N]of[...Lt.map(te=>[te,!1]),...zt&&!Lt.some(te=>_n(te,zt))?[[zt,!0]]:[]]){let te=C(U,N);te&&(te[0].inner.add(te[1]),Xn.push(te[1]))}wt=Lt.length===1&&Lt[0].kind==="part"?ve[Lt[0].k]:null,lt=!0}function q(y){Lt=y.filter(N=>ve[N.k]),I(),Fe("selection",Lt);let U=Lt.length?ve[Lt[Lt.length-1].k]:null;Fe("select",U?{name:U.p.n,group:U.p.g,index:U.k}:null)}function de(y){if(!y)return;let U=Lt.findIndex(N=>_n(N,y));q(U>=0?Lt.filter((N,te)=>te!==U):[...Lt,y])}function be(y){_n(y,zt)||!y&&!zt||(zt=y,I(),Fe("hover",y))}let Le=y=>{let U=n.getBoundingClientRect(),N=y.clone().project(a);return[(N.x+1)/2*U.width,(1-N.y)/2*U.height]};function qe(y,U,N){let te=n.getBoundingClientRect(),Re=y-te.left,xe=U-te.top,Ye=un(y,U),Ae=null,Qe=!1,me=!1;if(H.axis!=="off"&&Ye){let Oe=rn.ray.intersectPlane(p,new rt);Oe&&Oe.distanceTo(rn.ray.origin)<Ye.h.distance-1e-6&&Ye.h.face.normal.clone().transformDirection(Ye.h.object.matrixWorld).dot(rn.ray.direction)>0&&(Ae=Oe,Qe=!0)}if(!Ae&&Ye&&(Ae=Ye.h.point.clone()),!Ae)return null;if(!N){let Oe=10,Ge=null,dt=12*Y(),Ke=ot=>{let[ut,cn]=Le(ot),Mt=Math.hypot(ut-Re,cn-xe);Mt<Oe&&(Oe=Mt,Ge=ot)};if(Ye&&!Qe){let ot=Ye.h.object.geometry.attributes.position,ut=Ye.h.face;for(let cn of[ut.a,ut.b,ut.c])Ke(new rt().fromBufferAttribute(ot,cn).applyMatrix4(Ye.h.object.matrixWorld))}let Be=J.visible&&dn.length?dn:null,Ze=(ot,ut)=>ot.set(Be[3*ut],Be[3*ut+1],Be[3*ut+2]);if(Be)for(let ot=0;ot<Be.length/3;ot++){let ut=Ze(new rt,ot);ut.distanceTo(Ae)<dt&&Ke(ut)}if(!Ge&&Be){let ot=dt,ut=new rt,cn=new rt,Mt=new rt,Bt=new rt;for(let At=0;At+1<Be.length/3;At+=2){Ze(ut,At),Ze(cn,At+1),Bt.subVectors(cn,ut);let Qt=Math.max(0,Math.min(1,Bt.lengthSq()?Mt.subVectors(Ae,ut).dot(Bt)/Bt.lengthSq():0));Mt.copy(ut).addScaledVector(Bt,Qt);let nn=Mt.distanceTo(Ae);nn<ot&&(ot=nn,Ge=Mt.clone())}}Ge&&(Ae=Ge.clone(),me=!0)}return{p:Ae,part:Ye?Ye.it.p.n:"",onCut:Qe,snapped:me}}function je(y){for(;_.children.length;)_.remove(_.children[0]);for(let Ge of ve)Ge.mat=Ge.base,Ge.mesh.material=Ge.base;if(!y)return lt=!0,null;let U=Ge=>Ge.h||JSON.stringify([Ge.m,Ge.x,Ge.c]),N=Ge=>{let dt={};return Ge.map(Ke=>{let Be=Ke.g+"/"+Ke.n;return dt[Be]=(dt[Be]||0)+1,[Be+"#"+dt[Be],Ke]})},te=N(We.parts),Re=N(y.parts),xe=new Map(te.map(([Ge,dt])=>[dt,Ge])),Ye=new Map(Re),Ae=new Map(te),Qe=0,me=0;for(let Ge of ve){let dt=Ye.get(xe.get(Ge.p));(!dt||U(dt)!==U(Ge.p)||!Ge.p.h&&y.meshes[dt.m]?.pos.length!==We.meshes[Ge.p.m].pos.length)&&(Ge.mat=b,Ge.mesh.material=b,Qe++)}let Oe=fu(y);for(let[Ge,dt]of Re){let Ke=Ae.get(Ge);if(Ke&&U(Ke)===U(dt)&&(dt.h||y.meshes[dt.m].pos.length===We.meshes[Ke.m].pos.length))continue;me++;let Be=new Sn,Ze=new Sn;dt.x&&(Ze.matrixAutoUpdate=!1,Ze.matrix.set(...dt.x));let ot=new $t(Oe[dt.m].geom,E);ot.renderOrder=3,Ze.add(ot),Be.add(Ze),Be.userData.n=dt.n,_.add(Be)}return et(),{added:Qe,removed:me}}let tt=(y,U)=>{let N=n.getBoundingClientRect(),te=Math.max(28,.08*Math.min(N.width,N.height));return y-N.left<te||N.right-y<te||U-N.top<te||N.bottom-U<te},ct=(y,U)=>{let N=n.getBoundingClientRect();return Math.atan2(U-N.top-N.height/2,y-N.left-N.width/2)},Tt=y=>Math.atan2(Math.sin(y),Math.cos(y)),Vt=(y,U)=>{let N=ei()?null:un(y,U);return N?N.h.point.clone():null},Ot=null,pt=null,nt=!1,Ut=null,st=null;function kn(y,U){let N=n.getBoundingClientRect(),te=Math.abs(U.x-y.x),Re=Math.abs(U.y-y.y);if(te<6||Re<6)return;let xe=(y.x+U.x)/2,Ye=(y.y+U.y)/2,Ae=Vt(xe,Ye);oe(N.left+N.width/2-xe,N.top+N.height/2-Ye,Ae),ze(Math.max(te/N.width,Re/N.height),N.left+N.width/2,N.top+N.height/2,Ae&&Ae.clone())}let Zt=new Map,Ht=null,Yn=0,Nt=0,on=0,bn=0,Jt=null,an=0,ei=()=>(We?._tris||0)>(e.hoverLimit??1e7);function ti(y,U){Jt=[y,U],!(an||e.hover===!1)&&(an=requestAnimationFrame(()=>{an=0,!(!Jt||Zt.size||ei())&&be(G(...Jt))}))}let js=e.rim!==!1;n.addEventListener("contextmenu",y=>y.preventDefault()),n.addEventListener("pointerdown",y=>{y.preventDefault(),n.focus({preventScroll:!0});try{n.setPointerCapture(y.pointerId)}catch{}if(Zt.set(y.pointerId,{x:y.clientX,y:y.clientY}),Yn=0,bn=y.button,Zt.size===1&&nt&&y.button===0){Ht="box",Ut={x:y.clientX,y:y.clientY},st=Object.assign(document.createElement("div"),{className:"cv-zbox"}),i.append(st);return}if(Zt.size===1&&(Ht=y.button===1||y.shiftKey||y.button===2&&(y.ctrlKey||y.metaKey)?"pan":y.altKey||js&&tt(y.clientX,y.clientY)?"roll":"orbit"),Ht==="orbit"||Ht==="pan")Ot=Vt(y.clientX,y.clientY);else{Ht="pinch";let U=[...Zt.values()];Nt=Math.hypot(U[0].x-U[1].x,U[0].y-U[1].y),on=Math.atan2(U[1].y-U[0].y,U[1].x-U[0].x)}i.classList.toggle("cv-rolling",Ht==="roll")}),n.addEventListener("pointermove",y=>{let U=Zt.get(y.pointerId);if(!U){Zt.size||(js&&i.classList.toggle("cv-rim",tt(y.clientX,y.clientY)),y.pointerType==="mouse"&&ti(y.clientX,y.clientY));return}let N=y.clientX-U.x,te=y.clientY-U.y,Re=ct(U.x,U.y);if(U.x=y.clientX,U.y=y.clientY,Yn+=Math.abs(N)+Math.abs(te),Ht==="box"){let xe=i.getBoundingClientRect();Object.assign(st.style,{left:Math.min(Ut.x,U.x)-xe.left+"px",top:Math.min(Ut.y,U.y)-xe.top+"px",width:Math.abs(U.x-Ut.x)+"px",height:Math.abs(U.y-Ut.y)+"px"})}else if(Ht==="orbit")_e(-N*.0075,-te*.0075,Ot);else if(Ht==="roll")ke(Tt(ct(U.x,U.y)-Re));else if(Ht==="pan")oe(N,te,Ot);else if(Ht==="pinch"&&Zt.size>=2){let xe=[...Zt.values()],Ye=Math.hypot(xe[0].x-xe[1].x,xe[0].y-xe[1].y),Ae=Math.atan2(xe[1].y-xe[0].y,xe[1].x-xe[0].x);ke(Tt(Ae-on)),on=Ae,oe(N/2,te/2),Nt>0&&Ye>0&&ze(Nt/Ye,(xe[0].x+xe[1].x)/2,(xe[0].y+xe[1].y)/2),Nt=Ye}}),n.addEventListener("pointerleave",()=>{Zt.size||i.classList.remove("cv-rim"),Jt=null,be(null)});let Pr=y=>{if(!Zt.has(y.pointerId))return;if(Ht==="box"){let N=Zt.get(y.pointerId);Zt.delete(y.pointerId);try{n.releasePointerCapture(y.pointerId)}catch{}st?.remove(),st=null,Ht=null,_s.zoomBox(!1),y.type==="pointerup"&&kn(Ut,N);return}let U=Zt.size===1&&Yn<6&&y.type==="pointerup";Zt.delete(y.pointerId);try{n.releasePointerCapture(y.pointerId)}catch{}Ht=Zt.size===1?"orbit":null,Ot=null,i.classList.remove("cv-rolling"),U&&bn===2?Fe("menu",{x:y.clientX,y:y.clientY}):U&&bn===0&&Fe("tap",{x:y.clientX,y:y.clientY,shift:y.shiftKey,ctrl:y.ctrlKey||y.metaKey})};n.addEventListener("pointerup",Pr),n.addEventListener("pointercancel",Pr),n.addEventListener("lostpointercapture",Pr),n.addEventListener("wheel",y=>{if(e.wheel==="ctrl"&&!y.ctrlKey&&!y.metaKey)return;y.preventDefault();let U=y.deltaY*(y.deltaMode===1?16:y.deltaMode===2?120:1);(!pt||Math.hypot(y.clientX-pt.x,y.clientY-pt.y)>3||y.timeStamp-pt.t>400)&&(pt={x:y.clientX,y:y.clientY,p:Vt(y.clientX,y.clientY)}),pt.t=y.timeStamp,ze(Math.exp(Math.max(-150,Math.min(150,U))*(y.ctrlKey?.012:.0016)),y.clientX,y.clientY,pt.p)},{passive:!1}),n.addEventListener("dblclick",()=>{H.axis!=="off"&&(H.flip=!H.flip,et(),F())});let wo=new Map([[L,1.1],[D,1],[ue,1.8],[at,3],[bt,2.5]]),Lr=()=>{let y=i.clientWidth,U=i.clientHeight;if(!y||!U)return;t.setSize(y,U,!1);let N=t.getDrawingBufferSize(new Ct);for(let te of V)te.resolution.copy(N),te.linewidth=(wo.get(te)||1)*f();W()},Dr=new ResizeObserver(Lr);Dr.observe(i),function y(){z||(requestAnimationFrame(y),lt&&(lt=!1,t.render(s,a),Fe("frame")))}(),Lr();let Fi=y=>+y.toFixed(4);function So(){return{q:K.q.toArray().map(Fi),t:K.target.toArray().map(Fi),d:Fi(K.dist),o:H.ortho?1:0,e:H.edges?1:0,te:H.tangent?1:0,ph:H.photo?1:0,x:Fi(H.explode),s:H.axis==="off"?null:{n:H.normal.toArray().map(Fi),at:Fi(H.at),f:H.flip?1:0,p:H.preset},hide:ve.filter(y=>!y.on).map(y=>y.k),see:ve.filter(y=>y.see).map(y=>y.k),pose:ht()?Object.fromEntries(He.filter(y=>y.joint).map(y=>[y.n,Fi(y.q)])):void 0}}function Hn(y){if(y){if(y.q&&K.q.fromArray(y.q).normalize(),y.t&&K.target.fromArray(y.t),y.d&&(K.dist=y.d),y.o!==void 0&&(H.ortho=!!y.o),y.e!==void 0&&(H.edges=!!y.e),y.te!==void 0&&(H.tangent=!!y.te),y.x!==void 0&&(H.explode=y.x),y.hide){let U=new Set(y.hide);for(let N of ve)N.on=!U.has(N.k)}if(y.see){let U=new Set(y.see);for(let N of ve)N.see=U.has(N.k)}for(let U of He)U.joint&&(U.q=y.pose?.[U.n]??U.joint.home??0);Ce(),y.s?(H.normal.fromArray(y.s.n),H.axis="n",H.at=y.s.at,H.flip=!!y.s.f,H.preset=y.s.p??-1):y.s===null&&(H.axis="off"),y.ph!==void 0&&!!y.ph!==H.photo&&w(!!y.ph),et(),W()}}let _s={THREE:Jl,renderer:t,scene:s,canvas:n,host:i,get camera(){return a},get model(){return We},get items(){return ve},state:H,cam:K,clip:p,cutLines:J,get cutRange(){return xt},edgeMat:L,load(y,U={}){j(y,!!U.keepView)},view:Ue,fit:it,snap:we,turn:_e,roll:ke,pan:oe,zoom:ze,faceCut:F,section:Tn,preset:sn,place:W,setExplode(y){H.explode=+y||0,et(),W()},setEdges(y){H.edges=!!y,et()},setTangent(y){H.tangent=!!y,et()},setPhoto:w,setOrtho(y){H.ortho=!!y,W()},setCut(y){H.at=y,H.preset=-1,et()},flipCut(){H.flip=!H.flip,et()},show(y,U=!0){let N=new Set([].concat(y));for(let te of ve)(N.has(te.p.n)||N.has(te.k))&&(te.on=U);et()},showAll(){for(let y of ve)y.on=!0;et()},setSeeThrough(y,U){for(let N of[].concat(y))ve[N]&&(ve[N].see=!!U);et()},clearSeeThrough(){for(let y of ve)y.see=!1;et()},get zoomBoxArmed(){return nt},emit:Fe,get hovered(){return zt},get bodies(){return He},get joints(){return He.filter(y=>y.joint).map(y=>({n:y.joint.n||y.n,body:y.n,q:y.q,lo:y.joint.lo??-180,hi:y.joint.hi??180,home:y.joint.home??0,type:y.joint.type||"turn"}))},setJoint:Ft,resetPose(){for(let y of He)y.joint&&(y.q=y.joint.home??0);Ce(),et(),W(),Fe("pose",null)},zoomBox(y=!0){nt=!!y,i.classList.toggle("cv-boxing",nt)},only(y){let U=new Set([].concat(y));for(let N of ve)N.on=U.has(N.p.n)||U.has(N.k);et()},refresh:et,select:di,hitAt:un,pointAt:qe,pickAt:G,toScreen:Le,perPixel:Y,compare:je,getState:So,setState:Hn,theme:Ie,get picked(){return wt},get selection(){return Lt},setSelection:q,toggle:de,hover:be,entity:v,marks:Xn,facesOf:wc,clearSelection(){q([])},on(y,U){return(Rt[y]||(Rt[y]=[])).push(U),()=>{Rt[y]=Rt[y].filter(N=>N!==U)}},redraw(){lt=!0},renderNow(){t.render(s,a)},dispose(){z=!0,Dr.disconnect(),t.dispose(),n.remove()}};return _s}async function bo(i,e={}){let t=i.THREE,{renderer:n,scene:s}=i,r=e.style||"light",o=n.getContext(),a=Math.min(8192,o.getParameter(o.MAX_RENDERBUFFER_SIZE),o.getParameter(o.MAX_TEXTURE_SIZE)),c=i.host.clientWidth||800,l=i.host.clientHeight||600,d=e.scale||2,h=Math.round((e.width||c)*d),p=Math.round((e.height||l)*d),m=Math.min(1,a/h,a/p,Math.sqrt(4e7/(h*p)));if(m<1){if(e.ortho)throw new Error(`${h} x ${p} px is more than this browser renders (${a} px a side)`);h=Math.floor(h*m),p=Math.floor(p*m),d*=m}let u=e.ink??Math.max(1,.9*d),_=Math.cos((e.crease??28)*Math.PI/180),g=e.background??"#ffffff",f=g==="transparent",S=i.camera,A={l:S.left,r:S.right,t:S.top,b:S.bottom,a:S.aspect};if(e.ortho){let Q=t.Vector3,pe=e.ortho,ne=new Q(...pe.center),Ue=new Q(...pe.look).normalize(),we=new Q(...pe.up).normalize(),it=h/2/pe.pxPerUnit,F=p/2/pe.pxPerUnit,fe=new t.Box3;for(let Ce of i.items)Ce.holder.visible&&fe.expandByObject(Ce.holder);let j=fe.isEmpty()?1e3:fe.getSize(new Q).length()+ne.distanceTo(fe.getCenter(new Q)),ae=2*j+10;S=new t.OrthographicCamera(-it,it,F,-F,.1,2*ae+2*j),S.position.copy(ne).addScaledVector(Ue,-ae),S.up.copy(we),S.lookAt(ne),S.updateProjectionMatrix(),S.updateMatrixWorld();let Pe=s.children.find(Ce=>Ce.isDirectionalLight);Pe&&(Pe.position.copy(S.position).addScaledVector(new Q().setFromMatrixColumn(S.matrixWorld,0),-.4*ae).addScaledVector(new Q().setFromMatrixColumn(S.matrixWorld,1),.6*ae),Pe.target.position.copy(ne),Pe.target.updateMatrixWorld())}else{if(S.isOrthographicCamera){let Q=(S.top-S.bottom)/2;S.left=-Q*h/p,S.right=Q*h/p}else S.aspect=h/p;S.updateProjectionMatrix()}let M=i.items,k=[],L=Q=>{Q&&Q.visible&&(Q.visible=!1,k.push(Q))};for(let Q of M)L(Q.line),L(Q.soft);for(let Q of i.marks||[])L(Q);L(i.cutLines);let D=s.background,V=n.toneMapping,b=n.outputColorSpace,E=new t.WebGLRenderTarget(h,p,{stencilBuffer:!0,depthBuffer:!0}),B=(Q,pe,ne)=>{let Ue=M.map(fe=>fe.mesh.material),we=M.map(fe=>fe.cap.material),it=M.map(fe=>fe.mesh.visible);M.forEach((fe,j)=>{let ae=Q(fe,j);ae?fe.mesh.material=ae:fe.mesh.visible=!1,fe.cap.material=pe(fe,j)}),s.background=new t.Color(ne),n.toneMapping=t.NoToneMapping,n.setRenderTarget(E),n.clear(),n.render(s,S);let F=new Uint8Array(h*p*4);return n.readRenderTargetPixels(E,0,0,h,p,F),n.setRenderTarget(null),M.forEach((fe,j)=>{fe.mesh.material=Ue[j],fe.cap.material=we[j],fe.mesh.visible=it[j]}),F},Z={clippingPlanes:[i.clip],side:t.DoubleSide},$=(Q,pe)=>{let ne=Q.capMat.clone();return ne.color=new t.Color(pe),ne.transparent=!1,ne.opacity=1,ne.toneMapped=!1,ne},re=[],ue=Q=>(re.push(Q),Q),J={},ee=performance.now(),Ee=Q=>{let pe=performance.now();J[Q]=Math.round(pe-ee),ee=pe},Te=B((Q,pe)=>Q.p.a<1?null:ue(new t.MeshBasicMaterial({color:pe+1,toneMapped:!1,...Z})),(Q,pe)=>ue($(Q,8388608|pe+1)),0),$e=i.clip.normal.clone().transformDirection(S.matrixWorldInverse),at=new t.Color($e.x*.5+.5,$e.y*.5+.5,$e.z*.5+.5),bt=B(Q=>Q.p.a<1?null:ue(new t.MeshNormalMaterial(Z)),Q=>ue($(Q,at)),0);E.dispose();let H=null;try{let Q=new t.WebGLRenderTarget(h,p,{stencilBuffer:!0,depthBuffer:!0,type:t.FloatType}),pe=F=>{let fe=F.capMat,j=new t.MeshDepthMaterial({side:t.DoubleSide});for(let ae of["stencilWrite","stencilRef","stencilFunc","stencilFail","stencilZFail","stencilZPass","polygonOffset","polygonOffsetFactor","polygonOffsetUnits"])j[ae]=fe[ae];return ue(j)},ne=M.map(F=>F.mesh.material),Ue=M.map(F=>F.cap.material),we=M.map(F=>F.mesh.visible);M.forEach(F=>{F.p.a<1||F.see?F.mesh.visible=!1:F.mesh.material=ue(new t.MeshDepthMaterial(Z)),F.cap.material=pe(F)}),s.background=new t.Color(0),n.setRenderTarget(Q),n.clear(),n.render(s,S);let it=new Float32Array(h*p*4);n.readRenderTargetPixels(Q,0,0,h,p,it),n.setRenderTarget(null),M.forEach((F,fe)=>{F.mesh.material=ne[fe],F.cap.material=Ue[fe],F.mesh.visible=we[fe]}),Q.dispose(),H=it}catch{H=null}Ee("id, normal and depth passes");let K=document.createElement("canvas");K.width=h,K.height=p;let ye=K.getContext("2d",{willReadFrequently:!0});if(s.background=new t.Color(f?"#ffffff":g),n.toneMapping=V,r==="lines")ye.fillStyle=f?"#ffffff":g,ye.fillRect(0,0,h,p);else{let Q=M.map(we=>we.mesh.material),pe=M.map(we=>we.cap.material);r==="light"&&M.forEach(we=>{let it=new t.Color(we.p.c).lerp(new t.Color(1,1,1),.72);we.mesh.material=ue(new t.MeshStandardMaterial({color:it,roughness:.9,metalness:0,transparent:we.p.a<1||!!we.see,opacity:we.see?.15:we.p.a,depthWrite:we.p.a>=1&&!we.see,...Z,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})),we.cap.material=ue($(we,"#ffffff"))});let ne=n.getPixelRatio(),Ue=n.getSize(new t.Vector2);n.setPixelRatio(1),n.setSize(h,p,!1),n.render(s,S),ye.drawImage(n.domElement,0,0),n.setPixelRatio(ne),n.setSize(Ue.x,Ue.y,!1),M.forEach((we,it)=>{we.mesh.material=Q[it],we.cap.material=pe[it]})}for(let Q of re)Q.dispose();s.background=D,n.toneMapping=V,n.outputColorSpace=b;for(let Q of k)Q.visible=!0;e.ortho?i.place():(Object.assign(S,{left:A.l,right:A.r,top:A.t,bottom:A.b}),A.a&&(S.aspect=A.a),S.updateProjectionMatrix()),i.redraw(),Ee("shading");let Me=ye.getImageData(0,0,h,p),He=Me.data,We=h*p,ve=new Int32Array(We),wt=new Float32Array(We),lt=new Float32Array(We),xt=new Float32Array(We);for(let Q=0;Q<p;Q++)for(let pe=0;pe<h;pe++){let ne=((p-1-Q)*h+pe)*4,Ue=Q*h+pe;ve[Ue]=Te[ne]<<16|Te[ne+1]<<8|Te[ne+2],wt[Ue]=bt[ne]/127.5-1,lt[Ue]=bt[ne+1]/127.5-1,xt[Ue]=bt[ne+2]/127.5-1}p0(ve,h,p);let z=new Uint8Array(We),Rt=(Q,pe)=>ve[Q]!==ve[pe]||ve[Q]&&wt[Q]*wt[pe]+lt[Q]*lt[pe]+xt[Q]*xt[pe]<_,Fe=null,ft=0;if(H){Fe=new Float32Array(We);let Q=S.near,pe=S.far,ne=S.isOrthographicCamera;for(let Ue=0;Ue<p;Ue++)for(let we=0;we<h;we++){let it=1-H[((p-1-Ue)*h+we)*4];Fe[Ue*h+we]=ne?Q+it*(pe-Q):Q*pe/(pe-it*(pe-Q))}ft=(e.stepPx??1)*(ne?(S.top-S.bottom)/p:2*Math.tan(S.fov*Math.PI/360)/p)}let Ie=(Q,pe,ne,Ue)=>{if(!Fe||!ve[Q]||!ve[pe]||!ve[ne]||!ve[Ue])return;let we=S.isOrthographicCamera?ft:ft*Fe[pe],it=Fe[pe]-Fe[Q],F=Fe[ne]-Fe[pe],fe=Fe[Ue]-Fe[ne];Math.abs(F)>we&&Math.abs(F-it)>we&&Math.abs(F-fe)>we&&(z[F>0?pe:ne]=1)};for(let Q=0;Q<p;Q++)for(let pe=0;pe<h;pe++){let ne=Q*h+pe;pe+1<h&&Rt(ne,ne+1)&&(z[ne]=1),Q+1<p&&Rt(ne,ne+h)&&(z[ne]=1),pe>0&&pe+2<h&&Ie(ne-1,ne,ne+1,ne+2),Q>0&&Q+2<p&&Ie(ne-h,ne,ne+h,ne+2*h)}let St=g0(z,h,p,u),Xe=e.hatch??r!=="shaded",P=Math.max(5,7*d),w=Math.max(.6,.45*d),W=m0(e.inkColor||"#1a1a1a"),Y=r==="shaded"?.6:1;for(let Q=0;Q<We;Q++){let pe=Q*4,ne=St[Q]/255*Y,Ue=ve[Q];if(Xe&&Ue&8388608){let we=Ue&65535,it=Q%h,F=Q/h|0,fe=(we%2?it+F:it-F+1e6)+we*2.3*d,j=Math.abs((fe%P+P)%P-P/2);ne=Math.max(ne,Math.min(1,Math.max(0,w-(P/2-j)+.5))*.55)}if(ne>0)for(let we=0;we<3;we++)He[pe+we]=He[pe+we]*(1-ne)+W[we]*ne;f&&(He[pe+3]=Ue||St[Q]?255:0)}ye.putImageData(Me,0,0),Ee("ink");let ce=S.isOrthographicCamera,oe=ce?p/(S.top-S.bottom):null;S.updateMatrixWorld();let ze=Q=>new t.Vector3().setFromMatrixColumn(S.matrixWorld,Q).normalize(),Se=ze(2).negate(),De=S.position.clone(),gt=e.ortho?new t.Vector3(...e.ortho.center):i.cam?.target||De;De.addScaledVector(Se,gt.clone().sub(De).dot(Se));let _e={right:ze(0).toArray(),up:ze(1).toArray(),look:Se.toArray(),centre:De.toArray()};(e.scaleBar??!0)&&ce&&v0(ye,h,p,oe,d,i.model?.units||"mm"),e.label&&(ye.font=`${Math.round(12*d)}px system-ui, sans-serif`,ye.fillStyle="#333",ye.fillText(e.label,14*d,22*d));let ke=await new Promise(Q=>K.toBlob(Q,"image/png"));return Ee("png"),{blob:ke,width:h,height:p,pxPerUnit:oe,frame:_e,canvas:K,ids:e.ids?ve:void 0,timing:J}}function p0(i,e,t){for(let n=0;n<2;n++){let s=[];for(let r=1;r<t-1;r++)for(let o=1;o<e-1;o++){let a=r*e+o,c=i[a],l=i[a-1],d=i[a+1],h=i[a-e],p=i[a+e];if(!((l===c)+(d===c)+(h===c)+(p===c)>1)){for(let m of[l,d,h,p])if(m!==c&&(l===m)+(d===m)+(h===m)+(p===m)>=3){s.push(a,m);break}}}if(!s.length)break;for(let r=0;r<s.length;r+=2)i[s[r]]=s[r+1]}}function m0(i){let e=parseInt(i.replace("#",""),16);return[e>>16&255,e>>8&255,e&255]}function g0(i,e,t,n){let s=Math.max(0,Math.ceil(n/2)-1),r=new Uint8Array(e*t);if(s===0)for(let a=0;a<i.length;a++)r[a]=i[a]?255:0;else{let a=new Uint8Array(e*t);for(let c=0;c<t;c++){let l=-1e9,d=c*e;for(let h=0;h<e;h++)i[d+h]?l=h:h-l<=s&&(a[d+h]=1);l=1e9;for(let h=e-1;h>=0;h--)i[d+h]?(l=h,a[d+h]=1):l-h<=s&&(a[d+h]=1)}for(let c=0;c<e;c++){let l=-1e9;for(let d=0;d<t;d++){let h=d*e+c;a[h]&&(l=d),d-l<=s&&(r[h]=255)}l=1e9;for(let d=t-1;d>=0;d--){let h=d*e+c;a[h]&&(l=d),l-d<=s&&(r[h]=255)}}}let o=new Uint8Array(e*t);for(let a=1;a<t-1;a++)for(let c=1;c<e-1;c++){let l=a*e+c;if(r[l]){o[l]=255;continue}let d=r[l-1]+r[l+1]+r[l-e]+r[l+e]+(r[l-e-1]+r[l-e+1]+r[l+e-1]+r[l+e+1])/2;o[l]=Math.min(255,d/4)}return o}function v0(i,e,t,n,s,r){let o=e*.18/n,a=10**Math.floor(Math.log10(o)),c=[1,2,5,10].map(m=>m*a).filter(m=>m<=o).pop()||a,l=c*n,d=16*s,h=t-16*s,p=Math.max(1,1.5*s);i.fillStyle="#1a1a1a",i.fillRect(d,h-p,l,p);for(let m of[0,.5,1])i.fillRect(d+m*l-(m===1?p:0),h-(m===.5?4:7)*s,p,(m===.5?4:7)*s);i.font=`${Math.round(11*s)}px system-ui, sans-serif`,i.textBaseline="bottom",i.fillText(`${+c.toPrecision(3)} ${r}`,d,h-9*s)}var Mo=new TextDecoder;async function x0(i){let e=new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"));return new Response(e).arrayBuffer()}async function Sc(i,e){if(i instanceof ArrayBuffer)return i;if(ArrayBuffer.isView(i))return i.buffer.slice(i.byteOffset,i.byteOffset+i.byteLength);if(typeof Blob<"u"&&i instanceof Blob)return i.arrayBuffer();let t=await fetch(i,{cache:"no-cache"});if(!t.ok)throw new Error(`${i}: ${t.status} ${t.statusText}`);if(!e||!t.body)return t.arrayBuffer();let n=+t.headers.get("content-length")||0,s=[],r=t.body.getReader(),o=0;for(;;){let{done:l,value:d}=await r.read();if(l)break;s.push(d),o+=d.length,e(o,n)}let a=new Uint8Array(o),c=0;for(let l of s)a.set(l,c),c+=l.length;return a.buffer}async function Ec(i,e=""){let t=new Uint8Array(i);t[0]===31&&t[1]===139&&(i=await x0(i),t=new Uint8Array(i));let n=Mo.decode(t.subarray(0,5));if(n.startsWith("CVZ1"))return{kind:"model",model:y0(i)};if(xu(i)||/^solid/i.test(n)&&/\.stl$/i.test(e))return{kind:"model",model:vu(i,e)};let s=Mo.decode(t.subarray(0,64)).trimStart()[0];if(s==="{"||s==="["){let r=JSON.parse(Mo.decode(t));return Array.isArray(r)||r.models?{kind:"index",index:Array.isArray(r)?{models:r}:r}:{kind:"model",model:_0(r)}}if(/^solid/i.test(n))return{kind:"model",model:vu(i,e)};throw new Error(`${e||"file"}: not a model the viewer reads (.cvz, .json, .stl)`)}function y0(i){let e=new DataView(i),t=e.getUint32(4,!0),n=JSON.parse(Mo.decode(new Uint8Array(i,8,t))),s=8+t+(4-t%4)%4,r=(c,l)=>c?new l(i,s+c[0],c[1]/l.BYTES_PER_ELEMENT):null,o=(c,l)=>{let d=new Float32Array(c.length),h=[0,1,2].map(p=>(l[p+3]-l[p])/65535);for(let p=0;p<c.length;p+=3)for(let m=0;m<3;m++)d[p+m]=l[m]+c[p+m]*h[m];return d},a=n.meshes.map(c=>{let l=r(c.i,c.w===2?Uint16Array:Uint32Array);return{pos:o(r(c.p,Uint16Array),c.bb),idx:l instanceof Uint32Array?l.slice():Uint32Array.from(l),edges:c.e?o(r(c.e,Uint16Array),c.bb):null,soft:c.s?o(r(c.s,Uint16Array),c.bb):null,faces:c.f?gu(c.f):null,edgeInfo:c.g?gu(c.g):null}});return th(n,a)}function gu(i){let e=0;return i.map(([t,n,s,...r])=>{let o={t0:e,n:t,type:n,size:s,v:r};return e+=t,o})}function _0(i){let e=s=>{let r=atob(s),o=new Uint8Array(r.length);for(let a=0;a<r.length;a++)o[a]=r.charCodeAt(a);return o.buffer},t=i.meshes.map(s=>({pos:new Float32Array(e(s.p)),idx:s.w===2?Uint32Array.from(new Uint16Array(e(s.i))):new Uint32Array(e(s.i)),edges:null,soft:null})),n=i.parts.map(s=>({...s,e:typeof s.e=="number"&&s.e?[0,0,8*s.e]:s.e}));return th({...i,parts:n},t)}function th(i,e){return{title:i.title||"",units:i.units||"mm",note:i.note||"",time:i.time||"",v:i.v,views:i.views||[],meta:i.meta||{},out:i.out,bodies:i.bodies||[],meshes:e,parts:i.parts.map((t,n)=>({n:t.n||`part ${n+1}`,g:t.g||"",c:t.c||"#a8adb3",a:t.a??1,m:t.m??n,x:t.x||null,e:t.e||null,h:t.h||"",mat:t.mat||"",o:t.o,t:t.t,k:t.k||""}))}}function xu(i){return i.byteLength<84?!1:84+new DataView(i).getUint32(80,!0)*50===i.byteLength}function vu(i,e){let t;if(xu(i)){let a=new DataView(i),c=a.getUint32(80,!0);t=new Float32Array(c*9);for(let l=0;l<c;l++)for(let d=0;d<9;d++)t[l*9+d]=a.getFloat32(84+l*50+12+d*4,!0)}else{let a=[...Mo.decode(i).matchAll(/vertex\s+(\S+)\s+(\S+)\s+(\S+)/g)].flatMap(c=>[+c[1],+c[2],+c[3]]);t=Float32Array.from(a)}let n=new Map,s=[],r=new Uint32Array(t.length/3);for(let a=0;a<t.length;a+=3){let c=t[a]+","+t[a+1]+","+t[a+2],l=n.get(c);l===void 0&&(l=s.length/3,n.set(c,l),s.push(t[a],t[a+1],t[a+2])),r[a/3]=l}let o=e.replace(/\.[^.]+$/,"").split("/").pop()||"mesh";return th({title:o,parts:[{n:o,c:"#a8adb3"}]},[{pos:Float32Array.from(s),idx:r,edges:null,soft:null}])}var b0="rgba(255,255,255,0.82)";function nh(i){let e=1/0,t=1/0,n=-1/0,s=-1/0;for(let[r,o]of i)e=Math.min(e,r),t=Math.min(t,o),n=Math.max(n,r),s=Math.max(s,o);return[Math.floor(e),Math.floor(t),Math.ceil(n)-Math.floor(e)+1,Math.ceil(s)-Math.floor(t)+1]}function yu(i,e,t){let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++)i[s][1]>t!=i[r][1]>t&&e<(i[r][0]-i[s][0])*(t-i[s][1])/(i[r][1]-i[s][1])+i[s][0]&&(n=!n);return n}function _u(i,e,t=0,n=0){i.beginPath(),e.forEach(([s,r],o)=>o?i.lineTo(s-t,r-n):i.moveTo(s-t,r-n)),i.closePath()}function ih(i,e,t){let[n,s,r,o]=nh(e),a=document.createElement("canvas");a.width=Math.max(1,r),a.height=Math.max(1,o);let c=a.getContext("2d");_u(c,e,n,s),c.clip();for(let l of i)c.drawImage(l,-n,-s);if(t){let l=c.getImageData(0,0,a.width,a.height),d=l.data;for(let h=0;h<d.length;h+=4)d[h]>244&&d[h+1]>244&&d[h+2]>244&&(d[h+3]=0);c.putImageData(l,0,0)}return{c:a,bx:n,by:s}}function Tc(i,e,t){let{c:n,bx:s,by:r}=ih([i.canvas],e.poly,t);i.save(),_u(i,e.poly),t?(i.fillStyle=b0,i.fill()):(i.globalCompositeOperation="destination-out",i.fill()),i.restore(),i.drawImage(n,s+e.dx,r+e.dy)}async function Mu(i){if(i){let e=M0(i);if(await e.ping())return e}return sh()}function M0(i){i=i.replace(/\/$/,"");let e=async s=>{let r=await fetch(i+s,{cache:"no-store",targetAddressSpace:"loopback"});if(!r.ok)throw new Error((await r.json().catch(()=>({}))).error||`${r.status}`);return r},t=async(s,r,o)=>{let a=await fetch(i+s,{method:"POST",body:r,targetAddressSpace:"loopback",...o?{headers:{"Content-Type":"application/json"}}:{}}),c=await a.json().catch(()=>({}));if(!a.ok||c.ok===!1)throw new Error(c.error||`${a.status}`);return c},n=async s=>{let r=new Uint8Array(await s.arrayBuffer()),o="";for(let a=0;a<r.length;a+=32768)o+=String.fromCharCode.apply(null,r.subarray(a,a+32768));return btoa(o)};return{kind:"server",api:i,where:"the sketches folder on this computer",async ping(){try{return(await fetch(i+"/api/ping",{cache:"no-store",signal:AbortSignal.timeout(1500),targetAddressSpace:"loopback"})).ok}catch{return!1}},async importShot(s,r){let o=await t("/api/underlay",JSON.stringify({...s,image_png_b64:await n(r)}),!0);return{set:o.set||"shots",view:o.view}},async sheet(s,r){return{...await(await e(`/api/sheet?set=${encodeURIComponent(s)}&view=${encodeURIComponent(r)}`)).json(),store:"server"}},async underlay(s){return(await e(s.underlay)).blob()},async file(s,r,o){let a={png:".png",json:".pad.json",under:".underlay.png"}[o];try{return await(await e(`${s.stem}${r}${a}?t=${Date.now()}`)).blob()}catch{return null}},async save(s,r,o,a,c=""){await t(`/api/save/${s.set}/${s.view}/${r}.${o}${c}`,a)},async del(s,r){await t(`/api/delete/${s.set}/${s.view}/${r}`,null)},async gallery(){return(await(await e("/api/gallery")).json()).map(r=>({...r,img:async()=>(await e(r.img)).blob()}))},async agents(){return(await e("/api/agents")).json().catch(()=>[])},async send(s){return t("/api/send",JSON.stringify(s),!0)}}}var w0="cadview-sketches",bu=null;function S0(){return bu||(bu=new Promise((i,e)=>{let t=indexedDB.open(w0,1);t.onupgradeneeded=()=>{t.result.createObjectStore("pics",{keyPath:"id"}),t.result.createObjectStore("files")},t.onsuccess=()=>i(t.result),t.onerror=()=>e(t.error)})),bu}async function Ni(i,e,t){let n=await S0();return new Promise((s,r)=>{let o=n.transaction(i,e),a;Promise.resolve(t(...[].concat(i).map(c=>o.objectStore(c)))).then(c=>{a=c}),o.oncomplete=()=>s(a),o.onerror=()=>r(o.error),o.onabort=()=>r(o.error)})}var Ir=i=>new Promise((e,t)=>{i.onsuccess=()=>e(i.result),i.onerror=()=>t(i.error)});function sh(){let i=(t,n,s)=>`${t.view}/${n}.${s}`,e=async t=>{let n=await Ni("files","readonly",s=>Ir(s.getAllKeys(IDBKeyRange.bound(t+"/",t+"/\uFFFF"))));return[...new Set(n.map(s=>+(/\/(\d+)\.png$/.exec(s)||[])[1]).filter(Boolean))].sort((s,r)=>s-r)};return{kind:"browser",where:"this browser only, until the sketches server can be reached",async ping(){return!0},async importShot(t,n){let s="b"+Date.now().toString(36),{image_png_b64:r,...o}=t;return await Ni(["pics","files"],"readwrite",(a,c)=>{a.put({id:s,req:o,t:Date.now(),taken:new Date().toISOString().slice(0,19).replace("T"," ")}),c.put(n,s+"/picture")}),{set:"browser",view:s}},async sheet(t,n){let s=await Ni("pics","readonly",o=>Ir(o.get(n)));if(!s)throw new Error("no picture "+n+" in this browser");let r=s.req;return{set:"browser",view:n,store:"browser",width_px:r.width_px,height_px:r.height_px,px_per_mm:r.px_per_mm||null,to_scale:!!r.to_scale,model:r.version_name||r.model||"",version:r.version,label:r.view||"",sheets:await e(n),views:[]}},async underlay(t){return Ni("files","readonly",n=>Ir(n.get(t.view+"/picture")))},async file(t,n,s){let r=await Ni("files","readonly",o=>Ir(o.get(i(t,n,s))));return r?r instanceof Blob?r:new Blob([r]):null},async save(t,n,s,r,o=""){let a=r instanceof Blob?r:new Blob([r],{type:"application/json"});await Ni(["files","pics"],"readwrite",(c,l)=>{if(c.put(a,i(t,n,s)),s==="png"){let d=l.get(t.view);d.onsuccess=()=>{let h=d.result;h&&(h.ink||(h.ink={}),h.ink[n]=/ink=1/.test(o),h.edited||(h.edited={}),h.edited[n]=/edited=1/.test(o),h.t=Date.now(),l.put(h))}}})},async del(t,n){await Ni("files","readwrite",s=>{for(let r of["png","json","under"])s.delete(i(t,n,r))})},async gallery(){let t=await Ni("pics","readonly",s=>Ir(s.getAll())),n=[];for(let s of t)for(let r of await e(s.id)){if(!s.ink?.[r])continue;let o=s.req;n.push({set:"browser",view:s.id,n:r,t:s.t/1e3,local:!0,model:o.model||"",version:o.version,version_name:o.version_name||"",taken:s.taken,img:()=>E0(this,s.id,r)})}return n},async agents(){return[]},async send(){throw new Error("the sketches server is not running: the sketch is kept in this browser and goes to the server next time")},async syncTo(t){let n=await Ni("pics","readonly",r=>Ir(r.getAll())),s=0;for(let r of n){let o=(await e(r.id)).filter(c=>r.ink?.[c]),a={view:r.id};if(o.length){let c=await this.underlay(a),l=await t.importShot({...r.req,taken:r.taken},c),d=await t.sheet(l.set,l.view);for(let h of o){let p=await this.file(a,h,"under");p&&await t.save(d,h,"under",p),await t.save(d,h,"png",await this.file(a,h,"png"),`?ink=1&edited=${r.edited?.[h]?1:0}`);let m=await this.file(a,h,"json");m&&await t.save(d,h,"json",m)}s++}await Ni(["pics","files"],"readwrite",(c,l)=>{c.delete(r.id),l.delete(IDBKeyRange.bound(r.id+"/",r.id+"/\uFFFF"))})}return s}}}async function E0(i,e,t){let n={view:e},[s,r,o]=await Promise.all([i.underlay(n),i.file(n,t,"under"),i.file(n,t,"png")]),a=await createImageBitmap(r||s),c=new OffscreenCanvas(a.width,a.height),l=c.getContext("2d");return l.drawImage(a,0,0),o&&l.drawImage(await createImageBitmap(o),0,0),c.convertToBlob({type:"image/jpeg",quality:.8})}var Ac={red:"rgb(220,40,40)",blue:"rgb(40,80,220)",green:"rgb(40,160,60)",black:"rgb(20,20,20)"},wu=[.3,.6,1.2],Su=5,Eu=.45,T0=1200,A0="http://www.w3.org/2000/svg",C0={draw:"Pen draws \xB7 right button + drag pans \xB7 middle button + drag zooms (up = in), middle click fits",lasso1:"Lasso, step 1 of 2: draw a loop round what you want to move",lasso2:"Lasso, step 2 of 2: put the pen down inside the loop and drag \xB7 tap outside to start over \xB7 a colour to draw again",lasso3:"Let go to drop it \xB7 it stays selected, so you can drag again \xB7 undo puts it back",looping:"Close the loop round it, then lift the pen"},Tu={erase:'<path d="M4 16l8-8 6 6-5 5H8z M9 19h11"/>',lasso:'<path d="M12 4c5 0 8 2.5 8 5.5S16.5 15 12 15c-1.5 0-3-.3-4-.8" stroke-dasharray="2.5 2.5"/><path d="M8 14.2C5.5 13.3 4 11.6 4 9.5 4 6.5 7.5 4 12 4"/><path d="M7 14.5c-1 1.5-1 3.5 1 4.5"/>',undo:'<path d="M9 7L4 12l5 5 M4 12h11a5 5 0 010 10h-3"/>',redo:'<path d="M15 7l5 5-5 5 M20 12H9a5 5 0 000 10h3"/>',zout:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20 20 M7.5 10.5h6"/>',zin:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20 20 M7.5 10.5h6 M10.5 7.5v6"/>',fit:'<path d="M4 9V4h5 M15 4h5v5 M20 15v5h-5 M9 20H4v-5"/>',fade:'<circle cx="12" cy="12" r="7"/><path d="M12 5v14"/>',bin:'<path d="M5 7h14 M10 7V5h4v2 M7 7l1 12h8l1-12 M10.5 10.5v5.5 M13.5 10.5v5.5"/>'},_t=(i,e={},...t)=>{let n=document.createElement(i);for(let[s,r]of Object.entries(e))r!=null&&r!==!1&&(s==="text"?n.textContent=r:s==="html"?n.innerHTML=r:s.startsWith("on")?n[s]=r:n.setAttribute(s,r===!0?"":r));return n.append(...t.filter(Boolean)),n},Un=(i,e,t={})=>_t("button",{type:"button","data-tip":e,"aria-label":i?null:e.split(/[.:(]/)[0],text:i,...t}),ys=(i,e,t={})=>Un("",e,{class:"cv-sk-ic",html:`<svg viewBox="0 0 24 24" aria-hidden="true">${Tu[i]}</svg>`,...t}),R0=i=>new Promise((e,t)=>{let n=new Image;n.onload=()=>e(n),n.onerror=()=>t(new Error("picture did not load")),n.src=i}),rh=(i,e)=>[(i[0]+e[0])/2,(i[1]+e[1])/2,(i[2]+e[2])/2],Cc=i=>new Promise(e=>i.toBlob(e,"image/png"));function Au(i,e){let t=e.say||(()=>{}),n=null,s={ink:"red",size:1,erase:!1,select:!1},r=null,o=null,a={s:1,x:0,y:0},c=null,l=null,d=!1,h=!1,p=!1,m=[],u=v=>{let C=URL.createObjectURL(v);return m.push(C),C},_=async v=>v?R0(u(v)):null,g=Object.keys(Ac).map(v=>Un("",{red:"Red: structure, load path (R)",blue:"Blue: cables, clearance (U)",green:"Green: alternatives, notes (G)",black:"Black: general (K)"}[v],{class:"cv-sk-ink","data-ink":v,onclick:()=>un(v)})),f=[0,1,2].map(v=>Un("",["Fine (1)","Medium (2)","Bold (3)"][v],{class:"cv-sk-size",html:`<i style="--d:${[4,8,13][v]}px"></i>`,onclick:()=>{s.size=v,sn()}})),S={erase:ys("erase","Eraser (E). The pen's eraser end works too",{onclick:()=>{s.erase=!s.erase,di(!1)}}),lasso:Un("Lasso","Select: draw round an area, then drag from inside it to move picture and ink together (L)",{class:"cv-sk-lasso",html:`<svg viewBox="0 0 24 24" aria-hidden="true">${Tu.lasso}</svg><span>Lasso</span>`,onclick:()=>di(!s.select)}),undo:ys("undo","Undo (Cmd+Z)",{onclick:()=>w()}),redo:ys("redo","Redo (Shift+Cmd+Z)",{onclick:()=>W()}),zout:ys("zout","Zoom out (\u2212)",{onclick:()=>ve(1/1.5)}),zpct:_t("span",{class:"cv-sk-pct","data-tip":"100 % is one picture pixel per screen pixel"}),zin:ys("zin","Zoom in (+)",{onclick:()=>ve(1.5)}),fit:ys("fit","Fit (0, or a middle click)",{onclick:()=>{He(),K=!1}}),fade:ys("fade","Fade the picture under the ink (F)",{onclick:()=>{E.classList.toggle("cv-sk-faded"),S.fade.setAttribute("aria-pressed",String(E.classList.contains("cv-sk-faded")))}}),prev:Un("\u2039","The sheet before ([)",{class:"cv-sk-step",onclick:()=>ae(-1)}),which:_t("span",{class:"cv-sk-which"}),next:Un("\u203A","The sheet after (])",{class:"cv-sk-step",onclick:()=>ae(1)}),add:Un("New sheet","A blank sheet on this picture; the one you are on is kept",{onclick:()=>Pe()}),del:ys("bin","Delete this sheet (asks first; it is filed away, never erased)",{onclick:()=>Ce()}),list:Un("Sketches","Every sketch you have kept, newest first: open one to look at it or draw more",{"aria-expanded":"false",onclick:()=>Yt()}),copy:Un("Copy","Copy this sheet, picture and ink together, to paste anywhere",{onclick:()=>yn()}),down:Un("Download","Save this sheet, picture and ink together, as a PNG",{onclick:()=>dn()}),send:Un("Send to agent","Send this sheet, and a note if you like, to an agent",{"aria-expanded":"false",onclick:()=>En(ee,S.send)}),help:Un("?","Every pen gesture and tool",{"aria-expanded":"false",onclick:()=>En(Ee,S.help)}),done:Un("Done","Save and go back to the 3-D view (Esc)",{class:"cv-primary",onclick:()=>Ti()})},A=_t("span",{class:"cv-sk-status",role:"status"}),M=_t("span",{class:"cv-sk-where"}),k=_t("span",{class:"cv-sk-local",hidden:!0,text:"In this browser","data-tip":"The sketches server on this computer could not be reached (not running, or Chrome kept this page from it). Your sketch is kept in this browser and moves to the sketches folder the next time sketch mode reaches the server. Start it with: python -m cadview pad"}),L=_t("select",{class:"cv-sk-views",hidden:!0,"data-tip":"The other pictures of this set","aria-label":"Picture",onchange:()=>ht(r.set,L.value)}),D=(...v)=>_t("div",{class:"cv-sk-grp"},...v),V=_t("div",{class:"cv-sk-bar"},D(...g),D(S.erase,S.lasso),D(...f),D(S.undo,S.redo),D(S.zout,S.zpct,S.zin,S.fit,S.fade),D(L,S.prev,S.which,S.next,S.add,S.del),_t("div",{class:"cv-sk-gap"}),M,k,S.list,S.copy,S.down,S.send,S.help,A,S.done),b=_t("img",{alt:"",draggable:"false"}),E=_t("div",{class:"cv-sk-stage"},b),B=_t("div",{class:"cv-sk-cursor"}),Z=_t("div",{class:"cv-sk-board"},E,B),$=_t("div",{class:"cv-sk-hint"}),re=_t("textarea",{rows:"3",placeholder:"A note, if you like (or just send: the sketch is the message)"}),ue=_t("select",{"aria-label":"Who gets it"}),J=_t("span",{class:"cv-sk-msg"}),ge=Un("Send","Save the sheet and send it",{class:"cv-primary",onclick:()=>hi()}),ee=_t("div",{class:"cv-sk-panel",hidden:!0},_t("b",{text:"Send to agent"}),_t("label",{},_t("span",{text:"To"}),ue),re,_t("div",{class:"cv-sk-row"},J,Un("Cancel","Close this",{onclick:()=>En(ee,S.send,!1)}),ge)),Ee=_t("div",{class:"cv-sk-panel cv-sk-wide",hidden:!0,html:`<b>Sketch</b>
    <h4>Pen</h4><ul><li><b>Draw</b>: pen down. Pressure sets the width.</li><li><b>Pan</b>: hold the pen's lower button and drag.</li>
    <li><b>Zoom</b>: hold the upper button and drag up (in) or down (out). A click of it fits the picture.</li><li><b>Erase</b>: the eraser button, or the pen's eraser end.</li></ul>
    <h4>Move things: the lasso</h4><ol><li>Tap <b>Lasso</b>.</li><li>Draw a loop round what to move.</li><li>Put the pen down inside the loop and drag it.</li><li>It stays selected: drag again to adjust. Tap outside to let go; tap a colour to draw again.</li></ol>
    <p>Picture and ink move together; a faint ghost stays where it came from. Undo puts it back. The agent reads each move in mm.</p>
    <h4>Sheets</h4><p>Each picture keeps its own sheets: \u2039 \u203A steps through them, <b>New sheet</b> starts a blank one, the bin files one away (never erased). It saves by itself, and anything you draw on is kept for good. <b>Sketches</b> lists every one you have kept.</p>
    <h4>Keys (extras)</h4><p>R U G K inks \xB7 E eraser \xB7 L lasso \xB7 1 2 3 sizes \xB7 F fade \xB7 0 fit \xB7 + \u2212 zoom \xB7 [ ] sheets \xB7 Cmd+Z undo \xB7 Esc done</p>`}),Te=_t("div",{class:"cv-sk-list",hidden:!0,role:"listbox","aria-label":"Sketches"}),$e=[...i.classList].filter(v=>v==="cv-dark"||v==="cv-light").join(" "),at=_t("div",{class:`cv cv-sk ${$e}`,role:"dialog","aria-modal":"true","aria-label":"Sketch"},V,Z,$,ee,Ee,Te);document.body.append(at),e.tips?.(at);function bt(){let v=V.getBoundingClientRect(),C=v.width&&document.elementFromPoint(v.left+Math.min(40,v.width/2),v.top+v.height/2);return C&&!at.contains(C)&&(console.error("cadview sketch: toolbar covered by",C),document.body.append(at),at.style.zIndex="2147483647"),!C||at.contains(C)}let H=()=>Z.getBoundingClientRect(),K=!1;function ye(){E.style.transform=`translate(${a.x}px,${a.y}px) scale(${a.s})`,o&&(o.T={...a}),S.zpct.textContent=Math.round(a.s*100)+"%",rn()}let Me=()=>{let v=H();return Math.min((v.width-24)/r.width_px,(v.height-40)/r.height_px)};function He(){if(!r)return;let v=H(),C=Me();a={s:C,x:(v.width-r.width_px*C)/2,y:(v.height-28-r.height_px*C)/2},ye()}function We(v,C,I){K=!0;let q=Math.min(4,Math.max(Me()*.5,a.s*I)),de=q/a.s;a={s:q,x:v-(v-a.x)*de,y:C-(C-a.y)*de},ye()}let ve=v=>{let C=H();We(C.width/2,C.height/2,v)},wt=v=>{let C=H();return[v.clientX-C.left,v.clientY-C.top]},lt=v=>{let[C,I]=wt(v);return[(C-a.x)/a.s,(I-a.y)/a.s]};function xt(v,C){v.globalCompositeOperation=C.erase?"destination-out":"source-over",v.strokeStyle=v.fillStyle=Ac[C.ink]||Ac.black,v.lineCap=v.lineJoin="round"}function z(v,C,I){let q=I===1?C[0]:rh(C[I-2],C[I-1]),de=C[I-1],be=rh(C[I-1],C[I]);v.lineWidth=Math.max(.5,de[2]),v.beginPath(),v.moveTo(q[0],q[1]),v.quadraticCurveTo(de[0],de[1],be[0],be[1]),v.stroke()}function Rt(v,C){let I=C.length;if(I===1){v.beginPath(),v.arc(C[0][0],C[0][1],Math.max(.5,C[0][2]/2),0,7),v.fill();return}let q=rh(C[I-2],C[I-1]),de=C[I-1];v.lineWidth=Math.max(.5,de[2]),v.beginPath(),v.moveTo(q[0],q[1]),v.lineTo(de[0],de[1]),v.stroke()}let Fe=(v,C,I)=>{v.save(),xt(v,C),I(),v.restore()};function ft(v,C){if(C.move)return Tc(v,C,!1);Fe(v,C,()=>{for(let I=1;I<C.pts.length;I++)z(v,C.pts,I);Rt(v,C.pts)})}function Ie(v){let C=v.ctx;C.clearRect(0,0,v.canvas.width,v.canvas.height),v.base&&C.drawImage(v.base,0,0),v.strokes.forEach(I=>ft(C,I)),(v.uc||v.uEdited||v.strokes.some(I=>I.move))&&gt(v)}function St(v){let C=wu[s.size]*(r.px_per_mm||4)*(l&&l.erase?Su:1);return v.pointerType!=="pen"?C*.7:C*(.2+.8*Math.pow(v.pressure||0,.8))}function Xe(v){let[C,I]=lt(v),q=St(v),de=l.pts,be=l.sm;l.raw=[C,I,be?be[2]:q],be?(be[0]+=(C-be[0])*Eu,be[1]+=(I-be[1])*Eu,be[2]+=(q-be[2])*.5):l.sm=[C,I,q];let Le=l.sm.map(je=>Math.round(je*10)/10),qe=de[de.length-1];qe&&Math.hypot(Le[0]-qe[0],Le[1]-qe[1])<.6||(de.push(Le),de.length>1&&Fe(o.ctx,l,()=>z(o.ctx,de,de.length-1)))}function P(){if(!l)return;let v={ink:l.ink,erase:l.erase,pts:l.pts},C=l.raw;if(l=null,!v.pts.length)return;let I=v.pts[v.pts.length-1];C&&Math.hypot(C[0]-I[0],C[1]-I[1])>=.6&&(v.pts.push(C.map(q=>Math.round(q*10)/10)),Fe(o.ctx,v,()=>z(o.ctx,v.pts,v.pts.length-1))),Fe(o.ctx,v,()=>Rt(o.ctx,v.pts)),o.strokes.push(v),o.redo=[],pe()}function w(){if(!o?.strokes.length)return;Se();let v=o.strokes.pop();o.uDirty||(o.uDirty=!!v.move),o.redo.push(v),Ie(o),pe()}function W(){if(!o?.redo.length)return;Se();let v=o.redo.pop();o.uDirty||(o.uDirty=!!v.move),o.strokes.push(v),Ie(o),pe()}let Y={poly:null,lasso:null,grab:null,float:null},ce=document.createElementNS(A0,"svg");ce.setAttribute("class","cv-sk-sel"),ce.innerHTML='<polygon class="hole"/><polygon class="ants"/><polyline class="lasso"/>';let oe=v=>v?v.map(C=>C.join(",")).join(" "):"";function ze(){let[v,C,I]=ce.children;C.setAttribute("points",oe(Y.poly)),I.setAttribute("points",oe(Y.lasso)),v.setAttribute("points",oe(Y.grab?.poly)),Tn()}function Se(){Y.poly=Y.lasso=Y.grab=null,Y.float?.remove(),Y.float=null,ze()}async function De(v){return v.uc||(v.uc=_t("canvas",{class:"cv-sk-uc",width:r.width_px,height:r.height_px}),v.uBase||(v.uBase=b)),v.uc}async function gt(v){let C=v.strokes.filter(de=>de.move);if(!C.length&&!v.uEdited){v.uc&&(v.uc.remove(),v.uc=null),v===o&&it();return}let I=await De(v),q=I.getContext("2d");q.globalCompositeOperation="source-over",q.clearRect(0,0,I.width,I.height),q.drawImage(v.uBase,0,0),C.forEach(de=>Tc(q,de,!0)),v===o&&it()}function _e(v){let[C,I]=lt(v);if(Y.poly&&yu(Y.poly,C,I)){let q=ih([o.uc||b,o.canvas],Y.poly,!0);Y.float=q.c,Y.float.className="cv-sk-float",Object.assign(Y.float.style,{left:q.bx+"px",top:q.by+"px"}),Y.grab={x:C,y:I,poly:Y.poly,bx:q.bx,by:q.by,dx:0,dy:0},it(),ze();return}Y.poly=null,Y.lasso=[[Math.round(C),Math.round(I)]],ze()}function ke(v){let[C,I]=lt(v);if(Y.grab){let q=Y.grab;q.dx=Math.round(C-q.x),q.dy=Math.round(I-q.y),Object.assign(Y.float.style,{left:q.bx+q.dx+"px",top:q.by+q.dy+"px"})}else if(Y.lasso){let q=Y.lasso[Y.lasso.length-1];Math.hypot(C-q[0],I-q[1])>2/a.s&&Y.lasso.push([Math.round(C),Math.round(I)]),ze()}}async function Q(){if(Y.grab){let v=Y.grab;if(Y.grab=null,Y.float?.remove(),Y.float=null,v.dx||v.dy){let C={move:!0,poly:v.poly,dx:v.dx,dy:v.dy};o.strokes.push(C),o.redo=[],o.uDirty=!0,Tc(o.ctx,C,!1),await gt(o),Y.poly=v.poly.map(([I,q])=>[I+v.dx,q+v.dy]),pe()}ze()}else if(Y.lasso){let v=Y.lasso;Y.lasso=null;let[,,C,I]=nh(v);Y.poly=v.length>3&&C*a.s>8&&I*a.s>8?v:null,ze()}}function pe(){o&&(o.dirty=!0,Ue("unsaved"),clearTimeout(o.timer),o.timer=setTimeout(()=>ne(o),T0),sn())}async function ne(v){if(clearTimeout(v.timer),!(!v.dirty||v.deleted)){v.dirty=!1,Ue("saving");try{v.uDirty&&v.uc&&await n.save(r,v.n,"under",await Cc(v.uc)),v.uDirty=!1;let C=v.history.length+v.strokes.length>0||v.base?1:0;await n.save(r,v.n,"png",await Cc(v.canvas),`?ink=${C}&edited=${v.uc?1:0}`),await n.save(r,v.n,"json",new Blob([JSON.stringify({strokes:v.history.concat(v.strokes),resumed_from_png:!!v.base})],{type:"application/json"})),r.sheets.includes(v.n)||r.sheets.push(v.n),e.onSaved?.({set:r.set,view:r.view,n:v.n}),Ue(v.dirty?"unsaved":n.kind==="browser"?"saved in this browser":"saved"),j()}catch(C){v.dirty=!0,Ue("not saved, retrying: "+C.message,!0),clearTimeout(v.timer),v.timer=setTimeout(()=>ne(v),4e3)}}}function Ue(v,C){A.textContent=v,A.classList.toggle("cv-sk-err",!!C)}async function we(v){let C=_t("canvas",{class:"cv-sk-ink-c",width:r.width_px,height:r.height_px}),I={n:v,canvas:C,ctx:C.getContext("2d"),strokes:[],redo:[],history:[],base:null,dirty:!1,T:null};if(r.sheets.includes(v)){try{I.base=await _(await n.file(r,v,"png"))}catch{}try{I.history=JSON.parse(await(await n.file(r,v,"json"))?.text()||"{}").strokes||[]}catch{}if(I.history.some(q=>q.move)){I.uEdited=!0;try{I.uBase=await _(await n.file(r,v,"under"))||void 0}catch{}}}return Ie(I),I}function it(){for(let v of[...E.children])v!==b&&v.remove();b.style.visibility=o.uc?"hidden":"visible",o.uc&&E.append(o.uc),ce.setAttribute("width",r.width_px),ce.setAttribute("height",r.height_px),ce.setAttribute("viewBox",`0 0 ${r.width_px} ${r.height_px}`),E.append(o.canvas,ce),Y.float&&E.append(Y.float)}function F(v){o=v,Se(),it(),v.T?(a={...v.T},ye()):He(),j(),sn()}let fe=()=>[...new Set([...r.sheets,o.n])].sort((v,C)=>v-C);function j(){if(!o)return;let v=fe(),C=v.indexOf(o.n);S.which.textContent=`sheet ${C+1}/${v.length}`,S.prev.disabled=C<=0,S.next.disabled=C>=v.length-1}async function ae(v){let C=fe(),I=C[C.indexOf(o.n)+v];if(I===void 0)return;await ne(o);let q=o.T,de=await we(I);de.T=q,F(de)}async function Pe(){o.dirty=!0,await ne(o);let v=await we(Math.max(0,...r.sheets,o.n)+1);v.T=o.T,F(v),v.dirty=!0,await ne(v)}async function Ce(){let v=o;if(!confirm(`Delete sheet ${fe().indexOf(v.n)+1}?

It leaves the list but is kept in the deleted folder, so it can be brought back.`))return;clearTimeout(v.timer),v.dirty=!1,v.deleted=!0,Se();try{await n.del(r,v.n)}catch(q){Ue("not deleted: "+q.message,!0);return}r.sheets=r.sheets.filter(q=>q!==v.n);let C=r.sheets.filter(q=>q<v.n).pop()??r.sheets[0]??1,I=await we(C);I.T=v.T,F(I),Ue("deleted (kept in deleted/)")}async function ht(v,C,I,q){o?.dirty&&await ne(o),Ue("loading"),r=await n.sheet(v,C),b.src=u(I||await n.underlay(r)),await b.decode().catch(()=>{}),b.width=r.width_px,b.height=r.height_px,E.style.width=r.width_px+"px",E.style.height=r.height_px+"px",L.hidden=!(r.views?.length>1),L.textContent="";for(let de of r.views||[])L.append(_t("option",{value:de,text:de,selected:de===r.view}));M.textContent=[r.model||(/^(shots|browser)$/.test(r.set)?"":r.set),r.to_scale?`${+r.px_per_mm.toFixed(2)} px/mm`:"not to scale"].filter(Boolean).join(" \xB7 "),M.dataset.tip=`${r.set} \xB7 ${r.view}`+(r.to_scale?" \xB7 to scale: the ink is read back in mm":" \xB7 orientation only: the ink is read back in pixels")+` \xB7 kept in ${n.where}`,k.hidden=n.kind!=="browser",o=null,K=!1,F(await we(q??Math.max(1,...r.sheets))),Ue(n.kind==="browser"?"ready (this browser)":"ready"),requestAnimationFrame(bt)}let Ft=!1;async function Yt(v=Te.hidden){if(Te.hidden=!v,S.list.setAttribute("aria-expanded",String(v)),S.list.setAttribute("aria-pressed",String(v)),!!v){Te.textContent="Loading\u2026";try{let C=await n.gallery(),I=(e.model||"").toLowerCase(),q=qe=>!I||[qe.model,qe.version_name].some(je=>je&&je.toLowerCase()===I),de=Ft?C:C.filter(q);Te.textContent="";let be=_t("div",{class:"cv-seg"},...[["This model",!1],["All models",!0]].map(([qe,je])=>Un(qe,je?"Every model's sketches":`Sketches of ${e.model||"this model"}`,{"aria-pressed":String(Ft===je),onclick:()=>{Ft=je,Yt(!0)}})));Te.append(_t("div",{class:"cv-sk-lhead"},_t("b",{text:"Sketches"}),I?be:null,_t("span",{class:"cv-sk-lnote",text:`${de.length} kept${n.kind==="browser"?" in this browser":""}`}),Un("\u2715","Close the list (Esc)",{class:"cv-x",onclick:()=>Yt(!1)}))),de.length||Te.append(_t("p",{text:Ft||!I?"Nothing kept yet: a sheet is kept once you draw on it.":`No sketches of ${e.model} yet. "All models" shows the rest.`}));let Le=new Map;for(let qe of de){let je=(Ft?(qe.model||qe.set)+" \xB7 ":"")+(qe.version?"v"+qe.version+(qe.version_name?" \xB7 "+qe.version_name:""):qe.version_name||"no version");Le.has(je)||Le.set(je,[]),Le.get(je).push(qe)}for(let[qe,je]of Le){let tt=_t("div",{class:"cv-sk-cards"});Te.append(_t("h4",{text:qe}),tt);for(let ct of je.slice(0,60)){let Tt=_t("img",{alt:""}),Vt=new Date(ct.t*1e3);tt.append(_t("button",{type:"button",class:"cv-sk-card","data-tip":`${ct.view}, sheet ${ct.n} \xB7 ${Vt.toLocaleString()}${ct.local?" \xB7 in this browser only":""}`,"aria-selected":String(!!r&&ct.set===r.set&&ct.view===r.view&&ct.n===o?.n),onclick:async()=>{Yt(!1),await ht(ct.set,ct.view,null,ct.n)}},Tt,_t("span",{text:Vt.toLocaleDateString(void 0,{month:"short",day:"numeric"})+" "+Vt.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"})+(ct.n>1?` \xB7 sheet ${ct.n}`:"")}))),ct.img().then(Ot=>{Tt.src=u(Ot)}).catch(()=>{})}}}catch(C){Te.textContent="Could not list the sketches: "+C.message}}}function et(){let v=_t("canvas",{width:r.width_px,height:r.height_px}),C=v.getContext("2d");return C.drawImage(o.uc||b,0,0),C.drawImage(o.canvas,0,0),v}async function yn(){try{await navigator.clipboard.write([new ClipboardItem({"image/png":Cc(et())})]),Ue("copied: paste it anywhere")}catch(v){Ue("not copied ("+v.message+"): use Download",!0)}}async function dn(){let v=_t("a",{href:u(await Cc(et())),download:`${(r.model||r.set).replace(/[^\w.-]+/g,"_")}_${r.view}_${o.n}.png`});document.body.append(v),v.click(),v.remove()}async function Ei(){let v=await n.agents().catch(()=>[]);ue.textContent="";for(let I of v)ue.append(_t("option",{value:I.id,text:I.name}));let C=localStorage.getItem("cadview.agent");C&&v.some(I=>I.id===C)&&(ue.value=C),ge.disabled=!v.length,v.length||(J.textContent=n.kind==="browser"?"Sending needs the sketches server on this computer (python -m cadview pad). The sketch is kept; it goes over next time.":"No agent takes sketches yet (agents.json).")}async function hi(){let v=ue.value;localStorage.setItem("cadview.agent",v),ge.disabled=!0,J.textContent="Saving the sheet\u2026";try{o.dirty=!0,await ne(o),await new Promise(I=>setTimeout(I,1800));let C=await n.send({agent:v,set:r.set,view:r.view,n:o.n,note:re.value});re.value="",J.textContent=`Sent to ${C.to}.`,Ue(`sent to ${C.to}`),setTimeout(()=>En(ee,S.send,!1),1500)}catch(C){J.textContent="Not sent: "+C.message}ge.disabled=!1}function En(v,C,I=v.hidden){for(let[q,de]of[[ee,S.send],[Ee,S.help]])q.hidden=q!==v||!I,de.setAttribute("aria-expanded",String(!q.hidden));I&&v===ee&&(J.textContent="",Ei(),re.focus())}function Tn(){let v=s.select?Y.grab?"lasso3":Y.lasso?"looping":Y.poly?"lasso2":"lasso1":"draw";$.textContent=C0[v],$.classList.toggle("cv-sk-hl",v!=="draw")}function sn(){g.forEach(v=>v.setAttribute("aria-pressed",String(!s.erase&&!s.select&&v.dataset.ink===s.ink))),f.forEach((v,C)=>v.setAttribute("aria-pressed",String(C===s.size))),S.erase.setAttribute("aria-pressed",String(s.erase&&!s.select)),S.lasso.setAttribute("aria-pressed",String(s.select)),Z.classList.toggle("cv-sk-selecting",s.select),o&&(S.undo.disabled=!o.strokes.length,S.redo.disabled=!o.redo.length),Tn(),rn()}function rn(){if(!r)return;let v=Math.max(4,wu[s.size]*(r.px_per_mm||4)*(s.erase?Su:1)*a.s);B.style.width=B.style.height=v+"px",B.style.borderColor=s.erase?"rgba(0,0,0,.6)":Ac[s.ink]}let un=v=>{s.ink=v,s.erase=s.select=!1,Se(),sn()},di=v=>{s.select=v,v||Se(),sn()};Z.addEventListener("pointerdown",v=>{if(!(!o||c||l)){v.preventDefault();try{Z.setPointerCapture(v.pointerId)}catch{}if(h||v.button===1||v.button===2||v.pointerType==="touch"){let[C,I]=wt(v);c={x:C,y:I,tx:a.x,ty:a.y,s:a.s,zoom:v.button===1&&!h,moved:0},Z.classList.add(c.zoom?"cv-sk-zooming":"cv-sk-panning")}else s.select&&v.button===0?(d=!0,_e(v)):(v.button===0||v.button===5)&&(l={ink:s.ink,erase:s.erase||v.button===5||(v.buttons&32)!==0,pts:[],sm:null},Xe(v))}}),Z.addEventListener("pointermove",v=>{let[C,I]=wt(v);if(B.style.display="block",B.style.left=C+"px",B.style.top=I+"px",c){c.moved=Math.max(c.moved,Math.hypot(C-c.x,I-c.y)),c.zoom?(a={s:c.s,x:c.tx,y:c.ty},We(c.x,c.y,Math.exp((c.y-I)/150))):(K=!0,a.x=c.tx+C-c.x,a.y=c.ty+I-c.y,ye());return}if(d)return ke(v);if(!l)return;let q=v.getCoalescedEvents?v.getCoalescedEvents():[];(q.length?q:[v]).forEach(Xe)});let Lt=()=>{c&&(c.zoom&&c.moved<4&&(He(),K=!1),c=null,Z.classList.remove("cv-sk-panning","cv-sk-zooming")),d&&(d=!1,Q()),P()};Z.addEventListener("pointerup",Lt),Z.addEventListener("pointercancel",Lt),Z.addEventListener("pointerleave",()=>{l||(B.style.display="none")}),Z.addEventListener("contextmenu",v=>v.preventDefault()),Z.addEventListener("wheel",v=>{v.preventDefault();let[C,I]=wt(v);We(C,I,Math.exp(-v.deltaY*(v.ctrlKey?.01:.0015)))},{passive:!1});let zt=new ResizeObserver(()=>{at.style.setProperty("--cv-sk-bar",V.offsetHeight+"px"),o&&!K&&He()});zt.observe(Z),zt.observe(V);let Xn=v=>v.target.closest?.("input, textarea, select, [contenteditable]");function _n(v){if(Xn(v))return;v.stopPropagation();let C=v.metaKey||v.ctrlKey,I=v.key.toLowerCase();if(I===" "){h=!0,Z.classList.add("cv-sk-pan"),v.preventDefault();return}if(C&&I==="z"){v.preventDefault(),v.shiftKey?W():w();return}if(C&&I==="y"){v.preventDefault(),W();return}if(C&&I==="s"){v.preventDefault(),o&&(o.dirty=!0,ne(o));return}if(C)return;let q={r:()=>un("red"),u:()=>un("blue"),g:()=>un("green"),k:()=>un("black"),e:()=>S.erase.click(),b:()=>{s.erase=!1,di(!1)},l:()=>di(!s.select),1:()=>{s.size=0,sn()},2:()=>{s.size=1,sn()},3:()=>{s.size=2,sn()},0:He,"=":()=>ve(1.5),"+":()=>ve(1.5),"-":()=>ve(1/1.5),f:()=>S.fade.click(),"[":()=>ae(-1),"]":()=>ae(1),escape:()=>{Te.hidden?!ee.hidden||!Ee.hidden?En(ee,S.send,!1):Y.poly||Y.lasso?Se():Ti():Yt(!1)}};q[I]&&(v.preventDefault(),q[I]())}let ui=v=>{!Xn(v)&&v.key===" "&&(h=!1,Z.classList.remove("cv-sk-pan"))},qn=v=>{o?.dirty&&v.preventDefault()};window.addEventListener("keydown",_n,!0),window.addEventListener("keyup",ui,!0),window.addEventListener("beforeunload",qn);async function Ti(){if(!p){if(o?.dirty&&(Ue("saving"),await ne(o),o.dirty)){Ue("not saved yet: the server did not answer. Done again closes anyway.",!0),o.dirty=!1;return}p=!0,zt.disconnect(),window.removeEventListener("keydown",_n,!0),window.removeEventListener("keyup",ui,!0),window.removeEventListener("beforeunload",qn),at.remove(),setTimeout(()=>m.forEach(v=>URL.revokeObjectURL(v)),1e3),e.onClose?.(r&&o?{set:r.set,view:r.view,n:o.n}:null)}}sn(),Ue("loading");async function fn(){n=await Mu(e.api||""),n.kind==="server"&&T(n);let v=e.set,C=e.view;e.shot&&({set:v,view:C}=await n.importShot(e.shot.req,e.shot.blob)),await ht(v,C,e.shot?.blob)}async function T(v){try{let C=await sh().syncTo(v);C&&t(`${C} sketch${C>1?"es":""} kept in this browser went to the sketches folder`)}catch(C){console.warn("cadview sketch: browser sketches not moved yet",C)}}let G=fn().catch(v=>{Ue("could not open the picture: "+v.message,!0),t?.("Sketch: "+v.message),console.error(v)});return{close:Ti,ready:G,checkOnTop:bt,get state(){return{meta:r,n:o?.n,T:{...a},dirty:!!o?.dirty,strokes:o?.strokes.length??0,store:n?.kind}},toImg:(v,C)=>{let I=H();return[(v-I.left-a.x)/a.s,(C-I.top-a.y)/a.s]},save:()=>o&&(o.dirty=!0,ne(o))}}var I0=[["Front",[0,-1,0],[1,0,0],[0,0,1]],["Back",[0,1,0],[-1,0,0],[0,0,1]],["Right",[1,0,0],[0,1,0],[0,0,1]],["Left",[-1,0,0],[0,-1,0],[0,0,1]],["Top",[0,0,1],[1,0,0],[0,1,0]],["Bottom",[0,0,-1],[1,0,0],[0,-1,0]]],P0=64,L0=260;function Cu(i,e,{onHome:t}={}){let n=i.THREE,s=(M,k,L)=>{let D=document.createElement(M);return k&&(D.className=k),L&&(D.textContent=L),D},r=s("div","cv-cube"),o=s("div","cv-cube-stage"),a=[];r.setAttribute("role","group"),r.setAttribute("aria-label","View cube");for(let[M,k,L,D]of I0){let V=s("div","cv-cube-face");V.append(s("span","cv-cube-label",M));for(let b=0;b<3;b++)for(let E=0;E<3;E++){let B=[0,1,2].map($=>k[$]+(E-1)*L[$]+(1-b)*D[$]),Z=s("i","cv-cube-cell"+(E===1&&b===1?" mid":E!==1&&b!==1?" corner":" edge"));Z.dataset.dir=B.join(","),Z.dataset.tip=E===1&&b===1?`${M} view`:E!==1&&b!==1?"Look from this corner":"Look from between these two faces",V.append(Z)}o.append(V),a.push({f:V,n:new n.Vector3(...k),u:new n.Vector3(...L),w:new n.Vector3(...D)})}let c=(M,k,L)=>{let D=s("button","cv-cube-btn "+M);return D.type="button",D.dataset.tip=k,D.setAttribute("aria-label",k.split(":")[0]),D.innerHTML=`<svg viewBox="0 0 16 16" aria-hidden="true">${L}</svg>`,D},l=c("home","Home: isometric, everything in view (Shift+7, F)",'<path d="M2.5 8 8 3l5.5 5M4.5 6.5V13h7V6.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>'),d=c("rl","Roll the view 90\xB0 to the left",'<path d="M12 5.5A5 5 0 1 0 13 10" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M12.6 2.2 12 5.6 8.7 5" fill="none" stroke="currentColor" stroke-width="1.5"/>'),h=c("rr","Roll the view 90\xB0 to the right",'<path d="M4 5.5A5 5 0 1 1 3 10" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M3.4 2.2 4 5.6 7.3 5" fill="none" stroke="currentColor" stroke-width="1.5"/>');r.append(o,l,d,h),e.append(r);let p=new n.Quaternion,m=new n.Vector3,u=M=>(m.copy(M).applyQuaternion(p),[m.x,-m.y,m.z]);function _(){p.copy(i.cam.q).invert();let M=P0/2;for(let{f:k,n:L,u:D,w:V}of a){let b=u(D),E=u(V).map(Z=>-Z),B=u(L);k.style.transform=`matrix3d(${b[0]},${b[1]},${b[2]},0,${E[0]},${E[1]},${E[2]},0,${B[0]},${B[1]},${B[2]},0,${B[0]*M},${B[1]*M},${B[2]*M},1)`,k.classList.toggle("back",B[2]<.02)}}let g=0;function f(M,k){let L=i.cam.q.clone(),D=i.cam.target.clone(),V=i.cam.dist;i.view(M);let b=i.cam.q.clone(),E=i.cam.target.clone(),B=i.cam.dist,Z=performance.now(),$=++g;i.cam.q.copy(L),i.cam.target.copy(D),i.cam.dist=V,i.place(),function re(ue){if($!==g)return;let J=Math.min(1,(ue-Z)/L0),ge=J<.5?2*J*J:1-(-2*J+2)**2/2;i.cam.q.slerpQuaternions(L,b,ge),i.cam.target.lerpVectors(D,E,ge),i.cam.dist=V+(B-V)*ge,i.place(),J<1?requestAnimationFrame(re):k?.()}(Z)}let S=null;r.addEventListener("pointerdown",M=>{M.target.closest(".cv-cube-btn")||(M.preventDefault(),M.stopPropagation(),r.setPointerCapture(M.pointerId),S={x:M.clientX,y:M.clientY,moved:0,cell:M.target.closest(".cv-cube-cell")})}),r.addEventListener("pointermove",M=>{if(!S)return;let k=M.clientX-S.x,L=M.clientY-S.y;S.x=M.clientX,S.y=M.clientY,S.moved+=Math.abs(k)+Math.abs(L),S.moved>3&&(g++,i.turn(-k*.012,-L*.012))});let A=()=>{S&&S.moved<=3&&S.cell&&f(S.cell.dataset.dir.split(",").map(Number)),S=null};return r.addEventListener("pointerup",A),r.addEventListener("pointercancel",()=>{S=null}),r.addEventListener("pointerover",M=>{let k=M.target.closest(".cv-cube-cell");if(r.querySelectorAll(".hot").forEach(L=>L.classList.remove("hot")),k)for(let L of r.querySelectorAll(`[data-dir="${k.dataset.dir}"]`))L.classList.add("hot")}),r.addEventListener("pointerleave",()=>r.querySelectorAll(".hot").forEach(M=>M.classList.remove("hot"))),l.onclick=()=>t?t():f([1,-1,1]),d.onclick=()=>{g++,i.roll(Math.PI/2)},h.onclick=()=>{g++,i.roll(-Math.PI/2)},i.on("frame",_),_(),{el:r,go:f,draw:_}}var D0=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),le=(i,e={},...t)=>{let n=document.createElement(i);for(let[s,r]of Object.entries(e))r!=null&&r!==!1&&(s==="text"?n.textContent=r:s.startsWith("on")?n[s]=r:n.setAttribute(s,r===!0?"":r));return n.append(...t.filter(s=>s!=null&&s!==!1)),n},kt=(i,e,t={})=>le("button",{type:"button","data-tip":e||null,"aria-label":t.label||(i&&i.trim()?null:e?e.split(":")[0]:null),text:i,...t}),xn=(i,e)=>i&&i.setAttribute("aria-pressed",e?"true":"false"),es={eye:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 8s2.6-4.5 7-4.5S15 8 15 8s-2.6 4.5-7 4.5S1 8 1 8z" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="8" cy="8" r="2" fill="currentColor"/></svg>',shut:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 8s2.6-4.5 7-4.5S15 8 15 8s-2.6 4.5-7 4.5S1 8 1 8z" fill="none" stroke="currentColor" stroke-width="1.4" opacity=".45"/><path d="M2.5 13.5l11-11" stroke="currentColor" stroke-width="1.4"/></svg>',fit:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',cut:'<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2.5" y="2.5" width="11" height="11" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M2.5 13.5L13.5 2.5V13.5Z" fill="currentColor" opacity=".55"/></svg>',shot:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 5h3l1.2-2h3.6L11 5h3v8H2z" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="8" cy="9" r="2.3" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',help:'<svg viewBox="0 0 16 16" aria-hidden="true"><text x="8" y="12.2" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor" font-family="system-ui">?</text></svg>',tip:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 3h12v7H7l-3 3v-3H2z" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>'};es.sun='<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="3" fill="currentColor"/><path d="M8 1v2M8 13v2M1 8h2M13 8h2M3 3l1.4 1.4M11.6 11.6L13 13M3 13l1.4-1.4M11.6 4.4L13 3" stroke="currentColor" stroke-width="1.4"/></svg>';es.flip='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2.5v11M5 5.5 8 2.5l3 3M5 10.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';es.undo='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 4 2.5 7.5 6 11M2.5 7.5h7a4 4 0 0 1 0 8H8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';es.redo='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 4l3.5 3.5L10 11M13.5 7.5h-7a4 4 0 0 0 0 8H8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';es.moon='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13.5 10.2A6 6 0 0 1 5.8 2.5a6 6 0 1 0 7.7 7.7z" fill="currentColor"/></svg>';var Qi=(i,e,t={})=>{let n=kt("",e,{class:"cv-ib",...t});return n.innerHTML=es[i],n},U0=[["View",[["Shift+1 \u2026 6","front, back, left, right, top, bottom",1],["Shift+7","isometric",1],["F","zoom to fit",1],["N","normal to the selected face; again to look from the other side",1],["Shift+Z / Z","zoom in / out",1],["W","zoom to a box you drag",1],["\u2190 \u2192 \u2191 \u2193","turn 15\xB0",1],["Shift + arrows","turn 90\xB0",1],["Ctrl + arrows","turn 5\xB0",1],["Ctrl+Shift + arrows","pan",1],["Shift+V","views menu",1],["Shift+N","square up to the nearest straight-on view"],["O","parallel / perspective"],[", .","spin about the page axis"],["+ \u2212","zoom in / out"],["view cube","click a face, edge or corner to look from it; drag it to turn; the house goes home"],["\u21C5 (bottom right)","upside down: turn the view over"]]],["Select and measure",[["click","select a face, edge or corner; click again to take it out",1],["Space","deselect everything",1],["[","measure (point to point, snapped to corners and the section outline)",1],["S","the menu at the pointer (Onshape: shortcut toolbar)",1],["right-click","hide, isolate, section here, look at",1],["Esc","leave what you are doing",1]]],["Parts",[["Y","hide the selected parts",1],["Shift+Y","show hidden parts",1],["Ctrl+Z / Ctrl+Y","undo / redo showing, hiding and see-through",1],["Shift+I","isolate: the rest goes see-through; again or Esc to leave",1],["Shift+T","see-through on / off for the selected parts",1]]],["Section",[["Shift+X","section menu",1],["Alt+X Y Z","section across X, Y or Z; again flips it"],["Alt+0","no section"],["1 \u2026 9","the file's section presets"]]],["Display",[["E","edges"],["G","photo rendering"],["C","colour what changed since the version before"],["PageUp / PageDown","older / newer version"]]],["Other",[["Shift+S","sketch over this view (the sketchpad, kept with the model)",1],["R","snapshot to download or copy"],["Enter","sketch on the snapshot (Onshape: commit)",1],["?","this list",1]]]],k0=[["right-drag","turn",1],["middle-drag","pan",1],["wheel","zoom",1],["Shift+1 \u2026 7","front \u2026 bottom, isometric",1],["F","zoom to fit",1],["N","normal to the selected face",1],["click / Space","select / deselect",1],["[","measure",1],["Y / Shift+Y","hide / show hidden",1],["Ctrl+Z","bring back what you hid",1],["Shift+I","isolate",1],["Shift+X","section",1],["Shift+S","sketch over the view",1],["?","this list",1]],N0="As in Onshape: right-drag turns about the point under the pointer, middle-drag or Ctrl + right-drag pans, the wheel zooms toward the point under the pointer. Left-drag also turns (trackpads, touch) and Shift-drag pans. Drag in the band at the edge of the view, or Alt-drag, to spin about the page axis. Two fingers pinch, pan and twist. Drop a .cvz or .stl file on the view to open it.",F0=[["Isometric","iso","Shift+7"],["Front","front","Shift+1"],["Back","back","Shift+2"],["Left","left","Shift+3"],["Right","right","Shift+4"],["Top","top","Shift+5"],["Bottom","bottom","Shift+6"]],Ru={Digit1:"front",Digit2:"back",Digit3:"left",Digit4:"right",Digit5:"top",Digit6:"bottom",Digit7:"iso"},O0=15e5;function oh(i,e={}){let t=e.ui||"full",n=t!=="none";i.classList.add("cv","cv-"+t,"cv-"+(e.mode==="internal"?"internal":"public"));let s=le("div",{class:"cv-view"}),r=le("div",{class:"cv-msg hb-loading",role:"status"},le("span",{class:"cv-spin","aria-hidden":"true"}),le("span",{text:"Loading\u2026"})),o=le("div",{class:"cv-rimband","aria-hidden":"true"}),a=x=>{let R=document.createElementNS("http://www.w3.org/2000/svg","svg");return R.setAttribute("class",x),R.setAttribute("aria-hidden","true"),R},c=a("cv-triad");c.setAttribute("viewBox","-42 -42 84 84");let l=a("cv-mline"),d=le("div",{class:"cv-mlabel",hidden:!0}),h=le("div",{class:"cv-measure",hidden:!0,"aria-live":"polite"}),p=le("pre",{class:"cv-err",hidden:!0,"data-tip":"Click to close",onclick:()=>{p.hidden=!0}}),m=le("div",{class:"cv-banner",hidden:!0,role:"status"});s.append(r,o,c,l,d,h,m,p);let u=eh(s,{wheel:e.wheel,edges:e.edges,tangent:e.tangent,rim:t==="full",hover:n&&e.hover!==!1}),_=null,g=null,f=null,S=null,A=!1,M=!1,k=0,L=e.title||"",D=[],V=new Map,b={},E,B,Z,$,re,ue,J,ge,ee,Ee,Te,$e=le("div",{class:"cv-tools",role:"toolbar","aria-label":"View tools"}),at=le("div",{class:"cv-corner"});if(t==="full"){E=le("h1",{text:L||" "}),B=le("div",{class:"cv-tabs",role:"group","aria-label":"Model",hidden:!0}),$=kt("v1 \u25BE","Versions: pick one to load it; the view, the section and the hidden parts stay",{class:"cv-verbtn","data-key":"PageUp / PageDown","aria-expanded":"false",onclick:()=>ot()}),Z=le("div",{class:"cv-ver",role:"group","aria-label":"Versions",hidden:!0},$),J=kt("Changes","Colour what changed since the version before: new or altered parts green, what they replaced red",{"data-key":"C","aria-pressed":"false",hidden:!0}),b.parts=kt("\u2630","Parts list",{class:"cv-partsbtn",label:"Parts list","aria-pressed":"false"}),ge=le("div",{class:"cv-stamp"});let x=le("div",{class:"cv-bar cv-head",role:"banner"},b.parts,E,B,Z,J,ge);Ee=le("div",{class:"cv-tree",role:"tree","aria-label":"Parts"}),Te=le("input",{type:"search",placeholder:"Find a part","aria-label":"Find a part",class:"cv-find",hidden:!0}),b.showAll=kt("Show all","Show every part",{"data-key":"Shift+Y"}),b.expand=kt("Expand","Open every level of the tree (click again to close them)"),b.treeType=kt("Type","Group the parts by type: actuators, tubes, structure, fasteners",{"aria-pressed":"true",onclick:()=>tt("type")}),b.treeKin=kt("Kinematics","Group the parts by the rigid body they move with: base, upper shoulder, lower shoulder\u2026, one group each",{"aria-pressed":"false",onclick:()=>tt("kin")});let R=le("div",{class:"cv-seg cv-treemode",role:"group","aria-label":"Group parts by",hidden:!0},b.treeType,b.treeKin);b.treeTitle=le("b",{text:"Parts"}),b.undoVis=Qi("undo","Undo the last show, hide or see-through",{"data-key":"Ctrl+Z",onclick:()=>Nt(!1)}),b.redoVis=Qi("redo","Redo it",{"data-key":"Ctrl+Y",onclick:()=>Nt(!0)}),ee=le("aside",{class:"cv-side","aria-label":"Parts"},le("div",{class:"cv-sidehead"},b.treeTitle,R,b.undoVis,b.redoVis,b.expand,b.showAll),Te,Ee),b.modeBox=R,i.append(x,le("main",{class:"cv-main"},ee,s))}else i.append(s);n&&s.append($e,at);let bt=null;if(t==="full"){bt=Cu(u,s),b.flip=Qi("flip","Upside down: turn the view over, as 3DEXPERIENCE does (again to turn it back)",{class:"cv-ib cv-flip","aria-pressed":"false",onclick:()=>u.roll(Math.PI)}),s.append(b.flip);let x=new u.THREE.Vector3;u.on("frame",()=>{x.set(0,1,0).applyQuaternion(u.cam.q),xn(b.flip,x.z<-.2)})}let H=(()=>{try{return localStorage.getItem("cadview.tips")!=="0"}catch{return!0}})(),K=0,ye=null,Me=null;function He(x,R,O,he,ie=i){if(!x)return;Me=ie._tip,Me.textContent="",Me.append(le("span",{text:x})),R&&Me.append(le("kbd",{text:R})),Me.hidden=!1;let se=ie.getBoundingClientRect(),Ve=Me.offsetWidth,Je=Me.offsetHeight;Me.style.left=Math.max(4,Math.min(O-se.left+12,se.width-Ve-4))+"px",Me.style.top=(he-se.top+20+Je>se.height?he-se.top-Je-10:he-se.top+20)+"px"}let We=()=>{clearTimeout(K),Me&&(Me.hidden=!0),ye=null};function ve(x){x._tip=le("div",{class:"cv-tip",role:"tooltip",hidden:!0}),x.append(x._tip),x.addEventListener("pointerover",R=>{let O=R.target.closest?.("[data-tip]");!O||O===ye||!x.contains(O)||(We(),H&&(ye=O,K=setTimeout(()=>{ye===O&&He(O.dataset.tip,O.dataset.key,R.clientX,R.clientY,x)},450)))}),x.addEventListener("pointerout",R=>{ye&&!ye.contains(R.relatedTarget)&&We()}),x.addEventListener("pointerdown",We,!0)}ve(i),Me=i._tip;let wt=null;u.canvas.addEventListener("pointermove",x=>{x.buttons||!H||!n||x.pointerType!=="mouse"||(wt=[x.clientX,x.clientY],clearTimeout(K),ye||(Me.hidden=!0),K=setTimeout(()=>{let R=u.pickAt(...wt);R&&!ye&&He(lt(R),"",...wt)},650))}),u.canvas.addEventListener("pointerleave",()=>{ye||We()});function lt(x){let R=u.entity(x);if(!R)return"";let O=u.items[x.k],ie=R.kind==="face"&&(R.type==="c"||R.type==="s")||R.kind==="edge"&&R.type==="c"?` \u2300${Lt(2*R.r)}`:R.kind==="edge"?` ${Lt(R.length)} ${zt()}`:"",se=u.selection.some(Ve=>Ve.k===x.k&&Ve.kind===x.kind&&Ve.i===x.i);return`${O.label||O.p.n} \xB7 ${x.cut?"cut face":bc(R)}${ie} \xB7 ${se?"click to deselect":"click to select"}`}let xt=null,z=null,Rt=()=>{xt&&(xt.pop.hidden=!0,xn(xt.b,!1),xt=null)},Fe=()=>{z?.remove(),z=null};function ft(x,R,O,he){let ie=kt(x+" \u25BE",R,{"data-key":O||null,"aria-haspopup":"true","aria-pressed":"false",class:"cv-mb"}),se=le("div",{class:"cv-pop",hidden:!0,role:"menu"});he(se);let Ve=le("div",{class:"cv-menu"},ie,se);return ie.onclick=()=>{let Je=xt?.pop===se;Rt(),Je||(se.hidden=!1,xn(ie,!0),xt={pop:se,b:ie},ei())},Ve}let Ie=(x,R,O,he={})=>le("button",{type:"button",role:"menuitem",class:"cv-mi",onclick:O,...he},le("span",{text:x}),R?le("kbd",{text:R}):null),St=(x,R,O)=>{let he=Ie(x,R,O,{role:"menuitemcheckbox","aria-checked":"false"});return he.prepend(le("i",{class:"ck","aria-hidden":"true"})),he},Xe=null,P="type",w,W,Y,ce,oe,ze,Se,De,gt,_e,ke,Q,pe,ne,Ue;if(t==="full"){$e.append(Ue=ft("View","Standard views, fit, projection","Shift+V",R=>{for(let[O,he,ie]of F0)R.append(Ie(O,ie,()=>{Rt(),u.section(null),u.view(he)}));R.append(le("hr"),Ie("Fit everything","F",()=>{Rt(),u.fit()}),Ie("Look at the selected face","N",()=>{Rt(),v()}),Ie("Zoom to a box","W",()=>{Rt(),u.zoomBox(!0)}),Ie("Square up","Shift+N",()=>{Rt(),u.snap()}),le("hr"),_e=St("Parallel projection","O",()=>u.setOrtho(!u.state.ortho)))})),$e.append(pe=ft("Section","Cut the model open along a plane","Shift+X",R=>{w=le("div",{class:"cv-seg",role:"group","aria-label":"Section plane"});for(let O of["off","x","y","z"])w.append(kt(O==="off"?"Off":O.toUpperCase(),O==="off"?"No section":`Section across ${O.toUpperCase()}; press again to flip which side stays`,{"data-key":O==="off"?"Alt+0":"Alt+"+O.toUpperCase(),"data-ax":O,"aria-pressed":"false",onclick:()=>Qt(O)}));W=le("input",{type:"range",min:0,max:1,step:.001,value:.5,"aria-label":"Section position","data-tip":"Move the plane. Double-click: back to 0",oninput:()=>{let[O,he]=u.cutRange;u.setCut(O+(he-O)*+W.value)},ondblclick:()=>u.setCut(0)}),Y=le("input",{type:"number",step:"any",class:"cv-num","aria-label":"Section position","data-tip":"Where the plane is along its normal, in the model's units",onchange:()=>u.setCut(+Y.value||0)}),Q=Ie("Through the selected face","",()=>{Rt(),I()}),ce=le("div",{class:"cv-presets"}),R.append(w,le("label",{class:"cv-sl"},W,Y),le("div",{class:"cv-row"},kt("Flip","Keep the other side",{onclick:()=>{u.flipCut(),u.faceCut()}}),kt("Look at the cut","Square on to the cut face, in parallel projection",{onclick:()=>u.faceCut()})),Q,ce)})),$e.append(ne=ft("Display","Edges, photo rendering, explode","",R=>{Se=St("Edges","E",()=>u.setEdges(!u.state.edges)),De=St("Tangent edges","",()=>u.setTangent(!u.state.tangent)),De.dataset.tip="Where faces meet smoothly, such as the ends of a fillet. Off by default, as in Onshape",gt=St("Photo rendering","G",()=>u.setPhoto(!u.state.photo)),oe=le("input",{type:"range",min:0,max:1,step:.01,value:0,"aria-label":"Explode",oninput:()=>u.setExplode(+oe.value)}),ze=le("output",{text:"0%"}),ke=St("Show changes","C",()=>Mt()),ke.hidden=!0,R.append(Se,De,gt,ke,le("label",{class:"cv-sl","data-tip":"Move the parts apart"},"Explode ",oe,ze))})),b.measure=kt("Measure","Measure between two points, snapped to corners and to the section outline. Selecting faces and edges measures them too.",{"data-key":"[","aria-pressed":"false",onclick:()=>T()}),b.shot=kt("Snapshot","A picture of this view to sketch on: light shading, inked outlines, to scale in parallel views",{"data-key":"R","aria-pressed":"false",onclick:()=>rn()}),b.pose=le("div",{class:"cv-menu",hidden:!0});let x=kt("Pose \u25BE","Move the joints: a slider each, Home puts them back",{class:"cv-mb","aria-haspopup":"true","aria-pressed":"false"});Xe=le("div",{class:"cv-pop cv-posepop",hidden:!0,role:"dialog","aria-label":"Pose"}),x.onclick=()=>{let R=xt?.pop===Xe;Rt(),R||(je(),Xe.hidden=!1,xn(x,!0),xt={pop:Xe,b:x})},b.pose.append(x,Xe),b.sketch=kt("Sketch","Sketch over this view with a pen: lasso, sheets, kept for good with this model and version",{"data-key":"Shift+S",hidden:!e.sketchpad,onclick:()=>sn()}),$e.append(b.measure,b.shot,b.sketch,b.pose)}else t==="min"&&(b.fit=Qi("fit","Back to the starting view",{onclick:()=>{u.section(null),Ye(e.view||"iso")}}),b.sec=Qi("cut","Section on / off",{"aria-pressed":"false",onclick:()=>u.state.axis==="off"?u.model?.views?.length?u.preset(0):u.section({axis:"x"}):(u.section(null),Ye(e.view||"iso"))}),b.shot=Qi("shot","Snapshot to download",{"aria-pressed":"false",onclick:()=>rn()}),$e.append(b.fit,b.sec,b.shot));if(n){b.tips=Qi("tip","Hover tips on / off",{"aria-pressed":String(H),onclick:()=>{H=!H,xn(b.tips,H);try{localStorage.setItem("cadview.tips",H?"1":"0")}catch{}We()}}),b.keys=Qi("help","Mouse and keyboard shortcuts",{"data-key":"?","aria-pressed":"false",onclick:()=>F()});let x=()=>getComputedStyle(i).colorScheme==="dark",R=O=>{i.classList.toggle("cv-dark",O==="dark"),i.classList.toggle("cv-light",O==="light"),b.theme.innerHTML=es[x()?"sun":"moon"],u.theme()};b.theme=Qi("moon","Light / dark",{onclick:()=>{let O=x()?"light":"dark";try{localStorage.setItem("cadview.theme",O)}catch{}R(O)}}),at.append(b.theme,b.tips,b.keys);try{let O=localStorage.getItem("cadview.theme");requestAnimationFrame(()=>R(O||""))}catch{requestAnimationFrame(()=>R(""))}}document.addEventListener("pointerdown",x=>{xt&&!xt.pop.parentNode.contains(x.target)&&Rt(),z&&!z.contains(x.target)&&Fe()},!0);let we=le("div",{class:"cv-keys",hidden:!0,role:"dialog","aria-label":"Shortcuts"},le("div",{class:"cv-khead"},le("b",{text:"Mouse and keys"}),kt("\u2715","Close",{label:"Close",class:"cv-x",onclick:()=>F(!1)})),le("div",{class:"cv-common"},it(k0)),le("div",{class:"cv-allkeys"},le("p",{text:N0}),...U0.map(([x,R])=>le("section",{},le("h3",{text:x}),it(R)))),le("p",{class:"cv-kfoot"},"Same as Onshape, except ",le("i",{class:"cv-own",text:"*"})," (this viewer only). ",le("button",{type:"button",class:"cv-link",onclick:x=>{let R=we.classList.toggle("cv-all");x.target.textContent=R?"Fewer keys":"All keys"}},"All keys")));function it(x){return le("div",{class:"cv-kgrid"},...x.flatMap(([R,O,he])=>[le("kbd",{text:R}),le("span",{},O,he?null:le("i",{class:"cv-own",text:"*","aria-label":"this viewer only"}))]))}s.append(we);function F(x=we.hidden){we.hidden=!x,xn(b.keys,x)}let fe=le("div",{class:"cv-shot",hidden:!0,role:"dialog","aria-label":"Snapshot"}),j=(x,R,O)=>le("div",{class:"cv-seg",role:"radiogroup","aria-label":x},...R.map(([he,ie])=>kt(ie,`${x}: ${ie}`,{"data-v":he,"aria-pressed":he===O?"true":"false",onclick:se=>{for(let Ve of se.target.parentNode.children)xn(Ve,Ve===se.target)}}))),ae=j("Style",[["light","Light"],["lines","Lines"],["shaded","Shaded"]],"light"),Pe=j("Size",[["1","1\xD7"],["2","2\xD7"],["3","3\xD7"],["4","4\xD7"]],"3"),Ce=j("Background",[["#ffffff","White"],["transparent","None"]],"#ffffff"),ht=le("input",{type:"checkbox",checked:!0}),Ft=kt("Download PNG","Save the picture"),Yt=kt("Copy","Copy the picture to the clipboard"),et=le("div",{class:"cv-note"}),yn=kt("Sketch on it","Draw on this picture (sketch mode); it is kept with this model and version, and a parallel view keeps its scale so the ink reads back in mm",{"data-key":"Enter",class:"cv-primary",hidden:!e.sketchpad,onclick:()=>sn()});fe.append(le("div",{class:"cv-khead"},le("b",{text:"Snapshot to sketch on"}),kt("\u2715","Close",{label:"Close",class:"cv-x",onclick:()=>rn(!1)})),le("div",{class:"cv-row"},le("span",{text:"Style"}),ae),le("div",{class:"cv-row"},le("span",{text:"Size"}),Pe),le("div",{class:"cv-row"},le("span",{text:"Background"}),Ce),le("label",{class:"cv-row","data-tip":"To scale: the panel says how many pixels make a millimetre"},ht,le("span",{text:"Parallel projection, with a scale bar"})),le("div",{class:"cv-row"},Ft,Yt,yn),et),s.append(fe);let dn=x=>[...x.children].find(R=>R.getAttribute("aria-pressed")==="true")?.dataset.v;async function Ei(){let x=u.state.ortho;ht.checked&&!x&&u.setOrtho(!0),et.textContent="Rendering\u2026";try{let R=await bo(u,{style:dn(ae),scale:+dn(Pe),background:dn(Ce)});return et.textContent=`${R.width} \xD7 ${R.height} px`+(R.pxPerUnit?` \xB7 ${R.pxPerUnit.toFixed(2)} px per ${zt()}`:""),R}finally{!x&&ht.checked&&u.setOrtho(!1)}}let hi=()=>`${(L||"model").replace(/[^\w.-]+/g,"_")}_${new Date().toISOString().slice(0,16).replace(/[-:T]/g,"")}.png`;Ft.onclick=async()=>{let x=await Ei(),R=le("a",{href:URL.createObjectURL(x.blob),download:hi()});document.body.append(R),R.click(),R.remove(),setTimeout(()=>URL.revokeObjectURL(R.href),5e3)},Yt.onclick=async()=>{try{let x=await Ei();await navigator.clipboard.write([new ClipboardItem({"image/png":x.blob})]),et.textContent+=" \xB7 copied"}catch(x){et.textContent="Copy is not allowed here: use Download. ("+x.message+")"}};async function En(){let x=await Ei(),R=x.frame,O=(se,Ve)=>se[0]*Ve[0]+se[1]*Ve[1]+se[2]*Ve[2],he=(g?.versions||[]).find(se=>se.v===f?.v)?.name||"";return{req:{source:"cadview",name:[L||"model",f?.v?"v"+f.v:""].filter(Boolean).join(" "),view:"cadview",width_px:x.width,height_px:x.height,to_scale:!!x.pxPerUnit,px_per_mm:x.pxPerUnit||null,right:R.right,up:R.up,look:R.look,center_uv_mm:[O(R.centre,R.right),O(R.centre,R.up)],plane_point_mm:R.centre,units:zt(),model:L||"",version:f?.v??null,version_name:he,hidden:u.items.filter(se=>!se.on).map(se=>se.p.n),section:u.state.axis&&u.state.axis!=="off"?u.state.axis:null},blob:x.blob}}let Tn=null;async function sn(x,R){if(Tn||!e.sketchpad)return;let O=null;if(!x){if(!u.model)return;de("Taking the picture for the sketch\u2026");try{O=await En()}catch(he){de("Could not take the picture: "+he.message);return}rn(!1)}i.classList.add("cv-sketching"),Rt?.(),We(),Tn=Au(i,{api:e.sketchpad===!0?"":e.sketchpad,shot:O,set:x,view:R,model:L,say:de,tips:ve,onClose:()=>{Tn=null,Ms.sketch=null,i.classList.remove("cv-sketching")}}),Ms.sketch=Tn}function rn(x=fe.hidden){fe.hidden=!x,xn(b.shot,x),et.textContent=""}let un=[["X","#e5484d"],["Y","#30a46c"],["Z","#3e63dd"]];function di(){let x=u.cam.q.clone().invert(),R=[[1,0,0],[0,1,0],[0,0,1]].map((O,he)=>({v:new u.THREE.Vector3(...O).applyQuaternion(x),k:he})).sort((O,he)=>O.v.z-he.v.z);c.innerHTML=R.map(({v:O,k:he})=>`<line x1="0" y1="0" x2="${(26*O.x).toFixed(1)}" y2="${(-26*O.y).toFixed(1)}" stroke="${un[he][1]}" stroke-width="2.4" stroke-linecap="round"/><text x="${(34*O.x).toFixed(1)}" y="${(-34*O.y+3.5).toFixed(1)}" fill="${un[he][1]}">${un[he][0]}</text>`).join("")}let Lt=x=>(Math.abs(x)<5e-7?0:x).toFixed(Math.abs(x)>=1e3?1:2),zt=()=>u.model?.units||"mm",Xn=(x,R)=>R==="\xB0"?"\xB0":R==="\xB2"?" "+zt()+"\xB2":R==="\xB3"?" "+zt()+"\xB3":R===""?/^(x|y|z|Δ)/.test(x)?" "+zt():"":" "+zt(),_n=null,ui=([x,R,O])=>le("div",{class:"cv-mr"+(/^(Distance|Minimum|Diameter|Area|Angle|Length|Volume|Total|Centre)/.test(x)?" key":"")},le("span",{text:x}),le("b",{text:typeof R=="number"?Lt(R)+Xn(x,O):R+(O===""?" "+zt():"")}));function qn(){let x=[],R=u.selection;if(_n=null,M){if(x.push(le("div",{class:"cv-mh"},le("b",{text:"Point to point"}),kt("\u2715","Leave point-to-point measuring",{label:"Leave point-to-point measuring",class:"cv-x","data-key":"[",onclick:()=>T(!1)}))),D.length||x.push(le("p",{class:"cv-hint",text:"Click a point: it snaps to the nearest corner or section-outline point within 10 px; Shift-click places it freely."})),D.forEach((O,he)=>x.push(le("p",{class:"cv-ent"},le("b",{text:`P${he+1} `}),`${Lt(O.p.x)}, ${Lt(O.p.y)}, ${Lt(O.p.z)}`,le("span",{text:(O.onCut?" \xB7 on the cut":"")+(O.part?" \xB7 "+O.part:"")})))),D.length===2){let[O,he]=D.map(se=>se.p),ie=he.clone().sub(O);_n=[O,he];for(let se of[["Distance",ie.length()],["\u0394x",ie.x,""],["\u0394y",ie.y,""],["\u0394z",ie.z,""]])x.push(ui(se))}}else if(R.length){let O=R.map(ie=>u.entity(ie)),he=Ql(O.filter(Boolean));if(_n=he.line||null,x.push(le("div",{class:"cv-mh"},le("b",{text:R.length===1&&O[0]?bc(O[0])+(R[0].kind==="part"?": "+(u.items[R[0].k].label||""):""):`${R.length} selected`}),kt("Copy","Copy these values",{class:"cv-copy",onclick:Ti}),kt("\u2715","Clear the selection",{label:"Clear the selection",class:"cv-x","data-key":"Space",onclick:()=>u.clearSelection()}))),!(R.length===1&&R[0].kind==="part")){let ie=le("ul",{class:"cv-sel"});R.forEach((se,Ve)=>{let Je=u.items[se.k],vt=O[Ve];!vt||!Je||ie.append(le("li",{onpointerenter:()=>u.hover(se),onpointerleave:()=>u.hover(null)},le("span",{text:bc(vt)}),le("span",{class:"pn",text:Je.label||Je.p.n}),kt("\xD7","Take it out of the selection",{label:"Take it out of the selection",class:"cv-x",onclick:()=>u.toggle(se)})))}),x.push(ie)}for(let ie of he.rows)x.push(ui(ie));he.rows.length||x.push(le("p",{class:"cv-hint",text:"Nothing to measure between these."})),R.length===1&&R[0].kind!=="part"&&x.push(le("p",{class:"cv-hint",text:"Click another face, edge or corner to measure between them."}))}h.textContent="",h.append(...x),h.hidden=!x.length||t==="none",fn()}function Ti(){let x=[...h.querySelectorAll(".cv-mr")].map(R=>R.children[0].textContent+"	"+R.children[1].textContent).join(`
`);navigator.clipboard?.writeText(x).catch(()=>{})}function fn(){let x=s.clientWidth,R=s.clientHeight,O="",he=M?D.map(ie=>ie.p):u.selection.filter(ie=>ie.kind==="point").map(ie=>new u.THREE.Vector3(...ie.p));if(_n){let[ie,se]=_n.map(Ve=>u.toScreen(Ve));O+=`<line x1="${ie[0]}" y1="${ie[1]}" x2="${se[0]}" y2="${se[1]}"/>`,d.textContent=Lt(_n[0].distanceTo(_n[1]))+" "+zt(),d.style.left=(ie[0]+se[0])/2+"px",d.style.top=(ie[1]+se[1])/2+"px"}d.hidden=!_n;for(let ie of he){let[se,Ve]=u.toScreen(ie);O+=`<circle cx="${se}" cy="${Ve}" r="4.5"/>`}l.setAttribute("viewBox",`0 0 ${x||1} ${R||1}`),l.innerHTML=O}function T(x=!M){M=x,xn(b.measure,M),s.classList.toggle("cv-measuring",M),D.length=0,M&&u.clearSelection(),qn()}u.on("frame",()=>{di(),(_n||D.length||u.selection.some(x=>x.kind==="point"))&&fn()}),u.on("selection",()=>{qn(),on(),ei(),bs({event:"selection",selection:u.selection})}),u.on("tap",x=>{if(Fe(),M){let O=u.pointAt(x.x,x.y,x.shift);if(!O)return;D.length>=2&&(D.length=0),D.push(O),qn();return}if(t==="none")return;let R=u.pickAt(x.x,x.y);if(!R){u.clearSelection();return}u.toggle(R),bn(u.items[R.k])}),u.on("select",x=>{x&&(e.onSelect?.(x),bs({event:"select",part:x}))}),u.on("menu",x=>{if(Fe(),t==="none")return;let R=u.pickAt(x.x,x.y),O=R&&u.items[R.k],he=R&&u.entity(R),ie=s.getBoundingClientRect(),se=u.selection,Ve=new Set(se.map(vt=>vt.k));O&&Ve.add(O.k);let Je=[];if(O){let vt=Ve.size>1?`${Ve.size} parts`:O.label||O.p.n;Je.push(Ie(`Hide ${vt}`,"Y",()=>{for(let qt of Ve)u.items[qt].on=!1;Ut(),Fe()})),Je.push(Ie(`Isolate ${vt}`,"Shift+I",()=>{Fe(),u.setSeeThrough(u.items.filter(qt=>!Ve.has(qt.k)).map(qt=>qt.k),!0)})),Je.push(Ie(`Make ${vt} see-through`,"Shift+T",()=>{Fe(),u.setSeeThrough([...Ve],!0)})),Je.push(Ie(`Show only ${vt}`,"",()=>{for(let qt of u.items)qt.on=Ve.has(qt.k);Ut(),Fe(),u.fit()})),Je.push(Ie("Select the whole part","",()=>{u.setSelection([{k:O.k,kind:"part"}]),Fe()})),he&&he.kind==="face"&&he.type==="p"&&Je.push(Ie("Section through this face","",()=>{Fe(),C(he)})),he&&(he.n||he.d)&&Je.push(Ie("Look at this face","N",()=>{Fe(),G(he)}))}u.items.some(vt=>vt.see)&&Je.push(Ie("Leave isolate / see-through","Esc",()=>{u.clearSeeThrough(),Fe()})),Je.push(Ie("Show all parts","Shift+Y",()=>{Jt(),Fe()})),se.length&&Je.push(Ie("Clear the selection","Space",()=>{u.clearSelection(),Fe()})),u.state.axis!=="off"&&Je.push(Ie("No section","Alt+0",()=>{Qt("off"),Fe()})),z=le("div",{class:"cv-pop cv-ctx",role:"menu"},...Je),s.append(z),z.style.left=Math.max(4,Math.min(x.x-ie.left,ie.width-z.offsetWidth-6))+"px",z.style.top=Math.max(4,Math.min(x.y-ie.top,ie.height-z.offsetHeight-6))+"px"});function G(x,R=!1){let O=x.n||x.d||x.a&&x.b&&x.b.clone().sub(x.a).normalize();if(!O)return!1;let he=R?-1:1;return u.view([he*O.x,he*O.y,he*O.z],!0),!0}function v(){let x=u.selection[u.selection.length-1]||u.hovered,R=x&&u.entity(x),O=x&&JSON.stringify(x),he=JSON.stringify(u.getState().q),ie=!!nn&&nn.key===O&&nn.q===he&&!nn.flip;if(!R||!G(R,ie))return nn=null,de("Select or point at a flat face, a cylinder or a straight edge, then press N");nn={key:O,q:JSON.stringify(u.getState().q),flip:ie}}function C(x){u.section({normal:x.n.toArray(),at:x.n.dot(x.o),flip:!0})}function I(){let x=u.selection.map(R=>u.entity(R)).find(R=>R&&R.kind==="face"&&R.type==="p");x?C(x):de("Select a flat face first")}let q=0;function de(x){m.textContent=x,m.hidden=!1,m.classList.add("brief"),clearTimeout(q),q=setTimeout(()=>{m.hidden=!0,m.classList.remove("brief")},2600)}let be=[],Le=null;function qe(x){return P!=="kin"||!u.bodies.length?(x.p.g||"").split("/").filter(Boolean):[(u.items[x.k].listedWith||u.bodies[0]).n]}function je(){if(!Xe)return;Xe.textContent="";let x=le("div",{class:"cv-mh"},le("b",{text:"Pose"}),kt("Home","Every joint back to the pose in the file",{onclick:()=>{u.resetPose(),je()}}));Xe.append(x);for(let R of u.joints){let O=R.type==="slide"?zt():"\xB0",he=R.type==="slide"?.5:1,ie=le("input",{type:"number",step:he,value:+R.q.toFixed(1),"aria-label":R.n+" "+O,class:"cv-num"}),se=le("input",{type:"range",min:R.lo,max:R.hi,step:he,value:R.q,"aria-label":R.n});se.oninput=()=>{u.setJoint(R.body,+se.value),ie.value=+(+se.value).toFixed(1)},ie.onchange=()=>{u.setJoint(R.body,+ie.value),se.value=ie.value},Xe.append(le("label",{class:"cv-sl cv-joint","data-tip":`${R.body}: ${R.lo} to ${R.hi}${O}`},le("span",{text:R.n}),se,ie,le("span",{class:"cv-u",text:O})))}}function tt(x){P=x,xn(b.treeType,x==="type"),xn(b.treeKin,x==="kin"),u.model&&ct(u.model)}function ct(x){if(b.modeBox){let se=!!u.bodies.length;b.modeBox.hidden=!se,b.treeTitle.hidden=se,!se&&P==="kin"&&(P="type",xn(b.treeType,!0),xn(b.treeKin,!1))}b.pose&&(b.pose.hidden=!u.joints.length);for(let se of u.items)se.row=null,se.visBtn=null;let R={},O={};for(let se of u.items)R[se.p.g+"/"+se.p.n]=(R[se.p.g+"/"+se.p.n]||0)+1;for(let se of u.items){let Ve=se.p.g+"/"+se.p.n;O[Ve]=(O[Ve]||0)+1,se.label=R[Ve]>1?`${se.p.n} <${O[Ve]}>`:se.p.n}if(!Ee)return;if(Le={name:x.title||"Model",kids:new Map,leaves:[],open:!0,depth:0},be=[Le],P==="kin")for(let se of u.bodies){if(!u.items.some(Je=>(Je.listedWith||u.bodies[0])===se))continue;let Ve={name:se.n,kids:new Map,leaves:[],open:!1,up:Le,depth:1};Le.kids.set(se.n,Ve),be.push(Ve)}for(let se of u.items){let Ve=Le;for(let Je of qe(se)){if(!Ve.kids.has(Je)){let vt={name:Je,kids:new Map,leaves:[],open:!1,up:Ve,depth:Ve.depth+1};Ve.kids.set(Je,vt),be.push(vt)}Ve=Ve.kids.get(Je)}Ve.leaves.push(se),se.node=Ve}let he=se=>se.all=se.leaves.concat(...[...se.kids.values()].map(he));if(he(Le),u.items.length<=60)for(let se of be)se.open=!0;Ee.textContent="";let ie=le("ul",{role:"group"});Ee.append(ie),Tt(Le,ie),Te.hidden=u.items.length<15,Te.value="",b.expand.hidden=be.length<2,b.expand.textContent=be.slice(1).every(se=>se.open)?"Collapse":"Expand",on()}function Tt(x,R){let O=kt(x.open?"\u25BE":"\u25B8","",{class:"tw",label:"Open or close "+x.name,"aria-expanded":String(x.open)}),he=kt("","Show or hide "+x.name,{class:"vis"}),ie=le("span",{class:"nm grp",text:x.name,"data-tip":"Click: select all of it. Double-click: open or close"}),se=kt("only","Show only "+x.name,{class:"only"}),Ve=le("div",{class:"row",role:"treeitem"},O,he,ie,le("span",{class:"ct",text:x.all.length}),se),Je=le("ul",{role:"group",hidden:!x.open});R.append(le("li",{},Ve,Je)),Object.assign(x,{row:Ve,vis:he,tw:O,ul:Je,drawn:!1}),x.fill=()=>{if(!x.drawn){x.drawn=!0;for(let vt of x.kids.values())Tt(vt,Je);for(let vt of x.leaves)Vt(vt,Je);nt(),on()}},x.open&&x.fill(),O.onclick=()=>pt(x,!x.open),he.onclick=()=>{let vt=!x.all.every(qt=>qt.on);for(let qt of x.all)qt.on=vt;Ut()},ie.onclick=()=>u.setSelection(x.all.filter(vt=>vt.on).map(vt=>({k:vt.k,kind:"part"}))),ie.ondblclick=()=>pt(x,!x.open),se.onclick=()=>{for(let vt of u.items)vt.on=!1;for(let vt of x.all)vt.on=!0;Ut(),u.fit()}}function Vt(x,R){let O=kt("","Show or hide this part",{class:"vis"}),he=le("span",{class:"sw"});he.style.background=x.p.c;let ie=le("span",{class:"nm",text:x.label}),se=kt("only","Show only this part",{class:"only"}),Ve=le("div",{class:"row",role:"treeitem"},le("span",{class:"tw leaf","aria-hidden":"true"}),O,he,ie,se);R.append(le("li",{},Ve)),x.row=Ve,x.visBtn=O,O.onclick=()=>{x.on=!x.on,Ut()},ie.onclick=Je=>{let vt={k:x.k,kind:"part"};Je.shiftKey||Je.metaKey||Je.ctrlKey?u.toggle(vt):u.setSelection([vt])},se.onclick=()=>{for(let Je of u.items)Je.on=!1;x.on=!0,Ut(),u.fit()},Ve.onpointerenter=()=>{x.on&&u.hover({k:x.k,kind:"part"})},Ve.onpointerleave=()=>u.hover(null),Ot(O,x.on)}let Ot=(x,R,O)=>{x&&(x.innerHTML=R||O?es.eye:es.shut,x.classList.toggle("off",!R),x.classList.toggle("some",!!O&&!R),x.setAttribute("aria-pressed",String(!!R)))};function pt(x,R){x.open=R,R&&x.fill(),x.ul.hidden=!R,x.tw.textContent=R?"\u25BE":"\u25B8",x.tw.setAttribute("aria-expanded",String(R))}function nt(){for(let x of u.items)Ot(x.visBtn,x.on);for(let x of be)if(x.vis){let R=x.all.filter(O=>O.on).length;Ot(x.vis,R===x.all.length,R>0)}}function Ut(){nt(),u.refresh()}let st={undo:[],redo:[],last:"",busy:!1},kn=()=>{let x="";for(let R of u.items)x+=R.on?R.see?"S":"1":"0";return x};function Zt(){if(st.busy||!u.items.length)return;let x=kn();x!==st.last&&(st.last.length===x.length&&(st.undo.push(st.last),st.undo.length>200&&st.undo.shift(),st.redo=[]),st.last=x,Yn())}function Ht(){st.undo=[],st.redo=[],st.last=kn(),Yn()}function Yn(){b.undoVis&&(b.undoVis.disabled=!st.undo.length,b.redoVis.disabled=!st.redo.length)}function Nt(x){let R=x?st.redo:st.undo,O=x?st.undo:st.redo;if(!R.length)return de(x?"Nothing to redo":"Nothing to undo: hiding, showing and see-through can be undone");O.push(st.last);let he=R.pop();st.busy=!0,u.items.forEach((ie,se)=>{ie.on=he[se]!=="0",ie.see=he[se]==="S"}),nt(),u.refresh(),st.busy=!1,st.last=he,Yn()}function on(){let x=new Set(u.selection.map(R=>R.k));for(let R of u.items)R.row?.classList.toggle("sel",x.has(R.k))}function bn(x){if(!x?.node||!Ee)return;let R=[];for(let O=x.node;O;O=O.up)R.unshift(O);for(let O of R)O.open||pt(O,!0);x.row?.scrollIntoView({block:"nearest"})}let Jt=()=>{u.showAll(),Ut()};function an(x){x=x.trim().toLowerCase();for(let R of be)R.match=!1;for(let R of u.items)if(R.hit=!x||R.label.toLowerCase().includes(x)||(R.p.g||"").toLowerCase().includes(x),R.hit&&x)for(let O=R.node;O;O=O.up)O.match=!0,O.open||pt(O,!0);for(let R of u.items)R.row&&(R.row.parentNode.hidden=!R.hit);for(let R of be)R.row&&R!==Le&&(R.row.parentNode.hidden=!!x&&!R.match)}function ei(){let x=u.state;xn(b.sec,x.axis!=="off");let R=(O,he)=>O&&O.setAttribute("aria-checked",String(!!he));if(R(_e,x.ortho),R(Se,x.edges),R(De,x.tangent),De&&(De.disabled=!x.edges),R(gt,x.photo),R(ke,A),oe&&(oe.value=x.explode,ze.textContent=Math.round(x.explode*100)+"%"),w)for(let O of w.children){let he=O.dataset.ax,ie=he===x.axis||he==="off"&&x.axis==="off";xn(O,ie),he!=="off"&&(O.textContent=(ie&&x.flip?"\u2212":"")+he.toUpperCase())}if(ce)for(let O of ce.children)O.classList.toggle("on",+O.dataset.i===x.preset);if(W){let O=x.axis!=="off",[he,ie]=u.cutRange;W.disabled=Y.disabled=!O,O?(W.value=(x.at-he)/(ie-he),document.activeElement!==Y&&(Y.value=+x.at.toFixed(3))):Y.value=""}Q&&(Q.disabled=!u.selection.some(O=>O.kind==="face"&&u.entity(O)?.type==="p")),pe?.firstChild.classList.toggle("on",x.axis!=="off"),ne?.firstChild.classList.toggle("on",x.photo||x.explode>0||A||!x.edges)}u.on("change",()=>{ei(),Pr(),Zt()});let ti=0,js=!1;function Pr(){!e.hash||js||(clearTimeout(ti),ti=setTimeout(()=>{let x=u.getState(),R=new URLSearchParams(location.hash.slice(1));R.set("view",btoa(JSON.stringify(x)).replace(/=+$/,""));try{history.replaceState(history.state,"","#"+R.toString())}catch{}},400))}function wo(){try{let x=new URLSearchParams(location.hash.slice(1)).get("view");return x?JSON.parse(atob(x)):null}catch{return null}}let Lr=()=>new URLSearchParams(location.hash.slice(1)).get("m"),Dr=x=>{r.classList.remove("hb-loading"),r.hidden=!1,r.lastChild.textContent=x,r.firstChild.hidden=!0},Fi=(x="Loading\u2026")=>{r.hidden=!1,r.firstChild.hidden=!1,r.classList.add("hb-loading"),r.lastChild.textContent=x},So=()=>{r.hidden=!0,r.classList.remove("hb-loading"),typeof y<"u"&&(y.hidden=!0)},Hn=(x,R)=>new URL(x,R||location.href).href,_s=x=>(x/1048576).toFixed(x<10485760?1:0)+" MB",y=le("div",{class:"cv-loadbar",hidden:!0,role:"progressbar","aria-label":"Loading the next model"},le("i"));s.append(y);function U(x="Loading\u2026",R=null){if(!u.model)return Fi(x);y.hidden=!1,y.dataset.tip=x,y.classList.toggle("cv-indet",R===null),y.firstChild.style.width=R===null?"":Math.max(3,R*100).toFixed(1)+"%"}let N=(x,R)=>{(x>2e6||u.model)&&U(R?`Loading ${_s(x)} of ${_s(R)}\u2026`:`Loading ${_s(x)}\u2026`,R?x/R:null)},te=8e6;async function Re(x){let R=V.get(x);R||(R={p:Sc(x,N).then(ie=>Ec(ie,x))},R.p.catch(()=>V.delete(x))),V.delete(x),V.set(x,R);let O=(await R.p).model;R.m=O,R.tris=O._tris||0;let he=0;for(let[ie,se]of[...V.entries()].reverse())he+=se.tris||0,he>te&&se.m&&se.m!==O&&se.m!==f&&V.delete(ie);return O}function xe(x,R,O){f=x;let he=!u.model;if(u.load(x,{keepView:R}),L=e.title||(_&&g?g.title:"")||x.title||L,E&&(E.textContent=L),t!=="full"&&L&&s.setAttribute("aria-label",L+" (3-D view)"),ct(x),Ae(x),Ht(),he){let se=e.hash?wo():null;se?(js=!0,u.setState(se),js=!1,Ut()):e.view&&Ye(e.view)}let ie=x._tris||0;ge&&(ge.textContent=[x.v?"v"+x.v:"",x.time,x.note,x.parts.length+(x.parts.length===1?" body":" bodies"),ie>=1e5?(ie/1e6).toFixed(1)+" M triangles":""].filter(Boolean).join(" \xB7 "),ge.dataset.tip=ge.textContent),ie>O0&&t==="full"?(m.textContent="",m.append(le("b",{text:"Large model"}),`: ${(ie/1e6).toFixed(1)} million triangles. It works, but turns slowly on small computers and is heavy for a web page. For the site, export it lighter (detail="coarse", fasteners hidden, or only the parts that matter).${ie>1e7?" Highlighting under the pointer is off at this size.":""} `,kt("OK","Close this note",{onclick:()=>{m.hidden=!0}})),m.hidden=!1,m.classList.remove("brief")):m.classList.contains("brief")||(m.hidden=!0),A&&cn(),ei(),qn(),So(),bs({event:"load",title:L,parts:x.parts.length,src:O})}function Ye(x){/^section-?[xyz]$/.test(x)?u.section({axis:x.slice(-1)}):/^preset-?\d+$/.test(x)?u.preset(+x.replace(/\D/g,"")-1):u.view(x)}function Ae(x){ce&&(ce.textContent="",x.views?.length&&ce.append(le("i",{text:"From the file"})),(x.views||[]).forEach((R,O)=>ce.append(Ie(R.n||"Section "+(O+1),O<9?String(O+1):"",()=>{Rt(),u.preset(O)},{"data-i":O}))))}async function Qe(x){if(typeof x!="string"||!(e.maxMB>0))return;let R=0;try{R=+(await fetch(x,{method:"HEAD"})).headers.get("content-length")||0}catch{return}!R||R<=e.maxMB*1048576||(r.classList.remove("hb-loading"),r.hidden=!1,r.firstChild.hidden=!0,r.lastChild.textContent="",r.classList.add("cv-gate"),await new Promise(O=>r.lastChild.append(kt(`Load the 3-D model (${_s(R)})`,"A large model: it may take a while on a slow connection",{class:"cv-load",onclick:O}))),r.classList.remove("cv-gate"))}async function me(x,R=!1){let O=++k;try{if(await Qe(x),O!==k)return;U();let he=typeof x=="string"?x:x&&x.name||"",ie=await Ec(await Sc(x,N),he);if(O!==k)return;ie.kind==="index"?(_={...ie.index,base:typeof x=="string"?Hn(x):location.href},Ge(),await dt(Lr()||e.model||_.models[0].id)):(_=null,g=null,B&&(B.hidden=!0),Z&&(Z.hidden=!0,J.hidden=!0),xe(ie.model,R,he))}catch(he){O===k&&Oe("This model could not be loaded: "+he.message),console.error(he)}}function Oe(x){u.model?(y.hidden=!0,de(x)):Dr(x)}function Ge(){if(B){B.textContent="",B.hidden=_.models.length<2;for(let x of _.models)B.append(kt(x.title||x.id,"Open "+(x.title||x.id),{"data-id":x.id,"aria-pressed":"false",onclick:()=>dt(x.id)}))}}async function dt(x,R){let O=_.models.find(Je=>Je.id===x)||_.models[0],he=!!g&&g.id===O.id,ie=O.versions||[{v:1,file:O.file}],se=ie.find(Je=>Je.v===R)||ie[ie.length-1],Ve=++k;U(`Loading v${se.v}${se.name?" \xB7 "+se.name:""}\u2026`);try{let Je=await Re(Hn(se.file,_.base));if(Ve!==k)return;let vt=he?u.selection.map(qt=>({...qt,n:u.items[qt.k]?.p.n})):[];if(g=O,Je.v=Je.v??se.v,Je.note=Je.note||se.note||"",Je.time=Je.time||se.time||"",xe(Je,!!f||!!e.hash&&!!wo()),vt.length&&u.setSelection(vt.filter(qt=>u.items[qt.k]?.p.n===qt.n).map(({n:qt,...ku})=>ku)),$&&Ke(ie,se.v),B)for(let qt of B.children)xn(qt,qt.dataset.id===O.id);if(e.hash&&_.models.length>1&&Lr()!==O.id){let qt=new URLSearchParams(location.hash.slice(1));qt.set("m",O.id),qt.delete("view"),location.hash=qt.toString()}}catch(Je){Ve===k&&Oe("This model could not be loaded: "+Je.message)}}function Ke(x,R){let O=x.find(ie=>ie.v===R),he=x.length>1&&R===x[x.length-1].v;$.textContent=`v${R}${O?.name?" \xB7 "+O.name:""}${he?" (newest)":""} \u25BE`,$.dataset.tip=(O?.note?O.note+" \xB7 ":"")+(O?.time?O.time+" \xB7 ":"")+"all versions, as pictures; pick one to load it",Z.hidden=x.length<2,J.hidden=x.length<2,ke&&(ke.hidden=x.length<2),Be.hidden||Ze()}let Be=le("div",{class:"cv-verfly",hidden:!0,role:"listbox","aria-label":"Versions"});async function Ze(){if(g?.versions){if(g.id==="live"&&Bt)try{let x=await fetch(Hn("versions",Hn(Bt)),{cache:"no-store"});x.ok&&(g.versions=await x.json())}catch{}Be.textContent="";for(let x of[...g.versions].reverse()){let R=le("button",{type:"button",class:"cv-vcard",role:"option","aria-selected":String(x.v===f?.v),"data-tip":[x.note,x.time].filter(Boolean).join(" \xB7 "),onclick:()=>{ot(!1),x.v!==f?.v&&dt(g.id,x.v)}},x.thumb?le("img",{src:Hn(x.thumb,_.base),alt:"",loading:"lazy",decoding:"async"}):le("i",{class:"cv-vnone",text:"v"+x.v}),le("b",{text:`v${x.v}`}),le("span",{text:x.name||""}));Be.append(R)}}}function ot(x=Be.hidden){Be.hidden=!x,$?.setAttribute("aria-expanded",String(x)),xn($,x),x&&Ze().then(()=>Be.querySelector('[aria-selected="true"]')?.scrollIntoView({inline:"center",block:"nearest"}))}let ut=x=>{if(!g?.versions)return;let R=g.versions,O=R.findIndex(he=>he.v===f.v)+x;O>=0&&O<R.length&&dt(g.id,R[O].v)};async function cn(){if(!A){u.compare(null);return}let x=S;if(g?.versions){let O=g.versions,he=O.findIndex(ie=>ie.v===f.v);x=he>0?await Re(Hn(O[he-1].file,_.base)):null}let R=u.compare(x);ge&&R&&(ge.innerHTML=D0(ge.textContent.split(" \xB7 changes")[0])+` \xB7 changes: <span class="add">${R.added} new or changed (green)</span>, <span class="del">${R.removed} as they were (red)</span>`)}let Mt=()=>{!J||J.hidden||(A=!A,xn(J,A),cn(),ei())},Bt=null;function At(x){Bt=x;let R=new EventSource(x),O=0;return R.addEventListener("model",async he=>{let ie=JSON.parse(he.data);O++;let se=null;try{let vt=await fetch(Hn("versions",Hn(x)),{cache:"no-store"});vt.ok&&(se=await vt.json())}catch{}if(Array.isArray(se)&&se.length&&t==="full")return V.delete(Hn(ie.file,Hn(x))),_={models:[{id:"live",title:e.title||"",versions:se}],base:Hn(x)},p.hidden=!0,dt("live",ie.v);let Ve=await Re(Hn(ie.file));S=f,Ve.v=ie.v,Ve.time=ie.time,Ve.note=ie.note||Ve.note;let Je=u.selection.map(vt=>({...vt,n:u.items[vt.k]?.p.n}));xe(Ve,!!u.model),u.setSelection(Je.filter(vt=>u.items[vt.k]?.p.n===vt.n).map(({n:vt,...qt})=>qt)),J&&O>1&&(J.hidden=!1,ke&&(ke.hidden=!1)),p.hidden=!0}),R.addEventListener("log",he=>{let ie=JSON.parse(he.data);ie.level==="error"&&(p.textContent=ie.text,p.hidden=!1,So())}),R.onerror=()=>{ge&&!ge.textContent.includes("(server stopped?)")&&(ge.textContent+=" (server stopped?)")},R}if(t==="full"){J.onclick=Mt,s.append(Be),Be.addEventListener("wheel",O=>{Math.abs(O.deltaY)>Math.abs(O.deltaX)&&Be.scrollWidth>Be.clientWidth&&(Be.scrollLeft+=O.deltaY,O.preventDefault())},{passive:!1}),document.addEventListener("pointerdown",O=>{!Be.hidden&&!Be.contains(O.target)&&!$.contains(O.target)&&ot(!1)},!0),b.showAll.onclick=Jt,b.expand.onclick=()=>{let O=!be.slice(1).every(he=>he.open);for(let he of be)he!==Le&&pt(he,O);b.expand.textContent=O?"Collapse":"Expand"},Te.oninput=()=>an(Te.value);let x=matchMedia("(min-width: 761px)"),R=O=>{ee.classList.toggle("closed",!O),xn(b.parts,O)};b.parts.onclick=()=>R(ee.classList.contains("closed")),R(x.matches),x.addEventListener("change",()=>R(x.matches))}function Qt(x){if(x==="off")return u.section(null);x===u.state.axis?(u.flipCut(),u.faceCut()):u.section({axis:x})}let nn=null;function Gn(x){if(t==="none"||Tn||/^(INPUT|TEXTAREA|SELECT)$/.test(x.target.tagName)||!i.contains(document.activeElement)&&document.activeElement!==document.body||x.key===" "&&x.target.tagName==="BUTTON")return;let R=x.key.length===1?x.key.toLowerCase():x.key,O=x.shiftKey,he=x.code,ie=x.ctrlKey||x.metaKey,se={ArrowLeft:[1,0],ArrowRight:[-1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[x.key],Ve;if(ie){if(R==="z"||R==="y")return x.preventDefault(),Nt(R==="y"||O);if(!se)return;if(O){let Je=s.clientHeight*.1;Ve=()=>u.pan(-se[0]*Je,-se[1]*Je)}else{let Je=5*Math.PI/180;Ve=()=>u.turn(se[0]*Je,se[1]*Je)}}else if(x.altKey)Ve={KeyX:()=>Qt("x"),KeyY:()=>Qt("y"),KeyZ:()=>Qt("z"),Digit0:()=>Qt("off")}[he];else if(O&&Ru[he])Ve=()=>{u.section(null),u.view(Ru[he])};else if(se){let Je=(O?90:15)*Math.PI/180;Ve=()=>u.turn(se[0]*Je,se[1]*Je)}else O?Ve={z:()=>u.zoom(.8),n:()=>u.snap(),y:Jt,t:fi,i:Bi,s:()=>sn(),x:()=>pi(pe),v:()=>pi(Ue),"?":()=>F(),"{":()=>ut(-1),"}":()=>ut(1)}[R]:/^[1-9]$/.test(R)&&u.model?.views?.[+R-1]?Ve=()=>u.preset(+R-1):Ve={f:()=>u.fit(),n:v,z:()=>u.zoom(1.25),w:()=>{u.zoomBox(!0),de("Drag a box to zoom to (Esc to cancel)")},y:Oi,s:()=>An(),"[":()=>t==="full"&&T()," ":()=>{u.clearSelection(),M&&(D.length=0,qn())},o:()=>u.setOrtho(!u.state.ortho),e:()=>u.setEdges(!u.state.edges),g:()=>u.setPhoto(!u.state.photo),c:()=>Mt(),r:()=>rn(),Enter:()=>{fe.hidden||sn()},PageUp:()=>ut(-1),PageDown:()=>ut(1),Escape:()=>{Be.hidden?u.zoomBoxArmed?u.zoomBox(!1):z?Fe():xt?Rt():we.hidden?fe.hidden?M&&D.length?(D.length=0,qn()):M?T(!1):u.items.some(Je=>Je.see)?u.clearSeeThrough():u.clearSelection():rn(!1):F(!1):ot(!1)},",":()=>u.roll(15*Math.PI/180),".":()=>u.roll(-15*Math.PI/180),"+":()=>u.zoom(.85),"=":()=>u.zoom(.85),"-":()=>u.zoom(1/.85),"?":()=>F()}[R];Ve&&(x.preventDefault(),Ve())}let Ai=()=>new Set(u.selection.map(x=>x.k));function Oi(){let x=Ai();if(!x.size)return de("Select a part, face or edge first, then press Y");for(let R of x)u.items[R].on=!1;Ut()}function fi(){let x=Ai();if(!x.size)return de("Select a part, face or edge first, then press Shift+T");let R=![...x].every(O=>u.items[O].see);u.setSeeThrough([...x],R),u.clearSelection()}function Bi(){if(u.items.some(R=>R.see))return u.clearSeeThrough();let x=Ai();if(!x.size)return de("Select a part, face or edge first, then press Shift+I");u.setSeeThrough(u.items.filter(R=>!x.has(R.k)).map(R=>R.k),!0)}function pi(x){if(!x)return;let R=x.firstChild;R.getAttribute("aria-pressed")!=="true"&&R.click()}let en=null;s.addEventListener("pointermove",x=>{en={x:x.clientX,y:x.clientY}});function An(){let x=s.getBoundingClientRect();u.emit("menu",en||{x:x.left+x.width/2,y:x.top+x.height/2})}window.addEventListener("keydown",Gn);let mi=()=>u.theme();matchMedia("(prefers-color-scheme: dark)").addEventListener("change",mi),new MutationObserver(mi).observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme","class"]}),s.addEventListener("dragover",x=>{x.preventDefault(),s.classList.add("cv-drop")}),s.addEventListener("dragleave",()=>s.classList.remove("cv-drop")),s.addEventListener("drop",x=>{x.preventDefault(),s.classList.remove("cv-drop");let R=x.dataTransfer.files[0];R&&me(R)});function bs(x){if(window.parent!==window)try{window.parent.postMessage({cadview:JSON.parse(JSON.stringify(x))},"*")}catch{}}let Qs=()=>Ql(u.selection.map(x=>u.entity(x)).filter(Boolean));window.addEventListener("message",async x=>{if(x.source!==window.parent||!x.data||!x.data.cadview)return;let R=x.data.cadview,O=ie=>x.source.postMessage({cadview:{id:R.id,result:ie}},x.origin==="null"?"*":x.origin),he={view:ie=>Ye(ie),section:ie=>u.section(ie),explode:ie=>u.setExplode(ie),edges:ie=>u.setEdges(ie),tangent:ie=>u.setTangent(ie),photo:ie=>u.setPhoto(ie),ortho:ie=>u.setOrtho(ie),only:ie=>{u.only(ie),Ut()},showAll:Jt,select:ie=>u.select(ie),getState:()=>u.getState(),setState:ie=>u.setState(ie),selection:()=>u.selection,measure:()=>Qs().rows,snapshot:async ie=>{let se=await bo(u,ie||{});return{width:se.width,height:se.height,pxPerUnit:se.pxPerUnit,png:await se.blob.arrayBuffer(),ids:se.ids&&se.ids.buffer}}};if(he[R.do])try{O(await he[R.do](R.arg))}catch(ie){O({error:ie.message})}}),u.theme();let Ms={viewer:u,cube:bt,undoVis:Nt,open:me,live:At,snapshot:x=>bo(u,x),show:dt,toggleShot:rn,applyView:Ye,measure:Qs,sketchMode:sn,sketch:null};if(e.src?me(e.src).then(()=>{e.live&&At(e.live)}):e.live?At(e.live):e.sketch||Dr(t==="full"?"Drop a .cvz, .json or .stl file here, or open the page with ?src=model.cvz":"No model given"),e.sketch&&e.sketchpad){let[x,R]=e.sketch.split("/");x&&R&&sn(x,R)}return Ms}function Pu(){if(document.getElementById("cv-style"))return;let i=document.createElement("style");i.id="cv-style",i.textContent=ah,document.head.append(i)}var Lu="http://127.0.0.1:8779",Rc=i=>i!=null&&i!=="0"&&i!=="false";function Du(i){return{src:i("src"),ui:i("ui")||void 0,view:i("view")||void 0,title:i("title")||void 0,model:i("model")||void 0,live:i("live")||void 0,edges:i("edges")===null?void 0:Rc(i("edges")),tangent:Rc(i("tangent")),wheel:i("wheel")||void 0,maxMB:i("max-mb")===null?void 0:+i("max-mb"),hover:i("hover")===null?void 0:Rc(i("hover")),mode:i("mode")||void 0,sketchpad:/^(1|on|true)$/.test(i("sketchpad")||"")?Lu:i("sketchpad")||void 0,sketch:i("sketch")||void 0}}function Uu(i,e){let t=e&&/^(127\.0\.0\.1|localhost|\[::1\])$/.test(location.hostname),n=i.sketchpad&&i.sketchpad!=="0",s=i.mode==="public"||i.sketchpad==="0"?"public":i.mode==="internal"||n||t?"internal":"public",r=s!=="internal"?void 0:n?i.sketchpad:i.sketch&&t?location.origin:Lu;return{...i,mode:s,sketchpad:r}}typeof customElements<"u"&&!customElements.get("cad-view")&&customElements.define("cad-view",class extends HTMLElement{connectedCallback(){if(this.app)return;Pu(),this.style.display||(this.style.display="block"),!this.style.height&&!this.getAttribute("height")&&(this.style.height="420px");let i=Du(e=>this.getAttribute(e));i.src&&(i.src=new URL(i.src,document.baseURI).href),this.app=oh(this,{...Uu(i,!1),ui:i.ui||"min",wheel:i.wheel||"ctrl",maxMB:i.maxMB??15})}});var Iu=()=>{let i=document.getElementById("cadview");if(!i||i.app)return;Pu();let e=new URLSearchParams(location.search),t=Du(s=>e.get(s));!t.src&&i.dataset.src&&(t.src=i.dataset.src);let n=!0;try{n=window.top!==window}catch{}i.app=oh(i,{...Uu(t,!0),hash:!n||Rc(e.get("hash"))}),window.cadview=i.app};typeof document<"u"&&(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Iu):Iu());export{Sc as bytesOf,eh as createViewer,oh as mountApp,Ec as parse,bo as snapshot};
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

var zf=Object.defineProperty;var Vf=(n,e)=>{for(var t in e)zf(n,t,{get:e[t],enumerable:!0})};var od=`/* The viewer's look. Colours are the site's (humblehustle.dev): light and dark follow <html data-theme> or the system,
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
`;var Vh={};Vf(Vh,{ACESFilmicToneMapping:()=>Zr,AlwaysStencilFunc:()=>Qs,BackSide:()=>fn,Box3:()=>xn,BufferAttribute:()=>jt,BufferGeometry:()=>yn,Color:()=>_t,ColorManagement:()=>Dt,DecrementWrapStencilOp:()=>qo,DirectionalLight:()=>Cs,DoubleSide:()=>Dn,EdgesGeometry:()=>er,Float32BufferAttribute:()=>en,FloatType:()=>Si,FrontSide:()=>ui,Group:()=>Cn,HemisphereLight:()=>sr,IncrementWrapStencilOp:()=>Xo,LineBasicMaterial:()=>qr,LineMaterial:()=>ks,LineSegments:()=>Io,LineSegments2:()=>us,LineSegmentsGeometry:()=>Xi,LinearSRGBColorSpace:()=>_i,Matrix4:()=>kt,Mesh:()=>Jt,MeshBasicMaterial:()=>wi,MeshDepthMaterial:()=>$r,MeshNormalMaterial:()=>ko,MeshPhysicalMaterial:()=>nr,MeshStandardMaterial:()=>Es,NoToneMapping:()=>mi,NotEqualStencilFunc:()=>$o,OrthographicCamera:()=>ls,PCFSoftShadowMap:()=>Yr,PMREMGenerator:()=>Ls,PerspectiveCamera:()=>An,Plane:()=>ii,PlaneGeometry:()=>Di,Quaternion:()=>Zn,Raycaster:()=>rr,ReplaceStencilOp:()=>lr,SRGBColorSpace:()=>Ln,Scene:()=>Ss,SphereGeometry:()=>tr,Triangle:()=>di,Vector2:()=>Pt,Vector3:()=>J,WebGLRenderTarget:()=>bi,WebGLRenderer:()=>to});var rc="171";var Ud=0,Kl=1,Nd=2;var jl=1,Yr=2,Gi=3,ui=0,fn=1,Dn=2,hs=0,Js=1,Ql=2,eh=3,th=4,Fd=5,Ms=100,Od=101,Bd=102,zd=103,Vd=104,Hd=200,Gd=201,Wd=202,Xd=203,ka=204,Da=205,qd=206,$d=207,Yd=208,Zd=209,Jd=210,Kd=211,jd=212,Qd=213,eu=214,oc=0,ac=1,cc=2,Ks=3,lc=4,hc=5,dc=6,uc=7,nh=0,tu=1,nu=2,mi=0,iu=1,su=2,ru=3,Zr=4,ou=5,au=6,cu=7;var ih=300,or=301,ar=302,fc=303,pc=304,Oo=306,Ua=1e3,ws=1001,Na=1002,yi=1003,lu=1004;var Bo=1005;var Ii=1006,mc=1007;var Is=1008;var Wi=1009,sh=1010,rh=1011,Jr=1012,gc=1013,Ps=1014,Si=1015,Kr=1016,vc=1017,xc=1018,cr=1020,oh=35902,ah=1021,ch=1022,Ei=1023,lh=1024,hh=1025,Zs=1026,js=1027,dh=1028,yc=1029,uh=1030,_c=1031;var bc=1033,zo=33776,Vo=33777,Ho=33778,Go=33779,wc=35840,Mc=35841,Sc=35842,Ec=35843,Tc=36196,Ac=37492,Cc=37496,Rc=37808,Ic=37809,Pc=37810,Lc=37811,kc=37812,Dc=37813,Uc=37814,Nc=37815,Fc=37816,Oc=37817,Bc=37818,zc=37819,Vc=37820,Hc=37821,Wo=36492,Gc=36494,Wc=36495,fh=36283,Xc=36284,qc=36285,$c=36286;var _o=2300,Fa=2301,La=2302,Wl=2400,Xl=2401,ql=2402;var hu=3200,du=3201;var Yc=0,uu=1,ds="",Ln="srgb",_i="srgb-linear",bo="linear",qt="srgb";var Ys=7680,lr=7681;var Xo=34055,qo=34056;var $o=517;var Qs=519,fu=512,pu=513,mu=514,ph=515,gu=516,vu=517,xu=518,yu=519,Oa=35044;var mh="300 es",Vi=2e3,wo=2001,cs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ad=1234567,Br=Math.PI/180,Vr=180/Math.PI;function os(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Wn[n&255]+Wn[n>>8&255]+Wn[n>>16&255]+Wn[n>>24&255]+"-"+Wn[e&255]+Wn[e>>8&255]+"-"+Wn[e>>16&15|64]+Wn[e>>24&255]+"-"+Wn[t&63|128]+Wn[t>>8&255]+"-"+Wn[t>>16&255]+Wn[t>>24&255]+Wn[i&255]+Wn[i>>8&255]+Wn[i>>16&255]+Wn[i>>24&255]).toLowerCase()}function Lt(n,e,t){return Math.max(e,Math.min(t,n))}function gh(n,e){return(n%e+e)%e}function Gf(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Wf(n,e,t){return n!==e?(t-n)/(e-n):0}function yo(n,e,t){return(1-t)*n+t*e}function Xf(n,e,t,i){return yo(n,e,1-Math.exp(-t*i))}function qf(n,e=1){return e-Math.abs(gh(n,e*2)-e)}function $f(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Yf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Zf(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Jf(n,e){return n+Math.random()*(e-n)}function Kf(n){return n*(.5-Math.random())}function jf(n){n!==void 0&&(ad=n);let e=ad+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Qf(n){return n*Br}function ep(n){return n*Vr}function tp(n){return(n&n-1)===0&&n!==0}function np(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function ip(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function sp(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),h=r((e+i)/2),u=o((e+i)/2),d=r((e-i)/2),f=o((e-i)/2),m=r((i-e)/2),l=o((i-e)/2);switch(s){case"XYX":n.set(a*u,c*d,c*f,a*h);break;case"YZY":n.set(c*f,a*u,c*d,a*h);break;case"ZXZ":n.set(c*d,c*f,a*u,a*h);break;case"XZX":n.set(a*u,c*l,c*m,a*h);break;case"YXY":n.set(c*m,a*u,c*l,a*h);break;case"ZYZ":n.set(c*l,c*m,a*u,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ri(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Xt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var vh={DEG2RAD:Br,RAD2DEG:Vr,generateUUID:os,clamp:Lt,euclideanModulo:gh,mapLinear:Gf,inverseLerp:Wf,lerp:yo,damp:Xf,pingpong:qf,smoothstep:$f,smootherstep:Yf,randInt:Zf,randFloat:Jf,randFloatSpread:Kf,seededRandom:jf,degToRad:Qf,radToDeg:ep,isPowerOfTwo:tp,ceilPowerOfTwo:np,floorPowerOfTwo:ip,setQuaternionFromProperEuler:sp,normalize:Xt,denormalize:Ri},Pt=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Mt=class n{constructor(e,t,i,s,r,o,a,c,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,h)}set(e,t,i,s,r,o,a,c,h){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],h=i[1],u=i[4],d=i[7],f=i[2],m=i[5],l=i[8],b=s[0],v=s[3],p=s[6],S=s[1],I=s[4],M=s[7],O=s[2],D=s[5],N=s[8];return r[0]=o*b+a*S+c*O,r[3]=o*v+a*I+c*D,r[6]=o*p+a*M+c*N,r[1]=h*b+u*S+d*O,r[4]=h*v+u*I+d*D,r[7]=h*p+u*M+d*N,r[2]=f*b+m*S+l*O,r[5]=f*v+m*I+l*D,r[8]=f*p+m*M+l*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],h=e[7],u=e[8];return t*o*u-t*a*h-i*r*u+i*a*c+s*r*h-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],h=e[7],u=e[8],d=u*o-a*h,f=a*c-u*r,m=h*r-o*c,l=t*d+i*f+s*m;if(l===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/l;return e[0]=d*b,e[1]=(s*h-u*i)*b,e[2]=(a*i-s*o)*b,e[3]=f*b,e[4]=(u*t-s*c)*b,e[5]=(s*r-a*t)*b,e[6]=m*b,e[7]=(i*c-h*t)*b,e[8]=(o*t-i*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),h=Math.sin(r);return this.set(i*c,i*h,-i*(c*o+h*a)+o+e,-s*h,s*c,-s*(-h*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(bl.makeScale(e,t)),this}rotate(e){return this.premultiply(bl.makeRotation(-e)),this}translate(e,t){return this.premultiply(bl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},bl=new Mt;function xh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Mo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function _u(){let n=Mo("canvas");return n.style.display="block",n}var cd={};function hr(n){n in cd||(cd[n]=!0,console.warn(n))}function bu(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function wu(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Mu(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var ld=new Mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hd=new Mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rp(){let n={enabled:!0,workingColorSpace:_i,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===qt&&(s.r=as(s.r),s.g=as(s.g),s.b=as(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===qt&&(s.r=zr(s.r),s.g=zr(s.g),s.b=zr(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ds?bo:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[_i]:{primaries:e,whitePoint:i,transfer:bo,toXYZ:ld,fromXYZ:hd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ln},outputColorSpaceConfig:{drawingBufferColorSpace:Ln}},[Ln]:{primaries:e,whitePoint:i,transfer:qt,toXYZ:ld,fromXYZ:hd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ln}}}),n}var Dt=rp();function as(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function zr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ar,Ba=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ar===void 0&&(Ar=Mo("canvas")),Ar.width=e.width,Ar.height=e.height;let i=Ar.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Ar}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Mo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=as(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(as(t[i]/255)*255):t[i]=as(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},op=0,So=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=os(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(wl(s[o].image)):r.push(wl(s[o]))}else r=wl(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function wl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ba.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ap=0,fi=class n extends cs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ws,s=ws,r=Ii,o=Is,a=Ei,c=Wi,h=n.DEFAULT_ANISOTROPY,u=ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=os(),this.name="",this.source=new So(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ih)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ua:e.x=e.x-Math.floor(e.x);break;case ws:e.x=e.x<0?0:1;break;case Na:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ua:e.y=e.y-Math.floor(e.y);break;case ws:e.y=e.y<0?0:1;break;case Na:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fi.DEFAULT_IMAGE=null;fi.DEFAULT_MAPPING=ih;fi.DEFAULT_ANISOTROPY=1;var $t=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,h=c[0],u=c[4],d=c[8],f=c[1],m=c[5],l=c[9],b=c[2],v=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(d-b)<.01&&Math.abs(l-v)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+b)<.1&&Math.abs(l+v)<.1&&Math.abs(h+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let I=(h+1)/2,M=(m+1)/2,O=(p+1)/2,D=(u+f)/4,N=(d+b)/4,U=(l+v)/4;return I>M&&I>O?I<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(I),s=D/i,r=N/i):M>O?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=D/s,r=U/s):O<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(O),i=N/r,s=U/r),this.set(i,s,r,t),this}let S=Math.sqrt((v-l)*(v-l)+(d-b)*(d-b)+(f-u)*(f-u));return Math.abs(S)<.001&&(S=1),this.x=(v-l)/S,this.y=(d-b)/S,this.z=(f-u)/S,this.w=Math.acos((h+m+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this.z=Lt(this.z,e.z,t.z),this.w=Lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this.z=Lt(this.z,e,t),this.w=Lt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},za=class extends cs{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new $t(0,0,e,t),this.scissorTest=!1,this.viewport=new $t(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ii,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new fi(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new So(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},bi=class extends za{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Eo=class extends fi{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=yi,this.minFilter=yi,this.wrapR=ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Va=class extends fi{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=yi,this.minFilter=yi,this.wrapR=ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],h=i[s+1],u=i[s+2],d=i[s+3],f=r[o+0],m=r[o+1],l=r[o+2],b=r[o+3];if(a===0){e[t+0]=c,e[t+1]=h,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=m,e[t+2]=l,e[t+3]=b;return}if(d!==b||c!==f||h!==m||u!==l){let v=1-a,p=c*f+h*m+u*l+d*b,S=p>=0?1:-1,I=1-p*p;if(I>Number.EPSILON){let O=Math.sqrt(I),D=Math.atan2(O,p*S);v=Math.sin(v*D)/O,a=Math.sin(a*D)/O}let M=a*S;if(c=c*v+f*M,h=h*v+m*M,u=u*v+l*M,d=d*v+b*M,v===1-a){let O=1/Math.sqrt(c*c+h*h+u*u+d*d);c*=O,h*=O,u*=O,d*=O}}e[t]=c,e[t+1]=h,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o],f=r[o+1],m=r[o+2],l=r[o+3];return e[t]=a*l+u*d+c*m-h*f,e[t+1]=c*l+u*f+h*d-a*m,e[t+2]=h*l+u*m+a*f-c*d,e[t+3]=u*l-a*d-c*f-h*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,h=a(i/2),u=a(s/2),d=a(r/2),f=c(i/2),m=c(s/2),l=c(r/2);switch(o){case"XYZ":this._x=f*u*d+h*m*l,this._y=h*m*d-f*u*l,this._z=h*u*l+f*m*d,this._w=h*u*d-f*m*l;break;case"YXZ":this._x=f*u*d+h*m*l,this._y=h*m*d-f*u*l,this._z=h*u*l-f*m*d,this._w=h*u*d+f*m*l;break;case"ZXY":this._x=f*u*d-h*m*l,this._y=h*m*d+f*u*l,this._z=h*u*l+f*m*d,this._w=h*u*d-f*m*l;break;case"ZYX":this._x=f*u*d-h*m*l,this._y=h*m*d+f*u*l,this._z=h*u*l-f*m*d,this._w=h*u*d+f*m*l;break;case"YZX":this._x=f*u*d+h*m*l,this._y=h*m*d+f*u*l,this._z=h*u*l-f*m*d,this._w=h*u*d-f*m*l;break;case"XZY":this._x=f*u*d-h*m*l,this._y=h*m*d-f*u*l,this._z=h*u*l+f*m*d,this._w=h*u*d+f*m*l;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],h=t[2],u=t[6],d=t[10],f=i+a+d;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-h)*m,this._z=(o-s)*m}else if(i>a&&i>d){let m=2*Math.sqrt(1+i-a-d);this._w=(u-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+h)/m}else if(a>d){let m=2*Math.sqrt(1+a-i-d);this._w=(r-h)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+d-i-a);this._w=(o-s)/m,this._x=(r+h)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Lt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,h=t._z,u=t._w;return this._x=i*u+o*a+s*h-r*c,this._y=s*u+o*c+r*a-i*h,this._z=r*u+o*h+i*c-s*a,this._w=o*u-i*a-s*c-r*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*i+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let h=Math.sqrt(c),u=Math.atan2(h,a),d=Math.sin((1-t)*u)/h,f=Math.sin(t*u)/h;return this._w=o*d+this._w*f,this._x=i*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,h=2*(o*s-a*i),u=2*(a*t-r*s),d=2*(r*i-o*t);return this.x=t+c*h+o*d-a*u,this.y=i+c*u+a*h-r*d,this.z=s+c*d+r*u-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this.z=Lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this.z=Lt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ml.copy(this).projectOnVector(e),this.sub(Ml)}reflect(e){return this.sub(Ml.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ml=new J,dd=new Zn,xn=class{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ti):Ti.fromBufferAttribute(r,o),Ti.applyMatrix4(e.matrixWorld),this.expandByPoint(Ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ca.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ca.copy(i.boundingBox)),ca.applyMatrix4(e.matrixWorld),this.union(ca)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ti),Ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(po),la.subVectors(this.max,po),Cr.subVectors(e.a,po),Rr.subVectors(e.b,po),Ir.subVectors(e.c,po),gs.subVectors(Rr,Cr),vs.subVectors(Ir,Rr),Ws.subVectors(Cr,Ir);let t=[0,-gs.z,gs.y,0,-vs.z,vs.y,0,-Ws.z,Ws.y,gs.z,0,-gs.x,vs.z,0,-vs.x,Ws.z,0,-Ws.x,-gs.y,gs.x,0,-vs.y,vs.x,0,-Ws.y,Ws.x,0];return!Sl(t,Cr,Rr,Ir,la)||(t=[1,0,0,0,1,0,0,0,1],!Sl(t,Cr,Rr,Ir,la))?!1:(ha.crossVectors(gs,vs),t=[ha.x,ha.y,ha.z],Sl(t,Cr,Rr,Ir,la))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ts),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ts=[new J,new J,new J,new J,new J,new J,new J,new J],Ti=new J,ca=new xn,Cr=new J,Rr=new J,Ir=new J,gs=new J,vs=new J,Ws=new J,po=new J,la=new J,ha=new J,Xs=new J;function Sl(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Xs.fromArray(n,r);let a=s.x*Math.abs(Xs.x)+s.y*Math.abs(Xs.y)+s.z*Math.abs(Xs.z),c=e.dot(Xs),h=t.dot(Xs),u=i.dot(Xs);if(Math.max(-Math.max(c,h,u),Math.min(c,h,u))>a)return!1}return!0}var cp=new xn,mo=new J,El=new J,Pi=class{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):cp.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mo.subVectors(e,this.center);let t=mo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(mo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(El.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mo.copy(e.center).add(El)),this.expandByPoint(mo.copy(e.center).sub(El))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ns=new J,Tl=new J,da=new J,xs=new J,Al=new J,ua=new J,Cl=new J,Hr=class{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ns)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ns.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ns.copy(this.origin).addScaledVector(this.direction,t),ns.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Tl.copy(e).add(t).multiplyScalar(.5),da.copy(t).sub(e).normalize(),xs.copy(this.origin).sub(Tl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(da),a=xs.dot(this.direction),c=-xs.dot(da),h=xs.lengthSq(),u=Math.abs(1-o*o),d,f,m,l;if(u>0)if(d=o*c-a,f=o*a-c,l=r*u,d>=0)if(f>=-l)if(f<=l){let b=1/u;d*=b,f*=b,m=d*(d+o*f+2*a)+f*(o*d+f+2*c)+h}else f=r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*c)+h;else f=-r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*c)+h;else f<=-l?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-c),r),m=-d*d+f*(f+2*c)+h):f<=l?(d=0,f=Math.min(Math.max(-r,-c),r),m=f*(f+2*c)+h):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-c),r),m=-d*d+f*(f+2*c)+h);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*c)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Tl).addScaledVector(da,f),m}intersectSphere(e,t){ns.subVectors(e.center,this.origin);let i=ns.dot(this.direction),s=ns.dot(ns)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,h=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return h>=0?(i=(e.min.x-f.x)*h,s=(e.max.x-f.x)*h):(i=(e.max.x-f.x)*h,s=(e.min.x-f.x)*h),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-f.z)*d,c=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,c=(e.min.z-f.z)*d),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ns)!==null}intersectTriangle(e,t,i,s,r){Al.subVectors(t,e),ua.subVectors(i,e),Cl.crossVectors(Al,ua);let o=this.direction.dot(Cl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;xs.subVectors(this.origin,e);let c=a*this.direction.dot(ua.crossVectors(xs,ua));if(c<0)return null;let h=a*this.direction.dot(Al.cross(xs));if(h<0||c+h>o)return null;let u=-a*xs.dot(Cl);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},kt=class n{constructor(e,t,i,s,r,o,a,c,h,u,d,f,m,l,b,v){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,h,u,d,f,m,l,b,v)}set(e,t,i,s,r,o,a,c,h,u,d,f,m,l,b,v){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=h,p[6]=u,p[10]=d,p[14]=f,p[3]=m,p[7]=l,p[11]=b,p[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Pr.setFromMatrixColumn(e,0).length(),r=1/Pr.setFromMatrixColumn(e,1).length(),o=1/Pr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),h=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=o*u,m=o*d,l=a*u,b=a*d;t[0]=c*u,t[4]=-c*d,t[8]=h,t[1]=m+l*h,t[5]=f-b*h,t[9]=-a*c,t[2]=b-f*h,t[6]=l+m*h,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,m=c*d,l=h*u,b=h*d;t[0]=f+b*a,t[4]=l*a-m,t[8]=o*h,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=m*a-l,t[6]=b+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,m=c*d,l=h*u,b=h*d;t[0]=f-b*a,t[4]=-o*d,t[8]=l+m*a,t[1]=m+l*a,t[5]=o*u,t[9]=b-f*a,t[2]=-o*h,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,m=o*d,l=a*u,b=a*d;t[0]=c*u,t[4]=l*h-m,t[8]=f*h+b,t[1]=c*d,t[5]=b*h+f,t[9]=m*h-l,t[2]=-h,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,m=o*h,l=a*c,b=a*h;t[0]=c*u,t[4]=b-f*d,t[8]=l*d+m,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-h*u,t[6]=m*d+l,t[10]=f-b*d}else if(e.order==="XZY"){let f=o*c,m=o*h,l=a*c,b=a*h;t[0]=c*u,t[4]=-d,t[8]=h*u,t[1]=f*d+b,t[5]=o*u,t[9]=m*d-l,t[2]=l*d-m,t[6]=a*u,t[10]=b*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lp,e,hp)}lookAt(e,t,i){let s=this.elements;return li.subVectors(e,t),li.lengthSq()===0&&(li.z=1),li.normalize(),ys.crossVectors(i,li),ys.lengthSq()===0&&(Math.abs(i.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),ys.crossVectors(i,li)),ys.normalize(),fa.crossVectors(li,ys),s[0]=ys.x,s[4]=fa.x,s[8]=li.x,s[1]=ys.y,s[5]=fa.y,s[9]=li.y,s[2]=ys.z,s[6]=fa.z,s[10]=li.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],h=i[12],u=i[1],d=i[5],f=i[9],m=i[13],l=i[2],b=i[6],v=i[10],p=i[14],S=i[3],I=i[7],M=i[11],O=i[15],D=s[0],N=s[4],U=s[8],E=s[12],_=s[1],F=s[5],W=s[9],X=s[13],K=s[2],te=s[6],Q=s[10],ue=s[14],j=s[3],Te=s[7],Re=s[11],ke=s[15];return r[0]=o*D+a*_+c*K+h*j,r[4]=o*N+a*F+c*te+h*Te,r[8]=o*U+a*W+c*Q+h*Re,r[12]=o*E+a*X+c*ue+h*ke,r[1]=u*D+d*_+f*K+m*j,r[5]=u*N+d*F+f*te+m*Te,r[9]=u*U+d*W+f*Q+m*Re,r[13]=u*E+d*X+f*ue+m*ke,r[2]=l*D+b*_+v*K+p*j,r[6]=l*N+b*F+v*te+p*Te,r[10]=l*U+b*W+v*Q+p*Re,r[14]=l*E+b*X+v*ue+p*ke,r[3]=S*D+I*_+M*K+O*j,r[7]=S*N+I*F+M*te+O*Te,r[11]=S*U+I*W+M*Q+O*Re,r[15]=S*E+I*X+M*ue+O*ke,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],h=e[13],u=e[2],d=e[6],f=e[10],m=e[14],l=e[3],b=e[7],v=e[11],p=e[15];return l*(+r*c*d-s*h*d-r*a*f+i*h*f+s*a*m-i*c*m)+b*(+t*c*m-t*h*f+r*o*f-s*o*m+s*h*u-r*c*u)+v*(+t*h*d-t*a*m-r*o*d+i*o*m+r*a*u-i*h*u)+p*(-s*a*u-t*c*d+t*a*f+s*o*d-i*o*f+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],h=e[7],u=e[8],d=e[9],f=e[10],m=e[11],l=e[12],b=e[13],v=e[14],p=e[15],S=d*v*h-b*f*h+b*c*m-a*v*m-d*c*p+a*f*p,I=l*f*h-u*v*h-l*c*m+o*v*m+u*c*p-o*f*p,M=u*b*h-l*d*h+l*a*m-o*b*m-u*a*p+o*d*p,O=l*d*c-u*b*c-l*a*f+o*b*f+u*a*v-o*d*v,D=t*S+i*I+s*M+r*O;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/D;return e[0]=S*N,e[1]=(b*f*r-d*v*r-b*s*m+i*v*m+d*s*p-i*f*p)*N,e[2]=(a*v*r-b*c*r+b*s*h-i*v*h-a*s*p+i*c*p)*N,e[3]=(d*c*r-a*f*r-d*s*h+i*f*h+a*s*m-i*c*m)*N,e[4]=I*N,e[5]=(u*v*r-l*f*r+l*s*m-t*v*m-u*s*p+t*f*p)*N,e[6]=(l*c*r-o*v*r-l*s*h+t*v*h+o*s*p-t*c*p)*N,e[7]=(o*f*r-u*c*r+u*s*h-t*f*h-o*s*m+t*c*m)*N,e[8]=M*N,e[9]=(l*d*r-u*b*r-l*i*m+t*b*m+u*i*p-t*d*p)*N,e[10]=(o*b*r-l*a*r+l*i*h-t*b*h-o*i*p+t*a*p)*N,e[11]=(u*a*r-o*d*r-u*i*h+t*d*h+o*i*m-t*a*m)*N,e[12]=O*N,e[13]=(u*b*s-l*d*s+l*i*f-t*b*f-u*i*v+t*d*v)*N,e[14]=(l*a*s-o*b*s-l*i*c+t*b*c+o*i*v-t*a*v)*N,e[15]=(o*d*s-u*a*s+u*i*c-t*d*c-o*i*f+t*a*f)*N,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,h=r*o,u=r*a;return this.set(h*o+i,h*a-s*c,h*c+s*a,0,h*a+s*c,u*a+i,u*c-s*o,0,h*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,h=r+r,u=o+o,d=a+a,f=r*h,m=r*u,l=r*d,b=o*u,v=o*d,p=a*d,S=c*h,I=c*u,M=c*d,O=i.x,D=i.y,N=i.z;return s[0]=(1-(b+p))*O,s[1]=(m+M)*O,s[2]=(l-I)*O,s[3]=0,s[4]=(m-M)*D,s[5]=(1-(f+p))*D,s[6]=(v+S)*D,s[7]=0,s[8]=(l+I)*N,s[9]=(v-S)*N,s[10]=(1-(f+b))*N,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Pr.set(s[0],s[1],s[2]).length(),o=Pr.set(s[4],s[5],s[6]).length(),a=Pr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Ai.copy(this);let h=1/r,u=1/o,d=1/a;return Ai.elements[0]*=h,Ai.elements[1]*=h,Ai.elements[2]*=h,Ai.elements[4]*=u,Ai.elements[5]*=u,Ai.elements[6]*=u,Ai.elements[8]*=d,Ai.elements[9]*=d,Ai.elements[10]*=d,t.setFromRotationMatrix(Ai),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Vi){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),m,l;if(a===Vi)m=-(o+r)/(o-r),l=-2*o*r/(o-r);else if(a===wo)m=-o/(o-r),l=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=l,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Vi){let c=this.elements,h=1/(t-e),u=1/(i-s),d=1/(o-r),f=(t+e)*h,m=(i+s)*u,l,b;if(a===Vi)l=(o+r)*d,b=-2*d;else if(a===wo)l=r*d,b=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=b,c[14]=-l,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Pr=new J,Ai=new kt,lp=new J(0,0,0),hp=new J(1,1,1),ys=new J,fa=new J,li=new J,ud=new kt,fd=new Zn,Li=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],h=s[5],u=s[9],d=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Lt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Lt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Lt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ud.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ud,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fd.setFromEuler(this),this.setFromQuaternion(fd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Li.DEFAULT_ORDER="XYZ";var Gr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},dp=0,pd=new J,Lr=new Zn,is=new kt,pa=new J,go=new J,up=new J,fp=new Zn,md=new J(1,0,0),gd=new J(0,1,0),vd=new J(0,0,1),xd={type:"added"},pp={type:"removed"},kr={type:"childadded",child:null},Rl={type:"childremoved",child:null},kn=class n extends cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new J,t=new Li,i=new Zn,s=new J(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new kt},normalMatrix:{value:new Mt}}),this.matrix=new kt,this.matrixWorld=new kt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Lr.setFromAxisAngle(e,t),this.quaternion.multiply(Lr),this}rotateOnWorldAxis(e,t){return Lr.setFromAxisAngle(e,t),this.quaternion.premultiply(Lr),this}rotateX(e){return this.rotateOnAxis(md,e)}rotateY(e){return this.rotateOnAxis(gd,e)}rotateZ(e){return this.rotateOnAxis(vd,e)}translateOnAxis(e,t){return pd.copy(e).applyQuaternion(this.quaternion),this.position.add(pd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(md,e)}translateY(e){return this.translateOnAxis(gd,e)}translateZ(e){return this.translateOnAxis(vd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(is.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?pa.copy(e):pa.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),go.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?is.lookAt(go,pa,this.up):is.lookAt(pa,go,this.up),this.quaternion.setFromRotationMatrix(is),s&&(is.extractRotation(s.matrixWorld),Lr.setFromRotationMatrix(is),this.quaternion.premultiply(Lr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xd),kr.child=e,this.dispatchEvent(kr),kr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pp),Rl.child=e,this.dispatchEvent(Rl),Rl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),is.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),is.multiply(e.parent.matrixWorld)),e.applyMatrix4(is),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xd),kr.child=e,this.dispatchEvent(kr),kr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,e,up),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,fp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let h=0,u=c.length;h<u;h++){let d=c[h];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),h=o(e.textures),u=o(e.images),d=o(e.shapes),f=o(e.skeletons),m=o(e.animations),l=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),h.length>0&&(i.textures=h),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),l.length>0&&(i.nodes=l)}return i.object=s,i;function o(a){let c=[];for(let h in a){let u=a[h];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};kn.DEFAULT_UP=new J(0,1,0);kn.DEFAULT_MATRIX_AUTO_UPDATE=!0;kn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ci=new J,ss=new J,Il=new J,rs=new J,Dr=new J,Ur=new J,yd=new J,Pl=new J,Ll=new J,kl=new J,Dl=new $t,Ul=new $t,Nl=new $t,di=class n{constructor(e=new J,t=new J,i=new J){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ci.subVectors(e,t),s.cross(Ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ci.subVectors(s,t),ss.subVectors(i,t),Il.subVectors(e,t);let o=Ci.dot(Ci),a=Ci.dot(ss),c=Ci.dot(Il),h=ss.dot(ss),u=ss.dot(Il),d=o*h-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,m=(h*c-a*u)*f,l=(o*u-a*c)*f;return r.set(1-m-l,l,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,rs)===null?!1:rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,rs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,rs.x),c.addScaledVector(o,rs.y),c.addScaledVector(a,rs.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return Dl.setScalar(0),Ul.setScalar(0),Nl.setScalar(0),Dl.fromBufferAttribute(e,t),Ul.fromBufferAttribute(e,i),Nl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Dl,r.x),o.addScaledVector(Ul,r.y),o.addScaledVector(Nl,r.z),o}static isFrontFacing(e,t,i,s){return Ci.subVectors(i,t),ss.subVectors(e,t),Ci.cross(ss).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ci.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),Ci.cross(ss).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Dr.subVectors(s,i),Ur.subVectors(r,i),Pl.subVectors(e,i);let c=Dr.dot(Pl),h=Ur.dot(Pl);if(c<=0&&h<=0)return t.copy(i);Ll.subVectors(e,s);let u=Dr.dot(Ll),d=Ur.dot(Ll);if(u>=0&&d<=u)return t.copy(s);let f=c*d-u*h;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(Dr,o);kl.subVectors(e,r);let m=Dr.dot(kl),l=Ur.dot(kl);if(l>=0&&m<=l)return t.copy(r);let b=m*h-c*l;if(b<=0&&h>=0&&l<=0)return a=h/(h-l),t.copy(i).addScaledVector(Ur,a);let v=u*l-m*d;if(v<=0&&d-u>=0&&m-l>=0)return yd.subVectors(r,s),a=(d-u)/(d-u+(m-l)),t.copy(s).addScaledVector(yd,a);let p=1/(v+b+f);return o=b*p,a=f*p,t.copy(i).addScaledVector(Dr,o).addScaledVector(Ur,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Su={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_s={h:0,s:0,l:0},ma={h:0,s:0,l:0};function Fl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var _t=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Dt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Dt.workingColorSpace){if(e=gh(e,1),t=Lt(t,0,1),i=Lt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Fl(o,r,e+1/3),this.g=Fl(o,r,e),this.b=Fl(o,r,e-1/3)}return Dt.toWorkingColorSpace(this,s),this}setStyle(e,t=Ln){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ln){let i=Su[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=as(e.r),this.g=as(e.g),this.b=as(e.b),this}copyLinearToSRGB(e){return this.r=zr(e.r),this.g=zr(e.g),this.b=zr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ln){return Dt.fromWorkingColorSpace(Xn.copy(this),e),Math.round(Lt(Xn.r*255,0,255))*65536+Math.round(Lt(Xn.g*255,0,255))*256+Math.round(Lt(Xn.b*255,0,255))}getHexString(e=Ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.fromWorkingColorSpace(Xn.copy(this),t);let i=Xn.r,s=Xn.g,r=Xn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,h,u=(a+o)/2;if(a===o)c=0,h=0;else{let d=o-a;switch(h=u<=.5?d/(o+a):d/(2-o-a),o){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return e.h=c,e.s=h,e.l=u,e}getRGB(e,t=Dt.workingColorSpace){return Dt.fromWorkingColorSpace(Xn.copy(this),t),e.r=Xn.r,e.g=Xn.g,e.b=Xn.b,e}getStyle(e=Ln){Dt.fromWorkingColorSpace(Xn.copy(this),e);let t=Xn.r,i=Xn.g,s=Xn.b;return e!==Ln?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(_s),this.setHSL(_s.h+e,_s.s+t,_s.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(_s),e.getHSL(ma);let i=yo(_s.h,ma.h,t),s=yo(_s.s,ma.s,t),r=yo(_s.l,ma.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xn=new _t;_t.NAMES=Su;var mp=0,Hi=class extends cs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=os(),this.name="",this.type="Material",this.blending=Js,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ka,this.blendDst=Da,this.blendEquation=Ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _t(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qs,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ys,this.stencilZFail=Ys,this.stencilZPass=Ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Js&&(i.blending=this.blending),this.side!==ui&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ka&&(i.blendSrc=this.blendSrc),this.blendDst!==Da&&(i.blendDst=this.blendDst),this.blendEquation!==Ms&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ks&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qs&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ys&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ys&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ys&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},wi=class extends Hi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=nh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var un=new J,ga=new Pt,jt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Oa,this.updateRanges=[],this.gpuType=Si,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ga.fromBufferAttribute(this,t),ga.applyMatrix3(e),this.setXY(t,ga.x,ga.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyMatrix3(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ri(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Xt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ri(t,this.array)),t}setX(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ri(t,this.array)),t}setY(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ri(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ri(t,this.array)),t}setW(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),i=Xt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),i=Xt(i,this.array),s=Xt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),i=Xt(i,this.array),s=Xt(s,this.array),r=Xt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Oa&&(e.usage=this.usage),e}};var To=class extends jt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ao=class extends jt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var en=class extends jt{constructor(e,t,i){super(new Float32Array(e),t,i)}},gp=0,xi=new kt,Ol=new kn,Nr=new J,hi=new xn,vo=new xn,Tn=new J,yn=class n extends cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xh(e)?Ao:To)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Mt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return xi.makeRotationFromQuaternion(e),this.applyMatrix4(xi),this}rotateX(e){return xi.makeRotationX(e),this.applyMatrix4(xi),this}rotateY(e){return xi.makeRotationY(e),this.applyMatrix4(xi),this}rotateZ(e){return xi.makeRotationZ(e),this.applyMatrix4(xi),this}translate(e,t,i){return xi.makeTranslation(e,t,i),this.applyMatrix4(xi),this}scale(e,t,i){return xi.makeScale(e,t,i),this.applyMatrix4(xi),this}lookAt(e){return Ol.lookAt(e),Ol.updateMatrix(),this.applyMatrix4(Ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Nr).negate(),this.translate(Nr.x,Nr.y,Nr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new en(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];hi.setFromBufferAttribute(r),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,hi.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){let i=this.boundingSphere.center;if(hi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];vo.setFromBufferAttribute(a),this.morphTargetsRelative?(Tn.addVectors(hi.min,vo.min),hi.expandByPoint(Tn),Tn.addVectors(hi.max,vo.max),hi.expandByPoint(Tn)):(hi.expandByPoint(vo.min),hi.expandByPoint(vo.max))}hi.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Tn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Tn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let h=0,u=a.count;h<u;h++)Tn.fromBufferAttribute(a,h),c&&(Nr.fromBufferAttribute(e,h),Tn.add(Nr)),s=Math.max(s,i.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new jt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let U=0;U<i.count;U++)a[U]=new J,c[U]=new J;let h=new J,u=new J,d=new J,f=new Pt,m=new Pt,l=new Pt,b=new J,v=new J;function p(U,E,_){h.fromBufferAttribute(i,U),u.fromBufferAttribute(i,E),d.fromBufferAttribute(i,_),f.fromBufferAttribute(r,U),m.fromBufferAttribute(r,E),l.fromBufferAttribute(r,_),u.sub(h),d.sub(h),m.sub(f),l.sub(f);let F=1/(m.x*l.y-l.x*m.y);isFinite(F)&&(b.copy(u).multiplyScalar(l.y).addScaledVector(d,-m.y).multiplyScalar(F),v.copy(d).multiplyScalar(m.x).addScaledVector(u,-l.x).multiplyScalar(F),a[U].add(b),a[E].add(b),a[_].add(b),c[U].add(v),c[E].add(v),c[_].add(v))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let U=0,E=S.length;U<E;++U){let _=S[U],F=_.start,W=_.count;for(let X=F,K=F+W;X<K;X+=3)p(e.getX(X+0),e.getX(X+1),e.getX(X+2))}let I=new J,M=new J,O=new J,D=new J;function N(U){O.fromBufferAttribute(s,U),D.copy(O);let E=a[U];I.copy(E),I.sub(O.multiplyScalar(O.dot(E))).normalize(),M.crossVectors(D,E);let F=M.dot(c[U])<0?-1:1;o.setXYZW(U,I.x,I.y,I.z,F)}for(let U=0,E=S.length;U<E;++U){let _=S[U],F=_.start,W=_.count;for(let X=F,K=F+W;X<K;X+=3)N(e.getX(X+0)),N(e.getX(X+1)),N(e.getX(X+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new jt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);let s=new J,r=new J,o=new J,a=new J,c=new J,h=new J,u=new J,d=new J;if(e)for(let f=0,m=e.count;f<m;f+=3){let l=e.getX(f+0),b=e.getX(f+1),v=e.getX(f+2);s.fromBufferAttribute(t,l),r.fromBufferAttribute(t,b),o.fromBufferAttribute(t,v),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(i,l),c.fromBufferAttribute(i,b),h.fromBufferAttribute(i,v),a.add(u),c.add(u),h.add(u),i.setXYZ(l,a.x,a.y,a.z),i.setXYZ(b,c.x,c.y,c.z),i.setXYZ(v,h.x,h.y,h.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Tn.fromBufferAttribute(e,t),Tn.normalize(),e.setXYZ(t,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function e(a,c){let h=a.array,u=a.itemSize,d=a.normalized,f=new h.constructor(c.length*u),m=0,l=0;for(let b=0,v=c.length;b<v;b++){a.isInterleavedBufferAttribute?m=c[b]*a.data.stride+a.offset:m=c[b]*u;for(let p=0;p<u;p++)f[l++]=h[m++]}return new jt(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],h=e(c,i);t.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let c=[],h=r[a];for(let u=0,d=h.length;u<d;u++){let f=h[u],m=e(f,i);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let h=o[a];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let h=i[c];e.data.attributes[c]=h.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],u=[];for(let d=0,f=h.length;d<f;d++){let m=h[d];u.push(m.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(t))}let r=e.morphAttributes;for(let h in r){let u=[],d=r[h];for(let f=0,m=d.length;f<m;f++)u.push(d[f].clone(t));this.morphAttributes[h]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let h=0,u=o.length;h<u;h++){let d=o[h];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},_d=new kt,qs=new Hr,va=new Pi,bd=new J,xa=new J,ya=new J,_a=new J,Bl=new J,ba=new J,wd=new J,wa=new J,Jt=class extends kn{constructor(e=new yn,t=new wi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ba.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let u=a[c],d=r[c];u!==0&&(Bl.fromBufferAttribute(d,e),o?ba.addScaledVector(Bl,u):ba.addScaledVector(Bl.sub(t),u))}t.add(ba)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),va.copy(i.boundingSphere),va.applyMatrix4(r),qs.copy(e.ray).recast(e.near),!(va.containsPoint(qs.origin)===!1&&(qs.intersectSphere(va,bd)===null||qs.origin.distanceToSquared(bd)>(e.far-e.near)**2))&&(_d.copy(r).invert(),qs.copy(e.ray).applyMatrix4(_d),!(i.boundingBox!==null&&qs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,qs)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let l=0,b=f.length;l<b;l++){let v=f[l],p=o[v.materialIndex],S=Math.max(v.start,m.start),I=Math.min(a.count,Math.min(v.start+v.count,m.start+m.count));for(let M=S,O=I;M<O;M+=3){let D=a.getX(M),N=a.getX(M+1),U=a.getX(M+2);s=Ma(this,p,e,i,h,u,d,D,N,U),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let l=Math.max(0,m.start),b=Math.min(a.count,m.start+m.count);for(let v=l,p=b;v<p;v+=3){let S=a.getX(v),I=a.getX(v+1),M=a.getX(v+2);s=Ma(this,o,e,i,h,u,d,S,I,M),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let l=0,b=f.length;l<b;l++){let v=f[l],p=o[v.materialIndex],S=Math.max(v.start,m.start),I=Math.min(c.count,Math.min(v.start+v.count,m.start+m.count));for(let M=S,O=I;M<O;M+=3){let D=M,N=M+1,U=M+2;s=Ma(this,p,e,i,h,u,d,D,N,U),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let l=Math.max(0,m.start),b=Math.min(c.count,m.start+m.count);for(let v=l,p=b;v<p;v+=3){let S=v,I=v+1,M=v+2;s=Ma(this,o,e,i,h,u,d,S,I,M),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}};function vp(n,e,t,i,s,r,o,a){let c;if(e.side===fn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===ui,a),c===null)return null;wa.copy(a),wa.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(wa);return h<t.near||h>t.far?null:{distance:h,point:wa.clone(),object:n}}function Ma(n,e,t,i,s,r,o,a,c,h){n.getVertexPosition(a,xa),n.getVertexPosition(c,ya),n.getVertexPosition(h,_a);let u=vp(n,e,t,i,xa,ya,_a,wd);if(u){let d=new J;di.getBarycoord(wd,xa,ya,_a,d),s&&(u.uv=di.getInterpolatedAttribute(s,a,c,h,d,new Pt)),r&&(u.uv1=di.getInterpolatedAttribute(r,a,c,h,d,new Pt)),o&&(u.normal=di.getInterpolatedAttribute(o,a,c,h,d,new J),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:h,normal:new J,materialIndex:0};di.getNormal(xa,ya,_a,f.normal),u.face=f,u.barycoord=d}return u}var Wr=class n extends yn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],h=[],u=[],d=[],f=0,m=0;l("z","y","x",-1,-1,i,t,e,o,r,0),l("z","y","x",1,-1,i,t,-e,o,r,1),l("x","z","y",1,1,e,i,t,s,o,2),l("x","z","y",1,-1,e,i,-t,s,o,3),l("x","y","z",1,-1,e,t,i,s,r,4),l("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new en(h,3)),this.setAttribute("normal",new en(u,3)),this.setAttribute("uv",new en(d,2));function l(b,v,p,S,I,M,O,D,N,U,E){let _=M/N,F=O/U,W=M/2,X=O/2,K=D/2,te=N+1,Q=U+1,ue=0,j=0,Te=new J;for(let Re=0;Re<Q;Re++){let ke=Re*F-X;for(let et=0;et<te;et++){let rt=et*_-W;Te[b]=rt*S,Te[v]=ke*I,Te[p]=K,h.push(Te.x,Te.y,Te.z),Te[b]=0,Te[v]=0,Te[p]=D>0?1:-1,u.push(Te.x,Te.y,Te.z),d.push(et/N),d.push(1-Re/U),ue+=1}}for(let Re=0;Re<U;Re++)for(let ke=0;ke<N;ke++){let et=f+ke+te*Re,rt=f+ke+te*(Re+1),fe=f+(ke+1)+te*(Re+1),ge=f+(ke+1)+te*Re;c.push(et,rt,ge),c.push(rt,fe,ge),j+=6}a.addGroup(m,j,E),m+=j,f+=ue}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function dr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function qn(n){let e={};for(let t=0;t<n.length;t++){let i=dr(n[t]);for(let s in i)e[s]=i[s]}return e}function xp(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function yh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Dt.workingColorSpace}var Yo={clone:dr,merge:qn},yp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_p=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pi=class extends Hi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yp,this.fragmentShader=_p,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=dr(e.uniforms),this.uniformsGroups=xp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Co=class extends kn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new kt,this.projectionMatrix=new kt,this.projectionMatrixInverse=new kt,this.coordinateSystem=Vi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},bs=new J,Md=new Pt,Sd=new Pt,An=class extends Co{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Vr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Br*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vr*2*Math.atan(Math.tan(Br*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bs.x,bs.y).multiplyScalar(-e/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(bs.x,bs.y).multiplyScalar(-e/bs.z)}getViewSize(e,t){return this.getViewBounds(e,Md,Sd),t.subVectors(Sd,Md)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Br*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/h,s*=o.width/c,i*=o.height/h}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Fr=-90,Or=1,Ha=class extends kn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new An(Fr,Or,e,t);s.layers=this.layers,this.add(s);let r=new An(Fr,Or,e,t);r.layers=this.layers,this.add(r);let o=new An(Fr,Or,e,t);o.layers=this.layers,this.add(o);let a=new An(Fr,Or,e,t);a.layers=this.layers,this.add(a);let c=new An(Fr,Or,e,t);c.layers=this.layers,this.add(c);let h=new An(Fr,Or,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let h of t)this.remove(h);if(e===Vi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===wo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,h,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),l=e.xr.enabled;e.xr.enabled=!1;let b=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,h),i.texture.generateMipmaps=b,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(d,f,m),e.xr.enabled=l,i.texture.needsPMREMUpdate=!0}},Ro=class extends fi{constructor(e,t,i,s,r,o,a,c,h,u){e=e!==void 0?e:[],t=t!==void 0?t:or,super(e,t,i,s,r,o,a,c,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ga=class extends bi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Ro(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ii}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Wr(5,5,5),r=new pi({name:"CubemapFromEquirect",uniforms:dr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:fn,blending:hs});r.uniforms.tEquirect.value=t;let o=new Jt(s,r),a=t.minFilter;return t.minFilter===Is&&(t.minFilter=Ii),new Ha(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}};var Ss=class extends kn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentIntensity=1,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Wa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Oa,this.updateRanges=[],this.version=0,this.uuid=os()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=os()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=os()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Yn=new J,ki=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Yn.fromBufferAttribute(this,t),Yn.applyMatrix4(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Yn.fromBufferAttribute(this,t),Yn.applyNormalMatrix(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Yn.fromBufferAttribute(this,t),Yn.transformDirection(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Ri(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Xt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Xt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ri(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ri(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ri(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ri(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Xt(t,this.array),i=Xt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Xt(t,this.array),i=Xt(i,this.array),s=Xt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Xt(t,this.array),i=Xt(i,this.array),s=Xt(s,this.array),r=Xt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new jt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var zl=new J,bp=new J,wp=new Mt,ii=class{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=zl.subVectors(i,t).cross(bp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(zl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||wp.getNormalMatrix(e),s=this.coplanarPoint(zl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},$s=new Pi,Sa=new J,Xr=class{constructor(e=new ii,t=new ii,i=new ii,s=new ii,r=new ii,o=new ii){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Vi){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],m=s[8],l=s[9],b=s[10],v=s[11],p=s[12],S=s[13],I=s[14],M=s[15];if(i[0].setComponents(c-r,f-h,v-m,M-p).normalize(),i[1].setComponents(c+r,f+h,v+m,M+p).normalize(),i[2].setComponents(c+o,f+u,v+l,M+S).normalize(),i[3].setComponents(c-o,f-u,v-l,M-S).normalize(),i[4].setComponents(c-a,f-d,v-b,M-I).normalize(),t===Vi)i[5].setComponents(c+a,f+d,v+b,M+I).normalize();else if(t===wo)i[5].setComponents(a,d,b,I).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$s.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($s)}intersectsSprite(e){return $s.center.set(0,0,0),$s.radius=.7071067811865476,$s.applyMatrix4(e.matrixWorld),this.intersectsSphere($s)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Sa.x=s.normal.x>0?e.max.x:e.min.x,Sa.y=s.normal.y>0?e.max.y:e.min.y,Sa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Sa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var qr=class extends Hi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new _t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Xa=new J,qa=new J,Ed=new kt,xo=new Hr,Ea=new Pi,Vl=new J,Td=new J,$a=class extends kn{constructor(e=new yn,t=new qr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Xa.fromBufferAttribute(t,s-1),qa.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Xa.distanceTo(qa);e.setAttribute("lineDistance",new en(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ea.copy(i.boundingSphere),Ea.applyMatrix4(s),Ea.radius+=r,e.ray.intersectsSphere(Ea)===!1)return;Ed.copy(s).invert(),xo.copy(e.ray).applyMatrix4(Ed);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,h=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let m=Math.max(0,o.start),l=Math.min(u.count,o.start+o.count);for(let b=m,v=l-1;b<v;b+=h){let p=u.getX(b),S=u.getX(b+1),I=Ta(this,e,xo,c,p,S);I&&t.push(I)}if(this.isLineLoop){let b=u.getX(l-1),v=u.getX(m),p=Ta(this,e,xo,c,b,v);p&&t.push(p)}}else{let m=Math.max(0,o.start),l=Math.min(f.count,o.start+o.count);for(let b=m,v=l-1;b<v;b+=h){let p=Ta(this,e,xo,c,b,b+1);p&&t.push(p)}if(this.isLineLoop){let b=Ta(this,e,xo,c,l-1,m);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ta(n,e,t,i,s,r){let o=n.geometry.attributes.position;if(Xa.fromBufferAttribute(o,s),qa.fromBufferAttribute(o,r),t.distanceSqToSegment(Xa,qa,Vl,Td)>i)return;Vl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Vl);if(!(c<e.near||c>e.far))return{distance:c,point:Td.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var Ad=new J,Cd=new J,Io=class extends $a{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Ad.fromBufferAttribute(t,s),Cd.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Ad.distanceTo(Cd);e.setAttribute("lineDistance",new en(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Cn=class extends kn{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Po=class extends fi{constructor(e,t,i,s,r,o,a,c,h,u=Zs){if(u!==Zs&&u!==js)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Zs&&(i=Ps),i===void 0&&u===js&&(i=cr),super(null,s,r,o,a,c,u,i,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:yi,this.minFilter=c!==void 0?c:yi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var Aa=new J,Ca=new J,Hl=new J,Ra=new di,er=class extends yn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Br*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,h=[0,0,0],u=["a","b","c"],d=new Array(3),f={},m=[];for(let l=0;l<c;l+=3){o?(h[0]=o.getX(l),h[1]=o.getX(l+1),h[2]=o.getX(l+2)):(h[0]=l,h[1]=l+1,h[2]=l+2);let{a:b,b:v,c:p}=Ra;if(b.fromBufferAttribute(a,h[0]),v.fromBufferAttribute(a,h[1]),p.fromBufferAttribute(a,h[2]),Ra.getNormal(Hl),d[0]=`${Math.round(b.x*s)},${Math.round(b.y*s)},${Math.round(b.z*s)}`,d[1]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,d[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let S=0;S<3;S++){let I=(S+1)%3,M=d[S],O=d[I],D=Ra[u[S]],N=Ra[u[I]],U=`${M}_${O}`,E=`${O}_${M}`;E in f&&f[E]?(Hl.dot(f[E].normal)<=r&&(m.push(D.x,D.y,D.z),m.push(N.x,N.y,N.z)),f[E]=null):U in f||(f[U]={index0:h[S],index1:h[I],normal:Hl.clone()})}}for(let l in f)if(f[l]){let{index0:b,index1:v}=f[l];Aa.fromBufferAttribute(a,b),Ca.fromBufferAttribute(a,v),m.push(Aa.x,Aa.y,Aa.z),m.push(Ca.x,Ca.y,Ca.z)}this.setAttribute("position",new en(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var Di=class n extends yn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),h=a+1,u=c+1,d=e/a,f=t/c,m=[],l=[],b=[],v=[];for(let p=0;p<u;p++){let S=p*f-o;for(let I=0;I<h;I++){let M=I*d-r;l.push(M,-S,0),b.push(0,0,1),v.push(I/a),v.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<a;S++){let I=S+h*p,M=S+h*(p+1),O=S+1+h*(p+1),D=S+1+h*p;m.push(I,M,D),m.push(M,O,D)}this.setIndex(m),this.setAttribute("position",new en(l,3)),this.setAttribute("normal",new en(b,3)),this.setAttribute("uv",new en(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var tr=class n extends yn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),h=0,u=[],d=new J,f=new J,m=[],l=[],b=[],v=[];for(let p=0;p<=i;p++){let S=[],I=p/i,M=0;p===0&&o===0?M=.5/t:p===i&&c===Math.PI&&(M=-.5/t);for(let O=0;O<=t;O++){let D=O/t;d.x=-e*Math.cos(s+D*r)*Math.sin(o+I*a),d.y=e*Math.cos(o+I*a),d.z=e*Math.sin(s+D*r)*Math.sin(o+I*a),l.push(d.x,d.y,d.z),f.copy(d).normalize(),b.push(f.x,f.y,f.z),v.push(D+M,1-I),S.push(h++)}u.push(S)}for(let p=0;p<i;p++)for(let S=0;S<t;S++){let I=u[p][S+1],M=u[p][S],O=u[p+1][S],D=u[p+1][S+1];(p!==0||o>0)&&m.push(I,M,D),(p!==i-1||c<Math.PI)&&m.push(M,O,D)}this.setIndex(m),this.setAttribute("position",new en(l,3)),this.setAttribute("normal",new en(b,3)),this.setAttribute("uv",new en(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Lo=class extends yn{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,s=new J,r=new J;if(e.index!==null){let o=e.attributes.position,a=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let h=0,u=c.length;h<u;++h){let d=c[h],f=d.start,m=d.count;for(let l=f,b=f+m;l<b;l+=3)for(let v=0;v<3;v++){let p=a.getX(l+v),S=a.getX(l+(v+1)%3);s.fromBufferAttribute(o,p),r.fromBufferAttribute(o,S),Rd(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{let o=e.attributes.position;for(let a=0,c=o.count/3;a<c;a++)for(let h=0;h<3;h++){let u=3*a+h,d=3*a+(h+1)%3;s.fromBufferAttribute(o,u),r.fromBufferAttribute(o,d),Rd(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new en(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Rd(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)===!0||t.has(s)===!0?!1:(t.add(i),t.add(s),!0)}var Es=class extends Hi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yc,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},nr=class extends Es{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Pt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new _t(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new _t(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new _t(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ko=class extends Hi{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yc,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};var $r=class extends Hi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ya=class extends Hi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ia(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Mp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ir=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Za=class extends ir{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wl,endingEnd:Wl}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xl:r=e,a=2*t-i;break;case ql:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Xl:o=e,c=2*i-t;break;case ql:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let h=(i-t)*.5,u=this.valueSize;this._weightPrev=h/(t-a),this._weightNext=h/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,h=c-a,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,m=this._weightNext,l=(i-t)/(s-t),b=l*l,v=b*l,p=-f*v+2*f*b-f*l,S=(1+f)*v+(-1.5-2*f)*b+(-.5+f)*l+1,I=(-1-m)*v+(1.5+m)*b+.5*l,M=m*v-m*b;for(let O=0;O!==a;++O)r[O]=p*o[u+O]+S*o[h+O]+I*o[c+O]+M*o[d+O];return r}},Ja=class extends ir{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,h=c-a,u=(i-t)/(s-t),d=1-u;for(let f=0;f!==a;++f)r[f]=o[h+f]*d+o[c+f]*u;return r}},Ka=class extends ir{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Mi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ia(t,this.TimeBufferType),this.values=Ia(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ia(e.times,Array),values:Ia(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ka(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Za(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case _o:t=this.InterpolantFactoryMethodDiscrete;break;case Fa:t=this.InterpolantFactoryMethodLinear;break;case La:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _o;case this.InterpolantFactoryMethodLinear:return Fa;case this.InterpolantFactoryMethodSmooth:return La}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Mp(s))for(let a=0,c=s.length;a!==c;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===La,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,h=e[a],u=e[a+1];if(h!==u&&(a!==1||h!==e[0]))if(s)c=!0;else{let d=a*i,f=d-i,m=d+i;for(let l=0;l!==i;++l){let b=t[d+l];if(b!==t[f+l]||b!==t[m+l]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*i,f=o*i;for(let m=0;m!==i;++m)t[f+m]=t[d+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,h=0;h!==i;++h)t[c+h]=t[a+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Mi.prototype.TimeBufferType=Float32Array;Mi.prototype.ValueBufferType=Float32Array;Mi.prototype.DefaultInterpolation=Fa;var Ts=class extends Mi{constructor(e,t,i){super(e,t,i)}};Ts.prototype.ValueTypeName="bool";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=_o;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var ja=class extends Mi{};ja.prototype.ValueTypeName="color";var Qa=class extends Mi{};Qa.prototype.ValueTypeName="number";var ec=class extends ir{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),h=e*a;for(let u=h+a;h!==u;h+=4)Zn.slerpFlat(r,0,o,h-a,o,h,c);return r}},Do=class extends Mi{InterpolantFactoryMethodLinear(e){return new ec(this.times,this.values,this.getValueSize(),e)}};Do.prototype.ValueTypeName="quaternion";Do.prototype.InterpolantFactoryMethodSmooth=void 0;var As=class extends Mi{constructor(e,t,i){super(e,t,i)}};As.prototype.ValueTypeName="string";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=_o;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var tc=class extends Mi{};tc.prototype.ValueTypeName="vector";var nc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return h.push(u,d),this},this.removeHandler=function(u){let d=h.indexOf(u);return d!==-1&&h.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=h.length;d<f;d+=2){let m=h[d],l=h[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return l}return null}}},Eu=new nc,ic=class{constructor(e){this.manager=e!==void 0?e:Eu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ic.DEFAULT_MATERIAL_NAME="__DEFAULT";var Uo=class extends kn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _t(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},sr=class extends Uo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _t(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Gl=new kt,Id=new J,Pd=new J,$l=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pt(512,512),this.map=null,this.mapPass=null,this.matrix=new kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xr,this._frameExtents=new Pt(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Id.setFromMatrixPosition(e.matrixWorld),t.position.copy(Id),Pd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Pd),t.updateMatrixWorld(),Gl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Gl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var ls=class extends Co{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Yl=class extends $l{constructor(){super(new ls(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Cs=class extends Uo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kn.DEFAULT_UP),this.updateMatrix(),this.target=new kn,this.shadow=new Yl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var No=class extends yn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var sc=class extends An{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var _h="\\[\\]\\.:\\/",Sp=new RegExp("["+_h+"]","g"),bh="[^"+_h+"]",Ep="[^"+_h.replace("\\.","")+"]",Tp=/((?:WC+[\/:])*)/.source.replace("WC",bh),Ap=/(WCOD+)?/.source.replace("WCOD",Ep),Cp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bh),Rp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bh),Ip=new RegExp("^"+Tp+Ap+Cp+Rp+"$"),Pp=["material","materials","bones","map"],Zl=class{constructor(e,t,i){let s=i||Kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Kt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Sp,"")}static parseTrackName(e){let t=Ip.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Pp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===h){h=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let o=e[s];if(o===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Kt.Composite=Zl;Kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Kt.prototype.GetterByBindingType=[Kt.prototype._getValue_direct,Kt.prototype._getValue_array,Kt.prototype._getValue_arrayElement,Kt.prototype._getValue_toArray];Kt.prototype.SetterByBindingTypeAndVersioning=[[Kt.prototype._setValue_direct,Kt.prototype._setValue_direct_setNeedsUpdate,Kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_array,Kt.prototype._setValue_array_setNeedsUpdate,Kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_arrayElement,Kt.prototype._setValue_arrayElement_setNeedsUpdate,Kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_fromArray,Kt.prototype._setValue_fromArray_setNeedsUpdate,Kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $0=new Float32Array(1);var Rs=class extends Wa{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var Ld=new kt,rr=class{constructor(e,t,i=0,s=1/0){this.ray=new Hr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Gr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ld.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ld),this}intersectObject(e,t=!0,i=[]){return Jl(e,this,i,t),i.sort(kd),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Jl(e[s],this,i,t);return i.sort(kd),i}};function kd(n,e){return n.distance-e.distance}function Jl(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Jl(r[o],e,t,!0)}}var Dd=new J,Pa=new J,Fo=class{constructor(e=new J,t=new J){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Dd.subVectors(e,this.start),Pa.subVectors(this.end,this.start);let i=Pa.dot(Pa),r=Pa.dot(Dd)/i;return t&&(r=Lt(r,0,1)),r}closestPointToPoint(e,t,i){let s=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(s).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function wh(n,e,t,i){let s=Lp(i);switch(t){case ah:return n*e;case lh:return n*e;case hh:return n*e*2;case dh:return n*e/s.components*s.byteLength;case yc:return n*e/s.components*s.byteLength;case uh:return n*e*2/s.components*s.byteLength;case _c:return n*e*2/s.components*s.byteLength;case ch:return n*e*3/s.components*s.byteLength;case Ei:return n*e*4/s.components*s.byteLength;case bc:return n*e*4/s.components*s.byteLength;case zo:case Vo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ho:case Go:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Mc:case Ec:return Math.max(n,16)*Math.max(e,8)/4;case wc:case Sc:return Math.max(n,8)*Math.max(e,8)/2;case Tc:case Ac:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Cc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Rc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ic:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Pc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case kc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Dc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Nc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Fc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Bc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case zc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Vc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Hc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Wo:case Gc:case Wc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case fh:case Xc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case qc:case $c:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Lp(n){switch(n){case Wi:case sh:return{byteLength:1,components:1};case Jr:case rh:case Kr:return{byteLength:2,components:1};case vc:case xc:return{byteLength:2,components:4};case Ps:case gc:case Si:return{byteLength:4,components:1};case oh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:rc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=rc);function Zu(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function kp(n){let e=new WeakMap;function t(a,c){let h=a.array,u=a.usage,d=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,u),a.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,h){let u=c.array,d=c.updateRanges;if(n.bindBuffer(h,a),d.length===0)n.bufferSubData(h,0,u);else{d.sort((m,l)=>m.start-l.start);let f=0;for(let m=1;m<d.length;m++){let l=d[f],b=d[m];b.start<=l.start+l.count+1?l.count=Math.max(l.count,b.start+b.count-l.start):(++f,d[f]=b)}d.length=f+1;for(let m=0,l=d.length;m<l;m++){let b=d[m];n.bufferSubData(h,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=e.get(a);if(h===void 0)e.set(a,t(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,a,c),h.version=a.version}}return{get:s,remove:r,update:o}}var Dp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Up=`#ifdef USE_ALPHAHASH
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
#endif`,Np=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Op=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zp=`#ifdef USE_AOMAP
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
#endif`,Vp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hp=`#ifdef USE_BATCHING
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
#endif`,Gp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$p=`#ifdef USE_IRIDESCENCE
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
#endif`,Yp=`#ifdef USE_BUMPMAP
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
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,em=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,tm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,nm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,im=`#define PI 3.141592653589793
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
} // validated`,sm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,rm=`vec3 transformedNormal = objectNormal;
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
#endif`,om=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,am=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hm="gl_FragColor = linearToOutputTexel( gl_FragColor );",dm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,um=`#ifdef USE_ENVMAP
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
#endif`,fm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gm=`#ifdef USE_ENVMAP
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
#endif`,vm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ym=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_m=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bm=`#ifdef USE_GRADIENTMAP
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
}`,wm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Em=`uniform bool receiveShadow;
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
#endif`,Tm=`#ifdef USE_ENVMAP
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
#endif`,Am=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pm=`PhysicalMaterial material;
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
#endif`,Lm=`struct PhysicalMaterial {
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
}`,km=`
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
#endif`,Dm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Um=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Om=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gm=`#if defined( USE_POINTS_UV )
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
#endif`,Wm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$m=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ym=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zm=`#ifdef USE_MORPHTARGETS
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
#endif`,Jm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Km=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ng=`#ifdef USE_NORMALMAP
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
#endif`,ig=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,og=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ag=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ug=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xg=`float getShadowMask() {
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
}`,yg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_g=`#ifdef USE_SKINNING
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
#endif`,bg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wg=`#ifdef USE_SKINNING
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
#endif`,Mg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Eg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ag=`#ifdef USE_TRANSMISSION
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
#endif`,Cg=`#ifdef USE_TRANSMISSION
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
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,kg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dg=`uniform sampler2D t2D;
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
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ng=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Og=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bg=`#include <common>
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
}`,zg=`#if DEPTH_PACKING == 3200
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
}`,Vg=`#define DISTANCE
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
}`,Hg=`#define DISTANCE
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
}`,Gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xg=`uniform float scale;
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
}`,qg=`uniform vec3 diffuse;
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
}`,$g=`#include <common>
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
}`,Yg=`uniform vec3 diffuse;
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
}`,Zg=`#define LAMBERT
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
}`,Jg=`#define LAMBERT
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
}`,Kg=`#define MATCAP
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
}`,jg=`#define MATCAP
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
}`,Qg=`#define NORMAL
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
}`,ev=`#define NORMAL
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
}`,tv=`#define PHONG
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
}`,nv=`#define PHONG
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
}`,iv=`#define STANDARD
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
}`,sv=`#define STANDARD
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
}`,rv=`#define TOON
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
}`,ov=`#define TOON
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
}`,av=`uniform float size;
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
}`,cv=`uniform vec3 diffuse;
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
}`,lv=`#include <common>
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
}`,hv=`uniform vec3 color;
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
}`,dv=`uniform float rotation;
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
}`,uv=`uniform vec3 diffuse;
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
}`,Rt={alphahash_fragment:Dp,alphahash_pars_fragment:Up,alphamap_fragment:Np,alphamap_pars_fragment:Fp,alphatest_fragment:Op,alphatest_pars_fragment:Bp,aomap_fragment:zp,aomap_pars_fragment:Vp,batching_pars_vertex:Hp,batching_vertex:Gp,begin_vertex:Wp,beginnormal_vertex:Xp,bsdfs:qp,iridescence_fragment:$p,bumpmap_pars_fragment:Yp,clipping_planes_fragment:Zp,clipping_planes_pars_fragment:Jp,clipping_planes_pars_vertex:Kp,clipping_planes_vertex:jp,color_fragment:Qp,color_pars_fragment:em,color_pars_vertex:tm,color_vertex:nm,common:im,cube_uv_reflection_fragment:sm,defaultnormal_vertex:rm,displacementmap_pars_vertex:om,displacementmap_vertex:am,emissivemap_fragment:cm,emissivemap_pars_fragment:lm,colorspace_fragment:hm,colorspace_pars_fragment:dm,envmap_fragment:um,envmap_common_pars_fragment:fm,envmap_pars_fragment:pm,envmap_pars_vertex:mm,envmap_physical_pars_fragment:Tm,envmap_vertex:gm,fog_vertex:vm,fog_pars_vertex:xm,fog_fragment:ym,fog_pars_fragment:_m,gradientmap_pars_fragment:bm,lightmap_pars_fragment:wm,lights_lambert_fragment:Mm,lights_lambert_pars_fragment:Sm,lights_pars_begin:Em,lights_toon_fragment:Am,lights_toon_pars_fragment:Cm,lights_phong_fragment:Rm,lights_phong_pars_fragment:Im,lights_physical_fragment:Pm,lights_physical_pars_fragment:Lm,lights_fragment_begin:km,lights_fragment_maps:Dm,lights_fragment_end:Um,logdepthbuf_fragment:Nm,logdepthbuf_pars_fragment:Fm,logdepthbuf_pars_vertex:Om,logdepthbuf_vertex:Bm,map_fragment:zm,map_pars_fragment:Vm,map_particle_fragment:Hm,map_particle_pars_fragment:Gm,metalnessmap_fragment:Wm,metalnessmap_pars_fragment:Xm,morphinstance_vertex:qm,morphcolor_vertex:$m,morphnormal_vertex:Ym,morphtarget_pars_vertex:Zm,morphtarget_vertex:Jm,normal_fragment_begin:Km,normal_fragment_maps:jm,normal_pars_fragment:Qm,normal_pars_vertex:eg,normal_vertex:tg,normalmap_pars_fragment:ng,clearcoat_normal_fragment_begin:ig,clearcoat_normal_fragment_maps:sg,clearcoat_pars_fragment:rg,iridescence_pars_fragment:og,opaque_fragment:ag,packing:cg,premultiplied_alpha_fragment:lg,project_vertex:hg,dithering_fragment:dg,dithering_pars_fragment:ug,roughnessmap_fragment:fg,roughnessmap_pars_fragment:pg,shadowmap_pars_fragment:mg,shadowmap_pars_vertex:gg,shadowmap_vertex:vg,shadowmask_pars_fragment:xg,skinbase_vertex:yg,skinning_pars_vertex:_g,skinning_vertex:bg,skinnormal_vertex:wg,specularmap_fragment:Mg,specularmap_pars_fragment:Sg,tonemapping_fragment:Eg,tonemapping_pars_fragment:Tg,transmission_fragment:Ag,transmission_pars_fragment:Cg,uv_pars_fragment:Rg,uv_pars_vertex:Ig,uv_vertex:Pg,worldpos_vertex:Lg,background_vert:kg,background_frag:Dg,backgroundCube_vert:Ug,backgroundCube_frag:Ng,cube_vert:Fg,cube_frag:Og,depth_vert:Bg,depth_frag:zg,distanceRGBA_vert:Vg,distanceRGBA_frag:Hg,equirect_vert:Gg,equirect_frag:Wg,linedashed_vert:Xg,linedashed_frag:qg,meshbasic_vert:$g,meshbasic_frag:Yg,meshlambert_vert:Zg,meshlambert_frag:Jg,meshmatcap_vert:Kg,meshmatcap_frag:jg,meshnormal_vert:Qg,meshnormal_frag:ev,meshphong_vert:tv,meshphong_frag:nv,meshphysical_vert:iv,meshphysical_frag:sv,meshtoon_vert:rv,meshtoon_frag:ov,points_vert:av,points_frag:cv,shadow_vert:lv,shadow_frag:hv,sprite_vert:dv,sprite_frag:uv},qe={common:{diffuse:{value:new _t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Mt}},envmap:{envMap:{value:null},envMapRotation:{value:new Mt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Mt},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0},uvTransform:{value:new Mt}},sprite:{diffuse:{value:new _t(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}}},Jn={basic:{uniforms:qn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:Rt.meshbasic_vert,fragmentShader:Rt.meshbasic_frag},lambert:{uniforms:qn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new _t(0)}}]),vertexShader:Rt.meshlambert_vert,fragmentShader:Rt.meshlambert_frag},phong:{uniforms:qn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new _t(0)},specular:{value:new _t(1118481)},shininess:{value:30}}]),vertexShader:Rt.meshphong_vert,fragmentShader:Rt.meshphong_frag},standard:{uniforms:qn([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new _t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Rt.meshphysical_vert,fragmentShader:Rt.meshphysical_frag},toon:{uniforms:qn([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new _t(0)}}]),vertexShader:Rt.meshtoon_vert,fragmentShader:Rt.meshtoon_frag},matcap:{uniforms:qn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:Rt.meshmatcap_vert,fragmentShader:Rt.meshmatcap_frag},points:{uniforms:qn([qe.points,qe.fog]),vertexShader:Rt.points_vert,fragmentShader:Rt.points_frag},dashed:{uniforms:qn([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Rt.linedashed_vert,fragmentShader:Rt.linedashed_frag},depth:{uniforms:qn([qe.common,qe.displacementmap]),vertexShader:Rt.depth_vert,fragmentShader:Rt.depth_frag},normal:{uniforms:qn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:Rt.meshnormal_vert,fragmentShader:Rt.meshnormal_frag},sprite:{uniforms:qn([qe.sprite,qe.fog]),vertexShader:Rt.sprite_vert,fragmentShader:Rt.sprite_frag},background:{uniforms:{uvTransform:{value:new Mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Rt.background_vert,fragmentShader:Rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Mt}},vertexShader:Rt.backgroundCube_vert,fragmentShader:Rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Rt.cube_vert,fragmentShader:Rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Rt.equirect_vert,fragmentShader:Rt.equirect_frag},distanceRGBA:{uniforms:qn([qe.common,qe.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Rt.distanceRGBA_vert,fragmentShader:Rt.distanceRGBA_frag},shadow:{uniforms:qn([qe.lights,qe.fog,{color:{value:new _t(0)},opacity:{value:1}}]),vertexShader:Rt.shadow_vert,fragmentShader:Rt.shadow_frag}};Jn.physical={uniforms:qn([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Mt},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Mt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Mt},sheen:{value:0},sheenColor:{value:new _t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Mt},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Mt},attenuationDistance:{value:0},attenuationColor:{value:new _t(0)},specularColor:{value:new _t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Mt},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Mt}}]),vertexShader:Rt.meshphysical_vert,fragmentShader:Rt.meshphysical_frag};var Zc={r:0,b:0,g:0},ur=new Li,fv=new kt;function pv(n,e,t,i,s,r,o){let a=new _t(0),c=r===!0?0:1,h,u,d=null,f=0,m=null;function l(I){let M=I.isScene===!0?I.background:null;return M&&M.isTexture&&(M=(I.backgroundBlurriness>0?t:e).get(M)),M}function b(I){let M=!1,O=l(I);O===null?p(a,c):O&&O.isColor&&(p(O,1),M=!0);let D=n.xr.getEnvironmentBlendMode();D==="additive"?i.buffers.color.setClear(0,0,0,1,o):D==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(I,M){let O=l(M);O&&(O.isCubeTexture||O.mapping===Oo)?(u===void 0&&(u=new Jt(new Wr(1,1,1),new pi({name:"BackgroundCubeMaterial",uniforms:dr(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(D,N,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),ur.copy(M.backgroundRotation),ur.x*=-1,ur.y*=-1,ur.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(ur.y*=-1,ur.z*=-1),u.material.uniforms.envMap.value=O,u.material.uniforms.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(fv.makeRotationFromEuler(ur)),u.material.toneMapped=Dt.getTransfer(O.colorSpace)!==qt,(d!==O||f!==O.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,d=O,f=O.version,m=n.toneMapping),u.layers.enableAll(),I.unshift(u,u.geometry,u.material,0,0,null)):O&&O.isTexture&&(h===void 0&&(h=new Jt(new Di(2,2),new pi({name:"BackgroundMaterial",uniforms:dr(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=O,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.toneMapped=Dt.getTransfer(O.colorSpace)!==qt,O.matrixAutoUpdate===!0&&O.updateMatrix(),h.material.uniforms.uvTransform.value.copy(O.matrix),(d!==O||f!==O.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,d=O,f=O.version,m=n.toneMapping),h.layers.enableAll(),I.unshift(h,h.geometry,h.material,0,0,null))}function p(I,M){I.getRGB(Zc,yh(n)),i.buffers.color.setClear(Zc.r,Zc.g,Zc.b,M,o)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),h!==void 0&&(h.geometry.dispose(),h.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(I,M=1){a.set(I),c=M,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(I){c=I,p(a,c)},render:b,addToRenderList:v,dispose:S}}function mv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(_,F,W,X,K){let te=!1,Q=d(X,W,F);r!==Q&&(r=Q,h(r.object)),te=m(_,X,W,K),te&&l(_,X,W,K),K!==null&&e.update(K,n.ELEMENT_ARRAY_BUFFER),(te||o)&&(o=!1,M(_,F,W,X),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function c(){return n.createVertexArray()}function h(_){return n.bindVertexArray(_)}function u(_){return n.deleteVertexArray(_)}function d(_,F,W){let X=W.wireframe===!0,K=i[_.id];K===void 0&&(K={},i[_.id]=K);let te=K[F.id];te===void 0&&(te={},K[F.id]=te);let Q=te[X];return Q===void 0&&(Q=f(c()),te[X]=Q),Q}function f(_){let F=[],W=[],X=[];for(let K=0;K<t;K++)F[K]=0,W[K]=0,X[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:W,attributeDivisors:X,object:_,attributes:{},index:null}}function m(_,F,W,X){let K=r.attributes,te=F.attributes,Q=0,ue=W.getAttributes();for(let j in ue)if(ue[j].location>=0){let Re=K[j],ke=te[j];if(ke===void 0&&(j==="instanceMatrix"&&_.instanceMatrix&&(ke=_.instanceMatrix),j==="instanceColor"&&_.instanceColor&&(ke=_.instanceColor)),Re===void 0||Re.attribute!==ke||ke&&Re.data!==ke.data)return!0;Q++}return r.attributesNum!==Q||r.index!==X}function l(_,F,W,X){let K={},te=F.attributes,Q=0,ue=W.getAttributes();for(let j in ue)if(ue[j].location>=0){let Re=te[j];Re===void 0&&(j==="instanceMatrix"&&_.instanceMatrix&&(Re=_.instanceMatrix),j==="instanceColor"&&_.instanceColor&&(Re=_.instanceColor));let ke={};ke.attribute=Re,Re&&Re.data&&(ke.data=Re.data),K[j]=ke,Q++}r.attributes=K,r.attributesNum=Q,r.index=X}function b(){let _=r.newAttributes;for(let F=0,W=_.length;F<W;F++)_[F]=0}function v(_){p(_,0)}function p(_,F){let W=r.newAttributes,X=r.enabledAttributes,K=r.attributeDivisors;W[_]=1,X[_]===0&&(n.enableVertexAttribArray(_),X[_]=1),K[_]!==F&&(n.vertexAttribDivisor(_,F),K[_]=F)}function S(){let _=r.newAttributes,F=r.enabledAttributes;for(let W=0,X=F.length;W<X;W++)F[W]!==_[W]&&(n.disableVertexAttribArray(W),F[W]=0)}function I(_,F,W,X,K,te,Q){Q===!0?n.vertexAttribIPointer(_,F,W,K,te):n.vertexAttribPointer(_,F,W,X,K,te)}function M(_,F,W,X){b();let K=X.attributes,te=W.getAttributes(),Q=F.defaultAttributeValues;for(let ue in te){let j=te[ue];if(j.location>=0){let Te=K[ue];if(Te===void 0&&(ue==="instanceMatrix"&&_.instanceMatrix&&(Te=_.instanceMatrix),ue==="instanceColor"&&_.instanceColor&&(Te=_.instanceColor)),Te!==void 0){let Re=Te.normalized,ke=Te.itemSize,et=e.get(Te);if(et===void 0)continue;let rt=et.buffer,fe=et.type,ge=et.bytesPerElement,De=fe===n.INT||fe===n.UNSIGNED_INT||Te.gpuType===gc;if(Te.isInterleavedBufferAttribute){let Ne=Te.data,Qe=Ne.stride,tt=Te.offset;if(Ne.isInstancedInterleavedBuffer){for(let Ke=0;Ke<j.locationSize;Ke++)p(j.location+Ke,Ne.meshPerAttribute);_.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Ne.meshPerAttribute*Ne.count)}else for(let Ke=0;Ke<j.locationSize;Ke++)v(j.location+Ke);n.bindBuffer(n.ARRAY_BUFFER,rt);for(let Ke=0;Ke<j.locationSize;Ke++)I(j.location+Ke,ke/j.locationSize,fe,Re,Qe*ge,(tt+ke/j.locationSize*Ke)*ge,De)}else{if(Te.isInstancedBufferAttribute){for(let Ne=0;Ne<j.locationSize;Ne++)p(j.location+Ne,Te.meshPerAttribute);_.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let Ne=0;Ne<j.locationSize;Ne++)v(j.location+Ne);n.bindBuffer(n.ARRAY_BUFFER,rt);for(let Ne=0;Ne<j.locationSize;Ne++)I(j.location+Ne,ke/j.locationSize,fe,Re,ke*ge,ke/j.locationSize*Ne*ge,De)}}else if(Q!==void 0){let Re=Q[ue];if(Re!==void 0)switch(Re.length){case 2:n.vertexAttrib2fv(j.location,Re);break;case 3:n.vertexAttrib3fv(j.location,Re);break;case 4:n.vertexAttrib4fv(j.location,Re);break;default:n.vertexAttrib1fv(j.location,Re)}}}}S()}function O(){U();for(let _ in i){let F=i[_];for(let W in F){let X=F[W];for(let K in X)u(X[K].object),delete X[K];delete F[W]}delete i[_]}}function D(_){if(i[_.id]===void 0)return;let F=i[_.id];for(let W in F){let X=F[W];for(let K in X)u(X[K].object),delete X[K];delete F[W]}delete i[_.id]}function N(_){for(let F in i){let W=i[F];if(W[_.id]===void 0)continue;let X=W[_.id];for(let K in X)u(X[K].object),delete X[K];delete W[_.id]}}function U(){E(),o=!0,r!==s&&(r=s,h(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:E,dispose:O,releaseStatesOfGeometry:D,releaseStatesOfProgram:N,initAttributes:b,enableAttribute:v,disableUnusedAttributes:S}}function gv(n,e,t){let i;function s(h){i=h}function r(h,u){n.drawArrays(i,h,u),t.update(u,i,1)}function o(h,u,d){d!==0&&(n.drawArraysInstanced(i,h,u,d),t.update(u,i,d))}function a(h,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,u,0,d);let m=0;for(let l=0;l<d;l++)m+=u[l];t.update(m,i,1)}function c(h,u,d,f){if(d===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let l=0;l<h.length;l++)o(h[l],u[l],f[l]);else{m.multiDrawArraysInstancedWEBGL(i,h,0,u,0,f,0,d);let l=0;for(let b=0;b<d;b++)l+=u[b]*f[b];t.update(l,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function vv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let N=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(N){return!(N!==Ei&&i.convert(N)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(N){let U=N===Kr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(N!==Wi&&i.convert(N)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==Si&&!U)}function c(N){if(N==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",u=c(h);u!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let d=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),l=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),I=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),O=l>0,D=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:l,maxTextureSize:b,maxCubemapSize:v,maxAttributes:p,maxVertexUniforms:S,maxVaryings:I,maxFragmentUniforms:M,vertexTextures:O,maxSamples:D}}function xv(n){let e=this,t=null,i=0,s=!1,r=!1,o=new ii,a=new Mt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let m=d.length!==0||f||i!==0||s;return s=f,i=d.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,m){let l=d.clippingPlanes,b=d.clipIntersection,v=d.clipShadows,p=n.get(d);if(!s||l===null||l.length===0||r&&!v)r?u(null):h();else{let S=r?0:i,I=S*4,M=p.clippingState||null;c.value=M,M=u(l,f,I,m);for(let O=0;O!==I;++O)M[O]=t[O];p.clippingState=M,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=S}};function h(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,f,m,l){let b=d!==null?d.length:0,v=null;if(b!==0){if(v=c.value,l!==!0||v===null){let p=m+b*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(v===null||v.length<p)&&(v=new Float32Array(p));for(let I=0,M=m;I!==b;++I,M+=4)o.copy(d[I]).applyMatrix4(S,a),o.normal.toArray(v,M),v[M+3]=o.constant}c.value=v,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,v}}function yv(n){let e=new WeakMap;function t(o,a){return a===fc?o.mapping=or:a===pc&&(o.mapping=ar),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===fc||a===pc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let h=new Ga(c.height);return h.fromEquirectangularTexture(n,o),e.set(o,h),o.addEventListener("dispose",s),t(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Qr=4,Tu=[.125,.215,.35,.446,.526,.582],mr=20,Mh=new ls,Au=new _t,Sh=null,Eh=0,Th=0,Ah=!1,pr=(1+Math.sqrt(5))/2,jr=1/pr,Cu=[new J(-pr,jr,0),new J(pr,jr,0),new J(-jr,0,pr),new J(jr,0,pr),new J(0,pr,-jr),new J(0,pr,jr),new J(-1,1,-1),new J(1,1,-1),new J(-1,1,1),new J(1,1,1)],Ls=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Sh=this._renderer.getRenderTarget(),Eh=this._renderer.getActiveCubeFace(),Th=this._renderer.getActiveMipmapLevel(),Ah=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Iu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Sh,Eh,Th),this._renderer.xr.enabled=Ah,e.scissorTest=!1,Jc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===or||e.mapping===ar?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Sh=this._renderer.getRenderTarget(),Eh=this._renderer.getActiveCubeFace(),Th=this._renderer.getActiveMipmapLevel(),Ah=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ii,minFilter:Ii,generateMipmaps:!1,type:Kr,format:Ei,colorSpace:_i,depthBuffer:!1},s=Ru(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ru(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_v(r)),this._blurMaterial=bv(r,e,t)}return s}_compileMaterial(e){let t=new Jt(this._lodPlanes[0],e);this._renderer.compile(t,Mh)}_sceneToCubeUV(e,t,i,s){let a=new An(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Au),u.toneMapping=mi,u.autoClear=!1;let m=new wi({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),l=new Jt(new Wr,m),b=!1,v=e.background;v?v.isColor&&(m.color.copy(v),e.background=null,b=!0):(m.color.copy(Au),b=!0);for(let p=0;p<6;p++){let S=p%3;S===0?(a.up.set(0,c[p],0),a.lookAt(h[p],0,0)):S===1?(a.up.set(0,0,c[p]),a.lookAt(0,h[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,h[p]));let I=this._cubeSize;Jc(s,S*I,p>2?I:0,I,I),u.setRenderTarget(s),b&&u.render(l,a),u.render(e,a)}l.geometry.dispose(),l.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=v}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===or||e.mapping===ar;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Iu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Jt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Jc(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Mh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Cu[(s-r-1)%Cu.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new Jt(this._lodPlanes[s],h),f=h.uniforms,m=this._sizeLods[i]-1,l=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*mr-1),b=r/l,v=isFinite(r)?1+Math.floor(u*b):mr;v>mr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${mr}`);let p=[],S=0;for(let N=0;N<mr;++N){let U=N/b,E=Math.exp(-U*U/2);p.push(E),N===0?S+=E:N<v&&(S+=2*E)}for(let N=0;N<p.length;N++)p[N]=p[N]/S;f.envMap.value=e.texture,f.samples.value=v,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:I}=this;f.dTheta.value=l,f.mipInt.value=I-i;let M=this._sizeLods[s],O=3*M*(s>I-Qr?s-I+Qr:0),D=4*(this._cubeSize-M);Jc(t,O,D,3*M,2*M),c.setRenderTarget(t),c.render(d,Mh)}};function _v(n){let e=[],t=[],i=[],s=n,r=n-Qr+1+Tu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-Qr?c=Tu[o-n+Qr-1]:o===0&&(c=0),i.push(c);let h=1/(a-2),u=-h,d=1+h,f=[u,u,d,u,d,d,u,u,d,d,u,d],m=6,l=6,b=3,v=2,p=1,S=new Float32Array(b*l*m),I=new Float32Array(v*l*m),M=new Float32Array(p*l*m);for(let D=0;D<m;D++){let N=D%3*2/3-1,U=D>2?0:-1,E=[N,U,0,N+2/3,U,0,N+2/3,U+1,0,N,U,0,N+2/3,U+1,0,N,U+1,0];S.set(E,b*l*D),I.set(f,v*l*D);let _=[D,D,D,D,D,D];M.set(_,p*l*D)}let O=new yn;O.setAttribute("position",new jt(S,b)),O.setAttribute("uv",new jt(I,v)),O.setAttribute("faceIndex",new jt(M,p)),e.push(O),s>Qr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Ru(n,e,t){let i=new bi(n,e,t);return i.texture.mapping=Oo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Jc(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function bv(n,e,t){let i=new Float32Array(mr),s=new J(0,1,0);return new pi({name:"SphericalGaussianBlur",defines:{n:mr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Fh(),fragmentShader:`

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
		`,blending:hs,depthTest:!1,depthWrite:!1})}function Iu(){return new pi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fh(),fragmentShader:`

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
		`,blending:hs,depthTest:!1,depthWrite:!1})}function Pu(){return new pi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hs,depthTest:!1,depthWrite:!1})}function Fh(){return`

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
	`}function wv(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,h=c===fc||c===pc,u=c===or||c===ar;if(h||u){let d=e.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Ls(n)),d=h?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let m=a.image;return h&&m&&m.height>0||u&&m&&s(m)?(t===null&&(t=new Ls(n)),d=h?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0,h=6;for(let u=0;u<h;u++)a[u]!==void 0&&c++;return c===h}function r(a){let c=a.target;c.removeEventListener("dispose",r);let h=e.get(c);h!==void 0&&(e.delete(c),h.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Mv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&hr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Sv(n,e,t,i){let s={},r=new WeakMap;function o(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let l in f.attributes)e.remove(f.attributes[l]);f.removeEventListener("dispose",o),delete s[f.id];let m=r.get(f);m&&(e.remove(m),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(d){let f=d.attributes;for(let m in f)e.update(f[m],n.ARRAY_BUFFER)}function h(d){let f=[],m=d.index,l=d.attributes.position,b=0;if(m!==null){let S=m.array;b=m.version;for(let I=0,M=S.length;I<M;I+=3){let O=S[I+0],D=S[I+1],N=S[I+2];f.push(O,D,D,N,N,O)}}else if(l!==void 0){let S=l.array;b=l.version;for(let I=0,M=S.length/3-1;I<M;I+=3){let O=I+0,D=I+1,N=I+2;f.push(O,D,D,N,N,O)}}else return;let v=new(xh(f)?Ao:To)(f,1);v.version=b;let p=r.get(d);p&&e.remove(p),r.set(d,v)}function u(d){let f=r.get(d);if(f){let m=d.index;m!==null&&f.version<m.version&&h(d)}else h(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function Ev(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,m){n.drawElements(i,m,r,f*o),t.update(m,i,1)}function h(f,m,l){l!==0&&(n.drawElementsInstanced(i,m,r,f*o,l),t.update(m,i,l))}function u(f,m,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,f,0,l);let v=0;for(let p=0;p<l;p++)v+=m[p];t.update(v,i,1)}function d(f,m,l,b){if(l===0)return;let v=e.get("WEBGL_multi_draw");if(v===null)for(let p=0;p<f.length;p++)h(f[p]/o,m[p],b[p]);else{v.multiDrawElementsInstancedWEBGL(i,m,0,r,f,0,b,0,l);let p=0;for(let S=0;S<l;S++)p+=m[S]*b[S];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=h,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Tv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Av(n,e,t){let i=new WeakMap,s=new $t;function r(o,a,c){let h=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==d){let E=function(){N.dispose(),i.delete(a),a.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();let m=a.morphAttributes.position!==void 0,l=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],I=0;m===!0&&(I=1),l===!0&&(I=2),b===!0&&(I=3);let M=a.attributes.position.count*I,O=1;M>e.maxTextureSize&&(O=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let D=new Float32Array(M*O*4*d),N=new Eo(D,M,O,d);N.type=Si,N.needsUpdate=!0;let U=I*4;for(let _=0;_<d;_++){let F=v[_],W=p[_],X=S[_],K=M*O*4*_;for(let te=0;te<F.count;te++){let Q=te*U;m===!0&&(s.fromBufferAttribute(F,te),D[K+Q+0]=s.x,D[K+Q+1]=s.y,D[K+Q+2]=s.z,D[K+Q+3]=0),l===!0&&(s.fromBufferAttribute(W,te),D[K+Q+4]=s.x,D[K+Q+5]=s.y,D[K+Q+6]=s.z,D[K+Q+7]=0),b===!0&&(s.fromBufferAttribute(X,te),D[K+Q+8]=s.x,D[K+Q+9]=s.y,D[K+Q+10]=s.z,D[K+Q+11]=X.itemSize===4?s.w:1)}}f={count:d,texture:N,size:new Pt(M,O)},i.set(a,f),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let b=0;b<h.length;b++)m+=h[b];let l=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",l),c.getUniforms().setValue(n,"morphTargetInfluences",h)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Cv(n,e,t,i){let s=new WeakMap;function r(c){let h=i.render.frame,u=c.geometry,d=e.get(c,u);if(s.get(d)!==h&&(e.update(d),s.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return d}function o(){s=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}var Ju=new fi,Lu=new Po(1,1),Ku=new Eo,ju=new Va,Qu=new Ro,ku=[],Du=[],Uu=new Float32Array(16),Nu=new Float32Array(9),Fu=new Float32Array(4);function no(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=ku[s];if(r===void 0&&(r=new Float32Array(s),ku[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function _n(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function bn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function jc(n,e){let t=Du[e];t===void 0&&(t=new Int32Array(e),Du[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Rv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Iv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;n.uniform2fv(this.addr,e),bn(t,e)}}function Pv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_n(t,e))return;n.uniform3fv(this.addr,e),bn(t,e)}}function Lv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;n.uniform4fv(this.addr,e),bn(t,e)}}function kv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(_n(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),bn(t,e)}else{if(_n(t,i))return;Fu.set(i),n.uniformMatrix2fv(this.addr,!1,Fu),bn(t,i)}}function Dv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(_n(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),bn(t,e)}else{if(_n(t,i))return;Nu.set(i),n.uniformMatrix3fv(this.addr,!1,Nu),bn(t,i)}}function Uv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(_n(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),bn(t,e)}else{if(_n(t,i))return;Uu.set(i),n.uniformMatrix4fv(this.addr,!1,Uu),bn(t,i)}}function Nv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Fv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;n.uniform2iv(this.addr,e),bn(t,e)}}function Ov(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;n.uniform3iv(this.addr,e),bn(t,e)}}function Bv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;n.uniform4iv(this.addr,e),bn(t,e)}}function zv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Vv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;n.uniform2uiv(this.addr,e),bn(t,e)}}function Hv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;n.uniform3uiv(this.addr,e),bn(t,e)}}function Gv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;n.uniform4uiv(this.addr,e),bn(t,e)}}function Wv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Lu.compareFunction=ph,r=Lu):r=Ju,t.setTexture2D(e||r,s)}function Xv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||ju,s)}function qv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Qu,s)}function $v(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Ku,s)}function Yv(n){switch(n){case 5126:return Rv;case 35664:return Iv;case 35665:return Pv;case 35666:return Lv;case 35674:return kv;case 35675:return Dv;case 35676:return Uv;case 5124:case 35670:return Nv;case 35667:case 35671:return Fv;case 35668:case 35672:return Ov;case 35669:case 35673:return Bv;case 5125:return zv;case 36294:return Vv;case 36295:return Hv;case 36296:return Gv;case 35678:case 36198:case 36298:case 36306:case 35682:return Wv;case 35679:case 36299:case 36307:return Xv;case 35680:case 36300:case 36308:case 36293:return qv;case 36289:case 36303:case 36311:case 36292:return $v}}function Zv(n,e){n.uniform1fv(this.addr,e)}function Jv(n,e){let t=no(e,this.size,2);n.uniform2fv(this.addr,t)}function Kv(n,e){let t=no(e,this.size,3);n.uniform3fv(this.addr,t)}function jv(n,e){let t=no(e,this.size,4);n.uniform4fv(this.addr,t)}function Qv(n,e){let t=no(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function ex(n,e){let t=no(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function tx(n,e){let t=no(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function nx(n,e){n.uniform1iv(this.addr,e)}function ix(n,e){n.uniform2iv(this.addr,e)}function sx(n,e){n.uniform3iv(this.addr,e)}function rx(n,e){n.uniform4iv(this.addr,e)}function ox(n,e){n.uniform1uiv(this.addr,e)}function ax(n,e){n.uniform2uiv(this.addr,e)}function cx(n,e){n.uniform3uiv(this.addr,e)}function lx(n,e){n.uniform4uiv(this.addr,e)}function hx(n,e,t){let i=this.cache,s=e.length,r=jc(t,s);_n(i,r)||(n.uniform1iv(this.addr,r),bn(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Ju,r[o])}function dx(n,e,t){let i=this.cache,s=e.length,r=jc(t,s);_n(i,r)||(n.uniform1iv(this.addr,r),bn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||ju,r[o])}function ux(n,e,t){let i=this.cache,s=e.length,r=jc(t,s);_n(i,r)||(n.uniform1iv(this.addr,r),bn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Qu,r[o])}function fx(n,e,t){let i=this.cache,s=e.length,r=jc(t,s);_n(i,r)||(n.uniform1iv(this.addr,r),bn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Ku,r[o])}function px(n){switch(n){case 5126:return Zv;case 35664:return Jv;case 35665:return Kv;case 35666:return jv;case 35674:return Qv;case 35675:return ex;case 35676:return tx;case 5124:case 35670:return nx;case 35667:case 35671:return ix;case 35668:case 35672:return sx;case 35669:case 35673:return rx;case 5125:return ox;case 36294:return ax;case 36295:return cx;case 36296:return lx;case 35678:case 36198:case 36298:case 36306:case 35682:return hx;case 35679:case 36299:case 36307:return dx;case 35680:case 36300:case 36308:case 36293:return ux;case 36289:case 36303:case 36311:case 36292:return fx}}var Rh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Yv(t.type)}},Ih=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=px(t.type)}},Ph=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Ch=/(\w+)(\])?(\[|\.)?/g;function Ou(n,e){n.seq.push(e),n.map[e.id]=e}function mx(n,e,t){let i=n.name,s=i.length;for(Ch.lastIndex=0;;){let r=Ch.exec(i),o=Ch.lastIndex,a=r[1],c=r[2]==="]",h=r[3];if(c&&(a=a|0),h===void 0||h==="["&&o+2===s){Ou(t,h===void 0?new Rh(a,n,e):new Ih(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new Ph(a),Ou(t,d)),t=d}}}var eo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);mx(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Bu(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var gx=37297,vx=0;function xx(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var zu=new Mt;function yx(n){Dt._getMatrix(zu,Dt.workingColorSpace,n);let e=`mat3( ${zu.elements.map(t=>t.toFixed(4))} )`;switch(Dt.getTransfer(n)){case bo:return[e,"LinearTransferOETF"];case qt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Vu(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+xx(n.getShaderSource(e),o)}else return s}function _x(n,e){let t=yx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function bx(n,e){let t;switch(e){case iu:t="Linear";break;case su:t="Reinhard";break;case ru:t="Cineon";break;case Zr:t="ACESFilmic";break;case au:t="AgX";break;case cu:t="Neutral";break;case ou:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Kc=new J;function wx(){Dt.getLuminanceCoefficients(Kc);let n=Kc.x.toFixed(4),e=Kc.y.toFixed(4),t=Kc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Mx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zo).join(`
`)}function Sx(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Ex(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Zo(n){return n!==""}function Hu(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Gu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Tx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lh(n){return n.replace(Tx,Cx)}var Ax=new Map;function Cx(n,e){let t=Rt[e];if(t===void 0){let i=Ax.get(e);if(i!==void 0)t=Rt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Lh(t)}var Rx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wu(n){return n.replace(Rx,Ix)}function Ix(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xu(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Px(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===jl?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Yr?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Gi&&(e="SHADOWMAP_TYPE_VSM"),e}function Lx(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case or:case ar:e="ENVMAP_TYPE_CUBE";break;case Oo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function kx(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ar:e="ENVMAP_MODE_REFRACTION";break}return e}function Dx(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case nh:e="ENVMAP_BLENDING_MULTIPLY";break;case tu:e="ENVMAP_BLENDING_MIX";break;case nu:e="ENVMAP_BLENDING_ADD";break}return e}function Ux(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function Nx(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Px(t),h=Lx(t),u=kx(t),d=Dx(t),f=Ux(t),m=Mx(t),l=Sx(r),b=s.createProgram(),v,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,l].filter(Zo).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,l].filter(Zo).join(`
`),p.length>0&&(p+=`
`)):(v=[Xu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,l,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zo).join(`
`),p=[Xu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,l,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==mi?"#define TONE_MAPPING":"",t.toneMapping!==mi?Rt.tonemapping_pars_fragment:"",t.toneMapping!==mi?bx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Rt.colorspace_pars_fragment,_x("linearToOutputTexel",t.outputColorSpace),wx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Zo).join(`
`)),o=Lh(o),o=Hu(o,t),o=Gu(o,t),a=Lh(a),a=Hu(a,t),a=Gu(a,t),o=Wu(o),a=Wu(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,v=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let I=S+v+o,M=S+p+a,O=Bu(s,s.VERTEX_SHADER,I),D=Bu(s,s.FRAGMENT_SHADER,M);s.attachShader(b,O),s.attachShader(b,D),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function N(F){if(n.debug.checkShaderErrors){let W=s.getProgramInfoLog(b).trim(),X=s.getShaderInfoLog(O).trim(),K=s.getShaderInfoLog(D).trim(),te=!0,Q=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(te=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,b,O,D);else{let ue=Vu(s,O,"vertex"),j=Vu(s,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+W+`
`+ue+`
`+j)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(X===""||K==="")&&(Q=!1);Q&&(F.diagnostics={runnable:te,programLog:W,vertexShader:{log:X,prefix:v},fragmentShader:{log:K,prefix:p}})}s.deleteShader(O),s.deleteShader(D),U=new eo(s,b),E=Ex(s,b)}let U;this.getUniforms=function(){return U===void 0&&N(this),U};let E;this.getAttributes=function(){return E===void 0&&N(this),E};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(b,gx)),_},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=vx++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=O,this.fragmentShader=D,this}var Fx=0,kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Dh(e),t.set(e,i)),i}},Dh=class{constructor(e){this.id=Fx++,this.code=e,this.usedTimes=0}};function Ox(n,e,t,i,s,r,o){let a=new Gr,c=new kh,h=new Set,u=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,l={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(E){return h.add(E),E===0?"uv":`uv${E}`}function v(E,_,F,W,X){let K=W.fog,te=X.geometry,Q=E.isMeshStandardMaterial?W.environment:null,ue=(E.isMeshStandardMaterial?t:e).get(E.envMap||Q),j=ue&&ue.mapping===Oo?ue.image.height:null,Te=l[E.type];E.precision!==null&&(m=s.getMaxPrecision(E.precision),m!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",m,"instead."));let Re=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,ke=Re!==void 0?Re.length:0,et=0;te.morphAttributes.position!==void 0&&(et=1),te.morphAttributes.normal!==void 0&&(et=2),te.morphAttributes.color!==void 0&&(et=3);let rt,fe,ge,De;if(Te){let xt=Jn[Te];rt=xt.vertexShader,fe=xt.fragmentShader}else rt=E.vertexShader,fe=E.fragmentShader,c.update(E),ge=c.getVertexShaderID(E),De=c.getFragmentShaderID(E);let Ne=n.getRenderTarget(),Qe=n.state.buffers.depth.getReversed(),tt=X.isInstancedMesh===!0,Ke=X.isBatchedMesh===!0,ne=!!E.map,Me=!!E.matcap,ut=!!ue,H=!!E.aoMap,At=!!E.lightMap,it=!!E.bumpMap,B=!!E.normalMap,pe=!!E.displacementMap,Pe=!!E.emissiveMap,be=!!E.metalnessMap,R=!!E.roughnessMap,w=E.anisotropy>0,V=E.clearcoat>0,he=E.dispersion>0,Z=E.iridescence>0,de=E.sheen>0,Ye=E.transmission>0,Ue=w&&!!E.anisotropyMap,Oe=V&&!!E.clearcoatMap,yt=V&&!!E.clearcoatNormalMap,Ce=V&&!!E.clearcoatRoughnessMap,$e=Z&&!!E.iridescenceMap,ae=Z&&!!E.iridescenceThicknessMap,Ee=de&&!!E.sheenColorMap,le=de&&!!E.sheenRoughnessMap,He=!!E.specularMap,Se=!!E.specularColorMap,ct=!!E.specularIntensityMap,z=Ye&&!!E.transmissionMap,we=Ye&&!!E.thicknessMap,se=!!E.gradientMap,ve=!!E.alphaMap,Be=E.alphaTest>0,Ve=!!E.alphaHash,gt=!!E.extensions,Ot=mi;E.toneMapped&&(Ne===null||Ne.isXRRenderTarget===!0)&&(Ot=n.toneMapping);let Vt={shaderID:Te,shaderType:E.type,shaderName:E.name,vertexShader:rt,fragmentShader:fe,defines:E.defines,customVertexShaderID:ge,customFragmentShaderID:De,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:m,batching:Ke,batchingColor:Ke&&X._colorsTexture!==null,instancing:tt,instancingColor:tt&&X.instanceColor!==null,instancingMorph:tt&&X.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Ne===null?n.outputColorSpace:Ne.isXRRenderTarget===!0?Ne.texture.colorSpace:_i,alphaToCoverage:!!E.alphaToCoverage,map:ne,matcap:Me,envMap:ut,envMapMode:ut&&ue.mapping,envMapCubeUVHeight:j,aoMap:H,lightMap:At,bumpMap:it,normalMap:B,displacementMap:f&&pe,emissiveMap:Pe,normalMapObjectSpace:B&&E.normalMapType===uu,normalMapTangentSpace:B&&E.normalMapType===Yc,metalnessMap:be,roughnessMap:R,anisotropy:w,anisotropyMap:Ue,clearcoat:V,clearcoatMap:Oe,clearcoatNormalMap:yt,clearcoatRoughnessMap:Ce,dispersion:he,iridescence:Z,iridescenceMap:$e,iridescenceThicknessMap:ae,sheen:de,sheenColorMap:Ee,sheenRoughnessMap:le,specularMap:He,specularColorMap:Se,specularIntensityMap:ct,transmission:Ye,transmissionMap:z,thicknessMap:we,gradientMap:se,opaque:E.transparent===!1&&E.blending===Js&&E.alphaToCoverage===!1,alphaMap:ve,alphaTest:Be,alphaHash:Ve,combine:E.combine,mapUv:ne&&b(E.map.channel),aoMapUv:H&&b(E.aoMap.channel),lightMapUv:At&&b(E.lightMap.channel),bumpMapUv:it&&b(E.bumpMap.channel),normalMapUv:B&&b(E.normalMap.channel),displacementMapUv:pe&&b(E.displacementMap.channel),emissiveMapUv:Pe&&b(E.emissiveMap.channel),metalnessMapUv:be&&b(E.metalnessMap.channel),roughnessMapUv:R&&b(E.roughnessMap.channel),anisotropyMapUv:Ue&&b(E.anisotropyMap.channel),clearcoatMapUv:Oe&&b(E.clearcoatMap.channel),clearcoatNormalMapUv:yt&&b(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&b(E.clearcoatRoughnessMap.channel),iridescenceMapUv:$e&&b(E.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&b(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&b(E.sheenColorMap.channel),sheenRoughnessMapUv:le&&b(E.sheenRoughnessMap.channel),specularMapUv:He&&b(E.specularMap.channel),specularColorMapUv:Se&&b(E.specularColorMap.channel),specularIntensityMapUv:ct&&b(E.specularIntensityMap.channel),transmissionMapUv:z&&b(E.transmissionMap.channel),thicknessMapUv:we&&b(E.thicknessMap.channel),alphaMapUv:ve&&b(E.alphaMap.channel),vertexTangents:!!te.attributes.tangent&&(B||w),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!te.attributes.uv&&(ne||ve),fog:!!K,useFog:E.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Qe,skinning:X.isSkinnedMesh===!0,morphTargets:te.morphAttributes.position!==void 0,morphNormals:te.morphAttributes.normal!==void 0,morphColors:te.morphAttributes.color!==void 0,morphTargetsCount:ke,morphTextureStride:et,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ot,decodeVideoTexture:ne&&E.map.isVideoTexture===!0&&Dt.getTransfer(E.map.colorSpace)===qt,decodeVideoTextureEmissive:Pe&&E.emissiveMap.isVideoTexture===!0&&Dt.getTransfer(E.emissiveMap.colorSpace)===qt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Dn,flipSided:E.side===fn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:gt&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(gt&&E.extensions.multiDraw===!0||Ke)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Vt.vertexUv1s=h.has(1),Vt.vertexUv2s=h.has(2),Vt.vertexUv3s=h.has(3),h.clear(),Vt}function p(E){let _=[];if(E.shaderID?_.push(E.shaderID):(_.push(E.customVertexShaderID),_.push(E.customFragmentShaderID)),E.defines!==void 0)for(let F in E.defines)_.push(F),_.push(E.defines[F]);return E.isRawShaderMaterial===!1&&(S(_,E),I(_,E),_.push(n.outputColorSpace)),_.push(E.customProgramCacheKey),_.join()}function S(E,_){E.push(_.precision),E.push(_.outputColorSpace),E.push(_.envMapMode),E.push(_.envMapCubeUVHeight),E.push(_.mapUv),E.push(_.alphaMapUv),E.push(_.lightMapUv),E.push(_.aoMapUv),E.push(_.bumpMapUv),E.push(_.normalMapUv),E.push(_.displacementMapUv),E.push(_.emissiveMapUv),E.push(_.metalnessMapUv),E.push(_.roughnessMapUv),E.push(_.anisotropyMapUv),E.push(_.clearcoatMapUv),E.push(_.clearcoatNormalMapUv),E.push(_.clearcoatRoughnessMapUv),E.push(_.iridescenceMapUv),E.push(_.iridescenceThicknessMapUv),E.push(_.sheenColorMapUv),E.push(_.sheenRoughnessMapUv),E.push(_.specularMapUv),E.push(_.specularColorMapUv),E.push(_.specularIntensityMapUv),E.push(_.transmissionMapUv),E.push(_.thicknessMapUv),E.push(_.combine),E.push(_.fogExp2),E.push(_.sizeAttenuation),E.push(_.morphTargetsCount),E.push(_.morphAttributeCount),E.push(_.numDirLights),E.push(_.numPointLights),E.push(_.numSpotLights),E.push(_.numSpotLightMaps),E.push(_.numHemiLights),E.push(_.numRectAreaLights),E.push(_.numDirLightShadows),E.push(_.numPointLightShadows),E.push(_.numSpotLightShadows),E.push(_.numSpotLightShadowsWithMaps),E.push(_.numLightProbes),E.push(_.shadowMapType),E.push(_.toneMapping),E.push(_.numClippingPlanes),E.push(_.numClipIntersection),E.push(_.depthPacking)}function I(E,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),E.push(a.mask)}function M(E){let _=l[E.type],F;if(_){let W=Jn[_];F=Yo.clone(W.uniforms)}else F=E.uniforms;return F}function O(E,_){let F;for(let W=0,X=u.length;W<X;W++){let K=u[W];if(K.cacheKey===_){F=K,++F.usedTimes;break}}return F===void 0&&(F=new Nx(n,_,E,r),u.push(F)),F}function D(E){if(--E.usedTimes===0){let _=u.indexOf(E);u[_]=u[u.length-1],u.pop(),E.destroy()}}function N(E){c.remove(E)}function U(){c.dispose()}return{getParameters:v,getProgramCacheKey:p,getUniforms:M,acquireProgram:O,releaseProgram:D,releaseShaderCache:N,programs:u,dispose:U}}function Bx(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function zx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function qu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function $u(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d,f,m,l,b,v){let p=n[e];return p===void 0?(p={id:d.id,object:d,geometry:f,material:m,groupOrder:l,renderOrder:d.renderOrder,z:b,group:v},n[e]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=m,p.groupOrder=l,p.renderOrder=d.renderOrder,p.z=b,p.group=v),e++,p}function a(d,f,m,l,b,v){let p=o(d,f,m,l,b,v);m.transmission>0?i.push(p):m.transparent===!0?s.push(p):t.push(p)}function c(d,f,m,l,b,v){let p=o(d,f,m,l,b,v);m.transmission>0?i.unshift(p):m.transparent===!0?s.unshift(p):t.unshift(p)}function h(d,f){t.length>1&&t.sort(d||zx),i.length>1&&i.sort(f||qu),s.length>1&&s.sort(f||qu)}function u(){for(let d=e,f=n.length;d<f;d++){let m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:h}}function Vx(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new $u,n.set(i,[o])):s>=r.length?(o=new $u,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Hx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new J,color:new _t};break;case"SpotLight":t={position:new J,direction:new J,color:new _t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new _t,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new _t,groundColor:new _t};break;case"RectAreaLight":t={color:new _t,position:new J,halfWidth:new J,halfHeight:new J};break}return n[e.id]=t,t}}}function Gx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Wx=0;function Xx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function qx(n){let e=new Hx,t=Gx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new J);let s=new J,r=new kt,o=new kt;function a(h){let u=0,d=0,f=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let m=0,l=0,b=0,v=0,p=0,S=0,I=0,M=0,O=0,D=0,N=0;h.sort(Xx);for(let E=0,_=h.length;E<_;E++){let F=h[E],W=F.color,X=F.intensity,K=F.distance,te=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)u+=W.r*X,d+=W.g*X,f+=W.b*X;else if(F.isLightProbe){for(let Q=0;Q<9;Q++)i.probe[Q].addScaledVector(F.sh.coefficients[Q],X);N++}else if(F.isDirectionalLight){let Q=e.get(F);if(Q.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let ue=F.shadow,j=t.get(F);j.shadowIntensity=ue.intensity,j.shadowBias=ue.bias,j.shadowNormalBias=ue.normalBias,j.shadowRadius=ue.radius,j.shadowMapSize=ue.mapSize,i.directionalShadow[m]=j,i.directionalShadowMap[m]=te,i.directionalShadowMatrix[m]=F.shadow.matrix,S++}i.directional[m]=Q,m++}else if(F.isSpotLight){let Q=e.get(F);Q.position.setFromMatrixPosition(F.matrixWorld),Q.color.copy(W).multiplyScalar(X),Q.distance=K,Q.coneCos=Math.cos(F.angle),Q.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),Q.decay=F.decay,i.spot[b]=Q;let ue=F.shadow;if(F.map&&(i.spotLightMap[O]=F.map,O++,ue.updateMatrices(F),F.castShadow&&D++),i.spotLightMatrix[b]=ue.matrix,F.castShadow){let j=t.get(F);j.shadowIntensity=ue.intensity,j.shadowBias=ue.bias,j.shadowNormalBias=ue.normalBias,j.shadowRadius=ue.radius,j.shadowMapSize=ue.mapSize,i.spotShadow[b]=j,i.spotShadowMap[b]=te,M++}b++}else if(F.isRectAreaLight){let Q=e.get(F);Q.color.copy(W).multiplyScalar(X),Q.halfWidth.set(F.width*.5,0,0),Q.halfHeight.set(0,F.height*.5,0),i.rectArea[v]=Q,v++}else if(F.isPointLight){let Q=e.get(F);if(Q.color.copy(F.color).multiplyScalar(F.intensity),Q.distance=F.distance,Q.decay=F.decay,F.castShadow){let ue=F.shadow,j=t.get(F);j.shadowIntensity=ue.intensity,j.shadowBias=ue.bias,j.shadowNormalBias=ue.normalBias,j.shadowRadius=ue.radius,j.shadowMapSize=ue.mapSize,j.shadowCameraNear=ue.camera.near,j.shadowCameraFar=ue.camera.far,i.pointShadow[l]=j,i.pointShadowMap[l]=te,i.pointShadowMatrix[l]=F.shadow.matrix,I++}i.point[l]=Q,l++}else if(F.isHemisphereLight){let Q=e.get(F);Q.skyColor.copy(F.color).multiplyScalar(X),Q.groundColor.copy(F.groundColor).multiplyScalar(X),i.hemi[p]=Q,p++}}v>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=qe.LTC_FLOAT_1,i.rectAreaLTC2=qe.LTC_FLOAT_2):(i.rectAreaLTC1=qe.LTC_HALF_1,i.rectAreaLTC2=qe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;let U=i.hash;(U.directionalLength!==m||U.pointLength!==l||U.spotLength!==b||U.rectAreaLength!==v||U.hemiLength!==p||U.numDirectionalShadows!==S||U.numPointShadows!==I||U.numSpotShadows!==M||U.numSpotMaps!==O||U.numLightProbes!==N)&&(i.directional.length=m,i.spot.length=b,i.rectArea.length=v,i.point.length=l,i.hemi.length=p,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=I,i.pointShadowMap.length=I,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=I,i.spotLightMatrix.length=M+O-D,i.spotLightMap.length=O,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=N,U.directionalLength=m,U.pointLength=l,U.spotLength=b,U.rectAreaLength=v,U.hemiLength=p,U.numDirectionalShadows=S,U.numPointShadows=I,U.numSpotShadows=M,U.numSpotMaps=O,U.numLightProbes=N,i.version=Wx++)}function c(h,u){let d=0,f=0,m=0,l=0,b=0,v=u.matrixWorldInverse;for(let p=0,S=h.length;p<S;p++){let I=h[p];if(I.isDirectionalLight){let M=i.directional[d];M.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(v),d++}else if(I.isSpotLight){let M=i.spot[m];M.position.setFromMatrixPosition(I.matrixWorld),M.position.applyMatrix4(v),M.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(v),m++}else if(I.isRectAreaLight){let M=i.rectArea[l];M.position.setFromMatrixPosition(I.matrixWorld),M.position.applyMatrix4(v),o.identity(),r.copy(I.matrixWorld),r.premultiply(v),o.extractRotation(r),M.halfWidth.set(I.width*.5,0,0),M.halfHeight.set(0,I.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),l++}else if(I.isPointLight){let M=i.point[f];M.position.setFromMatrixPosition(I.matrixWorld),M.position.applyMatrix4(v),f++}else if(I.isHemisphereLight){let M=i.hemi[b];M.direction.setFromMatrixPosition(I.matrixWorld),M.direction.transformDirection(v),b++}}}return{setup:a,setupView:c,state:i}}function Yu(n){let e=new qx(n),t=[],i=[];function s(u){h.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function $x(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Yu(n),e.set(s,[a])):r>=o.length?(a=new Yu(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Yx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zx=`uniform sampler2D shadow_pass;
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
}`;function Jx(n,e,t){let i=new Xr,s=new Pt,r=new Pt,o=new $t,a=new $r({depthPacking:du}),c=new Ya,h={},u=t.maxTextureSize,d={[ui]:fn,[fn]:ui,[Dn]:Dn},f=new pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:Yx,fragmentShader:Zx}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let l=new yn;l.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Jt(l,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jl;let p=this.type;this.render=function(D,N,U){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||D.length===0)return;let E=n.getRenderTarget(),_=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),W=n.state;W.setBlending(hs),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let X=p!==Gi&&this.type===Gi,K=p===Gi&&this.type!==Gi;for(let te=0,Q=D.length;te<Q;te++){let ue=D[te],j=ue.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",ue,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let Te=j.getFrameExtents();if(s.multiply(Te),r.copy(j.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Te.x),s.x=r.x*Te.x,j.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Te.y),s.y=r.y*Te.y,j.mapSize.y=r.y)),j.map===null||X===!0||K===!0){let ke=this.type!==Gi?{minFilter:yi,magFilter:yi}:{};j.map!==null&&j.map.dispose(),j.map=new bi(s.x,s.y,ke),j.map.texture.name=ue.name+".shadowMap",j.camera.updateProjectionMatrix()}n.setRenderTarget(j.map),n.clear();let Re=j.getViewportCount();for(let ke=0;ke<Re;ke++){let et=j.getViewport(ke);o.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),W.viewport(o),j.updateMatrices(ue,ke),i=j.getFrustum(),M(N,U,j.camera,ue,this.type)}j.isPointLightShadow!==!0&&this.type===Gi&&S(j,U),j.needsUpdate=!1}p=this.type,v.needsUpdate=!1,n.setRenderTarget(E,_,F)};function S(D,N){let U=e.update(b);f.defines.VSM_SAMPLES!==D.blurSamples&&(f.defines.VSM_SAMPLES=D.blurSamples,m.defines.VSM_SAMPLES=D.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new bi(s.x,s.y)),f.uniforms.shadow_pass.value=D.map.texture,f.uniforms.resolution.value=D.mapSize,f.uniforms.radius.value=D.radius,n.setRenderTarget(D.mapPass),n.clear(),n.renderBufferDirect(N,null,U,f,b,null),m.uniforms.shadow_pass.value=D.mapPass.texture,m.uniforms.resolution.value=D.mapSize,m.uniforms.radius.value=D.radius,n.setRenderTarget(D.map),n.clear(),n.renderBufferDirect(N,null,U,m,b,null)}function I(D,N,U,E){let _=null,F=U.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(F!==void 0)_=F;else if(_=U.isPointLight===!0?c:a,n.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0){let W=_.uuid,X=N.uuid,K=h[W];K===void 0&&(K={},h[W]=K);let te=K[X];te===void 0&&(te=_.clone(),K[X]=te,N.addEventListener("dispose",O)),_=te}if(_.visible=N.visible,_.wireframe=N.wireframe,E===Gi?_.side=N.shadowSide!==null?N.shadowSide:N.side:_.side=N.shadowSide!==null?N.shadowSide:d[N.side],_.alphaMap=N.alphaMap,_.alphaTest=N.alphaTest,_.map=N.map,_.clipShadows=N.clipShadows,_.clippingPlanes=N.clippingPlanes,_.clipIntersection=N.clipIntersection,_.displacementMap=N.displacementMap,_.displacementScale=N.displacementScale,_.displacementBias=N.displacementBias,_.wireframeLinewidth=N.wireframeLinewidth,_.linewidth=N.linewidth,U.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let W=n.properties.get(_);W.light=U}return _}function M(D,N,U,E,_){if(D.visible===!1)return;if(D.layers.test(N.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&_===Gi)&&(!D.frustumCulled||i.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,D.matrixWorld);let X=e.update(D),K=D.material;if(Array.isArray(K)){let te=X.groups;for(let Q=0,ue=te.length;Q<ue;Q++){let j=te[Q],Te=K[j.materialIndex];if(Te&&Te.visible){let Re=I(D,Te,E,_);D.onBeforeShadow(n,D,N,U,X,Re,j),n.renderBufferDirect(U,null,X,Re,D,j),D.onAfterShadow(n,D,N,U,X,Re,j)}}}else if(K.visible){let te=I(D,K,E,_);D.onBeforeShadow(n,D,N,U,X,te,null),n.renderBufferDirect(U,null,X,te,D,null),D.onAfterShadow(n,D,N,U,X,te,null)}}let W=D.children;for(let X=0,K=W.length;X<K;X++)M(W[X],N,U,E,_)}function O(D){D.target.removeEventListener("dispose",O);for(let U in h){let E=h[U],_=D.target.uuid;_ in E&&(E[_].dispose(),delete E[_])}}}var Kx={[oc]:ac,[cc]:dc,[lc]:uc,[Ks]:hc,[ac]:oc,[dc]:cc,[uc]:lc,[hc]:Ks};function jx(n,e){function t(){let z=!1,we=new $t,se=null,ve=new $t(0,0,0,0);return{setMask:function(Be){se!==Be&&!z&&(n.colorMask(Be,Be,Be,Be),se=Be)},setLocked:function(Be){z=Be},setClear:function(Be,Ve,gt,Ot,Vt){Vt===!0&&(Be*=Ot,Ve*=Ot,gt*=Ot),we.set(Be,Ve,gt,Ot),ve.equals(we)===!1&&(n.clearColor(Be,Ve,gt,Ot),ve.copy(we))},reset:function(){z=!1,se=null,ve.set(-1,0,0,0)}}}function i(){let z=!1,we=!1,se=null,ve=null,Be=null;return{setReversed:function(Ve){if(we!==Ve){let gt=e.get("EXT_clip_control");we?gt.clipControlEXT(gt.LOWER_LEFT_EXT,gt.ZERO_TO_ONE_EXT):gt.clipControlEXT(gt.LOWER_LEFT_EXT,gt.NEGATIVE_ONE_TO_ONE_EXT);let Ot=Be;Be=null,this.setClear(Ot)}we=Ve},getReversed:function(){return we},setTest:function(Ve){Ve?Ne(n.DEPTH_TEST):Qe(n.DEPTH_TEST)},setMask:function(Ve){se!==Ve&&!z&&(n.depthMask(Ve),se=Ve)},setFunc:function(Ve){if(we&&(Ve=Kx[Ve]),ve!==Ve){switch(Ve){case oc:n.depthFunc(n.NEVER);break;case ac:n.depthFunc(n.ALWAYS);break;case cc:n.depthFunc(n.LESS);break;case Ks:n.depthFunc(n.LEQUAL);break;case lc:n.depthFunc(n.EQUAL);break;case hc:n.depthFunc(n.GEQUAL);break;case dc:n.depthFunc(n.GREATER);break;case uc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ve=Ve}},setLocked:function(Ve){z=Ve},setClear:function(Ve){Be!==Ve&&(we&&(Ve=1-Ve),n.clearDepth(Ve),Be=Ve)},reset:function(){z=!1,se=null,ve=null,Be=null,we=!1}}}function s(){let z=!1,we=null,se=null,ve=null,Be=null,Ve=null,gt=null,Ot=null,Vt=null;return{setTest:function(xt){z||(xt?Ne(n.STENCIL_TEST):Qe(n.STENCIL_TEST))},setMask:function(xt){we!==xt&&!z&&(n.stencilMask(xt),we=xt)},setFunc:function(xt,an,pn){(se!==xt||ve!==an||Be!==pn)&&(n.stencilFunc(xt,an,pn),se=xt,ve=an,Be=pn)},setOp:function(xt,an,pn){(Ve!==xt||gt!==an||Ot!==pn)&&(n.stencilOp(xt,an,pn),Ve=xt,gt=an,Ot=pn)},setLocked:function(xt){z=xt},setClear:function(xt){Vt!==xt&&(n.clearStencil(xt),Vt=xt)},reset:function(){z=!1,we=null,se=null,ve=null,Be=null,Ve=null,gt=null,Ot=null,Vt=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,h=new WeakMap,u={},d={},f=new WeakMap,m=[],l=null,b=!1,v=null,p=null,S=null,I=null,M=null,O=null,D=null,N=new _t(0,0,0),U=0,E=!1,_=null,F=null,W=null,X=null,K=null,te=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,ue=0,j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(j)[1]),Q=ue>=1):j.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),Q=ue>=2);let Te=null,Re={},ke=n.getParameter(n.SCISSOR_BOX),et=n.getParameter(n.VIEWPORT),rt=new $t().fromArray(ke),fe=new $t().fromArray(et);function ge(z,we,se,ve){let Be=new Uint8Array(4),Ve=n.createTexture();n.bindTexture(z,Ve),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let gt=0;gt<se;gt++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(we,0,n.RGBA,1,1,ve,0,n.RGBA,n.UNSIGNED_BYTE,Be):n.texImage2D(we+gt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Be);return Ve}let De={};De[n.TEXTURE_2D]=ge(n.TEXTURE_2D,n.TEXTURE_2D,1),De[n.TEXTURE_CUBE_MAP]=ge(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),De[n.TEXTURE_2D_ARRAY]=ge(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),De[n.TEXTURE_3D]=ge(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Ne(n.DEPTH_TEST),o.setFunc(Ks),it(!1),B(Kl),Ne(n.CULL_FACE),H(hs);function Ne(z){u[z]!==!0&&(n.enable(z),u[z]=!0)}function Qe(z){u[z]!==!1&&(n.disable(z),u[z]=!1)}function tt(z,we){return d[z]!==we?(n.bindFramebuffer(z,we),d[z]=we,z===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=we),z===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=we),!0):!1}function Ke(z,we){let se=m,ve=!1;if(z){se=f.get(we),se===void 0&&(se=[],f.set(we,se));let Be=z.textures;if(se.length!==Be.length||se[0]!==n.COLOR_ATTACHMENT0){for(let Ve=0,gt=Be.length;Ve<gt;Ve++)se[Ve]=n.COLOR_ATTACHMENT0+Ve;se.length=Be.length,ve=!0}}else se[0]!==n.BACK&&(se[0]=n.BACK,ve=!0);ve&&n.drawBuffers(se)}function ne(z){return l!==z?(n.useProgram(z),l=z,!0):!1}let Me={[Ms]:n.FUNC_ADD,[Od]:n.FUNC_SUBTRACT,[Bd]:n.FUNC_REVERSE_SUBTRACT};Me[zd]=n.MIN,Me[Vd]=n.MAX;let ut={[Hd]:n.ZERO,[Gd]:n.ONE,[Wd]:n.SRC_COLOR,[ka]:n.SRC_ALPHA,[Jd]:n.SRC_ALPHA_SATURATE,[Yd]:n.DST_COLOR,[qd]:n.DST_ALPHA,[Xd]:n.ONE_MINUS_SRC_COLOR,[Da]:n.ONE_MINUS_SRC_ALPHA,[Zd]:n.ONE_MINUS_DST_COLOR,[$d]:n.ONE_MINUS_DST_ALPHA,[Kd]:n.CONSTANT_COLOR,[jd]:n.ONE_MINUS_CONSTANT_COLOR,[Qd]:n.CONSTANT_ALPHA,[eu]:n.ONE_MINUS_CONSTANT_ALPHA};function H(z,we,se,ve,Be,Ve,gt,Ot,Vt,xt){if(z===hs){b===!0&&(Qe(n.BLEND),b=!1);return}if(b===!1&&(Ne(n.BLEND),b=!0),z!==Fd){if(z!==v||xt!==E){if((p!==Ms||M!==Ms)&&(n.blendEquation(n.FUNC_ADD),p=Ms,M=Ms),xt)switch(z){case Js:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ql:n.blendFunc(n.ONE,n.ONE);break;case eh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case th:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Js:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ql:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case eh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case th:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}S=null,I=null,O=null,D=null,N.set(0,0,0),U=0,v=z,E=xt}return}Be=Be||we,Ve=Ve||se,gt=gt||ve,(we!==p||Be!==M)&&(n.blendEquationSeparate(Me[we],Me[Be]),p=we,M=Be),(se!==S||ve!==I||Ve!==O||gt!==D)&&(n.blendFuncSeparate(ut[se],ut[ve],ut[Ve],ut[gt]),S=se,I=ve,O=Ve,D=gt),(Ot.equals(N)===!1||Vt!==U)&&(n.blendColor(Ot.r,Ot.g,Ot.b,Vt),N.copy(Ot),U=Vt),v=z,E=!1}function At(z,we){z.side===Dn?Qe(n.CULL_FACE):Ne(n.CULL_FACE);let se=z.side===fn;we&&(se=!se),it(se),z.blending===Js&&z.transparent===!1?H(hs):H(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let ve=z.stencilWrite;a.setTest(ve),ve&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Pe(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Ne(n.SAMPLE_ALPHA_TO_COVERAGE):Qe(n.SAMPLE_ALPHA_TO_COVERAGE)}function it(z){_!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),_=z)}function B(z){z!==Ud?(Ne(n.CULL_FACE),z!==F&&(z===Kl?n.cullFace(n.BACK):z===Nd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Qe(n.CULL_FACE),F=z}function pe(z){z!==W&&(Q&&n.lineWidth(z),W=z)}function Pe(z,we,se){z?(Ne(n.POLYGON_OFFSET_FILL),(X!==we||K!==se)&&(n.polygonOffset(we,se),X=we,K=se)):Qe(n.POLYGON_OFFSET_FILL)}function be(z){z?Ne(n.SCISSOR_TEST):Qe(n.SCISSOR_TEST)}function R(z){z===void 0&&(z=n.TEXTURE0+te-1),Te!==z&&(n.activeTexture(z),Te=z)}function w(z,we,se){se===void 0&&(Te===null?se=n.TEXTURE0+te-1:se=Te);let ve=Re[se];ve===void 0&&(ve={type:void 0,texture:void 0},Re[se]=ve),(ve.type!==z||ve.texture!==we)&&(Te!==se&&(n.activeTexture(se),Te=se),n.bindTexture(z,we||De[z]),ve.type=z,ve.texture=we)}function V(){let z=Re[Te];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function he(){try{n.compressedTexImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Z(){try{n.compressedTexImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function de(){try{n.texSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ye(){try{n.texSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ue(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Oe(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function yt(){try{n.texStorage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ce(){try{n.texStorage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function $e(){try{n.texImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ae(){try{n.texImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ee(z){rt.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),rt.copy(z))}function le(z){fe.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),fe.copy(z))}function He(z,we){let se=h.get(we);se===void 0&&(se=new WeakMap,h.set(we,se));let ve=se.get(z);ve===void 0&&(ve=n.getUniformBlockIndex(we,z.name),se.set(z,ve))}function Se(z,we){let ve=h.get(we).get(z);c.get(we)!==ve&&(n.uniformBlockBinding(we,ve,z.__bindingPointIndex),c.set(we,ve))}function ct(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},Te=null,Re={},d={},f=new WeakMap,m=[],l=null,b=!1,v=null,p=null,S=null,I=null,M=null,O=null,D=null,N=new _t(0,0,0),U=0,E=!1,_=null,F=null,W=null,X=null,K=null,rt.set(0,0,n.canvas.width,n.canvas.height),fe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Ne,disable:Qe,bindFramebuffer:tt,drawBuffers:Ke,useProgram:ne,setBlending:H,setMaterial:At,setFlipSided:it,setCullFace:B,setLineWidth:pe,setPolygonOffset:Pe,setScissorTest:be,activeTexture:R,bindTexture:w,unbindTexture:V,compressedTexImage2D:he,compressedTexImage3D:Z,texImage2D:$e,texImage3D:ae,updateUBOMapping:He,uniformBlockBinding:Se,texStorage2D:yt,texStorage3D:Ce,texSubImage2D:de,texSubImage3D:Ye,compressedTexSubImage2D:Ue,compressedTexSubImage3D:Oe,scissor:Ee,viewport:le,reset:ct}}function Qx(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Pt,u=new WeakMap,d,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function l(R,w){return m?new OffscreenCanvas(R,w):Mo("canvas")}function b(R,w,V){let he=1,Z=be(R);if((Z.width>V||Z.height>V)&&(he=V/Math.max(Z.width,Z.height)),he<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let de=Math.floor(he*Z.width),Ye=Math.floor(he*Z.height);d===void 0&&(d=l(de,Ye));let Ue=w?l(de,Ye):d;return Ue.width=de,Ue.height=Ye,Ue.getContext("2d").drawImage(R,0,0,de,Ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+de+"x"+Ye+")."),Ue}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),R;return R}function v(R){return R.generateMipmaps}function p(R){n.generateMipmap(R)}function S(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function I(R,w,V,he,Z=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let de=w;if(w===n.RED&&(V===n.FLOAT&&(de=n.R32F),V===n.HALF_FLOAT&&(de=n.R16F),V===n.UNSIGNED_BYTE&&(de=n.R8)),w===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(de=n.R8UI),V===n.UNSIGNED_SHORT&&(de=n.R16UI),V===n.UNSIGNED_INT&&(de=n.R32UI),V===n.BYTE&&(de=n.R8I),V===n.SHORT&&(de=n.R16I),V===n.INT&&(de=n.R32I)),w===n.RG&&(V===n.FLOAT&&(de=n.RG32F),V===n.HALF_FLOAT&&(de=n.RG16F),V===n.UNSIGNED_BYTE&&(de=n.RG8)),w===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(de=n.RG8UI),V===n.UNSIGNED_SHORT&&(de=n.RG16UI),V===n.UNSIGNED_INT&&(de=n.RG32UI),V===n.BYTE&&(de=n.RG8I),V===n.SHORT&&(de=n.RG16I),V===n.INT&&(de=n.RG32I)),w===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(de=n.RGB8UI),V===n.UNSIGNED_SHORT&&(de=n.RGB16UI),V===n.UNSIGNED_INT&&(de=n.RGB32UI),V===n.BYTE&&(de=n.RGB8I),V===n.SHORT&&(de=n.RGB16I),V===n.INT&&(de=n.RGB32I)),w===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(de=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(de=n.RGBA16UI),V===n.UNSIGNED_INT&&(de=n.RGBA32UI),V===n.BYTE&&(de=n.RGBA8I),V===n.SHORT&&(de=n.RGBA16I),V===n.INT&&(de=n.RGBA32I)),w===n.RGB&&V===n.UNSIGNED_INT_5_9_9_9_REV&&(de=n.RGB9_E5),w===n.RGBA){let Ye=Z?bo:Dt.getTransfer(he);V===n.FLOAT&&(de=n.RGBA32F),V===n.HALF_FLOAT&&(de=n.RGBA16F),V===n.UNSIGNED_BYTE&&(de=Ye===qt?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(de=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(de=n.RGB5_A1)}return(de===n.R16F||de===n.R32F||de===n.RG16F||de===n.RG32F||de===n.RGBA16F||de===n.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function M(R,w){let V;return R?w===null||w===Ps||w===cr?V=n.DEPTH24_STENCIL8:w===Si?V=n.DEPTH32F_STENCIL8:w===Jr&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ps||w===cr?V=n.DEPTH_COMPONENT24:w===Si?V=n.DEPTH_COMPONENT32F:w===Jr&&(V=n.DEPTH_COMPONENT16),V}function O(R,w){return v(R)===!0||R.isFramebufferTexture&&R.minFilter!==yi&&R.minFilter!==Ii?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function D(R){let w=R.target;w.removeEventListener("dispose",D),U(w),w.isVideoTexture&&u.delete(w)}function N(R){let w=R.target;w.removeEventListener("dispose",N),_(w)}function U(R){let w=i.get(R);if(w.__webglInit===void 0)return;let V=R.source,he=f.get(V);if(he){let Z=he[w.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&E(R),Object.keys(he).length===0&&f.delete(V)}i.remove(R)}function E(R){let w=i.get(R);n.deleteTexture(w.__webglTexture);let V=R.source,he=f.get(V);delete he[w.__cacheKey],o.memory.textures--}function _(R){let w=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(w.__webglFramebuffer[he]))for(let Z=0;Z<w.__webglFramebuffer[he].length;Z++)n.deleteFramebuffer(w.__webglFramebuffer[he][Z]);else n.deleteFramebuffer(w.__webglFramebuffer[he]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[he])}else{if(Array.isArray(w.__webglFramebuffer))for(let he=0;he<w.__webglFramebuffer.length;he++)n.deleteFramebuffer(w.__webglFramebuffer[he]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let he=0;he<w.__webglColorRenderbuffer.length;he++)w.__webglColorRenderbuffer[he]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[he]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let V=R.textures;for(let he=0,Z=V.length;he<Z;he++){let de=i.get(V[he]);de.__webglTexture&&(n.deleteTexture(de.__webglTexture),o.memory.textures--),i.remove(V[he])}i.remove(R)}let F=0;function W(){F=0}function X(){let R=F;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),F+=1,R}function K(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function te(R,w){let V=i.get(R);if(R.isVideoTexture&&pe(R),R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){let he=R.image;if(he===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{fe(V,R,w);return}}t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+w)}function Q(R,w){let V=i.get(R);if(R.version>0&&V.__version!==R.version){fe(V,R,w);return}t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+w)}function ue(R,w){let V=i.get(R);if(R.version>0&&V.__version!==R.version){fe(V,R,w);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+w)}function j(R,w){let V=i.get(R);if(R.version>0&&V.__version!==R.version){ge(V,R,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+w)}let Te={[Ua]:n.REPEAT,[ws]:n.CLAMP_TO_EDGE,[Na]:n.MIRRORED_REPEAT},Re={[yi]:n.NEAREST,[lu]:n.NEAREST_MIPMAP_NEAREST,[Bo]:n.NEAREST_MIPMAP_LINEAR,[Ii]:n.LINEAR,[mc]:n.LINEAR_MIPMAP_NEAREST,[Is]:n.LINEAR_MIPMAP_LINEAR},ke={[fu]:n.NEVER,[yu]:n.ALWAYS,[pu]:n.LESS,[ph]:n.LEQUAL,[mu]:n.EQUAL,[xu]:n.GEQUAL,[gu]:n.GREATER,[vu]:n.NOTEQUAL};function et(R,w){if(w.type===Si&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Ii||w.magFilter===mc||w.magFilter===Bo||w.magFilter===Is||w.minFilter===Ii||w.minFilter===mc||w.minFilter===Bo||w.minFilter===Is)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,Te[w.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Te[w.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Te[w.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Re[w.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Re[w.minFilter]),w.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,ke[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===yi||w.minFilter!==Bo&&w.minFilter!==Is||w.type===Si&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function rt(R,w){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",D));let he=w.source,Z=f.get(he);Z===void 0&&(Z={},f.set(he,Z));let de=K(w);if(de!==R.__cacheKey){Z[de]===void 0&&(Z[de]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),Z[de].usedTimes++;let Ye=Z[R.__cacheKey];Ye!==void 0&&(Z[R.__cacheKey].usedTimes--,Ye.usedTimes===0&&E(w)),R.__cacheKey=de,R.__webglTexture=Z[de].texture}return V}function fe(R,w,V){let he=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(he=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(he=n.TEXTURE_3D);let Z=rt(R,w),de=w.source;t.bindTexture(he,R.__webglTexture,n.TEXTURE0+V);let Ye=i.get(de);if(de.version!==Ye.__version||Z===!0){t.activeTexture(n.TEXTURE0+V);let Ue=Dt.getPrimaries(Dt.workingColorSpace),Oe=w.colorSpace===ds?null:Dt.getPrimaries(w.colorSpace),yt=w.colorSpace===ds||Ue===Oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let Ce=b(w.image,!1,s.maxTextureSize);Ce=Pe(w,Ce);let $e=r.convert(w.format,w.colorSpace),ae=r.convert(w.type),Ee=I(w.internalFormat,$e,ae,w.colorSpace,w.isVideoTexture);et(he,w);let le,He=w.mipmaps,Se=w.isVideoTexture!==!0,ct=Ye.__version===void 0||Z===!0,z=de.dataReady,we=O(w,Ce);if(w.isDepthTexture)Ee=M(w.format===js,w.type),ct&&(Se?t.texStorage2D(n.TEXTURE_2D,1,Ee,Ce.width,Ce.height):t.texImage2D(n.TEXTURE_2D,0,Ee,Ce.width,Ce.height,0,$e,ae,null));else if(w.isDataTexture)if(He.length>0){Se&&ct&&t.texStorage2D(n.TEXTURE_2D,we,Ee,He[0].width,He[0].height);for(let se=0,ve=He.length;se<ve;se++)le=He[se],Se?z&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,le.width,le.height,$e,ae,le.data):t.texImage2D(n.TEXTURE_2D,se,Ee,le.width,le.height,0,$e,ae,le.data);w.generateMipmaps=!1}else Se?(ct&&t.texStorage2D(n.TEXTURE_2D,we,Ee,Ce.width,Ce.height),z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ce.width,Ce.height,$e,ae,Ce.data)):t.texImage2D(n.TEXTURE_2D,0,Ee,Ce.width,Ce.height,0,$e,ae,Ce.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Se&&ct&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,Ee,He[0].width,He[0].height,Ce.depth);for(let se=0,ve=He.length;se<ve;se++)if(le=He[se],w.format!==Ei)if($e!==null)if(Se){if(z)if(w.layerUpdates.size>0){let Be=wh(le.width,le.height,w.format,w.type);for(let Ve of w.layerUpdates){let gt=le.data.subarray(Ve*Be/le.data.BYTES_PER_ELEMENT,(Ve+1)*Be/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,Ve,le.width,le.height,1,$e,gt)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,le.width,le.height,Ce.depth,$e,le.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,se,Ee,le.width,le.height,Ce.depth,0,le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?z&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,le.width,le.height,Ce.depth,$e,ae,le.data):t.texImage3D(n.TEXTURE_2D_ARRAY,se,Ee,le.width,le.height,Ce.depth,0,$e,ae,le.data)}else{Se&&ct&&t.texStorage2D(n.TEXTURE_2D,we,Ee,He[0].width,He[0].height);for(let se=0,ve=He.length;se<ve;se++)le=He[se],w.format!==Ei?$e!==null?Se?z&&t.compressedTexSubImage2D(n.TEXTURE_2D,se,0,0,le.width,le.height,$e,le.data):t.compressedTexImage2D(n.TEXTURE_2D,se,Ee,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?z&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,le.width,le.height,$e,ae,le.data):t.texImage2D(n.TEXTURE_2D,se,Ee,le.width,le.height,0,$e,ae,le.data)}else if(w.isDataArrayTexture)if(Se){if(ct&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,Ee,Ce.width,Ce.height,Ce.depth),z)if(w.layerUpdates.size>0){let se=wh(Ce.width,Ce.height,w.format,w.type);for(let ve of w.layerUpdates){let Be=Ce.data.subarray(ve*se/Ce.data.BYTES_PER_ELEMENT,(ve+1)*se/Ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ve,Ce.width,Ce.height,1,$e,ae,Be)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Ce.width,Ce.height,Ce.depth,$e,ae,Ce.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ee,Ce.width,Ce.height,Ce.depth,0,$e,ae,Ce.data);else if(w.isData3DTexture)Se?(ct&&t.texStorage3D(n.TEXTURE_3D,we,Ee,Ce.width,Ce.height,Ce.depth),z&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Ce.width,Ce.height,Ce.depth,$e,ae,Ce.data)):t.texImage3D(n.TEXTURE_3D,0,Ee,Ce.width,Ce.height,Ce.depth,0,$e,ae,Ce.data);else if(w.isFramebufferTexture){if(ct)if(Se)t.texStorage2D(n.TEXTURE_2D,we,Ee,Ce.width,Ce.height);else{let se=Ce.width,ve=Ce.height;for(let Be=0;Be<we;Be++)t.texImage2D(n.TEXTURE_2D,Be,Ee,se,ve,0,$e,ae,null),se>>=1,ve>>=1}}else if(He.length>0){if(Se&&ct){let se=be(He[0]);t.texStorage2D(n.TEXTURE_2D,we,Ee,se.width,se.height)}for(let se=0,ve=He.length;se<ve;se++)le=He[se],Se?z&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,$e,ae,le):t.texImage2D(n.TEXTURE_2D,se,Ee,$e,ae,le);w.generateMipmaps=!1}else if(Se){if(ct){let se=be(Ce);t.texStorage2D(n.TEXTURE_2D,we,Ee,se.width,se.height)}z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,$e,ae,Ce)}else t.texImage2D(n.TEXTURE_2D,0,Ee,$e,ae,Ce);v(w)&&p(he),Ye.__version=de.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function ge(R,w,V){if(w.image.length!==6)return;let he=rt(R,w),Z=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+V);let de=i.get(Z);if(Z.version!==de.__version||he===!0){t.activeTexture(n.TEXTURE0+V);let Ye=Dt.getPrimaries(Dt.workingColorSpace),Ue=w.colorSpace===ds?null:Dt.getPrimaries(w.colorSpace),Oe=w.colorSpace===ds||Ye===Ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let yt=w.isCompressedTexture||w.image[0].isCompressedTexture,Ce=w.image[0]&&w.image[0].isDataTexture,$e=[];for(let ve=0;ve<6;ve++)!yt&&!Ce?$e[ve]=b(w.image[ve],!0,s.maxCubemapSize):$e[ve]=Ce?w.image[ve].image:w.image[ve],$e[ve]=Pe(w,$e[ve]);let ae=$e[0],Ee=r.convert(w.format,w.colorSpace),le=r.convert(w.type),He=I(w.internalFormat,Ee,le,w.colorSpace),Se=w.isVideoTexture!==!0,ct=de.__version===void 0||he===!0,z=Z.dataReady,we=O(w,ae);et(n.TEXTURE_CUBE_MAP,w);let se;if(yt){Se&&ct&&t.texStorage2D(n.TEXTURE_CUBE_MAP,we,He,ae.width,ae.height);for(let ve=0;ve<6;ve++){se=$e[ve].mipmaps;for(let Be=0;Be<se.length;Be++){let Ve=se[Be];w.format!==Ei?Ee!==null?Se?z&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Be,0,0,Ve.width,Ve.height,Ee,Ve.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Be,He,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Be,0,0,Ve.width,Ve.height,Ee,le,Ve.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Be,He,Ve.width,Ve.height,0,Ee,le,Ve.data)}}}else{if(se=w.mipmaps,Se&&ct){se.length>0&&we++;let ve=be($e[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,we,He,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(Ce){Se?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,$e[ve].width,$e[ve].height,Ee,le,$e[ve].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,He,$e[ve].width,$e[ve].height,0,Ee,le,$e[ve].data);for(let Be=0;Be<se.length;Be++){let gt=se[Be].image[ve].image;Se?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Be+1,0,0,gt.width,gt.height,Ee,le,gt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Be+1,He,gt.width,gt.height,0,Ee,le,gt.data)}}else{Se?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,Ee,le,$e[ve]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,He,Ee,le,$e[ve]);for(let Be=0;Be<se.length;Be++){let Ve=se[Be];Se?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Be+1,0,0,Ee,le,Ve.image[ve]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Be+1,He,Ee,le,Ve.image[ve])}}}v(w)&&p(n.TEXTURE_CUBE_MAP),de.__version=Z.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function De(R,w,V,he,Z,de){let Ye=r.convert(V.format,V.colorSpace),Ue=r.convert(V.type),Oe=I(V.internalFormat,Ye,Ue,V.colorSpace),yt=i.get(w),Ce=i.get(V);if(Ce.__renderTarget=w,!yt.__hasExternalTextures){let $e=Math.max(1,w.width>>de),ae=Math.max(1,w.height>>de);Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?t.texImage3D(Z,de,Oe,$e,ae,w.depth,0,Ye,Ue,null):t.texImage2D(Z,de,Oe,$e,ae,0,Ye,Ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),B(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,Z,Ce.__webglTexture,0,it(w)):(Z===n.TEXTURE_2D||Z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,he,Z,Ce.__webglTexture,de),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ne(R,w,V){if(n.bindRenderbuffer(n.RENDERBUFFER,R),w.depthBuffer){let he=w.depthTexture,Z=he&&he.isDepthTexture?he.type:null,de=M(w.stencilBuffer,Z),Ye=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ue=it(w);B(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ue,de,w.width,w.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ue,de,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,de,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ye,n.RENDERBUFFER,R)}else{let he=w.textures;for(let Z=0;Z<he.length;Z++){let de=he[Z],Ye=r.convert(de.format,de.colorSpace),Ue=r.convert(de.type),Oe=I(de.internalFormat,Ye,Ue,de.colorSpace),yt=it(w);V&&B(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,yt,Oe,w.width,w.height):B(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,yt,Oe,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Oe,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Qe(R,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let he=i.get(w.depthTexture);he.__renderTarget=w,(!he.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),te(w.depthTexture,0);let Z=he.__webglTexture,de=it(w);if(w.depthTexture.format===Zs)B(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Z,0,de):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Z,0);else if(w.depthTexture.format===js)B(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Z,0,de):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function tt(R){let w=i.get(R),V=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let he=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),he){let Z=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,he.removeEventListener("dispose",Z)};he.addEventListener("dispose",Z),w.__depthDisposeCallback=Z}w.__boundDepthTexture=he}if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Qe(w.__webglFramebuffer,R)}else if(V){w.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[he]),w.__webglDepthbuffer[he]===void 0)w.__webglDepthbuffer[he]=n.createRenderbuffer(),Ne(w.__webglDepthbuffer[he],R,!1);else{let Z=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=w.__webglDepthbuffer[he];n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,de)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),Ne(w.__webglDepthbuffer,R,!1);else{let he=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,Z)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ke(R,w,V){let he=i.get(R);w!==void 0&&De(he.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&tt(R)}function ne(R){let w=R.texture,V=i.get(R),he=i.get(w);R.addEventListener("dispose",N);let Z=R.textures,de=R.isWebGLCubeRenderTarget===!0,Ye=Z.length>1;if(Ye||(he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture()),he.__version=w.version,o.memory.textures++),de){V.__webglFramebuffer=[];for(let Ue=0;Ue<6;Ue++)if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer[Ue]=[];for(let Oe=0;Oe<w.mipmaps.length;Oe++)V.__webglFramebuffer[Ue][Oe]=n.createFramebuffer()}else V.__webglFramebuffer[Ue]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer=[];for(let Ue=0;Ue<w.mipmaps.length;Ue++)V.__webglFramebuffer[Ue]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(Ye)for(let Ue=0,Oe=Z.length;Ue<Oe;Ue++){let yt=i.get(Z[Ue]);yt.__webglTexture===void 0&&(yt.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&B(R)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Ue=0;Ue<Z.length;Ue++){let Oe=Z[Ue];V.__webglColorRenderbuffer[Ue]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[Ue]);let yt=r.convert(Oe.format,Oe.colorSpace),Ce=r.convert(Oe.type),$e=I(Oe.internalFormat,yt,Ce,Oe.colorSpace,R.isXRRenderTarget===!0),ae=it(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,ae,$e,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.RENDERBUFFER,V.__webglColorRenderbuffer[Ue])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),Ne(V.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(de){t.bindTexture(n.TEXTURE_CUBE_MAP,he.__webglTexture),et(n.TEXTURE_CUBE_MAP,w);for(let Ue=0;Ue<6;Ue++)if(w.mipmaps&&w.mipmaps.length>0)for(let Oe=0;Oe<w.mipmaps.length;Oe++)De(V.__webglFramebuffer[Ue][Oe],R,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Oe);else De(V.__webglFramebuffer[Ue],R,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0);v(w)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ye){for(let Ue=0,Oe=Z.length;Ue<Oe;Ue++){let yt=Z[Ue],Ce=i.get(yt);t.bindTexture(n.TEXTURE_2D,Ce.__webglTexture),et(n.TEXTURE_2D,yt),De(V.__webglFramebuffer,R,yt,n.COLOR_ATTACHMENT0+Ue,n.TEXTURE_2D,0),v(yt)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let Ue=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Ue=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ue,he.__webglTexture),et(Ue,w),w.mipmaps&&w.mipmaps.length>0)for(let Oe=0;Oe<w.mipmaps.length;Oe++)De(V.__webglFramebuffer[Oe],R,w,n.COLOR_ATTACHMENT0,Ue,Oe);else De(V.__webglFramebuffer,R,w,n.COLOR_ATTACHMENT0,Ue,0);v(w)&&p(Ue),t.unbindTexture()}R.depthBuffer&&tt(R)}function Me(R){let w=R.textures;for(let V=0,he=w.length;V<he;V++){let Z=w[V];if(v(Z)){let de=S(R),Ye=i.get(Z).__webglTexture;t.bindTexture(de,Ye),p(de),t.unbindTexture()}}}let ut=[],H=[];function At(R){if(R.samples>0){if(B(R)===!1){let w=R.textures,V=R.width,he=R.height,Z=n.COLOR_BUFFER_BIT,de=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ye=i.get(R),Ue=w.length>1;if(Ue)for(let Oe=0;Oe<w.length;Oe++)t.bindFramebuffer(n.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer);for(let Oe=0;Oe<w.length;Oe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Z|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Z|=n.STENCIL_BUFFER_BIT)),Ue){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ye.__webglColorRenderbuffer[Oe]);let yt=i.get(w[Oe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,yt,0)}n.blitFramebuffer(0,0,V,he,0,0,V,he,Z,n.NEAREST),c===!0&&(ut.length=0,H.length=0,ut.push(n.COLOR_ATTACHMENT0+Oe),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ut.push(de),H.push(de),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,H)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ut))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ue)for(let Oe=0;Oe<w.length;Oe++){t.bindFramebuffer(n.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.RENDERBUFFER,Ye.__webglColorRenderbuffer[Oe]);let yt=i.get(w[Oe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.TEXTURE_2D,yt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let w=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function it(R){return Math.min(s.maxSamples,R.samples)}function B(R){let w=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function pe(R){let w=o.render.frame;u.get(R)!==w&&(u.set(R,w),R.update())}function Pe(R,w){let V=R.colorSpace,he=R.format,Z=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==_i&&V!==ds&&(Dt.getTransfer(V)===qt?(he!==Ei||Z!==Wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),w}function be(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(h.width=R.naturalWidth||R.width,h.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(h.width=R.displayWidth,h.height=R.displayHeight):(h.width=R.width,h.height=R.height),h}this.allocateTextureUnit=X,this.resetTextureUnits=W,this.setTexture2D=te,this.setTexture2DArray=Q,this.setTexture3D=ue,this.setTextureCube=j,this.rebindTextures=Ke,this.setupRenderTarget=ne,this.updateRenderTargetMipmap=Me,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=De,this.useMultisampledRTT=B}function e0(n,e){function t(i,s=ds){let r,o=Dt.getTransfer(s);if(i===Wi)return n.UNSIGNED_BYTE;if(i===vc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===xc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===oh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===sh)return n.BYTE;if(i===rh)return n.SHORT;if(i===Jr)return n.UNSIGNED_SHORT;if(i===gc)return n.INT;if(i===Ps)return n.UNSIGNED_INT;if(i===Si)return n.FLOAT;if(i===Kr)return n.HALF_FLOAT;if(i===ah)return n.ALPHA;if(i===ch)return n.RGB;if(i===Ei)return n.RGBA;if(i===lh)return n.LUMINANCE;if(i===hh)return n.LUMINANCE_ALPHA;if(i===Zs)return n.DEPTH_COMPONENT;if(i===js)return n.DEPTH_STENCIL;if(i===dh)return n.RED;if(i===yc)return n.RED_INTEGER;if(i===uh)return n.RG;if(i===_c)return n.RG_INTEGER;if(i===bc)return n.RGBA_INTEGER;if(i===zo||i===Vo||i===Ho||i===Go)if(o===qt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===zo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===zo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Vo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ho)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===wc||i===Mc||i===Sc||i===Ec)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===wc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Mc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Sc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ec)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Tc||i===Ac||i===Cc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Tc||i===Ac)return o===qt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Cc)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Rc||i===Ic||i===Pc||i===Lc||i===kc||i===Dc||i===Uc||i===Nc||i===Fc||i===Oc||i===Bc||i===zc||i===Vc||i===Hc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Rc)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ic)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Pc)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Lc)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===kc)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Dc)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Uc)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Nc)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fc)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Oc)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Bc)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===zc)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Vc)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Hc)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wo||i===Gc||i===Wc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Wo)return o===qt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Gc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===fh||i===Xc||i===qc||i===$c)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Wo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Xc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===qc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$c)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===cr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var t0={type:"move"},Jo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(let b of e.hand.values()){let v=t.getJointPose(b,i),p=this._getHandJoint(h,b);v!==null&&(p.matrix.fromArray(v.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=v.radius),p.visible=v!==null}let u=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],f=u.position.distanceTo(d.position),m=.02,l=.005;h.inputState.pinching&&f>m+l?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&f<=m-l&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(t0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Cn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},n0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,i0=`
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

}`,Uh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new fi,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new pi({vertexShader:n0,fragmentShader:i0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Jt(new Di(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nh=class extends cs{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,h=null,u=null,d=null,f=null,m=null,l=null,b=new Uh,v=t.getContextAttributes(),p=null,S=null,I=[],M=[],O=new Pt,D=null,N=new An;N.viewport=new $t;let U=new An;U.viewport=new $t;let E=[N,U],_=new sc,F=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(fe){let ge=I[fe];return ge===void 0&&(ge=new Jo,I[fe]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(fe){let ge=I[fe];return ge===void 0&&(ge=new Jo,I[fe]=ge),ge.getGripSpace()},this.getHand=function(fe){let ge=I[fe];return ge===void 0&&(ge=new Jo,I[fe]=ge),ge.getHandSpace()};function X(fe){let ge=M.indexOf(fe.inputSource);if(ge===-1)return;let De=I[ge];De!==void 0&&(De.update(fe.inputSource,fe.frame,h||o),De.dispatchEvent({type:fe.type,data:fe.inputSource}))}function K(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",te);for(let fe=0;fe<I.length;fe++){let ge=M[fe];ge!==null&&(M[fe]=null,I[fe].disconnect(ge))}F=null,W=null,b.reset(),e.setRenderTarget(p),m=null,f=null,d=null,s=null,S=null,rt.stop(),i.isPresenting=!1,e.setPixelRatio(D),e.setSize(O.width,O.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(fe){r=fe,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(fe){a=fe,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(fe){h=fe},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d},this.getFrame=function(){return l},this.getSession=function(){return s},this.setSession=async function(fe){if(s=fe,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",K),s.addEventListener("inputsourceschange",te),v.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(O),s.renderState.layers===void 0){let ge={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,ge),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new bi(m.framebufferWidth,m.framebufferHeight,{format:Ei,type:Wi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let ge=null,De=null,Ne=null;v.depth&&(Ne=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=v.stencil?js:Zs,De=v.stencil?cr:Ps);let Qe={colorFormat:t.RGBA8,depthFormat:Ne,scaleFactor:r};d=new XRWebGLBinding(s,t),f=d.createProjectionLayer(Qe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new bi(f.textureWidth,f.textureHeight,{format:Ei,type:Wi,depthTexture:new Po(f.textureWidth,f.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await s.requestReferenceSpace(a),rt.setContext(s),rt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function te(fe){for(let ge=0;ge<fe.removed.length;ge++){let De=fe.removed[ge],Ne=M.indexOf(De);Ne>=0&&(M[Ne]=null,I[Ne].disconnect(De))}for(let ge=0;ge<fe.added.length;ge++){let De=fe.added[ge],Ne=M.indexOf(De);if(Ne===-1){for(let tt=0;tt<I.length;tt++)if(tt>=M.length){M.push(De),Ne=tt;break}else if(M[tt]===null){M[tt]=De,Ne=tt;break}if(Ne===-1)break}let Qe=I[Ne];Qe&&Qe.connect(De)}}let Q=new J,ue=new J;function j(fe,ge,De){Q.setFromMatrixPosition(ge.matrixWorld),ue.setFromMatrixPosition(De.matrixWorld);let Ne=Q.distanceTo(ue),Qe=ge.projectionMatrix.elements,tt=De.projectionMatrix.elements,Ke=Qe[14]/(Qe[10]-1),ne=Qe[14]/(Qe[10]+1),Me=(Qe[9]+1)/Qe[5],ut=(Qe[9]-1)/Qe[5],H=(Qe[8]-1)/Qe[0],At=(tt[8]+1)/tt[0],it=Ke*H,B=Ke*At,pe=Ne/(-H+At),Pe=pe*-H;if(ge.matrixWorld.decompose(fe.position,fe.quaternion,fe.scale),fe.translateX(Pe),fe.translateZ(pe),fe.matrixWorld.compose(fe.position,fe.quaternion,fe.scale),fe.matrixWorldInverse.copy(fe.matrixWorld).invert(),Qe[10]===-1)fe.projectionMatrix.copy(ge.projectionMatrix),fe.projectionMatrixInverse.copy(ge.projectionMatrixInverse);else{let be=Ke+pe,R=ne+pe,w=it-Pe,V=B+(Ne-Pe),he=Me*ne/R*be,Z=ut*ne/R*be;fe.projectionMatrix.makePerspective(w,V,he,Z,be,R),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert()}}function Te(fe,ge){ge===null?fe.matrixWorld.copy(fe.matrix):fe.matrixWorld.multiplyMatrices(ge.matrixWorld,fe.matrix),fe.matrixWorldInverse.copy(fe.matrixWorld).invert()}this.updateCamera=function(fe){if(s===null)return;let ge=fe.near,De=fe.far;b.texture!==null&&(b.depthNear>0&&(ge=b.depthNear),b.depthFar>0&&(De=b.depthFar)),_.near=U.near=N.near=ge,_.far=U.far=N.far=De,(F!==_.near||W!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),F=_.near,W=_.far),N.layers.mask=fe.layers.mask|2,U.layers.mask=fe.layers.mask|4,_.layers.mask=N.layers.mask|U.layers.mask;let Ne=fe.parent,Qe=_.cameras;Te(_,Ne);for(let tt=0;tt<Qe.length;tt++)Te(Qe[tt],Ne);Qe.length===2?j(_,N,U):_.projectionMatrix.copy(N.projectionMatrix),Re(fe,_,Ne)};function Re(fe,ge,De){De===null?fe.matrix.copy(ge.matrixWorld):(fe.matrix.copy(De.matrixWorld),fe.matrix.invert(),fe.matrix.multiply(ge.matrixWorld)),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.updateMatrixWorld(!0),fe.projectionMatrix.copy(ge.projectionMatrix),fe.projectionMatrixInverse.copy(ge.projectionMatrixInverse),fe.isPerspectiveCamera&&(fe.fov=Vr*2*Math.atan(1/fe.projectionMatrix.elements[5]),fe.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(fe){c=fe,f!==null&&(f.fixedFoveation=fe),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=fe)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(_)};let ke=null;function et(fe,ge){if(u=ge.getViewerPose(h||o),l=ge,u!==null){let De=u.views;m!==null&&(e.setRenderTargetFramebuffer(S,m.framebuffer),e.setRenderTarget(S));let Ne=!1;De.length!==_.cameras.length&&(_.cameras.length=0,Ne=!0);for(let tt=0;tt<De.length;tt++){let Ke=De[tt],ne=null;if(m!==null)ne=m.getViewport(Ke);else{let ut=d.getViewSubImage(f,Ke);ne=ut.viewport,tt===0&&(e.setRenderTargetTextures(S,ut.colorTexture,f.ignoreDepthValues?void 0:ut.depthStencilTexture),e.setRenderTarget(S))}let Me=E[tt];Me===void 0&&(Me=new An,Me.layers.enable(tt),Me.viewport=new $t,E[tt]=Me),Me.matrix.fromArray(Ke.transform.matrix),Me.matrix.decompose(Me.position,Me.quaternion,Me.scale),Me.projectionMatrix.fromArray(Ke.projectionMatrix),Me.projectionMatrixInverse.copy(Me.projectionMatrix).invert(),Me.viewport.set(ne.x,ne.y,ne.width,ne.height),tt===0&&(_.matrix.copy(Me.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),Ne===!0&&_.cameras.push(Me)}let Qe=s.enabledFeatures;if(Qe&&Qe.includes("depth-sensing")){let tt=d.getDepthInformation(De[0]);tt&&tt.isValid&&tt.texture&&b.init(e,tt,s.renderState)}}for(let De=0;De<I.length;De++){let Ne=M[De],Qe=I[De];Ne!==null&&Qe!==void 0&&Qe.update(Ne,ge,h||o)}ke&&ke(fe,ge),ge.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ge}),l=null}let rt=new Zu;rt.setAnimationLoop(et),this.setAnimationLoop=function(fe){ke=fe},this.dispose=function(){}}},fr=new Li,s0=new kt;function r0(n,e){function t(v,p){v.matrixAutoUpdate===!0&&v.updateMatrix(),p.value.copy(v.matrix)}function i(v,p){p.color.getRGB(v.fogColor.value,yh(n)),p.isFog?(v.fogNear.value=p.near,v.fogFar.value=p.far):p.isFogExp2&&(v.fogDensity.value=p.density)}function s(v,p,S,I,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(v,p):p.isMeshToonMaterial?(r(v,p),d(v,p)):p.isMeshPhongMaterial?(r(v,p),u(v,p)):p.isMeshStandardMaterial?(r(v,p),f(v,p),p.isMeshPhysicalMaterial&&m(v,p,M)):p.isMeshMatcapMaterial?(r(v,p),l(v,p)):p.isMeshDepthMaterial?r(v,p):p.isMeshDistanceMaterial?(r(v,p),b(v,p)):p.isMeshNormalMaterial?r(v,p):p.isLineBasicMaterial?(o(v,p),p.isLineDashedMaterial&&a(v,p)):p.isPointsMaterial?c(v,p,S,I):p.isSpriteMaterial?h(v,p):p.isShadowMaterial?(v.color.value.copy(p.color),v.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(v,p){v.opacity.value=p.opacity,p.color&&v.diffuse.value.copy(p.color),p.emissive&&v.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(v.map.value=p.map,t(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.bumpMap&&(v.bumpMap.value=p.bumpMap,t(p.bumpMap,v.bumpMapTransform),v.bumpScale.value=p.bumpScale,p.side===fn&&(v.bumpScale.value*=-1)),p.normalMap&&(v.normalMap.value=p.normalMap,t(p.normalMap,v.normalMapTransform),v.normalScale.value.copy(p.normalScale),p.side===fn&&v.normalScale.value.negate()),p.displacementMap&&(v.displacementMap.value=p.displacementMap,t(p.displacementMap,v.displacementMapTransform),v.displacementScale.value=p.displacementScale,v.displacementBias.value=p.displacementBias),p.emissiveMap&&(v.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,v.emissiveMapTransform)),p.specularMap&&(v.specularMap.value=p.specularMap,t(p.specularMap,v.specularMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest);let S=e.get(p),I=S.envMap,M=S.envMapRotation;I&&(v.envMap.value=I,fr.copy(M),fr.x*=-1,fr.y*=-1,fr.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(fr.y*=-1,fr.z*=-1),v.envMapRotation.value.setFromMatrix4(s0.makeRotationFromEuler(fr)),v.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=p.reflectivity,v.ior.value=p.ior,v.refractionRatio.value=p.refractionRatio),p.lightMap&&(v.lightMap.value=p.lightMap,v.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,v.lightMapTransform)),p.aoMap&&(v.aoMap.value=p.aoMap,v.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,v.aoMapTransform))}function o(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,p.map&&(v.map.value=p.map,t(p.map,v.mapTransform))}function a(v,p){v.dashSize.value=p.dashSize,v.totalSize.value=p.dashSize+p.gapSize,v.scale.value=p.scale}function c(v,p,S,I){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.size.value=p.size*S,v.scale.value=I*.5,p.map&&(v.map.value=p.map,t(p.map,v.uvTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function h(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.rotation.value=p.rotation,p.map&&(v.map.value=p.map,t(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function u(v,p){v.specular.value.copy(p.specular),v.shininess.value=Math.max(p.shininess,1e-4)}function d(v,p){p.gradientMap&&(v.gradientMap.value=p.gradientMap)}function f(v,p){v.metalness.value=p.metalness,p.metalnessMap&&(v.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,v.metalnessMapTransform)),v.roughness.value=p.roughness,p.roughnessMap&&(v.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,v.roughnessMapTransform)),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)}function m(v,p,S){v.ior.value=p.ior,p.sheen>0&&(v.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),v.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(v.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,v.sheenColorMapTransform)),p.sheenRoughnessMap&&(v.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,v.sheenRoughnessMapTransform))),p.clearcoat>0&&(v.clearcoat.value=p.clearcoat,v.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(v.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,v.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(v.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===fn&&v.clearcoatNormalScale.value.negate())),p.dispersion>0&&(v.dispersion.value=p.dispersion),p.iridescence>0&&(v.iridescence.value=p.iridescence,v.iridescenceIOR.value=p.iridescenceIOR,v.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(v.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,v.iridescenceMapTransform)),p.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),p.transmission>0&&(v.transmission.value=p.transmission,v.transmissionSamplerMap.value=S.texture,v.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(v.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,v.transmissionMapTransform)),v.thickness.value=p.thickness,p.thicknessMap&&(v.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=p.attenuationDistance,v.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(v.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(v.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=p.specularIntensity,v.specularColor.value.copy(p.specularColor),p.specularColorMap&&(v.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,v.specularColorMapTransform)),p.specularIntensityMap&&(v.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,v.specularIntensityMapTransform))}function l(v,p){p.matcap&&(v.matcap.value=p.matcap)}function b(v,p){let S=e.get(p).light;v.referencePosition.value.setFromMatrixPosition(S.matrixWorld),v.nearDistance.value=S.shadow.camera.near,v.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function o0(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,I){let M=I.program;i.uniformBlockBinding(S,M)}function h(S,I){let M=s[S.id];M===void 0&&(l(S),M=u(S),s[S.id]=M,S.addEventListener("dispose",v));let O=I.program;i.updateUBOMapping(S,O);let D=e.render.frame;r[S.id]!==D&&(f(S),r[S.id]=D)}function u(S){let I=d();S.__bindingPointIndex=I;let M=n.createBuffer(),O=S.__size,D=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,O,D),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,I,M),M}function d(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let I=s[S.id],M=S.uniforms,O=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,I);for(let D=0,N=M.length;D<N;D++){let U=Array.isArray(M[D])?M[D]:[M[D]];for(let E=0,_=U.length;E<_;E++){let F=U[E];if(m(F,D,E,O)===!0){let W=F.__offset,X=Array.isArray(F.value)?F.value:[F.value],K=0;for(let te=0;te<X.length;te++){let Q=X[te],ue=b(Q);typeof Q=="number"||typeof Q=="boolean"?(F.__data[0]=Q,n.bufferSubData(n.UNIFORM_BUFFER,W+K,F.__data)):Q.isMatrix3?(F.__data[0]=Q.elements[0],F.__data[1]=Q.elements[1],F.__data[2]=Q.elements[2],F.__data[3]=0,F.__data[4]=Q.elements[3],F.__data[5]=Q.elements[4],F.__data[6]=Q.elements[5],F.__data[7]=0,F.__data[8]=Q.elements[6],F.__data[9]=Q.elements[7],F.__data[10]=Q.elements[8],F.__data[11]=0):(Q.toArray(F.__data,K),K+=ue.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,W,F.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(S,I,M,O){let D=S.value,N=I+"_"+M;if(O[N]===void 0)return typeof D=="number"||typeof D=="boolean"?O[N]=D:O[N]=D.clone(),!0;{let U=O[N];if(typeof D=="number"||typeof D=="boolean"){if(U!==D)return O[N]=D,!0}else if(U.equals(D)===!1)return U.copy(D),!0}return!1}function l(S){let I=S.uniforms,M=0,O=16;for(let N=0,U=I.length;N<U;N++){let E=Array.isArray(I[N])?I[N]:[I[N]];for(let _=0,F=E.length;_<F;_++){let W=E[_],X=Array.isArray(W.value)?W.value:[W.value];for(let K=0,te=X.length;K<te;K++){let Q=X[K],ue=b(Q),j=M%O,Te=j%ue.boundary,Re=j+Te;M+=Te,Re!==0&&O-Re<ue.storage&&(M+=O-Re),W.__data=new Float32Array(ue.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=M,M+=ue.storage}}}let D=M%O;return D>0&&(M+=O-D),S.__size=M,S.__cache={},this}function b(S){let I={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(I.boundary=4,I.storage=4):S.isVector2?(I.boundary=8,I.storage=8):S.isVector3||S.isColor?(I.boundary=16,I.storage=12):S.isVector4?(I.boundary=16,I.storage=16):S.isMatrix3?(I.boundary=48,I.storage=48):S.isMatrix4?(I.boundary=64,I.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),I}function v(S){let I=S.target;I.removeEventListener("dispose",v);let M=o.indexOf(I.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[I.id]),delete s[I.id],delete r[I.id]}function p(){for(let S in s)n.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:c,update:h,dispose:p}}var to=class{constructor(e={}){let{canvas:t=_u(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let l=new Uint32Array(4),b=new Int32Array(4),v=null,p=null,S=[],I=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ln,this.toneMapping=mi,this.toneMappingExposure=1;let M=this,O=!1,D=0,N=0,U=null,E=-1,_=null,F=new $t,W=new $t,X=null,K=new _t(0),te=0,Q=t.width,ue=t.height,j=1,Te=null,Re=null,ke=new $t(0,0,Q,ue),et=new $t(0,0,Q,ue),rt=!1,fe=new Xr,ge=!1,De=!1,Ne=new kt,Qe=new kt,tt=new J,Ke=new $t,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function ut(){return U===null?j:1}let H=i;function At(T,Y){return t.getContext(T,Y)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${rc}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",Ve,!1),H===null){let Y="webgl2";if(H=At(Y,T),H===null)throw At(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let it,B,pe,Pe,be,R,w,V,he,Z,de,Ye,Ue,Oe,yt,Ce,$e,ae,Ee,le,He,Se,ct,z;function we(){it=new Mv(H),it.init(),Se=new e0(H,it),B=new vv(H,it,e,Se),pe=new jx(H,it),B.reverseDepthBuffer&&f&&pe.buffers.depth.setReversed(!0),Pe=new Tv(H),be=new Bx,R=new Qx(H,it,pe,be,B,Se,Pe),w=new yv(M),V=new wv(M),he=new kp(H),ct=new mv(H,he),Z=new Sv(H,he,Pe,ct),de=new Cv(H,Z,he,Pe),Ee=new Av(H,B,R),Ce=new xv(be),Ye=new Ox(M,w,V,it,B,ct,Ce),Ue=new r0(M,be),Oe=new Vx,yt=new $x(it),ae=new pv(M,w,V,pe,de,m,c),$e=new Jx(M,de,B),z=new o0(H,Pe,B,pe),le=new gv(H,it,Pe),He=new Ev(H,it,Pe),Pe.programs=Ye.programs,M.capabilities=B,M.extensions=it,M.properties=be,M.renderLists=Oe,M.shadowMap=$e,M.state=pe,M.info=Pe}we();let se=new Nh(M,H);this.xr=se,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let T=it.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=it.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(T){T!==void 0&&(j=T,this.setSize(Q,ue,!1))},this.getSize=function(T){return T.set(Q,ue)},this.setSize=function(T,Y,re=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Q=T,ue=Y,t.width=Math.floor(T*j),t.height=Math.floor(Y*j),re===!0&&(t.style.width=T+"px",t.style.height=Y+"px"),this.setViewport(0,0,T,Y)},this.getDrawingBufferSize=function(T){return T.set(Q*j,ue*j).floor()},this.setDrawingBufferSize=function(T,Y,re){Q=T,ue=Y,j=re,t.width=Math.floor(T*re),t.height=Math.floor(Y*re),this.setViewport(0,0,T,Y)},this.getCurrentViewport=function(T){return T.copy(F)},this.getViewport=function(T){return T.copy(ke)},this.setViewport=function(T,Y,re,y){T.isVector4?ke.set(T.x,T.y,T.z,T.w):ke.set(T,Y,re,y),pe.viewport(F.copy(ke).multiplyScalar(j).round())},this.getScissor=function(T){return T.copy(et)},this.setScissor=function(T,Y,re,y){T.isVector4?et.set(T.x,T.y,T.z,T.w):et.set(T,Y,re,y),pe.scissor(W.copy(et).multiplyScalar(j).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(T){pe.setScissorTest(rt=T)},this.setOpaqueSort=function(T){Te=T},this.setTransparentSort=function(T){Re=T},this.getClearColor=function(T){return T.copy(ae.getClearColor())},this.setClearColor=function(){ae.setClearColor.apply(ae,arguments)},this.getClearAlpha=function(){return ae.getClearAlpha()},this.setClearAlpha=function(){ae.setClearAlpha.apply(ae,arguments)},this.clear=function(T=!0,Y=!0,re=!0){let y=0;if(T){let A=!1;if(U!==null){let G=U.texture.format;A=G===bc||G===_c||G===yc}if(A){let G=U.texture.type,ce=G===Wi||G===Ps||G===Jr||G===cr||G===vc||G===xc,me=ae.getClearColor(),Ge=ae.getClearAlpha(),at=me.r,je=me.g,Ze=me.b;ce?(l[0]=at,l[1]=je,l[2]=Ze,l[3]=Ge,H.clearBufferuiv(H.COLOR,0,l)):(b[0]=at,b[1]=je,b[2]=Ze,b[3]=Ge,H.clearBufferiv(H.COLOR,0,b))}else y|=H.COLOR_BUFFER_BIT}Y&&(y|=H.DEPTH_BUFFER_BIT),re&&(y|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),ae.dispose(),Oe.dispose(),yt.dispose(),be.dispose(),w.dispose(),V.dispose(),de.dispose(),ct.dispose(),z.dispose(),Ye.dispose(),se.dispose(),se.removeEventListener("sessionstart",Yt),se.removeEventListener("sessionend",si),Mn.stop()};function ve(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function Be(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;let T=Pe.autoReset,Y=$e.enabled,re=$e.autoUpdate,y=$e.needsUpdate,A=$e.type;we(),Pe.autoReset=T,$e.enabled=Y,$e.autoUpdate=re,$e.needsUpdate=y,$e.type=A}function Ve(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function gt(T){let Y=T.target;Y.removeEventListener("dispose",gt),Ot(Y)}function Ot(T){Vt(T),be.remove(T)}function Vt(T){let Y=be.get(T).programs;Y!==void 0&&(Y.forEach(function(re){Ye.releaseProgram(re)}),T.isShaderMaterial&&Ye.releaseShaderCache(T))}this.renderBufferDirect=function(T,Y,re,y,A,G){Y===null&&(Y=ne);let ce=A.isMesh&&A.matrixWorld.determinant()<0,me=In(T,Y,re,y,A);pe.setMaterial(y,ce);let Ge=re.index,at=1;if(y.wireframe===!0){if(Ge=Z.getWireframeAttribute(re),Ge===void 0)return;at=2}let je=re.drawRange,Ze=re.attributes.position,Et=je.start*at,ht=(je.start+je.count)*at;G!==null&&(Et=Math.max(Et,G.start*at),ht=Math.min(ht,(G.start+G.count)*at)),Ge!==null?(Et=Math.max(Et,0),ht=Math.min(ht,Ge.count)):Ze!=null&&(Et=Math.max(Et,0),ht=Math.min(ht,Ze.count));let Zt=ht-Et;if(Zt<0||Zt===1/0)return;ct.setup(A,y,me,re,Ge);let It,bt=le;if(Ge!==null&&(It=he.get(Ge),bt=He,bt.setIndex(It)),A.isMesh)y.wireframe===!0?(pe.setLineWidth(y.wireframeLinewidth*ut()),bt.setMode(H.LINES)):bt.setMode(H.TRIANGLES);else if(A.isLine){let dt=y.linewidth;dt===void 0&&(dt=1),pe.setLineWidth(dt*ut()),A.isLineSegments?bt.setMode(H.LINES):A.isLineLoop?bt.setMode(H.LINE_LOOP):bt.setMode(H.LINE_STRIP)}else A.isPoints?bt.setMode(H.POINTS):A.isSprite&&bt.setMode(H.TRIANGLES);if(A.isBatchedMesh)if(A._multiDrawInstances!==null)bt.renderMultiDrawInstances(A._multiDrawStarts,A._multiDrawCounts,A._multiDrawCount,A._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))bt.renderMultiDraw(A._multiDrawStarts,A._multiDrawCounts,A._multiDrawCount);else{let dt=A._multiDrawStarts,Tt=A._multiDrawCounts,pt=A._multiDrawCount,Qt=Ge?he.get(Ge).bytesPerElement:1,Sn=be.get(y).currentProgram.getUniforms();for(let rn=0;rn<pt;rn++)Sn.setValue(H,"_gl_DrawID",rn),bt.render(dt[rn]/Qt,Tt[rn])}else if(A.isInstancedMesh)bt.renderInstances(Et,Zt,A.count);else if(re.isInstancedBufferGeometry){let dt=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Tt=Math.min(re.instanceCount,dt);bt.renderInstances(Et,Zt,Tt)}else bt.render(Et,Zt)};function xt(T,Y,re){T.transparent===!0&&T.side===Dn&&T.forceSinglePass===!1?(T.side=fn,T.needsUpdate=!0,$n(T,Y,re),T.side=ui,T.needsUpdate=!0,$n(T,Y,re),T.side=Dn):$n(T,Y,re)}this.compile=function(T,Y,re=null){re===null&&(re=T),p=yt.get(re),p.init(Y),I.push(p),re.traverseVisible(function(A){A.isLight&&A.layers.test(Y.layers)&&(p.pushLight(A),A.castShadow&&p.pushShadow(A))}),T!==re&&T.traverseVisible(function(A){A.isLight&&A.layers.test(Y.layers)&&(p.pushLight(A),A.castShadow&&p.pushShadow(A))}),p.setupLights();let y=new Set;return T.traverse(function(A){if(!(A.isMesh||A.isPoints||A.isLine||A.isSprite))return;let G=A.material;if(G)if(Array.isArray(G))for(let ce=0;ce<G.length;ce++){let me=G[ce];xt(me,re,A),y.add(me)}else xt(G,re,A),y.add(G)}),I.pop(),p=null,y},this.compileAsync=function(T,Y,re=null){let y=this.compile(T,Y,re);return new Promise(A=>{function G(){if(y.forEach(function(ce){be.get(ce).currentProgram.isReady()&&y.delete(ce)}),y.size===0){A(T);return}setTimeout(G,10)}it.get("KHR_parallel_shader_compile")!==null?G():setTimeout(G,10)})};let an=null;function pn(T){an&&an(T)}function Yt(){Mn.stop()}function si(){Mn.start()}let Mn=new Zu;Mn.setAnimationLoop(pn),typeof self<"u"&&Mn.setContext(self),this.setAnimationLoop=function(T){an=T,se.setAnimationLoop(T),T===null?Mn.stop():Mn.start()},se.addEventListener("sessionstart",Yt),se.addEventListener("sessionend",si),this.render=function(T,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(Y),Y=se.getCamera()),T.isScene===!0&&T.onBeforeRender(M,T,Y,U),p=yt.get(T,I.length),p.init(Y),I.push(p),Qe.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),fe.setFromProjectionMatrix(Qe),De=this.localClippingEnabled,ge=Ce.init(this.clippingPlanes,De),v=Oe.get(T,S.length),v.init(),S.push(v),se.enabled===!0&&se.isPresenting===!0){let G=M.xr.getDepthSensingMesh();G!==null&&cn(G,Y,-1/0,M.sortObjects)}cn(T,Y,0,M.sortObjects),v.finish(),M.sortObjects===!0&&v.sort(Te,Re),Me=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Me&&ae.addToRenderList(v,T),this.info.render.frame++,ge===!0&&Ce.beginShadows();let re=p.state.shadowsArray;$e.render(re,T,Y),ge===!0&&Ce.endShadows(),this.info.autoReset===!0&&this.info.reset();let y=v.opaque,A=v.transmissive;if(p.setupLights(),Y.isArrayCamera){let G=Y.cameras;if(A.length>0)for(let ce=0,me=G.length;ce<me;ce++){let Ge=G[ce];Rn(y,A,T,Ge)}Me&&ae.render(T);for(let ce=0,me=G.length;ce<me;ce++){let Ge=G[ce];jn(v,T,Ge,Ge.viewport)}}else A.length>0&&Rn(y,A,T,Y),Me&&ae.render(T),jn(v,T,Y);U!==null&&(R.updateMultisampleRenderTarget(U),R.updateRenderTargetMipmap(U)),T.isScene===!0&&T.onAfterRender(M,T,Y),ct.resetDefaultState(),E=-1,_=null,I.pop(),I.length>0?(p=I[I.length-1],ge===!0&&Ce.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?v=S[S.length-1]:v=null};function cn(T,Y,re,y){if(T.visible===!1)return;if(T.layers.test(Y.layers)){if(T.isGroup)re=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(Y);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||fe.intersectsSprite(T)){y&&Ke.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Qe);let ce=de.update(T),me=T.material;me.visible&&v.push(T,ce,me,re,Ke.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||fe.intersectsObject(T))){let ce=de.update(T),me=T.material;if(y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ke.copy(T.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),Ke.copy(ce.boundingSphere.center)),Ke.applyMatrix4(T.matrixWorld).applyMatrix4(Qe)),Array.isArray(me)){let Ge=ce.groups;for(let at=0,je=Ge.length;at<je;at++){let Ze=Ge[at],Et=me[Ze.materialIndex];Et&&Et.visible&&v.push(T,ce,Et,re,Ke.z,Ze)}}else me.visible&&v.push(T,ce,me,re,Ke.z,null)}}let G=T.children;for(let ce=0,me=G.length;ce<me;ce++)cn(G[ce],Y,re,y)}function jn(T,Y,re,y){let A=T.opaque,G=T.transmissive,ce=T.transparent;p.setupLightsView(re),ge===!0&&Ce.setGlobalState(M.clippingPlanes,re),y&&pe.viewport(F.copy(y)),A.length>0&&zn(A,Y,re),G.length>0&&zn(G,Y,re),ce.length>0&&zn(ce,Y,re),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Rn(T,Y,re,y){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[y.id]===void 0&&(p.state.transmissionRenderTarget[y.id]=new bi(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?Kr:Wi,minFilter:Is,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Dt.workingColorSpace}));let G=p.state.transmissionRenderTarget[y.id],ce=y.viewport||F;G.setSize(ce.z,ce.w);let me=M.getRenderTarget();M.setRenderTarget(G),M.getClearColor(K),te=M.getClearAlpha(),te<1&&M.setClearColor(16777215,.5),M.clear(),Me&&ae.render(re);let Ge=M.toneMapping;M.toneMapping=mi;let at=y.viewport;if(y.viewport!==void 0&&(y.viewport=void 0),p.setupLightsView(y),ge===!0&&Ce.setGlobalState(M.clippingPlanes,y),zn(T,re,y),R.updateMultisampleRenderTarget(G),R.updateRenderTargetMipmap(G),it.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let Ze=0,Et=Y.length;Ze<Et;Ze++){let ht=Y[Ze],Zt=ht.object,It=ht.geometry,bt=ht.material,dt=ht.group;if(bt.side===Dn&&Zt.layers.test(y.layers)){let Tt=bt.side;bt.side=fn,bt.needsUpdate=!0,Vn(Zt,re,y,It,bt,dt),bt.side=Tt,bt.needsUpdate=!0,je=!0}}je===!0&&(R.updateMultisampleRenderTarget(G),R.updateRenderTargetMipmap(G))}M.setRenderTarget(me),M.setClearColor(K,te),at!==void 0&&(y.viewport=at),M.toneMapping=Ge}function zn(T,Y,re){let y=Y.isScene===!0?Y.overrideMaterial:null;for(let A=0,G=T.length;A<G;A++){let ce=T[A],me=ce.object,Ge=ce.geometry,at=y===null?ce.material:y,je=ce.group;me.layers.test(re.layers)&&Vn(me,Y,re,Ge,at,je)}}function Vn(T,Y,re,y,A,G){T.onBeforeRender(M,Y,re,y,A,G),T.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),A.onBeforeRender(M,Y,re,y,T,G),A.transparent===!0&&A.side===Dn&&A.forceSinglePass===!1?(A.side=fn,A.needsUpdate=!0,M.renderBufferDirect(re,Y,y,A,T,G),A.side=ui,A.needsUpdate=!0,M.renderBufferDirect(re,Y,y,A,T,G),A.side=Dn):M.renderBufferDirect(re,Y,y,A,T,G),T.onAfterRender(M,Y,re,y,A,G)}function $n(T,Y,re){Y.isScene!==!0&&(Y=ne);let y=be.get(T),A=p.state.lights,G=p.state.shadowsArray,ce=A.state.version,me=Ye.getParameters(T,A.state,G,Y,re),Ge=Ye.getProgramCacheKey(me),at=y.programs;y.environment=T.isMeshStandardMaterial?Y.environment:null,y.fog=Y.fog,y.envMap=(T.isMeshStandardMaterial?V:w).get(T.envMap||y.environment),y.envMapRotation=y.environment!==null&&T.envMap===null?Y.environmentRotation:T.envMapRotation,at===void 0&&(T.addEventListener("dispose",gt),at=new Map,y.programs=at);let je=at.get(Ge);if(je!==void 0){if(y.currentProgram===je&&y.lightsStateVersion===ce)return sn(T,me),je}else me.uniforms=Ye.getUniforms(T),T.onBeforeCompile(me,M),je=Ye.acquireProgram(me,Ge),at.set(Ge,je),y.uniforms=me.uniforms;let Ze=y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ze.clippingPlanes=Ce.uniform),sn(T,me),y.needsLights=Ni(T),y.lightsStateVersion=ce,y.needsLights&&(Ze.ambientLightColor.value=A.state.ambient,Ze.lightProbe.value=A.state.probe,Ze.directionalLights.value=A.state.directional,Ze.directionalLightShadows.value=A.state.directionalShadow,Ze.spotLights.value=A.state.spot,Ze.spotLightShadows.value=A.state.spotShadow,Ze.rectAreaLights.value=A.state.rectArea,Ze.ltc_1.value=A.state.rectAreaLTC1,Ze.ltc_2.value=A.state.rectAreaLTC2,Ze.pointLights.value=A.state.point,Ze.pointLightShadows.value=A.state.pointShadow,Ze.hemisphereLights.value=A.state.hemi,Ze.directionalShadowMap.value=A.state.directionalShadowMap,Ze.directionalShadowMatrix.value=A.state.directionalShadowMatrix,Ze.spotShadowMap.value=A.state.spotShadowMap,Ze.spotLightMatrix.value=A.state.spotLightMatrix,Ze.spotLightMap.value=A.state.spotLightMap,Ze.pointShadowMap.value=A.state.pointShadowMap,Ze.pointShadowMatrix.value=A.state.pointShadowMatrix),y.currentProgram=je,y.uniformsList=null,je}function Ui(T){if(T.uniformsList===null){let Y=T.currentProgram.getUniforms();T.uniformsList=eo.seqWithValue(Y.seq,T.uniforms)}return T.uniformsList}function sn(T,Y){let re=be.get(T);re.outputColorSpace=Y.outputColorSpace,re.batching=Y.batching,re.batchingColor=Y.batchingColor,re.instancing=Y.instancing,re.instancingColor=Y.instancingColor,re.instancingMorph=Y.instancingMorph,re.skinning=Y.skinning,re.morphTargets=Y.morphTargets,re.morphNormals=Y.morphNormals,re.morphColors=Y.morphColors,re.morphTargetsCount=Y.morphTargetsCount,re.numClippingPlanes=Y.numClippingPlanes,re.numIntersection=Y.numClipIntersection,re.vertexAlphas=Y.vertexAlphas,re.vertexTangents=Y.vertexTangents,re.toneMapping=Y.toneMapping}function In(T,Y,re,y,A){Y.isScene!==!0&&(Y=ne),R.resetTextureUnits();let G=Y.fog,ce=y.isMeshStandardMaterial?Y.environment:null,me=U===null?M.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:_i,Ge=(y.isMeshStandardMaterial?V:w).get(y.envMap||ce),at=y.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,je=!!re.attributes.tangent&&(!!y.normalMap||y.anisotropy>0),Ze=!!re.morphAttributes.position,Et=!!re.morphAttributes.normal,ht=!!re.morphAttributes.color,Zt=mi;y.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Zt=M.toneMapping);let It=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,bt=It!==void 0?It.length:0,dt=be.get(y),Tt=p.state.lights;if(ge===!0&&(De===!0||T!==_)){let Gt=T===_&&y.id===E;Ce.setState(y,T,Gt)}let pt=!1;y.version===dt.__version?(dt.needsLights&&dt.lightsStateVersion!==Tt.state.version||dt.outputColorSpace!==me||A.isBatchedMesh&&dt.batching===!1||!A.isBatchedMesh&&dt.batching===!0||A.isBatchedMesh&&dt.batchingColor===!0&&A.colorTexture===null||A.isBatchedMesh&&dt.batchingColor===!1&&A.colorTexture!==null||A.isInstancedMesh&&dt.instancing===!1||!A.isInstancedMesh&&dt.instancing===!0||A.isSkinnedMesh&&dt.skinning===!1||!A.isSkinnedMesh&&dt.skinning===!0||A.isInstancedMesh&&dt.instancingColor===!0&&A.instanceColor===null||A.isInstancedMesh&&dt.instancingColor===!1&&A.instanceColor!==null||A.isInstancedMesh&&dt.instancingMorph===!0&&A.morphTexture===null||A.isInstancedMesh&&dt.instancingMorph===!1&&A.morphTexture!==null||dt.envMap!==Ge||y.fog===!0&&dt.fog!==G||dt.numClippingPlanes!==void 0&&(dt.numClippingPlanes!==Ce.numPlanes||dt.numIntersection!==Ce.numIntersection)||dt.vertexAlphas!==at||dt.vertexTangents!==je||dt.morphTargets!==Ze||dt.morphNormals!==Et||dt.morphColors!==ht||dt.toneMapping!==Zt||dt.morphTargetsCount!==bt)&&(pt=!0):(pt=!0,dt.__version=y.version);let Qt=dt.currentProgram;pt===!0&&(Qt=$n(y,Y,A));let Sn=!1,rn=!1,Ki=!1,Ut=Qt.getUniforms(),Nt=dt.uniforms;if(pe.useProgram(Qt.program)&&(Sn=!0,rn=!0,Ki=!0),y.id!==E&&(E=y.id,rn=!0),Sn||_!==T){pe.buffers.depth.getReversed()?(Ne.copy(T.projectionMatrix),wu(Ne),Mu(Ne),Ut.setValue(H,"projectionMatrix",Ne)):Ut.setValue(H,"projectionMatrix",T.projectionMatrix),Ut.setValue(H,"viewMatrix",T.matrixWorldInverse);let mn=Ut.map.cameraPosition;mn!==void 0&&mn.setValue(H,tt.setFromMatrixPosition(T.matrixWorld)),B.logarithmicDepthBuffer&&Ut.setValue(H,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(y.isMeshPhongMaterial||y.isMeshToonMaterial||y.isMeshLambertMaterial||y.isMeshBasicMaterial||y.isMeshStandardMaterial||y.isShaderMaterial)&&Ut.setValue(H,"isOrthographic",T.isOrthographicCamera===!0),_!==T&&(_=T,rn=!0,Ki=!0)}if(A.isSkinnedMesh){Ut.setOptional(H,A,"bindMatrix"),Ut.setOptional(H,A,"bindMatrixInverse");let Gt=A.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),Ut.setValue(H,"boneTexture",Gt.boneTexture,R))}A.isBatchedMesh&&(Ut.setOptional(H,A,"batchingTexture"),Ut.setValue(H,"batchingTexture",A._matricesTexture,R),Ut.setOptional(H,A,"batchingIdTexture"),Ut.setValue(H,"batchingIdTexture",A._indirectTexture,R),Ut.setOptional(H,A,"batchingColorTexture"),A._colorsTexture!==null&&Ut.setValue(H,"batchingColorTexture",A._colorsTexture,R));let ln=re.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&Ee.update(A,re,Qt),(rn||dt.receiveShadow!==A.receiveShadow)&&(dt.receiveShadow=A.receiveShadow,Ut.setValue(H,"receiveShadow",A.receiveShadow)),y.isMeshGouraudMaterial&&y.envMap!==null&&(Nt.envMap.value=Ge,Nt.flipEnvMap.value=Ge.isCubeTexture&&Ge.isRenderTargetTexture===!1?-1:1),y.isMeshStandardMaterial&&y.envMap===null&&Y.environment!==null&&(Nt.envMapIntensity.value=Y.environmentIntensity),rn&&(Ut.setValue(H,"toneMappingExposure",M.toneMappingExposure),dt.needsLights&&Qn(Nt,Ki),G&&y.fog===!0&&Ue.refreshFogUniforms(Nt,G),Ue.refreshMaterialUniforms(Nt,y,j,ue,p.state.transmissionRenderTarget[T.id]),eo.upload(H,Ui(dt),Nt,R)),y.isShaderMaterial&&y.uniformsNeedUpdate===!0&&(eo.upload(H,Ui(dt),Nt,R),y.uniformsNeedUpdate=!1),y.isSpriteMaterial&&Ut.setValue(H,"center",A.center),Ut.setValue(H,"modelViewMatrix",A.modelViewMatrix),Ut.setValue(H,"normalMatrix",A.normalMatrix),Ut.setValue(H,"modelMatrix",A.matrixWorld),y.isShaderMaterial||y.isRawShaderMaterial){let Gt=y.uniformsGroups;for(let mn=0,gi=Gt.length;mn<gi;mn++){let Hn=Gt[mn];z.update(Hn,Qt),z.bind(Hn,Qt)}}return Qt}function Qn(T,Y){T.ambientLightColor.needsUpdate=Y,T.lightProbe.needsUpdate=Y,T.directionalLights.needsUpdate=Y,T.directionalLightShadows.needsUpdate=Y,T.pointLights.needsUpdate=Y,T.pointLightShadows.needsUpdate=Y,T.spotLights.needsUpdate=Y,T.spotLightShadows.needsUpdate=Y,T.rectAreaLights.needsUpdate=Y,T.hemisphereLights.needsUpdate=Y}function Ni(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(T,Y,re){be.get(T.texture).__webglTexture=Y,be.get(T.depthTexture).__webglTexture=re;let y=be.get(T);y.__hasExternalTextures=!0,y.__autoAllocateDepthBuffer=re===void 0,y.__autoAllocateDepthBuffer||it.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,Y){let re=be.get(T);re.__webglFramebuffer=Y,re.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(T,Y=0,re=0){U=T,D=Y,N=re;let y=!0,A=null,G=!1,ce=!1;if(T){let Ge=be.get(T);if(Ge.__useDefaultFramebuffer!==void 0)pe.bindFramebuffer(H.FRAMEBUFFER,null),y=!1;else if(Ge.__webglFramebuffer===void 0)R.setupRenderTarget(T);else if(Ge.__hasExternalTextures)R.rebindTextures(T,be.get(T.texture).__webglTexture,be.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ze=T.depthTexture;if(Ge.__boundDepthTexture!==Ze){if(Ze!==null&&be.has(Ze)&&(T.width!==Ze.image.width||T.height!==Ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(T)}}let at=T.texture;(at.isData3DTexture||at.isDataArrayTexture||at.isCompressedArrayTexture)&&(ce=!0);let je=be.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(je[Y])?A=je[Y][re]:A=je[Y],G=!0):T.samples>0&&R.useMultisampledRTT(T)===!1?A=be.get(T).__webglMultisampledFramebuffer:Array.isArray(je)?A=je[re]:A=je,F.copy(T.viewport),W.copy(T.scissor),X=T.scissorTest}else F.copy(ke).multiplyScalar(j).floor(),W.copy(et).multiplyScalar(j).floor(),X=rt;if(pe.bindFramebuffer(H.FRAMEBUFFER,A)&&y&&pe.drawBuffers(T,A),pe.viewport(F),pe.scissor(W),pe.setScissorTest(X),G){let Ge=be.get(T.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ge.__webglTexture,re)}else if(ce){let Ge=be.get(T.texture),at=Y||0;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ge.__webglTexture,re||0,at)}E=-1},this.readRenderTargetPixels=function(T,Y,re,y,A,G,ce){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let me=be.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ce!==void 0&&(me=me[ce]),me){pe.bindFramebuffer(H.FRAMEBUFFER,me);try{let Ge=T.texture,at=Ge.format,je=Ge.type;if(!B.textureFormatReadable(at)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!B.textureTypeReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=T.width-y&&re>=0&&re<=T.height-A&&H.readPixels(Y,re,y,A,Se.convert(at),Se.convert(je),G)}finally{let Ge=U!==null?be.get(U).__webglFramebuffer:null;pe.bindFramebuffer(H.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(T,Y,re,y,A,G,ce){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=be.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ce!==void 0&&(me=me[ce]),me){let Ge=T.texture,at=Ge.format,je=Ge.type;if(!B.textureFormatReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!B.textureTypeReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=T.width-y&&re>=0&&re<=T.height-A){pe.bindFramebuffer(H.FRAMEBUFFER,me);let Ze=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Ze),H.bufferData(H.PIXEL_PACK_BUFFER,G.byteLength,H.STREAM_READ),H.readPixels(Y,re,y,A,Se.convert(at),Se.convert(je),0);let Et=U!==null?be.get(U).__webglFramebuffer:null;pe.bindFramebuffer(H.FRAMEBUFFER,Et);let ht=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await bu(H,ht,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Ze),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,G),H.deleteBuffer(Ze),H.deleteSync(ht),G}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,Y=null,re=0){T.isTexture!==!0&&(hr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,T=arguments[1]);let y=Math.pow(2,-re),A=Math.floor(T.image.width*y),G=Math.floor(T.image.height*y),ce=Y!==null?Y.x:0,me=Y!==null?Y.y:0;R.setTexture2D(T,0),H.copyTexSubImage2D(H.TEXTURE_2D,re,0,0,ce,me,A,G),pe.unbindTexture()};let Ji=H.createFramebuffer(),Fi=H.createFramebuffer();this.copyTextureToTexture=function(T,Y,re=null,y=null,A=0,G=null){T.isTexture!==!0&&(hr("WebGLRenderer: copyTextureToTexture function signature has changed."),y=arguments[0]||null,T=arguments[1],Y=arguments[2],G=arguments[3]||0,re=null),G===null&&(A!==0?(hr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),G=A,A=0):G=0);let ce,me,Ge,at,je,Ze,Et,ht,Zt,It=T.isCompressedTexture?T.mipmaps[G]:T.image;if(re!==null)ce=re.max.x-re.min.x,me=re.max.y-re.min.y,Ge=re.isBox3?re.max.z-re.min.z:1,at=re.min.x,je=re.min.y,Ze=re.isBox3?re.min.z:0;else{let ln=Math.pow(2,-A);ce=Math.floor(It.width*ln),me=Math.floor(It.height*ln),T.isDataArrayTexture?Ge=It.depth:T.isData3DTexture?Ge=Math.floor(It.depth*ln):Ge=1,at=0,je=0,Ze=0}y!==null?(Et=y.x,ht=y.y,Zt=y.z):(Et=0,ht=0,Zt=0);let bt=Se.convert(Y.format),dt=Se.convert(Y.type),Tt;Y.isData3DTexture?(R.setTexture3D(Y,0),Tt=H.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(R.setTexture2DArray(Y,0),Tt=H.TEXTURE_2D_ARRAY):(R.setTexture2D(Y,0),Tt=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,Y.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,Y.unpackAlignment);let pt=H.getParameter(H.UNPACK_ROW_LENGTH),Qt=H.getParameter(H.UNPACK_IMAGE_HEIGHT),Sn=H.getParameter(H.UNPACK_SKIP_PIXELS),rn=H.getParameter(H.UNPACK_SKIP_ROWS),Ki=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,It.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,It.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,at),H.pixelStorei(H.UNPACK_SKIP_ROWS,je),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Ze);let Ut=T.isDataArrayTexture||T.isData3DTexture,Nt=Y.isDataArrayTexture||Y.isData3DTexture;if(T.isDepthTexture){let ln=be.get(T),Gt=be.get(Y),mn=be.get(ln.__renderTarget),gi=be.get(Gt.__renderTarget);pe.bindFramebuffer(H.READ_FRAMEBUFFER,mn.__webglFramebuffer),pe.bindFramebuffer(H.DRAW_FRAMEBUFFER,gi.__webglFramebuffer);for(let Hn=0;Hn<Ge;Hn++)Ut&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,be.get(T).__webglTexture,A,Ze+Hn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,be.get(Y).__webglTexture,G,Zt+Hn)),H.blitFramebuffer(at,je,ce,me,Et,ht,ce,me,H.DEPTH_BUFFER_BIT,H.NEAREST);pe.bindFramebuffer(H.READ_FRAMEBUFFER,null),pe.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(A!==0||T.isRenderTargetTexture||be.has(T)){let ln=be.get(T),Gt=be.get(Y);pe.bindFramebuffer(H.READ_FRAMEBUFFER,Ji),pe.bindFramebuffer(H.DRAW_FRAMEBUFFER,Fi);for(let mn=0;mn<Ge;mn++)Ut?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ln.__webglTexture,A,Ze+mn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ln.__webglTexture,A),Nt?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Gt.__webglTexture,G,Zt+mn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Gt.__webglTexture,G),A!==0?H.blitFramebuffer(at,je,ce,me,Et,ht,ce,me,H.COLOR_BUFFER_BIT,H.NEAREST):Nt?H.copyTexSubImage3D(Tt,G,Et,ht,Zt+mn,at,je,ce,me):H.copyTexSubImage2D(Tt,G,Et,ht,at,je,ce,me);pe.bindFramebuffer(H.READ_FRAMEBUFFER,null),pe.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Nt?T.isDataTexture||T.isData3DTexture?H.texSubImage3D(Tt,G,Et,ht,Zt,ce,me,Ge,bt,dt,It.data):Y.isCompressedArrayTexture?H.compressedTexSubImage3D(Tt,G,Et,ht,Zt,ce,me,Ge,bt,It.data):H.texSubImage3D(Tt,G,Et,ht,Zt,ce,me,Ge,bt,dt,It):T.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,G,Et,ht,ce,me,bt,dt,It.data):T.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,G,Et,ht,It.width,It.height,bt,It.data):H.texSubImage2D(H.TEXTURE_2D,G,Et,ht,ce,me,bt,dt,It);H.pixelStorei(H.UNPACK_ROW_LENGTH,pt),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Qt),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Sn),H.pixelStorei(H.UNPACK_SKIP_ROWS,rn),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Ki),G===0&&Y.generateMipmaps&&H.generateMipmap(Tt),pe.unbindTexture()},this.copyTextureToTexture3D=function(T,Y,re=null,y=null,A=0){return T.isTexture!==!0&&(hr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),re=arguments[0]||null,y=arguments[1]||null,T=arguments[2],Y=arguments[3],A=arguments[4]||0),hr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,Y,re,y,A)},this.initRenderTarget=function(T){be.get(T).__webglFramebuffer===void 0&&R.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?R.setTextureCube(T,0):T.isData3DTexture?R.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?R.setTexture2DArray(T,0):R.setTexture2D(T,0),pe.unbindTexture()},this.resetState=function(){D=0,N=0,U=null,pe.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Dt._getUnpackColorSpace()}};var ef=new xn,Qc=new J,Xi=class extends No{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new en(e,3)),this.setAttribute("uv",new en(t,2))}applyMatrix4(e){let t=this.attributes.instanceStart,i=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),i.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let i=new Rs(t,6,1);return this.setAttribute("instanceStart",new ki(i,3,0)),this.setAttribute("instanceEnd",new ki(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let i=new Rs(t,6,1);return this.setAttribute("instanceColorStart",new ki(i,3,0)),this.setAttribute("instanceColorEnd",new ki(i,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new Lo(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xn);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),ef.setFromBufferAttribute(t),this.boundingBox.union(ef))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Qc.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Qc)),Qc.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Qc));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}};qe.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Pt(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Jn.line={uniforms:Yo.merge([qe.common,qe.fog,qe.line]),vertexShader:`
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
		`};var ks=class extends pi{constructor(e){super({type:"LineMaterial",uniforms:Yo.clone(Jn.line.uniforms),vertexShader:Jn.line.vertexShader,fragmentShader:Jn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var Oh=new $t,tf=new J,nf=new J,Un=new $t,Nn=new $t,qi=new $t,Bh=new J,zh=new kt,Fn=new Fo,sf=new J,el=new xn,tl=new Pi,$i=new $t,Yi,gr;function rf(n,e,t){return $i.set(0,0,-e,1).applyMatrix4(n.projectionMatrix),$i.multiplyScalar(1/$i.w),$i.x=gr/t.width,$i.y=gr/t.height,$i.applyMatrix4(n.projectionMatrixInverse),$i.multiplyScalar(1/$i.w),Math.abs(Math.max($i.x,$i.y))}function a0(n,e){let t=n.matrixWorld,i=n.geometry,s=i.attributes.instanceStart,r=i.attributes.instanceEnd,o=Math.min(i.instanceCount,s.count);for(let a=0,c=o;a<c;a++){Fn.start.fromBufferAttribute(s,a),Fn.end.fromBufferAttribute(r,a),Fn.applyMatrix4(t);let h=new J,u=new J;Yi.distanceSqToSegment(Fn.start,Fn.end,u,h),u.distanceTo(h)<gr*.5&&e.push({point:u,pointOnLine:h,distance:Yi.origin.distanceTo(u),object:n,face:null,faceIndex:a,uv:null,uv1:null})}}function c0(n,e,t){let i=e.projectionMatrix,r=n.material.resolution,o=n.matrixWorld,a=n.geometry,c=a.attributes.instanceStart,h=a.attributes.instanceEnd,u=Math.min(a.instanceCount,c.count),d=-e.near;Yi.at(1,qi),qi.w=1,qi.applyMatrix4(e.matrixWorldInverse),qi.applyMatrix4(i),qi.multiplyScalar(1/qi.w),qi.x*=r.x/2,qi.y*=r.y/2,qi.z=0,Bh.copy(qi),zh.multiplyMatrices(e.matrixWorldInverse,o);for(let f=0,m=u;f<m;f++){if(Un.fromBufferAttribute(c,f),Nn.fromBufferAttribute(h,f),Un.w=1,Nn.w=1,Un.applyMatrix4(zh),Nn.applyMatrix4(zh),Un.z>d&&Nn.z>d)continue;if(Un.z>d){let I=Un.z-Nn.z,M=(Un.z-d)/I;Un.lerp(Nn,M)}else if(Nn.z>d){let I=Nn.z-Un.z,M=(Nn.z-d)/I;Nn.lerp(Un,M)}Un.applyMatrix4(i),Nn.applyMatrix4(i),Un.multiplyScalar(1/Un.w),Nn.multiplyScalar(1/Nn.w),Un.x*=r.x/2,Un.y*=r.y/2,Nn.x*=r.x/2,Nn.y*=r.y/2,Fn.start.copy(Un),Fn.start.z=0,Fn.end.copy(Nn),Fn.end.z=0;let b=Fn.closestPointToPointParameter(Bh,!0);Fn.at(b,sf);let v=vh.lerp(Un.z,Nn.z,b),p=v>=-1&&v<=1,S=Bh.distanceTo(sf)<gr*.5;if(p&&S){Fn.start.fromBufferAttribute(c,f),Fn.end.fromBufferAttribute(h,f),Fn.start.applyMatrix4(o),Fn.end.applyMatrix4(o);let I=new J,M=new J;Yi.distanceSqToSegment(Fn.start,Fn.end,M,I),t.push({point:M,pointOnLine:I,distance:Yi.origin.distanceTo(M),object:n,face:null,faceIndex:f,uv:null,uv1:null})}}}var us=class extends Jt{constructor(e=new Xi,t=new ks({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,i=e.attributes.instanceEnd,s=new Float32Array(2*t.count);for(let o=0,a=0,c=t.count;o<c;o++,a+=2)tf.fromBufferAttribute(t,o),nf.fromBufferAttribute(i,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+tf.distanceTo(nf);let r=new Rs(s,2,1);return e.setAttribute("instanceDistanceStart",new ki(r,1,0)),e.setAttribute("instanceDistanceEnd",new ki(r,1,1)),this}raycast(e,t){let i=this.material.worldUnits,s=e.camera;s===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;Yi=e.ray;let o=this.matrixWorld,a=this.geometry,c=this.material;gr=c.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),tl.copy(a.boundingSphere).applyMatrix4(o);let h;if(i)h=gr*.5;else{let d=Math.max(s.near,tl.distanceToPoint(Yi.origin));h=rf(s,d,c.resolution)}if(tl.radius+=h,Yi.intersectsSphere(tl)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),el.copy(a.boundingBox).applyMatrix4(o);let u;if(i)u=gr*.5;else{let d=Math.max(s.near,el.distanceToPoint(Yi.origin));u=rf(s,d,c.resolution)}el.expandByScalar(u),Yi.intersectsBox(el)!==!1&&(i?a0(this,t):c0(this,s,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(Oh),this.material.uniforms.resolution.value.set(Oh.z,Oh.w))}};var lf=180/Math.PI,vr=1e-4,of=n=>n.kind==="face"&&(n.type==="c"||n.type==="k"||n.type==="t")||n.kind==="edge"&&n.type==="c"?{o:n.o,d:n.d}:null,Hh=n=>n.kind==="point"?n.p:n.kind==="face"&&n.type==="s"||n.kind==="edge"&&n.type==="c"?n.o:null,jo=n=>n.kind==="face"&&(n.type==="c"||n.type==="s")||n.kind==="edge"&&n.type==="c"?n.r:n.kind==="point"?0:null,af=n=>n.kind==="face"&&n.type==="p"?{o:n.o,n:n.n}:null,cf=n=>n.kind==="edge"&&n.type==="l"?{o:n.a,d:n.b.clone().sub(n.a).normalize()}:null;function il(n,e){let t=n.o.clone().sub(e.o),i=new J().crossVectors(n.d,e.d),s=i.length();return s<vr?t.sub(n.d.clone().multiplyScalar(t.dot(n.d))).length():Math.abs(t.dot(i))/s}var l0=(n,e)=>{let t=n.clone().sub(e.o);return t.sub(e.d.clone().multiplyScalar(t.dot(e.d))).length()},nl=(n,e)=>Math.acos(Math.min(1,Math.abs(n.dot(e))))*lf;function Gh(n,e,t){let i=1/0,s=-1/0,r=n.pts;if(!r||!r.length){let a=(Hh(n)||t).clone().sub(t).dot(e);return[a,a]}for(let o=0;o<r.length;o+=3){let a=(r[o]-t.x)*e.x+(r[o+1]-t.y)*e.y+(r[o+2]-t.z)*e.z;a<i&&(i=a),a>s&&(s=a)}return[i,s]}function hf(n,e){let t=n.length/3,i=e.length/3,s=Math.max(1,Math.ceil(Math.sqrt(t*i/4e6))),r=1/0,o=0,a=0;for(let u=0;u<t;u+=s){let d=n[3*u],f=n[3*u+1],m=n[3*u+2];for(let l=0;l<i;l+=s){let b=e[3*l]-d,v=e[3*l+1]-f,p=e[3*l+2]-m,S=b*b+v*v+p*p;S<r&&(r=S,o=u,a=l)}}let c=new J(n[3*o],n[3*o+1],n[3*o+2]),h=new J(e[3*a],e[3*a+1],e[3*a+2]);return{d:Math.sqrt(r),p:c,q:h,approx:s>1}}var h0={p:"Plane",c:"Cylinder",k:"Cone",s:"Sphere",t:"Torus",o:"Surface",l:"Line",a:"Arc"};function Qo(n){if(n.kind==="part")return"Part";if(n.kind==="point")return"Point";if(n.kind==="edge")return n.type==="c"?Math.abs(n.length-2*Math.PI*n.r)<.001*n.r?"Circle":"Arc":n.type==="l"?"Line":"Edge";let e=h0[n.type]||"Face";return(n.type==="c"||n.type==="k"||n.type==="s")&&n.inner?e+" (hole)":e}function d0(n){let e=[];if(n.kind==="part")return n.volume&&e.push(["Volume",n.volume,"\xB3"]),n.area&&e.push(["Surface area",n.area,"\xB2"]),n.size&&e.push(["Size",n.size.map(t=>t.toFixed(2)).join(" \xD7 "),""]),e;if(n.kind==="point")return[["x",n.p.x,""],["y",n.p.y,""],["z",n.p.z,""]];if(n.kind==="edge"){if(n.type==="c"){let t=Math.abs(n.length-2*Math.PI*n.r)<.001*n.r;e.push(["Diameter",2*n.r],["Radius",n.r]),t||e.push(["Arc length",n.length])}else e.push(["Length",n.length]);return e}if(n.type==="c"&&e.push(["Diameter",2*n.r]),n.type==="s"&&e.push(["Diameter",2*n.r]),n.type==="k"&&e.push(["Half-angle",n.half*lf,"\xB0"]),n.type==="t"&&e.push(["Major radius",n.R],["Minor radius",n.r]),e.push(["Area",n.area,"\xB2"]),n.type==="c"&&n.pts){let[t,i]=Gh(n,n.d,n.o);e.push(["Length along axis",i-t])}return e}function u0(n,e,t,i){let s=il(t,i),r=jo(n),o=jo(e),a,c=s+r+o;s>=r+o?a=s-r-o:s<=Math.abs(r-o)?a=Math.abs(r-o)-s:a=0;let[h,u]=Gh(n,t.d,t.o),[d,f]=Gh(e,t.d,t.o),m=Math.max(0,d-u,h-f),l=Math.max(Math.abs(f-h),Math.abs(u-d)),b=[["Centre distance",s]];return m>1e-6&&b.push(["Axial gap",m]),b.unshift(["Minimum distance",Math.hypot(a,m)]),b.push(["Maximum distance",Math.hypot(c,l)]),b}function f0(n,e){let t=af(n),i=af(e),s=of(n),r=of(e),o=cf(n),a=cf(e),c=Hh(n),h=Hh(e);if(t&&i)return Math.abs(t.n.dot(i.n))>1-vr?[["Distance",Math.abs(i.o.clone().sub(t.o).dot(t.n))]]:[["Angle",nl(t.n,i.n),"\xB0"],...Ko(n,e)];let u=t||i,d=t?r||a:s||o,f=t?e:n;if(u&&d){let v=Math.abs(d.d.dot(u.n));if(v<vr){let p=Math.abs(d.o.clone().sub(u.o).dot(u.n)),S=jo(f);return S?[["Minimum distance",Math.max(0,p-S)],["Centre distance",p],["Maximum distance",p+S]]:[["Distance",p]]}return v>1-vr&&f.kind==="edge"&&f.type==="c"?[["Distance",Math.abs(f.o.clone().sub(u.o).dot(u.n))]]:[["Angle",90-nl(d.d,u.n),"\xB0"],...Ko(n,e)]}if(s&&r)return Math.abs(s.d.dot(r.d))>1-vr?u0(n,e,s,r):[["Angle between axes",nl(s.d,r.d),"\xB0"],["Axis distance",il(s,r)],...Ko(n,e)];let m=v=>v.kind==="point"?v.p:null,l=m(n),b=m(e);if(l&&(r||a)||b&&(s||o)){let v=l||b,p=l?r||a:s||o,S=l?e:n,I=l0(v,p),M=jo(S);return M?[["Minimum distance",Math.abs(I-M)],["Distance to axis",I],["Maximum distance",I+M]]:[["Distance",I]]}if(l&&i||b&&t){let v=l||b,p=t||i;return[["Distance",Math.abs(v.clone().sub(p.o).dot(p.n))]]}if(o&&a)return Math.abs(o.d.dot(a.d))>1-vr?[["Distance",il(o,a)]]:[["Angle",nl(o.d,a.d),"\xB0"],...Ko(n,e)];if(o&&r||a&&s){let v=o||a,p=s||r;if(Math.abs(v.d.dot(p.d))>1-vr){let S=s?n:e,I=il(v,p);return[["Minimum distance",Math.max(0,I-jo(S))],["Distance to axis",I]]}}if(c&&h){let v=[["Centre distance",c.distanceTo(h)]],p=h.clone().sub(c);return v.push(["\u0394x",p.x],["\u0394y",p.y],["\u0394z",p.z]),v}return Ko(n,e)}function Ko(n,e){if(!n.pts||!e.pts)return[];let t=hf(n.pts,e.pts),i=t.q.clone().sub(t.p);return[["Minimum distance"+(t.approx?" (approx.)":""),t.d],["\u0394x",i.x],["\u0394y",i.y],["\u0394z",i.z]]}function Wh(n){if(!n.length)return{rows:[]};if(n.length===1)return{rows:d0(n[0])};if(n.length===2){let s=f0(n[0],n[1]),r=null,[o,a]=n;if(o.kind==="point"&&a.kind==="point"){r=[o.p,a.p];let c=a.p.clone().sub(o.p);return{rows:[["Distance",c.length()],["\u0394x",c.x],["\u0394y",c.y],["\u0394z",c.z]],line:r}}if(s.some(c=>/^Minimum/.test(c[0]))&&o.pts&&a.pts){let c=hf(o.pts,a.pts);c.d>1e-6&&(r=[c.p,c.q])}return{rows:s,line:r}}let e=n.filter(s=>s.kind==="face"),t=n.filter(s=>s.kind==="edge"),i=[];return e.length&&i.push([`Total area (${e.length} faces)`,e.reduce((s,r)=>s+r.area,0),"\xB2"]),t.length&&i.push([`Total length (${t.length} edges)`,t.reduce((s,r)=>s+r.length,0)]),{rows:i}}function df(n,e){let t=0,i=0,s=[1/0,1/0,1/0],r=[-1/0,-1/0,-1/0];for(let o=0;o<n.length;o+=3)for(let a=0;a<3;a++)s[a]=Math.min(s[a],n[o+a]),r[a]=Math.max(r[a],n[o+a]);for(let o=0;o<e.length;o+=3){let a=e[o]*3,c=e[o+1]*3,h=e[o+2]*3,u=n[a],d=n[a+1],f=n[a+2],m=n[c],l=n[c+1],b=n[c+2],v=n[h],p=n[h+1],S=n[h+2];t+=(u*(l*S-b*p)-d*(m*S-b*v)+f*(m*p-l*v))/6;let I=m-u,M=l-d,O=b-f,D=v-u,N=p-d,U=S-f;i+=Math.hypot(M*U-O*N,O*D-I*U,I*N-M*D)/2}return{volume:Math.abs(t),area:i,size:[0,1,2].map(o=>r[o]-s[o])}}var lt=J,xr=Math.PI,sl=30*xr/180;function p0(n,e){let t=n.length/3,i=new Int32Array(n.buffer,n.byteOffset,n.length),s=16;for(;s<t*2;)s*=2;let r=new Int32Array(s).fill(-1),o=new Uint32Array(t),a=0;for(let c=0;c<t;c++){let h=i[3*c],u=i[3*c+1],d=i[3*c+2],f=Math.imul(Math.imul(Math.imul(h,73856093)^u,19349663)^d,83492791);for(f=(f^f>>>15)&s-1;r[f]>=0;f=f+1&s-1){let m=r[f];if(i[3*m]===h&&i[3*m+1]===u&&i[3*m+2]===d)break}r[f]<0?r[f]=c:a++,o[c]=r[f]}return a?Uint32Array.from(e,c=>o[c]):e}function m0(n,e,t=null,i=null){let s=p0(n,e),r=s.length/3,o=n.length/3,a=new Float32Array(r*3),c=new Float32Array(r*3),h=Math.cos(35*xr/180);for(let U=0;U<r;U++){let E=s[3*U]*3,_=s[3*U+1]*3,F=s[3*U+2]*3,W=n[_]-n[E],X=n[_+1]-n[E+1],K=n[_+2]-n[E+2],te=n[F]-n[E],Q=n[F+1]-n[E+1],ue=n[F+2]-n[E+2],j=X*ue-K*Q,Te=K*te-W*ue,Re=W*Q-X*te,ke=Math.hypot(j,Te,Re)||1;a[3*U]=j,a[3*U+1]=Te,a[3*U+2]=Re,c[3*U]=j/ke,c[3*U+1]=Te/ke,c[3*U+2]=Re/ke}let u=new Uint32Array(o+1);for(let U=0;U<s.length;U++)u[s[U]+1]++;for(let U=0;U<o;U++)u[U+1]+=u[U];let d=u.slice(0,o),f=new Uint32Array(s.length);for(let U=0;U<s.length;U++)f[d[s[U]]++]=U;let m=t?new Int32Array(r).fill(-1):null,l=[0,0,0];t&&t.forEach((U,E)=>{U.v?.length&&m.fill(E,U.t0,U.t0+U.n)});let b=(U,E)=>{let _=c[3*U],F=c[3*U+1],W=c[3*U+2],X=m&&m[U]>=0?t[m[U]]:null,K=0,te=0,Q=0;if(X){let ue=X.v,j=n[3*E]-ue[0],Te=n[3*E+1]-ue[1],Re=n[3*E+2]-ue[2];if(X.type==="p")K=ue[3],te=ue[4],Q=ue[5];else if(X.type==="s")K=j,te=Te,Q=Re;else{let rt=j*ue[3]+Te*ue[4]+Re*ue[5];K=j-rt*ue[3],te=Te-rt*ue[4],Q=Re-rt*ue[5];let fe=Math.hypot(K,te,Q);if(fe<.001)K=te=Q=0;else if(X.type==="k"){let ge=Math.sign(rt)*Math.sin(Math.abs(ue[6])),De=Math.cos(ue[6])/fe;K=K*De-ge*ue[3],te=te*De-ge*ue[4],Q=Q*De-ge*ue[5]}else if(X.type==="t"){let ge=ue[6]/fe;K=j-K*ge,te=Te-te*ge,Q=Re-Q*ge}}let ke=Math.hypot(K,te,Q),et=ke&&(K*_+te*F+Q*W)/ke;if(Math.abs(et)>.5){let rt=Math.sign(et)/ke;return l[0]=K*rt,l[1]=te*rt,l[2]=Q*rt,l}}return l[0]=_,l[1]=F,l[2]=W,l},v=U=>{let E=U-U%3,_=s[U]*3,F=s[E+(U+1)%3]*3,W=s[E+(U+2)%3]*3,X=n[F]-n[_],K=n[F+1]-n[_+1],te=n[F+2]-n[_+2],Q=n[W]-n[_],ue=n[W+1]-n[_+1],j=n[W+2]-n[_+2];return Math.atan2(Math.hypot(K*j-te*ue,te*Q-X*j,X*ue-K*Q),X*Q+K*ue+te*j)},p=new Uint32Array(s.length),S=[],I=[],M=new Float32Array(Math.max(9,o*3*1.5)|0),O=new Float32Array(M.length),D=0;for(let U=0;U<o;U++){S.length=0,I.length=0;let E=D;for(let _=u[U];_<u[U+1];_++){let F=f[_],W=F/3|0,X=0;for(;X<S.length;X++){let Q=S[X];if(c[3*W]*c[3*Q]+c[3*W+1]*c[3*Q+1]+c[3*W+2]*c[3*Q+2]>=h)break}X===S.length&&(S.push(W),I.push(0,0,0));let K=v(F),te=b(W,U);I[3*X]+=K*te[0],I[3*X+1]+=K*te[1],I[3*X+2]+=K*te[2],p[F]=E+X}if((D+S.length)*3>M.length){let _=F=>{let W=new Float32Array(F.length*2);return W.set(F),W};M=_(M),O=_(O)}for(let _=0;_<S.length;_++){let F=I[3*_],W=I[3*_+1],X=I[3*_+2],K=Math.hypot(F,W,X)||1,te=3*D++;M[te]=n[3*U],M[te+1]=n[3*U+1],M[te+2]=n[3*U+2],O[te]=F/K,O[te+1]=W/K,O[te+2]=X/K,i?.push(U)}}let N=new yn;return N.setAttribute("position",new jt(M.slice(0,3*D),3)),N.setAttribute("normal",new jt(O.slice(0,3*D),3)),N.setIndex(new jt(D>65535?p:Uint16Array.from(p),1)),N.computeBoundingSphere(),N}function ea(n){return new Xi().setPositions(n)}var uf=new Xi,ta=["#2c4a9a","#3b7dc4","#4fb0c6","#7cc79a","#c5dc7a","#f2e36b","#f5b14c","#ee8a3a"],Xh="#b3122e";function ff(n){return n._g?n._g:n._g=n.meshes.map(e=>{let t=e.edges?ea(e.edges):null,i=()=>t||(t=(()=>{let r=new yn;return r.setAttribute("position",new jt(e.pos,3)),r.setIndex(new jt(e.idx,1)),e.crease=new er(r,e.res?50:30).attributes.position.array,ea(e.crease)})()),s=e.res?[]:null;return{geom:m0(e.pos,e.idx,e.faces,s),from:s,edgesOf:i,soft:e.soft?ea(e.soft):null}})}function rl(n){if(n._faces)return n._faces;let e=n.idx.length/3,t=new Int32Array(e);if(n.faces)return n.faces.forEach((d,f)=>t.fill(f,d.t0,d.t0+d.n)),n._faces={list:n.faces,tri:t,cad:!0};let i=n.pos,s=n.idx,r=new Float32Array(e*3),o=new Float32Array(e);for(let d=0;d<e;d++){let f=s[3*d]*3,m=s[3*d+1]*3,l=s[3*d+2]*3,b=i[m]-i[f],v=i[m+1]-i[f+1],p=i[m+2]-i[f+2],S=i[l]-i[f],I=i[l+1]-i[f+1],M=i[l+2]-i[f+2],O=v*M-p*I,D=p*S-b*M,N=b*I-v*S,U=Math.hypot(O,D,N)||1;r[3*d]=O/U,r[3*d+1]=D/U,r[3*d+2]=N/U,o[d]=U/2}let a=new Map;for(let d=0;d<e;d++)for(let f=0;f<3;f++){let m=s[3*d+f],l=s[3*d+(f+1)%3],b=m<l?m*4294967296+l:l*4294967296+m,v=a.get(b);v?v.push(d):a.set(b,[d])}t.fill(-1);let c=[],h=Math.cos(30*xr/180),u=[];for(let d=0;d<e;d++){if(t[d]>=0)continue;let f=c.length,m=[],l=!0,b=0;for(t[d]=f,u.push(d);u.length;){let p=u.pop();m.push(p),b+=o[p],r[3*p]*r[3*d]+r[3*p+1]*r[3*d+1]+r[3*p+2]*r[3*d+2]<.99995&&(l=!1);for(let S=0;S<3;S++){let I=s[3*p+S],M=s[3*p+(S+1)%3],O=I<M?I*4294967296+M:M*4294967296+I;for(let D of a.get(O))t[D]<0&&r[3*p]*r[3*D]+r[3*p+1]*r[3*D+1]+r[3*p+2]*r[3*D+2]>=h&&(t[D]=f,u.push(D))}}let v=s[3*d]*3;c.push(l?{tris:Uint32Array.from(m),type:"p",size:b,v:[i[v],i[v+1],i[v+2],r[3*d],r[3*d+1],r[3*d+2]]}:{tris:Uint32Array.from(m),type:"o",size:b,v:[]})}return n._faces={list:c,tri:t,cad:!1}}function pf(n,e){if(n.tris)for(let t of n.tris)e(t);else for(let t=n.t0;t<n.t0+n.n;t++)e(t)}var mf={steel:["#a9aeb3",1,.3],stainless:["#c2c6ca",1,.25],aluminium:["#c4c8cd",.95,.42],aluminum:["#c4c8cd",.95,.42],anodized:[null,.6,.45],brass:["#c9a85a",1,.3],copper:["#c47a48",1,.3],chrome:["#d9dde0",1,.12],iron:["#6d7176",1,.5],plastic:[null,0,.55],rubber:[null,0,.9],pcb:[null,0,.42],glass:["#e8f0f4",0,.05]},g0=[[/bearing|\bballs?\b|\broller/i,"chrome"],[/magnet/i,"steel"],[/screw|bolt|\bnut\b|washer|dowel|\bpins?\b|stud|shaft|spring|\bkey\b/i,"steel"],[/pcb|board|chip|connector|capacitor/i,"pcb"],[/copper|coil|wire/i,"copper"],[/brass/i,"brass"],[/rubber|o-?ring|tyre|tire|belt/i,"rubber"],[/print|pla\b|petg|nylon|pa11|pa12|abs\b|plastic|cover/i,"plastic"],[/housing|plate|bracket|carrier|frame|extrusion|profile|hub|flange|body/i,"aluminium"]],v0=n=>mf[n.mat]||mf[(g0.find(e=>e[0].test(n.n.split(/[:,(]/)[0]))||[])[1]]||[null,.15,.5];function qh(n,e={}){Dt.enabled=!1;let t=new to({antialias:!0,stencil:!0,alpha:!1});t.setPixelRatio(Math.min(window.devicePixelRatio||1,e.maxPixelRatio||2)),t.outputColorSpace=_i,t.localClippingEnabled=!0;let i=t.domElement;i.tabIndex=0,i.style.display="block",i.style.width=i.style.height="100%",i.style.outline="none",i.style.touchAction="none",n.insertBefore(i,n.firstChild);let s=new Ss,r=new An(30,1,.1,5e3),o=new ls(-1,1,1,-1,.1,5e3),a=r,c={hemi:.52*xr,sun:.72*xr,fill:.2*xr},h=new sr(16777215,7038560,c.hemi),u=new Cs(16775923,c.sun),d=new Cs(14674175,c.fill);s.add(h,u,u.target,d,d.target),t.shadowMap.type=Yr,u.shadow.mapSize.set(2048,2048),u.shadow.bias=-4e-4,u.shadow.normalBias=.04;let f=new ii(new lt(0,0,-1),1e9),m=new Cn,l=new Cn,b=new Cn;s.add(m,l,b);let v={value:0},p={value:0},S={value:0},I=x=>{let P=new Es(Object.assign({metalness:.15,roughness:.42,side:Dn,clippingPlanes:[f],polygonOffset:!0,polygonOffsetFactor:0,polygonOffsetUnits:1},x));return P.onBeforeCompile=L=>{Object.assign(L.uniforms,{faceK:v,faceC:p,faceHi:S}),L.vertexShader=`uniform float faceK, faceC, faceHi;
`+L.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
      { vec3 nv = normalize( normalMatrix * normal ); vec4 q = mvPosition;
        q.z -= min( faceHi, ( faceC - faceK * q.z ) * length( nv.xy ) / max( abs( nv.z ), 0.02 ) );
        q = projectionMatrix * q; gl_Position.z = q.z / q.w * gl_Position.w; }`)},P},M={lo:{value:0},hi:{value:1},amp:{value:0}},O=new Map;function D(x){if(O.has(x))return O.get(x);let P=I({color:"#ffffff",metalness:0,roughness:.8}),L=P.onBeforeCompile;return O.set(x,P),P.customProgramCacheKey=()=>"cv-result",P.onBeforeCompile=q=>{L(q),Object.assign(q.uniforms,{rLo:M.lo,rHi:M.hi,rLim:{value:x},rAmp:M.amp}),q.vertexShader=`attribute float rv; attribute vec3 rd; uniform float rAmp; varying float vRv;
`+q.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vRv = rv; transformed += rAmp * rd;`);let Ie=ta.length-1,xe=Xe=>{let Le=new _t(Xe);return`vec3(${[Le.r,Le.g,Le.b].map(We=>We.toFixed(5)).join()})`};q.fragmentShader=`uniform float rLo, rHi, rLim; varying float vRv;
      vec3 ramp( float t ) { vec3 c = ${xe(ta[0])}; ${ta.slice(1).map((Xe,Le)=>`c = mix( c, ${xe(Xe)}, clamp( t * ${Ie}.0 - ${Le}.0, 0.0, 1.0 ) );`).join(" ")} return c; }
      `+q.fragmentShader.replace("#include <opaque_fragment>",`{ float lit = clamp( dot( outgoingLight, vec3( 0.3333 ) ), 0.0, 1.0 );
        outgoingLight = ( vRv > rLim ? ${xe(Xh)} : ramp( clamp( ( vRv - rLo ) / ( rHi - rLo ), 0.0, 1.0 ) ) ) * mix( 0.62, 1.04, lit ); }
      #include <opaque_fragment>`)},P}let N=()=>t.getPixelRatio(),U=.06,E={value:0},_={value:0},F={value:0},W=x=>{let P=new ks(Object.assign({color:0,linewidth:1,transparent:!0,depthWrite:!1,clippingPlanes:[f]},x));return P.onBeforeCompile=L=>{Object.assign(L.uniforms,{lineBias:E,lineK:_,lineHi:F}),L.vertexShader=`uniform float lineBias, lineK, lineHi;
`+L.vertexShader.replace("vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );","vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 ); start.z += min(lineHi, lineBias - lineK * start.z); end.z += min(lineHi, lineBias - lineK * end.z);")},P},X=W({transparent:!1}),K=W({transparent:!1}),te=[X,K],Q=I({color:3126106}),ue=I({color:14696506,transparent:!0,opacity:.3,depthWrite:!1}),j=(x,P)=>new wi({depthWrite:!1,depthTest:!1,colorWrite:!1,stencilWrite:!0,stencilFunc:Qs,side:x,clippingPlanes:[f],stencilFail:P,stencilZFail:P,stencilZPass:P}),Te=j(fn,Xo),Re=j(ui,qo),ke=new Di(1,1),et=W({transparent:!1,depthWrite:!0,clippingPlanes:[]});te.push(et);let rt=new us(new Xi,et);rt.renderOrder=1e7,rt.frustumCulled=!1,rt.visible=!1,s.add(rt);let fe=new Cn;s.add(fe);let ge=(x,P)=>I({color:x,emissive:x,emissiveIntensity:.35,transparent:!0,opacity:P,depthWrite:!1,polygonOffsetUnits:-4}),De=ge(15764480,.85),Ne=ge(16101441,.45),Qe=ge(16761963,.32),tt=W({color:15227148,transparent:!1}),Ke=W({color:16097024,transparent:!1});te.push(tt,Ke);let ne={under:!1,edges:e.edges!==!1,tangent:e.tangent===!0,photo:!1,ortho:!1,explode:0,bend:!1,result:-1,axis:"off",normal:new lt(1,0,0),at:0,flip:!1,preset:-1},Me={target:new lt,dist:100,q:new Zn,R:50,C:new lt},ut=new xn,H=new lt,At=[],it=null,B=[],pe=null,Pe=!0,be=[-1,1],R=!1,w={},V=(x,P)=>(w[x]||[]).forEach(L=>L(P)),he=()=>{Pe=!0,V("change")};function Z(){let x=getComputedStyle(n),P=(L,q)=>x.getPropertyValue(L).trim()||q;s.background=new _t(e.background||P("--cv-view","#dfe3e8")),X.color.set(P("--cv-edge","#2b3033")),K.color.set(P("--cv-soft-edge","#9aa3a8")),et.color.set(P("--cv-cut","#000000")),yt()}let de=.42,Ye=.27,Ue=x=>.2126*x.r+.7152*x.g+.0722*x.b;function Oe(x,P){let L=new _t(x),q=Ue(L);if(!P||q>=de)return L;let Ie=Ye+q*(de-Ye)/de-q;return L.setRGB(Math.min(1,L.r+Ie),Math.min(1,L.g+Ie),Math.min(1,L.b+Ie))}function yt(){let x=Ue(s.background)<.25;for(let P of B)P.sm.color.copy(Oe(P.p.c,x)),P.capMat.color.copy(Oe(P.p.c,x&&!ne.photo)).multiplyScalar(.92),ne.photo&&P.capMat.color.convertSRGBToLinear();Pe=!0}let Ce=null;function $e(){let x=new Ss,P=new tr(100,32,16),L=P.attributes.position,q=[];for(let Le=0;Le<L.count;Le++){let We=.5+.5*L.getZ(Le)/100;q.push(.16+.5*We,.17+.5*We,.19+.52*We)}P.setAttribute("color",new en(q,3)),x.add(new Jt(P,new wi({vertexColors:!0,side:fn})));let Ie=(Le,We,ye,Fe,Je,wt)=>{let ot=new Jt(new Di(Le,We),new wi({color:new _t(wt,wt,wt),side:Dn}));ot.position.set(ye,Fe,Je),ot.lookAt(0,0,0),x.add(ot)};Ie(60,40,0,40,70,6),Ie(40,30,-70,-30,20,3),Ie(40,30,75,-20,10,2.5),Ie(80,20,0,60,-60,1.2);let xe=new Ls(t),Xe=xe.fromScene(x,.035).texture;return xe.dispose(),Xe}function ae(x){let[P,L,q]=v0(x);return new nr({color:new _t(P||x.c).convertSRGBToLinear(),metalness:L,roughness:q,clearcoat:L?0:.25,clearcoatRoughness:.4,transparent:x.a<1,opacity:x.a,depthWrite:x.a>=1,side:Dn,clippingPlanes:[f],clipShadows:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})}function Ee(x){ne.photo=!!x,x&&!Ce&&(Ce=$e()),t.toneMapping=x?Zr:mi,t.toneMappingExposure=.85,t.outputColorSpace=x?Ln:_i,t.shadowMap.enabled=x,s.environment=x?Ce:null,u.castShadow=x,u.intensity=x?1.5:c.sun,h.intensity=x?.25:c.hemi,d.intensity=x?0:c.fill;for(let P of B)x&&!P.pm&&(P.pm=ae(P.p)),P.base=x?P.pm:P.sm,P.mat!==Q&&(P.mat=P.base),P.mesh.material=P.mat,P.mesh.castShadow=P.mesh.receiveShadow=x&&P.p.a>=1;yt(),s.traverse(P=>{P.material&&(P.material.needsUpdate=!0)}),me(),le()}function le(){let x=n.clientWidth||1,P=n.clientHeight||1,L=x/P,q=new lt(0,0,1).applyQuaternion(Me.q),Ie=Me.dist*Math.tan(sl/2),xe=Me.R*(1+1.3*ne.explode)*($n()?2:1);a=ne.ortho?o:r;let Xe=Me.target.distanceTo(Me.C),Le=ne.ortho?Math.max(Me.dist,4*xe+Xe):Me.dist;a.position.copy(Me.target).addScaledVector(q,Le),a.quaternion.copy(Me.q);let We=Le+q.dot(new lt().subVectors(Me.target,Me.C));ne.ortho?Object.assign(o,{left:-Ie*L,right:Ie*L,top:Ie,bottom:-Ie,near:Math.max(.01,We-3*xe),far:We+4*xe}):Object.assign(r,{aspect:L,near:We>3.2*xe?We-3*xe:Math.max(.05,Math.min(Le,Math.max(We,0))/300),far:We+4*xe}),a.updateProjectionMatrix(),a.updateMatrixWorld();let ye=3*2*Math.tan(sl/2)/P;if(E.value=ne.ortho?ye*Me.dist:0,_.value=ne.ortho?0:ye,F.value=Math.min(.004*xe,U),p.value=E.value/3,v.value=_.value/3,S.value=5*F.value,u.position.copy(a.position).addScaledVector(new lt().setFromMatrixColumn(a.matrixWorld,0),-.4*Le).addScaledVector(new lt().setFromMatrixColumn(a.matrixWorld,1),.6*Le),u.target.position.copy(Me.target),u.target.updateMatrixWorld(),d.position.copy(a.position).addScaledVector(new lt().setFromMatrixColumn(a.matrixWorld,0),.7*Le).addScaledVector(new lt().setFromMatrixColumn(a.matrixWorld,1),-.3*Le),d.target.position.copy(Me.target),d.target.updateMatrixWorld(),ne.photo){let Fe=u.shadow.camera;Fe.left=Fe.bottom=-1.3*xe,Fe.right=Fe.top=1.3*xe,Fe.near=.1,Fe.far=2*Le+6*xe,Fe.updateProjectionMatrix()}he()}let He=()=>2*Me.dist*Math.tan(sl/2)/(n.clientHeight||1),Se=x=>new lt().setFromMatrixColumn(a.matrixWorld,x);function ct(x,P,L){let q=He();if(L&&!ne.ortho){let Ie=new lt().subVectors(L,a.position).dot(Se(2))*-1;Ie>0&&(q*=Ie/Me.dist)}Me.target.addScaledVector(Se(0),-x*q).addScaledVector(Se(1),P*q),le()}function z(x,P,L,q){if(q){let Fe=Math.min(Math.max(Me.dist*x,Me.R*.002),Me.R*30),Je=Fe/Me.dist;Me.target.sub(q).multiplyScalar(Je).add(q),Me.dist=Fe,le();return}let Ie=i.getBoundingClientRect(),xe=(P??Ie.left+Ie.width/2)-Ie.left-Ie.width/2,Xe=(L??Ie.top+Ie.height/2)-Ie.top-Ie.height/2,Le=Math.min(Math.max(Me.dist*x,Me.R*.01),Me.R*30),We=1-Le/Me.dist,ye=He();Me.target.addScaledVector(Se(0),xe*ye*We).addScaledVector(Se(1),-Xe*ye*We),Me.dist=Le,le()}let we=[new lt(1,0,0),new lt(0,1,0),new lt(0,0,1)],se=new Zn,ve=new Zn;function Be(x,P,L){ve.copy(Me.q).invert(),Me.q.multiply(se.setFromAxisAngle(we[1],x)).multiply(se.setFromAxisAngle(we[0],P)).normalize(),L&&Me.target.sub(L).applyQuaternion(ve.premultiply(Me.q)).add(L),le()}function Ve(x){Me.q.multiply(se.setFromAxisAngle(we[2],x)).normalize(),le()}function gt(x,P,L){Me.q.setFromRotationMatrix(new kt().makeBasis(x,P,L))}let Ot={front:[0,-1,0],back:[0,1,0],left:[-1,0,0],right:[1,0,0],top:[0,0,1],bottom:[0,0,-1],iso:[1,-1,1],"iso-back":[-1,1,1],"iso-left":[-1,-1,1],"iso-right":[1,1,1]};function Vt(x,P){let L=new lt(...x).normalize(),q=new lt(...P||(Math.abs(L.z)>.99?[0,L.z>0?1:-1,0]:[0,0,1]));Math.abs(L.z)>.99&&!P&&q.set(0,1,0);let Ie=new lt().crossVectors(q,L).normalize();q.crossVectors(L,Ie),gt(Ie,q,L)}function xt(x,P){if(Array.isArray(x))Vt(x);else if(Ot[x])Vt(Ot[x]);else return!1;return P?le():pn(),!0}function an(){let x=new kt().makeRotationFromQuaternion(Me.q),P=(xe,Xe)=>{let Le=-1;for(let We=0;We<3;We++)We!==Xe&&(Le<0||Math.abs(xe.getComponent(We))>Math.abs(xe.getComponent(Le)))&&(Le=We);return[new lt().setComponent(Le,xe.getComponent(Le)<0?-1:1),Le]},[L,q]=P(new lt().setFromMatrixColumn(x,2),-1),[Ie]=P(new lt().setFromMatrixColumn(x,1),q);gt(new lt().crossVectors(Ie,L),Ie,L),le()}function pn(){ut.makeEmpty();for(let ye of B)ye.holder.visible&&ut.expandByObject(ye.holder);ut.isEmpty()&&ut.setFromObject(m),ut.isEmpty()&&ut.set(new lt(-50,-50,-50),new lt(50,50,50)),Me.target.copy(ut.getCenter(new lt));let x=(n.clientWidth||1)/(n.clientHeight||1),P=new kt().makeRotationFromQuaternion(Me.q),L=new lt().setFromMatrixColumn(P,0),q=new lt().setFromMatrixColumn(P,1),Ie=new lt().setFromMatrixColumn(P,2),xe=Math.tan(sl/2),Xe=1.08,Le=new lt,We=0;for(let ye=0;ye<8;ye++){Le.set(ye&1?ut.max.x:ut.min.x,ye&2?ut.max.y:ut.min.y,ye&4?ut.max.z:ut.min.z).sub(Me.target);let Fe=Math.max(Math.abs(Le.dot(q)),Math.abs(Le.dot(L))/x)*Xe;We=Math.max(We,ne.ortho?Fe/xe:Fe/xe+Le.dot(Ie))}Me.dist=Math.max(We,.001),le()}let Yt=null,si=null;function Mn(x=!1){let P=f.normal.clone().negate(),L=new lt,q=new lt;Math.abs(P.z)<.7?(q.set(0,0,1),L.crossVectors(q,P).normalize(),q.crossVectors(P,L)):(q.set(0,1,0),L.crossVectors(q,P).normalize(),q.crossVectors(P,L)),gt(L,q,P),si=Me.q.clone(),ne.ortho=!0,x?pn():le()}function cn(x,P,L){if(!P)return L.set(0,0,0);let q=x.p.e;return Array.isArray(q)?L.set(q[0],q[1],q[2]).multiplyScalar(P):L.copy(x.center).sub(H).multiplyScalar(1.2*P)}function jn(x,P){for(let ye of[m,l,b])for(;ye.children.length;)ye.remove(ye.children[0]);let L=new Map(B.map(ye=>[ye.p.n,ye.on]));B=[],In=[],pe=null,Tt=[],pt=null,Hn();let q=ff(x),Ie={};At=[];let xe=new Map;for(let ye of x.bodies||[]){let Fe=ye.joint||null,Je={n:ye.n,parent:xe.get(ye.parent)||null,joint:Fe,q:Fe?Fe.home??0:0,M:new kt,kids:[]};Fe&&(Je.o=new lt(...Fe.o),Je.d=new lt(...Fe.d).normalize()),At.push(Je),xe.set(ye.n,Je),Je.parent?.kids.push(Je)}x.parts.forEach((ye,Fe)=>{let Je=ye.c+"|"+ye.a,wt=Ie[Je]||(Ie[Je]=I({color:ye.c,transparent:ye.a<1,opacity:ye.a,depthWrite:ye.a>=1})),ot=new Cn,st=new Cn,nt=q[ye.m],ft=x.meshes[ye.m].pos;if(ye.x){st.matrixAutoUpdate=!1,st.matrix.set(...ye.x);let tn=ft,dn=ye.x;ft=new Float32Array(tn.length);for(let ci=0;ci<tn.length;ci+=3){let lo=tn[ci],ho=tn[ci+1],Tr=tn[ci+2];ft[ci]=dn[0]*lo+dn[1]*ho+dn[2]*Tr+dn[3],ft[ci+1]=dn[4]*lo+dn[5]*ho+dn[6]*Tr+dn[7],ft[ci+2]=dn[8]*lo+dn[9]*ho+dn[10]*Tr+dn[11]}}let vt=ne.photo?ae(ye):null,vn=vt||wt,mt=new Jt(nt.geom,vn);mt.renderOrder=ye.a<1?2:0,mt.castShadow=mt.receiveShadow=ne.photo&&ye.a>=1;let Bt=new us(uf,X),Ct=nt.soft?new us(nt.soft,K):null;Bt.frustumCulled=!1,Bt.renderOrder=1,Ct&&(Ct.frustumCulled=!1,Ct.renderOrder=1);let on=new Jt(nt.geom,Te),En=new Jt(nt.geom,Re),Gn=(ye.t?Fe+x.parts.length:Fe)*3;on.renderOrder=Gn+1,En.renderOrder=Gn+2;let zi=new wi({color:ye.c,transparent:ye.a<1,opacity:ye.a<1?.3:1,depthWrite:ye.a>=1,stencilWrite:!0,stencilRef:0,stencilFunc:$o,stencilFail:lr,stencilZFail:lr,stencilZPass:lr,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:2,side:Dn,toneMapped:!1}),ai=new Jt(ke,zi);ai.renderOrder=Gn+3,ai.onAfterRender=tn=>tn.clearStencil(),ai.frustumCulled=!1,st.add(mt,Bt,on,En),Ct&&st.add(Ct),ot.add(st),m.add(ot),l.add(ai);let ti=new lt(1/0,1/0,1/0),ni=new lt(-1/0,-1/0,-1/0);for(let tn=0;tn<ft.length;tn+=3)ti.min(new lt(ft[tn],ft[tn+1],ft[tn+2])),ni.max(new lt(ft[tn],ft[tn+1],ft[tn+2]));B.push({k:Fe,p:ye,g:nt,holder:ot,inner:st,mesh:mt,line:Bt,soft:Ct,sb:on,sf:En,cap:ai,capMat:zi,mat:vn,base:vn,sm:wt,pm:vt,world:ft,idx:x.meshes[ye.m].idx,src:x.meshes[ye.m],center:ti.clone().add(ni).multiplyScalar(.5),lo:ti,hi:ni,off:new lt,on:P&&L.has(ye.n)?L.get(ye.n):ye.o!==0})});for(let ye of B)ye.body=xe.get(ye.p.k)||null,ye.holder.matrixAutoUpdate=!1;let Xe=new Set(B.map(ye=>ye.p.g+`
`+(ye.body?.n??"")));for(let ye of B){let Fe=ye.body?.parent;ye.listedWith=Fe&&ye.p.g&&Xe.has(ye.p.g+`
`+Fe.n)?Fe:ye.body}yt(),Vn(),m.updateMatrixWorld(!0);let Le=new xn;for(let ye of B)Le.expandByPoint(ye.lo),Le.expandByPoint(ye.hi);Le.isEmpty()&&Le.set(new lt(-1,-1,-1),new lt(1,1,1)),Le.getCenter(H);let We=Le.getSize(new lt).length()||100;Me.C.copy(H),Me.R=We/2,ke.dispose(),ke=new Di(We*3,We*3);for(let ye of B)ye.cap.geometry=ke;U=.06*({m:.001,cm:.1,in:1/25.4,inch:1/25.4}[x.units]||1),it=x,ne.result=x.results?.length?Math.min(P&&ne.result>=0?ne.result:0,x.results.length-1):-1,ne.result>=0&&A(ne.result),x._tris=x.parts.reduce((ye,Fe)=>ye+(x.meshes[Fe.m]?.idx.length||0)/3,0),P?me():(Yt=null,ne.axis="off",ne.preset=-1,ne.explode=0,me(),xt("iso")),V("load",x)}let Rn=new kt,zn=new kt;function Vn(){for(let x of At){if(x.M.copy(x.parent?x.parent.M:Rn.identity()),!x.joint)continue;let P=x.q-(x.joint.home??0);x.joint.type==="slide"?x.M.multiply(zn.makeTranslation(x.d.x*P,x.d.y*P,x.d.z*P)):x.M.multiply(zn.makeTranslation(x.o.x,x.o.y,x.o.z)).multiply(Rn.makeRotationAxis(x.d,P*Math.PI/180)).multiply(zn.makeTranslation(-x.o.x,-x.o.y,-x.o.z))}}let $n=()=>At.some(x=>x.joint&&x.q!==(x.joint.home??0));function Ui(x,P){let L=typeof x=="number"?At.filter(Ie=>Ie.joint)[x]:At.find(Ie=>Ie.n===x||Ie.joint?.n===x);if(!L?.joint)return!1;let q=L.joint;return L.q=Math.min(q.hi??1/0,Math.max(q.lo??-1/0,+P||0)),Vn(),me(),le(),V("pose",L),!0}let sn=x=>!!x&&!!x.on!==ne.under,In=[],Qn=new Map,Ni=x=>sn(x)&&!x.see&&!x.vg;function Ji(x){let P=Qn.get(x.mat);return P||(P=x.mat.clone(),Object.assign(P,{transparent:!0,opacity:.07,depthWrite:!1}),Qn.set(x.mat,P)),P}function Fi(x,P,L=!1){if(L){let q=In.pop();if(!q)return!1;q.vg=!1}else{let q=bt(x,P);if(!q)return!1;q.it.vg=!0,In.push(q.it)}return me(),Hn(),Fs(Gt(x,P)),!0}function T(){if(In.length){for(let x of In)x.vg=!1;In=[];for(let x of Qn.values())x.dispose();Qn.clear(),me(),Hn()}}function Y(x){return x.seeM&&x.seeFor===x.mat||(x.seeM?.dispose(),x.seeFor=x.mat,x.seeM=x.mat.clone(),Object.assign(x.seeM,{transparent:!0,opacity:.15,depthWrite:!1})),x.seeM}let re=x=>{let P=it.results[ne.result];return P.limits?.[x.p.m]??P.limit??1e30},y=x=>ne.result>=0&&!!x.src.res?.[ne.result];function A(x){let P=it?.results?.[x];if(ne.result=P?x:-1,P){M.lo.value=P.lo,M.hi.value=P.hi;let L=new Set;for(let q of B){let Ie=q.src.res?.[x],xe=q.g;if(!Ie||L.has(xe))continue;L.add(xe);let Xe=xe.geom.getAttribute("rv")||xe.geom.setAttribute("rv",new jt(new Float32Array(xe.from.length),1)).getAttribute("rv");for(let ye=0;ye<xe.from.length;ye++)Xe.array[ye]=Ie[xe.from[ye]];Xe.needsUpdate=!0;let Le=xe.geom.getAttribute("rd")||xe.geom.setAttribute("rd",new jt(new Float32Array(3*xe.from.length),3)).getAttribute("rd"),We=q.src.mov?.[x];for(let ye=0;ye<xe.from.length;ye++)for(let Fe=0;Fe<3;Fe++)Le.array[3*ye+Fe]=We?We[3*xe.from[ye]+Fe]:0;Le.needsUpdate=!0}}return P?.bends||(ne.bend=!1),M.amp.value=ne.bend?P.amp||1:0,me(),ne.result}function G(x){return ne.bend=!!x,A(ne.result),ne.bend}function ce(x,P){if(ne.result<0)return null;let L=bt(x,P);if(!L||!y(L.it)||!L.h.face||ne.axis!=="off"&&L.h.face.normal.clone().transformDirection(L.it.mesh.matrixWorld).dot(It.ray.direction)>0)return null;let q=L.it.g.geom,Ie=q.getAttribute("position"),xe=q.getAttribute("rv"),Xe=L.h.face,Le=L.it.mesh.worldToLocal(L.h.point.clone()),We=new lt,ye=[Xe.a,Xe.b,Xe.c].map(Fe=>new lt().fromBufferAttribute(Ie,Fe));return di.getBarycoord(Le,...ye,We)?We.x*xe.getX(Xe.a)+We.y*xe.getX(Xe.b)+We.z*xe.getX(Xe.c):null}function me(){let x=ne.axis!=="off";ne.under&&B.every(L=>L.on)&&(ne.under=!1,V("side","empty"));for(let L of B)cn(L,ne.explode,L.off),L.holder.matrix.makeTranslation(L.off.x,L.off.y,L.off.z),L.body&&L.holder.matrix.premultiply(L.body.M),L.holder.matrixWorldNeedsUpdate=!0,L.holder.visible=sn(L),L.mesh.material=L.vg?Ji(L):L.see?Y(L):y(L)?D(re(L)):L.mat,L.line.visible=ne.edges&&!ne.photo&&L.p.a>=1&&!L.see&&!L.vg&&!(ne.bend&&y(L)),L.line.visible&&L.line.geometry===uf&&(L.line.geometry=L.g.edgesOf()),L.soft&&(L.soft.visible=L.line.visible&&ne.tangent),L.sb.visible=L.sf.visible=x,L.cap.visible=x&&Ni(L);(Tt.some(L=>!sn(B[L.k]))||pt&&!sn(B[pt.k]))&&(Tt=Tt.filter(L=>sn(B[L.k])),pt&&!sn(B[pt.k])&&(pt=null),Hn(),V("selection",Tt));let P=new Map(B.map(L=>[L.p.n,sn(L)]));for(let L of b.children)L.visible=P.has(L.userData.n)?P.get(L.userData.n):!ne.under;if(!x)f.normal.set(0,0,-1),f.constant=1e9,rt.visible=!1;else{m.updateMatrixWorld(!0);let L=new xn().setFromObject(m),q=ne.normal,Ie=1/0,xe=-1/0;for(let Fe=0;Fe<8;Fe++){let Je=q.x*(Fe&1?L.max.x:L.min.x)+q.y*(Fe&2?L.max.y:L.min.y)+q.z*(Fe&4?L.max.z:L.min.z);Ie=Math.min(Ie,Je),xe=Math.max(xe,Je)}be=[Ie-.5,xe+.5];let Xe=Math.min(Math.max(ne.at,be[0]),be[1]),Le=ne.flip?-1:1;f.normal.copy(q).multiplyScalar(Le),f.constant=-Le*Xe;let We=q.clone().multiplyScalar(Xe),ye=We.clone().add(f.normal);for(let Fe of B)Fe.cap.position.copy(We),Fe.cap.lookAt(ye);cancelAnimationFrame(Ge),Ge=requestAnimationFrame(()=>Et(Xe))}he()}let Ge=0,at=new Float32Array(0),je=new kt,Ze=new lt;function Et(x){let P=ne.normal,L=P.x,q=P.y,Ie=P.z,xe=new Float32Array(65536),Xe=0,Le=(Fe,Je,wt,ot,st,nt)=>{let ft=ot/(ot-st);xe[Xe++]=Fe[Je]+(Fe[wt]-Fe[Je])*ft+nt.x,xe[Xe++]=Fe[Je+1]+(Fe[wt+1]-Fe[Je+1])*ft+nt.y,xe[Xe++]=Fe[Je+2]+(Fe[wt+2]-Fe[Je+2])*ft+nt.z},We=new kt,ye=new lt;for(let Fe of B){if(!sn(Fe))continue;let Je=Fe.holder.matrix;We.copy(Je).invert(),ye.copy(P).transformDirection(We);let wt=ye.x,ot=ye.y,st=ye.z,nt=new lt().setFromMatrixPosition(Je),ft=Xe,vt=Fe.world,vn=Fe.idx,mt={x:0,y:0,z:0},Bt=x-P.dot(nt);for(let Ct=0;Ct<vn.length;Ct+=3){let on=vn[Ct]*3,En=vn[Ct+1]*3,Gn=vn[Ct+2]*3,zi=vt[on]*wt+vt[on+1]*ot+vt[on+2]*st-Bt,ai=vt[En]*wt+vt[En+1]*ot+vt[En+2]*st-Bt,ti=vt[Gn]*wt+vt[Gn+1]*ot+vt[Gn+2]*st-Bt,ni=zi>0,tn=ai>0,dn=ti>0;if(!(ni===tn&&tn===dn)){if(Xe+9>xe.length){let ci=new Float32Array(xe.length*2);ci.set(xe),xe=ci}ni!==tn&&Le(vt,on,En,zi,ai,mt),tn!==dn&&Le(vt,En,Gn,ai,ti,mt),dn!==ni&&Le(vt,Gn,on,ti,zi,mt)}}if(!Je.equals(je))for(let Ct=ft;Ct<Xe;Ct+=3)Ze.set(xe[Ct],xe[Ct+1],xe[Ct+2]).applyMatrix4(Je),xe[Ct]=Ze.x,xe[Ct+1]=Ze.y,xe[Ct+2]=Ze.z}rt.geometry.dispose(),rt.geometry=ea(xe.slice(0,Xe)),rt.visible=ne.axis!=="off"&&Xe>0,at=xe.subarray(0,Xe),Pe=!0}function ht(x){if(!x||x.axis==="off"){let P=Yt,L=ne.axis!=="off"&&P&&si&&Me.q.angleTo(si)<.001;Yt=null,ne.axis="off",ne.preset=-1,L&&(Me.q.copy(P.q),Me.target.copy(P.t),Me.dist=P.d,ne.ortho=P.o),me(),L&&le();return}ne.axis==="off"&&(Yt={q:Me.q.clone(),t:Me.target.clone(),d:Me.dist,o:ne.ortho},si=null),x.normal?(ne.normal.set(...x.normal).normalize(),ne.axis="n"):(ne.axis=x.axis,ne.normal.copy(we["xyz".indexOf(x.axis)])),ne.at=x.at??0,ne.preset=x.preset??-1,ne.flip=x.flip??ne.normal.z>.9,me(),x.face!==!1&&Mn(!0)}function Zt(x){let P=it?.views?.[x];if(!P)return!1;let L=it.out===-1?-1:1;if(P.normal)ht({normal:P.normal,at:P.at||0,flip:P.flip,preset:x});else if(P.k==="c")ht({normal:[0,0,1],at:P.z,flip:L>=0,preset:x});else{let q=(P.deg??90)*xr/180;ht({normal:[Math.sin(q),-Math.cos(q),0],at:0,flip:L<=0,preset:x})}return!0}let It=new rr;function bt(x,P,L=!1){let q=i.getBoundingClientRect();It.setFromCamera({x:(x-q.left)/q.width*2-1,y:-(P-q.top)/q.height*2+1},a);let Ie=B.filter(We=>Ni(We)||L&&We.vg),xe=It.intersectObjects(Ie.map(We=>We.mesh),!1).filter(We=>f.distanceToPoint(We.point)>=-1e-6),Xe=We=>Ie.find(ye=>ye.mesh===We.object),Le=xe.find(We=>Xe(We).p.a>=1)||xe[0];return Le?{h:Le,it:Xe(Le)}:null}function dt(x){typeof x=="string"&&(x=B.find(P=>P.p.n===x)||null),typeof x=="number"&&(x=B[x]||null),Ns(x?[{k:x.k,kind:"part"}]:[])}let Tt=[],pt=null,Qt=[],Sn=(x,P)=>x&&P&&x.k===P.k&&x.kind===P.kind&&x.i===P.i&&(x.kind!=="point"||x.p.every((L,q)=>Math.abs(L-P.p[q])<1e-6)),rn=x=>{if(x._segs)return x._segs;let P=x.edges||x.crease||new Float32Array(0),L=x.soft||new Float32Array(0),q=new Float32Array(P.length+L.length);return q.set(P),q.set(L,P.length),x._segs=q},Ki=(x,P)=>{let L=x.edgeInfo;if(!L)return-1;let q=0,Ie=L.length-1;for(;q<Ie;){let xe=q+Ie+1>>1;L[xe].t0<=P?q=xe:Ie=xe-1}return q},Ut=new kt,Nt=new lt,ln=new lt;function Gt(x,P){let L=bt(x,P);if(!L)return null;let q=L.it,Ie=q.src,xe=i.getBoundingClientRect(),Xe=x-xe.left,Le=P-xe.top,We=L.h.face&&L.h.face.normal.clone().transformDirection(q.mesh.matrixWorld).dot(It.ray.direction)>0;if(ne.axis!=="off"&&We)return{k:q.k,kind:"part",cut:!0};let ye=rn(Ie),Fe=q.mesh.matrixWorld,Je=L.h.distance+.01*Me.R;Ut.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse).multiply(Fe);let wt=(mt,Bt)=>(Nt.set(ye[mt],ye[mt+1],ye[mt+2]).applyMatrix4(Ut),Bt[0]=(Nt.x+1)/2*xe.width,Bt[1]=(1-Nt.y)/2*xe.height,Nt.z<=1),ot=mt=>(ln.set(ye[mt],ye[mt+1],ye[mt+2]).applyMatrix4(Fe),ln.distanceTo(It.ray.origin)<=Je&&f.distanceToPoint(ln)>=-1e-6),st={d:5,s:-1,end:null},nt=[0,0],ft=[0,0],vt=ne.tangent?ye.length:(Ie.edges||Ie.crease||ye).length;if(Ie.edgeInfo){for(let mt of Ie.edgeInfo)for(let Bt of[mt.t0*6,(mt.t0+mt.n)*6-3]){if(Bt>=vt||!wt(Bt,nt))continue;let Ct=Math.hypot(nt[0]-Xe,nt[1]-Le);Ct<7&&(!st.end||Ct<st.dEnd)&&ot(Bt)&&(ln.set(ye[Bt],ye[Bt+1],ye[Bt+2]).applyMatrix4(Fe),st.end=ln.toArray().map(on=>+on.toFixed(5)),st.dEnd=Ct)}if(st.end)return{k:q.k,kind:"point",p:st.end};for(let mt=0;mt<vt;mt+=6){if(!wt(mt,nt)||!wt(mt+3,ft))continue;let Bt=ft[0]-nt[0],Ct=ft[1]-nt[1],on=Bt*Bt+Ct*Ct,En=on?Math.max(0,Math.min(1,((Xe-nt[0])*Bt+(Le-nt[1])*Ct)/on)):0,Gn=Math.hypot(nt[0]+En*Bt-Xe,nt[1]+En*Ct-Le);Gn<st.d&&(ot(mt)||ot(mt+3))&&(st={d:Gn,s:mt/6})}if(st.s>=0)return{k:q.k,kind:"edge",i:Ki(Ie,st.s)}}let vn=rl(Ie);return{k:q.k,kind:"face",i:vn.tri[L.h.faceIndex]}}function mn(x){let P=B[x.k];if(!P)return null;let L=P.src,q=P.mesh.matrixWorld,Ie=P.p.n,xe=(ot,st=0)=>new lt(ot[st],ot[st+1],ot[st+2]).applyMatrix4(q),Xe=(ot,st)=>new lt(ot[st],ot[st+1],ot[st+2]).transformDirection(q),Le=(ot,st)=>{let nt=new Float32Array(st.length*3);return st.forEach((ft,vt)=>{Nt.set(ot[3*ft],ot[3*ft+1],ot[3*ft+2]).applyMatrix4(q),nt[3*vt]=Nt.x,nt[3*vt+1]=Nt.y,nt[3*vt+2]=Nt.z}),nt};if(x.kind==="point")return{kind:"point",name:Ie,p:new lt(...x.p)};if(x.kind==="part"){let ot=L.pos,st=new Float32Array(ot.length);for(let nt=0;nt<ot.length;nt+=3)Nt.set(ot[nt],ot[nt+1],ot[nt+2]).applyMatrix4(q),st[nt]=Nt.x,st[nt+1]=Nt.y,st[nt+2]=Nt.z;return{kind:"part",name:Ie,...df(st,L.idx),pts:st}}if(x.kind==="face"){let ot=rl(L).list[x.i];if(!ot)return null;let st=new Set;pf(ot,vt=>{st.add(L.idx[3*vt]),st.add(L.idx[3*vt+1]),st.add(L.idx[3*vt+2])});let nt=ot.v,ft={kind:"face",name:Ie,type:ot.type,area:ot.size,pts:Le(L.pos,[...st])};return ot.type==="p"?Object.assign(ft,{o:xe(nt),n:Xe(nt,3)}):ot.type==="c"?Object.assign(ft,{o:xe(nt),d:Xe(nt,3),r:nt[6],inner:!!nt[7]}):ot.type==="k"?Object.assign(ft,{o:xe(nt),d:Xe(nt,3),half:nt[6],inner:!!nt[7]}):ot.type==="s"?Object.assign(ft,{o:xe(nt),r:nt[3],inner:!!nt[4]}):ot.type==="t"&&Object.assign(ft,{o:xe(nt),d:Xe(nt,3),R:nt[6],r:nt[7]}),ft}let We=L.edgeInfo?.[x.i];if(!We)return null;let ye=rn(L),Fe=[];for(let ot=We.t0;ot<We.t0+We.n;ot++)Fe.push(2*ot,2*ot+1);let Je=We.v,wt={kind:"edge",name:Ie,type:We.type,length:We.size,pts:Le(ye,Fe)};return We.type==="l"?Object.assign(wt,{a:xe(Je),b:xe(Je,3)}):We.type==="c"&&Object.assign(wt,{o:xe(Je),d:Xe(Je,3),r:Je[6]}),wt}function gi(x,P){let L=B[x.k];if(!sn(L)||L.vg)return null;if(x.kind==="part"){let q=new Jt(L.g.geom,P?Ne:De);return q.renderOrder=5,[L,q]}if(x.kind==="face"){let q=rl(L.src).list[x.i];if(!q)return null;let Ie=L.g.geom,xe=Ie.index.array,Xe=q.tris?q.tris.length:q.n,Le=new Uint32Array(Xe*3),We=0;pf(q,Je=>{Le[We++]=xe[3*Je],Le[We++]=xe[3*Je+1],Le[We++]=xe[3*Je+2]});let ye=new yn;ye.setAttribute("position",Ie.attributes.position),ye.setAttribute("normal",Ie.attributes.normal),ye.setIndex(new jt(Le,1));let Fe=new Jt(ye,P?Ne:De);return Fe.renderOrder=5,Fe.userData.own=!0,[L,Fe]}if(x.kind==="edge"){let q=L.src.edgeInfo?.[x.i];if(!q)return null;let Ie=new us(ea(rn(L.src).slice(q.t0*6,(q.t0+q.n)*6)),P?Ke:tt);return Ie.renderOrder=6,Ie.frustumCulled=!1,Ie.userData.own=!0,[L,Ie]}return null}function Hn(){for(let P of Qt)if(P.parent?.remove(P),P.userData.own){let L=P.geometry;L.index&&(L.deleteAttribute("position"),L.deleteAttribute("normal")),L.dispose()}Qt.length=0;let x=new Set(Tt.filter(P=>P.kind!=="part").map(P=>P.k));for(let P of Tt)P.kind==="part"&&x.delete(P.k);for(let P of x){let L=B[P];if(sn(L)&&!L.vg&&!y(L)){let q=new Jt(L.g.geom,Qe);q.renderOrder=4,L.inner.add(q),Qt.push(q)}}for(let[P,L]of[...Tt.map(q=>[q,!1]),...pt&&!(pt.kind==="face"&&y(B[pt.k]))&&!Tt.some(q=>Sn(q,pt))?[[pt,!0]]:[]]){let q=gi(P,L);q&&(q[0].inner.add(q[1]),Qt.push(q[1]))}pe=Tt.length===1&&Tt[0].kind==="part"?B[Tt[0].k]:null,Pe=!0}function Ns(x){Tt=x.filter(L=>B[L.k]),Hn(),V("selection",Tt);let P=Tt.length?B[Tt[Tt.length-1].k]:null;V("select",P?{name:P.p.n,group:P.p.g,index:P.k}:null)}function _r(x){if(!x)return;let P=Tt.findIndex(L=>Sn(L,x));Ns(P>=0?Tt.filter((L,q)=>q!==P):[...Tt,x])}function Fs(x){Sn(x,pt)||!x&&!pt||(pt=x,Hn(),V("hover",x))}let ro=x=>{let P=i.getBoundingClientRect(),L=x.clone().project(a);return[(L.x+1)/2*P.width,(1-L.y)/2*P.height]};function sa(x,P,L){let q=i.getBoundingClientRect(),Ie=x-q.left,xe=P-q.top,Xe=bt(x,P),Le=null,We=!1,ye=!1;if(ne.axis!=="off"&&Xe){let Fe=It.ray.intersectPlane(f,new lt);Fe&&Fe.distanceTo(It.ray.origin)<Xe.h.distance-1e-6&&Xe.h.face.normal.clone().transformDirection(Xe.h.object.matrixWorld).dot(It.ray.direction)>0&&(Le=Fe,We=!0)}if(!Le&&Xe&&(Le=Xe.h.point.clone()),!Le)return null;if(!L){let Fe=10,Je=null,wt=12*He(),ot=ft=>{let[vt,vn]=ro(ft),mt=Math.hypot(vt-Ie,vn-xe);mt<Fe&&(Fe=mt,Je=ft)};if(Xe&&!We){let ft=Xe.h.object.geometry.attributes.position,vt=Xe.h.face;for(let vn of[vt.a,vt.b,vt.c])ot(new lt().fromBufferAttribute(ft,vn).applyMatrix4(Xe.h.object.matrixWorld))}let st=rt.visible&&at.length?at:null,nt=(ft,vt)=>ft.set(st[3*vt],st[3*vt+1],st[3*vt+2]);if(st)for(let ft=0;ft<st.length/3;ft++){let vt=nt(new lt,ft);vt.distanceTo(Le)<wt&&ot(vt)}if(!Je&&st){let ft=wt,vt=new lt,vn=new lt,mt=new lt,Bt=new lt;for(let Ct=0;Ct+1<st.length/3;Ct+=2){nt(vt,Ct),nt(vn,Ct+1),Bt.subVectors(vn,vt);let on=Math.max(0,Math.min(1,Bt.lengthSq()?mt.subVectors(Le,vt).dot(Bt)/Bt.lengthSq():0));mt.copy(vt).addScaledVector(Bt,on);let En=mt.distanceTo(Le);En<ft&&(ft=En,Je=mt.clone())}}Je&&(Le=Je.clone(),ye=!0)}return{p:Le,part:Xe?Xe.it.p.n:"",onCut:We,snapped:ye}}function fl(x){for(;b.children.length;)b.remove(b.children[0]);for(let Je of B)Je.mat=Je.base,Je.mesh.material=Je.base;if(!x)return Pe=!0,null;let P=Je=>Je.h||JSON.stringify([Je.m,Je.x,Je.c]),L=Je=>{let wt={};return Je.map(ot=>{let st=ot.g+"/"+ot.n;return wt[st]=(wt[st]||0)+1,[st+"#"+wt[st],ot]})},q=L(it.parts),Ie=L(x.parts),xe=new Map(q.map(([Je,wt])=>[wt,Je])),Xe=new Map(Ie),Le=new Map(q),We=0,ye=0;for(let Je of B){let wt=Xe.get(xe.get(Je.p));(!wt||P(wt)!==P(Je.p)||!Je.p.h&&x.meshes[wt.m]?.pos.length!==it.meshes[Je.p.m].pos.length)&&(Je.mat=Q,Je.mesh.material=Q,We++)}let Fe=ff(x);for(let[Je,wt]of Ie){let ot=Le.get(Je);if(ot&&P(ot)===P(wt)&&(wt.h||x.meshes[wt.m].pos.length===it.meshes[ot.m].pos.length))continue;ye++;let st=new Cn,nt=new Cn;wt.x&&(nt.matrixAutoUpdate=!1,nt.matrix.set(...wt.x));let ft=new Jt(Fe[wt.m].geom,ue);ft.renderOrder=3,nt.add(ft),st.add(nt),st.userData.n=wt.n,b.add(st)}return me(),{added:We,removed:ye}}let Os=(x,P)=>{let L=i.getBoundingClientRect(),q=Math.max(28,.08*Math.min(L.width,L.height));return x-L.left<q||L.right-x<q||P-L.top<q||L.bottom-P<q},hn=(x,P)=>{let L=i.getBoundingClientRect();return Math.atan2(P-L.top-L.height/2,x-L.left-L.width/2)},ri=x=>Math.atan2(Math.sin(x),Math.cos(x)),vi=(x,P)=>{let L=ra()?null:bt(x,P);return L?L.h.point.clone():null},Bs=null,Oi=null,zs=!1,ji=null,fs=null;function pl(x,P){let L=i.getBoundingClientRect(),q=Math.abs(P.x-x.x),Ie=Math.abs(P.y-x.y);if(q<6||Ie<6)return;let xe=(x.x+P.x)/2,Xe=(x.y+P.y)/2,Le=vi(xe,Xe);ct(L.left+L.width/2-xe,L.top+L.height/2-Xe,Le),z(Math.max(q/L.width,Ie/L.height),L.left+L.width/2,L.top+L.height/2,Le&&Le.clone())}let nn=new Map,gn=null,ps=0,Pn=0,oo=0,Vs=0,Ht=null,br=0,ra=()=>(it?._tris||0)>(e.hoverLimit??1e7);function ml(x,P){Ht=[x,P],!(br||e.hover===!1)&&(br=requestAnimationFrame(()=>{br=0,!(!Ht||nn.size||ra())&&Fs(Gt(...Ht))}))}let wr=e.rim!==!1;i.addEventListener("contextmenu",x=>x.preventDefault()),i.addEventListener("pointerdown",x=>{x.preventDefault(),i.focus({preventScroll:!0});try{i.setPointerCapture(x.pointerId)}catch{}if(nn.set(x.pointerId,{x:x.clientX,y:x.clientY}),ps=0,Vs=x.button,nn.size===1&&zs&&x.button===0){gn="box",ji={x:x.clientX,y:x.clientY},fs=Object.assign(document.createElement("div"),{className:"cv-zbox"}),n.append(fs);return}if(nn.size===1&&(gn=x.button===1||x.shiftKey||x.button===2&&(x.ctrlKey||x.metaKey)?"pan":x.altKey||wr&&Os(x.clientX,x.clientY)?"roll":"orbit"),nn.size===1)gn!=="roll"&&(Bs=vi(x.clientX,x.clientY));else{gn="pinch";let P=[...nn.values()];Pn=Math.hypot(P[0].x-P[1].x,P[0].y-P[1].y),oo=Math.atan2(P[1].y-P[0].y,P[1].x-P[0].x)}n.classList.toggle("cv-rolling",gn==="roll")}),i.addEventListener("mousedown",x=>{x.button===1&&x.preventDefault()});let Mr=(x,P)=>{oi={x,y:P}},oi=null,Qi=null,Hs=null,Sr=0;window.addEventListener("keydown",Gs),window.addEventListener("keyup",Gs),window.addEventListener("blur",T);function Gs(x){x.key==="Alt"&&(oi&&x.preventDefault(),x.type==="keyup"&&T())}i.addEventListener("pointermove",x=>{Mr(x.clientX,x.clientY),In.length&&!nn.size&&(x.altKey?Sr||(Sr=requestAnimationFrame(()=>{Sr=0,oi&&In.length&&!bt(oi.x,oi.y,!0)&&T()})):T());let P=nn.get(x.pointerId);if(!P){nn.size||(wr&&n.classList.toggle("cv-rim",Os(x.clientX,x.clientY)),x.pointerType==="mouse"&&ml(x.clientX,x.clientY));return}let L=x.clientX-P.x,q=x.clientY-P.y,Ie=hn(P.x,P.y);if(P.x=x.clientX,P.y=x.clientY,ps+=Math.abs(L)+Math.abs(q),gn==="box"){let xe=n.getBoundingClientRect();Object.assign(fs.style,{left:Math.min(ji.x,P.x)-xe.left+"px",top:Math.min(ji.y,P.y)-xe.top+"px",width:Math.abs(P.x-ji.x)+"px",height:Math.abs(P.y-ji.y)+"px"})}else if(gn==="orbit")Be(-L*.0075,-q*.0075,Bs);else if(gn==="roll")Ve(ri(hn(P.x,P.y)-Ie));else if(gn==="pan")ct(L,q,Bs);else if(gn==="pinch"&&nn.size>=2){let xe=[...nn.values()],Xe=Math.hypot(xe[0].x-xe[1].x,xe[0].y-xe[1].y),Le=Math.atan2(xe[1].y-xe[0].y,xe[1].x-xe[0].x);Ve(ri(Le-oo)),oo=Le,ct(L/2,q/2),Pn>0&&Xe>0&&z(Pn/Xe,(xe[0].x+xe[1].x)/2,(xe[0].y+xe[1].y)/2),Pn=Xe}}),i.addEventListener("pointerleave",()=>{nn.size||n.classList.remove("cv-rim"),Ht=null,oi=null,T(),Fs(null)});let Er=x=>{if(!nn.has(x.pointerId))return;if(gn==="box"){let L=nn.get(x.pointerId);nn.delete(x.pointerId);try{i.releasePointerCapture(x.pointerId)}catch{}fs?.remove(),fs=null,gn=null,co.zoomBox(!1),x.type==="pointerup"&&pl(ji,L);return}let P=nn.size===1&&ps<6&&x.type==="pointerup";nn.delete(x.pointerId);try{i.releasePointerCapture(x.pointerId)}catch{}gn=nn.size===1?"orbit":null,Bs=null,n.classList.remove("cv-rolling"),P&&Vs===1?Qi&&x.timeStamp-Qi.t<450&&Math.hypot(x.clientX-Qi.x,x.clientY-Qi.y)<8?(Qi=null,pn()):Qi={x:x.clientX,y:x.clientY,t:x.timeStamp}:Qi=null,P&&Vs===2?V("menu",{x:x.clientX,y:x.clientY}):P&&Vs===0&&V("tap",{x:x.clientX,y:x.clientY,shift:x.shiftKey,ctrl:x.ctrlKey||x.metaKey})};i.addEventListener("pointerup",Er),i.addEventListener("pointercancel",Er),i.addEventListener("lostpointercapture",Er),i.addEventListener("wheel",x=>{if(x.altKey&&!x.ctrlKey&&!x.metaKey){x.preventDefault();let L=x.deltaY||x.deltaX;if(!L)return;let q=Hs;if(!q||x.timeStamp-q.t>150||Math.sign(L)!==q.s)Hs={t:x.timeStamp,s:Math.sign(L),sum:0,last:x.timeStamp};else{if(q.t=x.timeStamp,q.sum+=Math.abs(L)*(x.deltaMode===1?16:1),q.sum<60||x.timeStamp-q.last<90)return;q.sum=0,q.last=x.timeStamp}Fi(x.clientX,x.clientY,L>0);return}if(e.wheel==="ctrl"&&!x.ctrlKey&&!x.metaKey&&!document.fullscreenElement?.contains(n))return;x.preventDefault();let P=x.deltaY*(x.deltaMode===1?16:x.deltaMode===2?120:1);(!Oi||Math.hypot(x.clientX-Oi.x,x.clientY-Oi.y)>3||x.timeStamp-Oi.t>400)&&(Oi={x:x.clientX,y:x.clientY,p:vi(x.clientX,x.clientY)}),Oi.t=x.timeStamp,z(Math.exp(Math.max(-150,Math.min(150,P))*(x.ctrlKey?.012:.0016)),x.clientX,x.clientY,Oi.p)},{passive:!1}),i.addEventListener("dblclick",()=>{ne.axis!=="off"&&(ne.flip=!ne.flip,me(),Mn())});let gl=new Map([[X,1.1],[K,1],[et,1.8],[tt,3],[Ke,2.5]]),Bi=()=>{let x=n.clientWidth,P=n.clientHeight;if(!x||!P)return;t.setSize(x,P,!1);let L=t.getDrawingBufferSize(new Pt);for(let q of te)q.resolution.copy(L),q.linewidth=(gl.get(q)||1)*N();le()},ao=new ResizeObserver(Bi);ao.observe(n),function x(){R||(requestAnimationFrame(x),Pe&&(Pe=!1,t.render(s,a),V("frame")))}(),Bi();let ei=x=>+x.toFixed(4);function vl(){return{q:Me.q.toArray().map(ei),t:Me.target.toArray().map(ei),d:ei(Me.dist),o:ne.ortho?1:0,e:ne.edges?1:0,te:ne.tangent?1:0,ph:ne.photo?1:0,r:it?.results?.length?ne.result:void 0,x:ei(ne.explode),s:ne.axis==="off"?null:{n:ne.normal.toArray().map(ei),at:ei(ne.at),f:ne.flip?1:0,p:ne.preset},hide:B.filter(x=>!x.on).map(x=>x.k),see:B.filter(x=>x.see).map(x=>x.k),pose:$n()?Object.fromEntries(At.filter(x=>x.joint).map(x=>[x.n,ei(x.q)])):void 0}}function oa(x){if(x){if(x.s!==void 0&&(Yt=null),x.q&&Me.q.fromArray(x.q).normalize(),x.t&&Me.target.fromArray(x.t),x.d&&(Me.dist=x.d),x.o!==void 0&&(ne.ortho=!!x.o),x.e!==void 0&&(ne.edges=!!x.e),x.te!==void 0&&(ne.tangent=!!x.te),x.x!==void 0&&(ne.explode=x.x),x.hide){let P=new Set(x.hide);for(let L of B)L.on=!P.has(L.k)}if(x.see){let P=new Set(x.see);for(let L of B)L.see=P.has(L.k)}for(let P of At)P.joint&&(P.q=x.pose?.[P.n]??P.joint.home??0);Vn(),x.r!==void 0&&x.r!==ne.result&&A(x.r),x.s?(ne.normal.fromArray(x.s.n),ne.axis="n",ne.at=x.s.at,ne.flip=!!x.s.f,ne.preset=x.s.p??-1):x.s===null&&(ne.axis="off"),x.ph!==void 0&&!!x.ph!==ne.photo&&Ee(!!x.ph),me(),le()}}let co={THREE:Vh,renderer:t,scene:s,canvas:i,host:n,get camera(){return a},get model(){return it},get items(){return B},state:ne,cam:Me,clip:f,cutLines:rt,get cutRange(){return be},edgeMat:X,load(x,P={}){jn(x,!!P.keepView)},view:xt,fit:pn,snap:an,turn:Be,roll:Ve,pan:ct,zoom:z,faceCut:Mn,section:ht,preset:Zt,place:le,tint:yt,get beforeCut(){return Yt},set beforeCut(x){Yt=x},setExplode(x){ne.explode=+x||0,me(),le()},setEdges(x){ne.edges=!!x,me()},setTangent(x){ne.tangent=!!x,me()},setPhoto:Ee,setOrtho(x){ne.ortho=!!x,le()},setCut(x){ne.at=x,ne.preset=-1,me()},flipCut(){ne.flip=!ne.flip,me()},show(x,P=!0){let L=new Set([].concat(x));for(let q of B)(L.has(q.p.n)||L.has(q.k))&&(q.on=P);me()},showAll(){for(let x of B)x.on=!0;me()},setSeeThrough(x,P){for(let L of[].concat(x))B[L]&&(B[L].see=!!P);me()},clearSeeThrough(){for(let x of B)x.see=!1;me()},get zoomBoxArmed(){return zs},emit:V,get hovered(){return pt},get bodies(){return At},get joints(){return At.filter(x=>x.joint).map(x=>({n:x.joint.n||x.n,body:x.n,q:x.q,lo:x.joint.lo??-180,hi:x.joint.hi??180,home:x.joint.home??0,type:x.joint.type||"turn"}))},setJoint:Ui,resetPose(){for(let x of At)x.joint&&(x.q=x.joint.home??0);Vn(),me(),le(),V("pose",null)},zoomBox(x=!0){zs=!!x,n.classList.toggle("cv-boxing",zs)},only(x){let P=new Set([].concat(x));for(let L of B)L.on=P.has(L.p.n)||P.has(L.k);me()},refresh:me,shown:sn,get under(){return ne.under},setUnder(x){return x&&B.every(P=>P.on)?!1:(!!x!==ne.under&&(T(),ne.under=!!x,me(),V("side",ne.under?"under":"up")),!0)},ghostStep(x){return oi?Fi(oi.x,oi.y,x):!1},clearGhosts:T,get ghosts(){return In.map(x=>x.k)},setResult:A,setBend:G,valueAt:ce,limitOf:re,resultOn:y,select:dt,hitAt:bt,pointAt:sa,pickAt:Gt,toScreen:ro,perPixel:He,compare:fl,getState:vl,setState:oa,theme:Z,get picked(){return pe},get selection(){return Tt},setSelection:Ns,toggle:_r,hover:Fs,entity:mn,marks:Qt,facesOf:rl,clearSelection(){Ns([])},on(x,P){return(w[x]||(w[x]=[])).push(P),()=>{w[x]=w[x].filter(L=>L!==P)}},redraw(){Pe=!0},renderNow(){t.render(s,a)},dispose(){R=!0,window.removeEventListener("keydown",Gs),window.removeEventListener("keyup",Gs),window.removeEventListener("blur",T),ao.disconnect(),t.dispose(),i.remove()}};return co}async function na(n,e={}){let t=n.THREE,{renderer:i,scene:s}=n,r=e.style||"light",o=i.getContext(),a=Math.min(8192,o.getParameter(o.MAX_RENDERBUFFER_SIZE),o.getParameter(o.MAX_TEXTURE_SIZE)),c=n.host.clientWidth||800,h=n.host.clientHeight||600,u=e.scale||2,d=Math.round((e.width||c)*u),f=Math.round((e.height||h)*u),m=Math.min(1,a/d,a/f,Math.sqrt(4e7/(d*f)));if(m<1){if(e.ortho)throw new Error(`${d} x ${f} px is more than this browser renders (${a} px a side)`);d=Math.floor(d*m),f=Math.floor(f*m),u*=m}let l=e.ink??Math.max(1,.9*u),b=Math.cos((e.crease??28)*Math.PI/180),v=e.background??"#ffffff",p=v==="transparent",S=n.camera,I={l:S.left,r:S.right,t:S.top,b:S.bottom,a:S.aspect};if(e.ortho){let ae=t.Vector3,Ee=e.ortho,le=new ae(...Ee.center),He=new ae(...Ee.look).normalize(),Se=new ae(...Ee.up).normalize(),ct=d/2/Ee.pxPerUnit,z=f/2/Ee.pxPerUnit,we=new t.Box3;for(let Ve of n.items)Ve.holder.visible&&we.expandByObject(Ve.holder);let se=we.isEmpty()?1e3:we.getSize(new ae).length()+le.distanceTo(we.getCenter(new ae)),ve=2*se+10;S=new t.OrthographicCamera(-ct,ct,z,-z,.1,2*ve+2*se),S.position.copy(le).addScaledVector(He,-ve),S.up.copy(Se),S.lookAt(le),S.updateProjectionMatrix(),S.updateMatrixWorld();let Be=s.children.find(Ve=>Ve.isDirectionalLight);Be&&(Be.position.copy(S.position).addScaledVector(new ae().setFromMatrixColumn(S.matrixWorld,0),-.4*ve).addScaledVector(new ae().setFromMatrixColumn(S.matrixWorld,1),.6*ve),Be.target.position.copy(le),Be.target.updateMatrixWorld())}else{if(S.isOrthographicCamera){let ae=(S.top-S.bottom)/2;S.left=-ae*d/f,S.right=ae*d/f}else S.aspect=d/f;S.updateProjectionMatrix()}let M=n.items,O=[],D=ae=>{ae&&ae.visible&&(ae.visible=!1,O.push(ae))};for(let ae of M)D(ae.line),D(ae.soft);for(let ae of n.marks||[])D(ae);D(n.cutLines);let N=s.background,U=i.toneMapping,E=i.outputColorSpace,_=new t.WebGLRenderTarget(d,f,{stencilBuffer:!0,depthBuffer:!0}),F=(ae,Ee,le)=>{let He=M.map(we=>we.mesh.material),Se=M.map(we=>we.cap.material),ct=M.map(we=>we.mesh.visible);M.forEach((we,se)=>{let ve=ae(we,se);ve?we.mesh.material=ve:we.mesh.visible=!1,we.cap.material=Ee(we,se)}),s.background=new t.Color(le),i.toneMapping=t.NoToneMapping,i.setRenderTarget(_),i.clear(),i.render(s,S);let z=new Uint8Array(d*f*4);return i.readRenderTargetPixels(_,0,0,d,f,z),i.setRenderTarget(null),M.forEach((we,se)=>{we.mesh.material=He[se],we.cap.material=Se[se],we.mesh.visible=ct[se]}),z},W={clippingPlanes:[n.clip],side:t.DoubleSide},X=(ae,Ee)=>{let le=ae.capMat.clone();return le.color=new t.Color(Ee),le.transparent=!1,le.opacity=1,le.toneMapped=!1,le},K=[],te=ae=>(K.push(ae),ae),Q={},j=performance.now(),Te=ae=>{let Ee=performance.now();Q[ae]=Math.round(Ee-j),j=Ee},Re=F((ae,Ee)=>ae.p.a<1?null:te(new t.MeshBasicMaterial({color:Ee+1,toneMapped:!1,...W})),(ae,Ee)=>te(X(ae,8388608|Ee+1)),0),ke=n.clip.normal.clone().transformDirection(S.matrixWorldInverse),et=new t.Color(ke.x*.5+.5,ke.y*.5+.5,ke.z*.5+.5),rt=F(ae=>ae.p.a<1?null:te(new t.MeshNormalMaterial(W)),ae=>te(X(ae,et)),0);_.dispose();let fe=null;try{let ae=new t.WebGLRenderTarget(d,f,{stencilBuffer:!0,depthBuffer:!0,type:t.FloatType}),Ee=z=>{let we=z.capMat,se=new t.MeshDepthMaterial({side:t.DoubleSide});for(let ve of["stencilWrite","stencilRef","stencilFunc","stencilFail","stencilZFail","stencilZPass","polygonOffset","polygonOffsetFactor","polygonOffsetUnits"])se[ve]=we[ve];return te(se)},le=M.map(z=>z.mesh.material),He=M.map(z=>z.cap.material),Se=M.map(z=>z.mesh.visible);M.forEach(z=>{z.p.a<1||z.see?z.mesh.visible=!1:z.mesh.material=te(new t.MeshDepthMaterial(W)),z.cap.material=Ee(z)}),s.background=new t.Color(0),i.setRenderTarget(ae),i.clear(),i.render(s,S);let ct=new Float32Array(d*f*4);i.readRenderTargetPixels(ae,0,0,d,f,ct),i.setRenderTarget(null),M.forEach((z,we)=>{z.mesh.material=le[we],z.cap.material=He[we],z.mesh.visible=Se[we]}),ae.dispose(),fe=ct}catch{fe=null}Te("id, normal and depth passes");let ge=document.createElement("canvas");ge.width=d,ge.height=f;let De=ge.getContext("2d",{willReadFrequently:!0});if(s.background=new t.Color(p?"#ffffff":v),n.tint?.(),i.toneMapping=U,r==="lines")De.fillStyle=p?"#ffffff":v,De.fillRect(0,0,d,f);else{let ae=M.map(Se=>Se.mesh.material),Ee=M.map(Se=>Se.cap.material);r==="light"&&M.forEach(Se=>{let ct=new t.Color(Se.p.c).lerp(new t.Color(1,1,1),.72);Se.mesh.material=te(new t.MeshStandardMaterial({color:ct,roughness:.9,metalness:0,transparent:Se.p.a<1||!!Se.see,opacity:Se.see?.15:Se.p.a,depthWrite:Se.p.a>=1&&!Se.see,...W,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})),Se.cap.material=te(X(Se,"#ffffff"))});let le=i.getPixelRatio(),He=i.getSize(new t.Vector2);i.setPixelRatio(1),i.setSize(d,f,!1),i.render(s,S),De.drawImage(i.domElement,0,0),i.setPixelRatio(le),i.setSize(He.x,He.y,!1),M.forEach((Se,ct)=>{Se.mesh.material=ae[ct],Se.cap.material=Ee[ct]})}for(let ae of K)ae.dispose();s.background=N,n.tint?.(),i.toneMapping=U,i.outputColorSpace=E;for(let ae of O)ae.visible=!0;e.ortho?n.place():(Object.assign(S,{left:I.l,right:I.r,top:I.t,bottom:I.b}),I.a&&(S.aspect=I.a),S.updateProjectionMatrix()),n.redraw(),Te("shading");let Ne=De.getImageData(0,0,d,f),Qe=Ne.data,tt=d*f,Ke=new Int32Array(tt),ne=new Float32Array(tt),Me=new Float32Array(tt),ut=new Float32Array(tt);for(let ae=0;ae<f;ae++)for(let Ee=0;Ee<d;Ee++){let le=((f-1-ae)*d+Ee)*4,He=ae*d+Ee;Ke[He]=Re[le]<<16|Re[le+1]<<8|Re[le+2],ne[He]=rt[le]/127.5-1,Me[He]=rt[le+1]/127.5-1,ut[He]=rt[le+2]/127.5-1}x0(Ke,d,f);let H=new Uint8Array(tt),At=(ae,Ee)=>Ke[ae]!==Ke[Ee]||Ke[ae]&&ne[ae]*ne[Ee]+Me[ae]*Me[Ee]+ut[ae]*ut[Ee]<b,it=null,B=0;if(fe){it=new Float32Array(tt);let ae=S.near,Ee=S.far,le=S.isOrthographicCamera;for(let He=0;He<f;He++)for(let Se=0;Se<d;Se++){let ct=1-fe[((f-1-He)*d+Se)*4];it[He*d+Se]=le?ae+ct*(Ee-ae):ae*Ee/(Ee-ct*(Ee-ae))}B=(e.stepPx??1)*(le?(S.top-S.bottom)/f:2*Math.tan(S.fov*Math.PI/360)/f)}let pe=(ae,Ee,le,He)=>{if(!it||!Ke[ae]||!Ke[Ee]||!Ke[le]||!Ke[He])return;let Se=S.isOrthographicCamera?B:B*it[Ee],ct=it[Ee]-it[ae],z=it[le]-it[Ee],we=it[He]-it[le];Math.abs(z)>Se&&Math.abs(z-ct)>Se&&Math.abs(z-we)>Se&&(H[z>0?Ee:le]=1)};for(let ae=0;ae<f;ae++)for(let Ee=0;Ee<d;Ee++){let le=ae*d+Ee;Ee+1<d&&At(le,le+1)&&(H[le]=1),ae+1<f&&At(le,le+d)&&(H[le]=1),Ee>0&&Ee+2<d&&pe(le-1,le,le+1,le+2),ae>0&&ae+2<f&&pe(le-d,le,le+d,le+2*d)}let Pe=_0(H,d,f,l),be=e.hatch??r!=="shaded",R=Math.max(5,7*u),w=Math.max(.6,.45*u),V=y0(e.inkColor||"#1a1a1a"),he=r==="shaded"?.6:1;for(let ae=0;ae<tt;ae++){let Ee=ae*4,le=Pe[ae]/255*he,He=Ke[ae];if(be&&He&8388608){let Se=He&65535,ct=ae%d,z=ae/d|0,we=(Se%2?ct+z:ct-z+1e6)+Se*2.3*u,se=Math.abs((we%R+R)%R-R/2);le=Math.max(le,Math.min(1,Math.max(0,w-(R/2-se)+.5))*.55)}if(le>0)for(let Se=0;Se<3;Se++)Qe[Ee+Se]=Qe[Ee+Se]*(1-le)+V[Se]*le;p&&(Qe[Ee+3]=He||Pe[ae]?255:0)}De.putImageData(Ne,0,0),Te("ink");let Z=S.isOrthographicCamera,de=Z?f/(S.top-S.bottom):null;S.updateMatrixWorld();let Ye=ae=>new t.Vector3().setFromMatrixColumn(S.matrixWorld,ae).normalize(),Ue=Ye(2).negate(),Oe=S.position.clone(),yt=e.ortho?new t.Vector3(...e.ortho.center):n.cam?.target||Oe;Oe.addScaledVector(Ue,yt.clone().sub(Oe).dot(Ue));let Ce={right:Ye(0).toArray(),up:Ye(1).toArray(),look:Ue.toArray(),centre:Oe.toArray()};(e.scaleBar??!0)&&Z&&b0(De,d,f,de,u,n.model?.units||"mm"),e.label&&(De.font=`${Math.round(12*u)}px system-ui, sans-serif`,De.fillStyle="#333",De.fillText(e.label,14*u,22*u));let $e=await new Promise(ae=>ge.toBlob(ae,"image/png"));return Te("png"),{blob:$e,width:d,height:f,pxPerUnit:de,frame:Ce,canvas:ge,ids:e.ids?Ke:void 0,timing:Q}}function x0(n,e,t){for(let i=0;i<2;i++){let s=[];for(let r=1;r<t-1;r++)for(let o=1;o<e-1;o++){let a=r*e+o,c=n[a],h=n[a-1],u=n[a+1],d=n[a-e],f=n[a+e];if(!((h===c)+(u===c)+(d===c)+(f===c)>1)){for(let m of[h,u,d,f])if(m!==c&&(h===m)+(u===m)+(d===m)+(f===m)>=3){s.push(a,m);break}}}if(!s.length)break;for(let r=0;r<s.length;r+=2)n[s[r]]=s[r+1]}}function y0(n){let e=parseInt(n.replace("#",""),16);return[e>>16&255,e>>8&255,e&255]}function _0(n,e,t,i){let s=Math.max(0,Math.ceil(i/2)-1),r=new Uint8Array(e*t);if(s===0)for(let a=0;a<n.length;a++)r[a]=n[a]?255:0;else{let a=new Uint8Array(e*t);for(let c=0;c<t;c++){let h=-1e9,u=c*e;for(let d=0;d<e;d++)n[u+d]?h=d:d-h<=s&&(a[u+d]=1);h=1e9;for(let d=e-1;d>=0;d--)n[u+d]?(h=d,a[u+d]=1):h-d<=s&&(a[u+d]=1)}for(let c=0;c<e;c++){let h=-1e9;for(let u=0;u<t;u++){let d=u*e+c;a[d]&&(h=u),u-h<=s&&(r[d]=255)}h=1e9;for(let u=t-1;u>=0;u--){let d=u*e+c;a[d]&&(h=u),h-u<=s&&(r[d]=255)}}}let o=new Uint8Array(e*t);for(let a=1;a<t-1;a++)for(let c=1;c<e-1;c++){let h=a*e+c;if(r[h]){o[h]=255;continue}let u=r[h-1]+r[h+1]+r[h-e]+r[h+e]+(r[h-e-1]+r[h-e+1]+r[h+e-1]+r[h+e+1])/2;o[h]=Math.min(255,u/4)}return o}function b0(n,e,t,i,s,r){let o=e*.18/i,a=10**Math.floor(Math.log10(o)),c=[1,2,5,10].map(m=>m*a).filter(m=>m<=o).pop()||a,h=c*i,u=16*s,d=t-16*s,f=Math.max(1,1.5*s);n.fillStyle="#1a1a1a",n.fillRect(u,d-f,h,f);for(let m of[0,.5,1])n.fillRect(u+m*h-(m===1?f:0),d-(m===.5?4:7)*s,f,(m===.5?4:7)*s);n.font=`${Math.round(11*s)}px system-ui, sans-serif`,n.textBaseline="bottom",n.fillText(`${+c.toPrecision(3)} ${r}`,u,d-9*s)}var ia=new TextDecoder;async function w0(n){let e=new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"));return new Response(e).arrayBuffer()}async function ol(n,e){if(n instanceof ArrayBuffer)return n;if(ArrayBuffer.isView(n))return n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength);if(typeof Blob<"u"&&n instanceof Blob)return n.arrayBuffer();let t=await fetch(n,{cache:"no-cache"});if(!t.ok)throw new Error(`${n}: ${t.status} ${t.statusText}`);if(!e||!t.body)return t.arrayBuffer();let i=+t.headers.get("content-length")||0,s=[],r=t.body.getReader(),o=0;for(;;){let{done:h,value:u}=await r.read();if(h)break;s.push(u),o+=u.length,e(o,i)}let a=new Uint8Array(o),c=0;for(let h of s)a.set(h,c),c+=h.length;return a.buffer}async function al(n,e=""){let t=new Uint8Array(n);t[0]===31&&t[1]===139&&(n=await w0(n),t=new Uint8Array(n));let i=ia.decode(t.subarray(0,5));if(i.startsWith("CVZ1"))return{kind:"model",model:M0(n)};if(xf(n)||/^solid/i.test(i)&&/\.stl$/i.test(e))return{kind:"model",model:vf(n,e)};let s=ia.decode(t.subarray(0,64)).trimStart()[0];if(s==="{"||s==="["){let r=JSON.parse(ia.decode(t));return Array.isArray(r)||r.models?{kind:"index",index:Array.isArray(r)?{models:r}:r}:{kind:"model",model:S0(r)}}if(/^solid/i.test(i))return{kind:"model",model:vf(n,e)};throw new Error(`${e||"file"}: not a model the viewer reads (.cvz, .json, .stl)`)}function M0(n){let e=new DataView(n),t=e.getUint32(4,!0),i=JSON.parse(ia.decode(new Uint8Array(n,8,t))),s=8+t+(4-t%4)%4,r=(c,h)=>c?new h(n,s+c[0],c[1]/h.BYTES_PER_ELEMENT):null,o=(c,h)=>{let u=new Float32Array(c.length),d=[0,1,2].map(f=>(h[f+3]-h[f])/65535);for(let f=0;f<c.length;f+=3)for(let m=0;m<3;m++)u[f+m]=h[m]+c[f+m]*d[m];return u},a=i.meshes.map(c=>{let h=r(c.i,c.w===2?Uint16Array:Uint32Array);return{pos:o(r(c.p,Uint16Array),c.bb),idx:h instanceof Uint32Array?h.slice():Uint32Array.from(h),edges:c.e?o(r(c.e,Uint16Array),c.bb):null,soft:c.s?o(r(c.s,Uint16Array),c.bb):null,faces:c.f?gf(c.f):null,edgeInfo:c.g?gf(c.g):null}});return(i.results||[]).forEach((c,h)=>{var u,d;for(let[f,[m,l,b,v]]of Object.entries(c.f||{}))((u=a[f]).res||(u.res=[]))[h]=Float32Array.from(r([m,l],Uint16Array),p=>b+p/65535*(v-b));for(let[f,[m,l,b]]of Object.entries(c.d||{}))((d=a[f]).mov||(d.mov=[]))[h]=Float32Array.from(r([m,l],Int16Array),v=>v/32767*b)}),$h(i,a)}function gf(n){let e=0;return n.map(([t,i,s,...r])=>{let o={t0:e,n:t,type:i,size:s,v:r};return e+=t,o})}function S0(n){let e=s=>{let r=atob(s),o=new Uint8Array(r.length);for(let a=0;a<r.length;a++)o[a]=r.charCodeAt(a);return o.buffer},t=n.meshes.map(s=>({pos:new Float32Array(e(s.p)),idx:s.w===2?Uint32Array.from(new Uint16Array(e(s.i))):new Uint32Array(e(s.i)),edges:null,soft:null})),i=n.parts.map(s=>({...s,e:typeof s.e=="number"&&s.e?[0,0,8*s.e]:s.e}));return $h({...n,parts:i},t)}function $h(n,e){return{title:n.title||"",units:n.units||"mm",note:n.note||"",time:n.time||"",v:n.v,views:n.views||[],meta:n.meta||{},out:n.out,bodies:n.bodies||[],results:(n.results||[]).map(({f:t,d:i,...s})=>({...s,bends:!!i})),meshes:e,parts:n.parts.map((t,i)=>({n:t.n||`part ${i+1}`,g:t.g||"",c:t.c||"#a8adb3",a:t.a??1,m:t.m??i,x:t.x||null,e:t.e||null,h:t.h||"",mat:t.mat||"",o:t.o,t:t.t,k:t.k||""}))}}function xf(n){return n.byteLength<84?!1:84+new DataView(n).getUint32(80,!0)*50===n.byteLength}function vf(n,e){let t;if(xf(n)){let a=new DataView(n),c=a.getUint32(80,!0);t=new Float32Array(c*9);for(let h=0;h<c;h++)for(let u=0;u<9;u++)t[h*9+u]=a.getFloat32(84+h*50+12+u*4,!0)}else{let a=[...ia.decode(n).matchAll(/vertex\s+(\S+)\s+(\S+)\s+(\S+)/g)].flatMap(c=>[+c[1],+c[2],+c[3]]);t=Float32Array.from(a)}let i=new Map,s=[],r=new Uint32Array(t.length/3);for(let a=0;a<t.length;a+=3){let c=t[a]+","+t[a+1]+","+t[a+2],h=i.get(c);h===void 0&&(h=s.length/3,i.set(c,h),s.push(t[a],t[a+1],t[a+2])),r[a/3]=h}let o=e.replace(/\.[^.]+$/,"").split("/").pop()||"mesh";return $h({title:o,parts:[{n:o,c:"#a8adb3"}]},[{pos:Float32Array.from(s),idx:r,edges:null,soft:null}])}var E0="rgba(255,255,255,0.82)";function Yh(n){let e=1/0,t=1/0,i=-1/0,s=-1/0;for(let[r,o]of n)e=Math.min(e,r),t=Math.min(t,o),i=Math.max(i,r),s=Math.max(s,o);return[Math.floor(e),Math.floor(t),Math.ceil(i)-Math.floor(e)+1,Math.ceil(s)-Math.floor(t)+1]}function yf(n,e,t){let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++)n[s][1]>t!=n[r][1]>t&&e<(n[r][0]-n[s][0])*(t-n[s][1])/(n[r][1]-n[s][1])+n[s][0]&&(i=!i);return i}function _f(n,e,t=0,i=0){n.beginPath(),e.forEach(([s,r],o)=>o?n.lineTo(s-t,r-i):n.moveTo(s-t,r-i)),n.closePath()}function Zh(n,e,t){let[i,s,r,o]=Yh(e),a=document.createElement("canvas");a.width=Math.max(1,r),a.height=Math.max(1,o);let c=a.getContext("2d");_f(c,e,i,s),c.clip();for(let h of n)c.drawImage(h,-i,-s);if(t){let h=c.getImageData(0,0,a.width,a.height),u=h.data;for(let d=0;d<u.length;d+=4)u[d]>244&&u[d+1]>244&&u[d+2]>244&&(u[d+3]=0);c.putImageData(h,0,0)}return{c:a,bx:i,by:s}}function cl(n,e,t){let{c:i,bx:s,by:r}=Zh([n.canvas],e.poly,t);n.save(),_f(n,e.poly),t?(n.fillStyle=E0,n.fill()):(n.globalCompositeOperation="destination-out",n.fill()),n.restore(),n.drawImage(i,s+e.dx,r+e.dy)}async function wf(n){if(n){let e=T0(n);if(await e.ping())return e}return Jh()}function T0(n){n=n.replace(/\/$/,"");let e=async s=>{let r=await fetch(n+s,{cache:"no-store",targetAddressSpace:"loopback"});if(!r.ok)throw new Error((await r.json().catch(()=>({}))).error||`${r.status}`);return r},t=async(s,r,o)=>{let a=await fetch(n+s,{method:"POST",body:r,targetAddressSpace:"loopback",...o?{headers:{"Content-Type":"application/json"}}:{}}),c=await a.json().catch(()=>({}));if(!a.ok||c.ok===!1)throw new Error(c.error||`${a.status}`);return c},i=async s=>{let r=new Uint8Array(await s.arrayBuffer()),o="";for(let a=0;a<r.length;a+=32768)o+=String.fromCharCode.apply(null,r.subarray(a,a+32768));return btoa(o)};return{kind:"server",api:n,where:"the sketches folder on this computer",async ping(){try{return(await fetch(n+"/api/ping",{cache:"no-store",signal:AbortSignal.timeout(1500),targetAddressSpace:"loopback"})).ok}catch{return!1}},async importShot(s,r){let o=await t("/api/underlay",JSON.stringify({...s,image_png_b64:await i(r)}),!0);return{set:o.set||"shots",view:o.view}},async sheet(s,r){return{...await(await e(`/api/sheet?set=${encodeURIComponent(s)}&view=${encodeURIComponent(r)}`)).json(),store:"server"}},async underlay(s){return(await e(s.underlay)).blob()},async file(s,r,o){let a={png:".png",json:".pad.json",under:".underlay.png"}[o];try{return await(await e(`${s.stem}${r}${a}?t=${Date.now()}`)).blob()}catch{return null}},async save(s,r,o,a,c=""){await t(`/api/save/${s.set}/${s.view}/${r}.${o}${c}`,a)},async del(s,r){await t(`/api/delete/${s.set}/${s.view}/${r}`,null)},async gallery(){return(await(await e("/api/gallery")).json()).map(r=>({...r,img:async()=>(await e(r.img)).blob()}))},async agents(){return(await e("/api/agents")).json().catch(()=>[])},async send(s){return t("/api/send",JSON.stringify(s),!0)}}}var A0="cadview-sketches",bf=null;function C0(){return bf||(bf=new Promise((n,e)=>{let t=indexedDB.open(A0,1);t.onupgradeneeded=()=>{t.result.createObjectStore("pics",{keyPath:"id"}),t.result.createObjectStore("files")},t.onsuccess=()=>n(t.result),t.onerror=()=>e(t.error)})),bf}async function Zi(n,e,t){let i=await C0();return new Promise((s,r)=>{let o=i.transaction(n,e),a;Promise.resolve(t(...[].concat(n).map(c=>o.objectStore(c)))).then(c=>{a=c}),o.oncomplete=()=>s(a),o.onerror=()=>r(o.error),o.onabort=()=>r(o.error)})}var io=n=>new Promise((e,t)=>{n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error)});function Jh(){let n=(t,i,s)=>`${t.view}/${i}.${s}`,e=async t=>{let i=await Zi("files","readonly",s=>io(s.getAllKeys(IDBKeyRange.bound(t+"/",t+"/\uFFFF"))));return[...new Set(i.map(s=>+(/\/(\d+)\.png$/.exec(s)||[])[1]).filter(Boolean))].sort((s,r)=>s-r)};return{kind:"browser",where:"this browser only, until the sketches server can be reached",async ping(){return!0},async importShot(t,i){let s="b"+Date.now().toString(36),{image_png_b64:r,...o}=t;return await Zi(["pics","files"],"readwrite",(a,c)=>{a.put({id:s,req:o,t:Date.now(),taken:new Date().toISOString().slice(0,19).replace("T"," ")}),c.put(i,s+"/picture")}),{set:"browser",view:s}},async sheet(t,i){let s=await Zi("pics","readonly",o=>io(o.get(i)));if(!s)throw new Error("no picture "+i+" in this browser");let r=s.req;return{set:"browser",view:i,store:"browser",width_px:r.width_px,height_px:r.height_px,px_per_mm:r.px_per_mm||null,to_scale:!!r.to_scale,model:r.version_name||r.model||"",version:r.version,label:r.view||"",sheets:await e(i),views:[]}},async underlay(t){return Zi("files","readonly",i=>io(i.get(t.view+"/picture")))},async file(t,i,s){let r=await Zi("files","readonly",o=>io(o.get(n(t,i,s))));return r?r instanceof Blob?r:new Blob([r]):null},async save(t,i,s,r,o=""){let a=r instanceof Blob?r:new Blob([r],{type:"application/json"});await Zi(["files","pics"],"readwrite",(c,h)=>{if(c.put(a,n(t,i,s)),s==="png"){let u=h.get(t.view);u.onsuccess=()=>{let d=u.result;d&&(d.ink||(d.ink={}),d.ink[i]=/ink=1/.test(o),d.edited||(d.edited={}),d.edited[i]=/edited=1/.test(o),d.t=Date.now(),h.put(d))}}})},async del(t,i){await Zi("files","readwrite",s=>{for(let r of["png","json","under"])s.delete(n(t,i,r))})},async gallery(){let t=await Zi("pics","readonly",s=>io(s.getAll())),i=[];for(let s of t)for(let r of await e(s.id)){if(!s.ink?.[r])continue;let o=s.req;i.push({set:"browser",view:s.id,n:r,t:s.t/1e3,local:!0,model:o.model||"",version:o.version,version_name:o.version_name||"",taken:s.taken,img:()=>R0(this,s.id,r)})}return i},async agents(){return[]},async send(){throw new Error("the sketches server is not running: the sketch is kept in this browser and goes to the server next time")},async syncTo(t){let i=await Zi("pics","readonly",r=>io(r.getAll())),s=0;for(let r of i){let o=(await e(r.id)).filter(c=>r.ink?.[c]),a={view:r.id};if(o.length){let c=await this.underlay(a),h=await t.importShot({...r.req,taken:r.taken},c),u=await t.sheet(h.set,h.view);for(let d of o){let f=await this.file(a,d,"under");f&&await t.save(u,d,"under",f),await t.save(u,d,"png",await this.file(a,d,"png"),`?ink=1&edited=${r.edited?.[d]?1:0}`);let m=await this.file(a,d,"json");m&&await t.save(u,d,"json",m)}s++}await Zi(["pics","files"],"readwrite",(c,h)=>{c.delete(r.id),h.delete(IDBKeyRange.bound(r.id+"/",r.id+"/\uFFFF"))})}return s}}}async function R0(n,e,t){let i={view:e},[s,r,o]=await Promise.all([n.underlay(i),n.file(i,t,"under"),n.file(i,t,"png")]),a=await createImageBitmap(r||s),c=new OffscreenCanvas(a.width,a.height),h=c.getContext("2d");return h.drawImage(a,0,0),o&&h.drawImage(await createImageBitmap(o),0,0),c.convertToBlob({type:"image/jpeg",quality:.8})}var ll={red:"rgb(220,40,40)",blue:"rgb(40,80,220)",green:"rgb(40,160,60)",black:"rgb(20,20,20)"},Mf=[.3,.6,1.2],Sf=5,Ef=.45,I0=1200,P0="http://www.w3.org/2000/svg",L0={draw:"Pen draws \xB7 right button + drag pans \xB7 middle button + drag zooms (up = in), middle click fits",lasso1:"Lasso, step 1 of 2: draw a loop round what you want to move",lasso2:"Lasso, step 2 of 2: put the pen down inside the loop and drag \xB7 tap outside to start over \xB7 a colour to draw again",lasso3:"Let go to drop it \xB7 it stays selected, so you can drag again \xB7 undo puts it back",looping:"Close the loop round it, then lift the pen"},Tf={erase:'<path d="M4 16l8-8 6 6-5 5H8z M9 19h11"/>',lasso:'<path d="M12 4c5 0 8 2.5 8 5.5S16.5 15 12 15c-1.5 0-3-.3-4-.8" stroke-dasharray="2.5 2.5"/><path d="M8 14.2C5.5 13.3 4 11.6 4 9.5 4 6.5 7.5 4 12 4"/><path d="M7 14.5c-1 1.5-1 3.5 1 4.5"/>',undo:'<path d="M9 7L4 12l5 5 M4 12h11a5 5 0 010 10h-3"/>',redo:'<path d="M15 7l5 5-5 5 M20 12H9a5 5 0 000 10h3"/>',zout:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20 20 M7.5 10.5h6"/>',zin:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20 20 M7.5 10.5h6 M10.5 7.5v6"/>',fit:'<path d="M4 9V4h5 M15 4h5v5 M20 15v5h-5 M9 20H4v-5"/>',fade:'<circle cx="12" cy="12" r="7"/><path d="M12 5v14"/>',bin:'<path d="M5 7h14 M10 7V5h4v2 M7 7l1 12h8l1-12 M10.5 10.5v5.5 M13.5 10.5v5.5"/>'},St=(n,e={},...t)=>{let i=document.createElement(n);for(let[s,r]of Object.entries(e))r!=null&&r!==!1&&(s==="text"?i.textContent=r:s==="html"?i.innerHTML=r:s.startsWith("on")?i[s]=r:i.setAttribute(s,r===!0?"":r));return i.append(...t.filter(Boolean)),i},On=(n,e,t={})=>St("button",{type:"button","data-tip":e,"aria-label":n?null:e.split(/[.:(]/)[0],text:n,...t}),Ds=(n,e,t={})=>On("",e,{class:"cv-sk-ic",html:`<svg viewBox="0 0 24 24" aria-hidden="true">${Tf[n]}</svg>`,...t}),k0=n=>new Promise((e,t)=>{let i=new Image;i.onload=()=>e(i),i.onerror=()=>t(new Error("picture did not load")),i.src=n}),Kh=(n,e)=>[(n[0]+e[0])/2,(n[1]+e[1])/2,(n[2]+e[2])/2],hl=n=>new Promise(e=>n.toBlob(e,"image/png"));function Af(n,e){let t=e.say||(()=>{}),i=null,s={ink:"red",size:1,erase:!1,select:!1},r=null,o=null,a={s:1,x:0,y:0},c=null,h=null,u=!1,d=!1,f=!1,m=[],l=y=>{let A=URL.createObjectURL(y);return m.push(A),A},b=async y=>y?k0(l(y)):null,v=Object.keys(ll).map(y=>On("",{red:"Red: structure, load path (R)",blue:"Blue: cables, clearance (U)",green:"Green: alternatives, notes (G)",black:"Black: general (K)"}[y],{class:"cv-sk-ink","data-ink":y,onclick:()=>Vn(y)})),p=[0,1,2].map(y=>On("",["Fine (1)","Medium (2)","Bold (3)"][y],{class:"cv-sk-size",html:`<i style="--d:${[4,8,13][y]}px"></i>`,onclick:()=>{s.size=y,Rn()}})),S={erase:Ds("erase","Eraser (E). The pen's eraser end works too",{onclick:()=>{s.erase=!s.erase,$n(!1)}}),lasso:On("Lasso","Select: draw round an area, then drag from inside it to move picture and ink together (L)",{class:"cv-sk-lasso",html:`<svg viewBox="0 0 24 24" aria-hidden="true">${Tf.lasso}</svg><span>Lasso</span>`,onclick:()=>$n(!s.select)}),undo:Ds("undo","Undo (Cmd+Z)",{onclick:()=>V()}),redo:Ds("redo","Redo (Shift+Cmd+Z)",{onclick:()=>he()}),zout:Ds("zout","Zoom out (\u2212)",{onclick:()=>ne(1/1.5)}),zpct:St("span",{class:"cv-sk-pct","data-tip":"100 % is one picture pixel per screen pixel"}),zin:Ds("zin","Zoom in (+)",{onclick:()=>ne(1.5)}),fit:Ds("fit","Fit (0, or a middle click)",{onclick:()=>{tt(),De=!1}}),fade:Ds("fade","Fade the picture under the ink (F)",{onclick:()=>{_.classList.toggle("cv-sk-faded"),S.fade.setAttribute("aria-pressed",String(_.classList.contains("cv-sk-faded")))}}),prev:On("\u2039","The sheet before ([)",{class:"cv-sk-step",onclick:()=>Be(-1)}),which:St("span",{class:"cv-sk-which"}),next:On("\u203A","The sheet after (])",{class:"cv-sk-step",onclick:()=>Be(1)}),add:On("New sheet","A blank sheet on this picture; the one you are on is kept",{onclick:()=>Ve()}),del:Ds("bin","Delete this sheet (asks first; it is filed away, never erased)",{onclick:()=>gt()}),list:On("Sketches","Every sketch you have kept, newest first: open one to look at it or draw more",{"aria-expanded":"false",onclick:()=>xt()}),copy:On("Copy","Copy this sheet, picture and ink together, to paste anywhere",{onclick:()=>pn()}),down:On("Download","Save this sheet, picture and ink together, as a PNG",{onclick:()=>Yt()}),send:On("Send to agent","Send this sheet, and a note if you like, to an agent",{"aria-expanded":"false",onclick:()=>cn(j,S.send)}),help:On("?","Every pen gesture and tool",{"aria-expanded":"false",onclick:()=>cn(Te,S.help)}),done:On("Done","Save and go back to the 3-D view (Esc)",{class:"cv-primary",onclick:()=>Fi()})},I=St("span",{class:"cv-sk-status",role:"status"}),M=St("span",{class:"cv-sk-where"}),O=St("span",{class:"cv-sk-local",hidden:!0,text:"In this browser","data-tip":"The sketches server on this computer could not be reached (not running, or Chrome kept this page from it). Your sketch is kept in this browser and moves to the sketches folder the next time sketch mode reaches the server. Start it with: python -m cadview pad"}),D=St("select",{class:"cv-sk-views",hidden:!0,"data-tip":"The other pictures of this set","aria-label":"Picture",onchange:()=>Ot(r.set,D.value)}),N=(...y)=>St("div",{class:"cv-sk-grp"},...y),U=St("div",{class:"cv-sk-bar"},N(...v),N(S.erase,S.lasso),N(...p),N(S.undo,S.redo),N(S.zout,S.zpct,S.zin,S.fit,S.fade),N(D,S.prev,S.which,S.next,S.add,S.del),St("div",{class:"cv-sk-gap"}),M,O,S.list,S.copy,S.down,S.send,S.help,I,S.done),E=St("img",{alt:"",draggable:"false"}),_=St("div",{class:"cv-sk-stage"},E),F=St("div",{class:"cv-sk-cursor"}),W=St("div",{class:"cv-sk-board"},_,F),X=St("div",{class:"cv-sk-hint"}),K=St("textarea",{rows:"3",placeholder:"A note, if you like (or just send: the sketch is the message)"}),te=St("select",{"aria-label":"Who gets it"}),Q=St("span",{class:"cv-sk-msg"}),ue=On("Send","Save the sheet and send it",{class:"cv-primary",onclick:()=>Mn()}),j=St("div",{class:"cv-sk-panel",hidden:!0},St("b",{text:"Send to agent"}),St("label",{},St("span",{text:"To"}),te),K,St("div",{class:"cv-sk-row"},Q,On("Cancel","Close this",{onclick:()=>cn(j,S.send,!1)}),ue)),Te=St("div",{class:"cv-sk-panel cv-sk-wide",hidden:!0,html:`<b>Sketch</b>
    <h4>Pen</h4><ul><li><b>Draw</b>: pen down. Pressure sets the width.</li><li><b>Pan</b>: hold the pen's lower button and drag.</li>
    <li><b>Zoom</b>: hold the upper button and drag up (in) or down (out). A click of it fits the picture.</li><li><b>Erase</b>: the eraser button, or the pen's eraser end.</li></ul>
    <h4>Move things: the lasso</h4><ol><li>Tap <b>Lasso</b>.</li><li>Draw a loop round what to move.</li><li>Put the pen down inside the loop and drag it.</li><li>It stays selected: drag again to adjust. Tap outside to let go; tap a colour to draw again.</li></ol>
    <p>Picture and ink move together; a faint ghost stays where it came from. Undo puts it back. The agent reads each move in mm.</p>
    <h4>Sheets</h4><p>Each picture keeps its own sheets: \u2039 \u203A steps through them, <b>New sheet</b> starts a blank one, the bin files one away (never erased). It saves by itself, and anything you draw on is kept for good. <b>Sketches</b> lists every one you have kept.</p>
    <h4>Keys (extras)</h4><p>R U G K inks \xB7 E eraser \xB7 L lasso \xB7 1 2 3 sizes \xB7 F fade \xB7 0 fit \xB7 + \u2212 zoom \xB7 [ ] sheets \xB7 Cmd+Z undo \xB7 Esc done</p>`}),Re=St("div",{class:"cv-sk-list",hidden:!0,role:"listbox","aria-label":"Sketches"}),ke=[...n.classList].filter(y=>y==="cv-dark"||y==="cv-light").join(" "),et=St("div",{class:`cv cv-sk ${ke}`,role:"dialog","aria-modal":"true","aria-label":"Sketch"},U,W,X,j,Te,Re),rt=()=>{let y=document.fullscreenElement||document.body;et.parentNode!==y&&y.append(et)};rt(),e.tips?.(et),document.addEventListener("fullscreenchange",rt);function fe(){let y=U.getBoundingClientRect(),A=y.width&&document.elementFromPoint(y.left+Math.min(40,y.width/2),y.top+y.height/2);return A&&!et.contains(A)&&(console.error("cadview sketch: toolbar covered by",A),et.parentNode.append(et),et.style.zIndex="2147483647"),!A||et.contains(A)}let ge=()=>W.getBoundingClientRect(),De=!1;function Ne(){_.style.transform=`translate(${a.x}px,${a.y}px) scale(${a.s})`,o&&(o.T={...a}),S.zpct.textContent=Math.round(a.s*100)+"%",zn()}let Qe=()=>{let y=ge();return Math.min((y.width-24)/r.width_px,(y.height-40)/r.height_px)};function tt(){if(!r)return;let y=ge(),A=Qe();a={s:A,x:(y.width-r.width_px*A)/2,y:(y.height-28-r.height_px*A)/2},Ne()}function Ke(y,A,G){De=!0;let ce=Math.min(4,Math.max(Qe()*.5,a.s*G)),me=ce/a.s;a={s:ce,x:y-(y-a.x)*me,y:A-(A-a.y)*me},Ne()}let ne=y=>{let A=ge();Ke(A.width/2,A.height/2,y)},Me=y=>{let A=ge();return[y.clientX-A.left,y.clientY-A.top]},ut=y=>{let[A,G]=Me(y);return[(A-a.x)/a.s,(G-a.y)/a.s]};function H(y,A){y.globalCompositeOperation=A.erase?"destination-out":"source-over",y.strokeStyle=y.fillStyle=ll[A.ink]||ll.black,y.lineCap=y.lineJoin="round"}function At(y,A,G){let ce=G===1?A[0]:Kh(A[G-2],A[G-1]),me=A[G-1],Ge=Kh(A[G-1],A[G]);y.lineWidth=Math.max(.5,me[2]),y.beginPath(),y.moveTo(ce[0],ce[1]),y.quadraticCurveTo(me[0],me[1],Ge[0],Ge[1]),y.stroke()}function it(y,A){let G=A.length;if(G===1){y.beginPath(),y.arc(A[0][0],A[0][1],Math.max(.5,A[0][2]/2),0,7),y.fill();return}let ce=Kh(A[G-2],A[G-1]),me=A[G-1];y.lineWidth=Math.max(.5,me[2]),y.beginPath(),y.moveTo(ce[0],ce[1]),y.lineTo(me[0],me[1]),y.stroke()}let B=(y,A,G)=>{y.save(),H(y,A),G(),y.restore()};function pe(y,A){if(A.move)return cl(y,A,!1);B(y,A,()=>{for(let G=1;G<A.pts.length;G++)At(y,A.pts,G);it(y,A.pts)})}function Pe(y){let A=y.ctx;A.clearRect(0,0,y.canvas.width,y.canvas.height),y.base&&A.drawImage(y.base,0,0),y.strokes.forEach(G=>pe(A,G)),(y.uc||y.uEdited||y.strokes.some(G=>G.move))&&Ce(y)}function be(y){let A=Mf[s.size]*(r.px_per_mm||4)*(h&&h.erase?Sf:1);return y.pointerType!=="pen"?A*.7:A*(.2+.8*Math.pow(y.pressure||0,.8))}function R(y){let[A,G]=ut(y),ce=be(y),me=h.pts,Ge=h.sm;h.raw=[A,G,Ge?Ge[2]:ce],Ge?(Ge[0]+=(A-Ge[0])*Ef,Ge[1]+=(G-Ge[1])*Ef,Ge[2]+=(ce-Ge[2])*.5):h.sm=[A,G,ce];let at=h.sm.map(Ze=>Math.round(Ze*10)/10),je=me[me.length-1];je&&Math.hypot(at[0]-je[0],at[1]-je[1])<.6||(me.push(at),me.length>1&&B(o.ctx,h,()=>At(o.ctx,me,me.length-1)))}function w(){if(!h)return;let y={ink:h.ink,erase:h.erase,pts:h.pts},A=h.raw;if(h=null,!y.pts.length)return;let G=y.pts[y.pts.length-1];A&&Math.hypot(A[0]-G[0],A[1]-G[1])>=.6&&(y.pts.push(A.map(ce=>Math.round(ce*10)/10)),B(o.ctx,y,()=>At(o.ctx,y.pts,y.pts.length-1))),B(o.ctx,y,()=>it(o.ctx,y.pts)),o.strokes.push(y),o.redo=[],le()}function V(){if(!o?.strokes.length)return;Oe();let y=o.strokes.pop();o.uDirty||(o.uDirty=!!y.move),o.redo.push(y),Pe(o),le()}function he(){if(!o?.redo.length)return;Oe();let y=o.redo.pop();o.uDirty||(o.uDirty=!!y.move),o.strokes.push(y),Pe(o),le()}let Z={poly:null,lasso:null,grab:null,float:null},de=document.createElementNS(P0,"svg");de.setAttribute("class","cv-sk-sel"),de.innerHTML='<polygon class="hole"/><polygon class="ants"/><polyline class="lasso"/>';let Ye=y=>y?y.map(A=>A.join(",")).join(" "):"";function Ue(){let[y,A,G]=de.children;A.setAttribute("points",Ye(Z.poly)),G.setAttribute("points",Ye(Z.lasso)),y.setAttribute("points",Ye(Z.grab?.poly)),jn()}function Oe(){Z.poly=Z.lasso=Z.grab=null,Z.float?.remove(),Z.float=null,Ue()}async function yt(y){return y.uc||(y.uc=St("canvas",{class:"cv-sk-uc",width:r.width_px,height:r.height_px}),y.uBase||(y.uBase=E)),y.uc}async function Ce(y){let A=y.strokes.filter(me=>me.move);if(!A.length&&!y.uEdited){y.uc&&(y.uc.remove(),y.uc=null),y===o&&z();return}let G=await yt(y),ce=G.getContext("2d");ce.globalCompositeOperation="source-over",ce.clearRect(0,0,G.width,G.height),ce.drawImage(y.uBase,0,0),A.forEach(me=>cl(ce,me,!0)),y===o&&z()}function $e(y){let[A,G]=ut(y);if(Z.poly&&yf(Z.poly,A,G)){let ce=Zh([o.uc||E,o.canvas],Z.poly,!0);Z.float=ce.c,Z.float.className="cv-sk-float",Object.assign(Z.float.style,{left:ce.bx+"px",top:ce.by+"px"}),Z.grab={x:A,y:G,poly:Z.poly,bx:ce.bx,by:ce.by,dx:0,dy:0},z(),Ue();return}Z.poly=null,Z.lasso=[[Math.round(A),Math.round(G)]],Ue()}function ae(y){let[A,G]=ut(y);if(Z.grab){let ce=Z.grab;ce.dx=Math.round(A-ce.x),ce.dy=Math.round(G-ce.y),Object.assign(Z.float.style,{left:ce.bx+ce.dx+"px",top:ce.by+ce.dy+"px"})}else if(Z.lasso){let ce=Z.lasso[Z.lasso.length-1];Math.hypot(A-ce[0],G-ce[1])>2/a.s&&Z.lasso.push([Math.round(A),Math.round(G)]),Ue()}}async function Ee(){if(Z.grab){let y=Z.grab;if(Z.grab=null,Z.float?.remove(),Z.float=null,y.dx||y.dy){let A={move:!0,poly:y.poly,dx:y.dx,dy:y.dy};o.strokes.push(A),o.redo=[],o.uDirty=!0,cl(o.ctx,A,!1),await Ce(o),Z.poly=y.poly.map(([G,ce])=>[G+y.dx,ce+y.dy]),le()}Ue()}else if(Z.lasso){let y=Z.lasso;Z.lasso=null;let[,,A,G]=Yh(y);Z.poly=y.length>3&&A*a.s>8&&G*a.s>8?y:null,Ue()}}function le(){o&&(o.dirty=!0,Se("unsaved"),clearTimeout(o.timer),o.timer=setTimeout(()=>He(o),I0),Rn())}async function He(y){if(clearTimeout(y.timer),!(!y.dirty||y.deleted)){y.dirty=!1,Se("saving");try{y.uDirty&&y.uc&&await i.save(r,y.n,"under",await hl(y.uc)),y.uDirty=!1;let A=y.history.length+y.strokes.length>0||y.base?1:0;await i.save(r,y.n,"png",await hl(y.canvas),`?ink=${A}&edited=${y.uc?1:0}`),await i.save(r,y.n,"json",new Blob([JSON.stringify({strokes:y.history.concat(y.strokes),resumed_from_png:!!y.base})],{type:"application/json"})),r.sheets.includes(y.n)||r.sheets.push(y.n),e.onSaved?.({set:r.set,view:r.view,n:y.n}),Se(y.dirty?"unsaved":i.kind==="browser"?"saved in this browser":"saved"),ve()}catch(A){y.dirty=!0,Se("not saved, retrying: "+A.message,!0),clearTimeout(y.timer),y.timer=setTimeout(()=>He(y),4e3)}}}function Se(y,A){I.textContent=y,I.classList.toggle("cv-sk-err",!!A)}async function ct(y){let A=St("canvas",{class:"cv-sk-ink-c",width:r.width_px,height:r.height_px}),G={n:y,canvas:A,ctx:A.getContext("2d"),strokes:[],redo:[],history:[],base:null,dirty:!1,T:null};if(r.sheets.includes(y)){try{G.base=await b(await i.file(r,y,"png"))}catch{}try{G.history=JSON.parse(await(await i.file(r,y,"json"))?.text()||"{}").strokes||[]}catch{}if(G.history.some(ce=>ce.move)){G.uEdited=!0;try{G.uBase=await b(await i.file(r,y,"under"))||void 0}catch{}}}return Pe(G),G}function z(){for(let y of[..._.children])y!==E&&y.remove();E.style.visibility=o.uc?"hidden":"visible",o.uc&&_.append(o.uc),de.setAttribute("width",r.width_px),de.setAttribute("height",r.height_px),de.setAttribute("viewBox",`0 0 ${r.width_px} ${r.height_px}`),_.append(o.canvas,de),Z.float&&_.append(Z.float)}function we(y){o=y,Oe(),z(),y.T?(a={...y.T},Ne()):tt(),ve(),Rn()}let se=()=>[...new Set([...r.sheets,o.n])].sort((y,A)=>y-A);function ve(){if(!o)return;let y=se(),A=y.indexOf(o.n);S.which.textContent=`sheet ${A+1}/${y.length}`,S.prev.disabled=A<=0,S.next.disabled=A>=y.length-1}async function Be(y){let A=se(),G=A[A.indexOf(o.n)+y];if(G===void 0)return;await He(o);let ce=o.T,me=await ct(G);me.T=ce,we(me)}async function Ve(){o.dirty=!0,await He(o);let y=await ct(Math.max(0,...r.sheets,o.n)+1);y.T=o.T,we(y),y.dirty=!0,await He(y)}async function gt(){let y=o;if(!confirm(`Delete sheet ${se().indexOf(y.n)+1}?

It leaves the list but is kept in the deleted folder, so it can be brought back.`))return;clearTimeout(y.timer),y.dirty=!1,y.deleted=!0,Oe();try{await i.del(r,y.n)}catch(ce){Se("not deleted: "+ce.message,!0);return}r.sheets=r.sheets.filter(ce=>ce!==y.n);let A=r.sheets.filter(ce=>ce<y.n).pop()??r.sheets[0]??1,G=await ct(A);G.T=y.T,we(G),Se("deleted (kept in deleted/)")}async function Ot(y,A,G,ce){o?.dirty&&await He(o),Se("loading"),r=await i.sheet(y,A),E.src=l(G||await i.underlay(r)),await E.decode().catch(()=>{}),E.width=r.width_px,E.height=r.height_px,_.style.width=r.width_px+"px",_.style.height=r.height_px+"px",D.hidden=!(r.views?.length>1),D.textContent="";for(let me of r.views||[])D.append(St("option",{value:me,text:me,selected:me===r.view}));M.textContent=[r.model||(/^(shots|browser)$/.test(r.set)?"":r.set),r.to_scale?`${+r.px_per_mm.toFixed(2)} px/mm`:"not to scale"].filter(Boolean).join(" \xB7 "),M.dataset.tip=`${r.set} \xB7 ${r.view}`+(r.to_scale?" \xB7 to scale: the ink is read back in mm":" \xB7 orientation only: the ink is read back in pixels")+` \xB7 kept in ${i.where}`,O.hidden=i.kind!=="browser",o=null,De=!1,we(await ct(ce??Math.max(1,...r.sheets))),Se(i.kind==="browser"?"ready (this browser)":"ready"),requestAnimationFrame(fe)}let Vt=!1;async function xt(y=Re.hidden){if(Re.hidden=!y,S.list.setAttribute("aria-expanded",String(y)),S.list.setAttribute("aria-pressed",String(y)),!!y){Re.textContent="Loading\u2026";try{let A=await i.gallery(),G=(e.model||"").toLowerCase(),ce=je=>!G||[je.model,je.version_name].some(Ze=>Ze&&Ze.toLowerCase()===G),me=Vt?A:A.filter(ce);Re.textContent="";let Ge=St("div",{class:"cv-seg"},...[["This model",!1],["All models",!0]].map(([je,Ze])=>On(je,Ze?"Every model's sketches":`Sketches of ${e.model||"this model"}`,{"aria-pressed":String(Vt===Ze),onclick:()=>{Vt=Ze,xt(!0)}})));Re.append(St("div",{class:"cv-sk-lhead"},St("b",{text:"Sketches"}),G?Ge:null,St("span",{class:"cv-sk-lnote",text:`${me.length} kept${i.kind==="browser"?" in this browser":""}`}),On("\u2715","Close the list (Esc)",{class:"cv-x",onclick:()=>xt(!1)}))),me.length||Re.append(St("p",{text:Vt||!G?"Nothing kept yet: a sheet is kept once you draw on it.":`No sketches of ${e.model} yet. "All models" shows the rest.`}));let at=new Map;for(let je of me){let Ze=(Vt?(je.model||je.set)+" \xB7 ":"")+(je.version?"v"+je.version+(je.version_name?" \xB7 "+je.version_name:""):je.version_name||"no version");at.has(Ze)||at.set(Ze,[]),at.get(Ze).push(je)}for(let[je,Ze]of at){let Et=St("div",{class:"cv-sk-cards"});Re.append(St("h4",{text:je}),Et);for(let ht of Ze.slice(0,60)){let Zt=St("img",{alt:""}),It=new Date(ht.t*1e3);Et.append(St("button",{type:"button",class:"cv-sk-card","data-tip":`${ht.view}, sheet ${ht.n} \xB7 ${It.toLocaleString()}${ht.local?" \xB7 in this browser only":""}`,"aria-selected":String(!!r&&ht.set===r.set&&ht.view===r.view&&ht.n===o?.n),onclick:async()=>{xt(!1),await Ot(ht.set,ht.view,null,ht.n)}},Zt,St("span",{text:It.toLocaleDateString(void 0,{month:"short",day:"numeric"})+" "+It.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"})+(ht.n>1?` \xB7 sheet ${ht.n}`:"")}))),ht.img().then(bt=>{Zt.src=l(bt)}).catch(()=>{})}}}catch(A){Re.textContent="Could not list the sketches: "+A.message}}}function an(){let y=St("canvas",{width:r.width_px,height:r.height_px}),A=y.getContext("2d");return A.drawImage(o.uc||E,0,0),A.drawImage(o.canvas,0,0),y}async function pn(){try{await navigator.clipboard.write([new ClipboardItem({"image/png":hl(an())})]),Se("copied: paste it anywhere")}catch(y){Se("not copied ("+y.message+"): use Download",!0)}}async function Yt(){let y=St("a",{href:l(await hl(an())),download:`${(r.model||r.set).replace(/[^\w.-]+/g,"_")}_${r.view}_${o.n}.png`});document.body.append(y),y.click(),y.remove()}async function si(){let y=await i.agents().catch(()=>[]);te.textContent="";for(let G of y)te.append(St("option",{value:G.id,text:G.name}));let A=localStorage.getItem("cadview.agent");A&&y.some(G=>G.id===A)&&(te.value=A),ue.disabled=!y.length,y.length||(Q.textContent=i.kind==="browser"?"Sending needs the sketches server on this computer (python -m cadview pad). The sketch is kept; it goes over next time.":"No agent takes sketches yet (agents.json).")}async function Mn(){let y=te.value;localStorage.setItem("cadview.agent",y),ue.disabled=!0,Q.textContent="Saving the sheet\u2026";try{o.dirty=!0,await He(o),await new Promise(G=>setTimeout(G,1800));let A=await i.send({agent:y,set:r.set,view:r.view,n:o.n,note:K.value});K.value="",Q.textContent=`Sent to ${A.to}.`,Se(`sent to ${A.to}`),setTimeout(()=>cn(j,S.send,!1),1500)}catch(A){Q.textContent="Not sent: "+A.message}ue.disabled=!1}function cn(y,A,G=y.hidden){for(let[ce,me]of[[j,S.send],[Te,S.help]])ce.hidden=ce!==y||!G,me.setAttribute("aria-expanded",String(!ce.hidden));G&&y===j&&(Q.textContent="",si(),K.focus())}function jn(){let y=s.select?Z.grab?"lasso3":Z.lasso?"looping":Z.poly?"lasso2":"lasso1":"draw";X.textContent=L0[y],X.classList.toggle("cv-sk-hl",y!=="draw")}function Rn(){v.forEach(y=>y.setAttribute("aria-pressed",String(!s.erase&&!s.select&&y.dataset.ink===s.ink))),p.forEach((y,A)=>y.setAttribute("aria-pressed",String(A===s.size))),S.erase.setAttribute("aria-pressed",String(s.erase&&!s.select)),S.lasso.setAttribute("aria-pressed",String(s.select)),W.classList.toggle("cv-sk-selecting",s.select),o&&(S.undo.disabled=!o.strokes.length,S.redo.disabled=!o.redo.length),jn(),zn()}function zn(){if(!r)return;let y=Math.max(4,Mf[s.size]*(r.px_per_mm||4)*(s.erase?Sf:1)*a.s);F.style.width=F.style.height=y+"px",F.style.borderColor=s.erase?"rgba(0,0,0,.6)":ll[s.ink]}let Vn=y=>{s.ink=y,s.erase=s.select=!1,Oe(),Rn()},$n=y=>{s.select=y,y||Oe(),Rn()};W.addEventListener("pointerdown",y=>{if(!(!o||c||h)){y.preventDefault();try{W.setPointerCapture(y.pointerId)}catch{}if(d||y.button===1||y.button===2||y.pointerType==="touch"){let[A,G]=Me(y);c={x:A,y:G,tx:a.x,ty:a.y,s:a.s,zoom:y.button===1&&!d,moved:0},W.classList.add(c.zoom?"cv-sk-zooming":"cv-sk-panning")}else s.select&&y.button===0?(u=!0,$e(y)):(y.button===0||y.button===5)&&(h={ink:s.ink,erase:s.erase||y.button===5||(y.buttons&32)!==0,pts:[],sm:null},R(y))}}),W.addEventListener("pointermove",y=>{let[A,G]=Me(y);if(F.style.display="block",F.style.left=A+"px",F.style.top=G+"px",c){c.moved=Math.max(c.moved,Math.hypot(A-c.x,G-c.y)),c.zoom?(a={s:c.s,x:c.tx,y:c.ty},Ke(c.x,c.y,Math.exp((c.y-G)/150))):(De=!0,a.x=c.tx+A-c.x,a.y=c.ty+G-c.y,Ne());return}if(u)return ae(y);if(!h)return;let ce=y.getCoalescedEvents?y.getCoalescedEvents():[];(ce.length?ce:[y]).forEach(R)});let Ui=()=>{c&&(c.zoom&&c.moved<4&&(tt(),De=!1),c=null,W.classList.remove("cv-sk-panning","cv-sk-zooming")),u&&(u=!1,Ee()),w()};W.addEventListener("pointerup",Ui),W.addEventListener("pointercancel",Ui),W.addEventListener("pointerleave",()=>{h||(F.style.display="none")}),W.addEventListener("contextmenu",y=>y.preventDefault()),W.addEventListener("wheel",y=>{y.preventDefault();let[A,G]=Me(y);Ke(A,G,Math.exp(-y.deltaY*(y.ctrlKey?.01:.0015)))},{passive:!1});let sn=new ResizeObserver(()=>{et.style.setProperty("--cv-sk-bar",U.offsetHeight+"px"),o&&!De&&tt()});sn.observe(W),sn.observe(U);let In=y=>y.target.closest?.("input, textarea, select, [contenteditable]");function Qn(y){if(In(y))return;y.stopPropagation();let A=y.metaKey||y.ctrlKey,G=y.key.toLowerCase();if(G===" "){d=!0,W.classList.add("cv-sk-pan"),y.preventDefault();return}if(A&&G==="z"){y.preventDefault(),y.shiftKey?he():V();return}if(A&&G==="y"){y.preventDefault(),he();return}if(A&&G==="s"){y.preventDefault(),o&&(o.dirty=!0,He(o));return}if(A)return;let ce={r:()=>Vn("red"),u:()=>Vn("blue"),g:()=>Vn("green"),k:()=>Vn("black"),e:()=>S.erase.click(),b:()=>{s.erase=!1,$n(!1)},l:()=>$n(!s.select),1:()=>{s.size=0,Rn()},2:()=>{s.size=1,Rn()},3:()=>{s.size=2,Rn()},0:tt,"=":()=>ne(1.5),"+":()=>ne(1.5),"-":()=>ne(1/1.5),f:()=>S.fade.click(),"[":()=>Be(-1),"]":()=>Be(1),escape:()=>{Re.hidden?!j.hidden||!Te.hidden?cn(j,S.send,!1):Z.poly||Z.lasso?Oe():Fi():xt(!1)}};ce[G]&&(y.preventDefault(),ce[G]())}let Ni=y=>{!In(y)&&y.key===" "&&(d=!1,W.classList.remove("cv-sk-pan"))},Ji=y=>{o?.dirty&&y.preventDefault()};window.addEventListener("keydown",Qn,!0),window.addEventListener("keyup",Ni,!0),window.addEventListener("beforeunload",Ji);async function Fi(){if(!f){if(o?.dirty&&(Se("saving"),await He(o),o.dirty)){Se("not saved yet: the server did not answer. Done again closes anyway.",!0),o.dirty=!1;return}f=!0,sn.disconnect(),window.removeEventListener("keydown",Qn,!0),window.removeEventListener("keyup",Ni,!0),window.removeEventListener("beforeunload",Ji),document.removeEventListener("fullscreenchange",rt),et.remove(),setTimeout(()=>m.forEach(y=>URL.revokeObjectURL(y)),1e3),e.onClose?.(r&&o?{set:r.set,view:r.view,n:o.n}:null)}}Rn(),Se("loading");async function T(){i=await wf(e.api||""),i.kind==="server"&&Y(i);let y=e.set,A=e.view;e.shot&&({set:y,view:A}=await i.importShot(e.shot.req,e.shot.blob)),await Ot(y,A,e.shot?.blob)}async function Y(y){try{let A=await Jh().syncTo(y);A&&t(`${A} sketch${A>1?"es":""} kept in this browser went to the sketches folder`)}catch(A){console.warn("cadview sketch: browser sketches not moved yet",A)}}let re=T().catch(y=>{Se("could not open the picture: "+y.message,!0),t?.("Sketch: "+y.message),console.error(y)});return{close:Fi,ready:re,checkOnTop:fe,get state(){return{meta:r,n:o?.n,T:{...a},dirty:!!o?.dirty,strokes:o?.strokes.length??0,store:i?.kind}},toImg:(y,A)=>{let G=ge();return[(y-G.left-a.x)/a.s,(A-G.top-a.y)/a.s]},save:()=>o&&(o.dirty=!0,He(o))}}var D0=[["Front",[0,-1,0],[1,0,0],[0,0,1]],["Back",[0,1,0],[-1,0,0],[0,0,1]],["Right",[1,0,0],[0,1,0],[0,0,1]],["Left",[-1,0,0],[0,-1,0],[0,0,1]],["Top",[0,0,1],[1,0,0],[0,1,0]],["Bottom",[0,0,-1],[1,0,0],[0,-1,0]]],U0=64,N0=260;function Cf(n,e,{onHome:t}={}){let i=n.THREE,s=(M,O,D)=>{let N=document.createElement(M);return O&&(N.className=O),D&&(N.textContent=D),N},r=s("div","cv-cube"),o=s("div","cv-cube-stage"),a=[];r.setAttribute("role","group"),r.setAttribute("aria-label","View cube");for(let[M,O,D,N]of D0){let U=s("div","cv-cube-face");U.append(s("span","cv-cube-label",M));for(let E=0;E<3;E++)for(let _=0;_<3;_++){let F=[0,1,2].map(X=>O[X]+(_-1)*D[X]+(1-E)*N[X]),W=s("i","cv-cube-cell"+(_===1&&E===1?" mid":_!==1&&E!==1?" corner":" edge"));W.dataset.dir=F.join(","),W.dataset.tip=_===1&&E===1?`${M} view`:_!==1&&E!==1?"Look from this corner":"Look from between these two faces",U.append(W)}o.append(U),a.push({f:U,n:new i.Vector3(...O),u:new i.Vector3(...D),w:new i.Vector3(...N)})}let c=(M,O,D)=>{let N=s("button","cv-cube-btn "+M);return N.type="button",N.dataset.tip=O,N.setAttribute("aria-label",O.split(":")[0]),N.innerHTML=`<svg viewBox="0 0 16 16" aria-hidden="true">${D}</svg>`,N},h=c("home","Home: isometric, everything in view (Shift+7, F)",'<path d="M2.5 8 8 3l5.5 5M4.5 6.5V13h7V6.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>'),u=c("rl","Roll the view 90\xB0 to the left",'<path d="M12 5.5A5 5 0 1 0 13 10" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M12.6 2.2 12 5.6 8.7 5" fill="none" stroke="currentColor" stroke-width="1.5"/>'),d=c("rr","Roll the view 90\xB0 to the right",'<path d="M4 5.5A5 5 0 1 1 3 10" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M3.4 2.2 4 5.6 7.3 5" fill="none" stroke="currentColor" stroke-width="1.5"/>');r.append(o,h,u,d),e.append(r);let f=new i.Quaternion,m=new i.Vector3,l=M=>(m.copy(M).applyQuaternion(f),[m.x,-m.y,m.z]);function b(){f.copy(n.cam.q).invert();let M=U0/2;for(let{f:O,n:D,u:N,w:U}of a){let E=l(N),_=l(U).map(W=>-W),F=l(D);O.style.transform=`matrix3d(${E[0]},${E[1]},${E[2]},0,${_[0]},${_[1]},${_[2]},0,${F[0]},${F[1]},${F[2]},0,${F[0]*M},${F[1]*M},${F[2]*M},1)`,O.classList.toggle("back",F[2]<.02)}}let v=0;function p(M,O){let D=n.cam.q.clone(),N=n.cam.target.clone(),U=n.cam.dist;n.view(M);let E=n.cam.q.clone(),_=n.cam.target.clone(),F=n.cam.dist,W=performance.now(),X=++v;n.cam.q.copy(D),n.cam.target.copy(N),n.cam.dist=U,n.place(),function K(te){if(X!==v)return;let Q=Math.min(1,(te-W)/N0),ue=Q<.5?2*Q*Q:1-(-2*Q+2)**2/2;n.cam.q.slerpQuaternions(D,E,ue),n.cam.target.lerpVectors(N,_,ue),n.cam.dist=U+(F-U)*ue,n.place(),Q<1?requestAnimationFrame(K):O?.()}(W)}let S=null;r.addEventListener("pointerdown",M=>{M.target.closest(".cv-cube-btn")||(M.preventDefault(),M.stopPropagation(),r.setPointerCapture(M.pointerId),S={x:M.clientX,y:M.clientY,moved:0,cell:M.target.closest(".cv-cube-cell")})}),r.addEventListener("pointermove",M=>{if(!S)return;let O=M.clientX-S.x,D=M.clientY-S.y;S.x=M.clientX,S.y=M.clientY,S.moved+=Math.abs(O)+Math.abs(D),S.moved>3&&(v++,n.turn(-O*.012,-D*.012))});let I=()=>{S&&S.moved<=3&&S.cell&&p(S.cell.dataset.dir.split(",").map(Number)),S=null};return r.addEventListener("pointerup",I),r.addEventListener("pointercancel",()=>{S=null}),r.addEventListener("pointerover",M=>{let O=M.target.closest(".cv-cube-cell");if(r.querySelectorAll(".hot").forEach(D=>D.classList.remove("hot")),O)for(let D of r.querySelectorAll(`[data-dir="${O.dataset.dir}"]`))D.classList.add("hot")}),r.addEventListener("pointerleave",()=>r.querySelectorAll(".hot").forEach(M=>M.classList.remove("hot"))),h.onclick=()=>t?t():p([1,-1,1]),u.onclick=()=>{v++,n.roll(Math.PI/2)},d.onclick=()=>{v++,n.roll(-Math.PI/2)},n.on("frame",b),b(),{el:r,go:p,draw:b}}var so="cadview.views.",F0=/\b(cover|covers|shell|shells|skin|textile|fabric|sleeve|cloth|fairing|fairings)\b/i,Rf=n=>(n.p.g||"")+"/"+(n.label||n.p.n);function If(n){let e="",t=[],i=()=>{try{let u=JSON.parse(localStorage.getItem(so+e)||"[]");return Array.isArray(u)?u.filter(d=>d&&d.n&&d.s):[]}catch{return[]}},s=()=>{try{return localStorage.setItem(so+e,JSON.stringify(t)),!0}catch{return!1}};function r(){let u=n.getState(),d=b=>b.map(v=>Rf(n.items[v])),{hide:f,see:m,...l}=u;return{...l,hide:d(f),see:d(m)}}function o(u){let d=new Map(n.items.map(m=>[Rf(m),m.k])),f=m=>(m||[]).map(l=>d.get(l)).filter(l=>l!==void 0);n.setState({...u,x:u.x||0,s:u.s||null,hide:f(u.hide),see:f(u.see)})}function a(){let u=[],d=n.items.filter(l=>F0.test((l.p.g||"").replace(/[_/]/g," ")+" "+l.p.n.replace(/_/g," "))),f={x:0,s:null,see:[],hide:[],pose:n.getState().pose},m=(l,b)=>()=>{n.setState({...f,...l}),n.view("iso"),b?.()};return d.length&&d.length<n.items.length&&u.push({n:"Covers off",go:m({hide:d.map(l=>l.k)})}),u.push({n:"Cut in half",go:m({},()=>{n.section({axis:"y"}),n.view("iso")})}),n.items.length>1&&u.push({n:"Pulled apart",go:m({},()=>{n.setExplode(.6),n.fit()})}),u}function c(u,d=132,f=88){let m=n.getState(),l=n.beforeCut;try{return u(),h(d,f,!0)}finally{n.setState(m),n.beforeCut=l,n.renderNow()}}function h(u=132,d=88,f=!1){n.renderNow();let m=n.canvas,l=document.createElement("canvas");l.width=u*2,l.height=d*2;let b=l.getContext("2d");b.fillStyle=getComputedStyle(n.host).backgroundColor,b.fillRect(0,0,l.width,l.height);let[v,p,S,I]=[0,0,m.width,m.height];if(f){let O=document.createElement("canvas"),D=O.width=160,N=O.height=Math.max(1,Math.round(160*m.height/m.width)),U=O.getContext("2d",{willReadFrequently:!0});U.drawImage(m,0,0,D,N);let E=U.getImageData(0,0,D,N).data,_=D,F=N,W=-1,X=-1;for(let K=0;K<N;K++)for(let te=0;te<D;te++){let Q=4*(K*D+te);Math.abs(E[Q]-E[0])+Math.abs(E[Q+1]-E[1])+Math.abs(E[Q+2]-E[2])+Math.abs(E[Q+3]-E[3])>24&&(_=Math.min(_,te),W=Math.max(W,te),F=Math.min(F,K),X=Math.max(X,K))}if(W>=_){let K=m.width/D;[v,p,S,I]=[(_-2)*K,(F-2)*K,(W-_+5)*K,(X-F+5)*K]}}let M=f?Math.min(l.width/S,l.height/I):Math.max(l.width/S,l.height/I);return b.imageSmoothingQuality="high",b.drawImage(m,v,p,S,I,(l.width-S*M)/2,(l.height-I*M)/2,S*M,I*M),l.toDataURL("image/jpeg",.8)}return{open(u,d){if(u!==e){try{let f=localStorage.getItem(so+d);f&&u!==d&&!localStorage.getItem(so+u)&&(localStorage.setItem(so+u,f),localStorage.removeItem(so+d))}catch{}e=u,t=i()}},get list(){return t},suggested:a,picture:c,apply:o,now:r,add(u){let d={n:u,s:r(),img:h(),at:Date.now()};return t.push(d),s()?d:(t.pop(),null)},nextName(){let u=t.length+1;for(;t.some(d=>d.n==="View "+u);)u++;return"View "+u},remove(u){let d=t.indexOf(u);return d<0?()=>{}:(t.splice(d,1),s(),()=>{t.splice(d,0,u),s()})}}}var Us="cadview.notes.waiting",jh="cadview.notes.seen",O0="cadview.agent";var yr=(n,e)=>{try{return JSON.parse(localStorage.getItem(n))??e}catch{return e}},dl=(n,e)=>{try{return localStorage.setItem(n,JSON.stringify(e)),!0}catch{return!1}},Pf=(n,...e)=>n.append(...e.filter(t=>t||t===0));function Lf({v:n,view:e,el:t,btn:i,api:s,say:r,model:o,what:a,now:c,apply:h,onChange:u}){let d=s.replace(/\/$/,""),f=n.THREE,m=t("div",{class:"cv-notes"}),l=t("div",{class:"cv-notecard",hidden:!0,role:"dialog","aria-label":"Note"});e.append(m,l);let b=[],v=[],p=!1,S=!1,I=null,M=null,O=!1,D=0,N=null,U=!1;async function E(B,pe){let Pe=await fetch(d+B,{cache:"no-store",targetAddressSpace:"loopback",signal:AbortSignal.timeout(pe&&B.endsWith("/send")?4e4:6e3),...pe?{method:"POST",body:JSON.stringify(pe),headers:{"Content-Type":"application/json"}}:{}}),be=await Pe.json().catch(()=>({}));if(!Pe.ok||be.ok===!1)throw new Error(be.error||`the sketches server answered ${Pe.status}`);return be}let _=()=>yr(Us,[]).filter(B=>B.model===o().title),F=B=>(B.p.g||"")+"/"+(B.label||B.p.n),W=B=>n.items.find(pe=>F(pe)===(B.group||"")+"/"+B.part),X=B=>{let pe=W(B);return pe&&B.at?new f.Vector3(...B.at).applyMatrix4(pe.holder.matrix):null},K=B=>yr(jh,{})[B.id]||0,te=B=>(B.replies||[]).filter(pe=>pe.by!=="owner").length,Q=B=>B.id&&te(B)>K(B),ue=B=>B.status!=="done"||Q(B),j=()=>b.filter(B=>O||ue(B)||B===I);async function Te(){let B=o().title,pe=++D;if(B)try{let Pe=yr(Us,[]);if(Pe.length){await E("/api/notes?model="+encodeURIComponent(B));for(let w of Pe)await E("/api/notes",w),dl(Us,yr(Us,[]).filter(V=>V.key!==w.key))}let be=await E("/api/notes?model="+encodeURIComponent(B));if(!Array.isArray(be))throw new Error("an older sketches server");if(v.length||(v=await E("/api/agents").catch(()=>[])),pe!==D)return;p=!0;let R=JSON.stringify(b);b=be,I?.id&&(I=b.find(w=>w.id===I.id)||null),JSON.stringify(b)!==R&&(ke(),I&&!l.contains(document.activeElement)?Me():!I&&!M&&(l.hidden=!0))}catch{if(pe!==D)return;p=!1,b=_(),ke()}}setInterval(()=>{!document.hidden&&!U&&n.model&&Te()},15e3);let Re=0;function ke(){m.textContent="";for(let B of j())B._pin=t("button",{type:"button",class:"cv-notepin"+(B.status==="done"&&!Q(B)?" done":"")+(Q(B)?" fresh":"")+(B===I?" on":""),"aria-label":`Note ${B.k??""}: ${B.text.slice(0,60)}`,text:B.k??"\u2022",onclick:()=>ne(B)}),m.append(B._pin);M&&(M._pin=t("i",{class:"cv-notepin on",text:"+"}),m.append(M._pin)),et(),N&&At(),u?.()}function et(){for(let B of[...j(),...M?[M]:[]]){let pe=B._pin&&X(B);if(!B._pin||(B._pin.hidden=!pe||!n.shown(W(B)),B._pin.hidden))continue;let[Pe,be]=n.toScreen(pe);B._pin.style.transform=`translate(${Pe}px, ${be}px) translate(-50%, -50%)`}fe(),clearTimeout(Re),Re=setTimeout(rt,180)}function rt(){let B=n.canvas.getBoundingClientRect(),pe=n.camera.position;for(let Pe of j()){let be=Pe._pin&&!Pe._pin.hidden&&X(Pe);if(!be)continue;let[R,w]=n.toScreen(be),V=n.hitAt(R+B.left,w+B.top);Pe._pin.classList.toggle("back",!!V&&V.h.point.distanceTo(pe)<be.distanceTo(pe)-.02*n.cam.R)}}function fe(){let B=M||I;if(l.hidden||!B)return;let pe=e.clientWidth,Pe=e.clientHeight,be=l.offsetWidth,R=l.offsetHeight,w=X(B),[V,he]=w?n.toScreen(w):[pe-be-40,140],Z=V+22+be<pe-8?V+22:V-22-be;l.style.left=Math.max(8,Math.min(pe-be-8,Z))+"px",l.style.top=Math.max(8,Math.min(Pe-R-8,he-24))+"px"}function ge(B=!0){S=B,e.classList.toggle("cv-noting",B),B&&r("Click the spot the note is about (Esc to stop)")}function De(B,pe){let Pe=n.pointAt(B,pe,!0),be=n.hitAt(B,pe);if(!Pe||!be)return r("Click on a part: a note needs a spot (Esc to stop)");ge(!1);let R=be.it,w=R.holder.matrix.clone().invert(),V=Pe.onCut?null:be.h.face.normal.clone().transformDirection(R.mesh.matrixWorld).transformDirection(w),he=o(),Z=de=>de.toArray().map(Ye=>+Ye.toFixed(4));I=null,M={part:R.label||R.p.n,group:R.p.g||"",at:Z(Pe.p.clone().applyMatrix4(w)),normal:V&&Z(V),face:Pe.onCut?"on the cut face":a(B,pe),units:n.model.units,model:he.title,version:he.version,version_name:he.name,result:n.model.results?.[n.state.result]?.n,view:c()},ke(),Me(),l.querySelector("textarea").focus()}function Ne(B){n.renderNow();let pe=n.canvas,Pe=Math.min(1,1400/pe.width),be=document.createElement("canvas");be.width=pe.width*Pe,be.height=pe.height*Pe;let R=be.getContext("2d");R.fillStyle=getComputedStyle(e).backgroundColor,R.fillRect(0,0,be.width,be.height),R.drawImage(pe,0,0,be.width,be.height);let w=X(B),V=w&&n.toScreen(w),he=be.width/pe.clientWidth;if(V)for(let[Z,de]of[["#ffffff",7],["#e5484d",3.5]])R.strokeStyle=Z,R.lineWidth=de*he,R.beginPath(),R.arc(V[0]*he,V[1]*he,15*he,0,7),R.stroke();return be.toDataURL("image/jpeg",.85).split(",")[1]}let Qe=()=>{let B=localStorage.getItem(O0);return v.find(pe=>pe.id===B)||v[0]};async function tt(B,pe){let{_pin:Pe,...be}=M,R={...be,text:B,key:Date.now().toString(36)+Math.random().toString(36).slice(2,6),picture:Ne(M)};try{if(!p)throw new Error("offline");let w=await E("/api/notes",R);M=null,l.hidden=!0,await Te(),pe?await Ke([w.id]):r(`Note ${w.k} kept. Send it from the Notes menu`)}catch(w){if(p&&w.message!=="offline"&&!/fetch|timed? ?out|abort/i.test(w.message))return r("Not kept: "+w.message);let V={...R,time:new Date().toLocaleString()};if(!dl(Us,[...yr(Us,[]),V])&&(delete V.picture,!dl(Us,[...yr(Us,[]),V])))return r("Not kept: this browser has no room");M=null,l.hidden=!0,p=!1,b=_(),ke(),r("The sketches server on your Mac cannot be reached. The note waits in this browser; send it once the server is back")}}async function Ke(B){let pe=Qe();if(!pe)return r("Kept, not sent: no agent takes notes yet");U=!0,r(`Sending to ${pe.name}\u2026`);try{let Pe=await E("/api/notes/send",{ids:B,agent:pe.id});r(Pe.told===!1?`In ${pe.name}'s mailbox, but its chat could not be told: ${Pe.why||"no reason given"}`:`Sent to ${Pe.to}`)}catch(Pe){r("Kept, not sent: "+Pe.message)}U=!1,await Te()}function ne(B,pe){if(M=null,I===B&&!pe)return I=null,l.hidden=!0,ke();I=B,pe&&B.view&&h(B.view),B.id&&dl(jh,{...yr(jh,{}),[B.id]:te(B)}),ke(),Me()}function Me(){let B=M||I;if(l.hidden=!B,!B)return;l.textContent="";let pe=i("\u2715","Close",{label:"Close",class:"cv-x",onclick:H}),Pe=Qe(),be=`${B.part}${B.face?", "+B.face:""}`;if(M){let R=t("textarea",{rows:"3","aria-label":"Note",placeholder:"What should change here?"}),w=V=>{let he=R.value.trim();if(!he)return R.focus();for(let Z of l.querySelectorAll("button"))Z.disabled=!0;tt(he,V).finally(()=>{for(let Z of l.querySelectorAll("button"))Z.disabled=!1})};R.onkeydown=V=>{V.stopPropagation(),V.key==="Escape"?H():V.key==="Enter"&&(V.metaKey||V.ctrlKey)&&w(!0)},Pf(l,t("div",{class:"cv-khead"},t("b",{text:"New note"}),pe),t("small",{text:be}),R,t("div",{class:"cv-row"},i(p&&Pe?`Send to ${Pe.name}`:"Keep",p&&Pe?"Keep it and send it now":"Keep it in this browser until the sketches server can be reached",{class:"cv-primary","data-key":"Ctrl+Enter",onclick:()=>w(!0)}),p&&Pe&&i("Send later","Keep it; the Notes menu sends several together",{onclick:()=>w(!1)})))}else{let R=(V,he)=>E("/api/notes/change",{id:B.id,do:V,text:he}).then(Te).then(()=>{Me()}).catch(Z=>r("Not changed: "+Z.message)),w=t("input",{type:"text",class:"cv-find","aria-label":"Answer",placeholder:"Answer\u2026"});w.onkeydown=V=>{if(V.stopPropagation(),V.key==="Escape")H();else if(V.key==="Enter"&&w.value.trim()){let he=w.value;w.value="",R("reply",he).then(()=>Ke([B.id]))}},Pf(l,t("div",{class:"cv-khead"},t("b",{text:B.k?`Note ${B.k}`:"Note, waiting in this browser"}),pe),t("small",{text:`${be} \xB7 ${B.version!=null?"v"+B.version+" \xB7 ":""}${B.time||""}`}),t("p",{text:B.text}),...(B.replies||[]).map(V=>t("div",{class:"cv-reply"+(V.by==="owner"?" mine":"")},t("small",{text:`${V.by==="owner"?"You":V.by} \xB7 ${V.time}`}),t("p",{text:V.text}))),!W(B)&&t("small",{text:"This version has no such part."}),B.id&&t("small",{class:"cv-sent",text:ut(B)}),B.id&&B.sent&&B.status!=="done"&&w,B.id&&t("div",{class:"cv-row"},!B.sent&&Pe&&i(`Send to ${Pe.name}`,"Send it now",{class:"cv-primary",onclick:()=>Ke([B.id]).then(Me)}),B.view&&i("Go to view","The view it was written in",{onclick:()=>{h(B.view),Me()}}),i(B.status==="done"?"Reopen":"Done",B.status==="done"?"Open it again":"Dealt with: the pin goes away",{onclick:()=>R(B.status==="done"?"reopen":"done").then(()=>{I?.status==="done"&&(I=null,l.hidden=!0,ke())})}),i("Delete","Take it off the model",{onclick:()=>{let V=B.id;I=null,l.hidden=!0,R("delete").then(()=>r("Note deleted",["Undo",()=>E("/api/notes/change",{id:V,do:"restore"}).then(Te)]))}})))}fe()}let ut=B=>B.status==="done"?Q(B)?"Done, with an answer":"Done":B.id?te(B)?`${te(B)} answer${te(B)>1?"s":""}`:B.sent?B.sent.told===!1?`In ${B.sent.to}'s mailbox`:`Sent to ${B.sent.to}, ${B.sent.time.slice(5)}`:"Not sent":"Waits in this browser";function H(){let B=S||M||I;return S&&ge(!1),M=I=null,l.hidden=!0,ke(),!!B}function At(){N.textContent="";let B=b.filter(ue),pe=O?b:B,Pe=B.filter(R=>R.id&&!R.sent),be=Qe();N.append(i("+ Write a note","Then click the spot it is about. Or right-click a part",{class:"cv-primary cv-noteadd",onclick:()=>{it?.(),ge(!0)}})),pe.length||N.append(t("p",{class:"cv-none1",text:"No notes on this model yet. Click a spot, say what should change, and the agent gets it with a picture."})),N.append(t("div",{class:"cv-noterows"},...[...pe].reverse().map(R=>t("button",{type:"button",class:"cv-noterow"+(Q(R)?" fresh":""),onclick:()=>{it?.(),ne(R,!0)}},t("i",{text:R.k??"\u2022",class:R.status==="done"?"done":""}),t("span",{},t("b",{text:R.text}),t("small",{text:`${R.part}${R.version!=null?" \xB7 v"+R.version:""} \xB7 ${ut(R)}${W(R)?"":" \xB7 not in this version"}`})))))),Pe.length&&be&&N.append(i(`Send ${Pe.length} to ${be.name}`,"Every note not sent yet, together",{onclick:()=>Ke(Pe.map(R=>R.id))})),b.some(R=>R.status==="done")&&N.append(t("label",{class:"cv-bend"},t("input",{type:"checkbox",checked:O,onchange:R=>{O=R.target.checked,ke()}}),"Show the ones that are done")),p||N.append(t("small",{class:"cv-off",text:"The sketches server on your Mac cannot be reached from here: new notes wait in this browser."}))}let it=null;return{arm:ge,at:De,load:Te,cancel:H,place:et,get arming(){return S},get busy(){return!!(M||I||S)},get list(){return b},get online(){return p},get count(){return b.filter(ue).length},get fresh(){return b.some(Q)},menu(B,pe){N=B,it=pe,At()},forget(){D++,b=[],I=M=null,S=!1,l.hidden=!0,ke(),Te()}}}var B0=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),ee=(n,e={},...t)=>{let i=document.createElement(n);for(let[s,r]of Object.entries(e))r!=null&&r!==!1&&(s==="text"?i.textContent=r:s.startsWith("on")?i[s]=r:i.setAttribute(s,r===!0?"":r));return i.append(...t.filter(s=>s!=null&&s!==!1)),i},Ft=(n,e,t={})=>ee("button",{type:"button","data-tip":e||null,"aria-label":t.label||(n&&n.trim()?null:e?e.split(":")[0]:null),text:n,...t}),wn=(n,e)=>n&&n.setAttribute("aria-pressed",e?"true":"false"),Bn={eye:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 8s2.6-4.5 7-4.5S15 8 15 8s-2.6 4.5-7 4.5S1 8 1 8z" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="8" cy="8" r="2" fill="currentColor"/></svg>',shut:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 8s2.6-4.5 7-4.5S15 8 15 8s-2.6 4.5-7 4.5S1 8 1 8z" fill="none" stroke="currentColor" stroke-width="1.4" opacity=".45"/><path d="M2.5 13.5l11-11" stroke="currentColor" stroke-width="1.4"/></svg>',full:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M9.5 2H14v4.5M14 2L9.5 6.5M6.5 14H2V9.5M2 14l4.5-4.5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',fit:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',cut:'<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2.5" y="2.5" width="11" height="11" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M2.5 13.5L13.5 2.5V13.5Z" fill="currentColor" opacity=".55"/></svg>',shot:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 5h3l1.2-2h3.6L11 5h3v8H2z" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="8" cy="9" r="2.3" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',help:'<svg viewBox="0 0 16 16" aria-hidden="true"><text x="8" y="12.2" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor" font-family="system-ui">?</text></svg>',tip:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 3h12v7H7l-3 3v-3H2z" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>'};Bn.sun='<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="3" fill="currentColor"/><path d="M8 1v2M8 13v2M1 8h2M13 8h2M3 3l1.4 1.4M11.6 11.6L13 13M3 13l1.4-1.4M11.6 4.4L13 3" stroke="currentColor" stroke-width="1.4"/></svg>';Bn.flip='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2.5v11M5 5.5 8 2.5l3 3M5 10.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';Bn.undo='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 4 2.5 7.5 6 11M2.5 7.5h7a4 4 0 0 1 0 8H8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';Bn.redo='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 4l3.5 3.5L10 11M13.5 7.5h-7a4 4 0 0 0 0 8H8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';Bn.moon='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13.5 10.2A6 6 0 0 1 5.8 2.5a6 6 0 1 0 7.7 7.7z" fill="currentColor"/></svg>';Bn.cube='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.8 13.5 5v6L8 14.2 2.5 11V5zM2.5 5 8 8.1 13.5 5M8 8.1v6.1" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>';Bn.look='<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="5.6" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M8 2.4a5.6 5.6 0 0 1 0 11.2z" fill="currentColor" opacity=".55"/></svg>';Bn.joint='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12.5 7 6.2M8.8 5.6l4 3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="7.6" cy="4.4" r="1.9" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="13" cy="9.4" r="1.2" fill="currentColor"/><path d="M1.8 13.6h5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';Bn.rule='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1.8 11 11 1.8 14.2 5 5 14.2zM4.4 8.4l1.5 1.5M6.6 6.2l2 2M8.8 4l1.5 1.5" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>';Bn.pen='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 13.5l.8-3.2L11 2.6l2.4 2.4-7.7 7.7zM9.5 4.1l2.4 2.4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>';Bn.more='<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="3.2" cy="8" r="1.4" fill="currentColor"/><circle cx="8" cy="8" r="1.4" fill="currentColor"/><circle cx="12.8" cy="8" r="1.4" fill="currentColor"/></svg>';Bn.list='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 3.5h2M6 3.5h8M4 8h2M8 8h6M4 12.5h2M8 12.5h6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';Bn.note='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 14.4S3.2 9.9 3.2 6.3a4.8 4.8 0 0 1 9.6 0C12.8 9.9 8 14.4 8 14.4z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M6 5.3h4M6 7.4h2.6" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>';var Kn=(n,e,t={})=>{let i=Ft("",e,{class:"cv-ib",...t});return i.innerHTML=Bn[n],i},z0=[["View",[["Shift+1 \u2026 6","front, back, left, right, top, bottom",1],["Shift+7","isometric",1],["F","zoom to fit",1],["N","normal to the selected face; again to look from the other side",1],["Shift+Z / Z","zoom in / out",1],["W","zoom to a box you drag",1],["\u2190 \u2192 \u2191 \u2193","turn 15\xB0",1],["Shift + arrows","turn 90\xB0",1],["Ctrl + arrows","turn 5\xB0",1],["Ctrl+Shift + arrows","pan",1],["Shift+V","views menu",1],["Shift+N","square up to the nearest straight-on view"],["O","parallel / perspective"],[", .","spin about the page axis"],["+ \u2212","zoom in / out"],["view cube","click a face, edge or corner to look from it; drag it to turn; the house goes home"],["double middle-click","zoom to fit"]]],["Select and measure",[["click","select a face, edge or corner; click again to take it out",1],["Space","deselect everything",1],["[","measure (point to point, snapped to corners and the section outline)",1],["S","the menu at the pointer (Onshape: shortcut toolbar)",1],["right-click","hide, isolate, section here, look at",1],["Esc","leave what you are doing",1]]],["Parts",[["Y","hide the selected parts; upside down, show them again",1],["\u21C5 (bottom right)","upside down: see the hidden parts instead"],["Alt + wheel up","ghost the part under the pointer, then the one behind it; wheel down brings them back; let go of Alt or point at empty space to end"],["Alt+G","one ghosting step"],["Shift+Y","show hidden parts",1],["Ctrl+Z / Ctrl+Y","undo / redo showing, hiding and see-through",1],["Shift+I","isolate: the rest goes see-through; again or Esc to leave",1],["Shift+T","see-through on / off for the selected parts",1]]],["Section",[["Shift+X","section menu",1],["Alt+X Y Z","section across X, Y or Z; again flips it"],["Alt+0","no section"],["1 \u2026 9","the file's section presets"]]],["Display",[["E","edges"],["G","photo rendering"],["C","colour what changed since the version before"],["PageUp / PageDown","older / newer version"]]],["Other",[["Shift+S","sketch over this view (the sketchpad, kept with the model)",1],["R","snapshot to download or copy"],["Enter","sketch on the snapshot (Onshape: commit)",1],["?","this list",1]]]],V0=[["right-drag","turn",1],["middle-drag","pan",1],["wheel","zoom",1],["Shift+1 \u2026 7","front \u2026 bottom, isometric",1],["F","zoom to fit (or double middle-click)",1],["Alt + wheel","ghost what is under the pointer"],["N","normal to the selected face",1],["click / Space","select / deselect",1],["[","measure",1],["Y / Shift+Y","hide / show hidden",1],["Ctrl+Z","bring back what you hid",1],["Shift+I","isolate",1],["Shift+X","section",1],["Shift+S","sketch over the view",1],["?","this list",1]],H0="As in Onshape: right-drag turns about the point under the pointer, middle-drag or Ctrl + right-drag pans, the wheel zooms toward the point under the pointer, and a double middle-click zooms to fit. Left-drag also turns (trackpads, touch) and Shift-drag pans. Drag in the band at the edge of the view, or Alt-drag, to spin about the page axis. Two fingers pinch, pan and twist. Drop a .cvz or .stl file on the view to open it.",G0=[["Isometric","iso","Shift+7"],["Front","front","Shift+1"],["Back","back","Shift+2"],["Left","left","Shift+3"],["Right","right","Shift+4"],["Top","top","Shift+5"],["Bottom","bottom","Shift+6"]],kf={Digit1:"front",Digit2:"back",Digit3:"left",Digit4:"right",Digit5:"top",Digit6:"bottom",Digit7:"iso"},W0=15e5;function Qh(n,e={}){let t=e.ui||"full",i=t!=="none";n.classList.add("cv","cv-"+t,"cv-"+(e.mode==="internal"?"internal":"public"));let s=ee("div",{class:"cv-view"}),r=ee("div",{class:"cv-msg hb-loading",role:"status"},ee("span",{class:"cv-spin","aria-hidden":"true"}),ee("span",{text:"Loading\u2026"})),o=ee("div",{class:"cv-rimband","aria-hidden":"true"}),a=g=>{let C=document.createElementNS("http://www.w3.org/2000/svg","svg");return C.setAttribute("class",g),C.setAttribute("aria-hidden","true"),C},c=a("cv-triad");c.setAttribute("viewBox","-42 -42 84 84");let h=a("cv-mline"),u=ee("div",{class:"cv-mlabel",hidden:!0}),d=ee("div",{class:"cv-measure",hidden:!0,"aria-live":"polite"}),f=ee("pre",{class:"cv-err",hidden:!0,"data-tip":"Click to close",onclick:()=>{f.hidden=!0}}),m=ee("div",{class:"cv-banner",hidden:!0,role:"status"});s.append(r,o,c,h,u,d,m,f);let l=qh(s,{wheel:e.wheel,edges:e.edges,tangent:e.tangent,rim:t==="full",hover:i&&e.hover!==!1}),b=null,v="",p=null,S=null,I=null,M=!1,O=!1,D=0,N=e.title||"",U=[],E=new Map,_={},F,W,X,K,te,Q,ue,j,Te,Re,ke,et,rt=null,fe=null,ge=ee("div",{class:"cv-tools",role:"toolbar","aria-label":"View tools"}),De=ee("div",{class:"cv-corner"});if(t==="full"){F=ee("h1",{text:N||" "}),W=ee("div",{class:"cv-tabs",role:"group","aria-label":"Model",hidden:!0}),K=Ft("v1 \u25BE","Versions: pick one to load it; the view, the section and the hidden parts stay",{class:"cv-verbtn","data-key":"PageUp / PageDown","aria-expanded":"false",onclick:()=>Ct()}),X=ee("div",{class:"cv-ver",role:"group","aria-label":"Versions",hidden:!0},K),ue=Ft("Changes","Colour what changed since the version before: new or altered parts green, what they replaced red",{"data-key":"C","aria-pressed":"false",hidden:!0}),_.parts=Kn("list","Parts: show, hide and find them",{class:"cv-ib cv-partsbtn",label:"Parts","aria-pressed":"false","aria-expanded":"false"}),_.parts.append(ee("span",{text:"Parts"})),j=ee("div",{class:"cv-stamp",role:"status",hidden:!0}),rt=ee("div",{class:"cv-res",hidden:!0});let g=ee("div",{class:"cv-head",role:"banner"},ee("div",{class:"cv-chip"},_.parts,F,W,X,ue),j,rt);s.append(g),fe=g,Re=ee("div",{class:"cv-tree",role:"tree","aria-label":"Parts"}),ke=ee("input",{type:"search",placeholder:"Find a part","aria-label":"Find a part",class:"cv-find",hidden:!0}),et=ee("div",{class:"cv-nohit",hidden:!0,role:"status"}),_.showAll=Ft("Show all","Show every part",{"data-key":"Shift+Y"}),_.expand=Ft("Expand","Open every level of the tree (click again to close them)"),_.treeType=Ft("Type","Group the parts by type: actuators, tubes, structure, fasteners",{"aria-pressed":"true",onclick:()=>zs("type")}),_.treeKin=Ft("Kinematics","Group the parts by the rigid body they move with: base, upper shoulder, lower shoulder\u2026, one group each",{"aria-pressed":"false",onclick:()=>zs("kin")});let C=ee("div",{class:"cv-seg cv-treemode",role:"group","aria-label":"Group parts by",hidden:!0},_.treeType,_.treeKin);_.treeTitle=ee("b",{text:"Parts"}),_.undoVis=Kn("undo","Undo the last show, hide or see-through",{"data-key":"Ctrl+Z",onclick:()=>Mr(!1)}),_.redoVis=Kn("redo","Redo it",{"data-key":"Ctrl+Y",onclick:()=>Mr(!0)}),Te=ee("aside",{class:"cv-side","aria-label":"Parts"},ee("div",{class:"cv-sidehead"},_.treeTitle,C,_.undoVis,_.redoVis,_.expand,_.showAll),ke,et,Re),_.modeBox=C,n.append(ee("main",{class:"cv-main"},Te,s))}else n.append(s);if(i){s.append(ge,De);let g=()=>{s.classList.toggle("cv-tight",s.clientWidth<860),s.style.setProperty("--cv-corner",De.offsetWidth+"px"),t==="full"&&(s.classList.toggle("cv-stack",s.clientWidth<ge.offsetWidth+380),s.style.setProperty("--cv-strip",ge.offsetWidth+"px"),n.style.setProperty("--cv-top",ge.offsetTop+ge.offsetHeight+8+"px"),fe&&n.style.setProperty("--cv-head",fe.offsetTop+fe.offsetHeight+8+"px")),R()},C=new ResizeObserver(g);C.observe(s),C.observe(De),C.observe(ge),fe&&C.observe(fe)}let Ne=null;t==="full"&&(Ne=Cf(l,s),_.flip=Kn("flip","Upside down: see the hidden parts instead. Select one and press Y to show it again.",{class:"cv-ib cv-flip","aria-pressed":"false",onclick:()=>oo()}),_.under=ee("div",{class:"cv-underbar",role:"status",hidden:!0}),s.append(_.flip,_.under));let Qe=(()=>{try{return localStorage.getItem("cadview.tips")!=="0"}catch{return!0}})(),tt=0,Ke=null,ne=null;function Me(g,C,k,$,ie=n){if(!g)return;ne=ie._tip,ne.textContent="",ne.append(ee("span",{text:g})),C&&ne.append(ee("kbd",{text:C})),ne.hidden=!1;let oe=ie.getBoundingClientRect(),Ae=ne.offsetWidth,_e=ne.offsetHeight;ne.style.left=Math.max(4,Math.min(k-oe.left+12,oe.width-Ae-4))+"px",ne.style.top=($-oe.top+20+_e>oe.height?$-oe.top-_e-10:$-oe.top+20)+"px"}let ut=()=>{clearTimeout(tt),ne&&(ne.hidden=!0),Ke=null};function H(g){g._tip=ee("div",{class:"cv-tip",role:"tooltip",hidden:!0}),g.append(g._tip),g.addEventListener("pointerover",C=>{let k=C.target.closest?.("[data-tip]");!k||k===Ke||!g.contains(k)||(ut(),Qe&&(Ke=k,tt=setTimeout(()=>{Ke===k&&Me(k.dataset.tip,k.dataset.key,C.clientX,C.clientY,g)},450)))}),g.addEventListener("pointerout",C=>{Ke&&!Ke.contains(C.relatedTarget)&&ut()}),g.addEventListener("pointerdown",ut,!0)}H(n),ne=n._tip;let At=null;l.canvas.addEventListener("pointermove",g=>{g.buttons||!Qe||!i||g.pointerType!=="mouse"||(At=[g.clientX,g.clientY],clearTimeout(tt),Ke||(ne.hidden=!0),tt=setTimeout(()=>{let C=l.pickAt(...At);C&&!Ke&&Me(it(C),"",...At)},650))}),l.canvas.addEventListener("pointerleave",()=>{Ke||ut()});function it(g){let C=l.entity(g);if(!C)return"";let k=l.items[g.k],ie=C.kind==="face"&&(C.type==="c"||C.type==="s")||C.kind==="edge"&&C.type==="c"?` \u2300${Ut(2*C.r)}`:C.kind==="edge"?` ${Ut(C.length)} ${Nt()}`:"",oe=l.selection.some(ze=>ze.k===g.k&&ze.kind===g.kind&&ze.i===g.i),Ae=At&&l.valueAt(...At),_e=l.model.results?.[l.state.result];return Ae!=null&&_e?`${jn(Ae)} ${_e.u} ${_e.q}${_e.limit!==void 0?`, ${Math.round(100*Ae/l.limitOf(k))} % of ${_e.limits?"its limit":_e.limitName||"the limit"}`:""} \xB7 ${k.label||k.p.n}`:`${k.label||k.p.n} \xB7 ${g.cut?"cut face":Qo(C)}${ie} \xB7 ${oe?"click to deselect":"click to select"}`}let B=null,pe=null,Pe=!1,be=()=>{B&&(B.pop.hidden=!0,wn(B.b,!1),B=null,ge.classList.remove("cv-open")),Pe=!1};function R(){if(!B)return;let{pop:g,b:C}=B,k=g.style,$=8;ge.classList.add("cv-open"),k.left=k.top=k.maxHeight="",k.maxWidth=s.clientWidth-2*$+"px";let ie=s.getBoundingClientRect(),oe=g.parentNode.getBoundingClientRect(),Ae=g.offsetHeight,_e=ie.bottom-$-(C.getBoundingClientRect().bottom+5),ze=Math.min(Ae,Math.max(_e,Math.min(220,ie.height-2*$)));k.maxHeight=ze+"px",k.left=Math.max(ie.left+$,Math.min(oe.left,ie.right-$-g.offsetWidth))-oe.left+"px",k.top=Math.min(C.getBoundingClientRect().bottom+5,ie.bottom-$-ze)-oe.top+"px",w(g)}let w=g=>g.classList.toggle("cv-below",g.scrollHeight-g.clientHeight-g.scrollTop>6),V=()=>{pe?.remove(),pe=null};function he(g,C,k,$,ie="",oe=null){let Ae=Kn(C,null,{class:"cv-ib cv-mb",label:g,"aria-haspopup":"true","aria-pressed":"false"}),_e=ee("div",{class:"cv-pop "+ie,hidden:!0,role:ie?"dialog":"menu","aria-label":g}),ze=ee("div",{class:"cv-menu"},Ae,_e),zt=()=>ee("div",{class:"cv-poph"},ee("b",{text:g}),k?ee("kbd",{text:k}):null);_e.append(zt()),$(_e,zt),_e.append(ee("div",{class:"cv-foot","aria-hidden":"true",text:"Scroll for more \u2193"})),_e.addEventListener("scroll",()=>w(_e));let Wt=0,ms=es=>{B?.pop!==_e&&(be(),ut(),oe?.(),_e.hidden=!1,wn(Ae,!0),B={pop:_e,b:Ae},Bi(),R()),Pe=Pe||es};return Ae.onclick=()=>{clearTimeout(Wt),B?.pop===_e&&Pe?be():ms(!0)},_e.addEventListener("pointerdown",()=>{B?.pop===_e&&(Pe=!0)}),ze.addEventListener("pointerenter",es=>{clearTimeout(Wt),es.pointerType==="mouse"&&!es.buttons&&!Pe&&(Wt=setTimeout(()=>{Pe||ms(!1)},B?60:140))}),ze.addEventListener("pointerleave",()=>{clearTimeout(Wt),Wt=setTimeout(()=>{B?.pop===_e&&!Pe&&be()},280)}),ze}let Z=(g,C,k,$={})=>ee("button",{type:"button",role:"menuitem",class:"cv-mi",onclick:k,...$},ee("span",{text:g}),C?ee("kbd",{text:C}):null),de=(g,C,k)=>{let $=Z(g,C,k,{role:"menuitemcheckbox","aria-checked":"false"});return $.prepend(ee("i",{class:"ck","aria-hidden":"true"})),$},Ye=null,Ue="type",Oe,yt,Ce,$e,ae,Ee,le,He,Se,ct,z,we,se,ve,Be,Ve,gt,Ot,Vt,xt=If(l),an=null,pn=null,Yt=t==="full"&&e.sketchpad?Lf({v:l,view:s,el:ee,btn:Ft,api:e.sketchpad===!0?"":e.sketchpad,say:(...g)=>hn(...g),now:()=>xt.now(),apply:g=>{l.under&&l.setUnder(!1),xt.apply(g),Pn(),zn()},model:()=>({title:N,version:S?.v??null,name:(p?.versions||[]).find(g=>g.v===S?.v)?.name||""}),what:(g,C)=>{let k=l.pickAt(g,C),$=k&&l.entity(k);return $?Qo($).toLowerCase()+($.kind==="face"&&($.type==="c"||$.type==="s")||$.kind==="edge"&&$.type==="c"?` \u2300${Ut(2*$.r)}`:""):""},onChange:()=>{if(!an)return;let g=an.firstChild,C=g.querySelector("sup");C||g.append(C=ee("sup")),C.textContent=Yt.count||"",C.hidden=!Yt.count,C.classList.toggle("fresh",Yt.fresh)}}):null;t==="full"?(ge.append(Be=he("View","cube","Shift+V",g=>{Vt=ee("div",{class:"cv-saved"}),g.append(Vt,ee("i",{text:"Look from"}),ee("div",{class:"cv-from"},...G0.map(([C,k,$])=>Ft(C,null,{"data-tip":C+" view","data-key":$,onclick:()=>{be(),l.section(null),l.view(k)}})))),g.append(ee("hr"),Z("Fit everything","F",()=>{be(),l.fit()}),Z("Look at the selected face","N",()=>{be(),ro()}),Z("Zoom to a box","W",()=>{be(),l.zoomBox(!0)}),Z("Square up","Shift+N",()=>{be(),l.snap()}),ee("hr"),ct=de("Parallel projection","O",()=>l.setOrtho(!l.state.ortho)))},"",()=>T())),ge.append(se=he("Section","cut","Shift+X",g=>{Oe=ee("div",{class:"cv-seg",role:"group","aria-label":"Section plane"});for(let C of["off","x","y","z"])Oe.append(Ft(C==="off"?"Off":C.toUpperCase(),C==="off"?"No section":`Section across ${C.toUpperCase()}; press again to flip which side stays`,{"data-key":C==="off"?"Alt+0":"Alt+"+C.toUpperCase(),"data-ax":C,"aria-pressed":"false",onclick:()=>ti(C)}));yt=ee("input",{type:"range",min:0,max:1,step:.001,value:.5,"aria-label":"Section position","data-tip":"Move the plane. Double-click: back to 0",oninput:()=>{let[C,k]=l.cutRange;l.setCut(C+(k-C)*+yt.value)},ondblclick:()=>l.setCut(0)}),Ce=ee("input",{type:"number",step:"any",class:"cv-num","aria-label":"Section position","data-tip":"Where the plane is along its normal, in the model's units",onchange:()=>l.setCut(+Ce.value||0)}),we=Z("Through the selected face","",()=>{be(),fl()}),$e=ee("div",{class:"cv-presets"}),g.append(Oe,ee("label",{class:"cv-sl"},yt,Ce),ee("div",{class:"cv-row"},Ft("Flip","Keep the other side",{onclick:()=>{l.flipCut(),l.faceCut()}}),Ft("Look at the cut","Square on to the cut face, in parallel projection",{onclick:()=>l.faceCut()})),we,$e)})),ge.append(ve=he("Display","look","",g=>{le=de("Edges","E",()=>l.setEdges(!l.state.edges)),He=de("Tangent edges","",()=>l.setTangent(!l.state.tangent)),He.dataset.tip="Where faces meet smoothly, such as the ends of a fillet. Off by default, as in Onshape",Se=de("Photo rendering","G",()=>l.setPhoto(!l.state.photo)),ae=ee("input",{type:"range",min:0,max:1,step:.01,value:0,"aria-label":"Explode",oninput:()=>l.setExplode(+ae.value)}),Ee=ee("output",{text:"0%"}),z=de("Show changes","C",()=>Gn()),z.hidden=!0,g.append(le,He,Se,z,ee("label",{class:"cv-sl","data-tip":"Move the parts apart"},"Explode ",ae,Ee))})),_.measure=Kn("rule","Measure between two points, snapped to corners and to the section outline. Selecting faces and edges measures them too.",{label:"Measure","data-key":"[","aria-pressed":"false",onclick:()=>_r()}),_.shot=Kn("shot","Snapshot: a picture of this view to download or copy, light shading, inked outlines, to scale in parallel views",{label:"Snapshot","data-key":"R","aria-pressed":"false",onclick:()=>Sn()}),_.pose=he("Pose","joint","",g=>{Ye=g},"cv-posepop",()=>Oi()),_.pose.hidden=!0,_.sketch=Kn("pen","Sketch over this view with a pen: lasso, sheets, kept for good with this model and version",{label:"Sketch","data-key":"Shift+S",hidden:!e.sketchpad,onclick:()=>Qt()}),ge.append(...[_.pose,ee("span",{class:"cv-sep"}),_.measure,_.sketch,Yt?an=he("Notes","note","",g=>{g.append(pn=ee("div",{class:"cv-notelist"}))},"cv-notespop",()=>{Yt.menu(pn,be),Yt.load()}):null,_.shot].filter(Boolean))):t==="min"&&(_.fit=Kn("fit","Back to the starting view",{onclick:()=>{l.section(null),Je(e.view||"iso")}}),_.sec=Kn("cut","Section on / off",{"aria-pressed":"false",onclick:()=>l.state.axis==="off"?l.model?.views?.length?l.preset(0):l.section({axis:"x"}):(l.section(null),Je(e.view||"iso"))}),_.shot=Kn("shot","Snapshot to download",{"aria-pressed":"false",onclick:()=>Sn()}),ge.append(_.fit,_.sec,_.shot));let si=()=>getComputedStyle(n).colorScheme==="dark";if(i){let g=()=>{Qe=!Qe,wn(_.tips,Qe),Bi();try{localStorage.setItem("cadview.tips",Qe?"1":"0")}catch{}ut()},C=$=>{n.classList.toggle("cv-dark",$==="dark"),n.classList.toggle("cv-light",$==="light"),_.theme&&(_.theme.innerHTML=Bn[si()?"sun":"moon"]),l.theme(),Bi()},k=()=>{let $=si()?"light":"dark";try{localStorage.setItem("cadview.theme",$)}catch{}C($)};if(t==="full"?(Ve=he("More","more","",$=>{$.append(gt=de("Dark","",k),Ot=de("Hover tips","",g),ee("hr"),Z("Mouse and keyboard shortcuts","?",()=>{be(),A()}))}),De.append(ee("span",{class:"cv-sep"}),Ve)):(_.tips=Kn("tip","Hover tips on / off",{"aria-pressed":String(Qe),onclick:g}),_.keys=Kn("help","Mouse and keyboard shortcuts",{"data-key":"?","aria-pressed":"false",onclick:()=>A()}),_.theme=Kn("moon","Light / dark",{onclick:k}),De.append(_.theme,_.tips,_.keys)),t==="full"&&document.fullscreenEnabled){let $=()=>!!document.fullscreenElement?.contains(n);_.full=Kn("full","Full screen (Esc to leave)",{class:"cv-ib cv-fullbtn","aria-pressed":"false",onclick:()=>($()?document.exitFullscreen():n.requestFullscreen()).catch(ie=>hn("Full screen was refused: "+ie.message))}),document.addEventListener("fullscreenchange",()=>wn(_.full,$())),_.full.append(ee("span",{text:"Full screen"})),De.append(_.full)}t==="full"&&ge.append(De);try{let $=localStorage.getItem("cadview.theme");requestAnimationFrame(()=>C($||""))}catch{requestAnimationFrame(()=>C(""))}}document.addEventListener("pointerdown",g=>{B&&!B.pop.parentNode.contains(g.target)&&be(),pe&&!pe.contains(g.target)&&V()},!0);let Mn=ee("div",{class:"cv-scale",hidden:!0}),cn=ee("div",{class:"cv-pins",hidden:!0});t==="full"&&s.append(Mn,cn);let jn=g=>(Math.abs(g)>=100?Math.round(g):+g.toPrecision(3)).toString(),Rn={holds:"Holds",marginal:"Marginal",fails:"Fails","not judged":"Not judged"};function zn(){if(!rt)return;let g=l.model?.results||[],C=l.state.result,k=g[C];if(rt.hidden=!g.length,Mn.hidden=cn.hidden=!k,n.classList.toggle("cv-hasres",!!k),!g.length||(rt.textContent="",rt.append(ee("div",{class:"cv-cases",role:"group","aria-label":"Load case"},...g.map((ze,zt)=>Ft(ze.n,ze.load||null,{"aria-pressed":String(zt===C),"data-s":ze.status,onclick:()=>Vn(zt)})),Ft("No colours","The parts in their own colours",{"aria-pressed":String(!k),onclick:()=>Vn(-1)}))),cn.textContent="",!k))return;let $=[k.tested?"Tested":"Simulated, not tested",k.shape,k.mesh,k.date].filter(Boolean).join(" \xB7 ");rt.append(ee("div",{class:"cv-verdict",role:"status"},ee("b",{class:"cv-stat","data-s":k.status,text:Rn[k.status]||k.status}),ee("p",{text:k.verdict}),ee("small",{text:$}),k.bends&&ee("label",{class:"cv-bend"},ee("input",{type:"checkbox",checked:l.state.bend,onchange:ze=>{l.setBend(ze.target.checked),zn()}}),`Show the bending, ${jn(k.amp||1)} times larger than it is`)));let ie=k.limit!==void 0,oe=ze=>Math.max(0,Math.min(100,(ze-k.lo)/(k.hi-k.lo)*100)),Ae=(k.hi-k.lo)/5,_e=[...new Set(Object.values(k.limits||{}))].filter(ze=>ze!==k.limit);Mn.textContent="",Mn.append(...[ee("b",{text:`${k.q}, ${k.u}`}),ee("div",{class:"cv-ramp"},ee("i",{style:`background: linear-gradient(90deg, ${ta.join(", ")})`}),ie&&ee("i",{class:"over",style:`background: ${Xh}`})),ee("div",{class:"cv-ticks"},...[0,1,2,3,4].map(ze=>ee("span",{style:`left: ${oe(k.lo+ze*Ae)}%`,text:jn(k.lo+ze*Ae)})),ee("span",{style:"left: 100%",text:jn(k.hi)})),ie&&ee("small",{text:`Red: past ${jn(k.limit)}${k.limitName?`, ${k.limitName}`:""}${_e.length?` (other metals at their own: ${_e.map(jn).join(", ")})`:""}.${k.reads?" "+k.reads:""}`}),!ie&&k.reads&&ee("small",{text:k.reads})].filter(Boolean));for(let ze of k.pins||[])cn.append(ee("div",{class:"cv-pin"},ee("i"),ee("span",{text:ze.t})));Ui(),In()}let Vn=g=>{l.setResult(g),zn()},$n=g=>{let C=l.items.find($=>l.resultOn($)),k=new l.THREE.Vector3(...g.at);return C?k.applyMatrix4(C.holder.matrix):k};function Ui(){let g=l.model?.results?.[l.state.result];if(!g||cn.hidden)return;let C=s.clientWidth,k=s.clientHeight,$=[];(g.pins||[]).forEach((ie,oe)=>{let Ae=cn.children[oe],_e=l.toScreen($n(ie));if(!Ae||!_e)return;let[ze,zt]=_e,Wt=ze<0||zt<0||ze>C||zt>k;if(Ae.hidden=Wt,Wt)return;let ms=Ae.lastChild,es=ms.offsetWidth,uo=ms.offsetHeight,aa=ze>C/2?ze+46+es<C-8:ze-46-es<8,fo=Math.max(8,Math.min(k-uo-8,zt-46-uo/2));for(;$.some(rd=>rd.right===aa&&Math.abs(rd.y-fo)<uo+6);)fo+=uo+6;$.push({right:aa,y:fo});let _l=aa?ze+46:ze-46-es,id=aa?_l:_l+es,sd=fo+uo/2;Ae.firstChild.style.cssText=`left:${ze}px;top:${zt}px;width:${Math.hypot(id-ze,sd-zt)}px;transform:rotate(${Math.atan2(sd-zt,id-ze)}rad)`,ms.style.cssText=`left:${_l}px;top:${fo}px`})}let sn=0;function In(){clearTimeout(sn),sn=setTimeout(()=>{let g=l.model?.results?.[l.state.result];if(!g||cn.hidden)return;let C=l.canvas.getBoundingClientRect();(g.pins||[]).forEach((k,$)=>{let ie=$n(k),oe=l.toScreen(ie),Ae=l.hitAt(oe[0]+C.left,oe[1]+C.top);cn.children[$]?.classList.toggle("back",!!Ae&&Ae.h.point.distanceTo(l.camera.position)<ie.distanceTo(l.camera.position)-.03*l.cam.R)})},180)}l.on("change",()=>{Ui(),In(),Yt?.place()});let Qn=new Map,Ni=null,Ji="",Fi=()=>{let g=b&&p?b.base:v;return(g?new URL(g,location.href).pathname+"#":"")+(b&&p?p.id||p.title:N)};function T(){if(!Vt||!l.model)return;Vt.textContent="",xt.open(Fi(),N);let g=getComputedStyle(s).backgroundColor;(Ni!==l.model||Ji!==g)&&(Ni=l.model,Ji=g,Qn=new Map);let C=_e=>()=>{be(),l.under&&l.setUnder(!1),_e(),Pn()},k=(_e,ze,zt,Wt)=>ee("div",{class:"cv-sv"},ee("button",{type:"button",class:"cv-svb","aria-label":_e,onclick:C(zt)},ze?ee("img",{src:ze,alt:""}):ee("em",{text:"3-D"}),ee("span",{text:_e})),Wt&&Ft("\u2715","Remove this view",{label:"Remove "+_e,class:"cv-svx",onclick:Wt})),$=ee("div",{class:"cv-svgrid"});for(let _e of xt.suggested())!Qn.has(_e.n)&&!l.under&&Y(()=>Qn.set(_e.n,xt.picture(_e.go))),$.append(k(_e.n,Qn.get(_e.n),_e.go));for(let _e of xt.list)$.append(k(_e.n,_e.img,()=>xt.apply(_e.s),()=>{let ze=xt.remove(_e);T(),R(),hn(`Removed \u201C${_e.n}\u201D`,["Undo",()=>{ze(),T(),R()}])}));let ie=ee("input",{type:"text",class:"cv-find cv-svname","aria-label":"Name of the view",maxlength:40,hidden:!0,value:xt.nextName()}),oe=Ft("+ Save this view","Keep the camera, section, hidden parts, explode and pose under a name, in this browser",{class:"cv-svadd",onclick:()=>{ie.hidden?(ie.hidden=!1,oe.textContent="Save",ie.focus(),ie.select(),R()):Ae()}}),Ae=()=>{let _e=xt.add(ie.value.trim()||xt.nextName());T(),R(),hn(_e?`Saved \u201C${_e.n}\u201D in this browser`:"This browser has no room or does not allow saving")};ie.onkeydown=_e=>{_e.stopPropagation(),_e.key==="Enter"?Ae():_e.key==="Escape"&&(T(),R())},Vt.append($,ee("div",{class:"cv-row cv-svrow"},ie,oe))}function Y(g){let C=Ht.busy,k=ei;Ht.busy=ei=!0;try{g()}finally{Ht.busy=C,ei=k}}let re=ee("div",{class:"cv-keys",hidden:!0,role:"dialog","aria-label":"Shortcuts"},ee("div",{class:"cv-khead"},ee("b",{text:"Mouse and keys"}),Ft("\u2715","Close",{label:"Close",class:"cv-x",onclick:()=>A(!1)})),ee("div",{class:"cv-common"},y(V0)),ee("div",{class:"cv-allkeys"},ee("p",{text:H0}),...z0.map(([g,C])=>ee("section",{},ee("h3",{text:g}),y(C)))),ee("p",{class:"cv-kfoot"},"Same as Onshape, except ",ee("i",{class:"cv-own",text:"*"})," (this viewer only). ",ee("button",{type:"button",class:"cv-link",onclick:g=>{let C=re.classList.toggle("cv-all");g.target.textContent=C?"Fewer keys":"All keys"}},"All keys")));function y(g){return ee("div",{class:"cv-kgrid"},...g.filter(([C])=>e.sketchpad||!/^(Shift\+S|Enter)$/.test(C)).flatMap(([C,k,$])=>[ee("kbd",{text:C}),ee("span",{},k,$?null:ee("i",{class:"cv-own",text:"*","aria-label":"this viewer only"}))]))}s.append(re);function A(g=re.hidden){re.hidden=!g,wn(_.keys,g)}let G=ee("div",{class:"cv-shot",hidden:!0,role:"dialog","aria-label":"Snapshot"}),ce=(g,C,k)=>ee("div",{class:"cv-seg",role:"radiogroup","aria-label":g},...C.map(([$,ie])=>Ft(ie,`${g}: ${ie}`,{"data-v":$,"aria-pressed":$===k?"true":"false",onclick:oe=>{for(let Ae of oe.target.parentNode.children)wn(Ae,Ae===oe.target)}}))),me=ce("Style",[["light","Light"],["lines","Lines"],["shaded","Shaded"]],"light"),Ge=ce("Size",[["1","1\xD7"],["2","2\xD7"],["3","3\xD7"],["4","4\xD7"]],"3"),at=ce("Background",[["#ffffff","White"],["transparent","None"]],"#ffffff"),je=ee("input",{type:"checkbox",checked:!0}),Ze=Ft("Download PNG","Save the picture"),Et=Ft("Copy","Copy the picture to the clipboard"),ht=ee("div",{class:"cv-note"}),Zt=Ft("Sketch on it","Draw on this picture (sketch mode); it is kept with this model and version, and a parallel view keeps its scale so the ink reads back in mm",{"data-key":"Enter",class:"cv-primary",hidden:!e.sketchpad,onclick:()=>Qt()});G.append(ee("div",{class:"cv-khead"},ee("b",{text:"Snapshot"}),Ft("\u2715","Close",{label:"Close",class:"cv-x",onclick:()=>Sn(!1)})),ee("div",{class:"cv-row"},ee("span",{text:"Style"}),me),ee("div",{class:"cv-row"},ee("span",{text:"Size"}),Ge),ee("div",{class:"cv-row"},ee("span",{text:"Background"}),at),ee("label",{class:"cv-row","data-tip":"To scale: the panel says how many pixels make a millimetre"},je,ee("span",{text:"Parallel projection, with a scale bar"})),ee("div",{class:"cv-row"},Ze,Et,Zt),ht),s.append(G);let It=g=>[...g.children].find(C=>C.getAttribute("aria-pressed")==="true")?.dataset.v;async function bt(){let g=l.state.ortho;je.checked&&!g&&l.setOrtho(!0),ht.textContent="Rendering\u2026";try{let C=await na(l,{style:It(me),scale:+It(Ge),background:It(at)});return ht.textContent=`${C.width} \xD7 ${C.height} px`+(C.pxPerUnit?` \xB7 ${C.pxPerUnit.toFixed(2)} px per ${Nt()}`:""),C}finally{!g&&je.checked&&l.setOrtho(!1)}}let dt=()=>`${(N||"model").replace(/[^\w.-]+/g,"_")}_${new Date().toISOString().slice(0,16).replace(/[-:T]/g,"")}.png`;Ze.onclick=async()=>{let g=await bt(),C=ee("a",{href:URL.createObjectURL(g.blob),download:dt()});document.body.append(C),C.click(),C.remove(),setTimeout(()=>URL.revokeObjectURL(C.href),5e3)},Et.onclick=async()=>{try{let g=await bt();await navigator.clipboard.write([new ClipboardItem({"image/png":g.blob})]),ht.textContent+=" \xB7 copied"}catch(g){ht.textContent="Copy is not allowed here: use Download. ("+g.message+")"}};async function Tt(){let g=await bt(),C=g.frame,k=(oe,Ae)=>oe[0]*Ae[0]+oe[1]*Ae[1]+oe[2]*Ae[2],$=(p?.versions||[]).find(oe=>oe.v===S?.v)?.name||"";return{req:{source:"cadview",name:[N||"model",S?.v?"v"+S.v:""].filter(Boolean).join(" "),view:"cadview",width_px:g.width,height_px:g.height,to_scale:!!g.pxPerUnit,px_per_mm:g.pxPerUnit||null,right:C.right,up:C.up,look:C.look,center_uv_mm:[k(C.centre,C.right),k(C.centre,C.up)],plane_point_mm:C.centre,units:Nt(),model:N||"",version:S?.v??null,version_name:$,hidden:l.items.filter(oe=>!l.shown(oe)).map(oe=>oe.p.n),section:l.state.axis&&l.state.axis!=="off"?l.state.axis:null},blob:g.blob}}let pt=null;async function Qt(g,C){if(pt||!e.sketchpad)return;let k=null;if(!g){if(!l.model)return;hn("Taking the picture for the sketch\u2026");try{k=await Tt()}catch($){hn("Could not take the picture: "+$.message);return}Sn(!1)}n.classList.add("cv-sketching"),be?.(),ut(),pt=Af(n,{api:e.sketchpad===!0?"":e.sketchpad,shot:k,set:g,view:C,model:N,say:hn,tips:H,onClose:()=>{pt=null,yl.sketch=null,n.classList.remove("cv-sketching")}}),yl.sketch=pt}function Sn(g=G.hidden){G.hidden=!g,wn(_.shot,g),ht.textContent=""}let rn=[["X","#e5484d"],["Y","#30a46c"],["Z","#3e63dd"]];function Ki(){let g=l.cam.q.clone().invert(),C=[[1,0,0],[0,1,0],[0,0,1]].map((k,$)=>({v:new l.THREE.Vector3(...k).applyQuaternion(g),k:$})).sort((k,$)=>k.v.z-$.v.z);c.innerHTML=C.map(({v:k,k:$})=>`<line x1="0" y1="0" x2="${(26*k.x).toFixed(1)}" y2="${(-26*k.y).toFixed(1)}" stroke="${rn[$][1]}" stroke-width="2.4" stroke-linecap="round"/><text x="${(34*k.x).toFixed(1)}" y="${(-34*k.y+3.5).toFixed(1)}" fill="${rn[$][1]}">${rn[$][0]}</text>`).join("")}let Ut=g=>(Math.abs(g)<5e-7?0:g).toFixed(Math.abs(g)>=1e3?1:2),Nt=()=>l.model?.units||"mm",ln=(g,C)=>C==="\xB0"?"\xB0":C==="\xB2"?" "+Nt()+"\xB2":C==="\xB3"?" "+Nt()+"\xB3":C===""?/^(x|y|z|Δ)/.test(g)?" "+Nt():"":" "+Nt(),Gt=null,mn=([g,C,k])=>ee("div",{class:"cv-mr"+(/^(Distance|Minimum|Diameter|Area|Angle|Length|Volume|Total|Centre)/.test(g)?" key":"")},ee("span",{text:g}),ee("b",{text:typeof C=="number"?Ut(C)+ln(g,k):C+(k===""?" "+Nt():"")}));function gi(){let g=[],C=l.selection;if(Gt=null,O){if(g.push(ee("div",{class:"cv-mh"},ee("b",{text:"Point to point"}),Ft("\u2715","Leave point-to-point measuring",{label:"Leave point-to-point measuring",class:"cv-x","data-key":"[",onclick:()=>_r(!1)}))),U.length||g.push(ee("p",{class:"cv-hint",text:"Click a point: it snaps to the nearest corner or section-outline point within 10 px; Shift-click places it freely."})),U.forEach((k,$)=>g.push(ee("p",{class:"cv-ent"},ee("b",{text:`P${$+1} `}),`${Ut(k.p.x)}, ${Ut(k.p.y)}, ${Ut(k.p.z)}`,ee("span",{text:(k.onCut?" \xB7 on the cut":"")+(k.part?" \xB7 "+k.part:"")})))),U.length===2){let[k,$]=U.map(oe=>oe.p),ie=$.clone().sub(k);Gt=[k,$];for(let oe of[["Distance",ie.length()],["\u0394x",ie.x,""],["\u0394y",ie.y,""],["\u0394z",ie.z,""]])g.push(mn(oe))}}else if(C.length){let k=C.map(ie=>l.entity(ie)),$=Wh(k.filter(Boolean));if(Gt=$.line||null,g.push(ee("div",{class:"cv-mh"},ee("b",{text:C.length===1&&k[0]?Qo(k[0])+(C[0].kind==="part"?": "+(l.items[C[0].k].label||""):""):`${C.length} selected`}),Ft("Copy","Copy these values",{class:"cv-copy",onclick:Hn}),Ft("\u2715","Clear the selection",{label:"Clear the selection",class:"cv-x","data-key":"Space",onclick:()=>l.clearSelection()}))),!(C.length===1&&C[0].kind==="part")){let ie=ee("ul",{class:"cv-sel"});C.forEach((oe,Ae)=>{let _e=l.items[oe.k],ze=k[Ae];!ze||!_e||ie.append(ee("li",{onpointerenter:()=>l.hover(oe),onpointerleave:()=>l.hover(null)},ee("span",{text:Qo(ze)}),ee("span",{class:"pn",text:_e.label||_e.p.n}),Ft("\xD7","Take it out of the selection",{label:"Take it out of the selection",class:"cv-x",onclick:()=>l.toggle(oe)})))}),g.push(ie)}for(let ie of $.rows)g.push(mn(ie));$.rows.length||g.push(ee("p",{class:"cv-hint",text:"Nothing to measure between these."})),C.length===1&&C[0].kind!=="part"&&g.push(ee("p",{class:"cv-hint",text:"Click another face, edge or corner to measure between them."}))}d.textContent="",d.append(...g),d.hidden=!g.length||t==="none",Ns()}function Hn(){let g=[...d.querySelectorAll(".cv-mr")].map(C=>C.children[0].textContent+"	"+C.children[1].textContent).join(`
`);navigator.clipboard?.writeText(g).catch(()=>{})}function Ns(){let g=s.clientWidth,C=s.clientHeight,k="",$=O?U.map(ie=>ie.p):l.selection.filter(ie=>ie.kind==="point").map(ie=>new l.THREE.Vector3(...ie.p));if(Gt){let[ie,oe]=Gt.map(Ae=>l.toScreen(Ae));k+=`<line x1="${ie[0]}" y1="${ie[1]}" x2="${oe[0]}" y2="${oe[1]}"/>`,u.textContent=Ut(Gt[0].distanceTo(Gt[1]))+" "+Nt(),u.style.left=(ie[0]+oe[0])/2+"px",u.style.top=(ie[1]+oe[1])/2+"px"}u.hidden=!Gt;for(let ie of $){let[oe,Ae]=l.toScreen(ie);k+=`<circle cx="${oe}" cy="${Ae}" r="4.5"/>`}h.setAttribute("viewBox",`0 0 ${g||1} ${C||1}`),h.innerHTML=k}function _r(g=!O){O=g,wn(_.measure,O),s.classList.toggle("cv-measuring",O),U.length=0,O&&l.clearSelection(),gi()}l.on("frame",()=>{Ki(),(Gt||U.length||l.selection.some(g=>g.kind==="point"))&&Ns()}),l.on("selection",()=>{gi(),oi(),Bi(),xl({event:"selection",selection:l.selection})}),l.on("tap",g=>{if(V(),Yt?.arming)return Yt.at(g.x,g.y);if(O){let k=l.pointAt(g.x,g.y,g.shift);if(!k)return;U.length>=2&&(U.length=0),U.push(k),gi();return}if(t==="none")return;let C=l.pickAt(g.x,g.y);if(!C){l.clearSelection();return}l.toggle(C),Qi(l.items[C.k])}),l.on("select",g=>{g&&(e.onSelect?.(g),xl({event:"select",part:g}))}),l.on("menu",g=>{if(V(),t==="none")return;let C=l.pickAt(g.x,g.y),k=C&&l.items[C.k],$=C&&l.entity(C),ie=s.getBoundingClientRect(),oe=l.selection,Ae=new Set(oe.map(ze=>ze.k));k&&Ae.add(k.k);let _e=[];if(k){let ze=Ae.size>1?`${Ae.size} parts`:k.label||k.p.n;_e.push(Z(`${l.under?"Show":"Hide"} ${ze}${l.under?" again":""}`,"Y",()=>{for(let zt of Ae)l.items[zt].on=l.under;Pn(),V()})),_e.push(Z(`Isolate ${ze}`,"Shift+I",()=>{V(),l.setSeeThrough(l.items.filter(zt=>l.shown(zt)&&!Ae.has(zt.k)).map(zt=>zt.k),!0)})),_e.push(Z(`Make ${ze} see-through`,"Shift+T",()=>{V(),l.setSeeThrough([...Ae],!0)})),l.under||_e.push(Z(`Show only ${ze}`,"",()=>{for(let zt of l.items)zt.on=Ae.has(zt.k);Pn(),V(),l.fit()})),Yt&&_e.push(Z("Write a note here","",()=>{V(),Yt.at(g.x,g.y)})),_e.push(Z("Select the whole part","",()=>{l.setSelection([{k:k.k,kind:"part"}]),V()})),$&&$.kind==="face"&&$.type==="p"&&_e.push(Z("Section through this face","",()=>{V(),sa($)})),$&&($.n||$.d)&&_e.push(Z("Look at this face","N",()=>{V(),Fs($)}))}l.items.some(ze=>ze.see)&&_e.push(Z("Leave isolate / see-through","Esc",()=>{l.clearSeeThrough(),V()})),_e.push(Z("Show all parts","Shift+Y",()=>{Hs(),V()})),oe.length&&_e.push(Z("Clear the selection","Space",()=>{l.clearSelection(),V()})),l.state.axis!=="off"&&_e.push(Z("No section","Alt+0",()=>{ti("off"),V()})),pe=ee("div",{class:"cv-pop cv-ctx",role:"menu"},..._e),pe.style.maxHeight=ie.height-10+"px",s.append(pe),pe.style.left=Math.max(4,Math.min(g.x-ie.left,ie.width-pe.offsetWidth-6))+"px",pe.style.top=Math.max(4,Math.min(g.y-ie.top,ie.height-pe.offsetHeight-6))+"px"});function Fs(g,C=!1){let k=g.n||g.d||g.a&&g.b&&g.b.clone().sub(g.a).normalize();if(!k)return!1;let $=C?-1:1;return l.view([$*k.x,$*k.y,$*k.z],!0),!0}function ro(){let g=l.selection[l.selection.length-1]||l.hovered,C=g&&l.entity(g),k=g&&JSON.stringify(g),$=JSON.stringify(l.getState().q),ie=!!ni&&ni.key===k&&ni.q===$&&!ni.flip;if(!C||!Fs(C,ie))return ni=null,hn("Select or point at a flat face, a cylinder or a straight edge, then press N");ni={key:k,q:JSON.stringify(l.getState().q),flip:ie}}function sa(g){l.section({normal:g.n.toArray(),at:g.n.dot(g.o),flip:!0})}function fl(){let g=l.selection.map(C=>l.entity(C)).find(C=>C&&C.kind==="face"&&C.type==="p");g?sa(g):hn("Select a flat face first")}let Os=0;function hn(g,C){m.textContent=g,C&&m.append(Ft(C[0],null,{onclick:()=>{m.hidden=!0,C[1]()}})),m.hidden=!1,m.classList.add("brief"),clearTimeout(Os),Os=setTimeout(()=>{m.hidden=!0,m.classList.remove("brief")},C?6e3:2600)}let ri=[],vi=null;function Bs(g){return Ue!=="kin"||!l.bodies.length?(g.p.g||"").split("/").filter(Boolean):[(l.items[g.k].listedWith||l.bodies[0]).n]}function Oi(){if(!Ye)return;Ye.textContent="";let g=ee("div",{class:"cv-mh"},ee("b",{text:"Pose"}),Ft("Home","Every joint back to the pose in the file",{onclick:()=>{l.resetPose(),Oi()}}));Ye.append(g);for(let C of l.joints){let k=C.type==="slide"?Nt():"\xB0",$=C.type==="slide"?.5:1,ie=ee("input",{type:"number",step:$,value:+C.q.toFixed(1),"aria-label":C.n+" "+k,class:"cv-num"}),oe=ee("input",{type:"range",min:C.lo,max:C.hi,step:$,value:C.q,"aria-label":C.n});oe.oninput=()=>{l.setJoint(C.body,+oe.value),ie.value=+(+oe.value).toFixed(1)},ie.onchange=()=>{l.setJoint(C.body,+ie.value),oe.value=ie.value},Ye.append(ee("label",{class:"cv-sl cv-joint","data-tip":`${C.body}: ${C.lo} to ${C.hi}${k}`},ee("span",{text:C.n}),oe,ie,ee("span",{class:"cv-u",text:k})))}}function zs(g){Ue=g,wn(_.treeType,g==="type"),wn(_.treeKin,g==="kin"),l.model&&ji(l.model)}function ji(g){if(_.modeBox){let oe=!!l.bodies.length;_.modeBox.hidden=!oe,_.treeTitle.hidden=oe,!oe&&Ue==="kin"&&(Ue="type",wn(_.treeType,!0),wn(_.treeKin,!1))}_.pose&&(_.pose.hidden=!l.joints.length);for(let oe of l.items)oe.row=null,oe.visBtn=null;let C={},k={};for(let oe of l.items)C[oe.p.g+"/"+oe.p.n]=(C[oe.p.g+"/"+oe.p.n]||0)+1;for(let oe of l.items){let Ae=oe.p.g+"/"+oe.p.n;k[Ae]=(k[Ae]||0)+1,oe.label=C[Ae]>1?`${oe.p.n} <${k[Ae]}>`:oe.p.n}if(!Re)return;if(vi={name:g.title||"Model",kids:new Map,leaves:[],open:!0,depth:0},ri=[vi],Ue==="kin")for(let oe of l.bodies){if(!l.items.some(_e=>(_e.listedWith||l.bodies[0])===oe))continue;let Ae={name:oe.n,kids:new Map,leaves:[],open:!1,up:vi,depth:1};vi.kids.set(oe.n,Ae),ri.push(Ae)}for(let oe of l.items){let Ae=vi;for(let _e of Bs(oe)){if(!Ae.kids.has(_e)){let ze={name:_e,kids:new Map,leaves:[],open:!1,up:Ae,depth:Ae.depth+1};Ae.kids.set(_e,ze),ri.push(ze)}Ae=Ae.kids.get(_e)}Ae.leaves.push(oe),oe.node=Ae}let $=oe=>oe.all=oe.leaves.concat(...[...oe.kids.values()].map($));if($(vi),l.items.length<=60)for(let oe of ri)oe.open=!0;Re.textContent="";let ie=ee("ul",{role:"group"});Re.append(ie),fs(vi,ie),ke.hidden=l.items.length<15,ke.value="",et&&(et.hidden=!0),Re.hidden=!1,_.expand.hidden=ri.length<2,_.expand.textContent=ri.slice(1).every(oe=>oe.open)?"Collapse":"Expand",oi()}function fs(g,C){let k=Ft(g.open?"\u25BE":"\u25B8","",{class:"tw",label:"Open or close "+g.name,"aria-expanded":String(g.open)}),$=Ft("","Show or hide "+g.name,{class:"vis"}),ie=ee("span",{class:"nm grp",text:g.name,"data-tip":"Click: select all of it. Double-click: open or close"}),oe=Ft("only","Show only "+g.name,{class:"only"}),Ae=ee("div",{class:"row",role:"treeitem"},k,$,ie,ee("span",{class:"ct",text:g.all.length}),oe),_e=ee("ul",{role:"group",hidden:!g.open});C.append(ee("li",{},Ae,_e)),Object.assign(g,{row:Ae,vis:$,tw:k,ul:_e,drawn:!1}),g.fill=()=>{if(!g.drawn){g.drawn=!0;for(let ze of g.kids.values())fs(ze,_e);for(let ze of g.leaves)pl(ze,_e);ps(),oi()}},g.open&&g.fill(),k.onclick=()=>gn(g,!g.open),$.onclick=()=>{let ze=!g.all.every(l.shown);for(let zt of g.all)zt.on=ze!==l.under;Pn()},ie.onclick=()=>l.setSelection(g.all.filter(l.shown).map(ze=>({k:ze.k,kind:"part"}))),ie.ondblclick=()=>gn(g,!g.open),oe.onclick=()=>{for(let ze of l.items)ze.on=!1;for(let ze of g.all)ze.on=!0;Pn(),l.fit()}}function pl(g,C){let k=Ft("","Show or hide this part",{class:"vis"}),$=ee("span",{class:"sw"});$.style.background=g.p.c;let ie=ee("span",{class:"nm",text:g.label}),oe=Ft("only","Show only this part",{class:"only"}),Ae=ee("div",{class:"row",role:"treeitem"},ee("span",{class:"tw leaf","aria-hidden":"true"}),k,$,ie,oe);C.append(ee("li",{},Ae)),g.row=Ae,g.visBtn=k,k.onclick=()=>{g.on=!g.on,Pn()},ie.onclick=_e=>{let ze={k:g.k,kind:"part"};_e.shiftKey||_e.metaKey||_e.ctrlKey?l.toggle(ze):l.setSelection([ze])},oe.onclick=()=>{for(let _e of l.items)_e.on=!1;g.on=!0,Pn(),l.fit()},Ae.onpointerenter=()=>{l.shown(g)&&l.hover({k:g.k,kind:"part"})},Ae.onpointerleave=()=>l.hover(null),nn(k,l.shown(g))}let nn=(g,C,k)=>{g&&(g.innerHTML=C||k?Bn.eye:Bn.shut,g.classList.toggle("off",!C),g.classList.toggle("some",!!k&&!C),g.setAttribute("aria-pressed",String(!!C)))};function gn(g,C){g.open=C,C&&g.fill(),g.ul.hidden=!C,g.tw.textContent=C?"\u25BE":"\u25B8",g.tw.setAttribute("aria-expanded",String(C))}function ps(){for(let g of l.items)nn(g.visBtn,l.shown(g));for(let g of ri)if(g.vis){let C=g.all.filter(l.shown).length;nn(g.vis,C===g.all.length,C>0)}}function Pn(){l.refresh(),ps()}function oo(){l.setUnder(!l.under)||hn("Nothing is hidden, so there is nothing upside down")}function Vs(){if(!_.flip)return;let g=l.under?l.items.filter(C=>!C.on).length:0;wn(_.flip,l.under),n.classList.toggle("cv-isunder",l.under),_.under.hidden=!l.under,_.under.textContent=`Upside down: ${g} hidden ${g===1?"part":"parts"}. Y shows the selected one again.`}l.on("side",g=>{m.hidden=!0,Vs(),ps(),g==="empty"&&hn("Nothing is hidden any more: back the right way up")});let Ht={undo:[],redo:[],last:"",busy:!1},br=()=>{let g="";for(let C of l.items)g+=C.on?C.see?"S":"1":C.see?"s":"0";return g};function ra(){if(Ht.busy||!l.items.length)return;let g=br();g!==Ht.last&&(Ht.last.length===g.length&&(Ht.undo.push(Ht.last),Ht.undo.length>200&&Ht.undo.shift(),Ht.redo=[]),Ht.last=g,wr())}function ml(){Ht.undo=[],Ht.redo=[],Ht.last=br(),wr()}function wr(){_.undoVis&&(_.undoVis.disabled=!Ht.undo.length,_.redoVis.disabled=!Ht.redo.length)}function Mr(g){let C=g?Ht.redo:Ht.undo,k=g?Ht.undo:Ht.redo;if(!C.length)return hn(g?"Nothing to redo":"Nothing to undo: hiding, showing and see-through can be undone");k.push(Ht.last);let $=C.pop();Ht.busy=!0,l.items.forEach((ie,oe)=>{ie.on=$[oe]==="1"||$[oe]==="S",ie.see=$[oe]==="S"||$[oe]==="s"}),l.refresh(),ps(),Ht.busy=!1,Ht.last=$,wr()}function oi(){let g=new Set(l.selection.map(C=>C.k));for(let C of l.items)C.row?.classList.toggle("sel",g.has(C.k))}function Qi(g){if(!g?.node||!Re)return;let C=[];for(let k=g.node;k;k=k.up)C.unshift(k);for(let k of C)k.open||gn(k,!0);g.row?.scrollIntoView({block:"nearest"})}let Hs=()=>{l.showAll(),Pn()},Sr=()=>ri.slice(1).filter(g=>!ke.value.trim()||g.match),Gs=()=>Sr().length>0&&Sr().every(g=>g.open),Er=()=>{_.expand.textContent=Gs()?"Collapse":"Expand"};function gl(g){let C=g.trim().toLowerCase().split(/\s+/).filter(Boolean);g=C.join(" ");for(let $ of ri)$.match=!1;for(let $ of l.items){let ie=($.label+" "+Bs($).join(" ")).toLowerCase();if($.hit=C.every(oe=>ie.includes(oe)),$.hit&&g){let oe=[];for(let Ae=$.node;Ae;Ae=Ae.up)oe.unshift(Ae);for(let Ae of oe)Ae.match=!0,Ae.open||gn(Ae,!0)}}for(let $ of l.items)$.row&&($.row.parentNode.hidden=!$.hit);for(let $ of ri)$.row&&$!==vi&&($.row.parentNode.hidden=!!g&&!$.match);let k=!!g&&!l.items.some($=>$.hit);et.hidden=!k,Re.hidden=k,et.textContent=`No part matches \u201C${g}\u201D`,Er()}function Bi(){let g=l.state;wn(_.sec,g.axis!=="off");let C=(k,$)=>k&&k.setAttribute("aria-checked",String(!!$));if(C(ct,g.ortho),C(le,g.edges),C(He,g.tangent),He&&(He.disabled=!g.edges),C(Se,g.photo),C(z,M),gt&&(C(gt,si()),C(Ot,Qe)),ae&&(ae.value=g.explode,Ee.textContent=Math.round(g.explode*100)+"%"),Oe)for(let k of Oe.children){let $=k.dataset.ax,ie=$===g.axis||$==="off"&&g.axis==="off";wn(k,ie),$!=="off"&&(k.textContent=(ie&&g.flip?"\u2212":"")+$.toUpperCase())}if($e)for(let k of $e.children)k.classList.toggle("on",+k.dataset.i===g.preset);if(yt){let k=g.axis!=="off",[$,ie]=l.cutRange;yt.disabled=Ce.disabled=!k,k?(yt.value=(g.at-$)/(ie-$),document.activeElement!==Ce&&(Ce.value=+g.at.toFixed(3))):Ce.value=""}we&&(we.disabled=!l.selection.some(k=>k.kind==="face"&&l.entity(k)?.type==="p")),se?.firstChild.classList.toggle("on",g.axis!=="off"),ve?.firstChild.classList.toggle("on",g.photo||g.explode>0||M||!g.edges)}l.on("change",()=>{Bi(),vl(),ra(),Vs()});let ao=0,ei=!1;function vl(){!e.hash||ei||(clearTimeout(ao),ao=setTimeout(()=>{let g=l.getState(),C=new URLSearchParams(location.hash.slice(1));C.set("view",btoa(JSON.stringify(g)).replace(/=+$/,""));try{history.replaceState(history.state,"","#"+C.toString())}catch{}},400))}function oa(){try{let g=new URLSearchParams(location.hash.slice(1)).get("view");return g?JSON.parse(atob(g)):null}catch{return null}}let co=()=>new URLSearchParams(location.hash.slice(1)).get("m"),x=g=>{r.classList.remove("hb-loading"),r.hidden=!1,r.lastChild.textContent=g,r.firstChild.hidden=!0},P=(g="Loading\u2026")=>{r.hidden=!1,r.firstChild.hidden=!1,r.classList.add("hb-loading"),r.lastChild.textContent=g},L=()=>{r.hidden=!0,r.classList.remove("hb-loading"),typeof xe<"u"&&(xe.hidden=!0)},q=(g,C)=>new URL(g,C||location.href).href,Ie=g=>(g/1048576).toFixed(g<10485760?1:0)+" MB",xe=ee("div",{class:"cv-loadbar",hidden:!0,role:"progressbar","aria-label":"Loading the next model"},ee("i"));s.append(xe);function Xe(g="Loading\u2026",C=null){if(!l.model)return P(g);xe.hidden=!1,xe.dataset.tip=g,xe.classList.toggle("cv-indet",C===null),xe.firstChild.style.width=C===null?"":Math.max(3,C*100).toFixed(1)+"%"}let Le=(g,C)=>{(g>2e6||l.model)&&Xe(C?`Loading ${Ie(g)} of ${Ie(C)}\u2026`:`Loading ${Ie(g)}\u2026`,C?g/C:null)},We=8e6;async function ye(g){let C=E.get(g);C||(C={p:ol(g,Le).then(ie=>al(ie,g))},C.p.catch(()=>E.delete(g))),E.delete(g),E.set(g,C);let k=(await C.p).model;C.m=k,C.tris=k._tris||0;let $=0;for(let[ie,oe]of[...E.entries()].reverse())$+=oe.tris||0,$>We&&oe.m&&oe.m!==k&&oe.m!==S&&E.delete(ie);return k}function Fe(g,C,k){S=g;let $=!l.model;l.load(g,{keepView:C}),N=e.title||(b&&p?p.title:"")||g.title||N,F&&(F.textContent=N),t!=="full"&&N&&s.setAttribute("aria-label",N+" (3-D view)"),ji(g),wt(g),ml(),zn(),Yt?.forget();let ie=g.results?.[0]?.look;if($){let Ae=e.hash?oa():null;Ae?(ei=!0,l.setState(Ae),ei=!1,Pn()):e.view?Je(e.view):ie&&l.view(ie)}let oe=g._tris||0;j&&(j.textContent=[g.v?"v"+g.v:"",g.time,g.note,g.parts.length+(g.parts.length===1?" body":" bodies"),oe>=1e5?(oe/1e6).toFixed(1)+" M triangles":""].filter(Boolean).join(" \xB7 "),F.dataset.tip=j.textContent,j.hidden=!0),oe>W0&&t==="full"?(m.textContent="",m.append(ee("b",{text:"Large model"}),`: ${(oe/1e6).toFixed(1)} million triangles. It works, but turns slowly on small computers and is heavy for a web page. For the site, export it lighter (detail="coarse", fasteners hidden, or only the parts that matter).${oe>1e7?" Highlighting under the pointer is off at this size.":""} `,Ft("OK","Close this note",{onclick:()=>{m.hidden=!0}})),m.hidden=!1,m.classList.remove("brief"),clearTimeout(Os),Os=setTimeout(()=>{m.hidden=!0},7e3)):m.classList.contains("brief")||(m.hidden=!0),M&&En(),Bi(),gi(),L(),xl({event:"load",title:N,parts:g.parts.length,src:k})}function Je(g){/^section-?[xyz]$/.test(g)?l.section({axis:g.slice(-1)}):/^preset-?\d+$/.test(g)?l.preset(+g.replace(/\D/g,"")-1):l.view(g)}function wt(g){$e&&($e.textContent="",g.views?.length&&$e.append(ee("i",{text:"From the file"})),(g.views||[]).forEach((C,k)=>$e.append(Z(C.n||"Section "+(k+1),k<9?String(k+1):"",()=>{be(),l.preset(k)},{"data-i":k}))))}async function ot(g){if(typeof g!="string"||!(e.maxMB>0))return;let C=0;try{C=+(await fetch(g,{method:"HEAD"})).headers.get("content-length")||0}catch{return}!C||C<=e.maxMB*1048576||(r.classList.remove("hb-loading"),r.hidden=!1,r.firstChild.hidden=!0,r.lastChild.textContent="",r.classList.add("cv-gate"),await new Promise(k=>r.lastChild.append(Ft(`Load the 3-D model (${Ie(C)})`,"A large model: it may take a while on a slow connection",{class:"cv-load",onclick:k}))),r.classList.remove("cv-gate"))}async function st(g,C=!1){let k=++D;try{if(await ot(g),k!==D)return;Xe();let $=typeof g=="string"?g:g&&g.name||"",ie=await al(await ol(g,Le),$);if(k!==D)return;ie.kind==="index"?(b={...ie.index,base:typeof g=="string"?q(g):location.href},ft(),await vt(co()||e.model||b.models[0].id)):(b=null,p=null,v=typeof g=="string"?q(g):"",W&&(W.hidden=!0,F.hidden=!1),X&&(X.hidden=!0,ue.hidden=!0),Fe(ie.model,C,$))}catch($){k===D&&nt("This model could not be loaded: "+$.message),console.error($)}}function nt(g){l.model?(xe.hidden=!0,hn(g)):x(g)}function ft(){if(W){W.textContent="",W.hidden=b.models.length<2;for(let g of b.models)W.append(Ft(g.title||g.id,"Open "+(g.title||g.id),{"data-id":g.id,"aria-pressed":"false",onclick:()=>vt(g.id)}))}}async function vt(g,C){let k=b.models.find(_e=>_e.id===g)||b.models[0],$=!!p&&p.id===k.id,ie=k.versions||[{v:1,file:k.file}],oe=ie.find(_e=>_e.v===C)||ie[ie.length-1],Ae=++D;Xe(`Loading v${oe.v}${oe.name?" \xB7 "+oe.name:""}\u2026`);try{let _e=await ye(q(oe.file,b.base));if(Ae!==D)return;let ze=$?l.selection.map(Wt=>({...Wt,n:l.items[Wt.k]?.p.n})):[];p=k,_e.v=_e.v??oe.v,_e.note=_e.note||oe.note||"",_e.time=_e.time||oe.time||"";let zt=l.model&&!$?l.cam.R:0;if(Fe(_e,!!S||!!e.hash&&!!oa()),zt&&(l.cam.R>2*zt||l.cam.R<zt/2)&&(l.section(null),l.view(_e.results?.[0]?.look||"iso")),ze.length&&l.setSelection(ze.filter(Wt=>l.items[Wt.k]?.p.n===Wt.n).map(({n:Wt,...ms})=>ms)),K&&vn(ie,oe.v),W)for(let Wt of W.children)wn(Wt,Wt.dataset.id===k.id);if(W&&F){F.hidden=!W.hidden&&N===(k.title||k.id);for(let Wt of W.children)Wt.dataset.tip=Wt.dataset.id===k.id?F.dataset.tip:"Open "+Wt.textContent}if(e.hash&&b.models.length>1&&co()!==k.id){let Wt=new URLSearchParams(location.hash.slice(1));Wt.set("m",k.id),Wt.delete("view"),location.hash=Wt.toString()}}catch(_e){Ae===D&&nt("This model could not be loaded: "+_e.message)}}function vn(g,C){let k=g.find(ie=>ie.v===C),$=g.length>1&&C===g[g.length-1].v;K.textContent=`v${C}${k?.name?" \xB7 "+k.name:""}${$?" (newest)":""} \u25BE`,K.dataset.tip=(k?.note?k.note+" \xB7 ":"")+(k?.time?k.time+" \xB7 ":"")+"all versions, as pictures; pick one to load it",X.hidden=g.length<2,ue.hidden=g.length<2,z&&(z.hidden=g.length<2),mt.hidden||Bt()}let mt=ee("div",{class:"cv-verfly",hidden:!0,role:"listbox","aria-label":"Versions"});async function Bt(){if(p?.versions){if(p.id==="live"&&zi)try{let g=await fetch(q("versions",q(zi)),{cache:"no-store"});g.ok&&(p.versions=await g.json())}catch{}mt.textContent="";for(let g of[...p.versions].reverse()){let C=ee("button",{type:"button",class:"cv-vcard",role:"option","aria-selected":String(g.v===S?.v),"data-tip":[g.note,g.time].filter(Boolean).join(" \xB7 "),onclick:()=>{Ct(!1),g.v!==S?.v&&vt(p.id,g.v)}},g.thumb?ee("img",{src:q(g.thumb,b.base),alt:"",loading:"lazy",decoding:"async"}):ee("i",{class:"cv-vnone",text:"v"+g.v}),ee("b",{text:`v${g.v}`}),ee("span",{text:g.name||""}));mt.append(C)}}}function Ct(g=mt.hidden){mt.hidden=!g,K?.setAttribute("aria-expanded",String(g)),wn(K,g),g&&Bt().then(()=>mt.querySelector('[aria-selected="true"]')?.scrollIntoView({inline:"center",block:"nearest"}))}let on=g=>{if(!p?.versions)return;let C=p.versions,k=C.findIndex($=>$.v===S.v)+g;k>=0&&k<C.length&&vt(p.id,C[k].v)};async function En(){if(!M){l.compare(null);return}let g=I;if(p?.versions){let k=p.versions,$=k.findIndex(ie=>ie.v===S.v);g=$>0?await ye(q(k[$-1].file,b.base)):null}let C=l.compare(g);j&&C&&(j.innerHTML=B0(j.textContent.split(" \xB7 changes")[0])+` \xB7 changes: <span class="add">${C.added} new or changed (green)</span>, <span class="del">${C.removed} as they were (red)</span>`),j&&(j.hidden=!C)}let Gn=()=>{!ue||ue.hidden||(M=!M,wn(ue,M),En(),Bi())},zi=null;function ai(g){zi=g;let C=new EventSource(g),k=0;return C.addEventListener("model",async $=>{let ie=JSON.parse($.data);k++;let oe=null;try{let ze=await fetch(q("versions",q(g)),{cache:"no-store"});ze.ok&&(oe=await ze.json())}catch{}if(Array.isArray(oe)&&oe.length&&t==="full")return E.delete(q(ie.file,q(g))),b={models:[{id:"live",title:e.title||"",versions:oe}],base:q(g)},f.hidden=!0,vt("live",ie.v);let Ae=await ye(q(ie.file));I=S,Ae.v=ie.v,Ae.time=ie.time,Ae.note=ie.note||Ae.note;let _e=l.selection.map(ze=>({...ze,n:l.items[ze.k]?.p.n}));Fe(Ae,!!l.model),l.setSelection(_e.filter(ze=>l.items[ze.k]?.p.n===ze.n).map(({n:ze,...zt})=>zt)),ue&&k>1&&(ue.hidden=!1,z&&(z.hidden=!1)),f.hidden=!0}),C.addEventListener("log",$=>{let ie=JSON.parse($.data);ie.level==="error"&&(f.textContent=ie.text,f.hidden=!1,L())}),C.onerror=()=>{j&&!j.textContent.includes("(server stopped?)")&&(j.textContent+=" (server stopped?)",j.hidden=!1)},C}if(t==="full"){ue.onclick=Gn,s.append(mt),mt.addEventListener("wheel",k=>{Math.abs(k.deltaY)>Math.abs(k.deltaX)&&mt.scrollWidth>mt.clientWidth&&(mt.scrollLeft+=k.deltaY,k.preventDefault())},{passive:!1}),document.addEventListener("pointerdown",k=>{!mt.hidden&&!mt.contains(k.target)&&!K.contains(k.target)&&Ct(!1)},!0),_.showAll.onclick=Hs,_.expand.onclick=()=>{let k=!Gs();for(let $ of Sr())gn($,k);Er()},ke.oninput=()=>gl(ke.value);let g=(k,$)=>{if(Te.classList.toggle("closed",!k),wn(_.parts,k),_.parts.setAttribute("aria-expanded",String(k)),$)try{localStorage.setItem("cadview.parts",k?"1":"0")}catch{}};_.parts.onclick=()=>g(Te.classList.contains("closed"),!0);let C=!1;try{C=localStorage.getItem("cadview.parts")==="1"}catch{}g(C&&n.clientWidth>760)}function ti(g){if(g==="off")return l.section(null);g===l.state.axis?(l.flipCut(),l.faceCut()):l.section({axis:g})}let ni=null;function tn(g){if(t==="none"||pt||/^(INPUT|TEXTAREA|SELECT)$/.test(g.target.tagName)||!n.contains(document.activeElement)&&document.activeElement!==document.body||g.key===" "&&g.target.tagName==="BUTTON")return;let C=g.key.length===1?g.key.toLowerCase():g.key,k=g.shiftKey,$=g.code,ie=g.ctrlKey||g.metaKey,oe={ArrowLeft:[1,0],ArrowRight:[-1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[g.key],Ae;if(ie){if(C==="z"||C==="y")return g.preventDefault(),Mr(C==="y"||k);if(!oe)return;if(k){let _e=s.clientHeight*.1;Ae=()=>l.pan(-oe[0]*_e,-oe[1]*_e)}else{let _e=5*Math.PI/180;Ae=()=>l.turn(oe[0]*_e,oe[1]*_e)}}else if(g.altKey)Ae={KeyX:()=>ti("x"),KeyY:()=>ti("y"),KeyZ:()=>ti("z"),KeyG:()=>l.ghostStep(),Digit0:()=>ti("off")}[$];else if(k&&kf[$])Ae=()=>{l.section(null),l.view(kf[$])};else if(oe){let _e=(k?90:15)*Math.PI/180;Ae=()=>l.turn(oe[0]*_e,oe[1]*_e)}else k?Ae={z:()=>l.zoom(.8),n:()=>l.snap(),y:Hs,t:lo,i:ho,s:()=>Qt(),x:()=>Tr(se),v:()=>Tr(Be),"?":()=>A(),"{":()=>on(-1),"}":()=>on(1)}[C]:/^[1-9]$/.test(C)&&l.model?.views?.[+C-1]?Ae=()=>l.preset(+C-1):Ae={f:()=>l.fit(),n:ro,z:()=>l.zoom(1.25),w:()=>{l.zoomBox(!0),hn("Drag a box to zoom to (Esc to cancel)")},y:ci,s:()=>Bf(),"[":()=>t==="full"&&_r()," ":()=>{l.clearSelection(),O&&(U.length=0,gi())},o:()=>l.setOrtho(!l.state.ortho),e:()=>l.setEdges(!l.state.edges),g:()=>l.setPhoto(!l.state.photo),c:()=>Gn(),r:()=>Sn(),Enter:()=>{G.hidden||Qt()},PageUp:()=>on(-1),PageDown:()=>on(1),Escape:()=>{mt.hidden?l.zoomBoxArmed?l.zoomBox(!1):pe?V():B?be():Yt?.busy?Yt.cancel():re.hidden?G.hidden?O&&U.length?(U.length=0,gi()):O?_r(!1):l.items.some(_e=>_e.see)?l.clearSeeThrough():l.clearSelection():Sn(!1):A(!1):Ct(!1)},",":()=>l.roll(15*Math.PI/180),".":()=>l.roll(-15*Math.PI/180),"+":()=>l.zoom(.85),"=":()=>l.zoom(.85),"-":()=>l.zoom(1/.85),"?":()=>A()}[C];Ae&&(g.preventDefault(),Ae())}let dn=()=>new Set(l.selection.map(g=>g.k));function ci(){let g=dn();if(!g.size)return hn("Select a part, face or edge first, then press Y");for(let C of g)l.items[C].on=l.under;Pn()}function lo(){let g=dn();if(!g.size)return hn("Select a part, face or edge first, then press Shift+T");let C=![...g].every(k=>l.items[k].see);l.setSeeThrough([...g],C),l.clearSelection()}function ho(){if(l.items.some(C=>C.see))return l.clearSeeThrough();let g=dn();if(!g.size)return hn("Select a part, face or edge first, then press Shift+I");l.setSeeThrough(l.items.filter(C=>l.shown(C)&&!g.has(C.k)).map(C=>C.k),!0)}function Tr(g){if(!g)return;let C=g.firstChild;C.getAttribute("aria-pressed")!=="true"&&C.click()}let ed=null;s.addEventListener("pointermove",g=>{ed={x:g.clientX,y:g.clientY}});function Bf(){let g=s.getBoundingClientRect();l.emit("menu",ed||{x:g.left+g.width/2,y:g.top+g.height/2})}window.addEventListener("keydown",tn);let td=()=>l.theme();matchMedia("(prefers-color-scheme: dark)").addEventListener("change",td),new MutationObserver(td).observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme","class"]}),s.addEventListener("dragover",g=>{g.preventDefault(),s.classList.add("cv-drop")}),s.addEventListener("dragleave",()=>s.classList.remove("cv-drop")),s.addEventListener("drop",g=>{g.preventDefault(),s.classList.remove("cv-drop");let C=g.dataTransfer.files[0];C&&st(C)});function xl(g){if(window.parent!==window)try{window.parent.postMessage({cadview:JSON.parse(JSON.stringify(g))},"*")}catch{}}let nd=()=>Wh(l.selection.map(g=>l.entity(g)).filter(Boolean));window.addEventListener("message",async g=>{if(g.source!==window.parent||!g.data||!g.data.cadview)return;let C=g.data.cadview,k=ie=>g.source.postMessage({cadview:{id:C.id,result:ie}},g.origin==="null"?"*":g.origin),$={view:ie=>Je(ie),section:ie=>l.section(ie),explode:ie=>l.setExplode(ie),edges:ie=>l.setEdges(ie),tangent:ie=>l.setTangent(ie),photo:ie=>l.setPhoto(ie),ortho:ie=>l.setOrtho(ie),only:ie=>{l.only(ie),Pn()},showAll:Hs,select:ie=>l.select(ie),getState:()=>l.getState(),setState:ie=>l.setState(ie),selection:()=>l.selection,measure:()=>nd().rows,snapshot:async ie=>{let oe=await na(l,ie||{});return{width:oe.width,height:oe.height,pxPerUnit:oe.pxPerUnit,png:await oe.blob.arrayBuffer(),ids:oe.ids&&oe.ids.buffer}}};if($[C.do])try{k(await $[C.do](C.arg))}catch(ie){k({error:ie.message})}}),l.theme();let yl={viewer:l,cube:Ne,undoVis:Mr,open:st,live:ai,snapshot:g=>na(l,g),show:vt,toggleShot:Sn,applyView:Je,measure:nd,sketchMode:Qt,sketch:null};if(e.src?st(e.src).then(()=>{e.live&&ai(e.live)}):e.live?ai(e.live):e.sketch||x(t==="full"?"Drop a .cvz, .json or .stl file here, or open the page with ?src=model.cvz":"No model given"),e.sketch&&e.sketchpad){let[g,C]=e.sketch.split("/");g&&C&&Qt(g,C)}return yl}function Uf(){if(document.getElementById("cv-style"))return;let n=document.createElement("style");n.id="cv-style",n.textContent=od,document.head.append(n)}var Nf="http://127.0.0.1:8779",ul=n=>n!=null&&n!=="0"&&n!=="false";function Ff(n){return{src:n("src"),ui:n("ui")||void 0,view:n("view")||void 0,title:n("title")||void 0,model:n("model")||void 0,live:n("live")||void 0,edges:n("edges")===null?void 0:ul(n("edges")),tangent:ul(n("tangent")),wheel:n("wheel")||void 0,maxMB:n("max-mb")===null?void 0:+n("max-mb"),hover:n("hover")===null?void 0:ul(n("hover")),mode:n("mode")||void 0,sketchpad:/^(1|on|true)$/.test(n("sketchpad")||"")?Nf:n("sketchpad")||void 0,sketch:n("sketch")||void 0}}function Of(n,e){let t=e&&/^(127\.0\.0\.1|localhost|\[::1\])$/.test(location.hostname),i=n.sketchpad&&n.sketchpad!=="0",s=n.mode==="public"||n.sketchpad==="0"?"public":n.mode==="internal"||i||t?"internal":"public",r=s!=="internal"?void 0:i?n.sketchpad:n.sketch&&t?location.origin:Nf;return{...n,mode:s,sketchpad:r}}typeof customElements<"u"&&!customElements.get("cad-view")&&customElements.define("cad-view",class extends HTMLElement{connectedCallback(){if(this.app)return;Uf(),this.style.display||(this.style.display="flex"),!this.style.height&&!this.getAttribute("height")&&(this.style.height="420px");let n=Ff(e=>this.getAttribute(e));n.src&&(n.src=new URL(n.src,document.baseURI).href),this.app=Qh(this,{...Of(n,!1),ui:n.ui||"min",wheel:n.wheel||"ctrl",maxMB:n.maxMB??15})}});var Df=()=>{let n=document.getElementById("cadview");if(!n||n.app)return;Uf();let e=new URLSearchParams(location.search),t=Ff(s=>e.get(s));!t.src&&n.dataset.src&&(t.src=n.dataset.src);let i=!0;try{i=window.top!==window}catch{}n.app=Qh(n,{...Of(t,!0),hash:!i||ul(e.get("hash"))}),window.cadview=n.app};typeof document<"u"&&(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Df):Df());export{ol as bytesOf,qh as createViewer,Qh as mountApp,al as parse,na as snapshot};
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

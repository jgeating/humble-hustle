# cadview: notes for agents

Read this before changing the viewer. `README.md` says how to use it; `FORMAT.md` is the file layout. This file says
what it is for, where each feature lives, and what has already gone wrong once.

## One viewer, several uses

Every change has to keep all of them working. Check each one that your change can touch.

| Use | Entry | What it needs |
|---|---|---|
| Looking at build123d work while writing it | `python -m cadview watch model.py`, `show()` | live reload that keeps the view and the selection, errors over the view, full UI |
| Public widgets on humblehustle.dev | `<cad-view>` (`ui="min"`), `index.html?src=…` | small bundle, no outside hosts, light/dark from the page, phone width, wheel left to the article, big files behind a click |
| Pictures to sketch on | Snapshot panel, `python -m cadview snap`, `cadview.snap.ortho()` | exact pixels per mm, ink from the image (not from edge lines), nothing from the UI in the picture |
| Drawing underlays for concept sketches (private CAD work) | `cadview.snap.ortho(..., level=0)` | speed, exact camera, `ids` per pixel |
| Versions to compare (CAD agents send one per build) | `--versions DIR` on the server, or an index file | every version kept, flipping keeps camera, section, hidden parts and selection; thumbnails, not models, until one is picked |
| Posing an assembly | `bodies` in the file (the CAD agent's BOM and joints) | Type and Kinematics trees from the same file; actuators split housing / output; the output moves with the next body but is listed with the housing's (`listedWith`, matched by `g`) |
| Sketching over a view (owner, with a pen) | Sketch (Shift+S), Snapshot panel Enter, `/?sketch=SET/VIEW` on the sketches server | pen only, nothing drawn on ever lost, exact scale in the request, offered on 127.0.0.1 pages and pages with `sketchpad=1` (owner-only hub, framed twice inside the lab over https); works with the sketches server out of reach |
| Two modes | `mode=internal|public` (`src/main.js` `modeOf`) | internal (the owner: sketch mode, Send to agent) on this computer's pages and pages that ask (`mode=internal`, `sketchpad=1`); public (the viewer alone) everywhere else, always for `<cad-view>` unless the tag says otherwise. A new owner-only tool goes behind internal |
| A page for someone to look at designs (claude.ai artifact, bake-off) | `python -m cadview page` (`cadview/page.py`, `examples/artifact.html`) | the whole interface, always. Never a hand-made toolbar on `createViewer()`: twice (2026-12-23 and 24) that shipped a page without the parts list, show / hide and sections, and the owner called it a total failure. `createViewer` warns in the console unless `bare: true`; check `readyMadePage` |
| Scripts and frames | `mountApp()`, `createViewer()`, postMessage | the API at the end of `src/viewer.js`, the message list in `src/ui.js` |

Behaviour follows Onshape wherever Onshape has a habit (mouse, selection, the measure panel bottom right), and so do
the keys: the viewer doubles as Onshape practice (owner, 2026-12-17). Rule for any new key: if Onshape has a default
for it (cad.onshape.com/help/Content/shortcut_keys.htm, 3D View and General tabs), use Onshape's key and meaning and
give it a third element `1` in `KEYS` (src/ui.js); keys without it show a `*` (this viewer only). The ? panel opens
on `COMMON`, the dozen keys used every few minutes; keep it that short. Otherwise pick a key Onshape
leaves free in its 3D view; never reuse an Onshape key for something else, even one whose Onshape meaning (planes,
mate connectors, sketch tools) the viewer lacks.

## What the owner has asked for

Check any page that shows a viewer against this, and any change to the viewer. Everything below works in `ui="full"`;
a page that lacks one was built wrong or its file lost data (`python -m cadview page` prints what a file lacks).

- **Look:** shaded with sharp edges, tangent edges off; edges on section cuts; no see-through lines, artifacts or
  coarse facets; light, dark; pale parts not burnt out. Needs `faces`, `edges` and `soft` in the file.
- **Select and measure:** a click highlights the part and, a little differently, the face; area, diameter; two faces give
  their distance, two circles the least, centre and greatest; Space deselects; Onshape's mouse and keys first.
- **Camera:** opens showing the whole model; turns about the point under the pointer; view cube; nothing clipped.
- **Parts:** a tree that opens by level, show / hide, undo of it, "upside down"; by type and by rigid body (one flat group
  each); an actuator's output listed with its housing and moving with the next link.
- **Pose:** every joint by itself (the Pose button, named), several together as a motion.
- **Models:** a button per model; versions as small pictures; loaded in the background, view kept, cached; big ones allowed.
- **Tidy:** few buttons, menus that fit, hover tips that switch off, a short shortcut list with the rest behind a click,
  fills the window.
- **Owner's own (internal mode):** sketch over the view with every pen tool, kept for good; notes on faces, sent to an agent.

## Where things are

| Feature | File, function |
|---|---|
| build123d → meshes, CAD edges, face and edge data | `cadview/tess.py` `mesh_shape`, `_face_info`, `_edge_info`, `collect` |
| the file | `cadview/cvz.py` `encode`/`decode`; reader `src/format.js` `cvz`, `runs` |
| detail presets, the big-model note | `cadview/__init__.py` `DETAIL`, `nudge` |
| shading (indexed, split at creases) | `src/viewer.js` `shaded` |
| faces of STL / older files (crease regions) | `src/viewer.js` `facesOf` |
| edge lines, cut outline (real width) | `src/viewer.js` `lineMat`, `lines`, `outline` |
| picking a face, edge or corner; hover; selection; highlights | `src/viewer.js` `pickAt`, `hover`, `toggle`, `setSelection`, `markOf`, `drawMarks` |
| a selection as geometry in model space | `src/viewer.js` `entity` |
| what a selection measures | `src/measure.js` `measure` (pure; tests in `tests/measure.test.mjs`) |
| camera, views, fit, sections | `src/viewer.js` `place`, `view`, `fitBox`, `faceCut`, `section`, `preset` |
| toolbar, menus, tips, shortcuts list, measure panel, right-click menu, tree, gate for big files, keys | `src/ui.js` (the list at its top) |
| pictures | `src/snapshot.js`; headless jobs `render.html` + `cadview/snap.py` |
| versions: folder, names, `/versions` | `cadview/server.py` `Hub.push`, `Hub.load_dir` (tests `tests/test_server.py`) |
| loading in the background (a bar, not the overlay, once a model is on screen; the view kept across versions and models), the parsed-model cache (`CACHE_TRIS`) | `src/ui.js` `loading`, `fetchDoc`, `failed` |
| version list and stepping (index files and live servers alike) | `src/ui.js` `show`, `drawVersions`, `fillVersions`, `toggleVersions`, `stepVersion`, `live` |
| version thumbnails | `cadview/thumbs.py` (`make`, `for_index`); server `Hub.thumbs_soon`, `/thumbs/N.png` |
| kinematic bodies, joints, posing | `src/viewer.js` `poseBodies`, `setJoint`, `joints`; parts placed by `holder.matrix` in `apply` (pose × explode); the section outline is cut in each part's own frame (`outline`) |
| motions: joints played together, the play bar | `src/motion.js` `valueAt`, `motionBar`; `src/viewer.js` `setPose` (`moving` is true during it: skip what only a settled view needs); `cadview/cvz.py` `check_motions`; checks `motions`, `tests/motion.test.mjs` |
| Type / Kinematics tree, Pose menu | `src/ui.js` `pathOf`, `setTreeMode`, `drawPose` |
| light / dark switch | `src/ui.js` (`B.theme`, `cadview.theme` in localStorage); `src/style.css` `.cv-light` / `.cv-dark` |
| the picture for a sketch | `src/ui.js` `shotRequest` (the picture and what it shows); the camera frame from `src/snapshot.js` (`shot.frame`) |
| sketch mode: pen, strokes, sheets, the Sketches list (by model and version) | `src/sketch.js` `openSketch`; the lasso's geometry `src/sketchlasso.js`; opened by `src/ui.js` `sketchMode` |
| where sketches are kept: the sketches server, or this browser until it can be reached (then moved over) | `src/sketchstore.js` `pickStore`, `serverStore`, `browserStore` (`syncTo`) |
| view cube (top right) | `src/viewcube.js` `viewCube` |
| simulation results | file `cadview/results.py`, `src/format.js`; colours `src/viewer.js` `resMat`, `setResult`, `valueAt`; panel `src/ui.js` `drawResults`; check `results` |
| notes on the model (internal) | `src/notes.js` `mountNotes`; kept and sent by `cadview/notes.py` through `cadview/sketches.py`; check `notes`, `tests/test_sketches.py` |
| Explain menu, which presets and studies a model has, the space panels leave | `src/ui.js` `explainSource`, `loadExplain`, `drawExplain`, `pad` |
| modules: opening, closing, panel, `ctx` | `src/modules/shell.js`; one file each beside it, listed in `src/modules/index.js`; the agreement is `MODULES.md` |
| how a clamp or plug goes together, step by step | `src/modules/works.js` (`placeAt`: where a part stands at a moment), `mechanisms` in [MODULES.md](MODULES.md); the second page of Wiring |
| the wiring view | `src/modules/wiring.js` `sort` (what is a wire, plug, clamp), `draw`, `rims` |
| presets: what one shows, stepping, arrows, a preset from the view | `src/presets.js` `stateOf`, `look`, `describe`; written and checked by `cadview/presets.py`; patterns `src/match.js` |
| study files | `cadview/cvs.py`, `src/study.js` |
| ghosts (faint glass), colours by value, nudges, layers, frames | `src/viewer.js` `glass`, `ghost`, `setPartColor`, `setBodyNudge`, `addLayer`, `onFrame`, `plainly` (pictures without a module's look) |
| labels on the model (results, presets, modules) | `src/pins.js` `pinLayer` |
| saved views (View menu) | `src/savedviews.js` `savedViews`; drawn by `src/ui.js` `drawSaved` |
| upside down (the hidden parts; bottom right), ghosting (Alt + wheel) | `src/viewer.js` `shown`, `setUnder`, `ghostStep`; `src/ui.js` `turnOver`. `it.on` is the real state: to ask what is drawn use `v.shown(it)` |
| undo / redo of show, hide and see-through | `src/ui.js` `noteVis`, `undoVis` (Ctrl+Z, Ctrl+Y, the arrows above the tree) |
| the UI check (real Chrome, framed, big screen, server out of reach) | `tests/ui.check.mjs`, `npm run check` |
| the sketches server: sets, sheets, history, read-back, mail | `cadview/sketches.py` (`Store`, `SheetSet`, `import_shot`), `cadview/strokes.py`; tests `tests/test_sketches.py` |
| colours, layout | `src/style.css` (the site's palette; `--cv-*` variables) |
| Thermals module | `src/modules/thermals.js` (panel), `thermalmodel.js` (hold times), `thermalair.js` (streams, slice, metal); writer `cadview/thermals.py`; [MODULES.md](MODULES.md#thermals-thermals); checks `thermalsPage`, `tests/thermals.test.mjs`, `tests/test_thermals.py` |

New measurements go in `measure.js` with a test. New shortcuts go in `KEYS` (the shortcuts panel is built from it)
and in `onKey`. New buttons get a `data-tip` (and `data-key` if there is a key), never a `title`: the tips switch
off as one, and a `title` would show anyway.

## The sketch request

`shotRequest` builds the request and `sketchstore.js` POSTs it as JSON to `<sketchpad>/api/underlay` (the sketches server answers CORS for this computer's pages and
the sites given with `--allow-origin`):
`image_png_b64`, `name`, `view` ("cadview"), `width_px`, `height_px`, `to_scale`, `px_per_mm` (null in perspective),
`right`, `up`, `look` (eye into the scene), `center_uv_mm`, `plane_point_mm` (`underlay.py`'s sidecar: pixel (x, y) is
u = center_u + (x - W/2)/s, v = center_v - (y - H/2)/s, world = u·right + v·up + (plane_point·look)·look), plus
`source`, `units`, `model`, `version`, `version_name`, `hidden` (part names), `section`. The server
(`cadview/sketches.py`, http://127.0.0.1:8779) answers `{"ok": true, "set": "shots", "view": "joint-v3-2"}`
(named by model and version, `shot<N>` with no model) or `{"ok": false, "error"}` with 400, and sketch mode opens
on that picture. Sheets the owner draws on are kept for good; a picture never drawn on may be dropped.

When the server does not answer within 1.5 s (not running, or Chrome's Local Network Access keeping an https page
from 127.0.0.1), sketch mode keeps everything in IndexedDB (`cadview-sketches`) and says "In this browser"; the
next time it reaches the server it moves every inked sheet over and clears the browser copy. Frames between the
site and the viewer need `allow="local-network-access"` for Chrome to even ask.

Sketch mode rules (owner): pen only, so every action has a button or a pen gesture and keys are extras that never
fire while a text box has focus; nothing drawn on is ever lost (history, deleted/, a failed save retries and keeps
the ink); the ink canvas is exactly the picture's size, never rescaled, or the mm read-back is wrong. Pictures from
the server are fetched as blobs (never `<img src>` across origins), or the lasso would taint the canvas and saves fail.
Checked: a front view at 26.1 px/mm read back to the model's bounding box within 0.1 mm.

## Traps already found

- **See-through on a whole machine (2026-12-25).** Hundreds of nested parts at 15 % each add up to mud. `glass()` draws all ghosts as
  one coat: depth first (`it.gp`), then the nearest surface, then edges, each pixel once by a stencil bit (0x40 faces, 0x80 edges;
  the section caps use the low bits and clear them before). The depth pass and the face pass must be the same shader, or their
  depths differ and the coat breaks up. Solid parts are drawn before all of it, so a new see-through material needs `renderOrder` above 22.
- **A slow model opened in the top view (2026-12-25).** The empty viewer's camera went into the address after 0.4 s, and a model that
  took longer then opened on it. `saveHash` waits for a model and for the link's preset or module; check `slowStart`.
- **What presets and modules hide got into the undo list, and part numbers changed under them (2026-12-25).** They show and hide through
  `settled` (ui.js), and keep the reader's view by part name (`saved.now`), since another version numbers its parts differently.
  `setModel` calls `hold` on both before the parts are replaced and `resume` after. Checks: `leavingRestores`, `otherVersion`.
- **Stencil marks from a part without a cap** filled the next part's cut. `it.sb`, `it.sf` and `it.cap` are shown together or not at all.
- **Panels move the middle of the view.** `v.setInset` (through `pad` in ui.js) shifts the camera's projection, so the middle of
  the canvas is not the middle of what you see: fit and zoom use `freeSize()` and `inset`, never `clientWidth / 2`.
- **A thin wire is mostly outline.** At a metre across, dark edges turn a 5 mm cable brown: `setPartColor(..., { bare })` and a rim
  in its own colour (`rims`) keep it a line of colour.
- **`append()` prints `false` (2026-12-23, twice).** `box.append(cond && node)` writes the word. Use `el(...)` children, which drop
  it, or `put` (notes.js); the checks look for the word on every new panel.
- **A holder's `matrixWorld` is a frame late.** `apply()` sets `it.holder.matrix`; the world matrix follows at the next draw. What is
  placed on 'change' (pins, labels) uses `it.holder.matrix`.
- **Layout and hover menus (2026-12-23).** The owner asked for a layout as clean as Claude's 3D Builds: no header rows,
  the parts list closed until asked for, one strip of icons. A new control goes in a menu, not on the strip. Menus go
  through `menu()` (hover, pin, `placeMenu`); what hangs below the strip uses `--cv-top`. Everything in `.cv-main` floats,
  so it needs its own `height: 100%`: without it the viewer was 0 px high where a page sets `display: block` on the tag.
  `picture()` (savedviews.js) changes the view, draws and puts it back in one go: always inside `quietly()`, or the undo
  list and the address see it. `LIGHT` adds up to just under white: brighter burnt pale covers out. Check: `layoutAndViews`.
- **Menus ran past the viewer's edge and under the view cube (2026-12-22).** Their height followed the window, not the
  view, and the toolbar's layer was below the cube's. `placeMenu` now fits an open menu inside the view (left, up or
  scrolling) and `cv-open` lifts the toolbar over the cube. `menus` in the UI check opens every menu at seven sizes;
  a new menu must go through `placeMenu` and be added there.
- **Hidden parts showed through thin covers, and domes shaded in wedges (2026-12-22).** Outlines were pulled toward
  the eye by up to 0.4 % of the model's radius (2 mm on an arm a metre long) and faces pushed back by the graphics
  card's slope offset, which grows without limit as you zoom out; 1 mm covers lost to both. Now `lineMax` (0.06 mm) and
  `faceHi` (0.3 mm) cap them in real units: never tie a depth nudge to the model's size. Normals were averaged by
  triangle area, so slivers dragged them; now by corner angle, with coincident points joined and the CAD face's true
  normal where the file has it (`shaded`). `thinWalls` in the UI check and `tests/shading.test.mjs` hold both.
- **Sketch mode broke where no check looked (2026-12-18).** Every check ran on 127.0.0.1 in a 1200 px window; the
  owner sketches on the lab (https, the viewer two frames deep) on a 2560 px screen. There: the toolbar was hidden
  under the viewer's top row, the picture opened tiny in a corner, the lab added a second Reset view to the
  viewer's `<header>`, and Chrome kept the page from the sketches server. Now: the sketch layer is `position: fixed`
  on `<body>` at the top z-index and `checkOnTop()` proves its toolbar is hit-testable; the picture refits until the
  pen pans or zooms; the top row is a `div role=banner`; sketches fall back to the browser. **`npm run check` covers
  those cases (two frames from another origin under a sticky `<header>`, 2560 × 1300, the server out of reach); run
  it before every release, and add a case to it for every bug a user finds.** Then look at the lab itself (build it
  with `lab/` in the private repo, or ask the owner) before saying a sketch change works.
- **Lines.** WebGL draws lines one device pixel wide: on a Retina screen half a pixel, nearly invisible (sections
  looked edgeless). Edges, the cut outline and highlighted edges are `LineSegments2` with `LineMaterial`. They must be
  opaque (each segment is its own quad; half-transparent ones darken where neighbours overlap: dotted lines), drawn
  after the faces (`renderOrder = 1`) and pulled towards the eye by `lineBias` in the shader (edge polylines and the
  faceted faces are sampled at different points, so a line would dip into its face). Widths are in CSS pixels times
  the pixel ratio, set in `resize`.
- **Geometry is indexed.** `shaded()` shares points and copies them only at creases. Anything that reads triangles of
  the drawn geometry (face highlights, picking) must go through the index; `raycast` `faceIndex` is the triangle
  number, the same as in the file.
- **Faces are runs.** `tess.py` keeps the triangles face by face, also after welding and dropping degenerate
  triangles, so face *k* is a run. Face and edge values are in the mesh's own coordinates; `entity()` applies the
  part's matrix and explode offset. Edge runs count segments of `e` then `s`.
- **Highlights share the part's buffers.** A face highlight is a geometry with the part's position and normal
  attributes and its own index. Before disposing it, delete those attributes, or three.js frees the part's buffers.
- **Snapshots** hide lines, the cut outline and highlights (`v.marks`) and swap materials; anything new drawn over
  the model must be hidden there too, or it ends up in the ids and the ink.
- **Widget sizing.** `<cad-view>` is `display: block`; its view is absolutely positioned to fill it. Sized by flow,
  the canvas and the view fed each other's height and the widget grew.
- **Camera.** Turning, zooming and panning act about the model point under the pointer (Onshape's way), so
  `cam.target` is often far from the model's middle, so it is never a pivot: off the model, and for the view cube and
  the arrow keys, a turn is about `restPivot()`. (Until 2026-12-26 it was: after a few turns about a far tip, a drag
  beside the model swung it out of view.) The clip planes come from `cam.C`/`cam.R`, the whole model's
  middle and radius set once in `build()`; never from the target or from the last fit. Sizing them from the last fit
  (one part isolated, then all shown) once cut through an actuator's rear cover and showed its insides as stray edges.
- **Mirrored parts.** Parts share one mesh when they are the same shape. Box, volume and area do not settle that: a mirrored part has
  the same three, and until 2026-12-26 it was drawn as its original (a motor's cable window on the wrong side). `collect()` now also
  compares corners, edges and faces. A part's `h` still cannot tell the two apart, so *Changes* misses a part swapped for its mirror image.
- **Cached bundles.** A refreshed page with a cached old `cadview.js` behind it misbehaves in odd ways (an old bundle
  read `sketchpad=1` as the pad's address and posted to the page's own site). `npm run build` stamps `index.html` and
  `examples/widget.html` with `cadview.js?v=<hash>`; a copy elsewhere stamps its page with `node scripts/stamp.mjs <page>`.
- **Back and an edited address (2026-12-28).** `hashchange` opened a preset or another mode, but never the camera, the parts or
  a plain view: the caption changed and the camera stayed behind. It now goes through `arrive`, the same path as a fresh page,
  and nothing is written to the address until it is there. A preset's glide also ends by a timer, for a screen that draws few
  frames. Anything new kept in the address must be read in `askedByAddress`. Check: `addressGoes`.
- **Frames keep no view in the address.** A browser hands a frame its last address back on a refresh, so a framed
  viewer that read `#view=` reopened wherever it was last zoomed. Only a page of its own keeps the view there
  (`hash=1` turns it on in a frame).
- **Lighting.** Default (CAD) mode: a key light and a soft fill, both moving with the camera, over a dim sky/ground
  light; materials roughness 0.42, metalness 0.15 (`LIGHT`, `std` in viewer.js). An even bright fill read as flat;
  an environment map washed dark parts out. Photo mode has its own studio.
- **Line bias.** Edges are pulled toward the eye by about three pixels at their own depth (`lineK`), capped at
  `0.004 R`. A bias in model units shows edges of parts just behind a face on big assemblies.
- **Part colours.** `it.sm` and `it.capMat` take their colour from `tint()`, which lifts near-black on a dark background.
  After changing `scene.background`, call `v.tint()`; do not set those colours elsewhere.
- **Camera before a section** (`beforeCut`) is not in `getState`. Code that goes to a view and back must keep it (`picture`).
- **Section views** fit after switching to parallel projection (`faceCut(true)`), not before.
- **Picking cost.** `pickAt` raycasts only the parts the ray reaches and tests the hit part's edges in screen space.
  Hover runs it once per frame at most and stops above 10 M triangles.
- **Python time** on big models is BRepMesh's own: the remedy is coarser detail, not code. Writing at gzip level 9
  once cost 30 s on a big file; level 1 is the default, `level=0` for local renders.

## Rules of this repository

Public: no private project names or detail, no personal data, no `/Users/...` paths, in code, examples or docs.
Examples are made up (`examples/joint.py`). The bundle loads nothing from other hosts (site rule). `dist/cadview.js`
is committed: run `npm run build` and commit it with the sources. Commit only your own files, by path; publishing on
the site goes through the site manager and the owner's release (`../../AGENTS.md`).

## Checking a change

```bash
cd tools/viewer && npm run build && npm test
npm run check -- --only explain  # modules, presets, wiring alone, about 10 s
npm run check                     # the UI in real Chrome: framed, big screen, sketch with no server (needs Google Chrome)
python -m pytest tests            # or any Python with build123d
```

**The live page.** `npm run check -- --live URL` (URL: the owner's hub page on the lab, from the private repo's lab notes) runs the same checks on the
owner's real hub (behind Cloudflare Access), at 2560 and 1280 px, and checks that sketches reach the sketches server
when it is running; it draws nothing there, and drops the picture it took (`POST /api/drop`, refused once a sheet exists). It grants Chrome's local-network permission in its own profile, as the owner does once by saying yes to Chrome's prompt. It signs in with an Access service token kept in the macOS Keychain
(item `humblehustle-lab-access`, accounts `client-id` and `client-secret`), or `CF_ACCESS_CLIENT_ID` /
`CF_ACCESS_CLIENT_SECRET`. The owner makes the token once: Cloudflare Zero Trust, Access, Service credentials,
Service Tokens, Create; then the lab's Access application gets a policy with action Service Auth that includes it;
then on the Mac `security add-generic-password -U -s humblehustle-lab-access -a client-id -w` and the same with
`-a client-secret` (each asks for the value, so it never passes through a chat).

Then in a browser (`python -m http.server 8780 -d tools/viewer`): `index.html?src=examples/joint.cvz` and
`examples/widget.html`, light and dark, a phone width; click faces and check the numbers against `examples/joint.py`;
a section (Alt+Y) has its outline and edges; Snapshot; and `python -m cadview snap examples/joint.cvz out.png
--section y:0` for the headless path. For size or speed changes, try a model of a few million triangles.

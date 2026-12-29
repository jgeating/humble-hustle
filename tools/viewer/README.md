# cadview: a light 3-D viewer for CAD work

One JavaScript file (`dist/cadview.js`, about 285 kB gzipped, three.js included) and a small Python package. It does three jobs:

| Job | How |
|---|---|
| Look at build123d work as you write it | `python -m cadview watch model.py`: the page reloads the model on every save and keeps your view |
| Put a model on humblehustle.dev or in any article | `<cad-view src="model.cvz">` or the page `index.html?src=model.cvz`, light and dark, phone and desktop |
| Make pictures to sketch on | the **Snapshot** button, or `python -m cadview snap`: high resolution, inked outlines, hatched cut faces, to scale in parallel views |


## Viewing build123d work

```bash
python -m cadview watch examples/joint.py      # opens http://127.0.0.1:8790, re-runs the script when any .py next to it changes
```

In the script, send what you want to see:

```python
from cadview import show, save
show(housing, shaft, name="Joint")                            # to the running page
show([housing, {"shape": cover, "alpha": 0.4, "mat": "plastic"}], views=[{"n": "Mid", "normal": [0, 1, 0], "at": 0}])
save(assembly, "joint.cvz", title="Joint")                    # a file, for the site or to send
```

`show()` works from any script, notebook or REPL while `python -m cadview serve` runs; with no server it writes
`<name>.cvz` instead. If the script fails in watch mode, the error appears over the view. Other commands:

```bash
python -m cadview open part.step            # one STEP, STL or .cvz file, reloaded when it changes
python -m cadview convert part.step part.cvz
```

### Versions to flip through

Keep each version as a file and the server keeps them all, across restarts:

```bash
python -m cadview watch model.py --versions out/versions     # or: serve --versions DIR
```

`DIR/index.json` is a list, oldest first: `{"file": "03_s4_b2.cvz", "name": "s4 b2", "note": "...", "time": "..."}`
(without it, every `.cvz` in the folder by file name). The server reads it at start and again when it or a `.cvz`
changes. A version is known by its name: writing the folder and also pushing with the same `name` makes one version,
not two. The page jumps to each new version. The small version button at the top slides out a strip of thumbnails,
newest first (PageUp / PageDown step through them); only the picked version's model is downloaded. The server draws
the thumbnails in the background (`thumbs/` beside the files, isometric, clear background; needs Playwright), and
`python -m cadview thumbs DIR` (or `… thumbs models.json`) draws them for a static index and writes each entry's
`"thumb"`. Flipping keeps the camera, the section, the hidden parts and the selection, so two versions compare by
going back and forth; **Changes** (C) colours what differs from the version before. Without `--versions` the server
keeps the last 20 pushes in memory only.

What goes in: any build123d `Shape`. A `Compound` with children is an assembly: labels become the parts tree,
`color` the colour. A dict adds settings for one item: `name`, `color`, `alpha`, `group` ("Arm/Wrist"),
`explode` ([dx, dy, dz] at full explode; otherwise parts move away from the middle), `mat` (steel, aluminium,
brass, copper, plastic, rubber, pcb, glass: used by Photo), `hidden`, `tol` and `ang` (meshing). Identical parts
(the same geometry at another place, such as screws) are meshed once. The real CAD edges are drawn, not mesh
creases. Tangent edges (where faces meet smoothly, such as the ends of a fillet) are off by default, as in
Onshape: Display → Tangent edges, or `tangent=1`, shows them faintly; hidden ones cannot be picked.

## In the viewer

It is also a place to practise Onshape: every key Onshape has a default for does the same here, and `?` (or the
**?** button in the corner) lists the common keys first (**All keys** for the rest); keys marked `*` are this viewer's own. The main ones: Shift+1…7 views,
F fit, N normal to (again: the other side), Z / Shift+Z zoom, W zoom box, arrows turn 15° (Shift 90°, Ctrl 5°,
Ctrl+Shift pan), Space deselect, `[` measure, Y hide, Shift+Y show hidden, Shift+I isolate, Shift+T see-through,
Shift+X section, Shift+V views, S the menu at the pointer, Enter to commit (send a snapshot). Keys Onshape gives to
things this viewer lacks (P planes, K mate connectors, sketch and assembly tools) do nothing here. The viewer's own
keys sit on keys Onshape leaves free in its 3D view: O parallel/perspective, Shift+N square up, E edges, G photo,
C changes, R snapshot, PageUp / PageDown versions, `,` `.` spin, Alt+X/Y/Z section axis.

**Mouse.** As in Onshape: right-drag turns, middle-drag or Ctrl + right-drag pans. Left-drag turns too (trackpads,
touch, most web viewers) and Shift-drag pans. As in Onshape, 3DEXPERIENCE and Fusion, a turn pivots on the model point under
the pointer where the drag began, and the wheel zooms toward the point under the pointer; off the model, a
turn is about the middle of what is shown (zoomed in, about what is in the middle of the view). No fixed up, as in CAD packages: drag in the
band at the edge of the view, or Alt-drag, to spin about the page axis. Two fingers pinch, pan and twist.

**Selecting and measuring.** The face, edge or corner under the pointer lights up; a click adds it to the selection,
a second click takes it out, Space (or a click on empty space) clears it. The panel at the bottom right measures
what is selected:

| Selected | Shows |
|---|---|
| a flat face | area |
| a cylinder (shaft or hole), cone, sphere | diameter (half-angle for a cone), area, length along the axis |
| an edge | length; diameter and radius for a circle, arc length for an arc |
| a corner | x, y, z |
| a whole part (tree, or right-click › Select the whole part) | volume, surface area, size |
| two parallel faces | the distance between them; not parallel: the angle |
| two round things on parallel axes (holes, shafts, circles) | minimum, centre and maximum distance, axial gap |
| a round thing and a face its axis runs along | minimum, centre and maximum distance |
| a point and an axis or a face | distance (minimum and maximum for an axis) |
| anything else | minimum distance (from the mesh, within the meshing tolerance), Δx Δy Δz |
| three or more | total area of the faces, total length of the edges |

The shortest distance is drawn in the view. **Copy** puts the values on the clipboard. **Measure** (`[`, as in Onshape) is a separate
point-to-point tool that also snaps to the section outline, for sizes across a cut. Measuring needs the face data
that `cadview` writes (from build123d or STEP); for STL and older files, faces are regions between creases (a flat
one counts as a plane), and edges cannot be picked.

**Right-click** on the model: hide, show only, select the whole part, section through this face, look at this face.

**Layout.** The model has the whole page. Top left, a small chip: **Parts** (opens the parts list; this browser
remembers it), the title (its tip says when, what and how big), the version and **Changes**. Top right, one strip of
icons: **View**, **Section** (X, Y, Z, flip, position slider and a typed position, through the selected face, the file's
presets), **Display** (edges, photo rendering, changes, explode), **Pose** (files with joints), **Measure**, **Sketch**,
**Snapshot**, **More** (dark, hover tips, shortcuts) and **Full screen**. Menus open when the mouse rests on an icon and
close when it leaves; a click, or using the menu, keeps one open. Tips explain each button and, when the pointer rests on
the model, say what is under it.

**Explain** (the light bulb, on models whose author shipped something to explain). At the top the modules: **Wiring** makes
everything but the cables, plugs and clamps faint, and a click on a wire follows it through the whole machine; **Structures** and
**Thermals** appear when the model comes with a study. Below them ready-made views, by topic, each making one point with one line
saying what to look at; step through them with ‹ ›. Closing (✕ or Esc) puts everything back. A link opens one: `#preset=<id>`,
`#module=wiring`. How to write them, and how to add a module: [MODULES.md](MODULES.md); try `index.html?src=examples/arm-demo.json`.

**Saved views** (top of the View menu). Pictures to click: suggestions worked out from the parts (Covers off, when parts
or groups are named cover, shell, textile and the like; Cut in half; Pulled apart), then your own. **Save this view**
keeps the camera, section, explode, hidden and see-through parts and pose under a name, in this browser, per model (its file, or its entry in
a list, so two pages' models of the same name stay apart).
Parts are kept by name, so a saved view works across a model's versions.

**View cube** (top right, as in Fusion and Onshape): click a face to look straight at it, an edge to look from
between its two faces, a corner for that isometric view; drag the cube to turn the model; the house goes home
(isometric, all in view); the curved arrows roll the view 90°. A double middle-click zooms to fit, as F does.

**Upside down** (⇅, bottom right, as in 3DEXPERIENCE) shows the hidden parts instead of the shown ones, from the same
camera. Nothing changes by looking: press it again and every part is as it was. **Y**, the eyes in the tree and the
right-click menu send a part to the other side, so upside down Y shows a hidden part again. A frame and a line at the
bottom say which side you are on; when nothing is hidden any more it turns back by itself.

**Ghosting** (as 3DEXPERIENCE's volatile ghosting): hold Alt and turn the wheel up, and the part under the pointer goes
to a faint ghost, then the part behind it; wheel down brings them back one by one. Alt+G does one step. Clicks go through
ghosts, so Alt-click selects what is behind. Letting go of Alt, or pointing at empty space, ends it. It never changes what
is hidden, the tree or the undo list.

**Switching** versions or models: the next one loads in the background behind a thin bar at the top while the one on
screen stays live, then takes its place in the same view (camera, section, hidden parts), so the same spot can be
compared at once. Models already opened stay in memory (up to about 8 million triangles in all), so flipping back is
instant.

**Two modes.** `mode=internal` adds the owner's own tools, sketch mode and Send to agent; it is the default on this
computer's pages and on pages with `sketchpad=1`. `mode=public` is the viewer alone, and always what `<cad-view>`
widgets on the site get unless the tag says `mode="internal"`.

**Undo** for showing and hiding: Ctrl+Z (Ctrl+Y or Ctrl+Shift+Z redoes), or the arrows above the parts tree. Every
hide, show, isolate and see-through counts, from any button, menu or key, so a part hidden by mistake comes back.

**Parts tree** (the Parts button): every level of the assembly, from the Compound labels in build123d. The eye
shows or hides a part or a whole subassembly; a half-open eye means some of it is hidden. A click on a name selects
it (Shift-click adds), hovering lights it up in the view, **only** shows just that. Repeated names are numbered
`<1>`, `<2>`, as in Onshape. Levels are drawn only when opened, and a search box appears on bigger assemblies, so
thousands of parts stay quick. The search takes words in any order, from the part's name and its groups.

- Turning a section off gives back the camera from before it, unless the model was turned while cut.
- Sections keep the side the normal points to and look at it from the other side, in parallel projection, with filled
  cut faces and the cut outline drawn heavier than the edges.
- Changes: what is new or different from the version before, green; what it replaced, red. Works across live
  versions and across the versions listed in an index file.
- Photo (G): physical materials, studio lighting, shadows. Explode moves parts apart (along `explode` vectors from
  the file, else away from the middle).
- The address keeps the view (`#view=...`): copy it to send someone exactly what you see.
- Drop a `.cvz`, `.stl` or `.json` file on the view to open it.

### Simulation results

A file with `results` (FORMAT.md) gets a button per load case under the title. The part is coloured by its value, red past
its limit; a card gives the verdict, what was solved and when; the scale is at the bottom; labelled points mark the places
that matter; resting the pointer on the part gives the number there and its share of the limit. **Show the bending** draws
the movement enlarged. **No colours** goes back to the plain parts. The load case is part of view links and saved views.
From Python: `cadview/results.py` (`surface`, `from_vtu`, `case`), then `save(items, path, results=[...])`.

### Notes on the model

Internal mode only. Right-click a spot and **Write a note here**, or **Notes** (the pin on the strip) › **+ Write a note** and
click the spot. **Send** hands it to the agent at once; **Send later** keeps it, and the menu sends several together. The agent
gets the words, the part, the point and the way its face looks in mm, the version, and a picture with the spot ringed. Its
answer shows on the pin (a blue dot) and in the card, where you can answer back, mark it **Done** or go to the view it was
written in. Pins follow their part when the model is posed, pulled apart or a later version opens. The sketches server keeps
notes for good (`cadview/notes.py`, `<root>/notes/`); when it cannot be reached they wait in the browser and go over later.

Agents read and answer with `python -m cadview notes --root SKETCHES_DIR [ID] [--reply "..."] [--done] [--by NAME]`. An agent's
entry in `agents.json` can have a `notify` command that tells it, since a mailbox alone reaches only an agent watching it.

### Kinematics, posing, the two trees

A file with kinematic `bodies` (FORMAT.md) gets a **Pose** menu, a slider per joint and **Home**, and the parts panel
switches between **Type** (the parts' `g` paths: actuators, tubes, structure, fasteners) and **Kinematics** (one group
per rigid body at the top level, in the file's order, each with the parts riding on it; not nested by parent). An actuator comes as two parts, housing and output, on the
two bodies it joins, so it splits as the arm moves; the output must be everything that turns (the whole output
flange and its holes), not a slice of its face, or posing shows two hole patterns. In the Kinematics tree the output
is listed (and shown or hidden) with its housing's body though it moves with the next, so a link shown alone never
shows an actuator's insides; the two halves only need the same `g`. Sections, measuring and snapshots follow the pose; a view link
keeps it. From build123d: `cadview.save(items, path, bodies=[...])`, with `"body"` on an item (or `.body` on a shape).
`examples/joint.py` has a base and a turning output.

A file (or index) with `motions` (FORMAT.md, Motions) gets a play bar at the bottom: several joints moving together, such
as wings beating. Play or pause (Shift+Space), drag through the cycle, click the speed, go back to rest. Everything else
works meanwhile, sections included. Pausing keeps the pose; moving a joint in **Pose** stops the motion; and it carries
on in step when you switch to a model whose motion has the same name, to compare designs. From Python:
`save(items, path, bodies=bodies, motions=[...])`, which refuses a motion that passes a joint's limits.

### Sketch mode

**Sketch** (Shift+S, as in Onshape) turns the view into a picture kept with the model and version and opens sketch
mode over the viewer (`src/sketch.js`, in the viewer's light or dark). It is made for a pen: pressure-width ink in
four colours and three sizes, an eraser (or the pen's eraser end), a lasso that moves picture and ink together,
undo, zoom and fade. The pen's lower button pans, its upper button zooms (a click fits), and every action also has a
button. Each picture keeps its own sheets (‹ ›, New sheet, the bin files one away). **Sketches** lists the sheets
drawn on this model, grouped by version, newest first (**All models** shows the rest), to reopen. Pictures are named
by model and version (`joint-v3-2`). **Copy** / **Download** give picture and ink flattened, and **Send to agent**
leaves the sheet and a note in an agent's mailbox. **Done** (or Esc) saves and returns to the 3-D view. It saves by
itself about a second after each stroke.

The sheets are kept by the sketches server on this computer, `python -m cadview pad --root SKETCHES_DIR`
(`cadview/sketches.py`; the files and routes are listed at its top). It keeps anything drawn on for good: the ink
alone at the picture's exact size, the picture as drawn over, the frozen scale, the strokes, a history copy every
two minutes, and the read-back in mm (`cadview/strokes.py`, also `python -m cadview strokes SHEET.png`). A parallel
view reads back in mm, a perspective one in pixels. The server also serves this viewer, so
`http://127.0.0.1:8779/?sketch=SET/VIEW` opens one kept picture to draw on with nothing else around it. That is how
another program's to-scale pictures (a set of front / side / top views: `cadview.sketches.register`) are drawn on.
Sketch mode is offered on pages served from this computer and on pages that ask with `?sketchpad=1` (an owner-only
hub, whose site the server must allow with `--allow-origin`, and whose frames need `allow="local-network-access"`).
Public widgets never offer it. If the server cannot be reached, sketch mode still works and keeps the sheets in this
browser ("In this browser" in its toolbar); they move to the server's folder the next time sketch mode reaches it.

### Selection, light and dark

Clicking a face selects its part: the part lights faintly and the face strongly, since the face is what measuring
uses. The sun/moon button switches light and dark over the page's or the system's choice; the browser remembers it.
On a dark background near-black parts are drawn as a mid grey, so their shape can be read; pictures on white, light
mode and photo mode keep the file's colours.

## Big models

Nothing is refused: a model of a few million triangles loads and turns. But the defaults lean light, and the tools
say when a model is heavy:

- `detail="coarse" | "normal" | "fine"` (Python, and `--detail` for `open` and `convert`): chord error and facet
  angle presets. Coarse has about a quarter of the triangles of normal and is the one for the site.
- Past 1.5 million triangles or 15 MB, `save()` / `show()` print a note naming the heaviest parts and what to do
  (coarse detail, hide fasteners and other finely detailed bought parts, send only the parts that matter). The page
  shows the same note.
- On a page, `<cad-view>` does not download a model over 15 MB until the reader clicks a button that gives the size
  (`max-mb="40"` changes the limit; `max-mb="0"` turns it off). Big downloads show their progress.
- In the browser, points are shared between triangles and copied only at creases (about a quarter of the memory of
  three corners per triangle), crease lines of files without CAD edges are found only when edges are first shown,
  and highlighting under the pointer is switched off above 10 million triangles (clicking still selects).

Measured on an M-series Mac in Chrome, 300 different parts: at 1.3 million triangles (8.6 MB) the page is ready in
about 2 s, a frame takes 2 to 3 ms and picking 2 ms; at 7.9 million triangles (51 MB, from a local server) about 2 s,
460 MB of browser memory, 7 ms to pick. Meshing in Python is mostly Open CASCADE's own time (BRepMesh): the same 300
parts take 4 s at coarse, 8 s at normal, 1 minute for 7.9 million triangles and 3 minutes for 16 million.

## Snapshots to sketch on

**Snapshot** (key R) offers three styles: **Light** (pale shading, black outlines, hatched cut faces: the one to
draw over), **Lines** (a line drawing) and **Shaded** (as on screen). Sizes 1× to 4× the view, white or transparent
background, Download or Copy. With *Parallel projection* ticked the picture is to scale: it carries a scale bar
and the panel says how many pixels make a millimetre. Outlines are found in the image, so they keep one width at
any size; neighbouring cut faces hatch in opposite directions.

**Sketch on it** (Enter, in the Snapshot panel) opens sketch mode on the picture in the panel's style (see Sketch
mode). A parallel view goes to scale, with the frame fields (`px_per_mm`, `right`, `up`, `look`, `center_uv_mm`,
`plane_point_mm`) so strokes read back in mm; a perspective view goes as orientation only. The sketches server's
address defaults to http://127.0.0.1:8779 (`?sketchpad=URL` changes it, `0` hides sketching). The request is
described in `AGENTS.md`.

Without a browser window:

```bash
python -m cadview snap joint.cvz joint_iso.png --view iso --style light --size 1600x1000 --scale 2
python -m cadview snap joint.cvz joint_sec.png --section y:0 --style lines     # parallel, to scale
```

Exact drawing views for underlays (several in one browser session, each exactly W × H pixels about a centre):

```python
from cadview.snap import ortho
out = ortho("arm.cvz", [{"name": "front", "width": 1200, "height": 900, "center": [0, 0, 300],
                         "right": [1, 0, 0], "up": [0, 0, 1], "look": [0, 1, 0], "px_per_mm": 2.0}], style="light")
out["front"]["png"]   # PNG bytes; pixel (x, y) is at center + ((x + .5 - W/2) right - (y + .5 - H/2) up) / px_per_mm
out["front"]["ids"]   # (H, W) ints, top-down: 0 background, k + 1 for part k, + 0x800000 on a cut face
```

In the browser the same is `snapshot(viewer, {width, height, scale: 1, ids: true, ortho: {center, right, up, look, pxPerUnit}})`.
`ortho()` runs Google Chrome directly (no Playwright), on the GPU when there is one: two 6000 × 4000 views take
about 6 s. Outlines come from three passes: where the part changes, where the facing turns, and where the depth
steps within one part (a wall standing on a flange seen square on). Islands of one or two pixels of another part,
left where coplanar faces of two parts fight, are cleaned up before inking.

Each picture gets a `.json` next to it with its size and pixels per mm. Views: `iso`, `front`, `back`, `left`,
`right`, `top`, `bottom`, `iso-back`, `preset-1` …, or `--section x:12.5[:flip]`. Needs Playwright and Google Chrome.

## Embedding

As a page (the site embeds this one):

```
index.html?src=model.cvz                full controls
index.html?src=model.cvz&ui=min         the view and three small buttons
index.html?src=model.cvz&ui=none&view=preset-1
```

Other options: `title`, `view` (as for snap, or `section-x`), `edges=0`, `tangent=1`, `model` (in an index), `wheel=ctrl`
(a plain wheel scrolls the page), `max-mb` (see Big models), `hover=0` (no highlighting under the pointer).
Inside an article, without a frame:

```html
<script type="module" src="/viewer/dist/cadview.js"></script>
<cad-view src="joint.cvz" view="iso" style="height: 380px"></cad-view>
```

`examples/widget.html` shows two in a page. The widget defaults to `ui="min"` (three round buttons, tips, shortcuts;
selecting and measuring work as on the full page) and leaves the wheel to the page.

The full viewer has a full screen button (top corner, next to the light/dark switch); there a plain wheel always zooms.
A frame needs `allow="fullscreen"` for it; without that, and on an iPhone, the button is not shown.

Framed, the parent page can drive it with `postMessage({cadview: {id, do, arg}})`: `view`, `section`, `explode`,
`edges`, `tangent`, `photo`, `ortho`, `only`, `showAll`, `select`, `getState`, `setState`, `selection`, `measure` (the rows the
panel shows), `snapshot` (answers with the PNG). The frame posts `{cadview: {event: 'load' | 'select' | 'selection', ...}}` back.

**A page to send someone (a claude.ai artifact, a bake-off, a static host): do not write one, make it:**

```bash
python -m cadview page OUT_DIR A.cvz B.cvz --title "Two designs" --names "First,Second"
```

It has the whole viewer (parts list, sections, show / hide, measuring, explode, motions) and a button per model. Publish
the folder's files as they are. Words go in its `models.json`: `intro` for the page, `about` (`[["How it works", "…"], …]`)
per model, shown under the viewer for the model on screen; a rebuild keeps them. In an artifact, Snapshot's Copy works
but Download may not (claude.ai blocks downloads that a page starts).

From code: `import { mountApp, createViewer, snapshot, parse } from './dist/cadview.js'`. `mountApp(element, {src, ui: 'full'})`
is the whole viewer. `createViewer(element, {bare: true})` is the engine alone, with **no** parts list, sections, show /
hide or measuring, and the API listed at the end of `src/viewer.js`: a building block, never a page for people. The host
element gets a `cadview:load` event (`detail`: `id`, `title`, `entry`) each time a model opens.

Several versions of several models: give `src` an index file,
`{"models": [{"id", "title", "versions": [{"v", "file", "name", "note", "time", "thumb"}]}]}`; an entry's optional
`"of"` names the design it belongs to, so entries that split one design share its notes, sketches and saved views; the page shows a tab per model
and the versions strip (the view stays put). Pages should load the bundle by its hash (`npm run build` stamps
`index.html`; for a copy elsewhere, `node scripts/stamp.mjs page.html`) so a refresh never pairs a new page with an old
cached bundle.

## Size

A model of a few dozen parts is 50–300 kB: positions are 16-bit inside each part's box (15 µm on a 1 m part),
indices 16-bit where they fit, normals are worked out in the browser, and the file is gzipped (undone by the
browser's own `DecompressionStream`). `FORMAT.md` has the layout. The page loads nothing from other hosts.

## Building

```bash
cd tools/viewer && npm install && npm run build        # dist/cadview.js (commit it: the site serves it as is)
npm run watch                                          # while working on src/
```

`src/three.js` lists the parts of three.js the viewer uses; add to it when you use another. Python: build123d,
numpy; Playwright for `snap`. Tests: `npm test` (measuring) and `python -m pytest tools/viewer/tests` (file, faces).
Before changing anything, read `AGENTS.md`: what each use needs, and the traps already found.

| File | What |
|---|---|
| `src/viewer.js` | the engine: scene, CAD camera, sections, lines, picking faces/edges/corners, selection, explode, photo, compare |
| `src/measure.js` | what a selection measures (pure geometry, tested in `tests/measure.test.mjs`) |
| `src/snapshot.js` | pictures: id and normal passes, ink, hatching, scale bar |
| `src/ui.js` | the controls: toolbar and menus, tips, shortcuts, measure panel, right-click menu, parts tree, live updates, postMessage |
| `src/format.js` | reading .cvz, index .json, the older base64 .json, STL |
| `src/main.js` | the entry: `<cad-view>`, the page, exports |
| `cadview/` | Python: `tess.py` (build123d to meshes and edges), `cvz.py` (the file), `server.py` (live), `snap.py` |

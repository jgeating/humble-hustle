# Modules: what the viewer can explain about a model

A module turns the viewer from "here is the shape" into "here is why it behaves like this". The owner asked for them as
long-term parts that keep growing (2026-12-24): structures, thermals, wiring, and presets that make one point each.
This page is the agreement between the viewer, the modules and the scripts that write their data. Change it in the same
commit as the code.

## Words

- **Module**: one file, `src/modules/<id>.js`, with its own panel. One module is open at a time; none open is the plain viewer.
- **Study**: the data a module draws, a file of its own beside the model (`<model>.<module>.cvs`), loaded when the module opens.
- **Preset**: a view the author ships with a model to make one point: camera, section, pose, what is shown, hidden or
  see-through, and one line saying what to look at. The reader's own saved views stay in their browser and are separate.

## Rules

1. **Data, not code, per model.** A module knows no project, part or joint name. Everything specific is in the study file.
2. **The viewer never invents physics.** It adds, scales and switches what a solver or a stated estimate gave it. If a
   toggle recombines results, the study says why that is allowed (linear, small movement), and a test checks the sum.
3. **Every number carries how it is known**: `measured`, `simulated`, `estimated` or `guess`, a range where there is one,
   the date, the run, and **the version of the shape that was solved**. When that differs from the model on screen, the panel says so.
4. **Answer first.** A panel opens on the one sentence the module exists to say, then the picture, then the chart. Detail folds.
5. **Movement is drawn larger than life**, with the factor on screen. True size is one click away.
6. Leaving a module puts back the camera, sections, visibility and pose from before it.
7. A model without a study for a module does not show that module.

## Index entry

```json
{ "v": 65, "file": "arm.cvz", "name": "Current",
  "studies": { "structures": "arm.structures.cvs", "thermals": "arm.thermals.cvs" },
  "presets": "arm.presets.json" }
```

`presets` is a file, or the list itself; the file is a list or `{ "presets": [...], "wiring": {...} }`, so a module's settings can travel
with it. `presets` and `studies` may also sit on the model above its versions, or in the model file's header.

## Preset

```json
{ "id": "wire-clamp-shoulder", "n": "How the wires are held at the shoulder", "group": "Wiring",
  "say": "The clamp grips the bundle before the motor, so the twist is spread over a free length.",
  "only": ["Cables and wiring/*", "Cable clamps/*"], "hide": [], "ghost": ["*"], "ghostTo": 0.08,
  "cam": { "from": [1, -1, 0.6], "up": [0, 0, 1], "fit": ["Cable clamps/Upper shoulder/*"], "zoom": 1 },
  "section": { "normal": [0, 1, 0], "at": 0, "flip": false }, "pose": { "Upper arm": 30 }, "explode": 0,
  "motion": null, "pins": [{ "at": [0, 0, 0], "t": "clamped here" }], "module": null }
```

Parts are named by pattern, `group/name` with `*`, so a preset survives a new version. A pattern that matches nothing is a
warning when the file is written and a line under the caption ("Skipped, not in this model: …"), never a silent wrong view. `ghost` parts are see-through
except those `only` names. `module` opens that module with the preset, `moduleState` passes it its settings.

| Field | Means |
|---|---|
| `only` | the solid parts; without `ghost`, everything else is hidden |
| `ghost`, `ghostTo` | see-through, and how strongly (0.05 to 0.15 reads well) |
| `hide` | hidden, whatever the others say |
| `cam` | `from` a direction, with `fit` (patterns), `zoom` (above 1: closer), `shift` ([right, up] in parts of the view); or `at` a point with `span`, how much of the model shows across the shorter side |
| `color` | `{ pattern: css }`, when two parts of one colour have to be told apart |
| `arrows` | `[{ "path": [[x, y, z], ...], "on": "body", "c": css, "r": radius }]`: air, a load, a movement |
| `pins` | words with a line to a point `at`, or to the middle of the part `on` names |
| `pose`, `motion`, `explode`, `section`, `ortho` | as in the viewer; `motion` starts it by name |

**Writing one.** In internal mode: set the view up by hand, Explain, "+ Copy this view as a preset", fill in the words, paste the
text in the presets file. From a script: `cadview/presets.py` `write()`. Check either with `python -m cadview presets arm.cvz
arm.presets.json`. Then **look at each one**: the point has to be clear with the caption covered. What worked on a real arm:

- One point each. If the caption needs "and", make two.
- Wires, seals and anything inside a joint: a `section` through the axis, seen square on, beats any see-through angle.
- Contact (a stop, a clamp): pose the joint at the contact, `color` the two sides, fit on them, ghost the rest at 0.1.
- A whole route (wires, air): everything ghosted at 0.07 and the camera a little above.
- Two or three `pins`, a word or two each, only on what the sentence names.
- Link to one: `#preset=<id>` (or `?preset=<id>`, also as `preset="…"` on `<cad-view>`); from a page round a frame, the message
  `{ cadview: { do: 'preset', arg: '<id>' } }`, `do: 'module'` likewise; the viewer answers with `explain-ready` and `explain` events.

## Study file (.cvs)

Same container as `.cvz`: `CVS1`, header length, JSON header, binary arrays addressed `[offset, bytes, dtype, shape]`.
Common header: `{ "format": "cvs", "module": "structures", "version": 1, "title", "say", "solved": { "shape", "date", "run" },
"known": "simulated", "caveats": ["..."], ... }`. The rest belongs to the module and is written down in its section below.

**Writing and reading one**: `cadview/cvs.py` (`Study`, `put`, `save`, `read`); in the browser `src/study.js`. References to
arrays are `[offset, bytes, dtype, shape]`, dtype one of `f4 f8 i1 u1 i2 u2 i4 u4`; `put(a, quantize=16)` keeps decimals as
whole numbers (half the size) and adds `[lo, hi]`; `array(ref)` gives the real values back either way.

**Which shape was solved.** `s.solved_on("arm.cvz", ["Motors/*", "Structure/*"])` writes the fingerprint (`h`) of each part the
numbers depend on into `solved.parts`. The shell compares them with the model on screen and says which have changed since, for
every module (`ctx.changedParts(study)` for your own use). Version numbers are not compared: a new version may leave a part as it
was. Without `solved.parts` the panel's foot says it cannot tell. `solved.shape` is only words for the reader.

## Try it

```bash
cd tools/viewer && npm ci && npm run build            # then again after each change (npm run watch: no stamp, for quick work)
python -m http.server 8780 -d .                       # http://127.0.0.1:8780/index.html?src=examples/arm-demo.json
python examples/arm_demo.py                           # rewrites the example: model, presets, two tiny studies (needs build123d)
npm run check -- --only explain                       # the module and preset checks alone, in real Chrome; a new module adds its own
```

`python -m cadview page OUT arm.cvz` takes `arm.presets.json` and `arm.<module>.cvs` along when they lie beside the model.

Straight to one: `…?src=examples/arm-demo.json#module=structures`, `#preset=elbow-clamps`. A model without an index:
`index.html?src=arm.cvz&presets=arm.presets.json&studies=structures:arm.structures.cvs,thermals:arm.thermals.cvs`.
In the console `cadview.modules.open('structures')`, `cadview.presets.open('folded')`, `cadview.viewer` (the engine).

## What a module gets

A module is a file `src/modules/<id>.js` and a line in `src/modules/index.js`. The shell (`src/modules/shell.js`) draws the
panel's frame and title, loads the study, writes how sure the numbers are at its foot (`known`, date, run, `caveats`), and on
closing puts back camera, section, visibility, pose, colours, movements and layers.

```js
export default {
  id: 'structures', name: 'Structures', icon: '<svg …>', tip: 'one line for the menu',
  async open(ctx, study, state) {},   // build the panel, draw. study: { header, array(ref) }; state: what state() gave, or {}
  close() {},                         // stop what the shell cannot know about (timers, listeners outside ctx)
  state() {},                         // small JSON: what a preset or link needs to reopen it as it is
  // optional
  needsStudy: false, available({ v, config }) {},      // works from the parts alone (wiring)
  css: '…',                           // added once; start class names with cvm-<id>
  tap(ref, event) {},                 // a click on the model (ref null: on nothing); return true to keep it from selecting
  hint(ref) {},                       // the hover tip over a part, '' for the usual one
};
```

`ctx`:

| | |
|---|---|
| `v`, `el(tag, attrs, ...kids)`, `btn(text, tip, attrs)` | the engine, and the page's own helpers (tips are `data-tip`, never `title`) |
| `panel` | the panel's body, empty, scrolls by itself, 300 px wide (full width on a phone) |
| `study(id)` | another module's study, a promise |
| `config` | this module's settings from the index entry, the presets file or the model's header, under its id |
| `theme()`, `onTheme(fn)` | `'light'` or `'dark'`, and when it changes |
| `on(event, fn)` | the engine's events: `change`, `hover`, `selection`, `pose`, `frame` |
| `addLayer`, `onFrame` | as below, removed by themselves on close |
| `pins([{ at, k, on, t }])` | labels with a line to a point `at` (model coordinates at the file's pose), riding on part number `k` or body `on`; `k` alone: that part's middle. Replaces the last set |
| `changed()` | call it when `state()` would answer differently, so the address follows |
| `say(text)`, `sync()`, `quietly(fn)` | a short message; redraw the parts list after changing `it.on`; change what is shown without the undo list seeing it |

`v`, for modules and presets:

```js
v.match(patterns)                     // part numbers; `group/name`, *, capitals ignored, '!pattern' takes out
v.ghost(patterns, 0.08, except)       // faint glass, one coat however many parts; replaces the last ghosting. v.unghost()
v.setPartColor({ 'Motors/*': '#c33', 12: '#36c' })     // by pattern or part number, replaces the last; null: their own
                                      // a second argument { bare: patterns }: those without dark edges (thin wires)
v.setBodyNudge({ 'Upper arm': matrix })                // Matrix4 or 16 numbers row by row; replaces the last; null: none
v.addLayer(object3d, { on: partNumber | 'body' })      // -> remove(), which frees it ({ keep: true }: not)
v.onFrame((dt) => true)               // -> remove(); dt in seconds; return true to draw the view again
v.fit(patterns)                       // the camera on some parts, in the space the panel leaves
v.setPose({ body: degrees }), v.section({ normal, at, face: false }), v.getState(), v.setState(s)
v.items[k] // { p: { n, g, c }, body, g: { geom }, center, holder }   v.bodies, v.joints, v.clip, v.THREE
```

- **A nudge is in model coordinates at the file's pose**, applied after the body's joint and before the bodies that hang from
  it. So a turn about a joint's own axis is that joint's give, and everything further out swings with it, in any pose. Give each
  body only its own movement, not the sum. Units are the model's; scale the movement yourself and write the factor on screen.
- **Layers** `on` a body are in model coordinates at the file's pose too; `on` a part, in that part's mesh coordinates, so
  `new THREE.Mesh(v.items[k].g.geom, material)` lies exactly on it. Give materials `clippingPlanes: [v.clip]` to be cut by sections.
  Only what `src/three.js` exports is in the bundle: add what you need there.
- Shared looks for panels: `cvm-say` (the one sentence), `cvm-row` (name and value), `cvm-check`, `cvm-list`, `cvm-chips`, `h4`.
- **Part names.** `group/name` is not unique. A pattern without a number means every part of that name; `Screws/M3 <2>` is the
  second, as the parts list numbers them. One function decides, `namesOf` in `src/match.js` (saved views use the same `keyOf`).
- **What a part is drawn in**, the first that applies: the pointer's ghost (Alt + wheel), `v.ghost`, the reader's see-through, your
  colour, a stress result, the green of Changes, photo mode, its own. A theme switch and photo mode keep your colours.
- **Per frame:** do it inside `ctx.onFrame`. Changes made there count as moving, as `setPose` does, so the address, undo list and
  menus are left alone. On clicks and sliders use `quietly` for what you show and hide.
- **`ghost` is not the reader's see-through** (`it.see`): it is kept apart (`it.gh`). It is part of links and saved views, not of undo.
- **Stress results** stay the ones in the model file (`results`, FORMAT.md): read `v.model.results`, show one with `v.setResult(i)`.
  Their own panel hides while a module is open, and none is shown until you set one.
- **Opening** stops a playing motion. **Another version** under an open module: it opens again with its `state()` if that version has
  the study, else it closes and the reader's view comes back. `close()` is called in between: hold no part numbers across it.
- **Room on screen:** top left the parts, bottom middle the play bar, results scale and a preset's caption, bottom right measuring
  and upside down. The panel has the right column (the foot on a phone) and moves the rest aside. One button, Explain, for all.
- **Public widgets** (`ui="min"`) have no modules and no Explain menu; `preset="<id>"` on the tag shows one preset with its caption.
- Do not write to `it.mesh.material`, `it.on` of parts you do not own, or the DOM outside `panel`.

## Wiring (`wiring`)

No study. Which parts are wires, plugs and clamps comes from the names of their groups (cable, wire, wiring, harness, connector;
cable clamp, strain relief, grommet; saddles and ties inside a wiring group count as clamps), or is said in the index entry, the presets file or the header; every field is optional:

```json
"wiring": { "wires": ["Cables/*"], "plugs": ["Cables/*plug*"], "clamps": ["Cable clamps/*"],
            "runs": [{ "n": "Power to the motors", "parts": ["Cables/*power*"], "say": "One pair feeds all seven motors." }] }
```

A run is what a click follows from end to end. Without `runs`, wires with the same name in different places are one run.
State: `run`, `place`, `show`, `faint`.

## Structures (`structures`)

An assembly that is a chain (an arm, a leg, a crane) bending under a load, and a chart of what the movement at its end comes from.
Files: `src/modules/structures.js` (panel), `chain.js` (the sums, no drawing), `bent.js` (the bent shape), `cadview/structures.py`
(the writer), `examples/arm_demo.py` `demo_structures` (a small study to copy). How to solve one: `handbook/structures/methods/whole-arm-deflection.md`.

**Why toggles are honest.** In a chain, statics alone gives the load at each joint, so each body is solved once by itself, held at
the joint before it, for nine unit loads: three forces and three moments at the next joint, and its own weight along x, y, z. A
motor's gears and bearing are one small turn between two bodies, load divided by stiffness. Any pose, load, estimate or switch is
then a sum, worked out in the page; nothing is solved again. The writer refuses a study whose sum is more than 1 % off a solve of
the whole assembly (`checks`).

Header, beside the common fields:

| Field | What |
|---|---|
| `bodies[]` | `n` (a body of the model), `kg`, `com`, `inertia` [xx, yy, zz, xy, xz, yz] kg mm², from the ground out |
| `joints[]` | body *i* to *i + 1*: `o` the bearing's centre, `axes` (the third is the turning axis), `turn` (the model's joint), `k.likely / soft / stiff` (3 shifts N/mm, 2 tilts and the turn N mm/rad), `play.deg` the whole free play |
| `bars[]` | what the chart counts: `id`, `n`, `kind`, `parts` (patterns), `known`, `seen` (the output encoder sees it). A joint's: `joint`, `part` `gear` or `bearing`. Metal: `body`, `X` (6 × 9), `bends`, `carry` |
| `X` | how the next joint's centre shifts and turns per unit load, from strain in this bar alone |
| `bends[]` | the bent shape of `parts`: polynomial of degree `n` in (point − `at`) / `size`, `k` (terms × 3 × 9). It bends the page's own mesh, edges included |
| `carry` | other bar's id → 6 × 9: how this bar moves that one, as a rigid piece about the next joint's centre |
| `cases[]` | `n`, `say` (the sentence up to the number), `own` (the same for a pose of the reader's), `pose`, `tip` (N, N mm, room axes), `weight`, `spin` {`joint`, `torque` N mm, `kg` at the tool}, `read` `move` or `turn`, `look` |
| `checks[]`, `mesh[]` | the sum against the whole solve; the same numbers on coarser and finer meshes |
| `stress[]` | a bar's own strength result: `bar`, `n`, `say`, `status`, `shape`, and `file`, a `.cvz` with `results` (FORMAT.md): that stays the one stress system, opened by itself |

Rules it keeps: a bar's size is its movement along the tool's total movement, so the bars add up to the sentence. Orange is a motor
estimate, blue is solved metal; whiskers run from the stiff to the soft estimate. Free play is a range beside the chart, never a
bar. Moving a joint by hand works out that pose. The factor is on the model.

State: `case`, `est`, `off`, `play`, `bar` (a bar's or kind's id), `open`, `still`, `real`, `pose`.

To grow it: a load is an entry in `cases`; a new kind of give is a bar with its own `X`; anything not linear (contact opening, large
movement) does not fit these sums and needs its own case solved whole. Ideas asked for or likely next: measured motor stiffness in
place of the estimates (`known: "measured"`), a second shape beside the first, vibration, more parts' stress files.

## Thermals (`thermals`)

One question leads: **what stops this machine from holding more, or for longer?** Three pages: *What stops it* (every joint
against its limit at any load, pose and moment from cold), *Airflow* (the solved air moving, what each fan breathes, a flat
slice) and *Cooling* (heat leaving the metal, degrees per watt, what would help). A study without air or metal has no such page.

| File | What |
|---|---|
| `src/modules/thermals.js` | the panel, labels, state: `page` (`limit`, `air`, `cool`), `load`, `pose`, `t` seconds; `colour`, `fan`, `back`, `cut`; `by` |
| `src/modules/thermalmodel.js` | the heat model and nothing else: winding, housing, air; first to its limit stops the machine |
| `src/modules/thermalair.js` | what is drawn: streams, slice, metal, colour ramps, the camera's flight |
| `cadview/thermals.py` | writes the study, refuses what would mislead, holds the same model |

```python
from cadview import thermals as th
s = th.study([th.Joint("elbow", "Elbow", rated=17, parts=["Motors/Upper arm*"], at=[450, 95, 220], on="Upper arm",
                       heat=th.copper(kt=.17, ratio=20, r_tt=.41, efficiency=.9, idle=1.5), store=(107, 600), limits=(130, 85),
                       cases={"best": th.Case(.81, .27), "likely": th.Case(.78, .41), "worst": th.Case(.70, .58)},    # W/K to the air, K/W inside
                       torque={"out": (9.3, 4.4)}, run_w=26, breathes=28.4)],                                         # N·m empty, N·m per kg
             poses=[{"id": "out", "n": "Straight out", "say": "straight out", "pose": {}, "solved": True}], solved={...}, caveats=[...])
th.add_air(s, points, offsets, fan, back, fans, {"scale": [25, 45], "speeds": [0, 2.5], "slow": 8, "pose": "out", "say": "..."})
th.add_skin(s, pieces, say="...", temps=[25, 75], fluxes=[0, 1500]);  th.add_cut(s, temp, speed, {"z": 219.5, "x0": -180, "y0": -200, "step": 2})
s.save("arm.thermals.cvs")
```

`examples/arm_demo.py` `thermal_example` is the smallest working one. Header fields: `joints`, `poses`, `load`, `room`, `air`
(streams quantised, one time, temperature and speed per point; `notes`, `about` for the caption, `warmest` fan), `skin`, `cut` (with
`labels`), `help` (one change at a time: `rows` of `n`, `min`, `lo`, `hi`, `kind` `change`, `ask` or `unknown`, `how`), `numbers`
(`updated`, `shape`), `after`, `model` and `shape_note` (one line each), `check`. A joint with `compare: false` had its heat assumed and is
left out of the cooling comparison.

**What keeps it honest**

- The view itself carries a caption, "Calculated, not measured" and the conditions, so a screenshot cannot lose it.
- Colour is the share of a limit used, (T − room) / (limit − room), the worse of copper and housing, and the row names which.
- "For good" is heat only: the torque stands beside it with its share of the maker's rating.
- Every joint carries best, likely and worst; the writer refuses a study without them. Minutes never stand without their range. A joint whose load nobody worked out
  has `heat: {"fixed": W}` and a note, shows "load not worked out", and never sets the limit. One with no data is hatched.
- `check` holds the Python answers; `tests/thermals.test.mjs` holds the browser to them, and to made = to the air + stored.
- The air is drawn only in the pose it was solved in: leaving the first page puts the model back in it. Other poses
  change the torque and keep the cooling, and say so.
- Air (blue to red, or one blue for speed) and metal (one warm hue) have separate ramps, so warm air is never read as hot metal.

**Learned while building it**

- A run's heat is an input, not a finding: check it against the load. One joint was given three times what it makes, and looked hot.
- When a pose changes, leave the base's own parts out of the load: 0.8 kg wrongly raised with the arm cost ten minutes of a worst case.
- The level cut explains more than the streams: neighbours' warm exhaust reaching the next fan is plain in it at once.
- Streams: keep only points a straight line cannot replace (0.5 mm or 0.4 °C). 520 streams fit in about 0.2 MB.
- Bright dashes run at the solved speed on the graphics card, one number changes per frame. Do not move points in JavaScript.
- Layers must draw before the ghosts (`renderOrder` under 20): ghosts write depth and would hide them.
- On opening, set the camera at once and animate only clicks, or the animation fights a preset's camera.

**Next**: measured curves over the calculated ones; torque for joints that have none; cooling at more than one fan speed; a
study per pose; duty cycles (work and rest) instead of one steady hold.

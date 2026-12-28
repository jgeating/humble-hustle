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
`solved.same: { parts: [patterns], say }`: parts drawn again since the solve in a way the numbers do not depend on (more detail inside, the same outside). They are not counted as changed; `say` tells the reader.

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
v.setPartNudge({ 12: matrix })                        // single parts, Matrix4, same coordinates; replaces the last; null: none
v.setBodyNudge({ 'Upper arm': matrix })                // Matrix4 or 16 numbers row by row; replaces the last; null: none
v.addLayer(object3d, { on: partNumber | 'body' })      // -> remove(), which frees it ({ keep: true }: not)
v.onFrame((dt) => true)               // -> remove(); dt in seconds; return true to draw the view again
v.fit(patterns)                       // the camera on some parts, in the space the panel leaves
v.fit(patterns, box)                  // and a Box3 with them, such as v.boxOf(patterns) where they will be a moment later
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

### How it works (`mechanisms`)

A clamp, a plug or any small mechanism, pulled apart and put together again one step at a time, from the model's own parts. It is
the second page of Wiring, or a mode of its own (`mechanisms`) for a model without wires. A list in the presets file, the index
entry or the header; `src/modules/works.js` only plays it:

```json
"mechanisms": [{ "id": "grip", "n": "Cable grip", "kind": "clamp", "at": "Behind each motor", "say": "what it does, one line",
  "with": ["parts that stay put"], "glass": ["what stands round it"], "colors": { "pattern": "#aab4bc" }, "from": [0.7, -1, 0.4], "up": [0, 0, 1], "fit": ["what the picture is about, if not all of it"],
  "steps": [{ "n": "saddle", "say": "The saddle goes on over the fork.", "parts": ["Clamps/*: saddle"], "color": "#23a39a", "s": 2.2,
              "move": { "by": [0, 26, 0], "turn": [0, 1, 0, 90], "about": [0, 0, 120] } }],
  "cut": { "normal": [0, 0, 1], "at": 219.5 }, "also": "where else it is used", "draft": "what is not final", "source": "..." }]
```

- **Steps are in the order it is put together.** The model file is the finished state. `move.by` is the way the part travels INTO its place
  (model directions, model units), so it starts at minus that. `turn` is `[axis, degrees]` about a line through `about`. A part may be in
  several steps; its later moves are taken back first.
- `press`, same shape: goes there and comes back within the step (a latch, a lever). A step with neither only says something.
- Give later parts on the same side longer moves, so that pulled apart they stand in a row in the order they go on.
- `kind`: `clamp`, `connector` or `other`. `n` of a step is the label on the part; `s` its seconds.
- **Check the directions on the shapes**, not by eye: move each part along its way in and see that it passes through nothing already there.
  Rubber and cable give; say so. A step whose parts this model does not have is left out, and the console says which.
- State: `page: "works"`, `one`, `at` (0 apart, the number of steps when together), `where`, `cut`. With less motion preferred, nothing plays by itself.
- For your own mode: `v.setPartNudge({ partNumber: Matrix4 })` moves single parts in model coordinates; `null` puts them back.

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

**Stress on the parts** (`skins`, optional; `stress.js`, `skins.js`, `loads.js`). With it the mode opens on a *Stress* page and the chart above is
its second page, *What moves*. Each solved part brings its own surface with six stress components per point for the same nine unit loads,
so any load and pose is a sum, and von Mises is taken after the sum (it cannot be added). `structures.add_skins(study, skins)` writes them,
says what each field is, and refuses an open or inside-out surface, a missing limit and a sum more than 2 % off a whole solve.

- `S`, `k` unit loads; `pre`, `prek`, `preSay` what is there with no load (bolts tightened) and how fair adding it is; `limit` or `mats`;
  `unsure` points are hatched and left out of every peak; `label` the name shown. In the header, `open` is the load it opens on
  and `margin` divides every yield into the limit the page judges by; a case's `stressSay` is a line shown with its stress.
- `whole`: loads solved on that part by itself (contact opening, a stop hit): shown held, never scaled, with `status`, `verdict`, `shape`,
  and `peak`, `at`, `peakNote` where a finer mesh knows better than this surface. A skin may have these and no `S`.
- What it promises: it opens held and in the true shape. Bending drawn larger is a switch of its own with its factor, apart from the
  joints' motion. A part without a skin is faint and called not solved, never coloured; so is a skin under a load it was not solved for.
- A part opens from a side where its peak is in plain sight, even deep in a hole; turned away, the label says "on the far side".
- Try it: `index.html?src=examples/arm-stress.json#module=structures` (`examples/arm_demo.py`, `demo_stress`). Check: `npm run check -- --only stress`.

State of this page: `case`, `part`, `whole`, `run`, `bend`, `loose` (bolts left out), `scale` (`fine`, the start: spread over the ordinary stress, or a single hot spot would leave the rest one blue; `load`, `limit`), `pose`; `page: "moves"` for the other.

Rules the chart keeps: a bar's size is its movement along the tool's total movement, so the bars add up to the sentence. Whiskers run from
the stiff to the soft estimate. Free play is a range beside the chart, never a bar. Moving a joint by hand works out that pose. The factor is on the model.

**Where it comes from** (`src/modules/breakdown.js`, the same look in every domain). One row a part, biggest first; a column a section. Colour says
bought or ours; stripes say estimated, which is another fact: a bought housing can be simulated. No limit, no target, no grade: what is enough
is judged by looking. In the header `sections: [{ id, n }]`, in order along the machine; on a bar `section`, `by: "bought" | "ours"` (gears and
bearings are bought, the rest ours unless it says so) and `motor: <joint>` on metal inside a bought motor, which then counts as that motor. A study without `sections`
does not say who makes what, so its key reads metal, and the motors' gears and bearings.
*What if* makes a part, a motor or a section twice as stiff or rigid and solves the chain again, with every load held as it was: a stiffer
part's own weight does not change. Other domains get it only where their amounts really add.

State: `case`, `est`, `off`, `play`, `bar` (a bar's or kind's id, or `section:<id>`), `what` ({ bar id: 0 or 0.5 }), `open`, `still`, `real`, `pose`.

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

**A solved airflow in full** (all optional; `examples/arm_demo.py`, `demo_heat`; check: `npm run check -- --only heat`)

- `add_pressure(s, cut_p, scale, fans)`: pressure on the level cut, and per fan how it falls along the way and where the fan works on its own curve.
- `add_resistance(s, joints)`: the steps from copper to room in degrees per watt, each with its range and how it is known; they must add up. `of: "air"` is
  warmth the air already had, named so that it never reads as poor cooling.
- `cells(points, offsets, index, name=(values, lo, hi))` writes the solver's own faces, none left out, to a file of their own; `add_cells` names the files. They are
  fetched when the mesh or the cooling coefficient is asked for. One flat colour a face, as solved: thinned triangles smear a number that changes fast.
- The coefficient is grey, not zero, where the air is hotter than the metal.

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

## The hub: modes, one stage, one moment

Asked for on 2026-12-25: one viewer that goes into every domain of a machine, each domain a mode, and easy to extend from project to project.

- **Mode bar.** `"modes": ["morphology", "actuation", …]` in the index entry shows those modules in a bar over the view, in that order; one without a
  study is left out. Pressing the open one closes to the plain viewer. `"start": "morphology"` opens one at once. An entry may be `{ "id": "playback", "n": "Drive test" }`, to call a mode what the project calls it. Presets stay under Explain.
- **Between modes** the camera, record and moment stay; colours, ghosts, layers and labels go; the reader's own view comes back when the last closes.
- **One run.** A study that shares the clock says `"of"`, the `run` of the record study. A different one gets no clock, and the panel says so.
- **Stage** (`src/stage.js`). A module with `stage: { cam, hud }` stands on it whenever the model has a `record` study. It moves the model, moves the
  camera, draws the grid, the path and stills, and owns the bar (play, step, speed, trim, camera, save as video). The record, moment, speed and
  trim stay when the mode changes. The module gets `tick(t, record)` at every change, and `ctx.stage`: `clock`, `record`, `records`,
  `setLines([{ id, n }])` (what the bar's chart shows), `onRecord(fn)`, `R` (machine to world), `W` (world to picture), `N` (machine to picture).
- **Cameras**: `still` (the world turns round the machine), `follow`, `chase`, `ground`, `path`. The machine stays near the scene's origin and the world
  is moved past it, so a run of hundreds of metres keeps its precision and the section, the edges and the parts list keep working.
- **Panel pieces** (`src/modules/kit.js`): `chart(title, channels)`, `bars`, `big`, `seg`, `ramp`; `src/arrows.js`: `Arrows`, `Turn` (a torque), `heat(share)`.
- A study may say `glass` (patterns turned to glass), `closeOn` (patterns the camera starts on) and `from` (its direction).

| Mode | id | Needs | What it shows |
|---|---|---|---|
| Morphology | `morphology` | nothing: `kg` on the parts, and a `morphology` block in the index (say, facts, sizes, balance, beside, groups, poses, tour) | sizes, a person beside it, what weighs what, moving it by hand |
| Actuation | `actuation` | `.actuation.cvs`: `kinds` (peak, rated, curve [rpm, N m]), `drives` (parts, joint, channels) | each drive on its maker's chart, torque arrows at the joints, motors coloured by effort |
| Dynamics | `dynamics` | `.record.cvs` | force arrows, weight, speed, charts of any channel group |
| Thermals | `heat` | `.heat.cvs`: motors with `km, C1, R1, C2, R2, lim` | winding and case temperature, the run repeated until something is too hot; `air: { paths: [[[x, y, z], …], …], on, say }` draws how the air is meant to go |
| Playback | `playback` | `.record.cvs` | the run in the world, instruments, cameras |
| High-fidelity CFD | `cfd` | `.cfd.cvs`: `cases[].frames[]` of `skin` (pressure; `M` places it), `whirl`, `cut` (one or several), `streaks`, `rest` and `pose`, with `scales` | the solved air, moving |

`structures` is for a chain under a steady load, `thermals` for motors holding a pose, `heat` for motors over a run. How parts bend along a run is the project's own: a mode of your own.

`"notice": "Work in progress. Don't make parts from this."` in the index entry stays in sight beside the modes, whatever is open.

### Widgets every project gets (2026-12-28)

- **Read-out.** A mode with `readout(x, y)` returns the words for the point under the pointer (screen px), shown at once: value, unit, part. Give a mode one whenever it draws a number per point.
- **What drives the design** heads the Stress page: the worst of every load and part against its limit, in a hit and in use, and the largest movement at the end.
  Worked out from `skins`, `cases` and `whole`; nothing to write. Stress has limits, as metal yields. Movement has none: the card says how far and from what, and never grades it.
  `nextDrivers: { n, rows }`: what sizes parts that are drawn but not in this model, folded under it.
- **Show the mesh.** `meshIs: "solver"` on a skin whose triangles are the solver's own; for the rest `meshFile` in the header names a study with `meshes: [{ n: skin, P, E }]` (surface edges),
  fetched on the first click. Without either the page says the triangles are coarser than the ones solved. `meshSay`: how fine it is, in words.
- **Hard stops.** `stops: [{ id, n, joint, at, on, dir, force_N, torque_Nmm, from, parts, stress: [{ part, mpa, limit, version, sure }], skin, whole, hit }]` makes a third page in Structures. A `version`
  that names the shape solved is shown as this model's; any other as redrawn. `n` ends in "one end" / "other end" when a joint has two.
- **Open issues.** `issues` in a brief's file, or `"issues": "x.json"` on its entry: `[{ id, n, say, rank, kind: blocks | risk | open, known, img, cap, closes, spot: { at, on, parts }, go: { mode, state } }]`. The five
  worst show, each with its picture, its place on the machine, or the page with its numbers.
- **Making.** A brief with `"with": "making", "plans": "making.json"`: every part to make, and one by itself beside its plan, turned the way it sits in the machine. The file is a list
  `[{ parts, n, qty, material, stock, finished, process, status: not ready | ready | made, stops, setups: [{ n, up, hold, say, ops: [{ n, tool, say, tol, min }] }], risks, missing, source, known }]`. Equal plans
  with one name become one row. What a plan leaves out reads "not recorded". `"plansFirst": false` puts the team's words above it.
- **A turn about one axis.** `about: [x, y, z]` on a case with `read: "turn"`: only the turn about that room axis counts, and the parts add up to it.
- **What moves** has one row a part and one a motor, never sums by type: write one bar per physical part.
- **Moves by itself.** `morphology.tour`: `{ poses: [{ pose }], move, hold, say }`, a straight line of joint angles from one pose to the next. Check for touching parts along the way too, and
  say in `say` whether that was done. It stops when the reader moves a joint, and waits when they prefer less motion.
  An overview (a brief) with `"with": "morphology"` holds all of it: the machine moves as the page opens, and sizes, weights and joints wait in a fold. Leave `morphology` out of `modes` then.
- **History.** Three or more entries with the same `of` are one design's rounds: they wait behind the version button. The parts list starts closed.
- **Turning** counts whatever is seen: parts, a mode's own surfaces, and, behind neither, parts turned to glass.

### Areas: one part of the design by itself

Asked for on 2026-12-25: subassemblies easy to look at, and a mode that is about a small part of the design shows only that.

- `"areas": [{ "id": "wrist", "n": "Wrist", "bodies": ["Wrist"], "parts": ["Hard stops/Wrist*"], "from": [1, -1, 0.5] }]` in the index entry
  (`bodies`: moving bodies; `parts`: patterns; either or both), `"whole"`: what all of it is called. They are a list beside the model's name.
  Without `areas`, a model with 3 to 14 plainly named moving bodies gets one for each.
- A mode with an area: `{ "id": "stops", "area": "stops", … }`. It opens on that part; the reader's own choice comes back when it closes.
- **Rest** shows everything else faintly. Areas do not touch what is shown, hidden or ghosted (`it.out`, `v.focus`); links keep them (`#area=wrist`).
- `v.fit()` fits the area. Parts outside it cannot be clicked and are not drawn, so a small area is also faster.

### Brief: a team's newest result (`file`)

`{ "id": "making", "n": "Making", "file": "status/shop.json", "icon": "make", "area": "stops" }`. The file is read each time the mode opens, so it is as new as
what that team last wrote; nothing is copied into the page. Fields, all optional: `line` (the answer), `numbers` [{l, v, tip}], `open`,
`img`, `links` [{t, href}], `sure`, `basis`, `date` or `updated`. After a week the panel says how old it is. `at`: which part of the file; `lists`:
`[{ "n": "Decided", "from": "decisions", "most": 25 }]` in place of `open`; `root`: what `img` and `links` are relative to. Icons: `overview`, `page`, `stop`,
`make`, `chip`, `load`, `decide`.

### A mode of your own (`js`)

`{ "id": "own", "n": "Its own", "js": "own.mode.js", "area": "wrist" }`: a file beside the model, `export default { open(ctx, study, state), close, state, tick, css }`, as any
module, fetched when it is first opened and only from the page's own site. One that stands on the stage says so in the index too: `"stage": { "cam": "still" }`; without it `ctx.stage.records` is null. It gets three.js as `ctx.v.THREE`, and `ctx.kit()`,
`ctx.Arrows`, `ctx.Turn`, `ctx.heat`, `ctx.icon`, `ctx.view` (the element over which a readout can lie), `ctx.ground({ size, cell, ink, fill })`. `key(e)`: true when it took a key,
asked before the viewer's own; Esc always leaves. `v.setReach(r)` for a scene larger than the model; it goes back by itself.
Its settings, under its id in the index entry, are `ctx.config`. `examples/record-demo.own.js` is the smallest one. **Start here**: what only one project needs, or what is private, stays with the project;
move it into `src/modules/` once a second project wants it.

### Details: the page behind a mode, without the 3-D

Asked for on 2026-12-25: every page can hide the 3-D and show what is not a shape. `"details": "x.details.json"` in the index entry holds
`{ "<mode id>": { "say", "blocks": [...] } }`; or a mode's own entry names a file with just its page. The mode then has a switch, 3D or Details, that stays
as it is from mode to mode. `{ "id": "report", "n": "Report", "page": true, "details": "report.json" }` is a mode that is only its page. A file with `chapters` [{d, title, img, cap, text}]
is read as a story as it is. Fetched when a mode is first opened.
**Show, then say.** A picture or a plot for each point, a clip where the point is a movement, one line under it, and the tables folded away. Asked for on
2026-12-25, after a first round that was mostly text.
Blocks: `pic` { src, still, px: [w, h], alt, pins [{x, y, t}], big {v, u, n, is: ok | warn | bad}, bar {x, y, w, t}, key {a, b, c: [colours]}, kind } (places in per cent; with `still`,
`src` is a clip that plays only on screen, and a click holds it; words on it are dark, so shoot it on a light ground), `chart` { x, y, lines [{n, p: [[x, y]], c, fill, dots}], marks [{x, y, t, c, ring}], limit, limitName } (reads out
under the pointer), `bars` [{n, v, t, mark, c}], `stack` { parts [{n, c}], rows [{n, v: [], t}] }, `dots` [{n, ok, of}], `cards` [{n, tag, c, t, l}], `checks` [{ok, t}], `numbers`, `table` { head, rows,
num, stack }, `ledger`, `story` [{d, title, img, cap, text}], `image`, `text`, `list`, and `fold` { title, n, blocks }. `w` is `half` or `third`; `title`, `lead`, `cap`, `note` on any.
Text is text: only `[words](https://…)` and `**bold**` mean something. Pictures come from the page's own site. Numbers come from a script, never typed by hand.

### A page of its own

`python -m cadview page OUT rover.cvz --title "Rover"` makes the page. `rover.hub.json` beside the model holds the index entry's `modes`, `areas`, `whole`, `start`,
`details` and the like, so a rebuild never loses them; the files it names, and the pictures those show, are copied along. All of it must lie in the
model's folder or below. Long writing goes in a mode with `"page": true` and a details file: one mode for a report, `story` blocks for a history.

### Pictures and clips for a page

`node scripts/clips.mjs SITE_DIR SHOTS.mjs --peek DIR` films stills and looping clips from a page's own 3-D, nothing but the model in shot, and writes where labels and
measured lengths fall, ready for a `pic` block. `examples/record-demo.shots.mjs` is a list to copy; the format is at the top of the script. Needs `img2webp`
(`brew install webp`) and Chrome. Look at the frames in `--peek` before showing anyone. Say on the page how much slower a clip runs and how the numbers are known.

### Default view

One button puts back everything a reader can change (camera, section, pose, hidden parts, area) and starts the open mode afresh at the same moment; the
message has an Undo. A new thing a reader can change belongs in `defaultView()` (ui.js) too.

### Staying fast

- Nothing of a mode is fetched before it is opened (checked). Studies are files of their own; keep one under about 10 MB.
- `tests/size.test.mjs` holds the viewer under 300 kB gzipped. Over it: move something out, or raise the limit there and say why.
- Per frame: change numbers in what exists, make nothing new. Look at the frame rate on the real model with the mode playing: 60 a second.
- A mode leaves nothing behind when it closes: no layers, timers or listeners.

### Record (`.record.cvs`)

Written by `cadview/record.py`, whose docstring is the format. `channels` (name, unit, group, limit, `known`), `vectors` (on which body, or `world`), and
`records` (time, place in metres, turn w x y z, joints in degrees, channels, vectors, phases, marks). A robot arm's move, a rover's run or a measured log is a
record too: leave out `pos` and `quat` for a machine that stays put. **What was not worked out is left out, never written as zero.**
`ground` in a record is the floor's height in metres; without it the floor lies under the lowest point of the run. `plumb`: true draws a line from the machine to the floor.
A vector may also say `c`, `thick`, `front`, `scale`, `len` (model units for each unit, for a speed) and `off`; the header `cells` (the numbers
Dynamics shows: `[[name, channel, unit]]`), `pushed` (the first words of its sentence) and `scaleBy`.

### Adding a mode

1. A file in `src/modules/` with `id, name, icon, tip, open, close, state`, and `tick` with `stage` if it has a time. 2. A line in `index.js`.
3. A writer in the project (or `cadview/`) that saves `<model>.<id>.cvs`; name it under `studies`. 4. A row in the table above, and a test for its sums.
No project, part or joint name in the module: that is what lets the next project use it.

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

`presets` and `studies` may also sit in the model file's header (`presets` as a list, `studies` with file names).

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
warning when the file is written and a skipped line on screen, never a silent wrong view. `ghost` parts are see-through
except those `only` names. `module` opens that module with the preset, `moduleState` passes it its settings.

## Study file (.cvs)

Same container as `.cvz`: `CVS1`, header length, JSON header, binary arrays addressed `[offset, bytes, dtype, shape]`.
Common header: `{ "format": "cvs", "module": "structures", "version": 1, "title", "say", "solved": { "shape", "date", "run" },
"known": "simulated", "caveats": ["..."], ... }`. The rest belongs to the module and is written down in its section below.

## What a module gets

```js
export default {
  id: 'structures', name: 'Structures', icon: '...', tip: '...',
  async open(ctx, study, state) {},   // build the panel, draw
  close() {},                         // remove everything it added
  state() {},                         // what a preset or link needs to reopen it as it is
};
// ctx: { v, el, btn, panel, study(name) -> { header, array(ref) }, theme(), quietly(fn) }
// v.addLayer(object3d) -> remove()          extra things in the scene (streamlines, arrows), hidden from snapshots' part ids
// v.setBodyNudge({ body: matrix })          a small extra movement on top of the pose, for bending and free play
// v.setPartColor({ partKey: css } | null)   colour by value, put back with null
// v.ghost(patterns, opacity, except) / v.unghost()
// v.onFrame(fn) -> remove()                 called while something moves
// v.match(patterns) -> part numbers
```

## Structures (`structures`)

Written by its author here as it is built.

## Thermals (`thermals`)

Written by its author here as it is built.

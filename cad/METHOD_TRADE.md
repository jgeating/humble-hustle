# Running trade: three ways to build actuator parts in Onshape

**Round 3 (2026-12-16) backs the lead:** on a harder 21-feature part, native never finished, while pasted FeatureScript was right on the first build and followed the skeleton.

**Lead (exploration, 2026-12-16): a hybrid.** The skeleton and assembly stay native. The raw parts come from one pasted FeatureScript that reads the skeleton. That built parts in about a third of native's time and still follows skeleton edits. Edits cost the same as native. build123d is kept for local geometry and clearance checks. It has the slowest edit loop in Onshape and gives dead solids.

**Decided (owner, 2026-12-23): one Part Studio per part for production CAD.** The RP50H trial built nine parts in one, which is fine for a concept only. Its feature has a Part dropdown, so the same code can go into one Part Studio per part with that part picked. Not tried yet, and not timed.

**The owner's call:** should parts be pasted code by default for the EYOU line?
- **A (lead):** yes. You edit a table row, not a feature in the tree.
- **B:** all native. Builds take about 3 times as long, but every feature can be edited by hand.

## A harder part, all three methods (round 3)

![Round 3 side by side](trade/round3_L2A.png)

**Native failed on it, FeatureScript and build123d both came within 2 mm³ of the target.** The part was L2A, one half of an arm's shoulder link. It has 21 features: stepped pockets with cutter-radius corners, a rib field, a revolved bore, a 12-bolt circle and clamp slots. Each method got the same written spec, the same skeleton (one variable, `#L` = 118), and a fresh agent. Each agent built the part, then made three edits twice each: rib width, bolt-circle radius, and `#L` 118 → 123.

| | 1. Native, through the browser | 2. Pasted FeatureScript | 3. build123d, then STEP |
|---|---|---|---|
| Build | 55 min, ~320 calls, **never finished** | 8.8 min, 40 calls, 3 fixes | 2.2 min, 21 calls, 1 fix |
| Volume against 255,606 mm³ | −3.6 %: no pocket fillets, no key, one window missing | +0.0004 % | +0.0005 % |
| Each edit, once the route is known | 24 s, 1 call | 29 to 58 s, 1 to 4 calls | 37 to 80 s, 5 to 7 calls |
| Skeleton `#L` 118 → 123 | **Rebuilt with no errors into the wrong part** (−3,845 mm³) | Right, 54 s | Right, 80 s, but the script's L and `#L` are two edits nothing keeps in step |

- **Native's edits are fast only on a part that is right.** On a 21-feature part a third of its calls were misfires: clicks landing on skeleton lines, regions too thin to pick. Its worst failure was silent: a moved skeleton made a multi-region extrude pick a different region.
- **build123d was the fastest from blank to a right part,** but its part sits in its own imported Part Studio, cut off from the skeleton.
- **Pasted FeatureScript is the only method that was both right and live.** It reads `#L` with `getVariable`, so the skeleton edit was one change.
- Most of each edit's time went on checking (Mass properties, measuring a hole centre), not on the edit itself.

How far to trust it: one run per method. Wall time includes the agent's thinking but not its reading of the spec. The later agents were told not to skip fillets, which the native agent wasn't. The FeatureScript agent could read earlier working FeatureScript.

## The edit loop, timed (round 2b)

**Pasted FeatureScript 36 s · native 49 s · build123d 104 s.**

One existing value was changed in each method: a carrier post diameter. The clock ran from the start of the edit to a clean, saved Onshape version.

| | 1. build123d, then STEP Update | 2. Pasted FeatureScript (table value) | 3. Native (sketch dimension) |
|---|---|---|---|
| **Wall time** | **104 s** | **36 s** | **49 s** |
| Calls | 17 (about 6 once the route is known: rebuild, tab manager › CAD Imports › Update, upload, Mass properties, version) | 4 (edit file, paste + Commit, check regeneration, version) | 5 (open sketch, edit dimension, close, check, version) |
| Edit | RP50H carrier posts Ø4.8 → Ø5.0 in [`trade/rp50h_carrier_b123.py`](trade/rp50h_carrier_b123.py) | RP50H carrier posts Ø4.5 → Ø4.8 in the table | RP70H carrier posts Ø6 → Ø6.2 (double-click the dimension) |
| Check | Mass properties: 8308.723 mm³ against the script's 8308.7 | Regeneration complete, 9 parts | No feature errors |

How far to trust it: there was one run per method, on two products (native on the RP70H). Wall time includes the agent's own thinking. A call is one agent tool round trip, and one browser batch counts as one. The script is committed at Ø4.5. Rebuilt at Ø5.0, it gives 8308.7 mm³ again in about 3 s (rechecked 2026-12-16).

- **For a value that is already a dimension, native and FeatureScript cost the same.** The gap between them is in creating features (round 1: about 100 calls against 35), not in editing them.
- **A value that is not yet a dimension costs native much more.** A hole position picked by clicking is one example: re-picking points runs to 10 to 20 calls. FeatureScript edits it as one table cell.
- **build123d is the slowest loop in Onshape** because every edit is a round trip: rebuild, export, Update, then a volume check. The gotchas require that check because imports can go wrong. It stays the fastest way to rebuild geometry locally (about 2.5 s).

## Building parts from scratch (round 1)

| | 1. build123d, then STEP | 2. Pasted FeatureScript | 3. Native, through the browser |
|---|---|---|---|
| Trial | Arm links L0 to L2 (earlier, not an EYOU part) | RP50H: all 9 housing and output parts plus the CRB | RP70H V3: carrier details (about 20 features) plus 3 screws |
| Effort | About 11 s to build, plus an import | About 35 calls and 3 compile or regeneration fixes, about 25 min from a blank tab to a saved version | About 100 calls, about 90 min |
| Link to the skeleton | None: dead solids | Live since round 2: 28 values read from the derived skeleton | Live: features derive from skeleton sketches and connectors |

All three methods use the same skeleton: a native Part Studio of sketches that the parts derive from. None of them used any Onshape API calls.

<details><summary>Full comparison: detail, editing, failure modes, checking</summary>

| | 1. Python / build123d, then STEP into Onshape | 2. FeatureScript pasted through the browser | 3. Native Onshape, driven through the browser |
|---|---|---|---|
| Onshape API calls | 0 (manual import) | 0 | 0 |
| Detail | Anything the code models; checked by volume parity | Everything in the table: counterbores, 90° countersinks, tap drills with 118° points, flat-bottom pins, bosses, keyways, fillets, materials and colours | Everything Onshape's Hole, Extrude and Pattern tools offer, including cosmetic threads |
| Editing later | Edit the code, rebuild, then re-import (mates can break) | Edit one table row, paste again, Commit: 2 to 3 calls | Click through the feature dialog; each change costs about 5 to 15 calls |
| Can the owner edit it in the UI? | No | Only through the feature's dropdown (part, with CRB). The geometry is code | Yes: an ordinary feature tree |
| Failure modes seen | Import mates go stale | Reserved words (`box`), names that clash with the standard library (`Z_AXIS`), id-order rule ("parent id used at two non-contiguous points"). Errors appear only in the FeatureScript notices panel | Fields move as a dialog grows; derived skeleton points sit under sketch points; empty sketches; shortcuts fire when focus is lost; isolate blocks mate picks |
| Checking | Python: interference, volumes, section PNGs | Onshape section view and screenshots | Onshape section view and screenshots |

How to paste: copy the code to the clipboard (`pbcopy`), then press cmd+a and cmd+v in the Feature Studio editor. A 26 kB paste went in whole on the first try. Most of the cost of method 2 is the first compile.

</details>

<details><summary>Round 2: FeatureScript that reads the skeleton (RP50H V2)</summary>

- **It works.** The skeleton's sketches are derived into the parts Part Studio ahead of the feature. The feature reads 28 values by geometry: the profile lines on the XZ plane, circles by diameter on each face plane, and the face mate connectors. Derived sketch entities carry no names.
- **Link test:** the skeleton's dowels and plate screws were on the wrong pitch circles. Correcting only the skeleton moved the holes in every part with no code change.
- **Cost:** about 25 browser calls for the code (one probe feature to see what the derived skeleton holds, two compile fixes: `as` is reserved, and the default planes count as sheet bodies). The two skeleton sketch edits cost about 45 calls, mostly constraint surgery; redrawing a pattern seed was cheaper than editing it.
- **Still table numbers:** the internal design values (CRB seat, web, gear-stage parts). The skeleton holds only the external interfaces.

</details>

## Next round

1. **Finish the hybrid on the RP50H.** Build a native assembly with a revolute and screws on the FeatureScript parts. Then check that a skeleton edit carries through to the mates. This is the one part of the hybrid not yet tried.
2. **Name the skeleton values.** A Variable Studio, or names on the skeleton sketches, would let the feature look values up instead of searching by geometry, which a large skeleton edit could break.
3. **Detail features stay native** wherever the owner wants to edit by hand (this depends on his call above).

Code for method 2: [`featurescript/FS_EYOU_RP50H_PARTS.fs`](featurescript/FS_EYOU_RP50H_PARTS.fs), pasted with [`featurescript/FS_CROSSED_ROLLER_BEARING.fs`](featurescript/FS_CROSSED_ROLLER_BEARING.fs) appended. Browser lessons: [`ONSHAPE_GOTCHAS.md`](ONSHAPE_GOTCHAS.md).

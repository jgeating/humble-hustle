---
owner: cad-architect
status: draft
last_reviewed: 2026-12-29
sources:
  - "Langmuir MR-1 upgrade, 2026-12-19 to 2026-12-28 (servos, control cabinet, tool changer, probe); designed, not built"
  - "owner, 2026-12-16 to 2026-12-28; his caliper readings of 2026-12-27"
  - "Delta ASDA-B3 manual p. 2-5 and A-9; StepperOnline A6-RS manual; T3A spindle drive manual; Langmuir's STEP file and assembly guide"
---

# Upgrade or refit a machine tool

**Use it when:** adding motors, a cabinet, a tool changer or a probe to a mill you already own, or planning a first job on one.
**Result you get:** a parts list and a model that fit the real machine, with every guess marked.

How sure: *measured* is on the machine or on the model, *maker* is from a manual, *one case* is this one mill. Nothing here has been run on the finished machine yet.

## Order of work

1. **Ask what is already bought and what is on the machine.** The upgrade plan said nothing was ordered while the riser blocks had been delivered (one case, 2026-12-28).
2. **Photograph the machine:** nameplates, plugs, screw ends, spindle nose, the wall behind it. Photos settled the plug style and the nut type without a tape measure.
3. **List the measurements, put a best guess beside each, and carry on** (owner, 2026-12-26). Mark each guess in the model. Hold only the order that depends on it.
4. **Get the makers' CAD before drawing anything** (owner, 2026-12-25: real parts, no simple blocks). Note what the file lacks: the mill's STEP had no Z screw, Z motor or X motor.
5. **Place the biggest unknown first.** Here it was the tool changer, because it sets the free space behind the table.
6. **Buy brackets, couplers and spacers; do not design them** (owner, 2026-12-19). Stock motor adapter plates and steel 1-2-3 blocks replaced every custom part in that plan. The turret's mounting plate came later and is the one exception.

## Measure before you order

- **Spindle nose thread: calipers, not a forum.** Maker's staff had posted that some spindles were cut M24 × 1.5 by mistake. This one measured 25 mm, with 30 mm across the nut's flats, so the M25 nuts fit (measured, 2026-12-27).
- **Screw ends and motor mounts:** couplers and adapter plates wait for these. Still guesses on this mill.
- **Room round the machine:** the cabinet door's swing counts, not only the box.

## Control cabinet

- **Depth decides the box, and the plugs decide the depth.** Drives with their plugs on needed 236 mm, so no 8 in deep box could close. A 10 in box had 216.5 mm inside against 224 mm needed before any cable bend. A 12 in box fits (from makers' dimensions, on the model).
- **Take air gaps from the exact drive's manual, for several drives side by side.** They differ a lot (maker):

  | mm | Above | Below | Between drives | To the walls |
  |---|---|---|---|---|
  | Delta ASDA-B3 | 100 | 80 | 25 | 50 |
  | StepperOnline A6-RS | 50 | 50 | 10 | 20 |

  Our first Delta figures were 80 / 50 / 25 and wrong. The first box, 20 × 16 × 8 in, left 34.5 / 6 / 10.
- **Flood coolant means a sealed box:** an inside fan, no louvres. Its temperature is only an estimate, so fit a thermostat and measure on the first long cut.
- **Look for a separate logic supply on each drive.** A drive with one power plug is dead until the main contactor closes, so its "healthy" contact cannot be part of the start chain: the machine could never start. Send that alarm to the controller instead. These drives also lose position at an emergency stop, so home again.
- **Plugs on the side of the box, one per cable** (owner, 2026-12-25), so a motor unplugs without opening the door.
- **Measure cable runs on the model.** They came to 4.7 to 5.5 m with the cabinet on the right; the kits came with 3 m.

## Tool changer and probe

- **Rack or turret, a nut-driven changer needs three things from the spindle:** reverse, a stall it can recover from, and a tool setter. Read the drive's manual on both. Forum posts said a stall needs a power cycle; the T3A manual lists the stall alarm as clearable by an input, and reverse as one digital input. Not tried on the mill, and the drive's model number comes from other owners, not its label.
- **"Not compatible" may be about the controller, not the machine.** Ask which. The maker's "not yet" for this mill was filed under its stock controller.
- **Check the pick-up pose, not only the parked pose.** The spindle cover passes 3 mm above the turret's lid. Find which castings come down with Z and which stay with X: here the one behind the spindle stays up.
- **Stored tools stand taller than their nuts.** On the straight rack, anything fixed under the spindle had to stay within 34 mm of its centre along the rack. A round probe ring would have hit; a narrow one at 26 mm clears (on the model).
- **A size taken from a photo is a guess with a range.** Fitting a camera to the maker's one picture gave the turret to about 10 %. The tightest gaps, 3 and 12 mm, are smaller than that error, so the fit is unproven until the maker's CAD arrives.

## Machining on a light mill

- **Prove the machine before trusting its circles.** The owner reports ovals and out-of-square milled threads (2026-12-16); the cause has not been found. Cut a 1 in circle, measure it along X and along Y, then check square. Until it passes: no interpolated bores for fits.
- **No rigid tapping:** draw through holes and hand-tap them, guided by the spindle with the power off. Thread-mill only M6 and up until the circle test passes.
- **Raising the gantry undoes its squareness.** Plan the squaring and tramming, and the trusted square they need, in the same step as the risers.
- **A tapped-hole table is already a fixture plate.** For the second setup, bolt the part down through its own holes, or use soft jaws cut to the first setup's outline.

## Model traps

- **`extrude` follows the face's own normal,** which depends on how the outline was drawn. Rail covers came out backwards and about 90 mm short. Give the direction explicitly, then check the end position.
- **Moving parts by name can miss a part.** When the gantry went up on 76 mm risers, both X rails stayed behind; a loose name rule also made two fixed cables ride with the spindle. Match the parent assembly first, then list what moved and what did not.
- **No overlap check caught either one.** The owner saw them in the 3-D view. After any move, look from the front and the side, and check that each bolted part still touches what it bolts to.
- **A whole machine of vendor solids is too big for a direct web export:** it took 19 GB. Thin the meshes first (Blender, headless). On a 7 GB limit, Blender's EEVEE renderer needed about 3 GB; Cycles went over.

## Check it worked

- Every dimension that gates an order is measured, or marked as a guess with its range.
- Clearances are checked parked, at the pick-up pocket and at the ends of travel. A gap smaller than its own uncertainty is reported as unproven.
- No wire passes through a part, and each cable's length comes from the model.

## Known limits

- Cable slack and folding covers are not simulated.
- The spindle's reverse and stall, the cabinet's temperature and the squaring steps are all untested.

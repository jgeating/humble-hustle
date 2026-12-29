---
owner: thermals
status: working
last_reviewed: 2026-12-29
sources:
  - quiet-cooling skill and OpenFOAM ladder, 2026-12-16
---

# Thermal and airflow: gotchas

Traps and their workaround. Delete an entry once the trap is gone.

## Hollow mesh, no error

**Symptom:** the thermal or CFD result ignores the air or the solid.
**Cause:** netgen can return a surface with nothing inside and raise no error.
**Workaround:** check meshed volume against CAD volume before reading any result.

## Fan into a closed cup

**Symptom:** a big fan, little cooling (about 0.3-0.5 W/K for an 80 mm fan).
**Cause:** the air has no way out, so the fan mostly stirs.
**Workaround:** give the air an exit; design the duct before the fan.

## Phase resistance ambiguity

**Symptom:** copper loss off by a factor of two.
**Cause:** datasheet "phase resistance" may be per phase or terminal to terminal.
**Workaround:** compare with a motor of known resistance in the same frame (torque per root watt); carry a high case.

## Solid rubber fan mounts

**Symptom:** fan buzz transmits anyway.
**Cause:** solid pads in a few-mm gap are many times too stiff and put the resonance in the fan's speed range.
**Workaround:** bending legs or bellows; slack, thin wires; set a minimum fan speed above resonance.

## Maker's fan noise is in open air

**Symptom:** the fan is louder than its datasheet.
**Cause:** a fan choked behind a crowded inlet runs louder.
**Workaround:** add 3-8 dB, never quote below about 12 dBA, keep half a fan diameter of clear inlet.

## OpenFOAM's settings script runs your job early

**Symptom:** every tool is "command not found" inside a container wrapper, or output appears twice.
**Cause:** `source .../etc/bashrc` reads the caller's arguments as settings and runs any that name a file, so `wrapper bash job.sh` runs `job.sh` before the paths exist.
**Workaround:** put the arguments aside first: `cmd=("$@"); set --; source .../etc/bashrc; exec "${cmd[@]}"`.

## OpenFOAM ends normally after blowing up

**Symptom:** exit code 0 and an absurd field.
**Cause:** nothing in the solver checks that the answer is sane. Undamped `linear` convection on long cells is an easy way to trigger it.
**Workaround:** the settling check in the [ladder](methods/cfd-openfoam-ladder.md), and `linearUpwind`.

## "Upwind" settles, and is wrong

**Symptom:** a difficult case suddenly converges with first-order `upwind`.
**Cause:** it adds artificial viscosity. Friction in a curved passage came out 4 to 5 % high.
**Workaround:** use it only to get a starting field, then switch to `linearUpwind`.

## The metal looks right and the air is wrong

**Symptom:** every solid temperature is within a few per cent and every check on the metal passes, but the airflow is nonsense.
**Cause:** one wrong pressure or boundary setting on the air side (reported by the authors of an OpenFOAM electronics-cooling skill; not yet seen by us).
**Workaround:** a separate heat balance on the air alone: the watts it picks up must leave through the open boundaries, averaged over the last fifth of the run. Report three verdicts, not one: it finished, it balances, it matches a known answer. A balance still misses a contact area that is twice too big ([the contact-area mistake](methods/joint-heat-to-capability.md#the-contact-area-mistake)).

## A search-and-replace on `writeInterval` stops OpenFOAM

**Symptom:** the solver refuses to start after a script edits `controlDict`.
**Cause:** `writeInterval` appears twice, once for fields and once for forces, and the script changed both. (One case, 2026-12.)
**Workaround:** edit the block by name, not the word.

## Averages that ignore the step size

**Symptom:** a mean load reads a few per cent off when the time step varies.
**Cause:** the average was taken per step, so short steps count too much. Ours read 1.90 instead of 1.83.
**Workaround:** average by time.

## Undefined force at the first step

**Symptom:** a force or gradient is not a number, exactly where a repeating motion starts over.
**Cause:** automatic differentiation of `mod` at the wrap.
**Workaround:** use `q - floor(q)`. Refuse the run; do not just drop the row.

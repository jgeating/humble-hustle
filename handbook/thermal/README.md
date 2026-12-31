---
owner: thermals
status: working
last_reviewed: 2026-12-29
sources:
  - owner feedback 2026-11-30, 2026-12-16, 2026-12-22 and 2026-12-26
  - quiet-cooling skill, first CFD case and OpenFOAM ladder, 2026-12-16
---

# Thermal and airflow

Heat in machines and how to move it: lumped models, quiet forced-air cooling, fans, ducts, CFD.

## Best current method

1. **In first-order sizing, thermal is tracked, not a gate.** A part at or past its rating gets its number in one line and a "thermal check queued" item; the design keeps moving. Once a design choice is made, keep tracking the few numbers the owner asked for (e.g. how long a load can be held, what can be held forever) and report how much they moved, not pass/fail. Show the temperature rise step by step from the winding to the room, biggest step first ([what drives it](../process/methods/what-drives-it.md)). Beside every temperature or hold time, say what it assumes: kind of cooling, W/m²K, air and start temperature, and how sure each is (owner, 2026-12-26).
2. **Heat map first:** every source with watts, the part it is bolted to, and whether the air reaches it. Sustained worst case and the real duty cycle (mean torque squared). Separate winding and housing temperatures; check whether a quoted resistance is per phase or line-to-line (a factor of two in heat).
3. **No air at all:** natural convection + radiation, bare and covered, against the housing limit and the touch limit; include conduction to neighbours (low and high). Sources that need no air get no fan.
4. **Area before air:** fins on the part that already touches the heat; in narrow laminar passages more area beats more speed.
5. **Duct:** list every loss and leak path, pressure against flow as a curve, name the largest loss.
6. **Fan last:** pick from the fan library at the duty, by noise ([`libraries/fans/`](../../libraries/fans/README.md)); soft mount below half the slowest fan speed; seal round the fan.
7. **Check, then CFD, then ears:** critic recomputes; CFD on the workstation starts with the largest loss and a case with a known answer ([one passage](methods/cfd-first-case.md), [OpenFOAM ladder](methods/cfd-openfoam-ladder.md)), and climbs only when that passes; noise is settled by buying the fan and listening.
8. **Show the simulation, not only its numbers:** the mesh cut open, the air speed, the temperature, and a short video of the air moving, with every result (owner, 2026-12-22). Plan them before the run ([showing a test](../reporting/methods/visual-report.md#showing-a-test)).
9. **Transient conduction** has an exact benchmark ([B-003](../../benchmarks/briefs/B-003_transient_conduction_slab.md)); run it when a new solver is set up.

The full step-by-step is the [`quiet-cooling` skill](../../skills/quiet-cooling/SKILL.md). Fan, duct and soft-mount models with tests: [`knowledge/thermal/`](../../knowledge/thermal/).

## Methods

- [Heat numbers to carry as a range](methods/heat-numbers.md) (joints, touch, a fan near a wall)
- [From joint heat to capability](methods/joint-heat-to-capability.md) (how much, how long, and how sure)
- [CFD: first case from a textbook duct](methods/cfd-first-case.md) (ngsolve, one laminar passage)
- [CFD: the OpenFOAM practice ladder](methods/cfd-openfoam-ladder.md) (turbulence, jets, housings)
- [CFD: air and metal together, from a CAD assembly](methods/cfd-air-and-metal.md) (motor, clamp, cover and fan; how to tell a false answer)

## Where this knowledge lives today

To be folded in here during the harvest:

- [`benchmarks/briefs/B-003_transient_conduction_slab.md`](../../benchmarks/briefs/B-003_transient_conduction_slab.md)
- [`libraries/fans/README.md`](../../libraries/fans/README.md)

---
owner: structures
status: working
last_reviewed: 2026-12-29
sources:
  - skills/magnetic-fea/SKILL.md
  - ParaView set-up, 2026-11-14
  - signal extraction fixes, 2026-11-28
---

# Electromagnetics: gotchas

Traps and their workaround. Delete an entry once the trap is gone.

## Anti-periodic phase only flips the first pair

**Symptom:** wrong field on a half-machine sector with odd pole shift.
**Cause:** in ngsolve `Periodic(fes, phase=[-1])` applies −1 to the first identification only; the rest default to +1. Boolean cuts can also reverse face orientation.
**Workaround:** `IdentificationType.PERIODIC` on every `Identify`, `phase=[-1] * n_identifications`, assert the boundary residual < 1e-10. ([skill](../../skills/magnetic-fea/SKILL.md))

## ngsolve VTK export looks like fog in ParaView

**Symptom:** translucent solids render as a cloud.
**Cause:** the export gives every element its own corner points.
**Workaround:** Threshold by `region`, then `CleantoGrid` (that spelling), before display.

## Mirrored copies of a sector

**Symptom:** vector components wrong on reconstructed sectors.
**Cause:** a plain mirror is only valid for scalar invariants.
**Workaround:** mirror copies for |B| only; rebuild vectors with the symmetry sign flip.

## pvpython is not the solver venv

**Symptom:** import errors in ParaView scripts.
**Cause:** ParaView ships its own Python.
**Workaround:** run ParaView scripts with ParaView's `pvpython`; read solver output from files, don't import solver code.

## Vector potential is gauge-noisy

**Symptom:** flux linkage, back-EMF or rotor-angle signals taken from A values jitter or drift between positions and meshes.
**Cause:** A is only fixed up to a gauge; in 3-D (and with loose boundary conditions) its point values carry noise that B = curl A does not.
**Workaround:** take every signal from B: flux through a coil or surface as ∫ curl A · n dS (or ∮ A · dl around a closed loop, which is the same thing and gauge-free). Never sample raw A.

## Designing a motor with your own 2-D and 3-D solver

All simulated, 2026-12-23 and 24. Nothing here is measured.

- **Find the magnet axis from the solved no-current flux, not from the drawing.** Assumed from the drawing on a 12-slot 14-pole motor it was 15 electrical degrees off: 2 % low on torque per amp, up to 6 % with d-axis current.
- **Compare two solvers at the same d and q current.** Flux agreed to 0.2 % while torque did not, only because the current angle differed.
- **With a sliding gap layer, read torque only on whole ring steps.** Half a step reads 2 % low (4 % on a coarse mesh), and a cogging curve showed 1.6 N·m where the answer was 0.26.
- **Rotor-side quantities do not repeat every electrical cycle.** On 12 slots 14 poles they repeat after 3.5. Magnet loss over one cycle grew with the sample count: 65, 81, 107 W.
- **Judge demagnetisation by the share of magnet volume past the knee,** over the rotor's whole travel past the slice, at working temperature. The worst 1 % of flux density jumped between meshes.
- **Short stacks need the ends in 3-D.** 12 slots 14 poles, 16.4 mm stack: magnets level with the iron give 3 to 4 % less torque than 2-D; 3 mm longer at each end gives 14 to 15 % more, for 37 % more rotor inertia. Use 3-D as a ratio on the 2-D curve. Eddy heat in the end sheets is not solved, so the gain is not proven.
- **Search on cross-sections, then size the length.** Solve each once per metre and find the shortest stack that survives the load. Trim the reference the same way, or part of the saving is only the trim.
- **Steel data typed from memory was wrong both ways:** flux about 5 % high for silicon steel, loss five times high for thin cobalt-iron. Use maker tables.

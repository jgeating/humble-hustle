---
owner: structures
status: working
last_reviewed: 2026-12-29
sources:
  - skills/magnetic-fea/SKILL.md
  - benchmarks/briefs/B-001_axial_slotless_pm_field.md
  - owner feedback 2026-11-08 to 2026-11-28 (operating-point reporting)
  - owner feedback 2026-11-13 and 2026-11-17 (viewing FEA results)
---

# Electromagnetics

Magnetic FEA, motors and PCB stators, torque cross-checks.

## Best current method

1. **Benchmark first:** a new EM set-up reproduces [B-001](../../benchmarks/briefs/B-001_axial_slotless_pm_field.md) (slotless axial-flux field and Kt) blind, before reading the answer and before it touches a design.
2. **Follow the [`magnetic-fea`](../../skills/magnetic-fea/SKILL.md) skill:** derive the sector symmetry sign first, geometry only from the canonical geometry module, C¹-monotone nonlinear B-H, a dedicated Arkkio shell in every air gap.
3. **Cross-check every solve:** Maxwell-stress vs co-energy torque < 1.5 %; open-circuit field against a second library (scikit-fem); periodic-boundary residual < 1e-10.
4. **Reuse tested models** from [`knowledge/em/`](../../knowledge/em/) (winding, sheet constriction) instead of re-deriving them; a new lesson lands there with a test.
5. **Coarse first, on the workstation:** first runs take minutes and the owner sees them; 3-D sweeps go through `sim submit`, with a hi-fi twin on the idle lane ([compute](../compute/README.md)).
6. **Gate the pictures:** 2-D flux-line PNGs, then 3-D headless slice PNGs, each audited by an independent critic before any viewer ([`EXTENDED_ENGINEERING_WORKFLOWS.md`](../../docs/EXTENDED_ENGINEERING_WORKFLOWS.md) §3).
7. **Report every operating point with** torque, **watts dissipated** (copper, plus iron, gear and bearing drag when known; name what is missing), and **average air-gap shear stress** (kPa) over the active annulus ([method](methods/operating-point-report.md)). List the watts by where they are lost, biggest first ([what drives it](../process/methods/what-drives-it.md)).
8. **Compare with the nearest commercial frameless motor**, every stack length offered in that frame, on the same figures of merit ([method](methods/operating-point-report.md)).
9. **Pictures from real solver output:** export the whole solved mesh (VTU), render stills and frame-sequence sliders headless with ParaView (`pvpython`); interactive ParaView only when images cannot answer the question. No home-made field viewers.

10. **Buying instead of designing?** Score every motor and its drive against the load over time, not peak against peak ([method](methods/pick-a-bought-actuator.md)).

## Methods

- [Pick a bought motor or actuator](methods/pick-a-bought-actuator.md)
- [Operating-point report](methods/operating-point-report.md)
- [Nonlinear magnetostatics (Newton with energy line search)](methods/nonlinear-magnetostatics.md)

Also: [lessons](lessons.md), [gotchas](gotchas.md).

## Reference docs

- [`skills/magnetic-fea/SKILL.md`](../../skills/magnetic-fea/SKILL.md): the 2-D/3-D magnetostatic FEA standard: symmetry and BCs, geometry and material fidelity, mandatory cross-checks, visualisation and the vision gate. Load before any EM solve.
- [`benchmarks/briefs/B-001_axial_slotless_pm_field.md`](../../benchmarks/briefs/B-001_axial_slotless_pm_field.md): the EM ground-truth problem; answer in [`answers/B-001.md`](../../benchmarks/answers/B-001.md), only after committing your result ([rules](../../benchmarks/README.md)).
- [`knowledge/em/`](../../knowledge/em/): tested EM models (`winding.py`, `sheet_constriction.py`); index in [`knowledge/README.md`](../../knowledge/README.md) and `REGISTRY.yaml`. Check before writing a new analytical model.
- [`docs/EXTENDED_ENGINEERING_WORKFLOWS.md`](../../docs/EXTENDED_ENGINEERING_WORKFLOWS.md): the four-gate pipeline (geometry DRC → 2-D physics → 3-D physics → viewer parity) the EM work follows.
- [`agents/AGENTS.md`](../../agents/AGENTS.md): the pinned open-source solver stack (ngsolve, scikit-fem cross-check) and the torque-parity rule.

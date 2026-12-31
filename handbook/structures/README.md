---
owner: cad-architect
status: working
last_reviewed: 2026-12-29
sources:
  - owner feedback 2026-11-27 to 2026-12-07 (assembly FEA iterations)
  - docs/EXTENDED_ENGINEERING_WORKFLOWS.md
  - agents/AGENTS.md, protocol/PROTOCOL.md §5
---

# Structural analysis

Stiffness and strength: FEA, mesh studies and GCI, contact, bolts, fatigue. Topology optimisation has [its own page](../topopt/README.md).

## Best current method

1. **One geometry truth.** Mesh from the parametric model (analytical B-rep), never a hand-edited copy; DRC asserts on import (walls ≥ 0.80 mm, ≥ 1.50 mm structural) ([`EXTENDED_ENGINEERING_WORKFLOWS.md`](../../docs/EXTENDED_ENGINEERING_WORKFLOWS.md) gate 0).
2. **Closed form first.** Hand calc, a tested model from [`knowledge/`](../../knowledge/README.md), or a benchmark with a known answer (Hertz line contact: [B-002](../../benchmarks/briefs/B-002_hertz_line_contact.md)) before the FEA, so the FEA has a number to hit.
3. **Write the physical limits before you simulate; watch the rest** (owner, 2026-12-23 and 2026-12-28). Yield, slip, contact and the like get a limit and its source in the case folder first. Stiffness, mass and other performance get no limit: show the number and what it is made of, part by part ([what drives it](../process/methods/what-drives-it.md)). Afterwards each line is pass, fail or unknown; unknown is never a pass, and a limit is never loosened to fit the result ([how](methods/limits-before-solving.md)).
4. **Fast lane first, minutes not hours.** Coarse mesh, the load cases that matter (preload, rated, peak). Quadratic elements wherever thin walls bend: first-order ones read far too stiff ([lessons](lessons.md)). The owner sees boundary conditions and the first picture before anything is refined. Overnight is the ceiling for any first run.
5. **Heavy solves on the workstation** through `sim submit`, never on the laptop ([compute](../compute/README.md)). Queue the fine twin on the hi-fi lane.
6. **Open-source solvers from one pinned environment:** ngsolve, ContactMechanics, PyNiteFEA, pylife ([`agents/AGENTS.md`](../../agents/AGENTS.md)). Bearings by ISO 281 / ISO 76.
7. **Contact that matters is modelled analytically.** Gear teeth, cams, pins: exact contact geometry, not faceted CAD; backlash closed deliberately and the closing recorded.
8. **Five checks before trusting any number** (owner, 2026-12-25): mass, balanced forces, one fixed reading spot, mesh error, a hand estimate. Until all five pass it is a diagnostic, not a result ([how](methods/checks-before-trusting.md)).
9. **Mesh refinement study on every FEA, fast lane included** (owner, 2026-12-20: "The FEA meshes look garbage, with huge high aspect ratio triangles"). At least three levels (ratio ≥ 1.3), the quantity of interest at each, % change or GCI, and an element-quality line (max aspect ratio, min scaled Jacobian). Refine locally at fillets, bolt seats and contact; no large stretched elements in any picture shown. GCI before any number is claimed at T3 or better; the fast-lane number stays labelled coarse until then ([`TIERS.md`](../../protocol/TIERS.md)). Peak stress is a headline quantity: blind replication by another agent before a decision rests on it.
10. **Persist every solved field** (VTU + `MANIFEST.json` with SHA-256 of params and code, solver versions, residuals). Render static slice PNGs headless; an independent critic looks at the pictures, not only the tables.
11. **Report findings to CAD as facts + severity + confidence**, not as redesigns.
12. **A report for every FEA or top-opt a decision rests on** (owner, 2026-12-20): inputs (geometry version and SHA, material, constraints and loads with a picture), the mesh study (table and mesh picture), the table of limits with a verdict on each line, outputs (stress, deflection, pictures, animation where it helps), conclusions and limits. Top-opt adds volume fraction, filter radius, convergence history and a resolution study ([order of work](../topopt/README.md)). Plan its pictures before the run ([showing a test](../reporting/methods/visual-report.md#showing-a-test)).

## Methods

- [Write the physical limits before you simulate; watch the rest](methods/limits-before-solving.md)
- [Five checks before trusting an FEA number](methods/checks-before-trusting.md)
- [How close each bolt is to slipping and opening](methods/bolt-margins.md)
- [Will it crack from repeated load? A first check](methods/fatigue-first-check.md)
- [Assembly contact FEA, fast lane](methods/assembly-contact-fea.md)
- [What makes the tool move: splitting a whole arm's deflection](methods/whole-arm-deflection.md)

Also: [lessons](lessons.md), [gotchas](gotchas.md).

## Reference docs

- [`docs/EXTENDED_ENGINEERING_WORKFLOWS.md`](../../docs/EXTENDED_ENGINEERING_WORKFLOWS.md): deep modules, `MANIFEST.json` continuity, the vision gate, standard project layout and phase gates. Read when setting up an analysis project.
- [`benchmarks/briefs/B-002_hertz_line_contact.md`](../../benchmarks/briefs/B-002_hertz_line_contact.md): Hertz line-contact ground truth; solve it blind before trusting a contact set-up ([answer](../../benchmarks/answers/B-002.md) only after committing; [rules](../../benchmarks/README.md)).
- [B-005](../../benchmarks/briefs/B-005_pressurised_tube.md) to [B-008](../../benchmarks/briefs/B-008_fatigue_damage.md): known answers for a pressurised tube, a sharp corner, a bolted joint and a repeating load. Solve them blind with any new solver, script or model before trusting it ([rules](../../benchmarks/README.md)).
- [`benchmarks/briefs/B-004_cycloid_efficiency.md`](../../benchmarks/briefs/B-004_cycloid_efficiency.md): gearbox efficiency against published data (waiting for a reference set).
- [`protocol/PROTOCOL.md`](../../protocol/PROTOCOL.md) §5 and [`TIERS.md`](../../protocol/TIERS.md): blind replication, GCI for T3+, what a number may feed.
- [`knowledge/geometry/`](../../knowledge/geometry/): tested wall-class and outline rules (`wall_class.py`, `cell_chain.py`). Use them as the DRC asserts.
- [`cad/dfm/RULES.md`](../../cad/dfm/RULES.md): wall, rib and tool-reach limits; read before proposing a topology-optimised shape that must be machined.
- [`tools/sim/README.md`](../../tools/sim/README.md): how solves reach the workstation ([compute](../compute/README.md)).

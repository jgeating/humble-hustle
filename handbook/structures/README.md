---
owner: cad-architect
status: working
last_reviewed: 2026-12-19
sources:
  - owner feedback 2026-11-27 to 2026-12-19 (assembly FEA & coupled top-opt iterations)
  - docs/EXTENDED_ENGINEERING_WORKFLOWS.md
  - agents/AGENTS.md, protocol/PROTOCOL.md §5
---

# Structural analysis

Stiffness and strength: FEA, mesh studies and GCI, contact, topology optimisation.

## Best current method

1. **One geometry truth.** Mesh from the parametric model (analytical B-rep), never a hand-edited copy; DRC asserts on import (walls ≥ 0.80 mm, ≥ 1.50 mm structural) ([`EXTENDED_ENGINEERING_WORKFLOWS.md`](../../docs/EXTENDED_ENGINEERING_WORKFLOWS.md) gate 0).
2. **Closed form first.** Hand calc, a tested model from [`knowledge/`](../../knowledge/README.md), or a benchmark with a known answer (Hertz line contact: [B-002](../../benchmarks/briefs/B-002_hertz_line_contact.md)) before the FEA, so the FEA has a number to hit.
3. **Fast lane first, minutes not hours.** Coarse mesh for screening, quadratic (`order = 2`) tets for thin-walled bending, the load cases that matter (preload, rated, peak). The owner sees boundary conditions and the first picture before anything is refined.
4. **Heavy solves on the workstation** through `sim submit`, never on the laptop ([compute](../compute/README.md)). Queue the fine twin on the hi-fi lane.
5. **Open-source solvers from one pinned environment:** ngsolve, ContactMechanics, PyNiteFEA, pylife ([`agents/AGENTS.md`](../../agents/AGENTS.md)). Bearings by ISO 281 / ISO 76.
6. **Contact and mating stiffness that matter are modelled physically.** Analytic gear/cam contact; low-rank Woodbury preloaded bolts and `*ADJUST` unilateral frictional interfaces for assemblies ([quadratic bolted-contact FEA](methods/quadratic-bolted-contact-fea.md)); elastic planet carriers, bearings, hollow housings, and discrete VDI-2230 tension-released bolts for topology optimisation once mating parts exist ([two-op coupled-mating top-opt](methods/two-op-coupled-mating-topopt.md)).
7. **Check the mesh and equilibrium before the answer.** Every body present, volume matches CAD, `< 0.01 %` reaction balance, zero floating voxel islands ([gotchas](gotchas.md)).
8. **Mesh study with GCI** before any number is claimed at T3 or better; the fast-lane number stays labelled coarse until then ([`TIERS.md`](../../protocol/TIERS.md)). Peak stress is a headline quantity: blind replication by another agent before a decision rests on it.
9. **Persist every solved field** (VTU / NPZ + `MANIFEST.json` with SHA-256 of params and code, solver versions, residuals). Render static slice PNGs headless; inspect every PNG before publishing.
10. **Report findings to CAD as facts + severity + confidence**, with unsensed structural/contact flex separated from output-encoder-sensed gearbox windup and backlash.

## Methods

- [Assembly contact FEA, fast lane](methods/assembly-contact-fea.md)
- [Quadratic bolted-contact assembly FEA](methods/quadratic-bolted-contact-fea.md)
- [Two-op machinable and coupled-mating topology optimization](methods/two-op-coupled-mating-topopt.md)

Also: [lessons](lessons.md), [gotchas](gotchas.md).

## Reference docs

- [`docs/EXTENDED_ENGINEERING_WORKFLOWS.md`](../../docs/EXTENDED_ENGINEERING_WORKFLOWS.md): deep modules, `MANIFEST.json` continuity, the vision gate, standard project layout and phase gates.
- [`benchmarks/briefs/B-002_hertz_line_contact.md`](../../benchmarks/briefs/B-002_hertz_line_contact.md): Hertz line-contact ground truth; solve it blind before trusting a contact set-up ([answer](../../benchmarks/answers/B-002.md) only after committing; [rules](../../benchmarks/README.md)).
- [`benchmarks/briefs/B-004_cycloid_efficiency.md`](../../benchmarks/briefs/B-004_cycloid_efficiency.md): gearbox efficiency against published data.
- [`protocol/PROTOCOL.md`](../../protocol/PROTOCOL.md) §5 and [`TIERS.md`](../../protocol/TIERS.md): blind replication, GCI for T3+, what a number may feed.
- [`knowledge/geometry/`](../../knowledge/geometry/): tested wall-class and outline rules (`wall_class.py`, `cell_chain.py`).
- [`cad/dfm/RULES.md`](../../cad/dfm/RULES.md): wall, rib and tool-reach limits; read before proposing a topology-optimised shape that must be machined.
- [`tools/sim/README.md`](../../tools/sim/README.md): how solves reach the workstation ([compute](../compute/README.md)).

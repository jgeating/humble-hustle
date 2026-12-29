---
owner: cad-architect
status: working
last_reviewed: 2026-12-29
sources:
  - owner feedback 2026-12-02 and 2026-12-04 ("not sustainable to iterate at this slow of a rate")
  - whole-actuator contact FEA campaign, 2026-12-02 to 2026-12-07
  - owner, 2026-12-21: model the parts and interfaces on both sides of every joint
---

# Assembly contact FEA, fast lane

**Use it when:** a whole assembly (housing, bolts with preload, bearings, a gear stage) has to be checked for stiffness, gaps and load sharing.
**Result you get:** deformed shape, contact gaps, bolt and bearing loads at preload / rated / peak, in about 4 h on the workstation at fast-lane settings.

## Both sides of every interface (owner, 2026-12-21)

Every structural sim models the parts on **both sides** of each joint it loads through, so contact stresses and joint
stiffness come out of the model instead of being assumed:

- Mating parts (actuator housings, the next link, bolts, dowels) are elastic bodies with their real contact faces, even
  when the views hide them. A rigid or glued "grip" on the part's own face is a placeholder, and the report says so.
- Bolted joints: bolts with preload, friction contact on the faying faces, dowels as pins in holes.
- Bought parts with no internals: a solid of the same outline and an equivalent modulus, named as an assumption.
- A glued (bonded) shortcut puts false stress peaks at the glue edge: never read a peak from one.

## Steps

First write the [physical limits](limits-before-solving.md).

1. Export the assembly from the single geometry truth; skip defeaturing on any part where the OCC defeature hangs (keep a per-part opt-out flag).
2. Contact set-up:
   - Gear and cam contact from analytic tooth/lobe geometry (a dedicated geometry module plus contact-function module), integrated with a frozen high-order surface space, not from faceted CAD.
   - Close backlash rigidly before loading and record the closing angles (input and output).
   - Non-round seats (flats, splines) tie along the facet normal, not radially.
   - Bonded countersunk screw heads bond on the cone, not on a flat.
   - Joints that only carry friction stay friction-only (no bonded shortcut).
3. Bolts: preload as the first load step; bolts get their own finer size and order 2 if bolt bending is the question.
4. Fast lane: global `maxh` coarse (a few mm), local refinement factor ~1.2, order 1 for solid bodies and order 2 for thin walls; load steps preload → rated → peak. Submit with `sim submit`, results under the case's `results/MANIFEST.json`.
5. Write VTUs to a folder **outside** the case directory, or the next `sim submit` uploads them.
6. Post-process: slice the VTU to `.npz`, render section PNGs, then build the report from the npz.
7. Send it to a critic in a fresh context with the brief and the data paths only.

## Check it worked

- The mesh status lists every body you expect (count and volume).
- Bookkeeping: report the gear ratio and loads from **output** torque; ratios read from input-lever arithmetic drift.
- Ratio from the solved kinematics matches the design ratio. If it is low, the pre-close moved the gaps and holes but not the mating bodies: export the posed parts and rerun.

## Known limits

- Fast-lane stresses at bolt heads and tooth roots are not converged; claim them only after a mesh study with GCI.
- Fine mesh is for the final run only.

## Fits decide the answer

Where a clamp, lip or key locates a part, solve it at the loosest, likely and tightest fit, not only as drawn. On one motor clamp, 0.015 mm of clearance lost most of what the lip gave when touching (sideways turning 0.41 against 0.15 mrad), and 0.02 mm of interference made the joint start to open at 107 N·m instead of 202 (simulated, elastic, one coarse mesh, 2026-12-26 and 2026-12-28). Report the fit beside the stiffness.

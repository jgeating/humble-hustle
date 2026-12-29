---
owner: cad-architect
status: working
last_reviewed: 2026-12-29
sources:
  - owner feedback 2026-11-27 to 2026-12-07
---

# Structural analysis: lessons

Newest first. One line each: date, what happened, the fix, source link.

- 2026-12-28 **Average clamp pressure was divided by faces that carried nothing** (a locating lip that hangs clear at rest; 4.9 MPa reported, 5.8 real; simulated) → divide by the area that is pressed in the solve, not the area drawn.
- 2026-12-27 **A coarse mesh flatters buckling.** One thin-sheet frame held 2.05 times its load on a 10 mm mesh and 1.65 on 7 mm, while its stress had settled at 14 mm (simulated; not run finer, so 1.65 may still be high) → do the mesh study on the buckling load itself.
- 2026-12-26 **Thin sheet passed on stress and buckled at 1.9 times the load; nobody had run it** (simulated) → check buckling first.
- 2026-12-26 **A support that was too stiff hid stress:** 53 MPa held rigidly, 61 as a free body (simulated) → for something nobody bolts down, balance the loads and hold it with very soft springs; ten times softer must not change the answer.
- 2026-12-26 **Lower safety factor when it is lighter, and state it** (owner) → choose it before the solve, with the margin written beside the result. It never moves afterwards.
- 2026-12-26 **Screw wells cut a clamp's locating lip exactly where it works;** an unbroken one tilted a quarter less at three times peak load (simulated, one clamp) → place the lip and the screws together.
- 2026-12-18 **Lower bolt preload cured crushing under the heads and halved the joint's bending stiffness** (25 % of proof load against 70 %; simulated, an earlier campaign, not re-run) → keep the preload and put a hard washer under the head.
- 2026-12-17 **Glued joints hid about half of an arm's movement** in one bolted design (45 to 50 % came from joints giving and lifting; simulated, not re-run). A later design hid only 4 to 8 % → the share depends on the joint, so solve the contact before quoting a total.
- 2026-12-16 **First-order elements read 40 to 130 % too stiff in thin-walled brackets** (simulated, not re-run) → quadratic for thin walls.
- 2026-12-07 **Rigid backlash pre-close moved gaps and holes but not the gear mesh and cam**, so the solved ratio and the loads came out low → export the posed bodies, then solve; always compare solved ratio with the design ratio. ([method](methods/assembly-contact-fea.md))
- 2026-12-07 **Bonded countersunk heads modelled on a flat gave wrong head loads** → bond on the cone. ([method](methods/assembly-contact-fea.md))
- 2026-12-05 **Gear ratio from input-lever bookkeeping drifted several % from the design ratio** → report ratios and loads from output torque.
- 2026-12-04 **Faceted CAD gear contact was noisy and slow** → analytic tooth geometry with a frozen high-order surface space for contact.
- 2026-12-04 **A ~4 h full-mesh iteration was "not sustainable"** (owner) → fast lane (coarse, order 1) for every iteration, fine mesh for the final only.
- 2026-11-27 **A first campaign launched at full size burned 12 h+ on unchecked assumptions** → first runs take minutes, the owner checks BCs, mesh refinement is a later step.

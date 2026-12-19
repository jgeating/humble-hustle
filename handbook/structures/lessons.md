---
owner: cad-architect
status: working
last_reviewed: 2026-12-19
sources:
  - owner feedback and structural campaigns 2026-11-27 to 2026-12-19
---

# Structural analysis: lessons

Newest first. One line each: date, what happened, the fix, source link.

- 2026-12-19 **Raw-Joule multi-case top-opt drowned `1×` sustained sag beneath `3×` peak/stop cases (`58×` energy span), and single-axis pitch runs blew up orthogonal roll compliance** → normalize master envelopes by $C_i / C_{\text{ref}, i}$ on the same lattice and always cross-evaluate single-case specialists against the combined envelope across all 6 wrench axes. ([method](methods/two-op-coupled-mating-topopt.md))
- 2026-12-18 **Rigid-grip top-opt looked `1.7×` stiffer against fake rigid walls, yet made the real bolted stack `13 %` softer** because concentrated rib feet dished the mating planet carrier `2.6×` and ovalized the thin hollow actuator housing `+40 %` → run coupled-mating boundary conditions (elastic carriers, bearings at true axial stations, hollow housings, area-scaled discrete bolts, and VDI-2230 flange tension release) before cutting CAD pockets. ([method](methods/two-op-coupled-mating-topopt.md))
- 2026-12-18 **Flat flip-plane casting and untrimmed frozen outer skins trapped `140–225 g` of dead aluminum under overhanging rails and curved seats** → use contiguous-column two-sided projection (`min(cummax_lo, cummax_hi)`) excluding separate caps, trim non-load-bearing frozen hoods, and guard OC bisection with `vf_floor`. ([method](methods/two-op-coupled-mating-topopt.md))
- 2026-12-18 **Dropping bolt preload to `25 %` proof cured local counterbore crushing on aluminum plugs, but cut assembly bending stiffness in half and opened a rear flange `78 %` under peak torque** → keep `70 %` proof preload and add hardened steel DIN 433 washers (or 7075 inserts) under high-load nuts; verify with a preload sweep. ([method](methods/quadratic-bolted-contact-fea.md))
- 2026-12-17 **Idealized bonded-beam budgets over-predicted whole-chain stiffness by `~2×` because `45–50 %` of locked-joint tip deflection came from 3D bolted/clamp interface compliance and lift-off** → run quadratic unilateral contact assembly FEA and decompose tip `mm` via exact virtual work. ([method](methods/quadratic-bolted-contact-fea.md))
- 2026-12-16 **First-order (`order = 1`) tets read `+40–130 %` too stiff in thin-walled brackets, and nodal grip indicators grew `+12–18 %` under mesh refinement** → always use quadratic (`order = 2`) tets for thin-walled bending and select grip triangles by exact OCC surface distance (`<= 0.3 mm`). ([method](methods/quadratic-bolted-contact-fea.md))
- 2026-12-07 **Rigid backlash pre-close moved gaps and holes but not the gear mesh and cam**, so the solved ratio and the loads came out low → export the posed bodies, then solve; always compare solved ratio with the design ratio. ([method](methods/assembly-contact-fea.md))
- 2026-12-07 **Bonded countersunk heads modelled on a flat gave wrong head loads** → bond on the cone. ([method](methods/assembly-contact-fea.md))
- 2026-12-05 **Gear ratio from input-lever bookkeeping drifted several % from the design ratio** → report ratios and loads from output torque.
- 2026-12-04 **Faceted CAD gear contact was noisy and slow** → analytic tooth geometry with a frozen high-order surface space for contact.
- 2026-12-04 **A ~4 h full-mesh iteration was "not sustainable"** (owner) → fast lane for early screening, fine mesh for the final verification only.
- 2026-11-27 **A first campaign launched at full size burned 12 h+ on unchecked assumptions** → first runs take minutes, the owner checks BCs, mesh refinement is a later step.

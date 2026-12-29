---
name: onshape-design-readiness
description: >-
  Use this skill when auditing CAD models for design readiness, running DFM/DFA checks (CNC machining, injection molding, sheet metal), checking assembly constraints and interference, or conducting production release gate reviews.
---

# Onshape Design Readiness & DFM/DFA Skill

This skill guides rigorous inspection of Onshape models to evaluate readiness for manufacturing, assembly, simulation, and production release.

## Readiness Rubrics & Checklists
- [CNC Machining Readiness](../dfm_cnc.md): Pocket depth ratios, tool corner radii, wall thicknesses, standard tapped holes.
- [Injection Molding Readiness](../dfm_injection_molding.md): Draft angle analysis, uniform wall thickness, rib-to-wall ratios, sink mark prevention.
- [Sheet Metal Readiness](../sheet_metal.md): Minimum bend radii, bend relief notches, hole-to-bend distances.
- [Assembly & DFA Audit](../dfa_assembly_audit.md): Degree-of-freedom audit, mate redundancy check, interference detection, fastener standardization.
- [Release Gate Checklist](../../readiness_assessments/release_readiness_checklist.md): Comprehensive production sign-off audit.

## Audit Workflow
1. **Regeneration Check**: Inspect the feature tree for any failing or suppressed red/orange features.
2. **DFM Scan**: Apply relevant manufacturing rubric based on the fabrication process.
3. **Interference Scan**: Run interference detection in the top-level assembly to ensure zero clearance clashes.
4. **Sign-off**: Verify all drawing notes, tolerances, and BOM lines before approving a release candidate.

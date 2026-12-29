---
name: onshape-modeling-workflows
description: >-
  Use this skill when advising on or executing 3D modeling strategies in Onshape, including top-down design, multi-part Part Studios, skeleton modeling, in-context design, sheet metal, surfacing continuity, or configurations.
---

# Onshape 3D Modeling Architecture Skill

This skill enforces best-in-class CAD modeling methodologies tailored to Onshape's multi-part and cloud-native architecture.

## Workflow Reference Guides
- [Top-Down & Skeleton Modeling](../top_down_modeling.md): When to use Part Studios vs Assemblies, deriving skeletons, and managing assembly contexts.
- [Configurations & Variables](../configurations_and_variables.md): Using Variable Studios, matrix configuration tables, and suppression rules.
- [Sheet Metal Workflows](../sheet_metal.md): Synchronized flat views, bend relief rules, hole clearances, and DXF exports.
- [Surfacing & Curvature Continuity](../surfacing_and_continuity.md): Achieving G0, G1, and G2 continuity, boundary surfaces, and Zebra reflection analysis.

## Core Architectural Principles
1. **Multi-Part Part Studios First**: Model mating components together in one Part Studio before moving to an Assembly.
2. **Master Skeleton / Layout**: Control top-level packaging dimensions in a dedicated skeleton or Variable Studio.
3. **No Redundant In-Context Links**: Keep context references minimal and avoid circular references between parts.
4. **Clean Parametric Trees**: Fully constrain all sketches (all black curves), rename critical features, and avoid modeling errors.

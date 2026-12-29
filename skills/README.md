# Skills

The one home for shared agent skills: each folder is a `SKILL.md` plus any scripts it needs, readable by any model (Claude, Gemini via Antigravity, ChatGPT via Codex). Private repos link here (symlinks) instead of keeping copies; vendor folders such as `.claude/skills/` symlink here too.

| Skill | Domain | Use it for |
|---|---|---|
| [`crosscheck`](crosscheck/SKILL.md) | agents | Independent reviews of one piece of work from other models |
| [`lockstep`](lockstep/SKILL.md) | process | One small step at a time, checking in with the owner |
| [`single-truth`](single-truth/SKILL.md) | process | One truth file, stamps and a sync check keep pages in step |
| [`quiet-cooling`](quiet-cooling/SKILL.md) | thermal | Quiet forced-air cooling: heat map, fins, duct, fan, soft mount, then CFD |
| [`magnetic-fea`](magnetic-fea/SKILL.md) | em | Magnetostatic FEA for PM and PCB-stator machines |
| [`screw-modeling`](screw-modeling/SKILL.md) | cad | Real fasteners and holes in CAD |
| [`structural-brackets`](structural-brackets/SKILL.md) | cad | Brackets stiff for their weight and makeable: tool directions, wheelbase, ribs, section numbers |
| [`sketch-geometry`](sketch-geometry/SKILL.md) | cad | Planar outlines built like a CAD sketch |
| [`onshape-api-tools`](onshape-api-tools/SKILL.md) | cad | Onshape REST API, exports, MCP setup |
| [`onshape-featurescript`](onshape-featurescript/SKILL.md) | cad | Writing and testing FeatureScript |
| [`onshape-design-readiness`](onshape-design-readiness/SKILL.md) | cad | DFM/DFA and release-gate audits |
| [`onshape-settings-distribution`](onshape-settings-distribution/SKILL.md) | cad | Company settings, templates, materials |
| [`onshape-industry-pulse`](onshape-industry-pulse/SKILL.md) | cad | Onshape releases and ecosystem news |
| [`grill-me`](grill-me/SKILL.md), [`grilling`](grilling/SKILL.md), [`grill-with-docs`](grill-with-docs/SKILL.md) | process | Stress-test a plan by relentless questions ([third party](THIRD_PARTY.md)) |
| [`grill-me-dev`](grill-me-dev/SKILL.md) | process | Engineering grill that records decisions as ADRs (adapted, [third party](THIRD_PARTY.md)) |
| [`domain-modeling`](domain-modeling/SKILL.md) | process | Glossaries and ADRs for a project ([third party](THIRD_PARTY.md)) |
| [`codebase-design`](codebase-design/SKILL.md), [`improve-codebase-architecture`](improve-codebase-architecture/SKILL.md) | process | Deep modules, seams, testable code ([third party](THIRD_PARTY.md)) |
| [`writing-for-agents`](writing-for-agents/SKILL.md) | agents | Writing skills and agent rules files ([third party](THIRD_PARTY.md)) |
| [`library-start`](../libraries/skills/library-start/SKILL.md) | libraries | Starting a parts-library session (lives with the libraries) |

A skill says *how to run* a method; the method itself, its lessons and gotchas live in [`../handbook/`](../handbook/README.md). Every skill links the handbook pages it relies on.

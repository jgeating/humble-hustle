# Archive: general CAD guides

Moved here on 2026-12-23, word for word (only links were repointed). The owner decided that our pages keep only what an agent cannot know by itself: the order of work, what passes, tool traps, the owner's choices, and real failures with numbers. These guides teach general CAD and manufacturing. Agents don't need them for normal work.

| Guide | What covers it now |
|---|---|
| [Top-down modelling](top_down_modeling.md) | [`cad/METHOD.md`](../../../cad/METHOD.md) and the [Onshape skeleton page](../../../cad/onshape/skeletons-and-frames.md). Its two warnings about editing in context are now in [assemblies](../../../cad/onshape/assemblies.md). |
| [Configurations and variables](configurations_and_variables.md) | [`cad/METHOD.md` §3](../../../cad/METHOD.md#3-sketch-first-parameters-last) |
| [CNC readiness](dfm_cnc.md) | [`cad/dfm/CHECKLIST.md`](../../../cad/dfm/CHECKLIST.md) and [`RULES.md`](../../../cad/dfm/RULES.md) |
| [Assembly audit](dfa_assembly_audit.md) | The [clearance critic](../../../cad/agents/cad-clearance-critic.md) and [`skills/screw-modeling`](../../../skills/screw-modeling/SKILL.md), which now has the owner's rule on which screw to pick |
| [Sheet metal](sheet_metal.md), [injection moulding](dfm_injection_molding.md), [surfacing](surfacing_and_continuity.md) | Nothing. We have no rules of our own here, and agents know the general ones. |
| [Onshape curriculum](curriculum.md) | Nothing. It is a list of topics for a person learning Onshape. |
| [`onshape-modeling-workflows` skill](skills/onshape-modeling-workflows.md) | It only pointed at four of these guides. |
| [`onshape-design-readiness` skill, old version](skills/onshape-design-readiness.md) | [The skill](../../../skills/onshape-design-readiness/SKILL.md) now runs our own checks. The old version pointed at these guides. |

## Where a guide and our own pages disagree

| Subject | The guide | Our pages | Settled? |
|---|---|---|---|
| Parts that mate, in Onshape | Model them together in one Part Studio | One Part Studio per part. Only an early concept may share one. | Ours (owner, 2026-12-23) |
| Where values live | A table of variables | Sketch dimensions. A variable only for a shared value that cannot live in geometry; ask the owner before adding a list of them. | Ours |
| Thinnest aluminium wall | 0.8 mm passes anywhere | 1.5 mm structural, 1.0 mm elsewhere, 0.8 mm only for short walls | Ours (owner's limits) |
| Drill depth in one go | 5 diameters | 4 diameters, up to 8 with pecking | Ours |
| Inside corner against the tool radius | 1.2 times | Not one answer: at least 1.3 times in [`RULES.md`](../../../cad/dfm/RULES.md) P1, radius + 0.5 mm in its rule L2, and plus 10 % in [`structural-brackets`](../../../skills/structural-brackets/SKILL.md) | **Open, for the CAD and shop leads** |
| Bend radius in aluminium sheet | 1 thickness for any aluminium | No rule. Three of four models said 6061-T6 needs 2 to 3 thicknesses or it cracks. | Don't use the guide's number for 6061-T6 |

**To bring one back:** move the file to where the work needs it, cut it to the five kinds above, and link it from the [CAD start page](../../../handbook/cad/README.md).

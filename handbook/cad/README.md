---
owner: cad-architect
status: working
last_reviewed: 2026-12-29
sources: [owner feedback 2026-11-27 to 2026-12-16, cad/METHOD.md, cad/METHOD_TRADE.md, cad/AGENT.md, cad/dfm/RULES.md, tools/cad/, skills/screw-modeling/, cad/agents/cad-*.md]
---

# CAD

Agentic CAD: Fusion, Onshape and FeatureScript, build123d; skeleton method, fasteners, review, CAM.

## Start with the task

| You are about to | Open first |
|---|---|
| Start or resume a CAD or CAM session | [`cad-start`](../../cad/skills/cad-start/SKILL.md), then [`cad/AGENT.md`](../../cad/AGENT.md) |
| Build or change a skeleton, or a part made from one | [what goes in a skeleton](methods/skeletons.md), then [`cad/METHOD.md`](../../cad/METHOD.md); for a jointed mechanism, [joint vs actuator frames](methods/joint-vs-actuator-frames.md) |
| Choose how to build a part in Onshape | [`cad/METHOD_TRADE.md`](../../cad/METHOD_TRADE.md) |
| Drive Onshape in the browser | the index in [`cad/ONSHAPE_GOTCHAS.md`](../../cad/ONSHAPE_GOTCHAS.md), then the one page for your task |
| Bring a script model into Onshape as STEP, or update one | [`cad/onshape/step-and-python-loop.md`](../../cad/onshape/step-and-python-loop.md) |
| Script Fusion | [`cad/FUSION_GOTCHAS.md`](../../cad/FUSION_GOTCHAS.md): headings first, then the sections you touch |
| Write script geometry (build123d) | [gotchas](gotchas.md); [`sketch-geometry`](../../skills/sketch-geometry/SKILL.md) for any 2-D outline |
| Add a screw, insert, pin or hole | [`screw-modeling`](../../skills/screw-modeling/SKILL.md) |
| Upgrade a mill, or plan a first job on one | [upgrading a mill](methods/upgrading-a-mill.md) |
| Design a bracket, clamp or link that carries load | [`structural-brackets`](../../skills/structural-brackets/SKILL.md) |
| Set or check clearances in an assembly, or fit a bought part | [clearance limits](methods/clearance-claims.md) |
| Edit a part, or call one done | [check each change](methods/check-each-change.md) |
| Design a milled part | [`cad/dfm/CHECKLIST.md`](../../cad/dfm/CHECKLIST.md); a blind pass by the [DFM reviewer](../../cad/agents/cad-dfm-review.md) and the [clearance critic](../../cad/agents/cad-clearance-critic.md) |
| Clean up the outside of a machined part, blend shapes together | [surfacing a machined part](methods/surfacing-a-machined-part.md) |
| Draw or check a 3D-printed part | [printing](methods/printing.md) |
| Model from the owner's sketch or a drawing | write back what you read first ([METHOD §8](../../cad/METHOD.md#8-quality-bar-for-agent-cad)) |
| Change geometry another stream owns | [interface change](methods/interface-change.md) |
| Put several designs on one page (artifact, bake-off) | `python -m cadview page` ([cadview README](../../tools/viewer/README.md)): the whole viewer with a button per model. Never a hand-made toolbar on `createViewer()`: that drops the parts list, show / hide and sections (owner, 2026-12-24) |
| Show a model to the owner or hand it over | [handover hygiene](methods/handover-hygiene.md); [cadview](../../tools/viewer/README.md) for script-built geometry |
| Use the Onshape API or FeatureScript MCP | [`tools/cad/README.md`](../../tools/cad/README.md) first: nothing runs without spend approval |
| Anything else (robot-scale Fusion skeletons, release scorecards, Onshape guides and settings) | [what each CAD document holds](reference.md) |

What went wrong before, and what we do now: [lessons](lessons.md).

## Rules that always apply

1. **Skeleton first, one parametric truth.** A skeleton of sketches, planes and frames only (no solids) is the shared surface; one origin per rigid assembly; one document per part in Fusion, one Part Studio per part in Onshape, each with one Derive of the skeleton (only an early concept may share); values live in sketch dimensions, not a parameter table ([`cad/METHOD.md`](../../cad/METHOD.md) §1-4).
2. **Every part has one owner** (`agent-python`, `agent-fusion`, `human`), recorded on the part. Agents make every part by default, production included; the owner overrides one when they want it by hand. Nobody builds on someone else's part ([METHOD §6](../../cad/METHOD.md#6-ownership)).
3. **Agent parts regenerate, never patch.** After a skeleton edit: fresh Derive plus the part's recipe, then each assembly re-inserted bottom up, then extents, interference and a picture. Owner parts update with Get Latest in the UI ([METHOD §5](../../cad/METHOD.md#5-update-workflow)).
4. **Pick the build route by the trade, and spend zero API calls.** In Onshape the lead is a hybrid: native skeleton and assembly, raw parts from one pasted FeatureScript that reads the skeleton; build123d for local geometry and clearance checks ([`METHOD_TRADE.md`](../../cad/METHOD_TRADE.md), exploration). **A part the owner will edit is the exception: build it with ordinary sketches and features, without asking which** ([hand-over](methods/handover-hygiene.md#a-part-the-owner-will-edit)). Drive Onshape through the browser; REST/MCP calls come from a small yearly pool, default zero, spend only with the owner's go and a ledger line.
5. **Model real parts.** Bought parts from the maker's STEP or drawing, outside exact, every mating face compared with the drawing ([why](lessons.md)); every screw, insert and hole as made. Metric, and socket head cap screws in structural joints, unless a reason is written down ([screw-modeling](../../skills/screw-modeling/SKILL.md)).
6. **Design for the shop while modelling.** Run the [one-minute checklist](../../cad/dfm/CHECKLIST.md) and `draw_check.py`; the limits are in [`cad/dfm/RULES.md`](../../cad/dfm/RULES.md).
7. **One owner per interface.** Geometry another stream owns is never set or derived here: send measured facts and a proposal, model what comes back ([interface changes](methods/interface-change.md)).
8. **Blind critics, two lenses, on every new part before it is called done.** A DFM reviewer and a clearance critic, each a fresh context, report facts with severity and a re-runnable check; only the architect edits and triages. Clash-clean is not makeable ([DFM](../../cad/agents/cad-dfm-review.md), [clearance](../../cad/agents/cad-clearance-critic.md)).
9. **Show the real model.** Real CAD screenshots in the standard view (axis horizontal, motor left, output right, section, parallel projection), tidy tree ([handover hygiene](methods/handover-hygiene.md)); say when a state is saved and ready to open. Script-built geometry: judge it yourself, then show every version in [cadview](../../tools/viewer/README.md); check in per meaningful unit, not per feature, once the direction is settled.
10. **Structure that earns its mass.** Fix the tool directions first, put material on the load lines, print section numbers beside every candidate and let the owner rate them ([structural-brackets](../../skills/structural-brackets/SKILL.md)).
11. **CAM only after the owner approves the CAD;** scratch-post every job; the owner runs the machine ([`cad/AGENT.md`](../../cad/AGENT.md) §5).

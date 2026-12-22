---
owner: cad-architect
status: working
last_reviewed: 2026-12-18
sources: [handbook/cad/README.md, from which this list moved unchanged on 2026-12-22]
---

# What each CAD document holds

**Open it when:** the task table on the [CAD start page](README.md) does not name what you need. One line per document: what is in it and when to read it.

**Method and role** (in [`cad/`](../../cad/README.md))

- [`cad/WORKFLOWS.md`](../../cad/WORKFLOWS.md) · [`workflows.html`](../../cad/workflows.html): the whole method as diagrams. Read first, or to explain it to the owner.
- [`cad/METHOD.md`](../../cad/METHOD.md): the rules (frames, sketch-first, document structure, update cascade, ownership, vendor interfaces, quality bar, review) and the owner's answers to open questions. Read before any skeleton or part work.
- [`cad/AGENT.md`](../../cad/AGENT.md): the CAD agent's role, rules, Fusion MCP setup (local and cloud), CAM, where private project CAD is indexed. Read when setting up or taking the role.
- [`cad/skills/cad-start/SKILL.md`](../../cad/skills/cad-start/SKILL.md): the checklist every CAD session starts with.
- [`cad/METHOD_TRADE.md`](../../cad/METHOD_TRADE.md): running trade of native vs pasted FeatureScript vs build123d in Onshape, timed. Read before choosing how to build a part.
- [`cad/fusion-skeleton/`](../../cad/fusion-skeleton/README.md) ([SPEC](../../cad/fusion-skeleton/SPEC.md)): robot skeleton as one YAML → Fusion frames, export, URDF. Read for robot-scale work.
- [`tools/viewer/README.md`](../../tools/viewer/README.md) (cadview; [agent notes](../../tools/viewer/AGENTS.md), [`.cvz` format](../../tools/viewer/FORMAT.md)): live 3-D view of build123d work while you write it, versions to flip through, embeddable models, hatched to-scale snapshots to sketch on. Use it to show every version of script-built geometry. Its keys are Onshape's defaults wherever Onshape has one, so it doubles as Onshape practice; new keys follow the rule in its agent notes. The owner sketches back in its sketch mode (Shift+S: a pen over the view, kept for good and read back in mm by `python -m cadview pad`); there is no separate sketchpad any more. A viewer change is checked where it is used, not only on 127.0.0.1: `npm run check` drives real Chrome through two foreign frames, a 2560 px screen and sketching with the server out of reach (2026-12-18, after sketch mode broke on the lab while every local check passed).

**Traps**

- [`cad/FUSION_GOTCHAS.md`](../../cad/FUSION_GOTCHAS.md): Fusion API, Derive, cloud MCP, CAM and STEP traps. Skim headings before scripting Fusion; add new ones the same day.
- [`cad/ONSHAPE_GOTCHAS.md`](../../cad/ONSHAPE_GOTCHAS.md): zero-call browser setup, Part Studio UI, skeleton → link → assembly, pasted FeatureScript traps. Read before driving Onshape.

**Review and DFM**

- [`cad/dfm/RULES.md`](../../cad/dfm/RULES.md) and [`CHECKLIST.md`](../../cad/dfm/CHECKLIST.md): 3-axis milling rules with ideal and hard limits; one-minute part check; `tools/draw_check.py`. Read while designing a milled part.
- [`cad/agents/cad-dfm-review.md`](../../cad/agents/cad-dfm-review.md), [`cad-clearance-critic.md`](../../cad/agents/cad-clearance-critic.md): the two reviewer subagents. Link them into a project's `.claude/agents/`.
- [`tools/cad/readiness_assessments/`](../../tools/cad/readiness_assessments/): generic scorecards for CNC, injection moulding, DFA and release gates. Use for a release review; the milling numbers in `cad/dfm/` win where they differ.
- [`skills/screw-modeling/SKILL.md`](../../skills/screw-modeling/SKILL.md): real screws and real holes. Load whenever a model has a fastener.

**Onshape tooling and learning** (in [`tools/cad/`](../../tools/cad/README.md))

- [`tools/cad/README.md`](../../tools/cad/README.md): Onshape workspace: FeatureScript MCP, local API client with a spend lock, community MCP servers. Read before any API use (it never runs without explicit spend approval).
- [`tools/cad/tools/featurescript/cheatsheet.md`](../../tools/cad/tools/featurescript/cheatsheet.md): FeatureScript language quick reference. Keep open while writing a feature.
- [`tools/cad/workflows/`](../../tools/cad/workflows/): Onshape guides for [top-down modelling](../../tools/cad/workflows/top_down_modeling.md), [configurations and variables](../../tools/cad/workflows/configurations_and_variables.md), [sheet metal](../../tools/cad/workflows/sheet_metal.md), [surfacing](../../tools/cad/workflows/surfacing_and_continuity.md). Read when you first use that feature set.
- [`tools/cad/learning/curriculum.md`](../../tools/cad/learning/curriculum.md): a six-level Onshape learning track. For a new agent or person learning Onshape.
- [`tools/cad/settings/README.md`](../../tools/cad/settings/README.md): company settings, materials, drawing templates. Read when setting up a new Onshape account.
- [`tools/cad/industry_pulse/`](../../tools/cad/industry_pulse/changelog_tracker.md): Onshape release tracker and community FeatureScripts. Check before building a feature someone may have published.
- Onshape skills: [`onshape-modeling-workflows`](../../skills/onshape-modeling-workflows/SKILL.md), [`onshape-featurescript`](../../skills/onshape-featurescript/SKILL.md), [`onshape-api-tools`](../../skills/onshape-api-tools/SKILL.md), [`onshape-design-readiness`](../../skills/onshape-design-readiness/SKILL.md).
- [`skills/sketch-geometry/SKILL.md`](../../skills/sketch-geometry/SKILL.md): building 2-D outlines the way a CAD sketch is built.

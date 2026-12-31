---
owner: program-manager
status: working
last_reviewed: 2026-12-16
sources: []
---

# Handbook

Everything we've learned about building robot hardware with AI agents, written so any model (Claude, Gemini, ChatGPT) or person can pick it up. Start at [`INDEX.md`](INDEX.md).

## Where a page goes

- **Here (public):** the *how*. Methods, workflows, gotchas, templates and tools: anything that names no private project, part, number, vendor deal or person.
- **The private project repo:** the *what*. Project facts, requirements, decisions, results. Its project pages link here for the method.

## Domains

| Folder | Covers |
|---|---|
| [`structures/`](structures/) | FEA, mesh studies and GCI, contact, bolts, fatigue |
| [`topopt/`](topopt/) | Topology optimisation: loads, set-up, the box rival, redrawing |
| [`electrical/`](electrical/) | Drives, sensors and encoders, harness, safety circuits |
| [`firmware/`](firmware/) | Flashing, bring-up, stop logic, timing and telemetry, bench motion safety |
| [`testing/`](testing/) | Test stands, motion tests with limits, load cells, measuring actuators |
| [`gears/`](gears/) | Tooth contact, planet sharing, carrier stiffness, rating |
| [`thermal/`](thermal/) | Heat and airflow: lumped models, quiet cooling, fans, ducts, CFD |
| [`em/`](em/) | Magnetic FEA, motors, PCB stators |
| [`cad/`](cad/) | Fusion, Onshape and FeatureScript, build123d, fasteners, CAD review |
| [`pcba/`](pcba/) | KiCad, DRC, blind review, JLCPCB ordering |
| [`libraries/`](libraries/) | Researching, building and publishing parts libraries |
| [`site/`](site/) | humblehustle.dev and the lab |
| [`reporting/`](reporting/) | Owner-facing output: visuals, plots, hub cards, room posts |
| [`agents/`](agents/) | Working across models: room, waker, roles, handoffs, spend |
| [`compute/`](compute/) | The simulation workstation, Slurm, the sim CLI |
| [`robot-learning/`](robot-learning/) | Imitation learning on small arms: LeRobot, SO-101, MuJoCo, teaching pattern |
| [`process/`](process/) | Git workflow, evidence tiers, single truth, PR rules |

## Every domain has the same pages

| Page | Holds | Grows by |
|---|---|---|
| `README.md` | Start here: what we know, the best current method, links | rewrite, kept short |
| `methods/<name>.md` | Step-by-step how-to with the exact commands | a new file per method |
| `lessons.md` | Dated one-liners: what happened, what we do now, source | append, newest first |
| `gotchas.md` | Traps and their workaround | append; delete when fixed |
| `decisions/NNNN-<name>.md` | Why X over Y | a new file; never edited after merge |

Templates: [`_templates/`](_templates/). Each page starts with a header: `owner` (a role), `status` (draft, working, settled), `last_reviewed`, `sources`.

## Rules

1. **A PR that changes how we work updates a page here.** If it changes tools, skills, models or workflows and touches no markdown, the check fails unless the PR body has a `No-docs: <reason>` line.
2. **Learned something? Write it down where every model reads it.** Not only in an agent's private memory: that keeps just a pointer to the page.
3. **Pages stay short:** under 450 lines; split by method.
4. **Run the check before you push:** `python3 tools/handbook/handbook_check.py` (add `--write-index` after adding a page).

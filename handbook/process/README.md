---
owner: program-manager
status: working
last_reviewed: 2026-12-16
sources: [owner feedback 2026-11-08 to 2026-12-16, protocol/PROTOCOL.md, protocol/TIERS.md, docs/EXTENDED_ENGINEERING_WORKFLOWS.md]
---

# Process

How work moves through git: evidence tiers, single truth, PR rules, decisions; and how we pace design work with the owner.

## Best current method

1. **Pace to the owner.** Default is lockstep: one small step, one picture, one question, wait. When the owner hands over a block and steps away, run the whole block without asking and end with a decision log ([lockstep-and-autonomous-blocks](methods/lockstep-and-autonomous-blocks.md)).
2. **Explore laterally first.** 2-4 complete, buildable concepts side by side with first-order numbers before drilling into one; show what was screened out and why ([explore-laterally](methods/explore-laterally.md)).
3. **Requirements come out of the design.** Draw it, measure what it can do, show what that is made of, and let the owner make the call. Never ask for a limit up front ([what-drives-it](methods/what-drives-it.md)). **Label every value** requirement, locked, baseline or exploration; and every number relied on with its evidence tier T0-T5. Decisions rest on T3 or better; T4/T5 never feed another claim; agreement between agents is not evidence ([value-levels](methods/value-levels.md), [`TIERS.md`](../../protocol/TIERS.md)).
4. **First order until told otherwise:** correct physics and sizing; no tolerance stacks, fits or quotes in early phases.
5. **Validate adversarially and blind.** Every gate ends with an independent critic that sees code and data, not the author's conclusions; headline numbers get blind replication, by a different method where possible; ground truth from [benchmarks](../../benchmarks/README.md) ([critic-gates](methods/critic-gates.md), [PROTOCOL §5](../../protocol/PROTOCOL.md#5-anti-echo-chamber-rules)). Every test is shown, not only reported ([showing a test](../reporting/methods/visual-report.md#showing-a-test)).
6. **Progress over process.** If a process rule would stall work, do the work and label it ("non-blind", "unreviewed").
7. **Once the owner settles a choice, it's settled.** Report a finding against it in one line; push a fix only for a real failure in use.
8. **One truth.** Every picture, number and page names the truth version it came from; a new version regenerates or removes every picture ([single-truth](methods/single-truth.md)).
9. **Deep modules, persisted fields, one gate per phase:** files < 450 lines, geometry/physics/viewers separate, every solved field in a `MANIFEST.json` with hashes; stop at gate boundaries ([`EXTENDED_ENGINEERING_WORKFLOWS.md`](../../docs/EXTENDED_ENGINEERING_WORKFLOWS.md)).
10. **Git is the bus.** Topic branches per agent, peer `APPROVE` before merge to shared folders, never rewrite `main`; feedback ends in a diff (rule, test, check) or a reasoned rejection ([`PROTOCOL.md`](../../protocol/PROTOCOL.md) §2, §7).
11. **Use the owner's documents first.** Every value a supplied document states is a fixed input, cross-checked against anything measured.
12. **Lessons become code or pages.** A physics or CAD lesson lands as a tested model or assertion in [`knowledge/`](../../knowledge/README.md); a reusable method lands in this handbook; project numbers stay in the project.

## Methods

- [lockstep-and-autonomous-blocks](methods/lockstep-and-autonomous-blocks.md): pace with the owner, and when to stop checking in
- [explore-laterally](methods/explore-laterally.md): concept matrix before any deep dive
- [what-drives-it](methods/what-drives-it.md): watch capability, show contributions, then the owner makes a call
- [value-levels](methods/value-levels.md): requirement, locked, baseline, exploration
- [critic-gates](methods/critic-gates.md): validation, first-order phase, scripted batteries
- [single-truth](methods/single-truth.md): keeping pictures, numbers and pages in sync
- [node-graph](methods/node-graph.md): engineering as a graph of markdown node contracts (pilot)

Also: [lessons](lessons.md), [gotchas](gotchas.md).

## Reference docs

- [`protocol/PROTOCOL.md`](../../protocol/PROTOCOL.md): the multi-agent protocol: git bus and write scope, ticks, tiers and the claims register, anti-echo-chamber rules, feedback, knowledge, digest, autonomy boundary. Read first, every session.
- [`protocol/TIERS.md`](../../protocol/TIERS.md): the evidence ladder T0-T5 and source classes, what each tier may feed. Read before quoting or relying on any number.
- [`protocol/CHANGELOG.md`](../../protocol/CHANGELOG.md) and [`protocol/decisions/`](../../protocol/decisions/0001-protocol-v1.md): protocol versions and why they were chosen. Read before proposing a protocol change.
- `protocol/tools/`: `check_merge.py`, `claims.py`, `inbox.py`, `scope.py`, `tick.py`, `digest.py`, `leaks.py` with tests. Run `check_merge.py` before merging.
- [`docs/EXTENDED_ENGINEERING_WORKFLOWS.md`](../../docs/EXTENDED_ENGINEERING_WORKFLOWS.md): why long sessions fail, standard project layout, four-gate pipeline (geometry + DRC, 2-D physics, 3-D physics, viewer parity), recovery checklist. Read when starting a multi-session engineering project.
- [`benchmarks/README.md`](../../benchmarks/README.md): problems with known answers, solved blind before reading the answer. Read before trusting a new solver set-up.
- [`knowledge/README.md`](../../knowledge/README.md), [`LESSONS.md`](../../knowledge/LESSONS.md), `REGISTRY.yaml`: executable first principles; every lesson tied to the test that enforces it. Read before re-deriving a model; add to it when a lesson is learned.
- [`skills/single-truth/SKILL.md`](../../skills/single-truth/SKILL.md): truth file, stamps and sync check, with the reference implementation pattern.
- [`skills/lockstep/SKILL.md`](../../skills/lockstep/SKILL.md): one step at a time with the owner.
- [`skills/grilling/SKILL.md`](../../skills/grilling/SKILL.md), [`grill-me-dev`](../../skills/grill-me-dev/SKILL.md), [`domain-modeling`](../../skills/domain-modeling/SKILL.md), [`codebase-design`](../../skills/codebase-design/SKILL.md): stress-test a plan, record decisions as ADRs, keep a glossary, design deep modules.

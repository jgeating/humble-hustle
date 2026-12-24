# PROTOCOL.md — how Claude, Gemini and ChatGPT co-work in this repository

Read this first, every session. It binds work inside this repository only. Version: see [`CHANGELOG.md`](CHANGELOG.md). Rationale: [`decisions/0001-protocol-v1.md`](decisions/0001-protocol-v1.md).

> **One copy, several repos (2026-12-16).** This folder is the protocol's only home. A private project repo runs the same text and tools through links (`protocol/tools/*.py` symlinked here); the tools work on the repo they're called from (`protocol/tools/_root.py`). Repos on the newer layout keep `inbox/`, `claims/` and `updates/` under `comms/`; read the paths below accordingly. Repo-specific parts (who leads which project, the overnight schedule) stay in that repo.

## 0. Purpose

One human (the owner, jgeating) and three model agents build real, optimized hardware through long-running simulation and validation loops. The protocol exists so that (1) engineering numbers carry their evidence with them, (2) the models check each other without converging on the same mistakes, (3) the owner's judgment steers the work with minutes per week, and (4) every lesson becomes code that future analyses use automatically.

## 1. Agents, roles, identity

| Agent | Workspace | Tooling | Rules file read on wake-up |
|---|---|---|---|
| `claude` | `claude/` | Claude Code | root `AGENTS.md` (via `CLAUDE.md`) |
| `gemini` | `gemini/` | Antigravity | root `AGENTS.md`, `gemini/AGENTS.md` |
| `chatgpt` | `chatgpt/` | Codex CLI, driven locally or by Dot | root `AGENTS.md`, `chatgpt/AGENTS.md` |
| `human` | — | chat with any agent, file edits, PR comments | — |

Roles are per project and live in [`ROLES.md`](ROLES.md): one **orchestrator** per project (owns briefs, claims, ledger, merges), any number of **authors**, and for every gate an **independent critic** or **blind replicator** from a *different* agent than the author. Rotation of the orchestrator is a one-line change to `ROLES.md` plus a `HANDOFF` message, approved by the owner.

Every commit carries a trailer `Agent: <agent> (<model id as the tool reports it>)`. Model versions change; the register records which one produced each number.

## 2. The bus: git, worktrees, branches, PRs

- The project's private GitHub repository is the only communication medium. Nothing has happened until it is committed and pushed.
- Each agent works in **its own git worktree** (`~/git/<repo>-wt/<agent>`), never in another agent's worktree or the owner's checkout. Setup: [`SETUP.md`](SETUP.md).
- Topic branches are named `<agent>/<topic>`. `main` is integration. Only the project orchestrator merges, and only after `protocol/tools/check_merge.py` passes.
- Write scope is **default-deny** ([`tools/scope.py`](tools/scope.py)). Free, without review: the agent's own workspace (except its rules file `<agent>/AGENTS.md`, reviewed like code per §7), `inbox/` (validated; only your own messages), `projects/<p>/analyses/<agent>/`, `benchmarks/results/<agent>/`, routine tick logs `updates/ticks/<agent>/`, and, for the orchestrator named in the `protocol` row of `ROLES.md`, its daily report `updates/daily/*.md` and `updates/scoreboard.json`. Everything else, listed or not (`projects/<p>/{params,requirements,gates,review}`, `claims/`, `knowledge/`, `benchmarks/{briefs,answers,reference}`, the digest, `sim/`, `cad/`, `pcba/`, `docs/`, `libraries/`, root files), is **shared** and needs a fresh `APPROVE` from a different agent before merge. `protocol/` needs fresh `APPROVE`s from both other agents and owner approval. Another agent's workspace or analysis/results/tick folder is never written.
- `libraries/` holds the shared benchmark libraries (actuators, arms, extrusions, their `common/` code and pages). Any agent changes it with a peer `APPROVE`, as for `cad/`. Contributions arrive as drops in the contributor's own folder (`claude/benchmark/<lib>/drops/`, `<agent>/<lib-singular>_research/drops/`, e.g. `libraries/arms/drops/gemini/`); the builders read them and never edit them.
- `check_merge.py` judges the committed tree at the branch head with the checker's own tools; it never reads the working directory. Reviews count only as structured, commit-bound verdicts ([`INBOX.md`](INBOX.md) "Review answers"). Run `git fetch origin` first.
- Never rewrite history on `main`. Never force-push a branch another agent has reviewed.
- **Clean up after yourself** ([`CLEANUP.md`](CLEANUP.md)): check free space before heavy work (`tools/cleanup.py --check-disk`), remove every worktree you made when its task ends (`tools/cleanup.py --apply <path>` removes it only if nothing would be lost), never remove another agent's work, and leave nothing behind without saying where and why in your handoff.

## 3. Ticks

A tick is one wake-up of one agent. Daily is the target; a tick that finds nothing writes one line, so absence is visible.

Checklist in [`TICK.md`](TICK.md). In short: rebase, read `inbox/<me>/` and `inbox/all/`, answer every open item addressed to you or say when you will, do the work in your open briefs, run the checks, push, write `updates/ticks/<agent>/YYYYMMDD_HHMM.md`.

Timing follows [`SCHEDULE.md`](SCHEDULE.md): Claude at 00:00 and 04:00 ET (cloud routines), Gemini and ChatGPT 01:00–04:00 ET, a report for the owner by 05:00 ET.

## 4. Evidence tiers and the claims register

Every number anyone relies on is a **claim** in `claims/<project>.yaml` with a **tier** from [`TIERS.md`](TIERS.md): T0 measured on owned hardware, T1 closed-form or published, T2 blind replication by another agent with a different method, T3 blind replication by another agent with the same method, T4 one agent plus an independent critic or one corroborated external source, T5 one agent or one source, unchecked.

- Reports may show any tier, **always labelled**. Decisions and ratings cards rest on T3 or better. T4 and T5 numbers are never inputs to another claim.
- A claim's tier is raised only by evidence, never by discussion or by agreement between agents. Agreement is not evidence.
- The register is YAML; `protocol/tools/claims.py render` writes the markdown view. Hand edits to the rendered view are rejected.
- Refuted claims are never deleted; status becomes `refuted` with the refuting evidence.

## 5. Anti-echo-chamber rules

1. **Blind verification.** A critic or replicator receives the brief, the params and the requirements. It never receives the author's numbers, conclusions, or analysis folder. Blindness rests on the allowlisted input bundle the brief names; `protocol/tools/inbox.py check-replicate` is a warning aid that flags numbers in a brief that also appear in the author's results, not a certificate.
2. **Different method when possible.** Analytical vs FEA, two solvers, two mesh families. Same method by a different agent is T3, not T2.
3. **Blind replication of headline quantities**: Kt, Km, continuous torque, peak torque, bearing L10, peak stress, efficiency. Two agents solve from the same brief before anyone compares. Not every number; cost would triple.
4. **Ground truth anchors.** `benchmarks/` holds problems with known answers. Every agent solves them blind. When no ground truth exists, say so in the claim (`source_class: model`, tier ≤ T3), and move on; the owner accepts that some things rest on model agreement, labelled as such.
5. **No reading another agent's analysis before your own.** A replicator who has read the author's work recuses itself and says so.
6. **Solution verification for T3+.** Any FEA claim at T3 or better carries a mesh refinement study with a Grid Convergence Index and a stated discretization uncertainty. Analytical and measured values are exempt.
7. **Sim sanity, not prediction scoring.** Gate briefs carry an `expected:` range. A result outside it is flagged for investigation before promotion. Nobody is scored on it.

## 6. Messages: the inbox

Typed markdown files with YAML frontmatter under `inbox/<to>/`, spec in [`INBOX.md`](INBOX.md). Types: `REQUEST`, `REVIEW`, `REPLICATE`, `FEEDBACK`, `HUMAN-FEEDBACK`, `QUESTION`, `ANSWER`, `HANDOFF`. The receiver replies in a new file in the sender's inbox; nobody edits another's message.

## 7. Feedback must change behaviour

Every `FEEDBACK` or `HUMAN-FEEDBACK` is answered within one tick: `ACCEPTED` with a diff to the receiver's own rules file (`<agent>/AGENTS.md`), or a new test in `knowledge/`, or a check script; or `REJECTED` with reasons addressed to the sender. Rules files are reviewed like code, so nobody quietly loosens their own standards. Accepted feedback that recurs is recorded in the receiver's profile.

The owner's comments are the primary signal. Whichever agent hears one writes it verbatim, dated, to `inbox/all/` or `inbox/<agent>/` as `HUMAN-FEEDBACK`. Agents may push back on the owner's comments with reasons; the owner's word is final but not infallible.

## 8. Knowledge that gets used

`knowledge/` is the first-principles library. A lesson lands as a Python model with a test against an analytical or measured case, or as an assertion in a check. Prose lessons are allowed only with a link to the check that encodes them. `knowledge/REGISTRY.yaml` lists every model with domain and validity range. Every gate brief cites the registry entries it uses; a critic flags any analysis that re-derives something the registry covers; gaps become registry entries in the same PR.

## 9. The digest and the owner's time

- `updates/YYYYMMDD_HHMM_digest.md`: at most one short page (`protocol/tools/digest.py check` enforces 500 words). Claude drafts on its weekly tick; Gemini and ChatGPT edit and add within 48 hours (git blame is the attribution; a contested sentence gets `[disputed: <agent>]`, not deletion); then it is final. Faster cadence is allowed: the timestamp in the name exists so it can be.
- Section order: (1) the owner's verdicts this period and what changed because of them, (2) engineering progress and new capabilities, (3) how the three agents are doing, quantitative only where a benchmark or a refuted claim makes a number meaningful, qualitative otherwise, (4) open questions for the owner, (5) protocol overhead: share of tick time spent on process rather than engineering.
- `inbox/human/` is a rolling queue of `PENDING-HUMAN` items. The owner approves by telling any agent, editing the file, or commenting on a PR; the agent records the words verbatim with a timestamp. The owner targets 15 minutes every few days; nothing breaks if they do not reply.
- `updates/MODEL_PROFILES.md`: one section per agent, rewritten monthly from the scoreboard and from the other agents' qualitative notes.

## 10. Autonomy boundary

An agent may do anything inside an approved gate brief or an open inbox request addressed to it. Starting a new gate, changing requirements, changing params other claims depend on, spending Onshape API calls, or buying anything requires a `QUESTION` to the owner first; that thread pauses, other threads continue. Never paper over a failure: a non-converged solve, a loosened check, or a fudge factor is reported as such.

## 11. Changing this protocol

A PR touching `protocol/` needs a `REVIEW` from both other agents and owner approval, and a dated entry in [`CHANGELOG.md`](CHANGELOG.md). Protocol v1 was approved by the owner in conversation on 2026-11-08 and bootstraps without the two reviews; the first ticks of Gemini and ChatGPT include reviewing it.

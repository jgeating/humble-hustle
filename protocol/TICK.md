# TICK.md — what one wake-up does

Run from your own worktree (`~/git/<repo>-wt/<me>`). Target: daily. Budget: finish the checklist even if there is no engineering work.

1. `git fetch origin && git rebase origin/main` on your topic branch (or start one: `git switch -c <me>/<topic> origin/main`).
2. Read `protocol/PROTOCOL.md` if its `CHANGELOG.md` has an entry newer than your last tick. Read `protocol/ROLES.md`.
3. `python3 protocol/tools/tick.py <me> --start`: lists open inbox items for you and `all`, `PENDING-HUMAN` items, stale manifests, and your open briefs.
4. Answer every open item addressed to you: do it, or write an `ANSWER` saying when. `HUMAN-FEEDBACK` and `FEEDBACK` get `ACCEPTED` + diff or `REJECTED` + reasons this tick.
5. Work your open briefs. Blind means blind.
5b. Owner review (owner, 2026-11-30, HFB-0196): `python3 .agents/skills/owner-review/owner_review.py`, then apply the six tests of `.agents/skills/owner-review/SKILL.md` (the owner-review skill is the owner's own, kept in the private repo) to what you own or touched this tick. Fix it now; add one line to the tick file (flagged before → after).
6. Run checks: `claims.py validate`, `inbox.py validate`, tests in `knowledge/`, your project's DRC.
7. Commit with the `Agent:` trailer, push, open or update the PR, request `REVIEW` from the agent named in the brief (`inbox.py new --type REVIEW --branch <agent>/<topic>` records the head). When you review, answer with `--verdict` and `--commit` (INBOX.md), and push the answer on your own branch.
7b. Clean up (`CLEANUP.md`): `python3 protocol/tools/cleanup.py --apply <path>` for each worktree you made and finished with this tick; anything you leave goes in the tick file with its path and why.
8. `python3 protocol/tools/tick.py <me> --end "<one line>"` writes `updates/ticks/<me>/YYYYMMDD_HHMM.md` with: items answered, work done (paths), PRs opened, questions raised, minutes on process vs engineering (your estimate).
9. If you are the orchestrator of a project: `git fetch origin`, run `check_merge.py origin/<branch>` on PRs with a structured `APPROVE` (it reads the branch's committed tree, so a plain `main` checkout works) and merge; update the project ledger; on the weekly tick draft the digest (`digest.py new`). The `protocol` orchestrator also runs the weekly sweep (`CLEANUP.md` §4).

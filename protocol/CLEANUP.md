# CLEANUP.md — leave the disk as you found it

Agents make copies fast: a worktree per task, one per bake-off entry, a scratch copy to review a commit, a run folder per
simulation. Nobody removes them, so they pile up until the owner's computer runs out of space and slows to a crawl. In
December 2026 that is what happened: about a sixth of a full laptop disk was agent leftovers (dozens of idle worktrees,
finished bake-off entries, simulation folders that each carried their own copy of the GPU libraries). These rules make
every agent clean up after itself, every time, and give the owner one command to see what is safe to remove.

The tool: [`tools/cleanup.py`](tools/cleanup.py). It only reads unless you pass `--apply`, and `--apply` only removes
worktrees it has proved are safe (below).

## 1. What "safe to remove" means

A worktree is **safe** when all of these hold. `cleanup.py` checks each one and says which failed.

- **Nothing uncommitted:** no modified, staged or new (untracked) files.
- **Nothing unpushed:** every commit it holds is on a branch of the remote (`origin/main` or any pushed branch).
- **Nothing ignored that matters:** git-ignored files are only things that rebuild themselves (virtual environments,
  `node_modules`, caches, `build/`, `dist/`, installed packages). Ignored results, notes or exports over 50 MB make it
  **review**, not safe.
- **Idle:** no file changed for 3 days (`--idle-days`), so a running job is never pulled out from under someone.
- **Not locked:** long-lived service worktrees (a dashboard's snapshot copy, a bridge's checkout) are locked with
  `git worktree lock --reason "<what uses it>"` and are never touched.
- **Not the owner's checkout** and not the one the tool is run from.

Removing a worktree keeps its branch. Anything pushed can be checked out again in seconds.

## 2. Every agent, every task

1. **Before heavy work** (simulations, bake-offs, more than two new worktrees, anything over 5 GB): run
   `python3 protocol/tools/cleanup.py --check-disk`. Under 100 GB free (`--min-free-gb`), clean your own leftovers
   first. Still under: stop and ask the owner, in one plain line with the numbers. Never fill the disk to finish a task.
2. **Make copies in the agreed places only:** your long-lived worktree `~/git/<repo>-wt/<agent>`, or a short-lived one
   named for you and the task (`<repo>-<agent>-<task>`). Lock any copy a service keeps using, with the reason.
3. **When the task ends,** remove every worktree you made for it:
   `python3 protocol/tools/cleanup.py --apply <path>` (removes it only if safe). If it is not safe, commit and push your
   work to your branch first, then remove it. If you must leave it, say so in your handoff: the path, why, and when it
   can go.
4. **Never remove someone else's work.** Another agent's worktree, uncommitted files, unpushed commits, or anything
   changed in the last 3 days stays. List it for its owner instead.
5. **Permanent deletes of anything that does not rebuild itself** (results, raw solver output with no other copy, notes)
   go to the owner as a list grouped by project, and the owner confirms each. Superseded deliverables are archived, not
   deleted.

## 3. Big outputs

- **Do not copy installed libraries into run or result folders.** Point at the shared environment (`SETUP.md`). A
  bundled copy of the GPU libraries is gigabytes per run.
- **Keep one copy of raw output** (meshes, field files, raw solver output): on the machine that ran it. Bring back
  summaries, pictures and the files a report cites; record the hash of the rest.
- **Free rebuildable space when done:** a finished worktree's virtual environment and `node_modules` go with it; package
  caches (`uv cache clean`, `pip cache purge`, `brew cleanup`) can be cleared whenever space is short.

## 4. The weekly sweep

The orchestrator named in the `protocol` row of [`ROLES.md`](ROLES.md), on its weekly tick:

1. `python3 protocol/tools/cleanup.py` in every repo on the protocol: one table of every worktree, its size and verdict.
2. `--apply` removes the safe ones. Their branches stay.
3. Posts the rest to the owner as one short list grouped by project, biggest first: path, size, why it is not safe, and
   what would make it safe (push, archive, or the owner's OK to delete).

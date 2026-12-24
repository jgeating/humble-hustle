---
owner: structures
status: working
last_reviewed: 2026-12-16
sources:
  - owner feedback 2026-11-26 to 2026-11-30 (where and how to run solves)
  - tools/sim/README.md, tools/sim/hifi/README.md
---

# Compute

The simulation workstation: Slurm, the sim CLI, fast lane then hi-fi lane.

## Best current method

The set-up (laptop as brain, workstation as muscle over a private network, Slurm, solvers in pinned Apptainer images, the `sim` CLI) is in [`tools/sim/README.md`](../../tools/sim/README.md). How to use it:

1. **Heavy work goes to the workstation.** Anything over about 2 minutes or more than one core goes through `sim submit`; the laptop runs quick checks, single-threaded geometry and figures only. Probes that might hang count too.
2. **`--dry-run` first,** then submit, then `sim wait <run_id> --fetch` as a background command. Chain dependent steps with `--after <run_id>`.
3. **Fast lane first:** a new study's first runs take minutes, so the owner can check BCs and assumptions; overnight is the ceiling for any first campaign. Mesh refinement and GCI come after.
4. **Hi-fi twin on idle cores:** submit the finer version with `--hifi` (held, requeueable, displaced by active jobs) in chunks of tens of minutes, ordered so the first chunks already give a usable set ([`hifi/README.md`](../../tools/sim/hifi/README.md)). The coarse number stays the claim until the hi-fi result passes the usual checks.
5. **Size jobs by memory, not cores.** Fine 3-D meshes take ~17-18 GB each; budget runtime from a measured per-step time.
6. **Git is for milestones, not runs.** Each run folder records the source commit and the uncommitted diff; summaries come home; raw results are pruned after 30 days, so `sim keep` any run a claim or MANIFEST cites.
7. **Images before interactive viewers:** render stills and slider frame sequences headless (ParaView `pvpython`, PyVista `off_screen`); the interactive GUI (pvserver) is the last resort.
8. **Kill what you started.** After a timed-out shell call, find and stop its solver child process.

## Methods

- [Network watchdog](methods/network-watchdog.md)
- [Using the shared workstation](methods/shared-workstation.md): for invited people, from first login to GPU jobs

## Reference docs

- [`tools/sim/README.md`](../../tools/sim/README.md): architecture, the `sim` CLI (`sync`, `submit`, `wait`, `status`, `cancel`, `keep`, `fetch`), run folders, the utilization dashboard, retention rules. Read before the first submit. Its links to the machine's handoff and spec files point to private documents.
- [`tools/sim/hifi/README.md`](../../tools/sim/hifi/README.md): the hi-fi lane, how the filler holds and releases jobs without Slurm preemption, deploy and stop. Read before queuing a fine twin.
- [`tools/sim/JOB_SPEC.md`](../../tools/sim/JOB_SPEC.md): job-file format for a git-queue front door. Deferred, not in use; read only if building that runner.
- `tools/sim/examples/`: a Poisson smoke case for testing the path end to end.
- [`docs/EXTENDED_ENGINEERING_WORKFLOWS.md`](../../docs/EXTENDED_ENGINEERING_WORKFLOWS.md): manifests, solver pinning and phase gates that every run feeds ([structures](../structures/README.md)).

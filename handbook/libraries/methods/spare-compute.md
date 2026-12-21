---
owner: library-master
status: working
last_reviewed: 2026-12-21
sources: [libraries/common/spare.py, libraries/common/groups.py, libraries/spare/pins.json]
---

# Spare compute: maturing the libraries with allowance that would expire

**Use it when:** a model has allowance left shortly before its reset, or when changing which library gets it.
**Result you get:** one library matured per run, recorded by share of spend, visible on the group dashboards.

## The list

`libraries/spare/shares.json`, built by `python3 libraries/common/spare.py` (the dashboard build runs it too):

| Field | Meaning |
|---|---|
| `maturity_pct` | 0.4 × share with the key specs + 0.3 × share with the full set + 0.3 × share checked (vendor lists: website, profile, site checked; shops: website and place, machine list, machine list checked) |
| `share_pct` | auto: need = 1 − maturity, ×1.5 for a focus library, in proportion, 3–40 %; a pin in `libraries/spare/pins.json` always wins and the rest scale to fill |
| `spent_pct_30d` | this library's part of the meter points spent by spare runs in the last 30 days |
| `next` | the runnable library furthest below its share |

The owner pins a library by adding `"<id>": <percent>` to `pins.json`. Every run leaves a line in
`libraries/<lib>/spare_runs.jsonl` (date, model, points, minutes, drop, records, result), so one ship publishes the
drop and its record together. Motors and actuators keep a share but are not runnable yet (no drop path of their own;
the actuator build also writes `libraries/explorer/`, which `tools/ship_library.py` refuses).

## The runner (private, in the team's repository)

An hourly check reads the model's meter. Within 12 hours of its reset, with at least 3 points spare above the
reserve, it starts one run on `next` in a fresh worktree of origin/main: about 45 minutes, one drop file, the
library's own schema and rules (cite a page per value, null beats a guess, never log in or submit anything). Then it
appends the run line and ships with `tools/ship_library.py`. A deferral from the model's budget guard ends that week's
runs; it is never retried.

Version one (2026-12-21) runs ChatGPT only: it is the one model whose remaining allowance and reset time can be read.
Claude and Gemini join when theirs can.

## Dashboards

`libraries/dashboard/groups.json` (`common/groups.py`) feeds the three group dashboards: Vendor lists, Product
libraries, Component libraries. Per library it carries size and growth, maturity and top gaps, the spare share
and spend, and what changed in the last 7 days.

## Check it worked

- `python3 libraries/common/spare.py` prints every library with a share, and the shares sum to 100.
- After a run: a new `spare_runs.jsonl` line and, when records came back, a `drops/chatgpt/chatgpt_n_spare_*` file on main.

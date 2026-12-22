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
| `maturity_pct` | 0.3 × share with the key specs + 0.2 × full set + 0.2 × checked + 0.3 × share with a picture on the page (counted from the library's thumbnail index). Vendor lists: website, profile, site checked, then logo; shops: website and place, machine list, machine list checked, then pictures. Pictures weigh as much as key specs because a record without one is hard to recognise (owner, 2026-12-21) |
| `share_pct` | auto: need = 1 − maturity, ×1.5 for a focus library, in proportion, 3–40 %; a pin in `libraries/spare/pins.json` always wins and the rest scale to fill |
| `spent_pct_30d` | this library's part of the run minutes spent by spare runs in the last 30 days (minutes, because the three models' meters are in different units; points stay in each run line) |
| `next` | the runnable library furthest below its share |

Pins today: grippers 30 % (owner, 2026-12-21). The owner pins a library by adding `"<id>": <percent>` to `pins.json`. Every run leaves a line in
`libraries/<lib>/spare_runs.jsonl` (date, model, points, minutes, drop, records, result), so one ship publishes the
drop and its record together. Motors and actuators keep a share but are not runnable yet (no drop path of their own;
the actuator build also writes `libraries/explorer/`, which `tools/ship_library.py` refuses).

## The runner (private, in the team's repository)

An hourly check reads each model's weekly meter without spending a model turn: ChatGPT through its budget guard,
the Claude desktop app's usage card and the Antigravity CLI's `/usage` command (percent used and the reset time). Spare =
share of the week gone − share used − 2 points. A model runs when:

- its reset is under 12 hours away and it has at least 3 points spare (allowance that would expire), or
- it is 00:00–05:00 New York time and it is at least 20 points under pace (far behind): one catch-up run a night.

A run takes `next` in a fresh worktree of origin/main (a library another model took the same hour is skipped): about
45 minutes, one drop file in `drops/<model>/`, the library's own schema and rules (pictures first, cite a page per
value, null beats a guess, never log in or submit anything). Then it appends the run line and ships with
`tools/ship_library.py`. Claude runs on its cheaper mid-size model and Gemini on its default agent model. A deferral
from ChatGPT's budget guard ends that week's ChatGPT runs; it is never retried.

Claude's meter comes from the desktop app: a scheduled task there saves the app's usage card (weekly percent and
reset time) to a file every hour, and the runner reads that file. The app keeps its own sign-in fresh; the command-line
`/usage` is only a fallback, because its sign-in lapses every few days. A reading older than 3 hours counts as none,
and the runner skips Claude until it has one.

## Dashboards

`libraries/dashboard/groups.json` (`common/groups.py`) feeds the three group dashboards: Vendor lists, Product
libraries, Component libraries. Per library it carries size and growth, maturity and top gaps, the spare share
and spend, and what changed in the last 7 days.

## Check it worked

- `python3 libraries/common/spare.py` prints every library with a share, and the shares sum to 100.
- After a run: a new `spare_runs.jsonl` line and, when records came back, a `drops/<model>/<model>_n_spare_*` file on main.

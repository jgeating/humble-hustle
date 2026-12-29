---
owner: cad-architect
status: draft
last_reviewed: 2026-12-28
sources:
  - owner, 2026-12-23: add the rule "decide what passes before you simulate"
  - owner, 2026-12-28: performance is watched, not given a limit first. Sorting numbers into physical limits and performance is our reading of that, not their words
  - Claude's 3D Builds guides (Anthropic, read 2026-12-22), which set the pass marks before solving and never count "unknown" as a pass; reworded here
---

# Write the physical limits before you simulate; watch the rest

**Use it when:** any FEA or topology optimisation, quick runs included.
**Result you get:** a table of physical limits written before the solve, with a verdict on each after it, and a list of what the design can do, with no verdict.

## Two kinds of number

| | Physical limit | Performance |
|---|---|---|
| What it is | Past it, something breaks, lets go, overheats, hits or hurts someone | How well it works |
| Examples | Yield, a joint opening or slipping, fatigue life, buckling, a winding's rated temperature, parts touching, a pinched finger | Stiffness, tip movement, hold time, speed, noise, mass |
| Before the solve | Write the limit and its source | Write only where and how it is read |
| After the solve | Pass, fail or unknown | The number, what it is made of, what moved ([what drives it](../../process/methods/what-drives-it.md)) |

Performance becomes a physical limit when it causes one: movement that makes two parts touch is judged as a gap. Once the owner makes a call on a performance number, it goes in the limits table with its date. **Never ask for one so the table looks complete.**

## Steps

1. **Before solving,** write `limits.md` in the case folder: one line for each load case and each physical limit. List the performance numbers under it, with where each is read and no limit.

   | Load case | What is judged | Limit | Where the limit comes from | Result | Verdict |
   |---|---|---|---|---|---|
   | Peak load, arm out | Lowest safety factor on yield | ≥ 2.0 | Assumption, to confirm | | |
   | Peak load, arm out | Gap between the elbow cover and the link | > 0 mm, never touching | Clearance in the CAD | | |
   | Preload only | Bolted faces stay closed | No gap | Joint design | | |

   (Example values. Use your project's own.)

   Say how the number is read: where, how far from a contact edge, peak or averaged over what length. Stress at a contact edge may never settle; choose the averaged reading before solving.
   **Trace each load the same way:** where it came from (a motion run, a motor's rating, a hand case), the arithmetic, and which face it lands on. List the loads you left out.
2. **Say where each limit comes from:** a call the owner has made, a standard, a maker's figure, or your own assumption. An assumption is fine on a first run, as long as it is called one.
3. **Submit.** Keep `limits.md` inside the folder you submit, not beside it. `sim submit` copies that folder into the run, so the run itself shows that the limits came first.
4. **After solving,** fill in the last two columns. Use one word for each verdict:
   - **Pass:** the result meets the limit, by more than the mesh study says the number can still move.
   - **Fail:** it does not.
   - **Unknown:** the solve can't say. The mesh has not settled, the solver stopped early, or the joint, contact or material that decides it was not in the model. **Unknown is never a pass.**
5. **Never loosen a physical limit, a safety allowance or a material figure after seeing the result.** If a limit was wrong, write the new one with its reason beside the old one, and leave both in the report. If the design changes material, its limits change by the same rule: write the new ones, dated, before reading the next result.
6. Put the finished table at the top of the report, then the performance numbers with their breakdown. Name the driver in one line: the load case, the margin and the riskiest area.
7. **Keep one or two load cases hidden from the agent designing the part** (owner, 2026-12-24). The reviewer picks them (a different direction, a modest overload, a misuse), writes them and their limits before the design is done, and runs them at the end. If one fails, tell the designer what failed, fix it, and pick a fresh hidden case. Use this when a decision rests on the part, not on first coarse runs. A hidden case must follow from the brief or from how the part will really be used, with its source written like any other limit. Once it has run, pass or fail, it joins the visible table for good.

## Check it worked

- Every load case that was run has at least one line, and no verdict is blank.
- The `limits.md` in the run's `inputs/` folder shows the same limits as the report. Any difference has its reason written beside it.

## Known limits

- A pass covers only the loads in the table. List the likely misuse and the arm or joint positions you did not run.
- A fail on an early concept is a finding to act on, not a question for the owner.

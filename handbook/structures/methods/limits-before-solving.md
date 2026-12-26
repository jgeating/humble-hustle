---
owner: structures
status: draft
last_reviewed: 2026-12-25
sources:
  - owner, 2026-12-23: add the rule "decide what passes before you simulate"
  - Claude's 3D Builds guides (Anthropic, read 2026-12-22), which set the pass marks before solving and never count "unknown" as a pass; reworded here
---

# Decide what passes before you simulate

**Use it when:** any FEA or topology optimisation, quick runs included.
**Result you get:** a table of limits written before the solve, and a verdict on each line after it: pass, fail or unknown.

## Steps

1. **Before solving,** write `limits.md` in the case folder: one line for each load case and each number you will judge.

   | Load case | What is judged | Limit | Where the limit comes from | Result | Verdict |
   |---|---|---|---|---|---|
   | Peak load, arm out | Lowest safety factor on yield | ≥ 2.0 | Assumption, to confirm | | |
   | Peak load, arm out | Tip deflection | ≤ 1.0 mm | Project requirement | | |
   | Preload only | Bolted faces stay closed | No gap | Joint design | | |

   (Example values. Use your project's own.)

   Say how the number is read: where, how far from a contact edge, peak or averaged over what length. Stress at a contact edge may never settle; choose the averaged reading before solving.
   **Trace each load the same way:** where it came from (a motion run, a motor's rating, a hand case), the arithmetic, and which face it lands on. List the loads you left out.
2. **Say where each limit comes from:** a project requirement, a standard, a maker's figure, or your own assumption. An assumption is fine on a first run, as long as it is called one.
3. **Submit.** Keep `limits.md` inside the folder you submit, not beside it. `sim submit` copies that folder into the run, so the run itself shows that the limits came first.
4. **After solving,** fill in the last two columns. Use one word for each verdict:
   - **Pass:** the result meets the limit, by more than the mesh study says the number can still move.
   - **Fail:** it does not.
   - **Unknown:** the solve can't say. The mesh has not settled, the solver stopped early, or the joint, contact or material that decides it was not in the model. **Unknown is never a pass.**
5. **Never loosen a limit, a safety allowance or a material figure after seeing the result.** If a limit was wrong, write the new one with its reason beside the old one, and leave both in the report. If the design changes material, its limits change by the same rule: write the new ones, dated, before reading the next result.
6. Put the finished table at the top of the report.
7. **Keep one or two load cases hidden from the agent designing the part** (owner, 2026-12-24). The reviewer picks them (a different direction, a modest overload, a misuse), writes them and their limits before the design is done, and runs them at the end. If one fails, tell the designer what failed, fix it, and pick a fresh hidden case. Use this when a decision rests on the part, not on first coarse runs. A hidden case must follow from the brief or from how the part will really be used, with its source written like any other limit. Once it has run, pass or fail, it joins the visible table for good.

## Check it worked

- Every load case that was run has at least one line, and no verdict is blank.
- The `limits.md` in the run's `inputs/` folder shows the same limits as the report. Any difference has its reason written beside it.

## Known limits

- A pass covers only the loads in the table. List the likely misuse and the arm or joint positions you did not run.
- A fail on an early concept is a finding to act on, not a question for the owner.

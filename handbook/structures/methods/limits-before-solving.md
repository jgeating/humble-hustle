---
owner: structures
status: draft
last_reviewed: 2026-12-23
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
2. **Say where each limit comes from:** a project requirement, a standard, a maker's figure, or your own assumption. An assumption is fine on a first run, as long as it is called one.
3. **Submit.** `sim submit` copies the case folder into the run, so the run itself shows that the limits came first.
4. **After solving,** fill in the last two columns. Use one word for each verdict:
   - **Pass:** the result meets the limit, by more than the mesh study says the number can still move.
   - **Fail:** it does not.
   - **Unknown:** the solve can't say. The mesh has not settled, the solver stopped early, or the joint, contact or material that decides it was not in the model. **Unknown is never a pass.**
5. **Never loosen a limit, a safety allowance or a material figure after seeing the result.** If a limit was wrong, write the new one with its reason beside the old one, and leave both in the report.
6. Put the finished table at the top of the report.

## Check it worked

- Every load case that was run has at least one line, and no verdict is blank.
- The `limits.md` in the run's `inputs/` folder shows the same limits as the report. Any difference has its reason written beside it.

## Known limits

- A pass covers only the loads in the table. List the likely misuse and the arm or joint positions you did not run.
- A fail on an early concept is a finding to act on, not a question for the owner.

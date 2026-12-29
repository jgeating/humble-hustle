---
owner: cad-architect
status: draft
last_reviewed: 2026-12-25
sources:
  - owner, 2026-12-25: roll in five checks before trusting an FEA result
  - "FEMis (test1card, Apache-2.0, commit 378f33e): the checks, reworded and cut to what we lacked"
  - "tests with planted faults: knowledge/structures/tests/test_fea_checks.py"
---

# Five checks before trusting an FEA number

**Use it when:** any FEA result is about to be shown, compared or built on. First coarse runs too: checks 1, 2 and 5 cost seconds.
**Result you get:** pass, fail or unknown on five lines, at the top of the report beside the [table of limits](limits-before-solving.md). Until all five pass, call the number a **diagnostic**, not a result.

## The checks

[`knowledge/structures/fea_checks.py`](../../../knowledge/structures/fea_checks.py) runs them for ngsolve.

| # | Check | Passes when | What it catches |
|---|---|---|---|
| 1 | **Units and mass** (`weight`) | The model weighs what the CAD says, within 1 % | Wrong density units, a body the mesher dropped |
| 2 | **Forces balance** (`balance`) | The load that arrived is the load you meant, direction included, and the reactions cancel it within 1 %. Moments too | A load on a face name that does not exist, a sign, a lost contact |
| 3 | **One fixed spot** | The number is read at the same place, the same way, on every mesh. The place was chosen before solving | "The maximum" wandering to another corner |
| 4 | **Mesh error** (`settles`) | Three meshes close in, and the error left is smaller than the gap to the limit (pass `limit=`) | A peak at a sharp corner, which climbs for ever |
| 5 | **By hand** (`near_estimate`) | Within about 1.3 times a beam, plate or joint formula written before the solve. For deflection and section averages, not for a peak | Everything the other four miss |

## Steps

1. Write the hand estimate and the reading spot into `limits.md`, before solving.
2. Pass `intended=` to `balance`. Reactions always cancel whatever load was applied, so a load that is backwards or ten times too big still balances.
3. If check 4 fails, there is no peak stress to report. Model the real fillet, or read the stress a stated distance from the corner. Deflection from the same run can still be good.
4. **For a peak** at a fillet or contact edge, compare the section's average stress by hand, or multiply it by a published notch factor first.
5. If check 5 fails, find out which of the two is wrong before touching either.
6. A shape from topology optimisation is a concept: rebuild it as clean CAD, mesh it again, and run all five on that.

**Contact runs, two more:** the number you read moves under 1 % over the last passes, and every screw shows its set preload before the outside load goes on.

**When you don't know how stiff the mounting is,** solve it stiff, likely and soft, and show all three. In one published bracket the stiff version alone halved the peak stress.

**When supports or heat are in doubt,** two more, each one extra solve: with no supports a solid has six motions at zero frequency (more means a loose body); a one-material part held at three points and warmed evenly shows no stress (any stress means it is held too much).

## Check it worked

Solve [B-005](../../../benchmarks/briefs/B-005_pressurised_tube.md) and [B-006](../../../benchmarks/briefs/B-006_sharp_corner_bracket.md) with your solver first. On B-006 the bracket's movement settles within 0.1 % while its corner stress rises about 37 % each time the mesh halves.

## Known limits

- All five can pass on a model of the wrong thing: wrong load, wrong joint, wrong material. None of them is a measurement.
- `settles` needs a number that moves one way. Contact runs often bounce: it then says unknown, and so should the report.

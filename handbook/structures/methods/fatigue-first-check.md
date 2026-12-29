---
owner: cad-architect
status: draft
last_reviewed: 2026-12-25
sources:
  - owner, 2026-12-25: start fatigue checks with pyLife
  - CAD architect's review, 2026-12-25
  - MIL-HDBK-5J, 6061-T6 and 7075-T6 fatigue formulas
  - "pyLife 2.3.1 (Bosch, Apache-2.0), checked against ASTM E1049's counting example and a hand damage sum, 2026-12-25"
---

# Will it crack from repeated load? A first check

**Use it when:** a part sees more than about 10,000 load cycles and its local stress, notch included, swings by more than about a third of yield. Below 10,000 cycles, when the local swing comes near yield. **Bolts: always.**
**Result you get:** the share of the part's life used up, with its scatter. A screening number, not a certificate.

## Steps

1. **Stress swing, not peak.** Solve the two ends of the cycle, subtract the stress tensors, then take the swing. Subtracting two von Mises values loses the sign. Read it at a real fillet, on a mesh that passed [the five checks](checks-before-trusting.md).
2. **Material curve** (stress against cycles) for that alloy, temper, surface and load ratio, with its source written beside it. Use a curve that about 97.5 % of parts survive, not the average one (`transform_to_failure_probability(0.025)` before the damage sum, with the curve's scatter `TS` or `TN` given: without it nothing changes). A polished-sample curve is not a machined part. Aluminium has no safe stress below which it lasts for ever.
   **Smooth bars, along the grain** (MIL-HDBK-5J, public: 6061-T6 fig. 3.6.2.2.8, 55 tests; 7075-T6 fig. 3.7.6.1.8(a), 130 tests). Stress amplitude for loads that fully reverse, in MPa. For any other alloy or temper (7075-T73 included) find its own curve:

   | Cycles | 6061-T6, average | 6061-T6, 97.5 % survive | 7075-T6, average | 7075-T6, 97.5 % survive |
   |---|---|---|---|---|
   | 100,000 | 175 | 140 | 271 | 202 |
   | 1 million | 138 | 111 | 213 | 162 |
   | 10 million | 109 | 88 | 170 | 132 |

   Formulas, with R = lowest / highest stress and the highest stress in ksi: 6061 log₁₀(cycles) = 20.68 − 9.84 · log₁₀(S), S = highest × (1 − R)^0.63. 7075 log₁₀(cycles) = 18.22 − 7.77 · log₁₀(S − 10.15), S = highest × (1 − R)^0.62. The 97.5 % columns take 1.96 × the scatter (0.48 and 0.626) off the log. Don't read past 10 million cycles: the 7075 formula flattens out, and that is not a safe stress. A milled surface does worse. 7075 is 45 to 55 % better than 6061 here, less than its 80 % gain in yield (72 against 40 ksi in these tests). Use the local stress, notch included.
3. **Count the cycles** in the load history with `pylife.stress.rainflow`, then add up damage with `pylife.strength.fatigue`: `miner_haibach()` for steel, `miner_elementary()` for aluminium. Never `miner_original()`, which counts small swings as harmless.
4. **Mean stress:** correct for it if the part is loaded one way (`pylife.strength.meanstress`).
5. **Stop at a damage sum of 0.3, not 1.0**, unless you have tests. That is the lowest value the FKM guideline suggests (cited in pyLife's `miner.py`). It covers the error of adding damage up, not the scatter between parts: step 2 covers that.
6. **Bolts:** the thread's own limit is low whatever the grade. VDI 2230 gives an amplitude of 0.85 · (150/d + 45) MPa for threads rolled before heat treatment: 81 MPa at M3, 70 MPa at M4. Formula taken from the [free bolt calculator](bolt-margins.md), not from the standard itself. The bolt only feels its share of the outside pull, as long as the joint stays closed.

## Traps

- **pyLife's counters return only closed loops.** The rest sits in `detector.residuals` and is silently left out, and it holds the biggest swing. In the standard's example that is the only full-range swing, 9 units. Run a repeating history through the counter twice and keep the second pass, or count the residual as half cycles.
- `range` in a load table is the full swing; the curve takes half of it. The library halves it for you, so don't halve it first.

## Check it worked

[B-008](../../../benchmarks/briefs/B-008_fatigue_damage.md) has the known answer. If your damage comes out hundreds of times too small, the residual was dropped.

## Known limits

- Not for welds, printed parts across their layers, threads (beyond the bolt limit in step 6), or anywhere the metal yields each cycle.
- None of our parts has been fatigue tested. Compare designs with it; don't promise a life.

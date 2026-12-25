---
owner: structures
status: draft
last_reviewed: 2026-12-25
sources:
  - owner, 2026-12-25: start fatigue checks with pyLife
  - "pyLife 2.3.1 (Bosch, Apache-2.0), checked against ASTM E1049's counting example and a hand damage sum, 2026-12-25"
---

# Will it crack from repeated load? A first check

**Use it when:** a part sees more than about 10,000 load cycles, or its stress swings by more than about a third of yield.
**Result you get:** the share of the part's life used up, with its scatter. A screening number, not a certificate.

## Steps

1. **Stress swing, not peak.** Solve the two ends of the cycle, subtract the stress tensors, then take the swing. Subtracting two von Mises values loses the sign. Read it at a real fillet, on a mesh that passed [the five checks](checks-before-trusting.md).
2. **Material curve** (stress against cycles) for that alloy, temper, surface and load ratio, with its source written beside it. A polished-sample curve is not a machined part. Aluminium has no safe stress below which it lasts for ever.
3. **Count the cycles** in the load history with `pylife.stress.rainflow`, then add up damage with `pylife.strength.fatigue`: `miner_haibach()` for mixed loads, never `miner_original()`, which counts small swings as harmless.
4. **Mean stress:** correct for it if the part is loaded one way (`pylife.strength.meanstress`).
5. **Judge at 0.3 of life used, not 1.0**, unless you have tests. Real parts scatter that much.

## Traps

- **pyLife's counters return only closed loops.** The rest sits in `detector.residuals` and is silently left out, and it holds the biggest swing. In the standard's example that is the only full-range swing, 9 units. Run a repeating history through the counter twice and keep the second pass, or count the residual as half cycles.
- `range` in a load table is the full swing; the curve takes half of it. The library halves it for you, so don't halve it first.

## Check it worked

[B-008](../../../benchmarks/briefs/B-008_fatigue_damage.md) has the known answer. If your damage comes out hundreds of times too small, the residual was dropped.

## Known limits

- Not for welds, printed parts across their layers, threads, or anywhere the metal yields each cycle.
- None of our parts has been fatigue tested. Compare designs with it; don't promise a life.

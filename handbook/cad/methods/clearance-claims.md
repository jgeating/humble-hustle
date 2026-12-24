---
owner: cad-architect
status: draft
last_reviewed: 2026-12-24
sources:
  - owner, 2026-12-24 (clearance limits saved with each assembly; go/no-go gauges)
  - ideas from CAD Khana (cyberchitta) and the K-Dense lab hardware skill, written our own way
---

# Clearance limits that travel with the assembly

**Use it when:** an assembly has parts that move, or a part must take something bought.
**Result you get:** one command that re-checks every limit through the motion after each change: PASS, FAIL or UNKNOWN.

## Steps

1. Beside the assembly script, keep a list of claims with [`clearance_claims.py`](../../../cad/tools/clearance_claims.py): `NoClash` for all pairs, `Gap` for each running clearance, with threads and press fits named in `allow`.
2. List the poses: both stops of each joint, steps between them, and **the combined corners of joints that share a centre**. One joint at a time is not enough.
3. Add gauges for bought parts. `Fits` is the largest mating part the requirement allows; it must not touch metal. `Keeps` is the metal that must remain. **Size gauges from the requirement or the maker's drawing, never from the model's own numbers.**
4. Run it after every change, and put the result in the handover.

## Check it worked

- The check first plants a fault for every claim, and that claim must catch it.
- Read the "allowed to overlap" list: a wide `allow` hides clashes. Name the pairs narrowly; `("m_*", "*")` skipped 35 motor pairs in one trial.
- UNKNOWN is never a pass. It means a pair could not be measured in time, or a claim matched no part.

## Known limits

- It sees only the poses you list, and only parts in the assembly. Put the screws in.
- A blind clearance critic still reviews every new part.

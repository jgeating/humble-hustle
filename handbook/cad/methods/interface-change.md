---
owner: cad-architect
status: working
last_reviewed: 2026-12-16
sources: [owner feedback 2026-11-27, 2026-11-28]
---

# Interface change across streams

**Use it when:** the CAD you own needs a change to geometry another session owns (a motor's internals, a board outline, a bought part's mounting).
**Result you get:** one truth per part, no forks, and no design choice pushed to the owner that a peer session should settle.

## Steps

1. Find the owner of the geometry (team roles or the project's stream index). Never set or derive that geometry yourself.
2. Measure the conflict on the real solids: the clash, the missing clearance, the tool access that fails.
3. Message the owning session with the facts and one concrete proposal (e.g. "fillet the inside corners of the screw cut-outs R 1.8 so the pocket mills with a 3 mm cutter at L/D ≤ 4; the board outline gives way by 0.3 mm").
4. Model what it sends back. Check any re-exported file before building on it.
5. Do not ask the owner to choose between the other stream's options; he hears the outcome.
6. **Renovations are the exception:** when the owner puts the CAD session in charge of a renovation, it sets the interface (bores, seats, envelope) and directs the other sessions at milestones; they keep their internals. Ask the owner whether that lasts beyond the renovation.

## Check it worked

The owning session's truth file carries the change; your model imports it rather than copying numbers.

## Known limits

- Slower than editing it yourself. That is the price of a single truth.

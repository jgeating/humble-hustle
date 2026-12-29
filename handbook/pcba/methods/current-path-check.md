---
owner: electrical
status: working
last_reviewed: 2026-12-29
sources: [power board layout review 2026-12-23, copper checks 2026-12-23 to 2026-12-28; simulated, no board measured yet]
---

# Current check on every power path

**Use it when:** a board carries more than a few amps anywhere, after every layout change and before any review.
**Result you get:** pass or fail for each source-to-load path, in degrees above the heatsink.

DRC tests connection and clearance, never current. One board with DRC 0 had two main switch transistors joined to the bus by a single via each and a brake terminal fed by one 0.25 mm track.

## Steps

1. List every path that carries real current as "in at this pad, out at these pads, amps, how long": battery to loads, ground return, precharge, brake, freewheel, each fused branch, each converter input, switch node and output.
2. Take the filled copper, tracks, vias and pads from the board file itself, not from the design intent.
3. Solve a resistor grid of all layers. **Keep parallel transistors as separate parts** with their own resistance. Tying their terminals together hides a transistor that hangs on one via.
4. Judge by temperature rise, at the steady current. Our limits (our rule, not a standard): 40 K above the heatsink; a 0.3 mm via 4 A steady, 9 A for seconds.
5. Run paths that share copper together as well as alone.
6. Put it in the same gate as DRC, and prove it with a planted thin track.

## Check it worked

It fails the old layout and passes the new one. The list of paths matches the schematic: a path nobody listed is a path nobody checked.

## Known limits

- Simulated only. Measure the hottest neck on the first board.
- Copper only. The same board's result went from 24 to 38 K once the parts' own heat was included.
- Fuses, terminals and connectors have their own ratings, often lower than the copper: compare each with the steady current by hand.

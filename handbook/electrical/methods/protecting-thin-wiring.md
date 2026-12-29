---
owner: electrical
status: working
last_reviewed: 2026-12-29
sources:
  - short-circuit and overload check of a robot arm's wiring, 2026-12-28 (calculated; the board settings were confirmed by calculation by the board's designer; nothing tested)
---

# Protecting thin wiring from one board

**Use it when:** thin wires hang off a strong battery and the only fuse or switch is on the main power board.
**Result you get:** cut-off settings that act before the thinnest wire is damaged, and still let normal peaks through.

The owner's choice (2026-12-28): no fuse inside the arm, only at the main power board outside it. That makes this check part of the design.

## Steps

1. **Find the thinnest power leg and what it survives.** For a dead short, with no heat lost: `I²t = (226 · S)² · ln((234.5 + T2) / (234.5 + T1))`, S in mm² of copper. Start from the hot running temperature, not 20 °C. Our thin leg, eight 28 AWG wires, goes from 100 °C to its insulation's melting point (260 °C) in 8,400 A²s, and reaches its 200 °C rating in 5,600.
2. **Work out the short's current at the far end,** from the battery and cable resistance. Ours was 210 to 360 A at the tool, much less than next to the board.
3. **Compare both with the board.** Ours had a 150 A fuse that lets 58,100 A²s through, seven times what the leg survives, and a trip at 400 A that this short never reaches. A board sized for a bigger machine protected nothing in the arm.
4. **Set an instant trip** below the smallest short and above the largest normal peak. We chose 90 A, with normal peaks of 30 to 34 A.
5. **Make the slower limit remember heat.** A plain "40 A for 2 s" passes from cold, but straight after a held 15 A it took our wire to about 235 °C. Use `y' = (I² − y) / τ` and open when y passes a set value. With τ = 12.3 s and 240 A², that allows 15 A for good, 40 A for 2 s from idle, and 40 A for only 0.14 s after a held 15 A.
6. **Restart the memory nearly full after a reset** (we chose 225 of 240). Otherwise a reset forgets that the wire is hot.
7. **Check a long overload by temperature.** Find where the wire settles with the limit's steady current, in the tightest and hottest place it passes. Ours settles at 161 °C in the middle-size bore, with the motor housing at 105 °C, so the wire has to be the 200 °C type.
8. **Keep a backup that needs no processor.** If software is the only thing that trips, add a watchdog and a main fuse sized for this machine: under the leg's I²t at the far-end short current, and still holding the normal peak.

## Check it worked

- Run idle, held load, burst after a held load, and repeated bursts through the same model. The wire stays under its rating and the hardest normal move does not trip.
- State what the limit will cut. Ours ends a steady 18 A after about 17 s, which matters on an arm without brakes: **cutting power drops it.**

## Known limits

- First-order heat model, with a guessed resistance between copper and insulation. Short currents leave out plugs and the motor's own leads, so they read high; a smaller short clears more slowly.
- Outputs that share one current sensor and one switch share one limit. A second machine on the same board needs its own switch or its own board.

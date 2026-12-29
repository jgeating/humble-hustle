---
owner: electrical
status: working
last_reviewed: 2026-12-29
sources: [owner feedback 2026-11-14, 2026-11-26, 2026-12-16; vendor capability pages read 2026-11-26/27; JLCPCB order form 2026-11-15; JLCPCB orders and emails 2026-12-22 to 2026-12-25; power board reviews 2026-12-21 to 2026-12-28]
---

# Circuit boards: gotchas

Traps and their workaround. Delete an entry once the trap is gone.

## Diodes turned round in the placement file

**Symptom:** the placement file passes its own checks, yet some diodes and LEDs would be fitted backwards.
**Cause:** KiCad numbers the cathode 1; the fab's library footprint for some parts numbers the anode 1. Four parts on one board (2026-12-28), one of which would have shorted the supply. Fixed rotation-correction tables are no cure: one was wrong for 7 of 15 polarised parts on another board.
**Workaround:** fetch the fab's footprint for each ordered part number, fit it to your pads, and fail if a cathode pad lands on the fab's anode. Check pin names, not only numbers. Still look at every diode in the fab's placement preview before confirming.

## Parts missing from the placement file

**Symptom:** the assembly order leaves out large surface-mount parts.
**Cause:** a KiCad export limited to SMD parts skips any footprint without the SMD attribute. Six power transistors, two shunts and a buzzer were lost this way (2026-12-23).
**Workaround:** compare the placement list with the BOM, part by part, in the export script; stop on any difference.

## The order form sells a via filling the fab then refuses

**Symptom:** epoxy-filled and capped vias are quoted and paid for, then the engineer says they are not offered.
**Cause:** on a 4-layer board JLCPCB's form offered it on 2026-12-22; two days later their email said 2- and 4-layer boards get ink plugging only. Ink may not plug a hole whose edge is within 0.35 mm of a pad.
**Workaround:** on 2 and 4 layers design for plugged or mask-covered vias: none in pads, and hole edges at least 0.35 mm from pads.

## A 3-D model proves nothing about the part

**Symptom:** parts seem to touch in 3-D, or a cover that cleared the model hits the real part.
**Cause:** DRC never reads 3-D models. A library model was turned 90°; a stock capacitor model was 12.5 mm tall for a 20 mm part; two parts had no model at all (2026-12-22 and 2026-12-28).
**Workaround:** check by script that every pad has model metal over it and the model stays inside its courtyard. Before any enclosure work, compare the height of each tall part with its datasheet.

## Removing a part leaves an input floating

**Symptom:** after a feature is deleted, an unrelated function is dead with every check clean.
**Cause:** the removed part was what held a chip's input. A gate driver holds its output low while its inverting input floats, so a brake would never have fired (2026-12-21, caught before order).
**Workaround:** after any removal, list each pin that lost its last driver and read what the datasheet says the open pin does.

## "Cosmetic" DRC warnings

**Symptom:** the owner finds silkscreen over pads or other silk on a board that "passed DRC".
**Cause:** the gate counted copper errors only and waved silk warnings through.
**Workaround:** zero warnings is the gate; a silk check (no overlap with pads, holes, vias, outlines, other silk or the edge) runs as its own script, proven with planted faults.

## The bottom silkscreen is invisible in use

**Symptom:** legends the owner needs are on the back of a mounted board.
**Cause:** text moved to wherever it fitted.
**Workaround:** the top carries everything; the bottom may only repeat it.

## Inner via can't be the outermost feature of a coil

**Symptom:** the outer turn has no path past a via placed at the copper rim.
**Cause:** the outer turn must pass between the via and the rim.
**Workaround:** put the via row a couple of millimetres inside the copper rim, outer turn above it, inner turn below.

## Heavy copper and stackup limits differ by fab

**Symptom:** a design assumes 2 oz inner copper at 0.6 mm, 3 oz multilayer or 2 oz flex, then no fab quotes it.
**Cause:** standard stackups differ. Checked 2026-11-27: JLCPCB multilayer stops at 2 oz (inner 2 oz from 0.8 mm on 4 layers, from 1.2 mm on 8); nobody publishes a 0.6 mm 2 oz 4-layer stackup; JLCPCB flex stops at 1 oz; 3–4 oz 4-layer needs PCBWay (~1.2 mm, "subject to review"); 2 oz double-sided flex only PCBWay (0.29 mm with coverlay).
**Workaround:** check the live quote tool before baselining a stackup ([stackup choice](methods/stackup-choice.md)).

## Blind vias cost far more than expected

**Symptom:** a design leans on mechanical blind vias for density.
**Cause:** JLCPCB offers none; the fabs that do price a small 4-layer 2 oz run at roughly 4–10× the through-via price (2026-11-26 calculators). An early 1.4–2× guess was low.
**Workaround:** price blind vias in the calculators before designing around them; prefer through vias.

## Economic assembly can't place every part

**Symptom:** at checkout some BOM lines are greyed out or the assembly option switches to Standard.
**Cause:** JLCPCB's Economic assembly skips modules (e.g. a radio module) and LGA packages (e.g. many IMUs); a black solder mask greys Economic out entirely.
**Workaround:** price both assembly tiers in the quote form with the real BOM before freezing parts or mask colour. ([JLCPCB facts](../../tools/pcba/JLCPCB_MANUFACTURABILITY.md))

## Small vias pull in extra options

**Symptom:** a 0.2 mm via hole adds a line to the quote you didn't choose.
**Cause:** JLCPCB prices the drill, not the pad, and switches on a 4-wire Kelvin test and higher-Tg material with the small hole (checked 2026-11-15).
**Workaround:** use the largest drill the layout allows; if 0.2 mm is needed, read its charge in the quote before committing.

## Stackup left on "No"

**Symptom:** impedance or copper-thickness numbers don't match the built board.
**Cause:** with "Specify Stackup: No" the fab picks the prepreg; inner copper also differs from outer (2 oz inner is about 0.061 mm, not 0.070).
**Workaround:** always "Specify Stackup: Yes" and copy the stackup code and per-layer copper into the design ([stackup choice](methods/stackup-choice.md)).

## Tariff lands at checkout

**Symptom:** the order total is well above the quote.
**Cause:** DDP shipping collects import duty at checkout: a flat 35 % on PCB + SMT to the US in 2026.
**Workaround:** add the duty to any cost comparison; recheck the rate per order, it changes.

## Hub snapshots lose shared state on the public site

**Symptom:** on humblehustle.dev a review hub's check-offs only show in the browser that ticked them; other readers start at zero.
**Cause:** the hubs began as claude.ai artifacts, which store ticks in a shared database (`window.claude`); a static copy falls back to the browser's own storage.
**Workaround:** say on the page that ticks are kept in this browser only; keep the live artifact for any review where several people tick ([hosted hubs](../../pcba/hubs/)).

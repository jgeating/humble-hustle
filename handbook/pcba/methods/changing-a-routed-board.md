---
owner: electrical
status: working
last_reviewed: 2026-12-29
sources: [several change rounds on one 4-layer, 380-part board, 2026-12-21 to 2026-12-28]
---

# Changing a board that is already routed

**Use it when:** parts or nets change after routing, and the good copper must stay.
**Result you get:** only the changed connections are new; DRC 0 violations, 0 open, 0 parity.

## Steps

1. Change the intent and the schematic first and pass their checks. Back up the board file.
2. Lock the power copper. Move or add parts; remove only the tracks of nets that changed.
3. Route in this order: differential pairs (then lock them), supplies kept out of the chips' pin escapes, then signals.
4. For a crowded corner, re-route all its signals together and let them compete for space. Joining one net at a time blocks the next.
5. Refill the pours, then rerun DRC. Rip up and rejoin only the nets the report names, and repeat.
6. Trim dead ends last, one at a time, keeping a trim only if KiCad's open-link count does not rise.
7. Rerun everything: DRC, [current paths](current-path-check.md), 3-D models, planted faults, placement file. Then have the changed areas reviewed.

## Check it worked

Compare copper before and after: tracks outside the change are identical and the power pours keep their area.

## Known limits

- Freerouting treated pads joined by a pour as unrouted and ran 25 minutes without finishing (one board). We used a small grid router of our own.
- A clean-up script that follows track ends can run through T-junctions: one removed 3,449 segments instead of 86. Count what a script removes before saving.

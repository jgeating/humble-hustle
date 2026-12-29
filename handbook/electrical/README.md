---
owner: electrical
status: working
last_reviewed: 2026-12-29
sources:
  - project lessons 2026-11-14 to 2026-12-28 (encoder, drive bring-up, safety boards, harness)
  - moteus public firmware source, read 2026-11-28
---

# Electrical

Drives, firmware, sensors, harness and safety circuits. Board design (KiCad, DRC, ordering) is in [`pcba/`](../pcba/README.md).

## Best current method

1. **Read the drive's firmware, not a summary of it.** Quote the source lines behind any filter, latency or fault claim ([moteus notes](methods/moteus-notes.md)).
2. **Know what the sensor error is made of before drawing the sensor.** Every term, biggest first, velocity ripple through the drive's filter, mechanical vs electrical degrees on every figure ([error stack-up](methods/encoder-error-budget.md)).
3. **Inductive encoders: axisymmetric model first.** Ferrite behind the coil, excitation coil between the tracks, radial exits, then trace-level solves ([inductive encoder](methods/inductive-encoder.md)).
4. **Calibrate before any motion; two independent speed guards.** Nothing moves while any part is apart; a guardian process puts the machine down on any exit ([bench motion safety](methods/bench-motion-safety.md)).
5. **Safety circuits go back to a blind critic after every fix.** Check every mis-plug against safety inputs; a power cut needs a regen clamp and an always-on receiver feed ([safety circuits](methods/safety-circuits.md)).
6. **Flash over USB DFU.** Never over a wireless bridge that cannot drive the boot lines ([gotchas](gotchas.md)).
7. **Wiring through joints: draw the bundle, use thin wire, let only the bore twist.** A twisted pair packs as one round wire of 1.65–2 wire diameters ([wiring through hollow joints](methods/harness-through-joints.md)).
8. **Check the board's fuse and trip against the thinnest wire it feeds,** at the far end and with the wire already hot ([protecting thin wiring](methods/protecting-thin-wiring.md)).

## Methods

- [Inductive encoder design](methods/inductive-encoder.md): coil, ferrite, track and exit layout for an inductive angle sensor in a metal housing.
- [Encoder error budget](methods/encoder-error-budget.md): stack-up, filter ripple, units and test speeds.
- [moteus notes](methods/moteus-notes.md): filter, latency and fault facts from the public firmware.
- [Bench motion safety](methods/bench-motion-safety.md): first motion after assembly or a code change.
- [Safety circuits](methods/safety-circuits.md): kill paths, e-stops, receiver failsafe, review loop.
- [Wiring through hollow joints](methods/harness-through-joints.md): fit, twist, plugs and bus count for cables that pass through a turning bore.
- [Protecting thin wiring](methods/protecting-thin-wiring.md): trip settings when the only fuse is on the main board.
- [High-power battery packs](methods/high-power-battery-packs.md): cells, layout, heat, BMS limits and what cuts a rider's power.

Also: [lessons](lessons.md), [gotchas](gotchas.md).

## Where this knowledge lives today

- [`tools/pcba/DESIGN_AND_REVIEW_METHODOLOGY.md`](../../tools/pcba/DESIGN_AND_REVIEW_METHODOLOGY.md): safety-net analysis across switch states, connector pin ordering for e-stop lines, off-board rail protection.
- [`tools/toolbox/README.md`](../../tools/toolbox/README.md): moteus and Teensy packet visualizers.

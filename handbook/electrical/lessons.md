---
owner: electrical
status: working
last_reviewed: 2026-12-29
sources:
  - project lessons 2026-11-14 to 2026-12-28
---

# Electrical: lessons

Newest first. One line each: date, what happened, the fix.

- 2026-12-28 **A power board's 150 A fuse and 400 A trip would not have saved an arm's thin wires:** a short at the tool draws about 210 A, and the wire melts after 8,400 A²s while the fuse lets 58,100 through (calculated) → check the board against the thinnest wire, at the far end. ([method](methods/protecting-thin-wiring.md))
- 2026-12-28 **The wiring file had the base motor mounted the wrong way round,** so its first cable was charged 19.2 A instead of 18.0 (calculated) → compare the wiring file with the drawn machine at every version. ([method](methods/harness-through-joints.md))
- 2026-12-28 **A cross-section picture showed one of four fan pairs,** because the script matched wires to labels with a zip that silently cut the longer list → use `zip(..., strict=True)` and count the wires in the picture.
- 2026-12-16 **"No room for the plugs" was wrong:** the check looked into the link from one side only. The owner sent it back, and pockets open to another side held four pairs (measured on CAD) → search every side a space opens to. ([method](methods/harness-through-joints.md))
- 2026-12-16 **A wire was assumed good to 200 °C because its insulation, FEP, usually is; the maker rates that wire 150 °C** → quote the part's own rating, never the material's.
- 2026-12-16 **A short-circuit temperature was passed on for the wrong bore: 116 °C, when the worst bore reached 130 °C** (calculated) → quote the worst place, and name it.
- 2026-12-16 **A 12-cell pack leaves a 48 V ±10 % drive's window at 3.6 V per cell,** with roughly half its energy left (estimated) → compare the pack's whole range with the drive's, not only the full voltage.
- 2026-12-16 **An actuator maker's manual said 60 V maximum and its spec sheet 90 V; its two loss figures differed by about two times** → design to the safer value, show the range, and measure the first unit.
- 2026-12-16 **A safety kill decoder passed the author's own tests but a 2 µs spike could trip it; a fresh blind critic found it, then a second blocker in the fix** → every safety-circuit fix goes back to the critic. ([method](methods/safety-circuits.md))
- 2026-12-16 **Bores through the joints were the hard harness limit, and nobody publishes twist life for loose wires** → size the bundle by drawing it, and change the wiring file, never a picture alone. ([method](methods/harness-through-joints.md))
- 2026-12-15 **A hardware power cut coasted limp steering at speed and spiked the bus with regen while the pack was out; a drive died** → a power cut needs a regen clamp and an always-on feed for the receiver and control board, or it deadlocks. ([method](methods/safety-circuits.md))
- 2026-12-10 **A motor on a detached controller was spun after "try again"** → no motion while any part is apart until the owner says motion is OK; "try again" means re-read. ([method](methods/bench-motion-safety.md))
- 2026-12-10 **A bench tilt guard cut a floor run: vibration of 6.9 m/s² read as 17° of tilt** → bench-only guards never run on the ground; keep a list of them for switching off and back on.
- 2026-12-10 **Flashing over a Wi-Fi bridge stalled twice and bricked the MCU** (the bridge erased first and never drove BOOT0 / NRST) → flash over USB DFU. ([gotcha](gotchas.md))
- 2026-12-09 **A velocity test on an uncalibrated axis after reassembly ran away at about 57 rev/s** → calibrate first, smallest test move, two independent speed guards, low torque caps. ([method](methods/bench-motion-safety.md))
- 2026-12-09 **A via touched its own spiral; DRC passed because it was the same net** → DRC checks a net against itself (same-net points more than 1 mm apart along the path). ([method](methods/inductive-encoder.md))
- 2026-12-08 **A moteus-n1 holding a load went 33 → 44 °C in 40 s** → never leave a drive holding; lower and power off.
- 2026-12-08 **Closing the terminal tab or `kill -9` would have left a joint holding** → a double-forked guardian process lowers the arm and powers off on any exit. ([method](methods/bench-motion-safety.md))
- 2026-12-08 **A CAN-USB adapter dropped three times when its cable moved with the arm** → strain-relieve adapter cables.
- 2026-12-07 **Raising the moteus cogging scale while active raised fault 41** → stop the drive, wait about 50 ms, then change it. ([notes](methods/moteus-notes.md))
- 2026-12-07 **A gear ratio from a 20-turn mark test matched to 5 digits** → measure the ratio before trusting a nameplate.
- 2026-12-06 **In a thin metal cavity the excitation field died within about 1 mm of the turns** (coil at the outer edge left the inner track 8 %) → excitation coil between the tracks; axisymmetric model (seconds) before trace-level solves. ([method](methods/inductive-encoder.md))
- 2026-12-06 **A 14-pin STDC14 header (2×7, 1.27 mm) took the ST debug probe cable straight in, no jumpers** → use STDC14 on small STM32 boards.
- 2026-11-28 **The first encoder error stack-up failed review** → quote firmware lines, not a summary; field-solve capacitance instead of a rule of thumb; check mechanical vs electrical degrees on every figure. ([method](methods/encoder-error-budget.md))
- 2026-11-28 **At 10 pole pairs, 300 / 3000 / 6000 rpm fit whole PWM periods in an electrical period and the sampled duty repeated** → test at off-round speeds. ([method](methods/encoder-error-budget.md))
- 2026-11-14 **A sensor plug fitted the e-stop port and read RUN; the mis-plug had been called harmless** → when two ports share a connector, check what each wrong plug does to safety inputs. ([method](methods/safety-circuits.md))

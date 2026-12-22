---
owner: electrical
status: working
last_reviewed: 2026-12-16
sources:
  - project lessons 2026-11-14 to 2026-12-16
---

# Electrical: lessons

Newest first. One line each: date, what happened, the fix.

- 2026-12-16 **A safety kill decoder passed the author's own tests but a 2 µs spike could trip it; a fresh blind critic found it, then a second blocker in the fix** → every safety-circuit fix goes back to the critic. ([method](methods/safety-circuits.md))
- 2026-12-16 **Bores through the joints were the hard harness limit, and nobody publishes twist life for loose wires** → a twisted pair packs like one round wire of 1.65–2 wire diameters, not two loose wires; size bores that way and change the harness truth file, never a picture alone.
- 2026-12-15 **A hardware power cut coasted limp steering at speed and spiked the bus with regen while the pack was out; a drive died** → a power cut needs a regen clamp and an always-on feed for the receiver and control board, or it deadlocks. ([method](methods/safety-circuits.md))
- 2026-12-09 **A via touched its own spiral; DRC passed because it was the same net** → DRC checks a net against itself (same-net points more than 1 mm apart along the path). ([method](methods/inductive-encoder.md))
- 2026-12-08 **A moteus-n1 holding a load went 33 → 44 °C in 40 s** → never leave a drive holding; lower and power off.
- 2026-12-08 **A CAN-USB adapter dropped three times when its cable moved with the arm** → strain-relieve adapter cables.
- 2026-12-07 **Raising the moteus cogging scale while active raised fault 41** → stop the drive, wait about 50 ms, then change it. ([notes](methods/moteus-notes.md))
- 2026-12-07 **A gear ratio from a 20-turn mark test matched to 5 digits** → measure the ratio before trusting a nameplate.
- 2026-12-06 **In a thin metal cavity the excitation field died within about 1 mm of the turns** (coil at the outer edge left the inner track 8 %) → excitation coil between the tracks; axisymmetric model (seconds) before trace-level solves. ([method](methods/inductive-encoder.md))
- 2026-11-28 **The first encoder error stack-up failed review** → quote firmware lines, not a summary; field-solve capacitance instead of a rule of thumb; check mechanical vs electrical degrees on every figure. ([method](methods/encoder-error-budget.md))
- 2026-11-28 **At 10 pole pairs, 300 / 3000 / 6000 rpm fit whole PWM periods in an electrical period and the sampled duty repeated** → test at off-round speeds. ([method](methods/encoder-error-budget.md))
- 2026-11-14 **A sensor plug fitted the e-stop port and read RUN; the mis-plug had been called harmless** → when two ports share a connector, check what each wrong plug does to safety inputs. ([method](methods/safety-circuits.md))

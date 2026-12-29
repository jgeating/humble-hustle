---
owner: electrical
status: working
last_reviewed: 2026-12-16
sources:
  - moteus public firmware source (github.com/mjbots/moteus), read 2026-11-28
  - moteus-n1 bring-up on a two-joint arm, 2026-12-07 to 2026-12-08
---

# moteus notes

**Use it when:** sizing a sensor for, tuning, or bringing up a moteus drive.
**Result you get:** the filter, latency and fault facts that change a design or a bench session, read from the public firmware.

## Facts (re-check against the current source)

1. **Position filter is a PLL.** `pll_filter_hz` defaults to 400; the natural frequency is the setting / 2.48.
2. **Reported and controlled velocity is the PLL's integral**, so sensor error reaches the velocity loop filtered, not differentiated.
3. **Sine/cosine encoders are read one control period late** (about 35 µs: 1.27° mechanical at 6000 rpm, times pole pairs in electrical degrees). Budget it.
4. **Encoder compensation table:** 256 entries per turn.
5. **Fault 41 on a cogging-scale change while active:** stop, wait about 50 ms, change.
6. **Codes ≥ 96 are limit flags**, not faults.
7. **A holding n1 heats fast** (33 → 44 °C in 40 s with a load): never leave it holding.

## Steps for bring-up

1. Measure the gear ratio with a 20-turn mark test before trusting the nameplate.
2. Calibrate the encoder; apply compensation and cogging tables before tuning.
3. Start gains low with a free output; a low-inertia rotor tolerates far less kp/kd than a loaded one.
4. Strain-relieve the CAN-USB adapter cable.
5. Follow [bench motion safety](../../firmware/methods/bench-motion-safety.md).

## Known limits

- Facts are from one firmware read on 2026-11-28; quote the line again before relying on it.

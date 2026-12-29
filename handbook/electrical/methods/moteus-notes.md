---
owner: electrical
status: working
last_reviewed: 2026-12-29
sources:
  - moteus public firmware source (github.com/mjbots/moteus), read 2026-11-28; limit codes read again 2026-12-29 (firmware 1.1.0, 1.2.0 and main)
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
6. **Codes ≥ 96 are limit flags**, not faults. Two of them mislead:
   - **104 does not mean the drive is short of torque.** It is burning braking energy in the motor, because braking power passed `servo.max_regen_power_W` or the bus voltage got high. Leave it out of any "is the drive limited?" check.
   - **101 (motor heat) can really be the current limit on firmware before 1.2.0** (2026-11-09). With both temperatures below their limits, it named motor heat whenever the motor was relatively closer to its limit than the board was. Seen on a machine with the motor at 54 °C and the limit at 80 °C. From 1.2.0 the motor has to be in its derating band. Check the temperature before believing 101.
7. **A holding n1 heats fast** (33 → 44 °C in 40 s with a load): never leave it holding.

## Steps for bring-up

1. Measure the gear ratio with a 20-turn mark test before trusting the nameplate.
2. Calibrate the encoder; apply compensation and cogging tables before tuning.
3. Start gains low with a free output; a low-inertia rotor tolerates far less kp/kd than a loaded one.
4. Strain-relieve the CAN-USB adapter cable.
5. Follow [bench motion safety](../../firmware/methods/bench-motion-safety.md).

## Known limits

- Facts are from a firmware read on 2026-11-28, except the limit codes (2026-12-29); quote the line again before relying on it.

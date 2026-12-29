---
owner: firmware
status: draft
last_reviewed: 2026-12-22
sources:
  - control-board bring-up on a ride-on robot, 2026-12-09 to 2026-12-22
---

# Bring-up

**Use it when:** a new or reworked board powers up for the first time, a machine is rewired to a new board, or a drive is replaced.
**Result you get:** a table of observed results, stage by stage, and no surprise that a later stage could have hidden.

## Steps

1. **Go in stages, each observed before the next:** bare board on a current-limited supply, then radio and stop input, sensors, telemetry, one bus with its drives stopped, everything on blocks, the floor.
2. **Keep a table.** A row is "pass" only when the result was observed; write how it was observed. "Not observed" is not "failed".
3. **Check the clock.** The crystal frequency in the build must be the part on the board. A wrong value ran every UART and the millisecond clock about 3 times fast.
4. **Confirm sensor axes by moving the board.** Tilt it each way and watch the signs; silkscreen and drawings can mislead.
5. **Learn gyro bias only while still.**
6. **A temperature that jumps the instant a motor is driven is coupling, not heat.** Fix the sensing before trusting a thermal limit.
7. **After replacing a drive:** restore its saved configuration, set its bus ID, calibrate, then compare its readings with a sibling drive before any motion.
8. Then [bench motion safety](bench-motion-safety.md) for the first move.

## Check it worked

Every row of the table says pass or names what is still unobserved; nothing is marked pass from reading code.

## Known limits

- The order comes from one robot; a machine with no radio or no drives skips those stages, it does not reorder the rest.

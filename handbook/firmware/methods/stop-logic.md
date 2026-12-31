---
owner: firmware
status: working
last_reviewed: 2026-12-29
sources:
  - stop tree and arming logic on a ride-on robot, 2026-12-15 to 2026-12-29
  - soft-stop design for an unbraked arm, 2026-12-16 (simulated only)
---

# Stop logic

**Use it when:** writing or changing stop, arming, mode-switch or dead-man code.
**Result you get:** a machine that stops for every cause, stays stopped, and starts again only on purpose. The hardware cut behind it is in [safety circuits](../../electrical/methods/safety-circuits.md).

## Steps

1. **Latch every stop.** Clearing it takes a deliberate re-arm (for example a switch held back for a set time with the radio linked), never the cause going away by itself.
2. **One stopped state.** Every cause lands in it; leaving it starts the motion planner from rest.
3. **One drive latched in a fault, or silent past a short timeout while commanded, stops all drives.** For a loaded joint without a brake, stop means brake and hold (step 13): the healthy joints hold, they are not switched off.
4. **A hung controller needs two answers, because it can no longer read any switch.**
   - Give each drive its own command timeout. Read the setting back from every drive, and again after calibration: a calibration tool can switch it off while it runs.
   - Know what the timeout covers. On moteus it works only in position mode. In current mode the motor goes on doing the last command (measured 2026-12-27: 444 W for about 0.4 s after the board went silent, until another guard tripped).
   - Know what it does. It may hold the wheel at zero speed instead of letting go; with someone riding, that is a hard brake.
   - Any test that commands current runs under the MCU's independent watchdog, and the board's first act after a reset is to stop every drive, where nothing can fall. Proven on purpose: frozen at 198 ms, restarted by itself, all motors stopped (2026-12-27, one run).
   - A loaded joint without a brake is not switched off at restart: that drops it. The board first reads each drive's state, position and speed. A drive still on: brake if it is moving, hold from the measured position with gravity compensated, then lower. A drive already off stays off until a deliberate re-arm. Until this is built and tested, support the load before any test that could reset the board (reasoned, not tested).
   - A watchdog on a machine a person is riding is not decided: a false reset would throw the rider. Bench-test it first.
5. **Discard radio frames flagged failsafe, whole,** channel values included.
6. **Block NaN and infinity** before the planner and before any motor command.
7. **An axis that turns without limit and keeps its position across a controller reset:** read its real position before the first position command.
8. **Dead-man switches engage only at rest; mode switches are frozen while a person is on the machine.**
9. **Keep the software stop independent of the power board,** so it works when the hardware cut is missing or faulted.
10. **Wire a hand switch so a broken wire means "let go":** a contact to ground with a pull-up, pressed = closed. Take a press only after it is steady for tens of milliseconds, take a release at once (simulated only).
11. **A new way to start motion is off at power-up, and switches over only between rides.** A button already held when the mode is switched on must be let go and pressed again (owner, 2026-12-29: the default is the way he already uses it).
12. **Write release and re-arm actions as their own statements** ([gotcha](../gotchas.md#a-release-action-behind-a-short-circuit-never-runs)).
13. **With no brake, stopping is an active command.** On an unbraked joint that holds a load, a fault response keeps the drive on, brakes, then holds with gravity compensated; simply disabling the drive drops the joint. A drive that goes limp at speed is not covered: only a fail-safe brake or lower speeds help. Between bench tests, lower the load first, then power the drive off, because a holding drive heats fast. Heat is a stop cause too: start the set-down while there is still margin. A quoted hold time names every limit it checked: one arm's 13 minutes came from the housing alone, and the copper gets there first, at about 9 (calculated, not measured).
14. **Unbraked joints with hard stops** (exploration: tested on a rigid-body model of one joint, reaction time assumed): the speed allowed toward a stop shrinks with the distance left, so the joint can always brake to a speed the stop survives. In the last few degrees, cap the speed at that survivable speed and the push toward the stop at gravity plus a stated margin. Set the drive's own position limit between the soft limit and the metal, so it still acts when the host is gone; what the drive does at that limit, or when it loses the host, is still a bench test.
15. **A joint limit that depends on other joints runs on the host,** where the whole pose is known; a drive sees only its own joint. Test every joint's sign against the CAD model: one of seven was reversed on the first arm (design check, not yet run on hardware).

## Check it worked

On blocks, cause each stop in turn and confirm it latches: switch the transmitter off, unplug one drive's bus, hold the controller in reset, once in every drive mode the firmware uses (the drives must stop by themselves). Then confirm nothing moves until the re-arm.

## Known limits

- A regen clamp and an always-on feed for the receiver belong to the hardware cut; without them a power cut can damage a drive or deadlock ([safety circuits](../../electrical/methods/safety-circuits.md)).

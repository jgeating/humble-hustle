---
owner: firmware
status: draft
last_reviewed: 2026-12-22
sources:
  - stop tree and arming logic on a ride-on robot, 2026-12-15 to 2026-12-22
  - soft-stop design for an unbraked arm, 2026-12-16 (simulated only)
---

# Stop logic

**Use it when:** writing or changing stop, arming, mode-switch or dead-man code.
**Result you get:** a machine that stops for every cause, stays stopped, and starts again only on purpose. The hardware cut behind it is in [safety circuits](../../electrical/methods/safety-circuits.md).

## Steps

1. **Latch every stop.** Clearing it takes a deliberate re-arm (for example a switch held back for a set time with the radio linked), never the cause going away by itself.
2. **One stopped state.** Every cause lands in it; leaving it starts the motion planner from rest.
3. **One drive latched in a fault, or silent past a short timeout while commanded, stops all drives.**
4. **Give each drive its own command timeout,** so it stops by itself when the controller hangs or resets. Read the setting back from every drive, and again after calibration: a calibration tool can switch it off while it runs.
5. **Discard radio frames flagged failsafe, whole,** channel values included.
6. **Block NaN and infinity** before the planner and before any motor command.
7. **An axis that turns without limit and keeps its position across a controller reset:** read its real position before the first position command.
8. **Dead-man switches engage only at rest; mode switches are frozen while a person is on the machine.**
9. **Keep the software stop independent of the power board,** so it works when the hardware cut is missing or faulted.
10. **Write release and re-arm actions as their own statements** ([gotcha](../gotchas.md#a-release-action-behind-a-short-circuit-never-runs)).
11. **With no brake, stopping is an active command.** On an unbraked joint that holds a load, a fault response keeps the drive on, brakes, then holds with gravity compensated; simply disabling the drive drops the joint. A drive that goes limp at speed is not covered: only a fail-safe brake or lower speeds help. Between bench tests, lower the load first, then power the drive off, because a holding drive heats fast.
12. **Unbraked joints with hard stops** (exploration: tested on a rigid-body model of one joint, reaction time assumed): the speed allowed toward a stop shrinks with the distance left, so the joint can always brake to a speed the stop survives. In the last few degrees, cap the speed at that survivable speed and the push toward the stop at gravity plus a stated margin. Set the drive's own position limit between the soft limit and the metal, so it still acts when the host is gone; what the drive does at that limit, or when it loses the host, is still a bench test.

## Check it worked

On blocks, cause each stop in turn and confirm it latches: switch the transmitter off, unplug one drive's bus, hold the controller in reset (the drives stop on their own timeout). Then confirm nothing moves until the re-arm.

## Known limits

- A regen clamp and an always-on feed for the receiver belong to the hardware cut; without them a power cut can damage a drive or deadlock ([safety circuits](../../electrical/methods/safety-circuits.md)).

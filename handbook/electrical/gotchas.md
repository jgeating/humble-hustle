---
owner: electrical
status: working
last_reviewed: 2026-12-16
sources:
  - project lessons 2026-11-28 to 2026-12-10
  - moteus public firmware source, read 2026-11-28
---

# Electrical: gotchas

Traps and their workaround. Delete an entry once the trap is gone.

## moteus fault 41 on a cogging change

**Symptom:** the drive faults with code 41 when the cogging-compensation scale is raised.
**Cause:** the change was made while the drive was active.
**Workaround:** stop the drive, wait about 50 ms, then change it.

## moteus codes 96 and up

**Symptom:** a "fault" code ≥ 96 during a move.
**Cause:** in moteus those codes are limit flags, not faults.
**Workaround:** read them as "the drive is limiting"; act on the limit, don't reset the drive.

## A holding drive heats fast

**Symptom:** a moteus-n1 holding a load climbs about 10 °C in under a minute.
**Workaround:** never leave a joint holding; lower it and power off between tests.

## Round test speeds alias with PWM

**Symptom:** a velocity-ripple or current test looks clean at 300 / 3000 / 6000 rpm and noisy elsewhere.
**Cause:** at those speeds a whole number of PWM periods fits one electrical period, so the sampled duty repeats.
**Workaround:** test at off-round speeds (for example 2870 rpm).

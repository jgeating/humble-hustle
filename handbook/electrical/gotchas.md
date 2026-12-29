---
owner: electrical
status: working
last_reviewed: 2026-12-29
sources:
  - project lessons 2026-11-28 to 2026-12-10
  - moteus public firmware source, read 2026-11-28
  - python-can 4.6.1 source, read 2026-12-16
---

# Electrical: gotchas

Traps and their workaround. Delete an entry once the trap is gone.

## Wireless flash bricks the MCU

**Symptom:** a firmware update over a Wi-Fi bridge stalls; the MCU no longer boots.
**Cause:** the bridge erased flash first and has no control of BOOT0 / NRST, so a stalled transfer cannot be retried from the bootloader.
**Workaround:** flash over USB DFU: `dfu-util -a 0 -s 0x08000000:leave -D firmware.bin` (alt 0 is internal flash; never alt 1). Recovery: hold BOOT, tap RESET, release BOOT, then DFU. Ask for a USB cable rather than fall back to wireless.

## Cheap SWD probes

**Symptom:** a clone ST-Link never connects.
**Workaround:** USB DFU for flashing; put a STDC14 header on the board so a genuine probe plugs straight in.

## moteus fault 41 on a cogging change

**Symptom:** the drive faults with code 41 when the cogging-compensation scale is raised.
**Cause:** the change was made while the drive was active.
**Workaround:** stop the drive, wait about 50 ms, then change it.

## moteus codes 96 and up

**Symptom:** a "fault" code ≥ 96 during a move.
**Cause:** in moteus those codes are limit flags, not faults.
**Workaround:** read them as "the drive is limiting"; act on the limit, don't reset the drive. Two exceptions, 104 and 101, are in the [moteus notes](methods/moteus-notes.md).

## A holding drive heats fast

**Symptom:** a moteus-n1 holding a load climbs about 10 °C in under a minute.
**Workaround:** never leave a joint holding; lower it and power off between tests.

## Round test speeds alias with PWM

**Symptom:** a velocity-ripple or current test looks clean at 300 / 3000 / 6000 rpm and noisy elsewhere.
**Cause:** at those speeds a whole number of PWM periods fits one electrical period, so the sampled duty repeats.
**Workaround:** test at off-round speeds (for example 2870 rpm).

## A CAN FD adapter that only does classic CAN from Python

**Symptom:** a USB adapter is sold as CAN FD, but FD frames cannot be sent from python-can.
**Cause:** python-can's `gs_usb` backend (candleLight firmware) is classic CAN only, on every operating system (read in the 4.6.1 source; not tried on hardware).
**Workaround:** on a Mac, use an adapter with slcan FD firmware, which gives 2 or 5 Mbit/s data and is fine for bring-up. Run the full-rate loop on Linux through SocketCAN. Check the drive maker's own setup tool too: ours lists only classic adapters.

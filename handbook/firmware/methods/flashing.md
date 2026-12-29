---
owner: firmware
status: working
last_reviewed: 2026-12-29
sources:
  - wireless flash failures and their fix on a control board, 2026-12-10 to 2026-12-29
  - debug probe trials, 2026-12-06
---

# Flashing and recovery

**Use it when:** choosing how a board will be flashed, before its first flash, or when a flash stalls.
**Result you get:** the new firmware running and identified, or a board that still recovers without taking the machine apart.

## Steps

1. **Know the recovery path before you erase.** For an STM32 it is the ROM bootloader over USB DFU: hold BOOT, tap RESET, release BOOT, then `dfu-util -a 0 -s 0x08000000:leave -D firmware.bin` (alt 0 is internal flash; never alt 1). Note what has to be opened to reach the port and the buttons, and say so before flashing.
2. **Uploads only while the machine is stopped by its physical stop,** with the radio linked. Every upload path checks it; a hold set from the host is not enough.
3. **A loader in between** (a Wi-Fi bridge, a second MCU) must do three things:
   - receive the whole image before it touches the target, so a cut-off upload erases nothing;
   - empty the link from the target before asking it to enter its bootloader, or the target's reply is lost behind queued telemetry;
   - leave a way to retry: drive BOOT0 and NRST itself, or be shown to leave the target recoverable by a power cycle.
4. **Which path first.** USB DFU always recovers. A bridge that meets step 3, and has flashed and read back cleanly on this board, may go first where the USB port is behind a panel; if it fails, power-cycle and try once more before opening the machine. A bridge that does not meet step 3 is never used.
5. **A boot request passed through a reset in RAM:** flush the data cache before the reset, or the request is lost.
6. **Flash only a recorded release:** built twice from a clean, pushed commit with the same bytes both times, listed by its hash, and with the previous image kept beside it as the way back. The flash script refuses anything else.
7. **Identify the build by image hash and git commit,** read back from the running firmware ([why not a compile time](../gotchas.md#a-compile-time-stamp-goes-stale)).
8. **Unattended flashing uses the command-line loader** ([gotcha](../gotchas.md#a-gui-loader-waits-for-a-click)).
9. **Debug probe:** put an STDC14 header (2×7, 1.27 mm) on small STM32 boards so a genuine ST probe cable plugs straight in. A clone probe never connected.

## Check it worked

- The read-back matches the image, and the running firmware reports the new hash.
- For a bridge: a deliberately cut-off upload leaves the old firmware running.

## Why

- 2026-12-10: a Wi-Fi bridge that erased first and could not reset the MCU stalled twice and left it blank; recovery needed the buttons and a USB cable.
- 2026-12-17: the same bridge, changed to receive the image first and to empty the link before the boot request, flashed and read back cleanly. A failure just before that fix erased nothing and needed only a power cycle.
- 2026-12-22 to 2026-12-29: at least 15 releases went on this way, each read back. The USB port, behind a panel, was not needed.

## Known limits

- One board family so far. Its bridge now drives BOOT0 and NRST, so it can also restart a target that a failed flash left blank. That recovery path is read in the code; no real failed erase has tested it yet.

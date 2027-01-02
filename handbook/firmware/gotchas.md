---
owner: firmware
status: working
last_reviewed: 2026-12-31
sources:
  - control-board firmware log on a ride-on robot, 2026-12-09 to 2026-12-29
  - ST community thread "STM32G474RB - can't debug program over 64 kB" and RM0440, read 2026-12-22 (not yet seen on our own hardware)
---

# Firmware: gotchas

Traps and their workaround. Delete an entry once the trap is gone.

## Default serial buffers are smaller than a packet

**Symptom:** a serial link between two boards passes nothing, or only short messages; no error anywhere.
**Cause:** the core's default buffers were 40 bytes out and 64 in, smaller than one packet, and the non-blocking send drops what does not fit.
**Workaround:** set each buffer above the largest packet and check it at start-up.

## A USB "connected?" check sleeps 10 ms

**Symptom:** the loop period grows by 10 ms whenever a line that only asks whether USB serial is open runs.
**Cause:** on the STM32 Arduino core that test waits 10 ms each call.
**Workaround:** keep it out of the loop; time any library call before it goes in.

## A full JSON buffer loses every field

**Symptom:** a status message arrives as `null`, not shortened.
**Cause:** the JSON library ran out of room and wrote nothing at all.
**Workaround:** size the buffer for the whole packet with margin, and report its fill level.

## The Wi-Fi library splits large UDP payloads

**Symptom:** the host can parse none of the telemetry packets.
**Cause:** the ESP32 UDP class cuts a payload over 1460 bytes into two packets.
**Workaround:** send on a plain socket, or keep each datagram under 1460 bytes.

## Unsigned time subtraction underflows

**Symptom:** a "time since" test fails in bursts; only some passes of a loop are logged.
**Cause:** one stamp was 1 ms ahead of the other, so the unsigned difference wrapped to a huge number.
**Workaround:** use a signed difference, or make sure the later stamp really is later.

## A microsecond clock rolls over every 71.6 minutes

**Symptom:** with the radio off, the link reads as good for 0.1 s about once an hour.
**Cause:** the 32-bit microsecond counter wraps, so a very old frame looks fresh.
**Workaround:** remember the loss and clear it only on a new good frame. Test with hours of simulated silence. Count the link as lost at power-up too.

## Printing a decimal number can crash the board

**Symptom:** the board hangs the first time a message with a decimal number is built.
**Cause:** the small C library (newlib-nano) is linked without floating-point `printf`. `%.1f` prints nothing and the returned length is garbage; code that writes at that length then overruns (2026-12-27).
**Workaround:** print scaled whole numbers, check every returned length, and add a test that refuses a decimal `printf` in the source.

## A Wi-Fi access point disturbs analog readings

**Symptom:** small dips in the load cells, exactly 102.4 ms apart.
**Cause:** that is the period of an access point's beacon. Dips of 2 to 12.5 N per cell, against 0.2 N at other periods (measured 2026-12-23). Supply current or radio field: not known.
**Workaround:** look for that period first. Switch the board's own access point off while it is on a known network (built, not yet run on hardware).

## A release action behind a short-circuit never runs

**Symptom:** a hold that should clear stays set.
**Cause:** the releasing call was the right-hand side of `a || release()`, and `a` was true.
**Workaround:** call actions as their own statements; keep `||` and `&&` for tests with no side effects.

## A compile-time stamp goes stale

**Symptom:** after a flash, the firmware still reports the old build time.
**Cause:** the stamp is the compile time of one file, and that file was not rebuilt.
**Workaround:** report the image hash and the git commit instead.

## A GUI loader waits for a click

**Symptom:** an unattended flash never finishes.
**Cause:** the graphical loader waits for a person.
**Workaround:** use the command-line loader.

## Two installs of the build tool

**Symptom:** the build hangs.
**Cause:** two copies of the build tool (for example two PlatformIO cores) on one machine; each reinstalls the other's tools.
**Workaround:** use one, and call it by its full path.

## Serial port picked by first match

**Symptom:** a script talks to the wrong device.
**Cause:** it took the first serial port it found.
**Workaround:** pick the port by its USB vendor and product ID.

## STM32G4 dual-bank flash has a hole in the middle

**Symptom:** on an STM32G474 or G473 with less than the largest flash, a program over half the flash builds, then will not load or debug.
**Cause:** as delivered the flash is in dual-bank mode, and bank 2 starts at 0x08040000 whatever the flash size. On a 128 kB part bank 1 ends at 0x0800FFFF, so a program linked as one block runs into the gap.
**Workaround:** clear the DBANK option bit for one bank, or give the linker a region per bank. Not yet seen on our own hardware: from ST's reply in [its community thread](https://community.st.com/t5/stm32cubeide-for-visual-studio/stm32g474rb-can-t-debug-program-over-64-kb/td-p/857653) and the dual-bank memory map in RM0440.

## Native USB does not come back by itself after a lost link

**Symptom:** the board's serial port disappears from the computer and stays away; the cable is in and the board still runs.
**Cause:** the STM32 Arduino core only answers the computer. If the port gets stuck, the core has no timeout or retry of its own (read in its code). Why the port stuck was not found. The watchdog does not help, because the loop is healthy.
**Workaround:** do not ask the driver whether it is connected: a first recovery that waited for "not configured" did not fire in the real fault, most likely because the driver still said yes. Judge by the hardware: the computer's 1 ms frame number must move, and no USB interrupt may wait unserved. If either fails for 1.5 s, end USB, reset its hardware block, start it again.

- **A sleeping computer looks exactly like one that gave up on the port:** both are an idle bus, suspend flag and all. So do not try to tell them apart. Retry ever more slowly (after 4, 6 and 10 s, then 1 and 5 minutes), reset the board at most once, remember that in memory a reset does not clear (with a check value: it holds random values at power-on), and allow it again only after the link has been good for 10 s. A rule that resets after every three failures resets the board all night.
- **Leave a port alone that has had no computer on it since power-up:** a charger or a power bank sends no frames either.
- **Only with the motors off,** never while a machine is driven or ridden: how long the restart blocks the loop is not measured. A board reset is never the last step where a joint holds a load without a brake ([stop logic](methods/stop-logic.md), step 13).
- Keep the rule as plain logic and test it on the computer against hours of sleep, a charger and each fault.

**How far it is proven (one board, 2026-12-31):** links frozen or dropped on purpose came back every time, in 2.1 to 2.5 s when timed; a pretend sleep of 45 s gave three restarts and one reset. Not tried: a computer really asleep, a real charger. The real fault has not come back since, so the fix is not proven on it. The USB clock was also moved from the self-tuning oscillator to the crystal; whether that matters is not known.

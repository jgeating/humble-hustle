---
owner: firmware
status: working
last_reviewed: 2026-12-16
sources:
  - drive bring-up incidents, 2026-12-08 to 2026-12-10 (runaway axis, detached controller, holding joint)
---

# Bench motion safety

**Use it when:** an agent commands motion on real hardware: first move after assembly, reassembly, a firmware change or a new script.
**Result you get:** no runaway, nothing moving that shouldn't, and the machine put down safely whatever ends the session.

## Steps

1. **Nothing moves while anything is apart.** If a controller, motor or link is detached, no motion command until the owner says motion is OK. "Try again" means re-read, not re-run.
2. **Calibrate before motion.** After any reassembly the encoder offset may be wrong; an uncalibrated axis on a velocity test ran away at about 57 rev/s.
3. **Smallest test move first**, low torque caps, low speed (for example ≤ 1 rev/s at checkout).
4. **Two independent speed guards:** one in the drive (velocity / current limit), one in the host loop that stops on over-speed. Bench blocks creep, so watch position too.
5. **Guardian process.** Start a double-forked guardian that, on any exit of the control script (Ctrl-C, closed tab, `kill -9`, dropped adapter), lowers the arm and powers the drives off. If the adapter drops, wait for it and alert every 30 s.
6. **Never leave a drive holding.** Between tests, lower the load first, then power the drive off.
7. **List the bench-only bypasses** (guards or limits that only make sense on blocks, like a tilt guard) in one place, and walk the list to switch them off before real use and back on for the bench.
8. **Call the human audibly** when hands are needed, and hold motors off between steps.

## Check it worked

- Kill the control script with `kill -9` once on the bench: the guardian puts the arm down.
- Both speed guards trip on a deliberate over-speed at low torque.

## Why

- 2026-12-10: a motor on a detached controller was spun after "try again".
- 2026-12-10: a bench tilt guard cut a floor run; vibration of 6.9 m/s² read as 17° of tilt.
- 2026-12-09: a velocity test on an uncalibrated axis after reassembly ran away at about 57 rev/s.
- 2026-12-08: closing the terminal tab or `kill -9` would have left a joint holding.

## Known limits

- A guardian on the host does not cover a host crash or power loss; the drive's own watchdog and a hardware cut do ([safety circuits](../../electrical/methods/safety-circuits.md)).

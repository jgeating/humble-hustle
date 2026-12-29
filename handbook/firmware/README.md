---
owner: firmware
status: working
last_reviewed: 2026-12-29
sources:
  - control-board, drive and sensor-node firmware on a ride-on robot and two arms, 2026-12-07 to 2026-12-29
  - flashing and bench motion pages moved from handbook/electrical, 2026-12-22
---

# Firmware

Code on the boards and the host scripts that drive them: flashing, bring-up, stop logic, timing and telemetry, tests. Its parent, [electrical](../electrical/README.md), covers drives, sensors and kill circuits; board design is in [pcba](../pcba/README.md).

## Rules, and the page to open

1. **Say how you know.** Label every claim about what firmware does: seen on the machine, seen in simulation, or read in the code. "Not observed" is not "failed". For a bought drive, quote its source line ([moteus notes](../electrical/methods/moteus-notes.md)).
2. **Nothing moves until the bench rules are met.** Open [bench motion safety](methods/bench-motion-safety.md) before any motion command.
3. **Know the way back before you erase.** Open [flashing and recovery](methods/flashing.md) before a board's first flash, when choosing how a new board is flashed, or when a flash stalls.
4. **Bring a board up in stages, each one observed before the next.** Open [bring-up](methods/bring-up.md) for a new or rewired board, or a replaced drive.
5. **Every stop latches, there is one stopped state, one silent or faulted drive stops them all, and a hung controller is a case of its own.** Open [stop logic](methods/stop-logic.md) before touching stop, arming, mode or dead-man code.
6. **The control loop never waits:** no prints, no blocking sends, timing by the clock. Open [timing and telemetry](methods/timing-and-telemetry.md) before adding a message, a log, a bus or a node, or when chasing lag.
7. **One board layer, shared control code,** so the same code runs on the board, in host replay and in simulation. Open [structure and tests](methods/structure-and-tests.md) before a port, a new board or a controller change.
8. **A safety fix goes back to a fresh critic.** The author's own tests are not the check ([safety circuits](../electrical/methods/safety-circuits.md)).

Odd tool and language behaviour that cost time: [gotchas](gotchas.md). Skim its headings before debugging.

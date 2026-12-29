---
owner: firmware
status: working
last_reviewed: 2026-12-29
sources:
  - move of a ride-on robot's control from two linked MCUs to one, and its simulation, 2026-11-27 to 2026-12-29
---

# Structure and tests

**Use it when:** porting firmware to a new board, splitting work between MCUs, or changing a controller.
**Result you get:** one body of control code that runs unchanged on the board, in host replay and in simulation, so a change is tested before it reaches the machine.

## Steps

1. **Prefer one MCU with enough bus ports** over two linked ones. A second MCU that exists only to add a port adds a link to keep alive ([gotcha](../gotchas.md#default-serial-buffers-are-smaller-than-a-packet)). If one is needed (a radio, a bridge), make it a forwarder with no control logic.
2. **One board-layer header** holds pins, buses and clocks. Control code is shared and never names a pin.
3. **Port behaviour unchanged first.** Prove the port by replaying recorded inputs on the host and comparing outputs; improve afterwards.
4. **Simulate with the real code.** Compile the unmodified control code against a simulated board and step it in lockstep with the physics.
5. **Give simulated drives their real gains,** read from the drives. Assumed gains behaved differently.
6. **Say where each result was verified:** on the machine, in simulation, or by reading the code.
7. **An estimator gets a test for what its sensors cannot see.** A wheel measures speed only along itself; speed across it came from the accelerometer alone, and an error there never cleared. The controller waited for a slide that was not real and ignored full stick for up to 2 s (on blocks, 2026-12-29; once on the ground, 0.7 s). In 23 minutes of recorded driving the false slide was there for 35 s. A second, weak measurement cleared it in replay; the fix has not been driven yet.
8. **A test on blocks and a test on the ground find different bugs.** On blocks the wheels move and the accelerometer says nothing moved. Run the estimator's cases both ways.
9. **A safety fix goes back to a fresh critic** with the code and no conclusions; the author's own tests passed a stop decoder that a 2 µs spike could trip.

## Check it worked

- The host replay of a recorded run reproduces the recorded outputs, bit for bit. This is reachable: 551,575 driving passes of one test day matched exactly (2026-12-27). It needs the build hash, every setting and every planner input in the log, and a new record on each change of settings.
- The same source files build for the board and for the simulation with no edits.

## Known limits

- Replay proves the port matches the old behaviour, not that the old behaviour was right.

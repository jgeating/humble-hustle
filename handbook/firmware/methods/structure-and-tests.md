---
owner: firmware
status: draft
last_reviewed: 2026-12-22
sources:
  - move of a ride-on robot's control from two linked MCUs to one, and its simulation, 2026-11-27 to 2026-12-22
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
7. **A safety fix goes back to a fresh critic** with the code and no conclusions; the author's own tests passed a stop decoder that a 2 µs spike could trip.

## Check it worked

- The host replay of a recorded run reproduces the recorded outputs.
- The same source files build for the board and for the simulation with no edits.

## Known limits

- Replay proves the port matches the old behaviour, not that the old behaviour was right.

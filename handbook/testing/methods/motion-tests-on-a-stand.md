---
owner: electrical
status: draft
last_reviewed: 2026-12-31
sources:
  - a damping test that drove a lever into its load cell, 2026-12-31
  - a load cell button that slid into an extrusion slot under load, 2026-12-31
---

# Motion tests on a stand

**Use it when:** a script is about to move an actuator that has something within reach: a load cell, a clamp, a hard stop, a hand.
**Result you get:** the worst script error ends in a stopped motor, not a damaged sensor or a dropped load.

**First, can anything fall?** These steps assume a stand where the output can hang free, so a tripped limit switches the motor off. A joint that holds a load and has no brake must brake and hold instead, or it drops ([stop logic](../../firmware/methods/stop-logic.md), step 13). For such a joint (reasoned, not yet tested on one):
- wherever a check below passes on "off", the pass is "brakes and holds, or is lowered"; support the load before every one of them;
- the second way to stop must hold or lower it too, not cut its power;
- decide what the board does when it comes back from a reset: until then the drive may keep its last command, and switching off at restart drops the load.

## Steps

1. **Put the limits in the controller, on by default,** and let scripts tighten them, never remove them. The host's own speed guard ([bench motion safety](../../firmware/methods/bench-motion-safety.md), step 4) stays as the second one; on a machine with its own board, the second guard belongs in that board, because a script behind a radio link can be cut off:
   - speed, set just above what the test needs (0.8 rad/s for slow sweeps, 3 rad/s for hand feel), not at what the motor can do;
   - total torque, *including the soft stops*. A stiff soft stop met at speed asks for everything the motor has;
   - a speed limit that cuts out will trip on honest use: a 10 N·m/rad spring let go from 20° passed 3 rad/s. Let the push along the motion fade out as speed rises, and keep the cut-out above that. Fade only the push along the motion, never the braking. On a joint that holds a load, leave the torque that holds it out of the fade, and the cut-out must brake and hold (reasoned, not tested);
   - a sudden stop: deceleration of the output far above anything normal, and only when it opposes the motion, or a hand tap trips it;
   - the load cell, at a fraction of its rating in every mode, with a higher limit only while deliberately pressing.
2. **Write down where the obstacles are, in the actuator's own angle,** and have the controller or its server refuse a free-motion range that reaches them. Keep a margin of a few degrees. A range set as "where it is now, minus some" is how a lower stop ends up below the load cell.
3. **Simulate the exact script,** same gains, same steps, obstacles in place, measured lag in the loop. Print the largest swing, the top speed and the largest contact force. Run it once with the new limits removed: that shows which limit does the work.
4. **Announce those three numbers.** Then start at a fraction of them and look at the recording before the next step.
5. **Never pulse a soft spring with no damper.** ±3 N·m reversed on a 10 N·m/rad spring swung a lever 39°; torque divided by stiffness gives 17°.
6. **Record every channel at full rate,** including the sensor that is not part of this test. Its reading during an accident is the first thing asked for.
7. **While pressing, watch two readings against each other.** Stop if the position jumps (0.2° in 0.1 s) or the cell sees less than about 70 % of the expected force.
8. **Expect the first signs in the machine, not the log.** The person hears hammering before anyone reads a file. The power button belongs in their hand. Where nothing can fall, cutting power is always right. A loaded joint without a brake is supported first: cutting its power drops it.
9. **After the fact, estimate the load two ways** (travel into a known contact stiffness; the same script in simulation) and say plainly which numbers are estimates.

10. **Keep a second way to stop the motor that does not live on the controller board.** Every guard on that board dies with it, and a drive without its own timeout keeps the last command. A second adapter on the same bus, or a power switch in the person's hand. Two controllers never talk to one drive at once: the second takes the bus only when the first is silent and cannot start talking again: a hung board that resets comes back on the bus.
11. **Log the error counts of the link in every run and compare them across runs.** Unanswered messages went from 2 to 6 a second to 24 to 33 after an impact: check plugs and splices before the next test. (Here the count was back to 1 a second later that day; nothing loose was found.)

## Load cell seats

- A button cell must meet a flat, square face, well clear of slots and chamfers. Extrusion for rollers has 45° edges beside the slot; a plain-slot drawing hides them. A button near one held to 88 N·m, then slid in and took a side load.
- Check the zero and the slope again after any slip, at low force, before going higher.

## Check it worked

- **Motor on, holding still, then cut the computer's link:** read back afterwards that the board says why it stopped and the drive says it is off. Do this before the first test that moves.
- Break the link to the drive on purpose, in the control mode the test uses, with the joint unloaded or supported: the drive may let go. Freeze the controller board as well. A drive can keep its last command: here a motor stayed enabled for about a minute after its adapter dropped out. Some drives' own timeout covers only some modes.
- Break the board on purpose, motor unpowered, and time its return: endless loop, endless loop with interrupts off, bad memory write, lost USB. Keep a few words of memory that survive a reset (reset cause, last step reached), so it can say afterwards what happened.
- Recreate the state you found, not a similar one: a link dropped on purpose recovered in tests, while the real fault did not. A test that can strand the board also arms a one-shot timer that resets it, so nobody has to walk over and press a button. Only with the motor unpowered and any load supported: a reset under power can drop a load or leave the drive on its last command. Take the timer out of normal firmware.
- Check the checker: one script reported "did not come back" for a board that had, because it held a stale port handle.
- Trip each limit once on purpose, gently, on the real motor.
- Replaying the worst script so far in simulation ends stopped, with no force on the obstacle.

## Why

- 2026-12-31: a script with a 9 rad/s limit and a lower stop 5° below the load cell hit the cell 11 times at 6 rad/s before the person cut the power. About 700 N on a 490 N cell, estimated, because the cell was not in that recording. The soft stop answered each arrival with the motor's full 60 N·m. In simulation, one limit at a time, the speed limit alone prevents it and so does the sudden-stop limit alone; the torque cap alone does not.
- 2026-12-31, later: the controller board vanished from USB in the middle of a gentle test. Broken on purpose afterwards, it came back in 1.7 s from a hang and from a crash (one hang took 13.6 s to show on the computer), but never from a lost USB link: the board most likely kept running, unreachable, for eight minutes. What cut the link is not known. After the fix it returned in 2 to 3 s, and with the motor holding still a cut link switched the motor off with the lever unmoved.
- 2026-12-31, earlier: a press test did not notice its contact slip at 88 N·m and pressed 13 more times.

## Known limits

- The thresholds are from one stand with a 235 mm lever and about 0.07 kg·m² at the output. Set yours from the simulation.
- A controller that loses its power cannot switch anything off. Power it from the motor's supply, not from the USB cable.

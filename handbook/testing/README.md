---
owner: electrical
status: draft
last_reviewed: 2026-12-31
sources:
  - characterising a 90 mm planetary joint actuator on a home-built stand, 2026-12-30 to 2026-12-31
---

# Test stands and testing

Moving real hardware to measure it: the stand, the limits, the instruments, and what may be concluded. How a controller stops is in [firmware stop logic](../firmware/methods/stop-logic.md); the rules for any first move are in [bench motion safety](../firmware/methods/bench-motion-safety.md).

## Rules, and the page to open

1. **Limits live in the controller, not in the test script.** A script written in a hurry is the thing they must survive. Decide first what a tripped limit does: switch off where nothing can fall, brake and hold where a load would drop. Open [motion tests on a stand](methods/motion-tests-on-a-stand.md) before any test that moves.
2. **Run the exact test in simulation first, with the stand's obstacles in it:** the load cell, the hard stops, the bench. A model without the obstacle passes the test that breaks it.
3. **Tell the person the real angle, speed and force,** taken from that simulation, before it moves. If the test turns out bigger than announced, stop it.
4. **After an incident, the next motion needs a yes.** State what broke, what it saw, what is not known.
5. **Record every sensor in every test,** above all the one that can be damaged, and show the result so it is obvious ([visual report](../reporting/methods/visual-report.md)).
6. **A test stops itself when its readings stop agreeing.** Two instruments that part company mean something moved.
7. **A guard nobody has tripped is a hope.** Before the first motion of a stand, break each recovery on purpose with the motor unpowered: hang the board, crash it, drop its link.
8. **When the link to the controller dies, say the motor's state is unknown,** and ask for the power button first (a load that could drop is supported before that). Do not reason it into "off".
9. **Compare like with like before calling a part damaged or a motor saturated:** same range, same direction, same instrument, and more than one run. Open [measuring an actuator](methods/measuring-an-actuator.md).

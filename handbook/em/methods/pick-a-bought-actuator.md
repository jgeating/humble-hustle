---
owner: structures
status: draft
last_reviewed: 2026-12-29
sources:
  - whole-library actuator scoring, 2026-12-26 and 2026-12-27 (calculated unless a line says measured)
---

# Pick a bought motor or actuator

**Use it when:** choosing a bought motor or geared actuator, and its controller, for a load that changes with time.
**Result you get:** a short list where every moment of the load is inside torque, speed, voltage, current, power and heat.

1. **Get torque and speed against time from the same run, with the old rotor taken out.** Then put each candidate's own rotor inertia (times ratio squared) back in. On a reversing load the rotor is part of the load.
2. **Score the whole library and drop nothing silently.** A part that cannot be scored keeps the reason. About a third of some 5,900 records lacked a number needed for any one plot (counted, 2026-12-26).
3. **Check pairs, not peaks.** Every sample must sit under the torque-speed curve at the sagged battery voltage. Then check the controller by itself: phase current (peak or rms, and for how long), supply current, plug rating, and peak power. A motor that passes torque and speed separately can still need more power than its drive can pass: one built-in drive rated 1.9 kW was asked for 3.5 (calculated, one case).
4. **Hold an outside controller to the current the motor maker allows,** not to what the controller can give.
5. **Count field-weakening current as heat, and plan for losing it.** On paper it took one joint motor from 180 to 335 rpm at 72 V (calculated from winding data, not measured). Ask whether the drive supports it; do not assume.
6. **Heat: copper through Km, plus drag at speed, plus gear loss.** Use the rms of the hardest-worked motor, not the average of a pair. State cooling (W/m2K or W/K), air and start temperature with the answer.
7. **Vary the guesses before ranking.** Rotor inertia x2, drag x0.5 and x2, cooling low and high. If the order changes, say the ranking is open and name the missing number.

**Check it worked:** motor power sums to load power plus losses; the new model with the change switched off gives the old answer exactly; the curve model reproduces a maker's printed torque-speed curve.

**Known limits:** a scored load is not a re-run. A new rotor inertia or torque limit changes the motion itself, so the pick goes back through the simulation before it counts.

## Traps in bought actuators

- **Bolts alone may not carry peak torque.** On one joint's output face, six M5 at 0.10 friction and 70 % of proof hold 55 % of peak torque in class 8.8 and 83 % in 12.9. Use the maker's pin holes, clamp as well, and do not put pins to work in thin sheet. (Calculated from the maker's drawing.)
- **Rear-cover screw holes may not be structure.** One maker says so on the drawing only. Read the drawing before choosing a mounting face.
- **Limit field weakening for driving, never for braking.** Above its plain top speed a drive needs that current to brake at full torque.
- **Shorting the phases is a weak emergency brake at speed and harsh at low speed.** Calculated for one joint: 1.5 times the stopping angle of powered braking from high speed, and a torque peak 1.5 times the gearbox rating at low speed.
- **Above a certain speed the motor's own voltage exceeds the controller's limit.** If the battery is cut off there, the controller is damaged. Compute that speed first.
- **A speed limit in controller firmware may only stop driving; it may not brake.** (Read from source, one firmware.)
- **Catalogue photos can show another model.** Read the name on the motor.

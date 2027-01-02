---
owner: electrical
status: draft
last_reviewed: 2026-12-31
sources:
  - characterising a 90 mm planetary joint actuator on a home-built stand, 2026-12-30 to 2026-12-31
---

# Measuring an actuator

**Use it when:** measuring backlash, stiffness, inertia, cogging, lag or torque constant on a stand.
**Result you get:** numbers that survive the obvious second question.

## Order that worked

1. Identity, limits and off-switch, motor off. 2. Friction and inertia, bare output. 3. Backlash. 4. Stiffness, output clamped. 5. Torque against a load cell. 6. Lag. 7. Cogging, which needs the lag.

## Traps, each one met

- **Stiffness:** the stand slides when torque reverses. Seat it at the peak, then take every level in one direction, then the other. Loops through zero gave wavy curves and 0.5° of slip.
- **Output encoder error looks like stiffness.** Its slow error over a turn was as big as the backlash; one side read three times stiffer until it was removed. Map it by sweeping the bare output both ways.
- **Inertia:** measure it more than one way, and include one that does not use the motor's torque reading (add up the parts). A maker's figure may describe the other side of the gearbox.
- **Load cell scale over a small range is not the scale.** Four points to 20 N·m read 18 % high after an incident; over 5 to 50 N·m the slope had moved under 1 %. With a weak amplifier the whole range was 300 converter steps and the steps are uneven. Compare the same wide range before saying "damaged", and look at straightness as well as slope: after the same incident the points lay up to 0.9 N·m off the line, against 0.2 before, so the cell was usable, not proven undamaged.
- **Look at the points before averaging them.** Gear contacts fell into hard and soft ones, and the runs held different shares: the plain average overstated the gain; hard against hard it was 31 % (3 contacts each, one run each).
- **Friction against speed:** hold steady speeds both ways through the same angles and take half the difference, so the lever's weight cancels. An earlier set, taken by pushing with a constant torque and reading the speed it settled at, looked flat; steady speeds showed 1.42 N·m plus 0.107 per rad/s. Then check the model by letting go: the coasting distance is what a hand feels.
- **When it feels draggy, look for your own drag first.** A speed limiter's damper gave nearly 5 N·m just above its threshold, and a cogging correction pushed hard at speed braked 0.3 to 0.5 N·m. Simulate the software with friction set to zero: whatever is left is yours.
- **Average the press going up and coming down:** friction puts them about 2 N·m apart, and it cancels.
- **Saturation grows with torque.** A bend that arrives and then stays the same size is more likely the instrument.
- **Lag:** sweep at two speeds with the cancelling torque led by 0 to 8 ms and take the smoothest. One bought drive landed its torque 3.8 ms late whichever way it was sent, and its status message did not show it. Leading by the right time took speed wobble from 0.045 to 0.009 rad/s.
- **A late spring drives a swing.** Add damping of stiffness times lag just to cancel it.

## Cogging table

1. Sweep slowly both ways (0.03 rad/s at the output) under a stiff, well damped position hold, over at least four rotor turns.
2. Use only samples where it slides, take off inertia torque *at the known inertia* (fitting the inertia as well made the waves too small), average both directions.
3. Repeat with the table on: motion gets smoother and the waves settle. The first pass was up to 20 % low because the rotor stuck and slipped.
4. Judge by how evenly the output turns with it on and off, not by the torque left over: a lead in the command shows up there as false ripple.
5. Test the whole chain on a pretend motor whose cogging you know.

## Check it worked

- Two recordings made separately give the same large waves within a few percent.

## Known limits

- One actuator, one stand. The order and the traps should carry over; the numbers will not.

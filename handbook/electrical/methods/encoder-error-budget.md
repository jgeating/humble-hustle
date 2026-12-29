---
owner: electrical
status: working
last_reviewed: 2026-12-16
sources:
  - encoder error stack-up and critic review, 2026-11-28 to 2026-12-01
  - moteus public firmware source, read 2026-11-28
---

# Encoder error: what it is made of

**Use it when:** choosing or designing a position sensor for a motor drive, before drawing it.
**Result you get:** one table of error terms, biggest first, in stated units, plus the velocity ripple the drive will actually see.

## Steps

1. **Start from what the drive can live with** (from its firmware or maker, not from the owner), and say whether angle or velocity error matters more. Often noise-driven velocity error matters more than angle.
2. **Stack every term:** run-out, eccentricity, tilt, gap change, interpolation, quantisation, read latency, noise. Terms sharing one bearing play are not added at their worst: take that pair's largest movement.
3. **Units on every line.** Mechanical vs electrical degrees (× pole pairs) is checked on every published figure.
4. **Velocity ripple through the drive's filter.** An angle error repeating k times per turn shows, below the filter corner, as k × its amplitude (radians) as a share of speed. Use the drive's real filter ([moteus notes](moteus-notes.md)), quoted from source, not a summary.
5. **Field-solve capacitance and coupling** (a minute in a 2-D solver) instead of a rule of thumb.
6. **Plan the test speeds off-round.** At round speeds whole PWM periods fit an electrical period and the sampled duty repeats, hiding ripple.
7. **Blind critic before any number travels.** Hold a new headline until the critic is back; send only pictures and facts before.

## Check it worked

- Each term cites its source (datasheet page, solve, or firmware line).
- The total is plotted with its biggest terms named, and the drive's own limit if it has one, angle and velocity both.

## Known limits

- The stack-up is only as good as the mechanical tolerances fed in; re-run it when the CAD changes.

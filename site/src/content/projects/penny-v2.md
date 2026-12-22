---
title: "Penny v2 (Kinetik)"
---

*2017–2018 · Generation 2 ("Kinetik") — Three-wheel belt-driven continuous-rotation swerve drive.*

<video controls playsinline preload="none" poster="/projects/vid/penny-v2-swerve-poster.jpg">
  <source src="/projects/vid/penny-v2-swerve.mp4" type="video/mp4" />
</video>

*Penny v2 ("Kinetik") flat-ground testing on three independently steered and driven rubber wheels ([watch on YouTube ↗](https://www.youtube.com/watch?v=b__uUMvS63U)).*

## Putting steered rubber on the ground

Replacing shredded omniwheels with swerve modules — where every wheel both drives and steers continuously through 360° — put full rubber tread on the floor in every direction. Keeping three corners for v2 guaranteed all three wheels touched uneven ground without suspension while cutting module count and cost by a quarter compared to a four-corner build.

![Triangular three-wheel swerve platform with clear acrylic top deck showing three belt-driven steering axes.](./img/penny-v2-hero.jpg)

*Penny v2 ("Kinetik"), a triangular aluminum-and-acrylic three-wheel swerve platform originally built with a Drexel Senior Design team and later reworked with new VESC electronics, encoders, and wheels.*

Each corner used a chassis-mounted yaw motor driving a vertical steering shaft via timing belt, with a 4-wire slip ring (48 V, GND, CANH, CANL) passing power and CAN down to the rotating caster fork so the drive wheel could spin endlessly without wrapping wires.

![Close-up of the v2 swerve caster fork, timing-belt drive reduction, and swinging outboard drive motor.](./img/penny-v2-module.jpg)

*One v2 corner module beneath the deck, where the drive motor rode outboard on the steered fork and drove the wheel through a toothed belt.*

| Parameter | Penny v2 ("Kinetik") |
|---|---|
| **Kinematics** | 3-wheel independent swerve (6 actuators total: 3 steer, 3 drive) |
| **Mass & Rating** | ~40 kg (88 lb) curb mass; 136 kg (300 lb) deck load rating |
| **Pass-through** | 4-circuit slip rings (48 V, GND, CANH, CANL) for unlimited yaw |
| **Control** | Position-controlled yaw with motion profiling; velocity-controlled VESC drive; [Gen 1 Arduino Due shield](/projects/penny/pcbas/) |

## The wheel compound trials

Getting three steered wheels to grip predictably without tearing apart took three rounds of tire testing:

![Early pneumatic wheel mounted in the v2 swerve fork.](./img/penny-v2-pneu-wheel.jpg)

*Testing a soft 65A pneumatic tire inside the v2 fork before settling on concentric 65A Colson industrial wheels.*

- **65A pneumatic hubs:** Best grip and ride compliance, but cheap off-the-shelf hubs ran eccentric and tore themselves apart under side-scrub loads.
- **86A polyurethane scooter wheels:** Concentric and tough, but far too hard — skidded across smooth floors whenever carving hard.
- **65A Colson industrial wheels:** The workable middle ground — true geometry with enough tread grip to hold flat-ground corners.

## What limited v2

1. **Outboard swinging motor inertia.** Hanging the heavy drive motor off the side of each steering fork created large offset inertia that shook the chassis during fast steering reversals and left swinging motor cans exposed beneath the deck.
2. **High center of gravity and triangular tip lines.** Stacking steering pulleys above hanging caster forks pushed the rider high off the floor, and a triangular footprint leaves narrower roll-over margins along its three flat edges than a square four-corner stance.
3. **Heading overshoot without robot-level profiling.** Early yaw control slammed robot inertia past setpoints until motion profiling was added across yaw and drive states.

Those lessons pointed directly to [Penny v3](/projects/penny/v3/): four corners for symmetric standing stability, hub motors recessed into the frame to drop deck height to 128 mm, and load-cell footpads for hands-free riding.

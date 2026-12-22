---
title: "Penny v1 (Victor)"
---

*2015–2016 · Generation 1 ("Victor") — Three-wheel omnidirectional Kiwi drive.*

<video controls playsinline preload="none" poster="/projects/vid/penny-v1-driving-poster.jpg">
  <source src="/projects/vid/penny-v1-driving.mp4" type="video/mp4" />
</video>

*Penny v1 ("Victor") driving test at half voltage with sensored 7 kW outrunners, VESC controllers, and gyro heading hold ([watch Driving Sample on YouTube ↗](https://www.youtube.com/watch?v=IdOF9dfA4ZQ) · [Daybreak demo on YouTube ↗](https://www.youtube.com/watch?v=idqIdUsM3s4)).*

## Why build a rideable holonomic platform?

The goal from day one was simple: build a compact electric platform a person could stand on that beats human flat-ground agility — instant lateral jukes, curved translations, and independent spin — as a testbed for organic human-in-the-loop control and high-power electromechanical design.

The simplest way to move in any planar direction without steering actuators is a three-wheel Kiwi drive: three omniwheels spaced 120° apart, each driven by one motor while passive perimeter rollers let the wheel slip sideways.

![Penny v1 built on a hexagonal plywood deck with three belt-driven omniwheel corners.](./img/penny-v1-hero.jpg)

*The completed v1 platform ("Victor") with three brushless outrunners spaced 120° around a hexagonal plywood deck, belt-driving double-row omniwheels.*

![Bench layout and wiring of Penny v1.](./img/penny-v1-under.jpg)

*Bench wiring layout showing the three hall-sensored brushless outrunners, motor controllers, timing-belt reductions, and dual LiPo packs.*

| Parameter | Penny v1 ("Victor") |
|---|---|
| **Kinematics** | 3-DOF planar Kiwi drive (3× omniwheels at 120°, 3 actuators) |
| **Propulsion** | 3× 7 kW-class sensored BLDC outrunners, VESC controllers, timing-belt reduction |
| **Chassis** | Hexagonal plywood plate with aluminum motor and axle brackets |
| **Control** | Handheld RC transmitter with onboard gyroscope heading-hold feedback |

## What broke — and why omniwheels hit a dead end

Adding hall sensors and gyro heading feedback made Victor fun to drive, but riding a high-power omniwheel platform quickly exposed three hard physical limits:

![Close-up of chewed-up passive omniwheel rollers after high-power riding.](./img/penny-v1-worn-omni.jpg)

*After hard flat-ground runs, rider weight and lateral scrub torque shredded the small passive perimeter rollers.*

1. **Perimeter rollers cannot carry human-scale power.** On an omniwheel, all vertical load and tractive shear pass through tiny passive sub-rollers and thin cross-pins. Under rider weight and multi-kilowatt bursts, the rollers chewed themselves apart and rattled loudly over every floor seam.
2. **Discontinuous contact and uneven coasting.** Transitioning from one passive roller to the next drops continuous ground contact, and rolling resistance differs sharply between the driven direction and the sideways coasting direction.
3. **Inherent yaw sensitivity.** With no steered wheel plane and no closed-loop traction control, uneven roller scrub across the three corners constantly disturbed heading under hard acceleration.

To put real, continuous rubber tread on the ground without giving up omnidirectional motion, the wheels themselves had to steer. That ended the omniwheel line and kicked off [Penny v2](/projects/penny/v2/) — the first true swerve drive.

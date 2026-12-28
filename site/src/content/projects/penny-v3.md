---
title: "Penny v3"
---

<link rel="stylesheet" href="/projects/penny.css">

<div class="pn-split">
<div class="pn-lede">

The third Penny had four wheels, a low deck, and the first pads that let you steer by shifting your weight. It proved the idea works. Then hard riding melted its motors.

| | |
|---|---|
| **Built** | 2018–2023 |
| **Size** | 615 mm (24 in) square, deck 128 mm (5 in) high |
| **Wheels** | Four, with a motor inside each one, steered by belts |
| **Battery** | 48 lithium-ion cells, 12 in series, 50.4 V full |
| **Steered by** | Two foot pads on eight load cells (sensors that measure weight) |

</div>
<div>

<video controls playsinline preload="none" poster="/projects/vid/penny-v3-sampler-poster.jpg" aria-label="Penny v3 driving on an outdoor court" width="1280" height="720">
  <source src="/projects/vid/penny-v3-sampler.mp4" type="video/mp4" />
</video>

*An agility test ([on YouTube](https://www.youtube.com/watch?v=MCckQ3_P2LU)).*

</div>
</div>

## How v3 goes together

<video controls playsinline preload="none" poster="/projects/vid/penny-v3-build-poster.jpg" aria-label="Animation: one wheel module of Penny v3 is built part by part, four of them drop into the frame, the steering motors, belts, battery and controller go in, then the eight load cells and the foot pads, and the wheels are seen driving from below" width="1280" height="720">
  <source src="/projects/vid/penny-v3-build.mp4" type="video/mp4" />
</video>

*One corner built part by part, then the whole robot, in under two minutes. Rendered from the 2021 CAD, no sound. The wiring, side foam and wheel covers on the real one are not drawn.*

<div class="pn-split">
<div>

## Low and square

v2 stood tall on three corners. v3 set four wheels into cutouts in a flat box, so the rider stands close to the ground with a wheel near each corner. The wheels came from electric skateboards, with the motor built in.

</div>
<div>

![Penny v3 with its foot pads off, showing the four corners and the battery in the middle.](./img/penny-v3-hero.jpg)

*Foot pads off: a wheel module in each corner, the battery in the middle.*

</div>
</div>

<div class="pn-split">
<div>

## Steering with your feet

Each foot stood on its own pad with four sensors under it. Lean forward to go forward, put weight on one foot to go sideways, twist your feet to turn. An IMU, a chip that senses turning and acceleration, helped keep it steady. v4 still works this way.

</div>
<div>

<video controls playsinline preload="none" poster="/projects/vid/penny-v3-recap-poster.jpg" aria-label="Short clips of Penny from 2015 to 2023" width="854" height="480">
  <source src="/projects/vid/penny-v3-recap.mp4" type="video/mp4" />
</video>

*From 2015 to 2023, ending with riding v3 by weight shift ([on YouTube](https://www.youtube.com/watch?v=rDSnNYSkQrA)).*

</div>
</div>

<div class="pn-split">
<div>

## What broke

The wheel motors were sealed, so their heat had nowhere to go. Pushed hard, they got hot enough to melt the insulation on their own windings.

## What came next

[v4](/projects/penny/hardware/) changed two things first:

- **A way out for the heat.** Open motors clamped into aluminum, with a fan.
- **Air-filled tires.** Far more grip than v3’s hard wheels, and a softer ride over cracks.

Before that design settled, there was a detour: a [twisted belt](/projects/penny/v4-twisted-belt/).

</div>
<div>

![The underside of Penny v3, with four wide wheels set into the bottom plate.](./img/penny-v3-underside.jpg)

*From below: four wide wheels, each steered by a belt.*

</div>
</div>

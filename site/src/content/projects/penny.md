---
title: "Penny"
---

<link rel="stylesheet" href="/projects/penny.css">

<div class="pn-split">
<div class="pn-lede">

Penny is an electric platform you stand on and steer by shifting your weight. All four wheels can point any way and all four are powered, so it can go forward, slide sideways, spin, or do all three at once.

</div>
<div>

<div class="pn-tiles">
<div><b>4 wheels</b><span>each one steers and drives</span></div>
<div><b>8 motors</b><span>no belts or gears between motor and wheel</span></div>
<div><b>8 sensors</b><span>under your feet, to feel how you stand</span></div>
<div><b>6.7 m/s</b><span>fastest ride so far (15 mph), from wheel speed</span></div>
</div>

</div>
</div>

<video class="pn-auto" controls loop muted playsinline preload="none" poster="/projects/vid/penny-v4-fast-lap-poster.jpg" aria-label="Josh riding Penny v4 on a running track, accelerating from a stop and carving a fast lap around the cones" width="1280" height="720">
  <source src="/projects/vid/penny-v4-fast-lap.mp4" type="video/mp4" />
</video>

*Josh riding Penny v4, December 2026. Watch the full lap from above at 0:15.*

## How v4 goes together

<video controls playsinline preload="none" poster="/projects/vid/penny-v4-build-poster.jpg" aria-label="Animation: one wheel module of Penny v4 is built part by part, with one cut showing cooling air flowing through the hollow axle and another showing power crossing the slip ring, then four modules drop into the frame, the battery, power board and control board open up, the foot pads go on, a cut shows the spring under a pad, and the wheels are seen driving from below" width="1280" height="720">
  <source src="/projects/vid/penny-v4-build.mp4" type="video/mp4" />
</video>

*One corner built part by part and cut open to show the cooling air and the slip ring, then the whole robot, in three minutes. Rendered from the CAD, with simulated airflow, no sound. It includes parts still to be fitted: a new fan and side covers, the new power board and a lower emergency stop.*

<div class="pn-split">
<div>

## Seen from underneath

<video class="pn-auto" controls loop muted playsinline preload="none" poster="/projects/vid/penny-v3-underneath-poster.jpg" aria-label="Penny v3 standing on its edge with the underside facing the camera: all four wheels turn together to point in a new direction" width="720" height="800">
  <source src="/projects/vid/penny-v3-underneath.mp4" type="video/mp4" />
</video>

*The previous version, v3, stood on its edge in 2023. All four wheels steer together. v3 turned them with belts; on v4 the motors do it directly.*

</div>
<div>

## How it works

1. **You shift your weight.** Your feet rest on two plywood pads, each on four load cells (sensors that measure weight). Lean onto your toes, onto one foot, or twist.
2. **The control board reads it.** 500 times a second it works out how you’re leaning and turns that into a speed and a turn rate.
3. **Each wheel does its part.** Every corner has one motor to steer the wheel and one inside the wheel to drive it. The board gives each wheel its own angle and speed.

Leaning forward makes Penny speed up under you, which helps bring you back upright, a bit like a Segway. At its speed limit it can’t do that any more, so the rider has to ease off. Unlike a Segway, it has four wheels, so it stands on its own.

## Why build it?

The goal since 2015: a small platform you stand on that moves on flat ground at least as nimbly as a person on foot. That takes three things at once: wheels that push in any direction, enough power to keep up with a rider, and controls that feel natural without thinking about them.

</div>
</div>

## Four versions in eleven years

<div class="pn-cards">
<a class="pn-card" href="/projects/penny/v1/">

![Penny v1: a plywood deck with three wheels.](./img/penny-v1-hero.jpg)

**v1 · 2015–2016** Three wheels with rollers around the rim. It went any direction, until the rollers wore away.

</a>
<a class="pn-card" href="/projects/penny/v2/">

![Penny v2: a triangular platform on three steered wheels.](./img/penny-v2-hero.jpg)

**v2 · 2017–2018** Three steered rubber wheels. Real grip, but tall and tippy.

</a>
<a class="pn-card" href="/projects/penny/v3/">

![Penny v3 with its foot pads off.](./img/penny-v3-hero.jpg)

**v3 · 2018–2023** Four wheels, a low deck and the first weight-sensing pads. The motors overheated.

</a>
<a class="pn-card" href="/projects/penny/hardware/">

![Penny v4 leaning into a turn with Josh aboard.](./img/penny-v4-hero.jpg)

**v4 · 2024–today** A motor in every wheel, air-filled tires, cooling and new electronics.

</a>
</div>

Between v3 and v4 there was also a [twisted-belt design](/projects/penny/v4-twisted-belt/) that worked on the bench and was dropped for being too complicated.

<div class="pn-split">
<div>

## Where it stands

*December 28, 2026*

| | |
|---|---|
| **Riding** | Working. Standing rides outdoors, in every direction, since December 18. |
| **Control board** | A total success. Built for Penny, it runs the whole robot, and everything on it has worked flawlessly. |
| **Power board** | Designed, not ordered yet. It will replace a hand-wired switch box, soak up braking energy and carry an emergency stop button that cuts the power without software. |
| **Heat** | Being worked on. On long, hard rides the motor controllers reach 65 °C and hold back power to protect themselves. |
| **Wobble** | Being worked on. On the two livelier settings, rider and board can rock together about twice a second. |

**Penny is an experimental machine that can throw its rider.** It isn’t a product or a kit, and nothing here is a safe design to copy.

</div>
<div>

## Go deeper

- **[Hardware](/projects/penny/hardware/):** the frame, a cutaway of one wheel module, and the full 3D model to turn around.
- **[Controls](/projects/penny/controls/):** how a lean becomes motion, what makes it stop, and the live dashboard.
- **[Electronics](/projects/penny/pcbas/):** the circuit boards, part by part.
- **Earlier versions:** [v1](/projects/penny/v1/), [v2](/projects/penny/v2/), [v3](/projects/penny/v3/) and the [twisted belt](/projects/penny/v4-twisted-belt/), with what broke and what came next.

<img src="/projects/img/penny-v4-control-board-bare.webp" alt="The finished control board in its black printed tray on a wooden floor: load-cell plugs along the back edge, a large processor in the middle, a purple fuse and a yellow battery plug at the right." width="1300" height="975" loading="lazy">

*The finished control board.*

*Josh designs, builds and rides Penny. AI agents help with the code, the circuit boards and the simulations.*

</div>
</div>

<script src="/projects/penny.js"></script>
<script>
// Sections that lived on this page before December 2026: old links still land in the right place.
(() => { const h = location.hash; if (/^#(load-pads|ride-log|live-telemetry|standing-rider)/.test(h)) location.replace('/projects/penny/controls/');
  else if (/^#(zero-belts|interactive-|system-architecture|v4-)/.test(h)) location.replace('/projects/penny/hardware/'); })();
</script>

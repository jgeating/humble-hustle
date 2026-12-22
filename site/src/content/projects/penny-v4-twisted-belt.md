---
title: "Penny twisted-belt prototype"
---

<link rel="stylesheet" href="/projects/penny.css">

<div class="pn-split">
<div class="pn-lede">

Before today’s v4 there was another one. It kept both motors bolted to the frame and sent power down to the wheel through a belt with a quarter twist in it. It worked on the bench. It was dropped in October 2024 for being too complicated.

| | |
|---|---|
| **Designed** | November 2023 to August 2024 |
| **How far it got** | A 3-D printed wheel module, tested on the bench. Printed parts for the whole robot were laid out in August 2024. |
| **Motors** | Two per wheel, both fixed to the frame |
| **Wheel** | 5 in (127 mm), air-filled |
| **Slip rings** | None needed: no wires turn with the wheel |

## The idea

A wheel that steers all the way around makes it hard to get power to it. [v2](/projects/penny/v2/) hung heavy motors on the swinging wheels. [v3](/projects/penny/v3/) sent power through rotating electrical joints. This design avoided both: nothing electrical turned at all.

</div>
<div>

<video controls playsinline preload="none" poster="/projects/vid/penny-v4-twisted-belt-poster.jpg" style="max-height:540px;width:auto" aria-label="The twisted-belt module spinning and steering on the bench" width="360" height="640">
  <source src="/projects/vid/penny-v4-twisted-belt.mp4" type="video/mp4" />
</video>

*Spinning and steering at the same time ([on YouTube](https://www.youtube.com/shorts/ZGnkrqO86AI)).*

</div>
</div>

## How it works

1. One motor turns a pulley in the middle of the module, by belt.
2. From there a second belt runs down through the hollow steering axis, twisting a quarter turn on the way, and drives the wheel.
3. The other motor turns the whole wheel housing, by its own belt, to steer.

<div class="pn-cards">
<div class="pn-card">

![The module with its lid off, showing the upper belt and center pulley.](./img/penny-v4-tb-internals-top.jpg)

**Lid off** The upper belt drives the center pulley.

</div>
<div class="pn-card">

![The open module from the side, with the wheel underneath.](./img/penny-v4-tb-internals-side.jpg)

**From the side** The wheel sits underneath. The twisted belt that drives it is hidden inside.

</div>
<div class="pn-card">

![The closed module on the bench.](./img/penny-v4-tb-module.jpg)

**Assembled** One finished corner, 3-D printed.

</div>
<div class="pn-card">

![A render of the whole robot with four twisted-belt modules.](./img/penny-v4-tb-cad.jpg)

**The plan** The whole robot in CAD, May 2024. The design was dropped before any metal was cut.

</div>
</div>

## Turn it around in 3-D

<div class="pn-box pn-3d pn-wide" data-src="/projects/cad/penny-v4-twisted-belt.cvz"><div class="pn-row"><p>The housing of one wheel module, a 0.6 MB download. The belts aren’t in this model.</p><button type="button" class="pn-btn">Load the 3-D model</button></div></div>

<div class="pn-split">
<div>

## Why it was dropped

- **Too many parts.** Three belts, several pulleys and a multi-piece housing in every corner, all to build, align and keep tight.
- **Would the belt last?** A toothed belt isn’t meant to be twisted a quarter turn in a short space. With a person’s weight on the wheel, it might have worn out quickly. That was a worry, not something a test showed.

</div>
<div>

## What came next

In October 2024 a simpler answer turned up: flat, ring-shaped motors that fit inside a 6-inch wheel and turn it directly. No belts, pulleys or shafts at all. That is [today’s v4](/projects/penny/hardware/).

</div>
</div>

<script src="/projects/penny.js"></script>

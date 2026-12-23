---
title: "Penny v4 controls"
---

<link rel="stylesheet" href="/projects/penny.css">

You steer Penny with your feet. This page follows one lean from the pads to the wheels and back to you, then covers what makes the robot stop.

<div class="pn-split">
<div>

## What your feet tell it

Each foot stands on its own pad with a load cell near each corner. Four readings give two things: how much weight is on that foot, and where its center of pressure is.

| Move | What you do | How it’s measured |
|---|---|---|
| **Forward, back** | Press on your toes or heels | Pressure point of both feet, averaged by weight |
| **Sideways** | Put more weight on one foot | (right − left) ÷ total weight |
| **Turn** | Left toes and right heel to turn right | Left foot’s pressure point − right foot’s |

Every value is compared with how you stand when you start, so your natural stance counts as centered. Dividing by weight makes light and heavy riders feel much the same.

</div>
<div>

<div class="pn-box"><div class="pn-pads"></div><p class="pn-note">Uses the robot’s own formulas for reading your feet. Arrow lengths are only a guide.</p></div>

</div>
</div>

## From lean to motion

Pick a direction, then a step, to see what happens to the signal there.

<div class="pn-box pn-wide" id="pn-signal"></div>

Forward, back and sideways work like a gas pedal: the lean sets how hard to speed up. Turning works like a steering wheel: the twist sets how fast to turn.

<div class="pn-split">
<div>

## How lively it feels

A switch on the radio picks one of three settings. A stick and two knobs then set how strongly each direction responds to a lean. They don’t lower the speed limit.

| Setting | Response to the same lean | Hardest push | Speed limit |
|---|---|---|---|
| **Gentle** | 1× | 5 m/s² | 5 m/s (11 mph) |
| **Sport** | 2.5× | 10 m/s² | 10 m/s (22 mph) |
| **Turbo** | 5× | 10 m/s² | 10 m/s (22 mph) |

These are software limits, for forward and back. With a rider aboard the motors can’t reach 10 m/s²; about 6 is the estimate. The fastest ride so far reached 6.7 m/s.

**These are not safe values to copy.** Penny is an experimental machine that can throw its rider. Once it reaches its speed limit it can no longer catch a lean, and a rider who keeps leaning goes over the front.

</div>
<div>

## What makes it stop

The rider carries a small radio transmitter. When you steer with your feet, Penny only drives while a spring-loaded switch on it is held. It can also be driven by remote control, and that mode doesn’t need the switch.

| What happens | What Penny does |
|---|---|
| You let go of the switch | Motors off |
| Most of your weight comes off the pads | Motors off until you let go of the switch and press it again. This is a backup; the rider stops Penny before stepping off. |
| You flip the red stop switch | Motors off for as long as it is in the stop position |
| You flip the kill lever | Motors off, and they stay off |
| The radio drops out for a tenth of a second | Motors off, and they stay off |
| Any one motor fails or goes quiet | All eight off, and they stay off |

**None of these stops brakes the wheels.** Penny rolls on until it slows down, and it stops balancing your lean.

“Stay off” means nothing restarts until the rider resets it on the transmitter. All of these stops are software on the control board today; the planned [power board](/projects/penny/pcbas/#the-power-board-designed-not-ordered) adds a separate electrical cut.

**Some things do brake hard, and can throw the rider.** The red switch’s middle position holds the wheels at zero speed. And as a last layer, if the control board itself goes silent for a tenth of a second, each motor controller brakes its own wheel to a stop.

</div>
</div>

<div class="pn-split">
<div>

## The live dashboard

Penny sends its readings to a web page over Wi-Fi: weight on each foot, the lean, speed, turn rate and every motor’s temperature. It also saves each ride to a memory card, 500 times a second.

</div>
<div>

<video class="pn-auto" controls loop muted playsinline preload="none" poster="/projects/vid/penny-v4-dash-ride-poster.jpg" aria-label="The Penny dashboard playing back a ride" width="1080" height="624">
  <source src="/projects/vid/penny-v4-dash-ride.mp4" type="video/mp4" />
</video>

*The dashboard playing back a sideways ride from December 2026. Circles show how the weight on each sensor changes.*

</div>
</div>

<div class="pn-split">
<div>

## Testing without falling off

The same control code that runs on the robot also runs inside a physics simulator (MuJoCo), with a simulated rider on top. Many new ideas are tried there first.

</div>
<div>

## Still open: the wobble

In Sport and Turbo, rider and board can rock back and forth together about twice a second. You sway, the board corrects, the correction moves you, and it goes round again. The current work is finding a setting that damps the wobble without making Penny feel slow. What works in the simulator still has to be proven on the robot.

To see the rider’s half of the loop, the rider’s motion will be recorded by the [mocap suit](/projects/mocap/), a separate project whose first hardware is on order.

*Next: [the circuit boards](/projects/penny/pcbas/).*

</div>
</div>

<script src="/projects/penny.js"></script>

---
title: "Penny v4 hardware"
---

<link rel="stylesheet" href="/projects/penny.css">

<div class="pn-split">
<div class="pn-lede">

The current Penny has no belts, pulleys or gears. Each corner has two flat, ring-shaped motors: one turns the whole wheel assembly to steer it, the other sits inside the wheel and drives it.

## The numbers

| | |
|---|---|
| **Size** | 625 × 625 mm (24.6 in), standing height about 177 mm (7 in) |
| **Weight** | About 34 kg (75 lb), estimated from the CAD model. Not weighed yet. |
| **Wheels** | Four, 156 mm (6 in) air-filled tires, 450 mm apart |
| **Motors** | Eight CubeMars RO100, connected straight to the steering axis or wheel |
| **Motor torque** | 4 N·m continuous, 12 N·m peak each (maker’s figures) |
| **Motor controllers** | Eight mjbots moteus n1 |
| **Battery** | 24 lithium-ion cells, 10 Ah, 36 to 50.4 V ([details](#the-battery)) |
| **Foot pads** | Two, 18 mm plywood, each on four 50 kg load cells |

</div>
<div>

![Penny v4 with its covers and foot pads off, on a workbench.](/projects/img/penny-v4-open-spatial.jpg)

*Penny v4 with its covers and foot pads off.*

</div>
</div>

## Look inside

Pick a view, then point at or tap a number.

<div class="pn-box pn-wide pn-explore">
<div class="pn-row"><button type="button" class="pn-btn" data-stage="mod" aria-pressed="true">One wheel module, cut in half</button><button type="button" class="pn-btn" data-stage="top" aria-pressed="false">Whole robot, from above</button></div>
<div class="pn-ex"><div>
<div class="pn-stage" data-stage="mod"><img src="/projects/img/penny-v4-module-section.jpg" alt="Cutaway of one wheel module from the CAD model">
<button type="button" class="pn-pin" style="left:42%;top:30%" data-t="Steering motor" data-img="/projects/img/comp-ro100.jpg" data-d="A CubeMars RO100, a flat motor with a large hole through the middle. It turns the whole wheel assembly directly. The photo shows its copper windings.">1</button>
<button type="button" class="pn-pin" style="left:53%;top:29%" data-t="Slip ring" data-img="/projects/img/comp-slipring.jpg" data-d="A rotating electrical joint. It carries battery power and data down through the steering axis, so the wheel can turn round and round without twisting a cable.">2</button>
<button type="button" class="pn-pin" style="left:43%;top:48%" data-t="Drive motor" data-img="/projects/img/comp-ro100.jpg" data-d="A second RO100, inside the wheel. One turn of the motor is one turn of the wheel.">3</button>
<button type="button" class="pn-pin" style="left:53%;top:17%" data-t="Steering controller" data-img="/projects/img/penny-v4-corner.jpg" data-d="An mjbots moteus n1. It runs the steering motor and reports angle, speed, torque and temperature to the control board.">4</button>
<button type="button" class="pn-pin" style="left:40%;top:64%" data-t="Drive controller" data-img="/projects/img/penny-v4-corner.jpg" data-d="A second moteus n1. It turns with the wheel, so the heavy motor wires stay short and never cross the slip ring.">5</button>
<button type="button" class="pn-pin" style="left:69%;top:67%" data-t="Cooling fan" data-d="Blows air over the drive motor and its housing. The version before this one melted the insulation in its wheel motors.">6</button>
<button type="button" class="pn-pin" style="left:53%;top:88%" data-t="Air-filled tire" data-d="156 mm (6 in) across. It grips far better than the hard wheels on v3, and is the only suspension Penny has.">7</button>
</div>
<div class="pn-stage" data-stage="top" hidden><img src="/projects/img/penny-v4-cad-topdown.jpg" alt="The open frame from above, from the CAD model" loading="lazy">
<button type="button" class="pn-pin" style="left:50%;top:18%" data-t="Battery" data-img="/projects/img/penny-v4-battery-open.jpg" data-d="24 lithium-ion cells, 10 Ah: 50.4 V full, 36 V empty. This end is the front.">1</button>
<button type="button" class="pn-pin" style="left:50%;top:83%" data-t="Control board" data-img="/projects/img/penny-v4-board.jpg" data-d="Reads your feet, the radio and the motion sensor, and commands all eight motors. The Electronics tab takes it apart.">2</button>
<button type="button" class="pn-pin" style="left:19%;top:19%" data-t="Wheel module" data-img="/projects/img/penny-v4-corner.jpg" data-d="One of four, 450 mm apart. All four are the same design.">3</button>
<button type="button" class="pn-pin" style="left:34%;top:37%" data-t="Aluminum frame" data-img="/projects/img/penny-v4-open-spatial.jpg" data-d="625 mm (24.6 in) square. Material is cut away between the corners to save weight.">4</button>
</div></div>
<div class="pn-side" aria-live="polite"></div></div></div>

## Turn it around in 3-D

Open the parts list to hide pieces, or slice through the model.

<div class="pn-box pn-3d pn-wide" data-src="/projects/cad/penny-v4.cvz"><div class="pn-row"><p>The full CAD model, a 5.7 MB download.</p><button type="button" class="pn-btn">Load the 3-D model</button></div></div>

<div class="pn-split">
<div>

## The battery

| | |
|---|---|
| **Cells** | 24 Molicel P50B, a 21700 size (about 21 mm across, 70 mm long) |
| **Layout** | 12 pairs in series (12S2P) |
| **Voltage** | 50.4 V full, 43.2 V nominal, 36 V empty |
| **Capacity** | 10 Ah, about 430 Wh |
| **Weight** | About 1.7 kg (3.7 lb) for the cells alone, from the maker’s figure |

A ready-made e-bike pack, bought in 2026, in a 3D-printed box that bolts into the front of the frame. Two cells side by side share the current, and twelve of those pairs add up to the voltage. A full charge stops at 50.4 V, below the 54 V that the motor controllers can take.

</div>
<div>

![The green battery pack sitting in its open black box, with its thick red and black wires and a yellow plug.](/projects/img/penny-v4-battery-open.jpg)

*The pack in its box, lid off. December 2026.*

</div>
</div>

<div class="pn-cards">
<div class="pn-card">

![The battery pack out of its box on a workbench.](/projects/img/penny-v4-battery-pack.jpg)

**The pack** Out of its box, December 2026.

</div>
<div class="pn-card">

![The anti-spark switch inside the box, wrapped in black plastic, with its label showing.](/projects/img/penny-v4-battery-switch.jpg)

**Anti-spark switch** Made by Flipsky and rated for 100 A continuous. It brings the power on without a spark.

</div>
<div class="pn-card">

![The closed battery box with its screen on and its power button lit blue.](/projects/img/penny-v4-battery-closed.jpg)

**The closed box** The lid holds the power button and a small screen with voltage and charge. Photo from 2025.

</div>
</div>

<div class="pn-split">
<div>

## What changed from v3

- **No belts.** v3 steered through belts. Now each motor turns its axis directly, with nothing to stretch, slip or tension.
- **Heat has a way out.** v3’s sealed wheel motors cooked themselves. These clamp into aluminum, with a fan.
- **Air-filled tires.** More grip, and a softer ride over cracks and seams.

</div>
<div>

## Still open

On long, hard rides the limit is now the drive controllers: they reach 65 °C and hold back power to protect themselves. Cooling them better is an open problem. A new [power board](/projects/penny/pcbas/#the-power-board-designed-not-ordered) will also take over from the hand-wired switch box.

*Next: [how a lean becomes motion](/projects/penny/controls/).*

</div>
</div>

<script src="/projects/penny.js"></script>

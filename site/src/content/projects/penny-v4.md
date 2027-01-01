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
| **Weight** | About 33 kg (73 lb), estimated from the CAD model. Not weighed yet. |
| **Wheels** | Four, 156 mm (6 in) air-filled tires, 450 mm apart |
| **Motors** | Eight CubeMars RO100, connected straight to the steering axis or wheel |
| **Motor torque** | 4 N·m continuous, 12 N·m peak each (maker’s figures) |
| **Motor controllers** | Eight mjbots moteus n1 |
| **Battery** | 24 lithium-ion cells, 10 Ah, 36 to 50.4 V ([details](#the-battery)) |
| **Foot pads** | Two, 18 mm plywood, each on four 50 kg load cells |

</div>
<div>

![Penny v4 with its covers and foot pads off, on a workbench.](/projects/img/penny-v4-open-spatial.webp)

*Penny v4 with its covers and foot pads off.*

</div>
</div>

## Look inside

Pick a view, then point at or tap a number.

<div class="pn-box pn-wide pn-explore">
<div class="pn-row"><button type="button" class="pn-btn" data-stage="mod" aria-pressed="true">One wheel module, cut in half</button><button type="button" class="pn-btn" data-stage="top" aria-pressed="false">Whole robot, from above</button></div>
<div class="pn-ex"><div>
<div class="pn-stage" data-stage="mod"><img src="/projects/img/penny-v4-render-cut.jpg" alt="Cutaway of one wheel module from the CAD model">
<button type="button" class="pn-pin" style="left:37%;top:30%" data-t="Steering motor" data-img="/projects/img/part-ro100-windings.jpg" data-d="A CubeMars RO100, a flat motor with a large hole through the middle. It turns the whole wheel assembly directly. These are its copper windings. Photo: CubeMars.">1</button>
<button type="button" class="pn-pin" style="left:48%;top:28%" data-t="Slip ring" data-img="/projects/img/part-slip-ring.jpg" data-d="A rotating electrical joint. It carries battery power and data down through the steering axis, so the wheel can turn round and round without twisting a cable. The photo shows a similar one of the same size, from Adafruit.">2</button>
<button type="button" class="pn-pin" style="left:39.5%;top:50.5%" data-t="Drive motor" data-img="/projects/img/part-ro100-windings.jpg" data-d="The same RO100 as the steering motor, inside the wheel. One turn of the motor is one turn of the wheel. The copper windings stay still; a ring of magnets around them turns with the wheel. Photo: CubeMars.">3</button>
<button type="button" class="pn-pin" style="left:54.5%;top:13.5%" data-t="Steering controller" data-img="/projects/img/part-moteus-n1.jpg" data-d="An mjbots moteus n1. It runs the steering motor and reports angle, speed, torque and temperature to the control board. Photo: mjbots.">4</button>
<button type="button" class="pn-pin" style="left:29.5%;top:67.5%" data-t="Drive controller" data-img="/projects/img/part-moteus-n1-top.jpg" data-d="A second moteus n1. It turns with the wheel, so the heavy motor wires stay short and never cross the slip ring. The drawing shows its planned replacement and a heatsink. Photo: mjbots.">5</button>
<button type="button" class="pn-pin" style="left:76%;top:66%" data-t="Cooling fan" data-img="/projects/img/part-fan.jpg" data-d="Pulls air in past the drive controller, through the housing and out this side. The drawing shows a quieter one planned next. Photo: Delta, the 40 mm fan fitted now.">6</button>
<button type="button" class="pn-pin" style="left:54.5%;top:90%" data-t="Air-filled tire" data-img="/projects/img/part-tire.jpg" data-d="156 mm (6 in) across. It grips far better than the hard wheels on v3, and is the only suspension Penny has. Photo: MBoards.">7</button>
</div>
<div class="pn-stage" data-stage="top" hidden><img src="/projects/img/penny-v4-render-top.webp" alt="Penny from above with its foot pads and tower covers off, rendered from the CAD model" loading="lazy">
<button type="button" class="pn-pin" style="left:50%;top:17%" data-t="Battery" data-img="/projects/img/part-battery.jpg" data-d="24 lithium-ion cells, 10 Ah: 50.4 V full, 36 V empty. It sits in a printed box under this plate, at the front. Penny’s own pack is wrapped in green and shown further down. Photo: Bicycle Motor Works.">1</button>
<button type="button" class="pn-pin" style="left:50%;top:84%" data-t="Control board" data-img="/projects/img/part-control-board.jpg" data-d="Reads your feet, the radio and the IMU (a chip that senses turning and acceleration), and commands all eight motors. The Electronics tab takes it apart.">2</button>
<button type="button" class="pn-pin" style="left:17.5%;top:17.5%" data-t="Wheel module" data-img="/projects/img/part-wheel-module.jpg" data-d="One of four, 450 mm apart. All four are the same design.">3</button>
<button type="button" class="pn-pin" style="left:18%;top:41.5%" data-t="Aluminum frame" data-img="/projects/img/part-frame.jpg" data-d="625 mm (24.6 in) square. Material is cut away between the corners to save weight.">4</button>
<button type="button" class="pn-pin" style="left:50%;top:54%" data-t="Emergency stop and power board" data-img="/projects/img/part-power-board.jpg" data-d="Designed, not built yet. The red stop button will sit on top of a new power board, which feeds all eight motors and soaks up braking energy. Today a hand-wired switch box does that switching.">5</button>
</div></div>
<div class="pn-side" aria-live="polite"></div></div></div>

<div class="pn-split">
<div>

## Taken apart

These come from the CAD model, which is a step ahead of the robot. It shows the next motor controllers, a quieter fan and the new power board, and none of those are fitted yet. Black parts are drawn dark gray so you can see their shape.

![Penny with its foot pads off, showing the open frame, the battery and one uncovered steering tower.](/projects/img/penny-v4-render-open.jpg)

*Foot pads off, with the cover off one steering tower.*

</div>
<div>

<video class="pn-auto" controls loop muted playsinline preload="none" poster="/projects/img/penny-v4-apart-robot.jpg" aria-label="The whole robot comes apart: four wheel modules move out, foot pads lift off, and the battery, power board and control board come out of the frame" width="720" height="720">
  <source src="/projects/vid/penny-v4-apart-robot.mp4" type="video/mp4" />
</video>

*Four wheel modules, two foot pads, the battery and two circuit boards, all bolted to one frame.*

</div>
</div>

<div class="pn-cards pn-apart">
<div class="pn-card">

<video class="pn-auto" controls loop muted playsinline preload="none" poster="/projects/img/penny-v4-apart-steering_tower.jpg" aria-label="The steering tower separates: cover, controller, slip ring, motor windings, aluminum housing and mounting plate" width="720" height="720">
  <source src="/projects/vid/penny-v4-apart-steering_tower.mp4" type="video/mp4" />
</video>

**Steering tower** The top half of each corner. Its motor turns the whole wheel. The hole through the middle holds a slip ring, a joint that passes power and data while it spins, so the wheel can turn forever without twisting a cable.

</div>
<div class="pn-card">

<video class="pn-auto" controls loop muted playsinline preload="none" poster="/projects/img/penny-v4-apart-steering.jpg" aria-label="The wheel carrier separates sideways: covers, heatsink, controller, two aluminum brackets, copper windings and fan" width="720" height="720">
  <source src="/projects/vid/penny-v4-apart-steering.mp4" type="video/mp4" />
</video>

**Wheel carrier** The part that turns. It holds the drive motor’s copper windings, its controller and heatsink on one side, and a fan on the other that pulls air through.

</div>
<div class="pn-card">

<video class="pn-auto" controls loop muted playsinline preload="none" poster="/projects/img/penny-v4-apart-wheel.jpg" aria-label="The wheel separates along its axle: ring of magnets, two hub halves, tire and bolts" width="720" height="720">
  <source src="/projects/vid/penny-v4-apart-wheel.mp4" type="video/mp4" />
</video>

**Wheel** The motor’s magnets are fixed straight to the wheel hub, so one turn of the motor is one turn of the tire.

</div>
<div class="pn-card">

<video class="pn-auto" controls loop muted playsinline preload="none" poster="/projects/img/penny-v4-apart-foot_pad.jpg" aria-label="The foot pad separates: handle, plywood, four load cells, and the spring and bolt that hold the pad down" width="720" height="720">
  <source src="/projects/vid/penny-v4-apart-foot_pad.mp4" type="video/mp4" />
</video>

**Foot pad** 18 mm plywood resting on four load cells. A spring in the middle holds it down against them. The bar is a handle.

</div>
<div class="pn-card">

<video class="pn-auto" controls loop muted playsinline preload="none" poster="/projects/img/penny-v4-apart-control_board.jpg" aria-label="The control board lifts out of its printed tray and lid" width="720" height="720">
  <source src="/projects/vid/penny-v4-apart-control_board.mp4" type="video/mp4" />
</video>

**Control board** Reads the eight load cells, the radio and the IMU (a chip that senses turning and acceleration), and commands all eight motors, 500 times a second. It has worked flawlessly.

</div>
<div class="pn-card">

<video class="pn-auto" controls loop muted playsinline preload="none" poster="/projects/img/penny-v4-apart-battery.jpg" aria-label="The battery separates: top plate with power button, printed box, block of cells, switch and plug" width="720" height="720">
  <source src="/projects/vid/penny-v4-apart-battery.mp4" type="video/mp4" />
</video>

**Battery** 24 lithium-ion cells in a printed box, with the switch and plugs in a slot beside them. The blue block stands in for the cells.

</div>
<div class="pn-card">

<video class="pn-auto" controls loop muted playsinline preload="none" poster="/projects/img/penny-v4-apart-chassis.jpg" aria-label="The frame separates: top plate, side walls, ribs, corner bumpers and bottom plates" width="720" height="720">
  <source src="/projects/vid/penny-v4-apart-chassis.mp4" type="video/mp4" />
</video>

**Frame** Two thin aluminum plates with walls and ribs between them, a bumper on each corner and a thin cover underneath.

</div>
<div class="pn-card">

<video class="pn-auto" controls loop muted playsinline preload="none" poster="/projects/img/penny-v4-apart-power_board.jpg" aria-label="The power board separates: emergency stop and light ring, four-armed support, cover, circuit board and heatsink" width="720" height="720">
  <source src="/projects/vid/penny-v4-apart-power_board.mp4" type="video/mp4" />
</video>

**Power board** Designed, not built yet. It will feed all eight motors and soak up braking energy. The red emergency stop sits just below deck level, inside a ring of lights.

</div>
</div>

<div class="pn-cards pn-shots">
<div class="pn-card">

![The control board bolted inside Penny under its black printed lid, wired to the load cells and the radio receiver.](/projects/img/penny-v4-control-board-card.webp)

**Control board, in place** A photo of the real one, under its printed lid. [More about it](/projects/penny/pcbas/).

</div>
<div class="pn-card">

![Penny with its plywood foot pads and handles on.](/projects/img/penny-v4-render-hero.jpg)

**Ready to ride** Foot pads and handles on.

</div>
<div class="pn-card">

![A red emergency stop button sunk into a ring of small lights.](/projects/img/penny-v4-render-estop.jpg)

**Emergency stop** The top of the new power board.

</div>
<div class="pn-card">

![One wheel module on its own, standing on its tire.](/projects/img/penny-v4-render-module.jpg)

**One corner** The robot has four of these.

</div>
</div>

## Turn it around in 3D

Open the parts list to hide pieces, or slice through the model.

<div class="pn-box pn-3d pn-wide" data-src="/projects/penny3d/penny-v4.cvz"><div class="pn-row"><p>The full CAD model, a 5.7 MB download.</p><button type="button" class="pn-btn">Load the 3D model</button></div></div>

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

<img src="/projects/img/penny-v4-battery-open.webp" alt="The green battery pack sitting in its open black box, with its thick red and black wires and a yellow plug." width="1024" height="768" loading="lazy">

*The pack in its box, lid off. December 2026.*

</div>
</div>

<div class="pn-cards">
<div class="pn-card">

<img src="/projects/img/penny-v4-battery-pack.webp" alt="The battery pack out of its box on a workbench." width="1024" height="768" loading="lazy">

**The pack** Out of its box, December 2026.

</div>
<div class="pn-card">

<img src="/projects/img/penny-v4-battery-switch.webp" alt="The anti-spark switch inside the box, wrapped in black plastic, with its label showing." width="1200" height="900" loading="lazy">

**Anti-spark switch** Made by Flipsky and rated for 100 A continuous. It brings the power on without a spark.

</div>
<div class="pn-card">

<img src="/projects/img/penny-v4-battery-closed.webp" alt="The closed battery box with its screen on and its power button lit blue." width="1200" height="900" loading="lazy">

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

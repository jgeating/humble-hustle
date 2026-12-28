---
title: "Knob"
---

<link rel="stylesheet" href="/projects/penny.css">

<div class="pn-split">
<div class="pn-lede">

A dimmer knob meant to turn like the focus ring on an old camera lens: smooth, steady and never loose. It fits a 2 inch hole, and it now has a lamp designed around it.

<div class="pn-tiles">
<div><b>No looseness</b><span>designed with no gap in any joint between your fingers and the bearing</span></div>
<div><b>300°</b><span>of travel, with a click at off and a hard stop at each end</span></div>
<div><b>One flexing part</b><span>makes the friction and takes up the play</span></div>
<div><b>0.8 mm</b><span>between a magnet and the chip that reads the angle; they never touch</span></div>
</div>

*The knob's circuit board is made and has worked flawlessly. The lamp is designed and ready to print, but not built.*

</div>
<div>

![The lamp: a green cylinder with a large black knob on its front and a glowing white shade on top.](./img/knob-lamp.jpg)

*The lamp, 124 mm across and 245 mm tall. Computer rendering.*

</div>
</div>

## How it works

<div class="pn-split">
<div>

Cheap dimmers feel scratchy, and the switch goes loose just after it clicks. This knob runs on a real ball bearing, and everything after that is about feel.

1. **One flexing part does two jobs.** The purple hub (3) is a single 3D print with a thin disc around its edge. Squeezed by 0.28 mm, the disc is designed to press on a steel ring (7) with about 15 N, the weight of a 1.5 liter bottle. That makes the friction and takes up all the play.
2. **The face snaps on with magnets.** Three steel pins (17) drop into three V-shaped grooves, so the face lands in the same place every time and can't rattle.
3. **Nothing touches the sensor.** A magnet on the shaft (4) turns just above a chip that reads its angle.

![The knob on its own, with a black oak face and three wood screws below.](./img/knob-front.jpg)

*The knob with a black oak face. Computer rendering.*

</div>
<div>

![Section through the knob: circuit board on the left, bearing in the middle, knob face on the right.](./img/knob-section.jpg)

*Cut through the middle: circuit board on the left (green), ball bearing (2), and the face you turn on the right (13).*

</div>
</div>

<div class="pn-split">
<div>

## The circuit board

A round board sits right behind the knob, dims a 12 V bulb and watches its own temperature. Press one button three times to teach it off, dimmest and brightest. At off it goes to sleep and checks the knob 20 times a second.

**It has worked flawlessly.** This is the real one:

<img src="/projects/img/knob-board-photo.webp" alt="The finished round circuit board, black with two white plugs, sitting in a black printed holder on a wooden floor." width="1443" height="895" loading="lazy">

[How the board was designed and reviewed](/workflows/ecad/#board-knob)

## What didn't work

- **Damping grease.** The first versions sheared thick grease in a thin gap. Pushing on the knob changed the drag, and spinning it fast threw the grease out within seconds.
- **Loose tabs in slots.** Turned down on paper: anything loose in a slot ticks when you reverse direction. That is why the flexing disc has no joints at all.

</div>
<div>

![The back of the knob with its round circuit board.](./img/knob-rear.jpg)

*From behind: the board, its plugs and the three wood screws. Computer rendering.*

</div>
</div>

## The lamp

Five AI tools each designed a wooden lamp and a printed one around the knob. Josh turned down all ten: the knob pointed up, and he wanted it facing him.

<div class="pn-wide">

![Ten lamps from five AI tools, wooden ones on top and printed ones below.](./img/knob-lamps-ten.jpg)

</div>

<div class="pn-split">
<div>

So the next step was six rough pictures instead of another full round. One sentence settled it: no thin parts, one continuous shape.

![Six rough lamp ideas with the knob on the front.](./img/knob-lamps-six.jpg)

</div>
<div>

What came out of it is three printed parts, about 9 hours of printing, with no supports. The power supply sits behind a solid wall, and the bulb is 49 mm from the shade.

![Cutaway of the final lamp showing the knob, power supply, bulb and shade.](./img/knob-lamp-cutaway.jpg)

</div>
</div>

## Where it stands

*December 28, 2026*

| | |
|---|---|
| **Circuit board** | Made, and it has worked flawlessly. |
| **Board software** | Running on two boards since December 10. Not yet tried in a finished lamp. |
| **Knob** | Designed, with files ready to print. How it feels in the hand isn't proven yet. |
| **Lamp** | Designed and ready to print. Not built. |
| **Heat** | Not measured. The first test is two hours at full brightness, to see how warm the shade gets. |

*Josh sets the direction and picks the designs. AI agents do the CAD, the circuit board and the software.*

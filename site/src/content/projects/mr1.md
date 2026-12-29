---
title: "MR-1 upgrade"
---

<link rel="stylesheet" href="/projects/penny.css">

<div class="pn-split">
<div class="pn-lede">

The Langmuir MR-1 is a small metal-cutting mill sold as a kit. This upgrade gives it servo motors, a new controller, and a turret that changes its tools.

<div class="pn-tiles">
<div><b>4 servos</b><span>in place of the stock stepper motors</span></div>
<div><b>12 tools</b><span>in a turret behind the table</span></div>
<div><b>LinuxCNC</b><span>free, open control software, on a Mesa card</span></div>
<div><b>About $4,650</b><span>in parts, before shipping and tax</span></div>
</div>

*Designed, not built. Only the riser blocks have been bought: they lift the gantry and the tool setter.*

[Open the 3D model](/projects/mr1/3d/)

</div>
<div>

<img src="/projects/mill/front.webp" alt="The mill from the front: a black steel frame with the spindle over a perforated table, and a white cabinet on its right side." width="1500" height="1323" loading="lazy">

*The upgraded mill, drawn mostly from the makers’ own CAD. Computer rendering.*

</div>
</div>

## The tool changer

<div class="pn-split">
<div>

A RapidChange turret holds twelve tools on a disc. The spindle always goes to the same pocket, and the disc turns to bring each tool there. The spindle’s own rotation loosens and tightens the nut that holds the tool.

It sits behind the table, so the work area stays almost clear.

<img src="/projects/mill/turret-top.webp" alt="Top view of the mill: the turret sits behind the table and hangs 41 mm over its back edge. An arrow marks the pick-up pocket at its front." width="1232" height="1288" loading="lazy">

*From above, to scale. The turret’s size is estimated.*

</div>
<div>

<img src="/projects/mill/turret.webp" alt="The spindle lowered onto the turret at the back of the table." width="1500" height="1147" loading="lazy">

*The spindle at the pick-up pocket. Computer rendering.*

**Two things aren’t proven:**

- **The size.** There is no CAD for the turret yet, so it was estimated from a photo, to about 10 %. The tightest gap in the model is 3 mm, which is less than that error.
- **The spindle.** Its drive has to run in reverse, and has to accept being stopped as the nut tightens. Neither has been tested.

</div>
</div>

## The cabinet

<div class="pn-split">
<div>

<img src="/projects/mill/cabinet-open.webp" alt="The open cabinet: four servo drives in a row, power parts on the right, and wires running in slotted ducts." width="1600" height="1500" loading="lazy">

*Four servo drives on top, the controller below, power parts on the right, and most wires in ducts. Computer rendering.*

</div>
<div>

<img src="/projects/mill/side-plugs.webp" alt="The side of the cabinet with two rows of round plugs, and cables running into a duct on the mill." width="1600" height="1400" loading="lazy">

*Every motor and signal cable unplugs at the side. Computer rendering.*

</div>
</div>

## The probe

<div class="pn-split">
<div>

<img src="/projects/mill/probe.webp" alt="A touch probe in an orange holder under the spindle." width="1500" height="1400" loading="lazy">

*The probe in its printed holder. Computer rendering.*

</div>
<div>

A touch probe finds the edges and top of the metal before a cut. This one snaps under the spindle with magnets. Three balls sit in three grooves, so it lands in the same place each time.

</div>
</div>

## What the parts cost

| | |
|---|---|
| **Tool changer** | $1,780 |
| **Controller, cabinet and wiring** | $1,691 |
| **Servos, cables and mounts** | $755 |
| **Rail covers and a square** | $282 |
| **Probe** | $140 |

*December 2026 prices, before shipping, tax and duty. The riser blocks were bought earlier and are not in it. The plate under the turret isn’t priced yet.*

## Where it stands

*December 28, 2026*

| | |
|---|---|
| **Design** | Mill, cabinet, wiring and tool changer are drawn. |
| **Tool changer** | Waiting for the maker’s CAD, then the two spindle tests. |
| **Measurements** | Screw ends, the vertical motor’s mount and the space beside the mill still have to be measured. |
| **Parts** | The riser blocks are here. Nothing else is ordered. |

*Josh sets the direction. AI agents do the design. Not affiliated with Langmuir Systems or RapidChange.*

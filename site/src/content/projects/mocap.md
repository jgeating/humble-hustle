---
title: "Mocap suit"
---

<link rel="stylesheet" href="/projects/penny.css">

<div class="pn-split">
<div class="pn-lede">

A set of small sensor pods you wear on your head, torso, arms and legs. Each one works out which way it is pointing, and together they record how your whole body moves.

<div class="pn-tiles">
<div><b>Up to 13 pods</b><span>on one cable that carries both power and data</span></div>
<div><b>250 times a second</b><span>how often each pod reports which way it points</span></div>
<div><b>No cameras</b><span>nothing to set up around you, and nothing to block the view</span></div>
<div><b>64 mm</b><span>the length of a pod</span></div>
</div>

*The circuit boards were ordered on December 22, 2026. No hardware has been built yet.*

</div>
<div>

![One pod: a flat, rounded gray case on a wide black strap, with a cable going in one end and out the other.](./img/mocap-pod.jpg)

*One pod on its strap. Computer rendering.*

</div>
</div>

<div class="pn-split">
<div>

## How it works

1. **Each pod feels its own motion.** One chip senses turning and acceleration. A second senses the Earth’s magnetic field, like a compass.
2. **It works out its own angle.** Turning gives the fast changes, gravity shows which way is down, and the compass shows which way is north. The pod combines the three.
3. **One cable ties them together.** All the pods measure at the same instant and take turns sending, so a computer can put the whole body together.

## Why build it?

Commercial suits do this well and are expensive. This one is meant to be open to change and to plug straight into a robot.

## First use: Penny

[Penny](/projects/penny/) is steered by shifting your weight. The suit will record what the rider’s body does while the robot records what it does, so the two can be compared. It will only record: it never steers the robot.

Nothing in the suit is specific to Penny. Other uses could be exercise, animation or teaching a robot arm.

</div>
<div>

<div class="pn-box"><svg viewBox="40 0 380 462" role="img" aria-label="Outline of a person with thirteen pods: head, chest, pelvis, and an upper arm, forearm, thigh, shin and foot on each side, joined by one cable" style="display:block;width:100%;max-width:560px;margin:0 auto;font:14px var(--f);fill:var(--ink)"><circle cx="230" cy="42" r="25" fill="var(--line)"/><path d="M230 60V90" stroke="var(--line)" stroke-linecap="round" stroke-linejoin="round" fill="none" stroke-width="20"/><path d="M204 100H256L248 205H212Z" fill="var(--line)" stroke="var(--line)" stroke-width="22" stroke-linejoin="round"/><path d="M198 98L184 156L172 220" stroke="var(--line)" stroke-linecap="round" stroke-linejoin="round" fill="none" stroke-width="22"/><path d="M262 98L276 156L288 220" stroke="var(--line)" stroke-linecap="round" stroke-linejoin="round" fill="none" stroke-width="22"/><path d="M212 212L207 325L204 430L192 443" stroke="var(--line)" stroke-linecap="round" stroke-linejoin="round" fill="none" stroke-width="28"/><path d="M248 212L253 325L256 430L268 443" stroke="var(--line)" stroke-linecap="round" stroke-linejoin="round" fill="none" stroke-width="28"/><path d="M242 34H330" stroke="var(--muted)" stroke-width="1"/><text x="336" y="39" text-anchor="start">Head</text><path d="M284 122H330" stroke="var(--muted)" stroke-width="1"/><text x="336" y="127" text-anchor="start">Upper arm</text><path d="M296 188H330" stroke="var(--muted)" stroke-width="1"/><text x="336" y="193" text-anchor="start">Forearm</text><path d="M261 270H330" stroke="var(--muted)" stroke-width="1"/><text x="336" y="275" text-anchor="start">Thigh</text><path d="M265 372H330" stroke="var(--muted)" stroke-width="1"/><text x="336" y="377" text-anchor="start">Shin</text><path d="M274 441H330" stroke="var(--muted)" stroke-width="1"/><text x="336" y="446" text-anchor="start">Foot</text><path d="M224 124L212 158H130" fill="none" stroke="var(--muted)" stroke-width="1"/><text x="124" y="163" text-anchor="end">Chest</text><path d="M222 212L204 240H130" fill="none" stroke="var(--muted)" stroke-width="1"/><text x="124" y="245" text-anchor="end">Pelvis</text><path d="M230 205 L211 270 L207 372 L198 441 L262 441 L253 372 L249 270 L284 188 L272 122 L230 118 L230 34 L188 122 L176 188" fill="none" stroke="#e08a2c" stroke-width="2.5" stroke-linejoin="round"/><rect x="221" y="197" width="18" height="16" rx="4.5" fill="var(--accent)" stroke="var(--bg)" stroke-width="2"/><rect x="202" y="262" width="18" height="16" rx="4.5" fill="var(--accent)" stroke="var(--bg)" stroke-width="2"/><rect x="198" y="364" width="18" height="16" rx="4.5" fill="var(--accent)" stroke="var(--bg)" stroke-width="2"/><rect x="189" y="433" width="18" height="16" rx="4.5" fill="var(--accent)" stroke="var(--bg)" stroke-width="2"/><rect x="253" y="433" width="18" height="16" rx="4.5" fill="var(--accent)" stroke="var(--bg)" stroke-width="2"/><rect x="244" y="364" width="18" height="16" rx="4.5" fill="var(--accent)" stroke="var(--bg)" stroke-width="2"/><rect x="240" y="262" width="18" height="16" rx="4.5" fill="var(--accent)" stroke="var(--bg)" stroke-width="2"/><rect x="275" y="180" width="18" height="16" rx="4.5" fill="var(--accent)" stroke="var(--bg)" stroke-width="2"/><rect x="263" y="114" width="18" height="16" rx="4.5" fill="var(--accent)" stroke="var(--bg)" stroke-width="2"/><rect x="221" y="110" width="18" height="16" rx="4.5" fill="var(--accent)" stroke="var(--bg)" stroke-width="2"/><rect x="221" y="26" width="18" height="16" rx="4.5" fill="var(--accent)" stroke="var(--bg)" stroke-width="2"/><rect x="179" y="114" width="18" height="16" rx="4.5" fill="var(--accent)" stroke="var(--bg)" stroke-width="2"/><rect x="167" y="180" width="18" height="16" rx="4.5" fill="var(--accent)" stroke="var(--bg)" stroke-width="2"/></svg><p class="pn-note">Where the 13 pods go, and the one cable that joins them.</p></div>

</div>
</div>

## Inside a pod

<div class="pn-split">
<div>

![A pod pulled apart: cover, green circuit board, and a base with two slots for the strap.](./img/mocap-exploded.jpg)

*Cover, circuit board and base. The strap runs through the two slots. Computer rendering.*

</div>
<div>

![A pod strapped to a round limb, seen from the side.](./img/mocap-limb.jpg)

*Strapped to an arm or leg. The base is curved to sit on it. Computer rendering.*

</div>
</div>

[How the circuit board was designed and reviewed](/workflows/ecad/#board-mocap)

## Where it stands

*December 22, 2026*

| | |
|---|---|
| **Circuit board** | Designed, reviewed and ordered. Not built or tested yet. |
| **Pod and strap** | Designed. Not printed yet. |
| **Pod software** | First version written, with calibration and updates over the cable. Tested in simulation only. |
| **Recording on the robot** | Not started. |
| **Accuracy** | Not measured. In a simulation of hard arm swinging the tilt was off by 0.8°. That leaves out straps and skin moving, so a real suit will do worse. |

*Josh sets the direction. AI agents design the board, the pod and the software.*

---
title: "Penny v3"
status: "agentically authored overview - placeholder until human authoring"
---

*2018–2023 · Generation 3 — Low-profile four-wheel steered hub-motor swerve and dual load-cell footpads.*

<video controls playsinline preload="none" poster="/projects/vid/penny-v3-sampler-poster.jpg">
  <source src="/projects/vid/penny-v3-sampler.mp4" type="video/mp4" />
</video>

*Penny v3 flat-ground agility test using four independently steered hub motors inside a 128 mm tall frame ([watch on YouTube ↗](https://www.youtube.com/watch?v=MCckQ3_P2LU)).*

## Dropping the deck and moving to four corners

Moving from three wheels to four transformed how the platform felt under a standing rider. Instead of three tall caster forks hanging underneath a triangular plate, Penny v3 recessed four electric-skateboard hub motors inside cutouts in a 128 mm (5.0 in) tall box frame — dropping standing deck height and squaring out the tip polygon around the rider's feet.

![Penny v3 with footpads removed, showing the four corner turrets, 12S4P battery pack, and eight button load cells along the frame.](./img/penny-v3-hero.jpg)

*Penny v3 with its footpads removed, showing four corner steering turrets, a central 12S4P battery pack, and eight button load cells along the 615 mm frame.*

![Underside of Penny v3 stood on edge, showing the four belt-steered hub-motor modules and eccentric belt tensioners.](./img/penny-v3-underside.jpg)

*Underside of Penny v3 showing four wide hub-motor wheels recessed into the bottom plate and steered via timing belts with curved eccentric tensioners.*

| Parameter | Penny v3 |
|---|---|
| **Footprint & Height** | 615 mm (24.2 in) width, 443.2 mm (17.45 in) wheel-to-wheel, 128 mm (5.0 in) deck height |
| **Drivetrain** | 4× independently belt-steered hub motors + VESC controllers + custom slip rings |
| **Power** | 12S4P Li-ion pack (44–50.4 V) + 48 V to 12 V / 5 V DC-DC converter |
| **Rider Interface** | Dual 152 × 340 mm (6 × 13.4 in) footpads on 8× Sparkfun TAS606 (350 Ω) load cells + BNO055 IMU |

## Hands-free control: dual instrumented footpads

To move beyond handheld RC sticks, Penny v3 added dual force-sensing footpads (iterated across 2019 BU and 2021 Drexel gimbal-pad studies). Four TAS606 strain-gauge button load cells under each 152 × 340 mm footplate measured vertical force distribution across both feet — turning forward lean, sideways weight transfer, and opposing foot twist into planar velocity and spin commands stabilized by a BNO055 9-axis IMU:

<video controls playsinline preload="none" poster="/projects/vid/penny-v3-recap-poster.jpg">
  <source src="/projects/vid/penny-v3-recap.mp4" type="video/mp4" />
</video>

*Progression recap from 2015 to 2023 ending with hands-free weight-shift riding on Penny v3 ([watch on YouTube ↗](https://www.youtube.com/watch?v=rDSnNYSkQrA)).*

## Interactive 3D CAD: 2021 gimbal footpad & load frame

Explore the machined load frame and gimbal footpad concept from Penny v3's 2021 upgrade — orbit, toggle individual parts, or slice cross-sections right in the browser:

<div class="hh-3d-box" id="v3-3d-box" style="border:1px solid var(--line);border-radius:12px;background:var(--panel);overflow:hidden;margin:1rem 0">
  <div id="v3-3d-launch" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;padding:14px 16px">
    <p style="margin:0;font-size:13.5px;color:var(--muted)"><strong style="color:var(--ink)">Penny v3 — Gimbal Load Frame & Footpad (139 kB)</strong><br />Orbit, hide/show parts, or slice cross-sections in the browser.</p>
    <button type="button" id="v3-3d-btn" style="padding:8px 14px;border-radius:8px;border:1px solid var(--accent);background:var(--accent);color:#fff;font-weight:600;font-size:13.5px;cursor:pointer">Load 3D CAD</button>
  </div>
  <div id="v3-3d-bar" hidden style="display:flex;justify-content:flex-end;padding:6px 10px;border-bottom:1px solid var(--line);background:var(--soft)">
    <button type="button" id="v3-3d-fs" style="padding:5px 11px;border-radius:7px;border:1px solid var(--line);background:var(--panel);color:var(--ink);font-weight:600;font-size:12.5px;cursor:pointer">Full Screen ⛶</button>
  </div>
  <div id="v3-3d-slot"></div>
</div>
<script>
(function() {
  const b = document.getElementById('v3-3d-btn'), launch = document.getElementById('v3-3d-launch'), bar = document.getElementById('v3-3d-bar'), fs = document.getElementById('v3-3d-fs'), box = document.getElementById('v3-3d-box'), slot = document.getElementById('v3-3d-slot');
  if (!b || !slot) return;
  if (bar) bar.style.display = 'none';
  b.addEventListener('click', () => {
    if (!document.querySelector('script[src="/cadview/cadview.js"]')) {
      const s = document.createElement('script'); s.type = 'module'; s.src = '/cadview/cadview.js'; document.head.appendChild(s);
    }
    slot.innerHTML = '<cad-view class="hh-3d-viewer" src="/projects/cad/penny-v3-gimbal.cvz" ui="full"></cad-view>';
    if (launch) launch.style.display = 'none';
    if (bar) { bar.hidden = false; bar.style.display = 'flex'; }
  });
  fs.addEventListener('click', () => {
    const el = slot.querySelector('cad-view') || box;
    if (document.fullscreenElement) document.exitFullscreen();
    else if (el.requestFullscreen) el.requestFullscreen();
  });
  document.addEventListener('fullscreenchange', () => {
    setTimeout(() => window.dispatchEvent(new Event('resize')), 60);
  });
})();
</script>
<style>
.hh-3d-viewer { display: block; width: 100%; height: 420px; }
.hh-3d-viewer:fullscreen { width: 100vw !important; height: 100vh !important; background: #14181c; }
</style>

*Interactive 3D CAD of the Penny v3 gimbal load frame and footpad assembly (click to load; toggle parts or slice sections from the toolbar).*

## Why v3 forced a clean-sheet v4 redesign

Penny v3 proved four-wheel weight-shift riding worked, but pushing it hard hit a thermal wall: the sealed hub motors had no good heat path out of their stators, so they overheated and melted the stator coil insulation.

The clean-sheet upgrade to [Penny v4](/projects/penny/) targeted two things directly:

1. **Pneumatic tires for grip and built-in compliance.** Moving from solid polyurethane hub sleeves to 6 in (156 mm) pneumatic tires delivered a much higher coefficient of friction and natural suspension over floor seams and rough pavement.
2. **A real thermal path with active fan cooling.** Switching to frameless CubeMars RO-100 stators mounted directly into machined aluminum housings — paired with an added cooling fan — pulls heat out of the windings so the platform can be ridden hard without melting stator insulation like v3 did. (See the full [Penny PCBA generations breakdown](/projects/penny/pcbas/) for how the control electronics evolved alongside the chassis.)

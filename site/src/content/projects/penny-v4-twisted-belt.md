---
title: "Penny v4 (Abandoned Twisted-Belt Prototype)"
status: "agentically authored overview - placeholder until human authoring"
---

*2023–2024 · Abandoned v4 branch — Keeping both motors stationary on the chassis via a 90° twisted timing belt through the steering axis.*

<video controls playsinline preload="none" poster="/projects/vid/penny-v4-twisted-belt-poster.jpg" style="max-height:540px;width:auto;display:block;margin:0 auto">
  <source src="/projects/vid/penny-v4-twisted-belt.mp4" type="video/mp4" />
</video>

*Bench test of the 3D-printed twisted-belt swerve module spinning and steering simultaneously without a motor slip ring ([watch Short on YouTube ↗](https://www.youtube.com/shorts/ZGnkrqO86AI)).*

## The idea: keep both motors fixed to the frame

Every earlier swerve build paid a penalty to get drive power past the 360° steering joint: [v2](/projects/penny/v2/) hung heavy drive motors outboard on swinging caster forks, while [v3](/projects/penny/v3/) routed motor power across custom slip rings into hub motors.

Before committing to direct-drive frameless rings, the first v4 design (Nov 2023 – Aug 2024) tested a purely mechanical bypass: bolt both 6374 outrunner motors (0.053 N·m/A, Km = 0.27 N·m/√W, driven by ODrive Pro controllers) rigidly to the underside of the chassis, and send wheel torque down the center of the steering turret through a twisted timing belt.

![Studio CAD render of the full four-wheel twisted-belt robot showing sculpted twin pods and stationary inboard 6374 motors underneath.](./img/penny-v4-tb-cad.jpg)

*May 2024 CAD layout showing four corner clamshell modules with all eight 6374 outrunner cans mounted stationary beneath the frame.*

<div class="hh-3d-box" id="tb-3d-box" style="border:1px solid var(--line);border-radius:12px;background:var(--panel);overflow:hidden;margin:1rem 0">
  <div id="tb-3d-launch" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;padding:14px 16px">
    <p style="margin:0;font-size:13.5px;color:var(--muted)"><strong style="color:var(--ink)">Penny v4 (Twisted Belt) — Swerve Module Assembly (644 kB)</strong><br />Orbit, hide/show housings and brackets, or slice cross-sections in the browser.</p>
    <button type="button" id="tb-3d-btn" style="padding:8px 14px;border-radius:8px;border:1px solid var(--accent);background:var(--accent);color:#fff;font-weight:600;font-size:13.5px;cursor:pointer">Load 3D CAD</button>
  </div>
  <div id="tb-3d-bar" hidden style="display:flex;justify-content:flex-end;padding:6px 10px;border-bottom:1px solid var(--line);background:var(--soft)">
    <button type="button" id="tb-3d-fs" style="padding:5px 11px;border-radius:7px;border:1px solid var(--line);background:var(--panel);color:var(--ink);font-weight:600;font-size:12.5px;cursor:pointer">Full Screen ⛶</button>
  </div>
  <div id="tb-3d-slot"></div>
</div>
<script>
(function() {
  const b = document.getElementById('tb-3d-btn'), launch = document.getElementById('tb-3d-launch'), bar = document.getElementById('tb-3d-bar'), fs = document.getElementById('tb-3d-fs'), box = document.getElementById('tb-3d-box'), slot = document.getElementById('tb-3d-slot');
  if (!b || !slot) return;
  if (bar) bar.style.display = 'none';
  b.addEventListener('click', () => {
    if (!document.querySelector('script[src="/cadview/cadview.js"]')) {
      const s = document.createElement('script'); s.type = 'module'; s.src = '/cadview/cadview.js'; document.head.appendChild(s);
    }
    slot.innerHTML = '<cad-view class="hh-3d-viewer" src="/projects/cad/penny-v4-twisted-belt.cvz" ui="full"></cad-view>';
    if (launch) launch.style.display = 'none';
    if (bar) { bar.hidden = false; bar.style.display = 'flex'; }
  });
  fs.addEventListener('click', () => {
    const el = slot.querySelector('cad-view') || box;
    if (document.fullscreenElement) document.exitFullscreen();
    else if (el.requestFullscreen) el.requestFullscreen();
  });
  document.addEventListener('fullscreenchange', () => {
    const el = slot.querySelector('cad-view');
    if (el) {
      if (document.fullscreenElement === el) {
        el.style.width = '100vw';
        el.style.height = '100vh';
      } else {
        el.style.width = '100%';
        el.style.height = '420px';
      }
    }
    setTimeout(() => window.dispatchEvent(new Event('resize')), 80);
  });
})();
</script>
<style>
.hh-3d-viewer { display: block; width: 100%; height: 420px; }
.hh-3d-viewer:fullscreen { width: 100vw !important; height: 100vh !important; background: #14181c; }
</style>

*Interactive 3D CAD of the July 2024 twisted-belt swerve module assembly — click to load, orbit, and toggle individual housings and brackets.*

## Inside the twisted-belt module

Opening the top clamshell of the 3D-printed prototype exposes how two independent belt stages shared one concentric axis:

![Open top housing of the 3D-printed twisted-belt module showing the Gates GT3 5MGT upper drive belt, concentric center pulley, thin-section turret bearing, and lower steering belt window.](./img/penny-v4-tb-internals-top.jpg)

*With the top lid off, an upper Gates GT3 5MGT belt drives a center pulley inside the thin-section turret bearing while a lower belt and eccentric cam rotate the steering housing.*

![Angled view of the open twisted-belt module showing the 5-inch pneumatic wheel tucked underneath the clamshell and the ODrive phase leads exiting the stationary base.](./img/penny-v4-tb-internals-side.jpg)

*From that center pulley, the inner drive belt twists 90° down the hollow steering bore to turn the 5-inch pneumatic wheel below with zero moving wires.*

![Assembled 3D-printed clamshell swerve module on the bench.](./img/penny-v4-tb-module.jpg)

*One assembled 3D-printed corner module showing the stationary inboard 6374 motor on the left and the shrouded 5-inch pneumatic wheel on the right.*

| Parameter | v4 Twisted-Belt Prototype (Abandoned) |
|---|---|
| **Actuators** | 2× chassis-fixed 6374 BLDC outrunners + ODrive Pro controllers per corner (13S / 58 V, ~4 kW peak) |
| **Drive Path** | Upper horizontal 5MGT timing belt → center pulley → 90° twisted belt down steering bore → 5 in Hoyt St tire |
| **Steer Path** | Lower timing belt with eccentric cam idler driving the clamshell turret inside a thin-section ball bearing |
| **Slip Rings** | None — all motor leads and encoders stayed stationary on the chassis |

## Why it was abandoned in October 2024

The bench mockup spun smoothly in a vise, and full-robot 3D-print sets were laid out in August 2024, but two core concerns ended the branch before cutting metal:

1. **Overall mechanical complexity was too high.** Stacking two belt stages, concentric pulleys, eccentric idlers, and a multi-piece clamshell housing in every corner added far too many parts and assembly steps compared to direct drive.
2. **Twisted-belt fatigue and strain risk.** Twisting a toothed drive belt 90° down a tight steering bore under standing-rider torque loads raised serious concerns about belt fatigue, strain, and long-term reliability.

In October 2024, sizing CubeMars RO-100 frameless torque motors inside 6 in (156 mm) pneumatic wheels solved it cleaner — eliminating every belt, pulley, idler, and intermediate shaft at once and leading directly to [today's Penny v4](/projects/penny/).

---
title: "Penny v4"
status: "agentically authored overview - placeholder until human authoring"
---

*2024–2026 · Generation 4 — Direct-drive frameless swerve, CNC-milled truss, plywood load pads, and standing rider simulation.*

![Outdoor track test of Penny v4 showing the rider leaning aggressively into a carve on the dual 18 mm birch plywood load pads over the four direct-drive swerve domes.](./img/penny-v4-hero.jpg)

*Carving hard on Penny v4 during an outdoor track test — weight shift across the dual 18 mm plywood load pads steers all four direct-drive swerve corners.*

## Zero belts: eight direct-drive frameless motors

After retiring the [2024 twisted-belt prototype](/projects/penny/v4-twisted-belt/), Penny v4 removed every belt, pulley, and gearbox from the drivetrain. Each corner pairs two CubeMars RO-100 frameless torque motors with mjbots moteus N1 CAN-FD servo controllers and active cooling:

- **Direct-drive steering:** The upper motor turns the module turret directly around a hollow center bore carrying 48 V power and CAN-FD across a 6-wire slip ring.
- **Direct-drive wheel hub & thermal path:** The lower motor sits directly inside a 156 mm (6 in) Hoyt St pneumatic tire for grip and built-in compliance, with its stator clamped straight into machined aluminum and paired with a cooling fan so it can run hard without overheating.

### Interactive studio CAD view

Hover or tap any numbered pin to inspect real-life materials, hardware photos, and CAD mass properties (44.2 kg total).

<div class="hh-cad-exp hh-wide" id="v4-cad-exp">
  <div class="hh-split">
    <div class="hh-cad-stage">
      <img src="/projects/img/penny-v4-photoreal-iso.jpg" alt="Studio rendering of Penny v4 with matte black perimeter bumper, matte black round corner covers, natural 18 mm birch plywood load pads, black-anodized truss, and machined aluminum side rails" loading="eager" />
      <div class="hh-pins">
        <button type="button" class="hh-pin active" style="left:50%;top:60%" data-id="steer_dome" aria-label="Direct-Drive Steering Dome">1</button>
        <button type="button" class="hh-pin" style="left:41%;top:39%" data-id="footplates" aria-label="Dual Plywood Load Pads">2</button>
        <button type="button" class="hh-pin" style="left:53%;top:36%" data-id="battery" aria-label="12S Battery and Rotary Disconnect">3</button>
        <button type="button" class="hh-pin" style="left:41%;top:72%" data-id="truss" aria-label="Machined 6061-T6 Truss Chassis">4</button>
        <button type="button" class="hh-pin" style="left:27%;top:58%" data-id="loadcell" aria-label="Perimeter Load Cells">5</button>
        <button type="button" class="hh-pin" style="left:51%;top:84%" data-id="bumper" aria-label="Black Foam Perimeter Bumper">6</button>
        <button type="button" class="hh-pin" style="left:76%;top:45%" data-id="rail" aria-label="Quick-Release Side Rail">7</button>
      </div>
    </div>
    <div class="hh-side-panel" aria-live="polite">
      <div class="hh-side-img"><img id="v4-cad-img" src="/projects/img/comp-moteus-corner.jpg" alt="Selected component closeup" loading="lazy" /></div>
      <div class="hh-cad-rhead">
        <strong id="v4-cad-title">Direct-Drive Steering Dome & Puck Cover (4×)</strong>
        <span class="hh-cad-meta" id="v4-cad-meta">6061-T6 Aluminum + Matte PLA Cover · 15.1 kg (all 4 upper mounts + turrets)</span>
      </div>
      <p id="v4-cad-desc">Houses the upper CubeMars RO-100 frameless steering motor, moteus N1 controller, and thin-section bearing under a matte black 3D-printed puck cover.</p>
    </div>
  </div>
</div>

### Interactive 3D CAD: articulate all 8 joints & expand full screen

Load the full 3D Penny v4 assembly in the browser to orbit, toggle individual subsystems on/off, slice live cross-sections, expand to full screen, and articulate all four steering turrets and four drive wheels via the joint sliders:

<div class="hh-3d-box" id="v4-3d-box">
  <div class="hh-3d-launch" id="v4-3d-launch">
    <p><strong>Penny v4 — 8-DOF Direct-Drive Swerve (5.7 MB)</strong><br />Includes all 4 steering turrets, 4 hub-drive wheels, truss chassis, battery, and cross-section view.</p>
    <button type="button" class="hh-3d-btn" id="v4-3d-load" data-src="/projects/cad/penny-v4.cvz">Load Interactive 3D CAD</button>
  </div>
  <div class="hh-3d-bar" id="v4-3d-bar" hidden>
    <span class="hh-3d-hint">Drag to orbit · Ctrl + scroll (or pinch) to zoom</span>
    <button type="button" class="hh-3d-fs" id="v4-3d-fs">Full Screen ⛶</button>
  </div>
  <div id="v4-3d-slot"></div>
</div>

*Interactive 8-DOF 3D CAD of Penny v4 — click to load, hit Full Screen ⛶ to expand, open the parts tree to hide/show components, or drag the 8 joint sliders to steer and spin every wheel.*

| Parameter | Penny v4 |
|---|---|
| **Chassis & Deck** | 625 × 625 mm machined 6061-T6 aluminum truss; dual 18 mm birch plywood load pads; 450 mm wheel spacing |
| **CAD Mass** | 44.2 kg total (17.8 kg truss, 21.2 kg four swerve modules, 4.3 kg 12S pack, 0.9 kg bumpers/electronics) |
| **Actuation & Cooling** | 8× CubeMars RO-100 frameless motors + 8× mjbots moteus N1 CAN-FD controllers + active hub cooling fans |
| **Wheels** | 156 mm (6 in) Hoyt St pneumatic tires wrapped directly around the lower motor rotors |
| **Control Board** | Custom 4-layer [RCB3-CR board](/projects/penny/pcbas/) (STM32H723, 8× INA122P, 3× CAN-FD, IMU, Wi-Fi telemetry) |
| **Power** | 12S Li-ion pack (36–50.4 V) with precharge switch and central rotary disconnect (moving to [PMB1](/projects/penny/pcbas/)) |

## System architecture: chassis, swerve module & electrical

Switch between the parallel top-down CAD view of the open chassis and the CAD cross-section of a single direct-drive swerve module, then hover or tap any pin to see how structure, actuation, cooling, power, and CAN-FD fit together — or inspect every board on the interactive [Penny PCBAs page](/projects/penny/pcbas/).

<div class="hh-cad-exp hh-wide" id="v4-arch-exp">
  <div class="hh-cad-tabs" role="tablist" aria-label="Penny v4 architecture CAD views">
    <button type="button" role="tab" class="active" aria-selected="true" data-arch="top">Top-Down Chassis CAD</button>
    <button type="button" role="tab" aria-selected="false" data-arch="mod">Swerve Module Cross-Section</button>
  </div>
  <div class="hh-split">
    <div>
      <div class="hh-cad-stage hh-cad-light" data-arch-stage="top">
        <img src="/projects/img/penny-v4-cad-topdown.jpg" alt="Parallel top-down CAD view of the open Penny v4 chassis showing the machined truss, 12S battery pack, RCB3-CR control board, and four direct-drive swerve corner modules" loading="lazy" />
        <div class="hh-pins">
          <button type="button" class="hh-pin active" style="left:50%;top:18%" data-aid="arch_bat" aria-label="12S Li-ion Battery Pack">1</button>
          <button type="button" class="hh-pin" style="left:50%;top:83%" data-aid="arch_rcb" aria-label="RCB3-CR Control Board">2</button>
          <button type="button" class="hh-pin" style="left:19%;top:19%" data-aid="arch_corner" aria-label="Direct-Drive Swerve Corner and moteus N1">3</button>
          <button type="button" class="hh-pin" style="left:34%;top:37%" data-aid="arch_truss" aria-label="Machined 6061-T6 Truss">4</button>
          <button type="button" class="hh-pin" style="left:81%;top:81%" data-aid="arch_can" aria-label="Dual 1 Mbps CAN-FD Buses">5</button>
        </div>
      </div>
      <div class="hh-cad-stage hh-cad-light" data-arch-stage="mod" hidden>
        <img src="/projects/img/penny-v4-module-section.jpg" alt="Clean CAD cross-section of one Penny v4 direct-drive swerve module showing the upper steering RO-100 motor, hollow slip ring, upper and lower moteus N1 controllers, active cooling fan, lower hub motor, and 156 mm pneumatic tire" loading="lazy" />
        <div class="hh-pins">
          <button type="button" class="hh-pin active" style="left:53%;top:17%" data-aid="mod_esc_top" aria-label="Upper moteus N1 Steering Controller">1</button>
          <button type="button" class="hh-pin" style="left:42%;top:30%" data-aid="mod_steer" aria-label="Upper RO-100 Steering Motor">2</button>
          <button type="button" class="hh-pin" style="left:53%;top:29%" data-aid="mod_slip" aria-label="Hollow-Bore 6-Wire Slip Ring">3</button>
          <button type="button" class="hh-pin" style="left:43%;top:48%" data-aid="mod_hub" aria-label="Lower RO-100 Wheel Hub Motor">4</button>
          <button type="button" class="hh-pin" style="left:40%;top:64%" data-aid="mod_esc_bot" aria-label="Lower moteus N1 Drive Controller">5</button>
          <button type="button" class="hh-pin" style="left:69%;top:67%" data-aid="mod_fan" aria-label="Active Hub Cooling Fan">6</button>
          <button type="button" class="hh-pin" style="left:53%;top:88%" data-aid="mod_tire" aria-label="156 mm Pneumatic Tire">7</button>
          <button type="button" class="hh-pin" style="left:53%;top:8%" data-aid="mod_puck" aria-label="Protective 3D-Printed Puck Cover">8</button>
        </div>
      </div>
    </div>
    <div class="hh-side-panel" aria-live="polite">
      <div class="hh-side-img"><img id="v4-arch-img" src="/projects/img/penny-v4-open-spatial.jpg" alt="Selected subsystem closeup" loading="lazy" /></div>
      <div class="hh-cad-rhead">
        <strong id="v4-arch-title">1 · 12S Li-ion Battery Pack (48 V Traction Bus)</strong>
        <span class="hh-cad-meta" id="v4-arch-meta">36–50.4 V · 4.29 kg · Top Bay</span>
      </div>
      <p id="v4-arch-desc">Feeds all four direct-drive swerve corners (8× XT60) through a central rotary disconnect and precharge switch, plus an always-on fused XT30 logic feed to the RCB3-CR.</p>
      <a class="hh-side-link" id="v4-arch-link" href="/projects/penny/pcbas/">Inspect all Penny PCBAs →</a>
    </div>
  </div>
</div>

*Parallel top-down chassis CAD and single swerve module cross-section — open the interactive [Penny PCBAs explorer](/projects/penny/pcbas/) for full board-level component details and the upcoming PMB1 analog power board.*

## Load pads: weight-shift steering, log replay & live telemetry

Penny v4 is ridden hands-free by shifting weight across two mirror-image L-shaped 18 mm birch plywood footpads (610 mm outer span, 40 mm center gap). Each pad rests on four 50 kg strain-gauge button load cells (eight cells total, ~400 kg capacity) amplified by eight TI INA122P instrumentation amps on the [RCB3-CR board](/projects/penny/pcbas/).

- **How the control math works:** Instead of raw center-of-pressure coordinates, the firmware normalizes all three axes into dimensionless weight fractions (−1 to +1) so control feel stays consistent across rider weights:
  - **Sideways (X):** `(f_right − f_left) / weight` — shift weight onto one foot to strafe.
  - **Fore / aft (Y):** `(f_front − f_back) / weight` — lean toes or heels to accelerate forward or back.
  - **Turn (Z):** `(f_cw − f_ccw) / weight` — opposing diagonal pressure (left toe + right heel rotates clockwise).
- **Lean-to-accelerate feel:** Boot-time calibration zeroes empty deck weight (`fzeros`), while taring with the rider aboard sets neutral stance (`ftare`). In acceleration mode, a PID loop accelerates the swerve base to chase the rider's weight back to center — Segway-like in feel, on a statically stable four-wheel platform — scaled by the handheld throttle stick with a dedicated red e-stop switch.

### Ride-log replay & real-vs-model correlation

Replaying real load-pad ride logs against synchronized camera tracking shows how rider ankle and knee compliance couple into the board's acceleration response:

<video class="hh-lazy-vid" controls loop muted playsinline preload="none" poster="/projects/vid/penny-v4-chatgpt-replay-poster.jpg" style="max-width:760px;width:100%;display:block;border-radius:10px;border:1px solid var(--line)">
  <source src="/projects/vid/penny-v4-chatgpt-replay.mp4" type="video/mp4" />
</video>

*Load-pad log replay correlating real riding video with a two-link rider model driven directly from Penny v4's logged pad forces and board motion.*

### Live telemetry web viewer during ride playback

The custom Penny web dashboard streams all eight load cells, per-foot weight and center-of-pressure reticles, live lean vectors, 20-second scrolling speed/lean/yaw traces, transmitter switches, and all eight motor temperatures in real time — shown here playing back a December 2026 track ride:

<video class="hh-lazy-vid" controls loop muted playsinline preload="none" poster="/projects/vid/penny-v4-dash-playback-poster.jpg" style="max-width:860px;width:100%;display:block;border-radius:10px;border:1px solid var(--line)">
  <source src="/projects/vid/penny-v4-dash-playback.mp4" type="video/mp4" />
</video>

*Live playback of a real track ride inside Penny v4's web telemetry viewer, showing left/right pad loads (N), foot center-of-pressure circles, lean target, scrolling traces, and motor temperatures.*

## Standing rider simulation

Because a standing rider's ankles, knees, and hips are inside the balance loop, Penny v4 pairs hardware testing with a MuJoCo simulation running an 80-muscle standing human model over the swerve kinematics:

<video controls autoplay loop muted playsinline preload="metadata" poster="/projects/vid/penny-v4-80muscle-clean-poster.jpg" style="max-width:560px;width:100%;display:block">
  <source src="/projects/vid/penny-v4-80muscle-clean.mp4" type="video/mp4" />
</video>

*An 80-muscle simulated rider leaning into a swerve turn on Penny v4 in MuJoCo.*

<style>
.hh-cad-exp { border: 1px solid var(--line); border-radius: 12px; background: var(--panel); padding: 14px; margin: 1.25rem 0; box-sizing: border-box; max-width: 100%; }
@media (min-width: 1180px) {
  .hh-cad-exp.hh-wide { width: min(1040px, calc(100vw - 140px)); max-width: none; }
}
.hh-split { display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; align-items: start; }
.hh-split > * { min-width: 0; }
@media (min-width: 820px) {
  .hh-split { grid-template-columns: minmax(0, 1.45fr) minmax(280px, 1fr); }
}
.hh-cad-tabs { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px; }
.hh-cad-tabs button { padding: 6px 12px; border-radius: 8px; border: 1px solid var(--line); background: var(--soft); color: var(--muted); font-size: 13px; font-weight: 600; cursor: pointer; }
.hh-cad-tabs button.active { background: var(--accent-soft); color: var(--accent); border-color: var(--accent); }
.hh-cad-stage { position: relative; width: 100%; border-radius: 8px; overflow: hidden; background: #e8eaec; }
.hh-cad-stage.hh-cad-light { background: #f6f7f8; }
.hh-cad-stage img { display: block; width: 100%; height: auto; margin: 0 !important; border-radius: 0 !important; }
.hh-pins { position: absolute; inset: 0; }
.hh-pin { position: absolute; transform: translate(-50%, -50%); width: 26px; height: 26px; border-radius: 999px; border: 2px solid #ffffff; background: rgba(14, 124, 116, 0.92); color: #ffffff; font: 700 12px/1 var(--f); cursor: pointer; display: grid; place-items: center; box-shadow: 0 2px 8px rgba(0,0,0,0.35); transition: transform .12s, background .12s; padding: 0; }
.hh-pin:hover, .hh-pin.active { transform: translate(-50%, -50%) scale(1.18); background: #e06224; }
.hh-side-panel { display: flex; flex-direction: column; gap: 10px; padding: 12px; border-radius: 8px; background: var(--soft); border: 1px solid var(--line); min-height: 360px; box-sizing: border-box; }
.hh-side-img { width: 100%; aspect-ratio: 4 / 3; border-radius: 6px; overflow: hidden; background: #14181c; border: 1px solid var(--line); flex: none; }
.hh-side-img img { display: block; width: 100%; height: 100%; object-fit: cover; margin: 0 !important; border-radius: 0 !important; }
.hh-cad-rhead { display: flex; flex-direction: column; gap: 3px; }
.hh-cad-rhead strong { font-size: 15px; color: var(--ink); line-height: 1.3; }
.hh-cad-meta { font-size: 12px; color: var(--accent); font-weight: 600; }
.hh-side-panel p { margin: 0; font-size: 13.5px; color: var(--muted); line-height: 1.5; }
.hh-side-link { margin-top: auto; font-size: 13px; font-weight: 600; color: var(--accent); text-decoration: none; }
.hh-side-link:hover { text-decoration: underline; }
.hh-3d-box { border: 1px solid var(--line); border-radius: 12px; background: var(--panel); overflow: hidden; margin: 1rem 0; }
.hh-3d-launch { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; padding: 14px 16px; }
.hh-3d-launch[hidden] { display: none; }
.hh-3d-launch p { margin: 0; font-size: 13.5px; color: var(--muted); line-height: 1.45; }
.hh-3d-launch strong { color: var(--ink); font-size: 14.5px; }
.hh-3d-btn { padding: 9px 16px; border-radius: 8px; border: 1px solid var(--accent); background: var(--accent); color: #ffffff; font-weight: 600; font-size: 13.5px; cursor: pointer; white-space: nowrap; }
.hh-3d-bar { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 6px 10px; border-bottom: 1px solid var(--line); background: var(--soft); }
.hh-3d-bar[hidden] { display: none; }
.hh-3d-hint { font-size: 12px; color: var(--muted); }
.hh-3d-fs { padding: 5px 11px; border-radius: 7px; border: 1px solid var(--line); background: var(--panel); color: var(--ink); font-weight: 600; font-size: 12.5px; cursor: pointer; white-space: nowrap; }
.hh-3d-btn:hover, .hh-3d-fs:hover { opacity: 0.9; }
.hh-3d-viewer { display: block; width: 100%; height: 420px; }
.hh-3d-viewer:fullscreen { width: 100vw !important; height: 100vh !important; background: #14181c; }
</style>

<script>
(function() {
  // 1. Studio CAD pins (wide two-column layout with large live hardware photo on the right — zero layout shift)
  const STUDIO_INFO = {
    steer_dome: { img: "/projects/img/comp-moteus-corner.jpg", t: "Direct-Drive Steering Dome & Puck Cover (4×)", m: "6061-T6 Aluminum + Matte PLA Cover · 15.1 kg (all 4 upper mounts + turrets)", d: "Houses the upper CubeMars RO-100 frameless steering motor, moteus N1 controller, and thin-section bearing under a matte black 3D-printed puck cover." },
    footplates: { img: "/projects/img/penny-v4-open-spatial.jpg", t: "Dual 18 mm Birch Plywood Load Pads", m: "18 mm Baltic Birch · 152 × 340 mm each", d: "Two independent left/right rider platforms resting on eight perimeter strain-gauge load cells so lean and twist drive planar velocity and yaw." },
    battery:    { img: "/projects/img/penny-v4-open-spatial.jpg", t: "12S Li-ion Battery & Rotary Disconnect", m: "12S Pack (36–50.4 V) · 4.29 kg", d: "Sits low in the central chassis bay beneath the split footplates, feeding the 48 V traction bus through a central rotary disconnect and precharge switch." },
    truss:      { img: "/projects/img/penny-v4-open-spatial.jpg", t: "Machined 6061-T6 Truss Chassis", m: "Black-Anodized 6061-T6 · 17.78 kg", d: "625 × 625 mm CNC-milled structural frame carrying all four corner steering mounts, rider foot loads, and recessed electronics bays." },
    loadcell:   { img: "/projects/img/comp-rcb3.jpg", t: "Perimeter Footpad Load Cells (8×)", m: "Alloy Steel Strain Gauges · 0.27 kg (8 cells)", d: "Four button load cells under each footplate (TAS606 & RB-Phi-121, 350 Ω) measure vertical weight transfer and opposing foot torque." },
    bumper:     { img: "/projects/img/penny-v4-open-spatial.jpg", t: "Matte Black Foam Perimeter Bumper", m: "Compliant Closed-Cell Foam / TPU · 0.47 kg", d: "Wrap-around shock-absorbing perimeter bumper protecting the machined aluminum frame and motor domes against wall or curb strikes." },
    rail:       { img: "/projects/img/penny-v4-photoreal-iso.jpg", t: "Quick-Release Side Handle / Rail", m: "Machined 6061-T6 & Clamp Hardware", d: "Bolt-on perimeter lift rail for carrying the 44 kg platform and clamping test instrumentation." }
  };
  const studioRoot = document.getElementById('v4-cad-exp');
  if (studioRoot) {
    const tEl = document.getElementById('v4-cad-title'), mEl = document.getElementById('v4-cad-meta'), dEl = document.getElementById('v4-cad-desc'), iEl = document.getElementById('v4-cad-img');
    function pickStudio(id) {
      const it = STUDIO_INFO[id]; if (!it) return;
      tEl.textContent = it.t; mEl.textContent = it.m; dEl.textContent = it.d;
      if (iEl && it.img) iEl.src = it.img;
      studioRoot.querySelectorAll('.hh-pin').forEach(p => p.classList.toggle('active', p.dataset.id === id));
    }
    studioRoot.querySelectorAll('.hh-pin').forEach(p => {
      p.addEventListener('mouseenter', () => pickStudio(p.dataset.id));
      p.addEventListener('focus', () => pickStudio(p.dataset.id));
      p.addEventListener('click', () => pickStudio(p.dataset.id));
    });
  }

  // 2. 3D Viewer Load + True Full Screen (overrides cadview.js inline 420px height cleanly)
  const btn = document.getElementById('v4-3d-load'), launch = document.getElementById('v4-3d-launch'), bar = document.getElementById('v4-3d-bar'), fs = document.getElementById('v4-3d-fs'), slot = document.getElementById('v4-3d-slot'), box = document.getElementById('v4-3d-box');
  if (btn && slot) {
    btn.addEventListener('click', () => {
      if (!document.querySelector('script[src="/cadview/cadview.js"]')) {
        const s = document.createElement('script'); s.type = 'module'; s.src = '/cadview/cadview.js'; document.head.appendChild(s);
      }
      slot.innerHTML = '<cad-view class="hh-3d-viewer" src="' + btn.dataset.src + '" ui="full"></cad-view>';
      if (launch) { launch.hidden = true; launch.style.display = 'none'; }
      if (bar) bar.hidden = false;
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
  }

  // 3. Unified System Architecture (Top-Down CAD + Swerve Module Cross-Section + large right-side photo)
  const ARCH_INFO = {
    arch_bat:    { img: "/projects/img/penny-v4-open-spatial.jpg", t: "1 · 12S Li-ion Battery Pack (48 V Traction Bus)", m: "36–50.4 V · 4.29 kg · Top Bay", d: "Feeds all four direct-drive swerve corners (8× XT60) through a central rotary disconnect and precharge switch, plus an always-on fused XT30 logic feed to the RCB3-CR." },
    arch_rcb:    { img: "/projects/img/comp-rcb3.jpg", t: "2 · RCB3-CR Control Board (STM32H723)", m: "4-Layer FR-4 · 115 × 108 mm · 1 kHz Loop", d: "Unified central controller with 8× TI INA122P load-cell amps, 3× CAN-FD transceivers, 6-axis IMU, SBUS receiver, E-STOP interlock, microSD logger, and ESP32-C6 Wi-Fi telemetry." },
    arch_corner: { img: "/projects/img/comp-moteus-corner.jpg", t: "3 · Direct-Drive Swerve Corner & moteus N1 Controllers (4×)", m: "450 mm Wheelbase · 8× moteus N1 · Infinite 360° Steering", d: "Each corner carries two CubeMars RO-100 frameless motors (steering + wheel hub), two mjbots moteus N1 CAN-FD servo controllers mounted directly on the corner module, a hollow-bore slip ring, and an active cooling fan." },
    arch_truss:  { img: "/projects/img/penny-v4-open-spatial.jpg", t: "4 · Machined 6061-T6 Truss Chassis", m: "625 × 625 mm · 17.78 kg · Black Anodized", d: "Single CNC-milled structural backbone carrying rider standing loads, corner steering moments, perimeter load cells, and recessed electronics pockets." },
    arch_can:    { img: "/projects/img/comp-slipring.jpg", t: "5 · Dual 1 Mbps CAN-FD Buses + 8× Load Cells", m: "CAN1 (Rear) + CAN2 (Front) · 8× 350 Ω Bridges", d: "Splits the eight 1 kHz motor controllers across two 1 Mbps CAN-FD channels while eight perimeter strain-gauge load cells wire directly into the RCB3-CR." },
    mod_esc_top: { img: "/projects/img/comp-moteus-corner.jpg", t: "1 · Upper moteus N1 Steering Controller", m: "54 V Max · 1 Mbps CAN-FD · Onboard Magnetic Encoder", d: "Mounts directly on top of the steering axis with a diametric magnet on the rotating turret, closing the 1 kHz steering loop with zero belts or external encoders." },
    mod_steer:   { img: "/projects/img/comp-ro100.jpg", t: "2 · Upper RO-100 Frameless Steering Motor", m: "CubeMars RO-100 · Direct-Drive Outrunner", d: "Drives the steering turret directly around a thin-section bearing with zero backlash and high holding torque." },
    mod_slip:    { img: "/projects/img/comp-slipring.jpg", t: "3 · Hollow-Bore 6-Wire Slip Ring", m: "10 A Through-Bore Rotary Joint", d: "Routes 48 V traction power and differential CAN-FD straight down the center of the steering axis so the wheel below can spin 360° continuously." },
    mod_hub:     { img: "/projects/img/comp-ro100.jpg", t: "4 · Lower RO-100 Direct-Drive Wheel Hub Motor", m: "Copper Stator + Steel Rotor · Inside Wheel", d: "Concentric frameless stator clamped directly to the machined aluminum fork axle for a low-resistance thermal path, driving the tire rim with zero gearing." },
    mod_esc_bot: { img: "/projects/img/comp-moteus-corner.jpg", t: "5 · Lower moteus N1 Wheel Controller", m: "Co-Located on Hub Face · Short Phase Leads", d: "Sits directly beside the lower stator inside the rotating fork so three-phase motor currents never cross the slip ring." },
    mod_fan:     { img: "/projects/img/comp-ro100.jpg", t: "6 · Active Hub Cooling Fan", m: "Forced Airflow Across Stator & Fork", d: "Added in Penny v4 to pull heat out of the lower RO-100 stator and housing so hard riding won't overheat or melt stator coil insulation like v3." },
    mod_tire:    { img: "/projects/img/penny-v4-open-spatial.jpg", t: "7 · 156 mm (6 in) Pneumatic Tire", m: "Hoyt St Pneumatic Rubber · Built-In Compliance", d: "Replaces v3's hard polyurethane hub sleeves with pneumatic rubber for higher coefficient of friction and natural suspension over rough pavement." },
    mod_puck:    { img: "/projects/img/penny-v4-photoreal-iso.jpg", t: "8 · Matte Black 3D-Printed Puck Cover", m: "Protective Round Cap · 4× Corners", d: "Encloses the upper steering motor, moteus N1, and wiring loom against rider boots, dust, and outdoor debris." }
  };
  const archRoot = document.getElementById('v4-arch-exp');
  if (archRoot) {
    const tabs = archRoot.querySelectorAll('.hh-cad-tabs button');
    const stages = archRoot.querySelectorAll('.hh-cad-stage');
    const tEl = document.getElementById('v4-arch-title'), mEl = document.getElementById('v4-arch-meta'), dEl = document.getElementById('v4-arch-desc'), iEl = document.getElementById('v4-arch-img');
    function pickArch(id, stageEl) {
      const it = ARCH_INFO[id]; if (!it) return;
      tEl.textContent = it.t; mEl.textContent = it.m; dEl.textContent = it.d;
      if (iEl && it.img) iEl.src = it.img;
      stageEl.querySelectorAll('.hh-pin').forEach(p => p.classList.toggle('active', p.dataset.aid === id));
    }
    stages.forEach(st => st.querySelectorAll('.hh-pin').forEach(p => {
      p.addEventListener('mouseenter', () => pickArch(p.dataset.aid, st));
      p.addEventListener('focus', () => pickArch(p.dataset.aid, st));
      p.addEventListener('click', () => pickArch(p.dataset.aid, st));
    }));
    tabs.forEach(tb => tb.addEventListener('click', () => {
      const v = tb.dataset.arch;
      tabs.forEach(b => { b.classList.toggle('active', b === tb); b.setAttribute('aria-selected', b === tb ? 'true' : 'false'); });
      stages.forEach(st => {
        const show = st.dataset.archStage === v;
        st.hidden = !show;
        if (show) { const a = st.querySelector('.hh-pin.active') || st.querySelector('.hh-pin'); if (a) pickArch(a.dataset.aid, st); }
      });
    }));
  }

  // 4. Lazy-play below-the-fold videos once scrolled into view (keeps initial page weight well under budget)
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        const v = e.target;
        if (e.isIntersecting) { v.play().catch(() => {}); }
        else { v.pause(); }
      });
    }, { threshold: 0.25 });
    document.querySelectorAll('video.hh-lazy-vid').forEach(v => io.observe(v));
  }
})();
</script>

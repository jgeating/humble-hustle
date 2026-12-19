---
title: "Penny v4"
status: "agentically authored overview - placeholder until human authoring"
---

*2024–2026 · Generation 4 — Direct-drive frameless swerve, CNC-milled truss, plywood load pads, and standing rider simulation.*

![Outdoor track test of Penny v4 showing the rider standing on the dual 18 mm plywood load pads over the four direct-drive swerve domes.](./img/penny-v4-hero.jpg)

*Penny v4 on an outdoor track test with its dual 18 mm plywood load pads, four round corner covers, and perimeter bumper installed.*

## Zero belts: eight direct-drive frameless motors

After retiring the [2024 twisted-belt prototype](/projects/penny/v4-twisted-belt/), Penny v4 removed every belt, pulley, and gearbox from the drivetrain. Each corner pairs two CubeMars RO-100 frameless torque motors with mjbots moteus N1 CAN-FD servo controllers:

- **Direct-drive steering:** The upper motor turns the module turret directly around a hollow center bore carrying power and CAN across a 6-wire slip ring.
- **Direct-drive wheel hub:** The lower motor sits directly inside a 156 mm (6 in) Hoyt St pneumatic tire, combining zero-lash torque delivery with pneumatic tire compliance so all four wheels stay planted over floor seams.

### Interactive CAD & cutaway cross-section

Switch between the studio view and the cutaway cross-section, then hover or tap any callout to inspect materials and CAD mass properties (44.2 kg total).

<div class="hh-cad-exp" id="v4-cad-exp">
  <div class="hh-cad-tabs" role="tablist" aria-label="Penny v4 CAD views">
    <button type="button" role="tab" class="active" aria-selected="true" data-view="iso">Studio Render</button>
    <button type="button" role="tab" aria-selected="false" data-view="section">Cutaway Cross-Section</button>
  </div>

  <div class="hh-cad-stage" data-stage="iso">
    <img src="/projects/img/penny-v4-photoreal-iso.jpg" alt="Studio rendering of Penny v4 showing the truss chassis, four direct-drive swerve domes, split footplates, and corner bumpers" loading="eager" />
    <div class="hh-pins">
      <button type="button" class="hh-pin active" style="left:50%;top:60%" data-id="steer_dome" aria-label="Direct-Drive Steering Dome">1</button>
      <button type="button" class="hh-pin" style="left:41%;top:39%" data-id="footplates" aria-label="Dual Plywood Load Pads">2</button>
      <button type="button" class="hh-pin" style="left:53%;top:36%" data-id="battery" aria-label="12S Battery and Rotary Disconnect">3</button>
      <button type="button" class="hh-pin" style="left:24%;top:72%" data-id="truss" aria-label="Machined 6061-T6 Truss Chassis">4</button>
      <button type="button" class="hh-pin" style="left:27%;top:58%" data-id="loadcell" aria-label="Perimeter Load Cells">5</button>
      <button type="button" class="hh-pin" style="left:51%;top:84%" data-id="bumper" aria-label="95A Corner Bumpers">6</button>
      <button type="button" class="hh-pin" style="left:76%;top:45%" data-id="rail" aria-label="Quick-Release Rail">7</button>
    </div>
  </div>

  <div class="hh-cad-stage" data-stage="section" hidden>
    <img src="/projects/img/penny-v4-photoreal-section.jpg" alt="Cutaway cross-section of Penny v4 slicing through both front direct-drive swerve modules, copper stator windings, hollow slip rings, pneumatic hub tires, and central electronics bay" loading="lazy" />
    <div class="hh-pins">
      <button type="button" class="hh-pin active" style="left:15%;top:33%" data-id="steer_motor" aria-label="Upper RO-100 Steering Motor">1</button>
      <button type="button" class="hh-pin" style="left:11%;top:27%" data-id="slipring" aria-label="Hollow-Bore Slip Ring">2</button>
      <button type="button" class="hh-pin" style="left:85%;top:64%" data-id="wheel_motor" aria-label="Lower RO-100 Wheel Hub Motor">3</button>
      <button type="button" class="hh-pin" style="left:87%;top:85%" data-id="tire" aria-label="156 mm Pneumatic Tire">4</button>
      <button type="button" class="hh-pin" style="left:29%;top:54%" data-id="esc" aria-label="Motor Controller Stack">5</button>
      <button type="button" class="hh-pin" style="left:48%;top:65%" data-id="rcb" aria-label="Central Control Board Bay">6</button>
      <button type="button" class="hh-pin" style="left:52%;top:28%" data-id="footplates" aria-label="Dual Plywood Load Pads">7</button>
    </div>
  </div>

  <div class="hh-cad-readout" aria-live="polite">
    <div class="hh-cad-rhead">
      <strong id="v4-cad-title">Direct-Drive Steering Dome & Turret (4×)</strong>
      <span class="hh-cad-meta" id="v4-cad-meta">6061-T6 Aluminum · 15.1 kg (all 4 upper mounts + turrets)</span>
    </div>
    <p id="v4-cad-desc">Houses the upper CubeMars RO-100 frameless steering motor and thin-section bearing, rotating the lower fork endlessly around the vertical steering axis.</p>
  </div>
</div>

### Interactive 3D CAD: articulate all 8 joints & expand full screen

Load the full 3D Penny v4 assembly in the browser to orbit, toggle individual subsystems on/off, slice live cross-sections, expand to full screen, and articulate all four steering turrets and four drive wheels via the joint sliders:

<div class="hh-3d-box" id="v4-3d-box">
  <div class="hh-3d-launch" id="v4-3d-launch">
    <p><strong>Penny v4 — 8-DOF Direct-Drive Swerve (5.7 MB)</strong><br />Includes all 4 steering turrets, 4 hub-drive wheels, truss chassis, battery, and cross-section view.</p>
    <button type="button" class="hh-3d-btn" id="v4-3d-load" data-src="/projects/cad/penny-v4.cvz" data-height="420">Load Interactive 3D CAD</button>
  </div>
  <div class="hh-3d-bar" id="v4-3d-bar" hidden>
    <button type="button" class="hh-3d-fs" id="v4-3d-fs">Full Screen ⛶</button>
  </div>
  <div id="v4-3d-slot"></div>
</div>

*Interactive 8-DOF 3D CAD of Penny v4 — click to load, hit Full Screen ⛶ to expand, open the parts tree to hide/show components, or drag the 8 joint sliders to steer and spin every wheel.*

| Parameter | Penny v4 |
|---|---|
| **Chassis & Deck** | 625 × 625 mm machined 6061-T6 aluminum truss; dual 18 mm plywood load pads; 450 mm wheel spacing |
| **CAD Mass** | 44.2 kg total (17.8 kg truss, 21.2 kg four swerve modules, 4.3 kg 12S pack, 0.9 kg bumpers/electronics) |
| **Actuation** | 8× CubeMars RO-100 frameless motors + mjbots moteus N1 CAN-FD controllers |
| **Wheels** | 156 mm (6 in) pneumatic tires wrapped directly around the lower motor rotors |
| **Control Board** | Custom 4-layer [RCB3-CR board](/projects/penny/pcbas/) (STM32H723, 8× INA122P, 3× CAN-FD, IMU, Wi-Fi telemetry) |
| **Power** | 12S Li-ion pack (36–50.4 V) with precharge switch and central rotary disconnect (moving to [PMB1](/projects/penny/pcbas/)) |

## Spatial electrical architecture & custom PCBAs

Instead of a wall of wiring tables, toggle a bus below to trace how 48 V traction power, dual 1 Mbps CAN-FD motor buses, and eight perimeter load cells route through the real open chassis — or inspect every chip on the interactive [Penny PCBAs page](/projects/penny/pcbas/).

<div class="hh-spatial" id="v4-spatial">
  <div class="hh-bus-pills" role="group" aria-label="Filter electrical buses">
    <button type="button" class="active" data-bus="all">All Buses</button>
    <button type="button" data-bus="pwr">48 V Power</button>
    <button type="button" data-bus="can">Dual CAN-FD</button>
    <button type="button" data-bus="lc">8× Load Cells</button>
  </div>

  <div class="hh-spatial-stage">
    <img src="/projects/img/penny-v4-open-spatial.jpg" alt="Open Penny v4 chassis showing the four moteus N1 corner modules, central rotary disconnect, perimeter load cells, and front control board bay" loading="lazy" />
    <svg class="hh-bus-svg" viewBox="0 0 1400 900" aria-hidden="true">
      <!-- 48V Traction Power (Red): Disconnect (742,279) -> 4 corners + RCB3-CR (560,486) -->
      <g class="bus-layer" data-layer="pwr">
        <path d="M 742 279 L 238 315 M 742 279 L 616 117 M 742 279 L 1120 171 M 742 279 L 952 495" stroke="#ef4444" stroke-width="8" stroke-linecap="round" fill="none" opacity="0.92" />
        <path d="M 742 279 L 560 486" stroke="#ef4444" stroke-width="6" stroke-dasharray="12 8" stroke-linecap="round" fill="none" opacity="0.92" />
      </g>
      <!-- Dual CAN-FD Buses (Teal Back / Cyan Front): RCB3-CR (560,486) -> 4 corners -->
      <g class="bus-layer" data-layer="can">
        <path d="M 560 486 L 238 315 L 616 117" stroke="#14b8a6" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity="0.95" />
        <path d="M 560 486 L 952 495 L 1120 171" stroke="#38bdf8" stroke-width="7" stroke-dasharray="14 8" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity="0.95" />
      </g>
      <!-- 8x Load Cells (Amber): exact perimeter silver cylinders -> RCB3-CR (560,486) -->
      <g class="bus-layer" data-layer="lc">
        <path d="M 420 495 L 560 486 M 490 522 L 560 486 M 770 207 L 560 486 M 812 216 L 560 486 M 1204 288 L 560 486 M 1148 477 L 560 486" stroke="#f59e0b" stroke-width="5" stroke-dasharray="7 7" fill="none" opacity="0.92" />
        <circle cx="420" cy="495" r="12" fill="#f59e0b" stroke="#fff" stroke-width="3" />
        <circle cx="490" cy="522" r="12" fill="#f59e0b" stroke="#fff" stroke-width="3" />
        <circle cx="770" cy="207" r="12" fill="#f59e0b" stroke="#fff" stroke-width="3" />
        <circle cx="812" cy="216" r="12" fill="#f59e0b" stroke="#fff" stroke-width="3" />
        <circle cx="1204" cy="288" r="12" fill="#f59e0b" stroke="#fff" stroke-width="3" />
        <circle cx="1148" cy="477" r="12" fill="#f59e0b" stroke="#fff" stroke-width="3" />
      </g>
    </svg>
    <div class="hh-pins">
      <button type="button" class="hh-pin active" style="left:53%;top:31%;background:#b91c1c" data-sp="pwr" aria-label="12S 48 V Battery and Rotary Disconnect">1</button>
      <button type="button" class="hh-pin" style="left:40%;top:54%;background:#0f766e" data-sp="rcb" aria-label="RCB3-CR Control Board">2</button>
      <button type="button" class="hh-pin" style="left:68%;top:55%;background:#0369a1" data-sp="can2" aria-label="Front CAN2 Corners">3</button>
      <button type="button" class="hh-pin" style="left:17%;top:35%;background:#0f766e" data-sp="can1" aria-label="Back CAN1 Corners">4</button>
      <button type="button" class="hh-pin" style="left:30%;top:55%;background:#b45309" data-sp="lc" aria-label="Eight Footpad Load Cells">5</button>
    </div>
  </div>
  <div class="hh-cad-readout" aria-live="polite">
    <div class="hh-cad-rhead">
      <strong id="v4-sp-title">1 · 12S Battery & Rotary Disconnect (48 V Bus)</strong>
      <span class="hh-cad-meta" id="v4-sp-meta">Red · 36–50.4 V · 8× XT60 + fused XT30</span>
    </div>
    <p id="v4-sp-desc">Central 12S Li-ion pack feeds all four direct-drive corners through a rotary disconnect and precharge switch, plus an always-on fused XT30 feed to the control board.</p>
  </div>

  <div class="hh-comp-strip">
    <a class="hh-comp-card" href="/projects/penny/pcbas/">
      <img src="/projects/img/comp-rcb3.jpg" alt="RCB3-CR 4-layer control board" loading="lazy" />
      <div><strong>RCB3-CR Brain</strong><span>8× INA122P · 3× CAN-FD · Wi-Fi →</span></div>
    </a>
    <div class="hh-comp-card">
      <img src="/projects/img/comp-moteus-corner.jpg" alt="moteus N1 mounted over corner steering module" loading="lazy" />
      <div><strong>8× moteus N1</strong><span>1 Mbps CAN-FD FOC · 54 V max</span></div>
    </div>
    <div class="hh-comp-card">
      <img src="/projects/img/comp-ro100.jpg" alt="CubeMars RO-100 frameless copper stator" loading="lazy" />
      <div><strong>8× RO-100 Motors</strong><span>Frameless direct-drive steer & hub</span></div>
    </div>
    <div class="hh-comp-card">
      <img src="/projects/img/comp-slipring.jpg" alt="6-wire 10 A hollow-bore slip ring" loading="lazy" />
      <div><strong>4× Slip Rings</strong><span>48 V + CAN through 360° steer bore</span></div>
    </div>
  </div>
</div>

*Spatial electrical routing across Penny v4's chassis — toggle buses above or open the interactive [Penny PCBAs explorer](/projects/penny/pcbas/) for full component details and the upcoming PMB1 analog power board.*

## Standing rider simulation

Because a standing rider's ankles, knees, and hips are inside the balance loop, Penny v4 pairs hardware testing with a MuJoCo simulation running an 80-muscle standing human model over the swerve kinematics:

<video controls autoplay loop muted playsinline preload="metadata" poster="/projects/vid/penny-v4-80muscle-clean-poster.jpg" style="max-width:560px;width:100%;display:block">
  <source src="/projects/vid/penny-v4-80muscle-clean.mp4" type="video/mp4" />
</video>

*An 80-muscle simulated rider leaning into a swerve turn on Penny v4 in MuJoCo.*

<style>
.hh-cad-exp, .hh-spatial { border: 1px solid var(--line); border-radius: 12px; background: var(--panel); padding: 12px; margin: 1.25rem 0; }
.hh-cad-tabs, .hh-bus-pills { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px; }
.hh-cad-tabs button, .hh-bus-pills button { padding: 6px 12px; border-radius: 8px; border: 1px solid var(--line); background: var(--soft); color: var(--muted); font-size: 13px; font-weight: 600; cursor: pointer; }
.hh-cad-tabs button.active, .hh-bus-pills button.active { background: var(--accent-soft); color: var(--accent); border-color: var(--accent); }
.hh-cad-stage, .hh-spatial-stage { position: relative; width: 100%; border-radius: 8px; overflow: hidden; background: #181c1a; }
.hh-cad-stage img, .hh-spatial-stage img { display: block; width: 100%; height: auto; margin: 0 !important; border-radius: 0 !important; }
.hh-bus-svg { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
.hh-bus-svg .bus-layer { transition: opacity .18s ease; }
.hh-pins { position: absolute; inset: 0; }
.hh-pin { position: absolute; transform: translate(-50%, -50%); width: 26px; height: 26px; border-radius: 999px; border: 2px solid #ffffff; background: rgba(14, 124, 116, 0.90); color: #ffffff; font: 700 12px/1 var(--f); cursor: pointer; display: grid; place-items: center; box-shadow: 0 2px 8px rgba(0,0,0,0.35); transition: transform .12s, background .12s; padding: 0; }
.hh-pin:hover, .hh-pin.active { transform: translate(-50%, -50%) scale(1.18); background: #e06224; }
.hh-cad-readout { margin-top: 10px; padding: 11px 14px; border-radius: 8px; background: var(--soft); border: 1px solid var(--line); }
.hh-cad-rhead { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 8px; margin-bottom: 4px; }
.hh-cad-rhead strong { font-size: 14.5px; color: var(--ink); }
.hh-cad-meta { font-size: 12px; color: var(--accent); font-weight: 600; }
.hh-cad-readout p { margin: 0; font-size: 13.5px; color: var(--muted); line-height: 1.5; }
.hh-3d-box { border: 1px solid var(--line); border-radius: 12px; background: var(--panel); overflow: hidden; margin: 1rem 0; }
.hh-3d-launch { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; padding: 14px 16px; }
.hh-3d-launch[hidden] { display: none; }
.hh-3d-launch p { margin: 0; font-size: 13.5px; color: var(--muted); line-height: 1.45; }
.hh-3d-launch strong { color: var(--ink); font-size: 14.5px; }
.hh-3d-btn { padding: 9px 16px; border-radius: 8px; border: 1px solid var(--accent); background: var(--accent); color: #ffffff; font-weight: 600; font-size: 13.5px; cursor: pointer; white-space: nowrap; }
.hh-3d-bar { display: flex; justify-content: flex-end; padding: 6px 10px; border-bottom: 1px solid var(--line); background: var(--soft); }
.hh-3d-bar[hidden] { display: none; }
.hh-3d-fs { padding: 5px 11px; border-radius: 7px; border: 1px solid var(--line); background: var(--panel); color: var(--ink); font-weight: 600; font-size: 12.5px; cursor: pointer; white-space: nowrap; }
.hh-3d-btn:hover, .hh-3d-fs:hover { opacity: 0.9; }
.hh-comp-strip { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 10px; margin-top: 12px; }
.hh-comp-card { display: flex; align-items: center; gap: 10px; padding: 8px; border-radius: 8px; background: var(--soft); border: 1px solid var(--line); text-decoration: none !important; color: inherit; }
.hh-comp-card img { width: 48px; height: 48px; object-fit: cover; border-radius: 6px; flex: none; margin: 0 !important; }
.hh-comp-card strong { display: block; font-size: 12.5px; color: var(--ink); line-height: 1.25; }
.hh-comp-card span { display: block; font-size: 11.5px; color: var(--muted); line-height: 1.3; }
a.hh-comp-card:hover { border-color: var(--accent); }
.hh-sim-grid { display: grid; grid-template-columns: 1fr; gap: 14px; margin: 1.25rem 0; }
.hh-sim-card { border: 1px solid var(--line); border-radius: 10px; background: var(--panel); padding: 10px; }
.hh-sim-card img { display: block; width: 100%; height: auto; border-radius: 6px; margin: 0 0 8px !important; }
.hh-sim-card p { margin: 0; font-size: 13.5px; color: var(--muted); line-height: 1.45; }
</style>

<script>
(function() {
  const INFO = {
    steer_dome:  { t: "Direct-Drive Steering Dome & Turret (4×)", m: "6061-T6 Aluminum · 15.1 kg (all 4 upper mounts + turrets)", d: "Houses the upper CubeMars RO-100 frameless steering motor and thin-section bearing, rotating the lower fork endlessly around the vertical steering axis." },
    footplates:  { t: "Dual 18 mm Plywood Load Pads", m: "18 mm Birch Plywood · 152 × 340 mm each", d: "Two independent left/right rider platforms resting on eight perimeter strain-gauge load cells so lean and twist drive planar velocity and yaw." },
    battery:     { t: "12S Li-ion Battery & Rotary Disconnect", m: "12S Pack (36–50.4 V) · 4.29 kg", d: "Sits low in the central chassis bay beneath the split footplates, feeding the 48 V traction bus through a central rotary disconnect and precharge switch." },
    truss:       { t: "Machined 6061-T6 Truss Chassis", m: "Black-Anodized 6061-T6 · 17.78 kg", d: "625 × 625 mm CNC-milled structural frame carrying all four corner steering mounts, rider foot loads, and recessed electronics bays." },
    loadcell:    { t: "Perimeter Footpad Load Cells (8×)", m: "Alloy Steel Strain Gauges · 0.27 kg (8 cells)", d: "Four button load cells under each footplate (TAS606 & RB-Phi-121, 350 Ω) measure vertical weight transfer and opposing foot torque." },
    bumper:      { t: "95A Corner Bumpers (4×)", m: "95A Flexible TPU · 0.47 kg (set of 4)", d: "Wrap-around compliant corner guards protecting the machined aluminum frame and motor domes against wall or curb strikes." },
    rail:        { t: "Quick-Release Side Handle / Rail", m: "Machined 6061-T6 & Clamp Hardware", d: "Bolt-on perimeter lift rail for carrying the 44 kg platform and clamping test instrumentation." },
    steer_motor: { t: "Upper RO-100 Frameless Steering Motor", m: "Copper Windings + Steel Rotor · 4× corners", d: "Direct-drive outrunner torque motor turning the steering turret with zero belts, gears, or backlash." },
    slipring:    { t: "Hollow-Bore 6-Wire Slip Ring", m: "10 A Through-Bore Rotary Joint", d: "Passes 48 V traction power and CAN-FD straight down the vertical steering axis so every wheel can spin 360° continuously." },
    wheel_motor: { t: "Lower RO-100 Direct-Drive Wheel Hub (4×)", m: "Copper Stator + Steel Rotor · 6.10 kg (all 4 wheel assemblies)", d: "Sits concentrically inside the wheel hub so motor torque goes straight into the tire bead with zero intermediate reduction." },
    tire:        { t: "156 mm (6 in) Pneumatic Tire", m: "Compliant Rubber Tire · Hoyt St", d: "Adds natural suspension compliance over floor seams and rough pavement so all four corners maintain traction." },
    esc:         { t: "Motor Controller Stack (moteus N1)", m: "FR-4 PCBA + Aluminum Heatsink", d: "High-frequency FOC servo controllers (two per corner, eight total) split across dual 1 Mbps CAN-FD buses." },
    rcb:         { t: "Central Control Board Bay (RCB3-CR)", m: "4-Layer FR-4 PCBA · 0.18 kg", d: "Unified STM32H723ZGT6 controller with 8× TI INA122P load-cell amps, 3× CAN-FD transceivers, IMU, microSD, and ESP32-C6 Wi-Fi telemetry." }
  };
  const root = document.getElementById('v4-cad-exp');
  if (root) {
    const tabs = root.querySelectorAll('.hh-cad-tabs button');
    const stages = root.querySelectorAll('.hh-cad-stage');
    const tEl = document.getElementById('v4-cad-title');
    const mEl = document.getElementById('v4-cad-meta');
    const dEl = document.getElementById('v4-cad-desc');
    function pick(id, stageEl) {
      const it = INFO[id];
      if (!it) return;
      tEl.textContent = it.t; mEl.textContent = it.m; dEl.textContent = it.d;
      stageEl.querySelectorAll('.hh-pin').forEach(p => p.classList.toggle('active', p.dataset.id === id));
    }
    stages.forEach(st => st.querySelectorAll('.hh-pin').forEach(p => {
      p.addEventListener('mouseenter', () => pick(p.dataset.id, st));
      p.addEventListener('focus', () => pick(p.dataset.id, st));
      p.addEventListener('click', () => pick(p.dataset.id, st));
    }));
    tabs.forEach(tb => tb.addEventListener('click', () => {
      const v = tb.dataset.view;
      tabs.forEach(b => { b.classList.toggle('active', b === tb); b.setAttribute('aria-selected', b === tb ? 'true' : 'false'); });
      stages.forEach(st => {
        const show = st.dataset.stage === v;
        st.hidden = !show;
        if (show) { const a = st.querySelector('.hh-pin.active') || st.querySelector('.hh-pin'); if (a) pick(a.dataset.id, st); }
      });
    }));
  }

  // 3D Viewer Load + Full Screen (replaces launch banner cleanly so no duplicate title bar)
  const btn = document.getElementById('v4-3d-load'), launch = document.getElementById('v4-3d-launch'), bar = document.getElementById('v4-3d-bar'), fs = document.getElementById('v4-3d-fs'), slot = document.getElementById('v4-3d-slot'), box = document.getElementById('v4-3d-box');
  if (btn && slot) {
    btn.addEventListener('click', () => {
      if (!document.querySelector('script[src="/cadview/cadview.js"]')) {
        const s = document.createElement('script'); s.type = 'module'; s.src = '/cadview/cadview.js'; document.head.appendChild(s);
      }
      slot.innerHTML = '<cad-view src="' + btn.dataset.src + '" ui="full" style="display:block;width:100%;height:' + (btn.dataset.height || '420') + 'px"></cad-view>';
      if (launch) { launch.hidden = true; launch.style.display = 'none'; }
      if (bar) bar.hidden = false;
    });
    fs.addEventListener('click', () => {
      const el = slot.querySelector('cad-view') || box;
      if (document.fullscreenElement) document.exitFullscreen();
      else if (el.requestFullscreen) el.requestFullscreen();
    });
  }

  // Spatial Electrical Bus Filter + Pin Callouts
  const sp = document.getElementById('v4-spatial');
  if (sp) {
    const SP_INFO = {
      pwr:  { t: "1 · 12S Battery & Rotary Disconnect (48 V Bus)", m: "Red · 36–50.4 V · 8× XT60 + fused XT30", d: "Central 12S Li-ion pack feeds all four direct-drive corners through a rotary disconnect and precharge switch, plus an always-on fused XT30 feed to the control board." },
      rcb:  { t: "2 · RCB3-CR Control Board (STM32H723)", m: "Teal · 115 × 108 mm · 1 kHz loop", d: "Unified 4-layer board hosting 3× CAN-FD transceivers, 8× TI INA122P load-cell amps, 6-axis IMU, SBUS receiver, E-STOP interlock, microSD logger, and ESP32-C6 Wi-Fi telemetry." },
      can2: { t: "3 · Front CAN2 Bus (Front Right & Front Left)", m: "Dashed Cyan · 1 Mbps CAN-FD · IDs 10/20 & 13/23", d: "Drives both front moteus N1 steering and hub-wheel controllers across 6-wire hollow-bore slip rings with 120 Ω end termination." },
      can1: { t: "4 · Back CAN1 Bus (Back Right & Back Left)", m: "Solid Teal · 1 Mbps CAN-FD · IDs 11/21 & 12/22", d: "Dedicated second CAN-FD bus for the two rear corners so all eight 1 kHz motor frames never saturate a single channel." },
      lc:   { t: "5 · Eight Perimeter Footpad Load Cells", m: "Amber · 8× 350 Ω bridges · 5-pin JST-GH", d: "Four shielded strain-gauge button cells under each plywood footplate measure vertical weight transfer and opposing foot twist directly into the RCB3-CR." }
    };
    const pills = sp.querySelectorAll('.hh-bus-pills button');
    const layers = sp.querySelectorAll('.bus-layer');
    const pins = sp.querySelectorAll('.hh-pin');
    const st = document.getElementById('v4-sp-title'), sm = document.getElementById('v4-sp-meta'), sd = document.getElementById('v4-sp-desc');
    function pickSp(k) {
      const it = SP_INFO[k]; if (!it) return;
      st.textContent = it.t; sm.textContent = it.m; sd.textContent = it.d;
      pins.forEach(p => p.classList.toggle('active', p.dataset.sp === k));
    }
    pins.forEach(p => {
      p.addEventListener('mouseenter', () => pickSp(p.dataset.sp));
      p.addEventListener('focus', () => pickSp(p.dataset.sp));
      p.addEventListener('click', () => pickSp(p.dataset.sp));
    });
    pills.forEach(p => p.addEventListener('click', () => {
      const b = p.dataset.bus;
      pills.forEach(x => x.classList.toggle('active', x === p));
      layers.forEach(l => { l.style.opacity = (b === 'all' || l.dataset.layer === b) ? '1' : '0.10'; });
      if (b === 'pwr') pickSp('pwr');
      else if (b === 'can') pickSp('can2');
      else if (b === 'lc') pickSp('lc');
    }));
  }
})();
</script>

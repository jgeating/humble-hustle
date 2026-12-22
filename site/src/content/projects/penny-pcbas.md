---
title: "Penny PCBAs"
status: "agentically authored overview - placeholder until human authoring"
---

*Four generations of custom circuit boards — from stacked Arduino shields on Penny v2/v3 to a unified STM32H723 control board and an analog hot-swap power board on Penny v4.*

## Interactive board explorer: RCB3-CR (Penny v4)

Hover or tap any highlighted block on Penny v4's current 4-layer control board to inspect the component and what it does.

<div class="hh-inter" id="rcb3-explorer">
  <div class="hh-board-stage">
    <img src="/projects/img/pcba-gen3-rcb3-map.jpg" alt="Top-down render of the Penny v4 RCB3-CR 4-layer control board" loading="eager" />
    <div class="hh-hotspots" aria-label="RCB3-CR board components">
      <button type="button" class="hh-spot active" style="left:38%;top:26%;width:20%;height:20%" data-id="mcu" aria-label="STM32H723ZGT6 MCU"></button>
      <button type="button" class="hh-spot" style="left:6%;top:66%;width:82%;height:14%" data-id="ina" aria-label="8x TI INA122P Load-Cell Amplifiers"></button>
      <button type="button" class="hh-spot" style="left:7%;top:89%;width:85%;height:10%" data-id="lc" aria-label="8x Footpad Load-Cell Ports"></button>
      <button type="button" class="hh-spot" style="left:77%;top:8%;width:22%;height:28%" data-id="can" aria-label="3x CAN-FD Buses"></button>
      <button type="button" class="hh-spot" style="left:57%;top:1%;width:14%;height:18%" data-id="esp" aria-label="ESP32-C6 Wi-Fi Telemetry"></button>
      <button type="button" class="hh-spot" style="left:65%;top:31%;width:9%;height:9%" data-id="imu" aria-label="LSM6DSV16X 6-Axis IMU"></button>
      <button type="button" class="hh-spot" style="left:2%;top:1%;width:21%;height:23%" data-id="batt" aria-label="Battery XT30 Input and 3A Fuse"></button>
      <button type="button" class="hh-spot" style="left:2%;top:27%;width:28%;height:37%" data-id="pwr" aria-label="Power Regulation Tree"></button>
      <button type="button" class="hh-spot" style="left:90%;top:36%;width:9%;height:10%" data-id="sbus" aria-label="SBUS RC Receiver Port"></button>
      <button type="button" class="hh-spot" style="left:90%;top:46%;width:9%;height:10%" data-id="estop" aria-label="Hardware E-STOP Loop"></button>
      <button type="button" class="hh-spot" style="left:33%;top:51%;width:40%;height:9%" data-id="adc" aria-label="Throttle and Aux Sensor Ports"></button>
      <button type="button" class="hh-spot" style="left:25%;top:1%;width:28%;height:14%" data-id="usbsd" aria-label="USB-C and microSD Recorder"></button>
      <button type="button" class="hh-spot" style="left:30%;top:14%;width:9%;height:12%" data-id="swd" aria-label="SWD Debug Header"></button>
    </div>
  </div>
  <div class="hh-readout" id="rcb3-readout" aria-live="polite">
    <div class="hh-readout-head">
      <strong id="rcb3-title">STM32H723ZGT6 Microcontroller</strong>
      <span class="hh-badge" id="rcb3-ref">U201 · LQFP-144 · 550 MHz</span>
    </div>
    <p id="rcb3-desc">Runs the 1 kHz swerve kinematics loop, footpad center-of-pressure filter, rider balance controller, and safety state machine on a single chip — replacing the earlier two-Teensy split.</p>
  </div>
  <div class="hh-pills" id="rcb3-pills">
    <button type="button" class="active" data-id="mcu">MCU</button>
    <button type="button" data-id="ina">8× INA122P Amps</button>
    <button type="button" data-id="lc">Load-Cell Ports</button>
    <button type="button" data-id="can">3× CAN-FD</button>
    <button type="button" data-id="esp">ESP32-C6 Wi-Fi</button>
    <button type="button" data-id="imu">6-Axis IMU</button>
    <button type="button" data-id="batt">XT30 & 3 A Fuse</button>
    <button type="button" data-id="pwr">Power Tree</button>
    <button type="button" data-id="sbus">SBUS RC</button>
    <button type="button" data-id="estop">E-STOP</button>
    <button type="button" data-id="adc">Throttle / ADC</button>
    <button type="button" data-id="usbsd">USB-C & microSD</button>
    <button type="button" data-id="swd">SWD Debug</button>
  </div>
</div>

<style>
.hh-inter { border: 1px solid var(--line); border-radius: 12px; background: var(--panel); padding: 14px; margin: 1.25rem 0; }
.hh-board-stage { position: relative; width: 100%; border-radius: 8px; overflow: hidden; background: #141816; }
.hh-board-stage img { display: block; width: 100%; height: auto; margin: 0 !important; border-radius: 0 !important; }
.hh-hotspots { position: absolute; inset: 0; }
.hh-spot { position: absolute; padding: 0; border: 2px solid rgba(60, 194, 180, 0.45); background: rgba(60, 194, 180, 0.10); border-radius: 6px; cursor: pointer; transition: background .14s, border-color .14s, box-shadow .14s; }
.hh-spot:hover, .hh-spot.active { border-color: #3cc2b4; background: rgba(60, 194, 180, 0.28); box-shadow: 0 0 0 2px rgba(60, 194, 180, 0.35); }
.hh-readout { margin-top: 12px; padding: 12px 14px; border-radius: 8px; background: var(--soft); border: 1px solid var(--line); }
.hh-readout-head { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 8px; margin-bottom: 4px; }
.hh-readout-head strong { font-size: 15px; color: var(--ink); }
.hh-badge { font-size: 12px; color: var(--accent); font-weight: 600; }
.hh-readout p { margin: 0; font-size: 14px; color: var(--muted); line-height: 1.5; }
.hh-pills { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; }
.hh-pills button { padding: 4px 10px; border-radius: 999px; border: 1px solid var(--line); background: var(--panel); color: var(--muted); font-size: 12.5px; cursor: pointer; }
.hh-pills button:hover { color: var(--ink); border-color: var(--accent); }
.hh-pills button.active { background: var(--accent-soft); color: var(--accent); border-color: var(--accent); font-weight: 600; }
.hh-grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 14px; margin: 1rem 0; }
.hh-card { border: 1px solid var(--line); border-radius: 10px; background: var(--panel); padding: 10px; }
.hh-card img { width: 100%; height: auto; border-radius: 6px; display: block; margin: 0 0 8px !important; }
.hh-card p { margin: 0; font-size: 13.5px; color: var(--muted); }
</style>

<script>
(function() {
  const DATA = {
    mcu:   { t: "STM32H723ZGT6 Microcontroller", r: "U201 · LQFP-144 · 550 MHz", d: "Runs the 1 kHz swerve kinematics loop, footpad center-of-pressure filter, rider balance controller, and safety state machine on a single chip — replacing the earlier two-Teensy split." },
    ina:   { t: "8× TI INA122P Load-Cell Amplifiers", r: "U410–U480 · Gain 430.5", d: "Socketed DIP-8 instrumentation amplifiers with hand-fitted 470 Ω gain resistors. They amplify microvolt Wheatstone bridge signals from all eight footpad load cells into 0–2.5 V inputs for the 16-bit ADCs." },
    lc:    { t: "8× Footpad Load-Cell Ports (LC0–LC7)", r: "J410–J480 · 5-pin JST-GH", d: "Dedicated shielded connectors for the four left-foot and four right-foot strain-gauge cells. Each port supplies 2.5 V excitation, ground, cable shield, and differential signal wires." },
    can:   { t: "3× CAN-FD Motor Buses", r: "U310–U330 · TCAN1044AV · 1 Mbps", d: "Splits the eight mjbots moteus N1 motor controllers across Front (CAN2: IDs 10/20/13/23) and Back (CAN1: IDs 11/21/12/22) buses so four motors never saturate one bus, with CAN3 reserved for expansion." },
    esp:   { t: "ESP32-C6-MINI-1 Telemetry Radio", r: "U621 · Wi-Fi 6 · USART1", d: "Streams live UDP ride telemetry (footpad forces, motor torques, heading, battery voltage) to a laptop or dashboard without tethering the robot." },
    imu:   { t: "LSM6DSV16X 6-Axis IMU", r: "U661 · SPI4", d: "Measures chassis pitch, roll, yaw rate, and linear acceleration for ride telemetry, slip detection, and tilt safety limits." },
    batt:  { t: "Battery Power Input & Fuse", r: "J101 XT30 · F101 3 A / 58 V", d: "Takes 36–50.4 V directly from the 12S Li-ion pack (or the always-on control output of PMB1) through a replaceable 3 A mini-blade fuse and reverse-polarity protection." },
    pwr:   { t: "Multi-Rail Power Tree", r: "U101 LM5013 · U102 AP63203 · U104 LP5907", d: "Steps the 48 V pack down to a 5 V rail for transceivers and RC gear, a 3.3 V logic rail for the MCU and radio, and a dedicated low-noise 2.5 V reference for the load-cell bridges and ADC." },
    sbus:  { t: "SBUS RC Receiver Port", r: "J701 · 100 kbaud Inverted UART", d: "Reads the handheld FrSky receiver for arm/disarm, speed-limit mode, and steering trim — serving as the software path of the dual-path safety stop." },
    estop: { t: "Hardware E-STOP Interlock", r: "J702 · Active-High RUN", d: "Monitors the external wireless/tethered emergency-stop loop so firmware immediately commands zero torque if the stop loop opens." },
    adc:   { t: "Throttle & Auxiliary Analog Ports", r: "J510–J540 · ADC3", d: "Four 3-pin JST-GH analog inputs with hardware RC filtering for optional hand throttles (5 V) and auxiliary sensors (3.3 V / 5 V)." },
    usbsd: { t: "USB-C & microSD Flight Recorder", r: "J641 USB-C · J651 4-bit SDMMC", d: "USB-C handles firmware flashing and serial diagnostics; the microSD slot logs full-rate ride data even when Wi-Fi is out of range." },
    swd:   { t: "STDC14 SWD Debug Header", r: "J201 · ARM SWD + UART", d: "Standard 14-pin Cortex debug header (SWDIO, SWCLK, SWO, NRST, UART) for live breakpoint debugging and brick-proof firmware recovery." }
  };
  const root = document.getElementById('rcb3-explorer');
  if (!root) return;
  const spots = root.querySelectorAll('.hh-spot');
  const pills = root.querySelectorAll('#rcb3-pills button');
  const tEl = document.getElementById('rcb3-title');
  const rEl = document.getElementById('rcb3-ref');
  const dEl = document.getElementById('rcb3-desc');
  function select(id) {
    const item = DATA[id];
    if (!item) return;
    tEl.textContent = item.t;
    rEl.textContent = item.r;
    dEl.textContent = item.d;
    spots.forEach(s => s.classList.toggle('active', s.dataset.id === id));
    pills.forEach(p => p.classList.toggle('active', p.dataset.id === id));
  }
  spots.forEach(s => {
    s.addEventListener('mouseenter', () => select(s.dataset.id));
    s.addEventListener('focus', () => select(s.dataset.id));
    s.addEventListener('click', () => select(s.dataset.id));
  });
  pills.forEach(p => p.addEventListener('click', () => select(p.dataset.id)));
})();
</script>

---

## Four generations of Penny electronics

| Generation | Robot & Core | Key Shift |
|---|---|---|
| **Gen 1 (2017–2022)** | [v2](/projects/penny/v2/) / [v3](/projects/penny/v3/) · Arduino Due | Stacked DUE Shield V1 + RobotShop load-cell shields; hand-wired harnesses were fragile under vibration. |
| **Gen 2 (2024)** | Early [v4](/projects/penny/) · Dual Teensy 4.1 | First 4-layer KiCad carrier + corner junction boards; needed a second Teensy to bridge both CAN-FD buses. |
| **Gen 3 (2025–2026)** | Current [v4](/projects/penny/) · STM32H723 (RCB3-CR) | Single 115 × 108 mm board with 3× CAN-FD, 8× INA122P amps, IMU, microSD, and ESP32-C6 Wi-Fi telemetry. |
| **Gen 4 (2026, in design)** | [v4](/projects/penny/) Power · Analog PMB1 | Zero-firmware 6S–12S hot-swap switch (70 A peak), 54 V regen brake clamp, and <70 ms hardware RC kill. |

### Gen 1: Arduino Due Shield V1 & RobotShop Load-Cell Shields (v2 & v3)

On [Penny v2](/projects/penny/v2/) and [Penny v3](/projects/penny/v3/), sensing and motor commands lived on a custom Arduino Due shield paired with stacked RobotShop 2-channel strain-gauge shields and hand-soldered jumper leads.

<div class="hh-grid-2">
  <div class="hh-card">
    <img src="/projects/img/pcba-gen1-due-shield.jpg" alt="Routing layout of the Gen 1 Arduino Due Shield V1" loading="lazy" />
    <p>Gen 1 Arduino Due Shield V1 routing carrying IMU, level shifters, and motor controller headers on Penny v2/v3.</p>
  </div>
  <div class="hh-card">
    <img src="/projects/img/pcba-gen1-loadcell-shield.jpg" alt="Photo of the RobotShop 2-channel load cell amplifier shield with hand-soldered blue wires" loading="lazy" />
    <p>Off-the-shelf RobotShop 2-channel load-cell shield with hand-soldered analog jumpers used before moving to onboard INA122P channels.</p>
  </div>
</div>

### Gen 2: Teensy 4.1 Swerve V4 Main Board & Corner Junction Board (2024)

The first Penny v4 boards moved to KiCad 4-layer layouts: a Teensy 4.1 carrier (`T4 MK4 Rev A`) with an isolated 48 V→5 V converter and onboard load-cell amps, paired with a compact per-corner junction board to break out steer/drive encoders, motor thermistors, and CAN.

<div class="hh-grid-2">
  <div class="hh-card">
    <img src="/projects/img/pcba-gen2-teensy-main.jpg" alt="3D render of the 2024 Teensy 4.1 Swerve V4 Main Board" loading="lazy" />
    <p>Gen 2 Teensy 4.1 carrier (August 2024) integrating the 48 V→5 V converter, dual CAN transceivers, SBUS, and load-cell channels.</p>
  </div>
  <div class="hh-card">
    <img src="/projects/img/pcba-gen2-junction.jpg" alt="3D render of the 2024 Swerve V4 corner junction board" loading="lazy" />
    <p>Per-corner Junction Board (May 2024) consolidating steer and drive SPI encoders, Hall index, thermistors, and daisy-chained CAN.</p>
  </div>
</div>

### Gen 4: PMB1 Pure-Analog Power Management Board (2026, in design)

Because a standing rider's deceleration drives regenerative current back into the 48 V bus — and a single over-voltage spike above 54 V can kill a moteus N1 controller — Penny v4's power distribution is moving from a manual rotary disconnect and precharge box to **PMB1**, a fixed-function analog power board with **zero microcontroller and zero firmware**:

- **Timed precharge + hot-swap main switch:** Charges the eight controllers' bus capacitance softly before closing paralleled N-FETs rated for 70 A peak across 6S–12S packs.
- **Active regenerative braking clamp:** Switches an off-board braking resistor across the bus whenever braking pushes voltage above a full pack and below the controllers' 54 V ceiling, protected by a thermal switch.
- **Hardware receiver-PWM kill:** Decodes the RC receiver's safety switch directly in analog hardware and cuts motor bus power within ~70 ms if the switch opens, pulses stop, or the cable unplugs — completely independent of the STM32H723 control board.
- **Always-on control feed:** Keeps the control board's fused XT30 live whenever the master switch is on so the receiver and telemetry stay powered during an e-stop.

---

## Mocap node: a wearable motion sensor

A small board that measures how one part of the body moves. Thirteen of them, strapped on and daisy-chained by one cable, make a full motion-capture suit. It is a general system, not part of Penny. **Ordered December 22, 2026; not yet built or tested.**

<div class="hh-grid-2">
  <div class="hh-card">
    <img src="/projects/img/pcba-mocap-top.jpg" alt="3D render of the front of the mocap node, with USB-C at the top, the processor in the middle and a chain connector on each side" loading="lazy" />
    <p>Front. Every part is on this side. The chain comes in on the left and goes out on the right.</p>
  </div>
  <div class="hh-card">
    <img src="/projects/img/pcba-mocap-back.jpg" alt="Render of the back of the mocap node, with six debug pads and the board name" loading="lazy" />
    <p>Back. No parts here, only six debug pads and labels.</p>
  </div>
  <div class="hh-card">
    <img src="/projects/img/pcba-mocap-pod.jpg" alt="CAD render of the mocap node's housing on a strap, with a cable at each end" loading="lazy" />
    <p>The housing: a printed 64 × 57 × 14 mm pod on a 38 mm strap.</p>
  </div>
  <div class="hh-card">
    <img src="/projects/img/pcba-mocap-exploded.jpg" alt="Exploded CAD render showing the cover, the board, the base and a screw" loading="lazy" />
    <p>Cover, board and base, held together by screws from below.</p>
  </div>
</div>

| | |
|---|---|
| **Board** | 46 × 35 mm, 4 layers |
| **Processor** | STM32G474 |
| **Sensors** | LSM6DSV16X 6-axis IMU and MMC5603NJ magnetometer |
| **Chain** | CAN FD at 2.5 Mbit/s and 12 V power through one 4-pin JST GH cable |
| **USB-C** | Loads firmware |
| **Status light** | RGB |

*Back to [Penny v4](/projects/penny/) or [Penny v3](/projects/penny/v3/).*

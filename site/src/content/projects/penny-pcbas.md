---
title: "Penny electronics"
---

<link rel="stylesheet" href="/projects/penny.css">

Penny's circuit boards, from the one running the robot today back to the first. The current control board reads the rider's feet, the radio and a motion sensor, and commands all eight motors.

## The control board (running on the robot)

Point at or tap a highlighted block to see what it does.

<div class="hh-inter" id="rcb3-explorer">
  <div class="hh-board-stage">
    <img src="/projects/img/pcba-gen3-rcb3-map.jpg" alt="Top-down render of the Penny v4 RCB3-CR control board" loading="eager" />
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
      <button type="button" class="hh-spot" style="left:90%;top:46%;width:9%;height:10%" data-id="estop" aria-label="Wired stop input"></button>
      <button type="button" class="hh-spot" style="left:33%;top:51%;width:40%;height:9%" data-id="adc" aria-label="Throttle and Aux Sensor Ports"></button>
      <button type="button" class="hh-spot" style="left:25%;top:1%;width:28%;height:14%" data-id="usbsd" aria-label="USB-C and microSD Recorder"></button>
      <button type="button" class="hh-spot" style="left:30%;top:14%;width:9%;height:12%" data-id="swd" aria-label="SWD Debug Header"></button>
    </div>
  </div>
  <div class="hh-readout" id="rcb3-readout" aria-live="polite">
    <div class="hh-readout-head">
      <strong id="rcb3-title">STM32H723ZGT6 Microcontroller</strong>
      <span class="hh-badge" id="rcb3-ref">U201 · LQFP-144 · 520 MHz</span>
    </div>
    <p id="rcb3-desc">The robot's brain. It reads the foot sensors 1,000 times a second and updates all eight motors 500 times a second, and it runs the main safety checks. It replaced two separate Teensy boards.</p>
  </div>
  <div class="hh-pills" id="rcb3-pills">
    <button type="button" class="active" data-id="mcu">Processor</button>
    <button type="button" data-id="ina">Sensor amplifiers</button>
    <button type="button" data-id="lc">Foot sensor plugs</button>
    <button type="button" data-id="can">Motor data lines</button>
    <button type="button" data-id="esp">Wi-Fi</button>
    <button type="button" data-id="imu">Motion sensor</button>
    <button type="button" data-id="batt">Battery and fuse</button>
    <button type="button" data-id="pwr">Power supplies</button>
    <button type="button" data-id="sbus">Radio receiver</button>
    <button type="button" data-id="estop">Stop input</button>
    <button type="button" data-id="adc">Spare inputs</button>
    <button type="button" data-id="usbsd">USB and memory card</button>
    <button type="button" data-id="swd">Debugger</button>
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
.hh-inter { max-width: 1500px; }
@media (min-width: 1100px) { .hh-inter { display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); grid-template-rows: auto 1fr; gap: 0 18px; } .hh-board-stage { grid-row: 1 / 3; } .hh-readout { margin-top: 0; min-height: 150px; } .hh-pills { align-content: start; } }
.hh-grid-2 { max-width: 1300px; }
</style>

<script>
(function() {
  const DATA = {
    mcu:   { t: "STM32H723ZGT6 Microcontroller", r: "U201 · LQFP-144 · 520 MHz", d: "The robot's brain. It reads the foot sensors 1,000 times a second and updates all eight motors 500 times a second, and it runs the main safety checks. It replaced two separate Teensy boards." },
    ina:   { t: "8× TI INA122P Load-Cell Amplifiers", r: "U410–U480 · Gain 430.5", d: "A load cell's signal is only a few thousandths of a volt. These make it about 430 times bigger so the processor can measure it. They sit in sockets, so one can be swapped by hand." },
    lc:    { t: "8× Footpad Load-Cell Ports (LC0–LC7)", r: "J410–J480 · 5-pin JST-GH", d: "One plug for each sensor under the foot pads, four per foot. Each carries power, ground, a cable shield and the two signal wires." },
    can:   { t: "3× CAN-FD Motor Buses", r: "U310–U330 · TCAN1044AV · 1 Mbps", d: "The data lines to the motor controllers. Four motors share the front line and four the back, because one line can't carry all eight fast enough. The third is a spare for the power board." },
    esp:   { t: "ESP32-C6-MINI-1 Telemetry Radio", r: "U621 · Wi-Fi 6 · USART1", d: "Sends live readings to the dashboard over Wi-Fi: foot forces, motor torque and temperature, battery voltage. New firmware can be loaded through it too." },
    imu:   { t: "LSM6DSV16X 6-Axis IMU", r: "U661 · SPI4", d: "The motion sensor. It measures turning and acceleration, so Penny can hold a direction in remote-control mode. Doing the same while riding is built but switched off." },
    batt:  { t: "Battery Power Input & Fuse", r: "J101 XT30 · F101 3 A / 58 V", d: "Takes 36 to 50.4 V straight from the battery through a replaceable car-type fuse. A diode guards against plugging the battery in backward." },
    pwr:   { t: "Multi-Rail Power Tree", r: "U101 LM5013 · U102 AP63203 · U104 LP5907", d: "Turns battery voltage into 5 V for the radio receiver, 3.3 V for the processor and Wi-Fi, and an extra-quiet 2.5 V for measuring the foot sensors." },
    sbus:  { t: "SBUS RC Receiver Port", r: "J701 · 100 kbaud Inverted UART", d: "Listens to the rider's handheld transmitter: the hold-to-ride switch, the stop switch, the ride mode, and the stick and knobs that set the feel." },
    estop: { t: "Wired stop input", r: "J702 · Active-High RUN", d: "A wired loop that stops the robot if it opens. No button is fitted yet, so a plug keeps the loop closed. The processor reads it, so this is still a software stop." },
    adc:   { t: "Throttle & Auxiliary Analog Ports", r: "J510–J540 · ADC3", d: "Four spare inputs for a hand throttle or extra sensors." },
    usbsd: { t: "USB-C & microSD Flight Recorder", r: "J641 USB-C · J651 4-bit SDMMC", d: "USB-C loads firmware. The memory card records every ride 500 times a second, even out of Wi-Fi range." },
    swd:   { t: "STDC14 SWD Debug Header", r: "J201 · ARM SWD + UART", d: "A plug for a debugger, to pause the processor and look inside, or to rescue a board that won't start." }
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

*115 × 108 mm, 6 layers, designed for Penny. A board house fitted most parts in late 2026; the last 20 go on by hand.*

## The power board (designed, not ordered)

Today the battery reaches the motors through a hand-wired switch box. This board, called PMB1, will replace it. It has been simulated and reviewed but not built, so nothing here has been tested on hardware.

<div class="hh-grid-2">
  <div class="hh-card">
    <img src="/projects/img/pcba-gen4-pmb1.jpg" alt="3D render of the power board, with the fuse on the left, motor outputs along the top and the brake resistor in the middle" loading="lazy" />
    <p>The board, 175 × 124 mm. Left: battery plug and fuse. Top: eight motor outputs. Middle: the resistor that takes braking energy.</p>
  </div>
  <div class="hh-card">
    <img src="/projects/img/pcba-gen4-pmb1-housing.jpg" alt="CAD render of the power board in its housing, on a finned heatsink, with a mount above that holds the power button" loading="lazy" />
    <p>In its housing, on a heatsink. The round part holds the power button in the middle of the deck.</p>
  </div>
</div>

- **Soaks up braking energy.** When you slow down, the motors push power back toward the battery. If a full battery can't take it, the voltage climbs, and above 54 V it can kill a motor controller. The board turns the extra into heat first, starting at 51.5 V.
- **Cuts the motors on its own.** The kill lever on the radio will reach this board directly. A simple circuit opens the main switch, with no software involved, while the control board stays on.
- **Starts gently.** It fills the motor controllers' capacitors slowly before switching fully on, to prevent a spark at power-up. Plugging a motor into a live board could still spark.
- **Keeps a record.** Its own processor measures current, counts battery charge and saves what happened around a fault.

## Four generations

| | Used on | What changed |
|---|---|---|
| **1** · 2017–2023 | [v2](/projects/penny/v2/), [v3](/projects/penny/v3/) | An Arduino Due with add-on boards stacked on top. The hand-made wiring kept shaking loose. |
| **2** · 2024–2025 | early [v4](/projects/penny/hardware/) | One board built around a Teensy 4.1, plus a small board in each corner. It needed a second Teensy to reach all eight motors. |
| **3** · 2026 | [v4](/projects/penny/hardware/) today | One board does everything: the control board above. |
| **4** · in design | v4 next | The power board above. |

### Generation 1: stacked add-on boards

v2 and v3 used an Arduino Due with a custom board on top, plus store-bought amplifier boards for the load cells, joined by hand-soldered wires.

<div class="hh-grid-2">
  <div class="hh-card">
    <img src="/projects/img/pcba-gen1-due-shield.jpg" alt="Routing layout of the Gen 1 Arduino Due Shield V1" loading="lazy" />
    <p>The custom board's wiring. It held the motion sensor and the motor controller plugs.</p>
  </div>
  <div class="hh-card">
    <img src="/projects/img/pcba-gen1-loadcell-shield.jpg" alt="Photo of the RobotShop 2-channel load cell amplifier shield with hand-soldered blue wires" loading="lazy" />
    <p>A store-bought two-channel load-cell amplifier, with hand-soldered wires.</p>
  </div>
</div>

### Generation 2: one main board, four corner boards

The first v4 boards moved the amplifiers and power supply onto one board around a Teensy 4.1. A small board in each corner gathered the sensor and data wires.

<div class="hh-grid-2">
  <div class="hh-card">
    <img src="/projects/img/pcba-gen2-teensy-main.jpg" alt="3D render of the 2024 Teensy 4.1 Swerve V4 Main Board" loading="lazy" />
    <p>Main board, August 2024.</p>
  </div>
  <div class="hh-card">
    <img src="/projects/img/pcba-gen2-junction.jpg" alt="3D render of the 2024 Swerve V4 corner junction board" loading="lazy" />
    <p>Corner board, May 2024.</p>
  </div>
</div>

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

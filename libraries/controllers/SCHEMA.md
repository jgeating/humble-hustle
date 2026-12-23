# Motor controllers: record format

Made from `../common/template` on 2026-12-23. Drop envelope, sourcing rules, shared flags, coverage and tiers:
`../common/SCHEMA_COMMON.md`. This file holds only the scope and this library's fields. Metric only.

## Scope (owner, 2026-12-23: only controllers marketed for robotics, or that would do well in it)

In: drives for brushless motors that close a current (torque) loop and take torque, speed or position commands over a data
bus: compact FOC drives (moteus, ODrive, Tinymovr, VESC family), panel and board-mount servo drives small enough for a
robot (Elmo, Maxon, Copley, Novanta/Ingenia, Synapticon, Advanced Motion Controls ...), multi-axis robot drives, drives for
mobile robot wheels, open designs. Brushed-motor drives only when they are made for mobile robots.
Out: hobby drone and car ESCs without torque control, mains-powered cabinet drives, plain stepper drivers, bare gate-driver
chips, evaluation boards for chips, controllers built for school competitions, scooter and e-bike throttle boxes without a
data bus, drives sold only inside an actuator.

One record per variant that changes a number (voltage or current version). Connector, firmware and housing options are not
records unless size, weight or current changes.

## One record (JSON; synthetic example)

```json
{"id": "examplemaker_d1", "vendor": "ExampleMaker", "name": "D1", "family": "D", "country": "US",
 "category": "compact_foc", "form": "open_board", "n_axes": 1, "availability": "for_sale",
 "V_min": 10, "V_max": 54, "I_cont_A": 20, "I_peak_A": 100, "I_basis": "peak", "I_cont_condition": "bare board, still air, 25 °C", "I_cont_cooled_A": 45, "P_cont_W": 900,
 "pwm_kHz": 40, "current_loop_kHz": 30, "current_bandwidth_kHz": 2, "position_loop_kHz": 5,
 "bus": ["CAN FD"], "protocol": "own, open", "encoder_onboard": "magnetic, 14 bit", "encoder_inputs": ["SPI", "ABI", "Hall", "BiSS-C"], "n_encoders": 2,
 "motor_types": ["PMSM"], "modes": ["torque", "velocity", "position", "impedance"], "sensorless": false, "motor_temp_input": true,
 "brake_output": false, "regen": "brake resistor output", "safety": "STO SIL3", "auto_tune": true,
 "open_firmware": true, "open_hardware": false, "software": "Python, C++, ROS 2",
 "size_x_mm": 46, "size_y_mm": 53, "size_z_mm": 8, "mass_g": 15, "temp_max_C": 85, "ip": null,
 "price_usd": 99, "price_route": "card", "price_date": "2026-12-23",
 "images": [{"url": "https://...", "page": "https://...", "kind": "product"}],
 "sources": [{"url": "https://...", "kind": "datasheet", "accessed": "2026-12-23"}],
 "field_src": {"I_cont_A": 0}, "flags": [], "notes": ""}
```

## Fields (fill every number published; null beats a guess)

| Group | Fields |
|---|---|
| Kind | `category`: `compact_foc` (small board or module aimed at robot joints), `servo_drive` (industrial servo drive, module or panel), `vesc` (VESC firmware), `mobile_base` (made for robot wheels and vehicles), `multi_axis` (two or more motors on one board, robot arms and hands), `unknown` |
| | `form`: `open_board`, `cased`, `plug_in` (soldered or socketed on your board), `ring` (mounts on the motor's back); `n_axes`; `availability`: `for_sale`, `preorder`, `announced`, `discontinued` |
| Power | `V_min`, `V_max` (highest working bus voltage, not absolute maximum), `I_cont_A` and `I_peak_A` per motor phase, `I_basis`: `peak` (of the sine), `rms`, `dc`, or null when not stated, `I_cont_condition` (cooling and air temperature the figure needs), `I_cont_cooled_A` (with the maker's heatsink or plate, when given apart), `P_cont_W` |
| Control | `pwm_kHz`, `current_loop_kHz` (update rate), `current_bandwidth_kHz`, `position_loop_kHz`, `modes`, `motor_types` (`PMSM`, `brushed`, `stepper`, `induction`, `voice_coil`), `sensorless`, `auto_tune` |
| Feedback | `encoder_onboard` (text), `encoder_inputs` (list), `n_encoders` (how many at once: motor and output), `motor_temp_input` |
| Data | `bus` (list: `CAN`, `CAN FD`, `EtherCAT`, `RS-485`, `UART`, `USB`, `Ethernet`, `SPI`, `PWM`, `step/dir`, `analog`, `EtherNet/IP`, `PROFINET`), `protocol` (CANopen, own ...) |
| Safety | `safety` (STO and its rating), `brake_output` (holding brake), `regen` (text) |
| Openness | `open_firmware`, `open_hardware`, `software` |
| Body | `size_x_mm`, `size_y_mm`, `size_z_mm`, `mass_g`, `temp_max_C`, `ip` |
| Commercial | `price_usd` for one (`price_route` `card` / `rfq` / `distributor`), `price_orig`, `price_currency_orig`, `price_date` |

`dc` and unstated currents are not converted. An independent test (thermal current, torque ripple) goes in `specs_extra`.

## Derived (computed by the builder, never entered)

| Quantity | Formula |
|---|---|
| `I_cont_pk_A`, `I_peak_pk_A` | the currents as peak of the sine: rms × 1.414, `peak` as given, unstated left out |
| `volume_cm3` | size_x × size_y × size_z |
| `A_per_cm3` | I_cont_A / volume_cm3 |
| `usd_per_A` | price_usd / I_cont_A |

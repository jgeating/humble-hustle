# Flying machines: record format

Public since 2026-12-27 (owner). Drop envelope and sourcing: `../common/SCHEMA_COMMON.md`. Metric only. Began the same day as the ornithopter library and took it in.

## Scope

In: light devices that carry **one** person through the air (hang gliders, paragliders, their powered versions, single-seat
ultralights, one-seat multirotors, jet suits, one-seat gyroplanes, human-powered aircraft), and every ornithopter, also the
unmanned ones, which the page hides until asked. Out: conventional helicopters and aeroplanes, air taxis for two or more people,
birds and insects themselves, flapping rigs never meant to fly.

## Fields

| Group | Fields |
|---|---|
| Kind | `kind`: `ornithopter`, `hang_glider`, `paraglider`, `powered_hang_glider` (trike or powered harness), `paramotor`, `ultralight` (fixed wing, one seat), `gyroplane`, `multirotor`, `jet_suit`, `human_powered`, `other`. A drop without one is an ornithopter |
| | `category` (size class): `manned`; ornithopters without a pilot: `large_uav` (2 m span or more), `bird` (0.5 to 2 m), `small` (0.1 to 0.5 m), `insect` (under 0.1 m) |
| | `drive`: `none` (glides), `human`, `engine`, `electric`, `jet`, `rubber`, `pneumatic`, `other` |
| Did it fly | `flight`: `sustained` (on its own after launch), `assisted` (jet, tow or glide helped), `hop`, `not_flown`, `claimed` (not confirmed by anyone else), `unknown`; `launch` (text) |
| | `status`: `one_off`, `for_sale`, `open_design`, `discontinued`, `research`, `in_development` |
| Size | `span_mm` (wingspan; overall width of a multirotor), `length_mm`, `height_mm`, `wing_area_m2`, `n_wings`, `n_rotors`, `rotor_diameter_mm` |
| Mass | `mass_kg` (all-up flying mass, pilot in), `empty_mass_kg`, `max_takeoff_kg`, `payload_kg` (heaviest pilot) |
| Power | `power_W` (peak), `battery_Wh`, `fuel_l`, `thrust_N` |
| Flight | `speed_mps` (cruise), `speed_max_mps`, `stall_mps`, `glide_ratio`, `sink_mps`, `endurance_s`, `range_m` (as rated), `distance_m` (longest flight known), `year` (first flight, or first shown) |
| Flapping | `flap_hz`, `flap_angle_deg` (whole stroke), `mechanism`, `wing`, `control` (text) |
| Commercial | `seats`, `licence` (text), `price_usd`, `price_route`, `price_date` |

`notes` are read by visitors: plain sentences about the machine. Remarks on filling the record go in `work_notes`.

## Derived (computed by the builder)

| Quantity | Formula |
|---|---|
| `wing_loading_Nm2` | mass × 9.81 / wing_area_m2 |
| `disk_loading_Nm2` | mass × 9.81 / total rotor area (multirotors with published rotor size) |
| `aspect_ratio` | span² / wing area (one pair of wings only) |
| `power_per_kg` | power_W / mass |
| `strouhal` | flap_hz × tip travel / speed_mps, tip travel = span × sin(flap_angle / 2). Birds cruise at about 0.2 to 0.4 |

`mass` here is `mass_kg`, else `max_takeoff_kg`.

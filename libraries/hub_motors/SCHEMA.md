# Hub motors: record format

Made from `../common/template` on 2026-12-23. Drop envelope, sourcing rules, shared flags, coverage and tiers:
`../common/SCHEMA_COMMON.md`. This file holds only the scope and this library's fields. Metric unless the name says inches.

## Scope (owner, 2026-12-23)

In: electric motors that ARE the wheel, for robots, scooters and other small vehicles, with a tire of **10 inch nominal
outer diameter at most** (one sold as 10 inch that measures up to 10.6 is in). High torque and a good way out for the
heat come first. Priority: 1. air-filled tires, 2. hub motors sold bare that take such a tire, 3. solid tires (far lower).
Direct drive and geared hubs are both in: `drive` says which, `ratio` gives the reduction. The page filters on `drive` (the Gearing filter), so set it on every record; `unknown` only when no source says.
Out: 11 inch and larger wheels, bicycle hubs for spokes, skateboard hubs under 80 mm, frameless kits (`../motors/`),
ordinary motors that a wheel bolts to (`../actuators/`), whole drive modules with steering.
Wheel drives with the gears inside the wheel and the motor beside it are in, flagged `motor_beside_wheel` (2026-12-25).

One record per winding or variant that changes a number (48 V and 60 V windings, single and dual shaft, tubeless and solid
tire when weight or size differs). Colours are not records.

## One record (JSON; synthetic example)

```json
{"id": "examplemaker_hd10_48v", "vendor": "ExampleMaker", "name": "HD10 48V 1000W", "family": "HD10", "country": "CN",
 "category": "pneumatic", "tire": "10x3.0 tubeless", "drive": "direct", "ratio": 1, "made_for": "scooter", "mount": "double_sided",
 "nominal_in": 10, "OD_mm": 255, "motor_OD_mm": 178, "width_mm": 80, "stator_width_mm": 35, "stator_OD_mm": 140, "rim_in": 6,
 "axle_mm": 14, "axle": "M14 ends, 10 mm across flats", "axle_width_mm": 135,
 "V_nom": 48, "P_rated_W": 1000, "P_peak_W": 2400, "T_rated_Nm": 15, "T_peak_Nm": 45, "rpm_rated": 600, "rpm_noload": 750, "I_rated_A": 22, "I_peak_A": 60,
 "KV": 15.6, "Kt_Nm_A": null, "Kt_basis": null, "R_ll_mohm": 120, "L_ll_uH": 210, "pole_pairs": 15, "slots": 27, "efficiency_pct": 86,
 "sensor": "Hall", "temp_sensor": "NTC 10k in the winding", "cooling": "aluminium stator hub, vented side covers", "heat_path": ["aluminium_hub"], "lamination_mm": 0.35,
 "phase_wire_mm2": 4, "ip": "IP54", "brake": "disc mount", "load_kg": 120, "mass_kg": 5.4, "mass_with_tire": true,
 "price_usd": 160, "price_route": "card", "price_date": "2026-12-23", "moq": 1,
 "images": [{"url": "https://...", "page": "https://...", "kind": "product"}],
 "drawings": [{"url": "https://...", "kind": "drawing"}],
 "sources": [{"url": "https://...", "kind": "product", "accessed": "2026-12-23"}],
 "field_src": {"T_rated_Nm": 0}, "flags": [], "notes": ""}
```

## Fields (fill every number published; null beats a guess)

| Group | Fields |
|---|---|
| Kind | `category`: `pneumatic` (air-filled, tubed or tubeless), `bare` (takes a separate tire up to 10 inch), `larger_tire` (sold with an 11.5 inch tire on a rim that also exists for 10 inch ones), `solid` (rubber, honeycomb, polyurethane), `unknown` |
| | `drive`: `direct` / `geared`, `ratio` (1 for direct; the maker's number for geared), `tire` (text: size and type), `made_for`: `scooter`, `robot`, `industrial`, `mobility`, `other` |
| | `mount`: `single_sided` (axle on one side only, as a caster or swerve fork needs), `double_sided` (an axle end on each side) |
| Size | `nominal_in`, `OD_mm` (over the tire), `motor_OD_mm` (motor shell), `width_mm` (tire or wheel, widest), `stator_width_mm` (magnet or stack length: what sellers call "magnet height" 27H, 30H, 35H), `stator_OD_mm`, `rim_in`, `axle_mm`, `axle` (text), `axle_width_mm` (axle end to end) |
| Torque and speed | `T_rated_Nm`, `T_peak_Nm` (at the wheel), `rpm_rated`, `rpm_noload`, `P_rated_W`, `P_peak_W`, `V_nom`, `I_rated_A`, `I_peak_A`, `efficiency_pct` (best stated) |
| Motor constants | `KV` (rpm/V at the wheel), `Kt_Nm_A` with `Kt_basis`: `dc` (per battery or six-step amp, 9.55/KV), `peak` (per peak phase amp), `rms` (per rms phase amp), or null when not stated; `R_ll_mohm` and `L_ll_uH` phase to phase (a per-phase value is doubled for a star winding, say so in `flags`: `from_phase_value`), `pole_pairs`, `slots` |
| Heat | `cooling` (text, what the source says), `heat_path`: a list from `aluminium_hub` (stator pressed on an aluminium carrier), `finned`, `vented`, `ferrofluid` (Statorade or similar, filled or offered), `liquid`, `hollow_axle`, `potted`; `temp_sensor` (text), `lamination_mm`, `phase_wire_mm2` (thicker leads carry more current) |
| Other | `sensor` (Hall, magnetic encoder, bits), `ip`, `brake`, `load_kg`, `mass_kg` and `mass_with_tire` |
| Commercial | `price_usd` for ONE motor (`price_route` `card` / `rfq` / `distributor`), `price_orig`, `price_currency_orig`, `price_date`, `moq` |

Never work torque out from watts. A dynamometer or teardown result by an independent tester (measured torque, resistance,
winding temperature after a run) goes in `specs_extra`: `[{"key": "stall_heat", "value": 90, "unit": "C", "basis": "20 N·m, 5 min", "src": 1}]`,
and a measured KV, resistance or weight may fill its own field with the source `kind` `review`.
Rotor inertia: `{"key": "rotor_inertia", "unit": "kg·m²"}`; write "motor shaft" in the basis when it is before a gear, and the builder
multiplies by the ratio squared. A figure with wheel and tire says "wheel and tire included" and is shown apart from the rotors'.

## Derived (computed by the builder, never entered)

| Quantity | Formula |
|---|---|
| `Km` | motor constant, N·m/√W at the wheel: 9.55 / (KV √R) with R phase to phase; from `Kt_Nm_A` when its basis is stated |
| `Km_per_kg` | Km / mass_kg |
| `heat_10Nm_W` | (10 / Km)²: watts of copper heat, cold, to hold 10 N·m |
| `Nm_per_kg` | T_peak_Nm / mass_kg |
| `push_N` | T_peak_Nm / tire radius |

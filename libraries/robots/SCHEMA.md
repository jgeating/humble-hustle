# robot systems: record format

Made from `../common/template` on 2026-12-22. Drop envelope, sourcing rules, shared flags, coverage and tiers:
`../common/SCHEMA_COMMON.md`. This file holds only the scope and this library's fields. Metric only.

## Scope and the line with the other libraries (owner, 2026-12-22)

**In: a complete robot that moves itself and has at least one arm.** Humanoids on legs or wheels, wheeled or tracked
bases with one or more arms, legged robots with an arm, and mobile teleoperation robots (Mobile ALOHA and its
descendants). Sold products first; published open designs and announced robots too, with `availability` saying which.

**One product lives in one library only.** The test is one question: *can it drive or walk around by itself, as sold?*

| Product | Goes to |
|---|---|
| Drives or walks, and has an arm | here |
| Bolted or clamped down, however many arms (YuMi, dual-arm cells, stationary ALOHA, a torso on a fixed stand) | `arms` |
| An arm sold on its own, even when a robot here is built from it (PiPER, Galaxea A1X, Unitree D1) | `arms`; the robot links to it with `related` |
| An arm that is only sold as part of a robot (Stretch, TIAGo, Unitree G1) | no arm record: its reach, payload and joints go in the robot's record here |
| Leader arms, gloves and other devices without a robot attached | `collectors` |
| A mobile base or legged robot with no arm | out |

`moved.json` lists the records that left `arms` and `collectors` under this rule. Those builders leave them out, links to
them lead here, and this builder stops if a product is in both places.

## One record (JSON; synthetic example)

```json
{"id": "examplemaker_mover_2", "vendor": "ExampleMaker", "name": "Mover 2", "family": "Mover", "country": "DE",
 "category": "wheeled_arm", "base_type": "omnidirectional wheels", "availability": "for_sale",
 "height_mm": 1500, "width_mm": 600, "length_mm": 650, "mass_kg": 90,
 "n_arms": 2, "arm_dof": 7, "dof": 20, "hand_dof": 1, "hand": "parallel gripper",
 "reach_mm": 800, "payload_kg": 3, "payload_total_kg": 6, "reach_height_mm": 1900,
 "speed_mps": 1.5, "battery_Wh": 960, "runtime_h": 4,
 "compute": "Jetson AGX Orin", "sensors": "RGB-D head, 2 wrist cameras, lidar", "interfaces": "ROS 2, Python SDK", "open_source": false,
 "price_usd": 60000, "price_route": "rfq", "price_date": "2026-12-22",
 "images": [{"url": "https://...", "page": "https://...", "kind": "product"}],
 "related": [{"lib": "arms", "vendor": "ExampleArms", "name": "A7", "kind": "includes", "note": "Two A7 arms.", "source": "https://..."}],
 "sources": [{"url": "https://...", "kind": "datasheet", "accessed": "2026-12-22"}],
 "field_src": {"mass_kg": 0, "height_mm": 0}, "flags": [], "notes": ""}
```

## Fields (fill every number the maker publishes; null beats a guess)

| Group | Fields |
|---|---|
| Kind | `category`: `humanoid_legs`, `humanoid_wheels` (human-like upper body, usually two arms and a head, on a wheeled base), `wheeled_arm` (a wheeled or tracked base with one or more arms and no human-like body), `legged_arm` (four or more legs plus an arm), `other` |
| | `availability`: `for_sale` (anyone can order or ask for a quote), `preorder`, `pilot` (only to chosen customers), `announced` (shown, not sold), `open_design` (build it yourself), `discontinued` |
| Body | `height_mm` (standing), `width_mm`, `length_mm` (the base's footprint for wheeled robots), `mass_kg` (whole robot, battery in) |
| Arms | `n_arms`, `arm_dof` (joints per arm, no hand), `reach_mm` (one arm, shoulder to wrist or flange; say which in notes), `payload_kg` (rated, ONE arm; a two-arm total goes in `payload_total_kg`; flag `payload_is_maximum` when only a maximum is given), `reach_height_mm` (highest point the hand reaches) |
| Hands | `hand` (text), `hand_dof` (actuated joints, one hand) |
| Whole robot | `dof` (all actuated joints without the hands; wheels do not count; flag `dof_includes_hands` if the maker counts them in) |
| Moving | `base_type` (text), `speed_mps` (top speed) |
| Power | `battery_Wh`, `runtime_h` (as the maker states it) |
| Brains | `compute`, `sensors`, `interfaces` |
| Commercial | `price_usd`, `price_route` (`card` / `rfq` / `distributor` / `diy` for a bill of materials), `price_orig`, `price_currency_orig`, `price_date` |

Pictures are a key field: `images`, 1-4 direct URLs of the robot from the maker's own page, the highest resolution
offered (never logos, banners or stock photos). Versions of one robot (EDU, Pro) are separate records only when a
number or the price differs. Links (`related`): format in `../grippers/SCHEMA.md`, "Links to other libraries".

## Derived (computed by the builder, never entered)

| Quantity | Formula |
|---|---|
| `payload_to_mass` | payload_kg × n_arms / mass_kg (or payload_total_kg / mass_kg when given) |
| `avg_power_W` | battery_Wh / runtime_h: the average draw the maker's own figures imply |
| `usd_per_dof` | price_usd / dof |

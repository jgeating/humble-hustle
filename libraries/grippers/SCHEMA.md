# robot grippers: record format

Made from `../common/template` on 2026-12-17. Drop envelope, sourcing rules, shared flags, coverage and tiers:
`../common/SCHEMA_COMMON.md`. This file holds only the scope and this library's fields. Metric only.

## Scope

In (owner, 2026-12-21): grippers for robot learning and research. First dexterous hands (five-finger, and three- or
four-finger hands with independently moving fingers), then research-grade parallel jaws used in learning labs (Franka
Hand, Robotiq 2F and Hand-E, Weiss WSG, UMI, ALOHA and xArm grippers), adaptive and soft grippers, and open or hobby
kits. Conventional pick-and-place grippers (industrial electric and pneumatic jaws, vacuum, magnetic) stay in the data
but the page hides them until asked; do not spend searches growing them. Out: tool changers, suction cups sold alone,
cutting or welding tools (keep a borderline item with flag `out_of_scope:<why>`).

Pictures are a key field: every record should carry `images`, 1-4 direct URLs of the product from the maker's own page
or store, the highest resolution offered (never logos, banners or stock photos).

## One record (JSON; synthetic example)

```json
{"id": "examplemaker_eg2_50", "vendor": "ExampleMaker", "name": "EG2-50", "family": "EG2", "country": "DE",
 "category": "parallel_electric",    // CATEGORIES in build_grippers.py
 "n_fingers": 2, "dof": 1, "stroke_mm": 50, "grip_force_N": 60, "grip_force_peak_N": 140, "payload_kg": 1.5,
 "mass_kg": 0.65, "closing_time_s": 0.4, "repeatability_mm": 0.02, "voltage_V": 24,
 "comm": "Modbus RTU, EtherCAT", "interface": "ISO 9409-1-50-4-M6", "sensing": "finger position, grip detect",
 "ip_rating": "IP54", "open_source": false,
 "price_usd": null, "price_route": "rfq",
 "related": [{"lib": "arms", "vendor": "ExampleArms", "name": "Cobot 5", "kind": "pairs_with", "note": "Sold as a kit with the Cobot 5.", "source": "https://..."}],
 "sources": [{"url": "https://...", "kind": "datasheet", "accessed": "2026-12-17"}],
 "field_src": {"stroke_mm": 0, "grip_force_N": 0, "mass_kg": 0}, "flags": [], "notes": ""}
```

## Fields (fill every number the maker publishes; null beats a guess)

| Group | Fields |
|---|---|
| Kind | `category`: `parallel_electric`, `parallel_pneumatic`, `adaptive`, `dexterous_hand`, `vacuum`, `magnetic`, `soft`, `other`; `n_fingers`, `dof` (actuated joints = motors), `joints` (all joints, coupled and passive included), `thumb_opposable`, `use` (`research`, `hobby`, `industrial`; the builder works it out when left out) |
| Learning | `tactile` (true when touch sensing is sold with it), `backdrivable` (only when stated) |
| Grasp | `stroke_mm` (total, both jaws), `grip_force_N` (continuous, the maker's headline figure: per jaw where the maker rates it so, as Robotiq does; a total across the jaws goes in `notes`), `grip_force_peak_N`, `payload_kg` (maker's rated), `closing_time_s` |
| Body | `mass_kg`, `repeatability_mm`, `ip_rating` |
| Power, control | `voltage_V`, `comm` (buses), `interface` (mount flange, e.g. ISO 9409), `sensing` (force, tactile, position) |
| Openness | `open_source` (true when the CAD and firmware are published) |
| Links | `related`: other library records this gripper is made for, sold with, or built from (below) |
| Commercial | `price_usd`, `price_route` (`card` / `rfq` / `distributor`), `price_orig`, `price_currency_orig`, `price_date` |

## Links to other libraries (`related`)

Each entry: `lib` (`arms`, `actuators`, `motors`, `grippers`, `collectors`), the target's `id` if you know it from
that library's `data/registry.json`, else its `vendor` and `name`; `kind` read from this record to the target:
`uses` (built from it), `includes` (it is part of this one), `pairs_with` (made for, or sold with); a one-sentence
`note` about the parts; the `source` URL that says so. Only links a source states.

## Derived (computed by the builder, never entered)

| Quantity | Formula |
|---|---|
| `force_per_kg` | grip_force_N / mass_kg |
| `usd_per_kg` | price_usd / mass_kg |
| `human_like` (0-5) | 0 two jaws; 1 three fingers; 2 four; 3 five fingers under 6 actuated joints; 4 five fingers, 6-15; 5 five fingers, 16 or more; +1 for a stated opposable thumb on a three- or four-finger hand |
| `kind` (record) | five-finger hand, three- or four-finger hand, research parallel jaw, adaptive, soft, hobby, industrial (electric, pneumatic, other), vacuum, magnetic: from `category`, `n_fingers` and `use` |

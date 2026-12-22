# Robot arm library: record format

Owner request 2026-12-13: a sourced library of robot arms, built the same way as the actuator library
(`../actuators/`). Contributors write **drops** in this format; only `build_arms.py` merges them into
`data/arms.json`. Metric units only (mm, kg, deg/s, N·m, W, V).

## Scope

Serial robot arms sold or published as a complete arm (with or without its controller): industrial
6-axis and SCARA/4-axis, collaborative arms, research arms, open-source and hobby arms, humanoid arms
sold as a unit, and arms sold for mobile manipulators. Fixed dual-arm robots stay here. A robot that drives or walks
by itself, and an arm that is only sold as part of one, belongs in `../robots/` (owner, 2026-12-22: no product in both;
the rule and the test are in `../robots/SCHEMA.md`). Grippers alone, delta/parallel robots, gantries
and exoskeletons are out of scope (keep a delta if found, `category: "other"`, flag `out_of_scope:delta`).

## One record (JSON)

```json
{
  "id": "examplebot_eb6_900",                // vendor_model, lowercase, [a-z0-9_]
  "name": "EB6-900", "family": "EB",          // model exactly as the maker writes it; series name
  "vendor": "ExampleBot", "vendor_local": null, "country": "DE",
  "category": "cobot",                        // industrial | cobot | research | open_hobby | humanoid | mobile_manip | other
  "dof": 6, "kinematics": "6R",               // 6R | 7R | SCARA | 4R | 5R | other
  "reach_mm": 900, "payload_kg": 6, "repeatability_mm": 0.03, "mass_kg": 22,
  "tcp_speed_max_mps": 1.5,
  "joints": [                                 // per joint, as published; omit unknown keys
    {"j": 1, "range_deg": 360, "speed_dps": 180, "torque_Nm": null,
     "gear": "strain_wave",                   // planetary|cycloid|strain_wave|direct|belt|spur|worm|servo|other
     "actuator": "maker part or name", "actuator_vendor": null, "actuator_id": null}
  ],
  "controller": "EBC-1 cabinet",              // text: what it ships with
  "interfaces": ["ROS 2", "Python SDK", "EtherCAT"],   // free list: software + fieldbus
  "power_W": 350, "voltage_V": 48, "ip_rating": "IP54", "mount": "any",
  "open_source": "closed",                    // open_hw_sw | open_sw | open_hw | closed
  "license": null,
  "price_usd": 25000, "price_orig": 25000, "price_currency_orig": "USD",
  "price_route": "official_store",            // official_store|distributor|aliexpress|taobao|1688|rfq|kit_bom|forum_quote
  "price_date": "2026-12-13", "buy": "cc_direct", // cc_direct | cn_only | rfq | discontinued | diy_bom
  "sources": [{"url": "...", "kind": "datasheet|store|manual|paper|repo|forum|news", "accessed": "2026-12-13"}],
  "field_src": {"payload_kg": 0, "price_usd": 1},   // index into sources for each number
  "flags": [], "notes": ""
}
```

**Synthetic example**: the numbers above are made up to show the format.

## Field list (fill every number the maker publishes; null beats a guess)

| Group | Fields |
|---|---|
| Size, mass | `reach_mm` (maker's max reach, usually wrist-centre or flange; say which in `notes`), `mass_kg` (arm only, no controller), `controller_mass_kg`, `footprint_mm` |
| Load, accuracy | `payload_kg` (rated, full reach), `payload_max_kg` (reduced reach or wrist-down), `repeatability_mm` (ISO 9283 ±), `accuracy_mm` |

Payload rule (library agent, 2026-12-15, from the spot check): `payload_kg` is the rated payload when the maker prints one, the maximum goes in `payload_max_kg`. When only one number is printed, keep the maker's label. Flag `payload_is_maximum` only for SCARA, desktop and hobby arms, where the maximum runs 2–5 × the rated value. A picture shared by several models carries `image:series_level` (the builder flags any other shared picture `image:shared:<n>`).
| Speed | `tcp_speed_max_mps`, `joints[].speed_dps` (deg/s), `cycle_time_s` (Adept/standard cycle, if published) |
| Joints | `joints[]`: `j`, `range_deg`, `speed_dps`, `torque_Nm` (rated or peak, say which in `torque_basis`), `gear`, `ratio`, `actuator`, `actuator_vendor`, `actuator_id` |

Joint ranges (library agent, 2026-12-15, from the conflict review): `range_deg` is the joint's total travel: a maker's ±180° is filed as 360, ±360° as 720; a total printed by the maker (e.g. 340°) is copied as is. To correct joint values a review found wrong, `supersedes` takes `"joints"` (every value given), `"joints.<key>"` (that key on every joint given) or `"J<n>.<key>"`; the builder replaces per joint and keeps the rest.
| Electrical | `voltage_V`, `power_W` (typical), `power_max_W` |
| Environment | `ip_rating`, `temp_ambient_max_C`, `noise_dB` |
| Commercial | `price_usd`, `price_breaks`, `moq`, `lead_time_wk`, `warranty_months` |

Anything else with a number goes in `specs_extra`: `[{"key": "wrist_moment_J5", "value": 12, "unit": "N·m", "basis": "...", "src": 0}]`.

Rules (same as the actuator base): every number cites a source and access date; copy the maker's number and
convention, never "fix" it, put doubt in `flags`; `null` beats a guess; marketplace and forum numbers are allowed
but their source `kind` says so. Units: convert lb, in and in/s to metric only when the page gives imperial alone,
show the conversion in `notes`, and add flag `converted_units`. Prices: quantity 1, the currency as listed, converted
at the stated date (CNY ÷ 7.2, EUR × 1.08, JPY ÷ 150, GBP × 1.27 unless the drop says otherwise). For open-source
arms with only a bill of materials, `price_route: "kit_bom"`, `buy: "diy_bom"`, and say whose BOM total it is.

**Basis for each value**: `field_src` points at the source; when the value is read off a drawing, a video or a
table footnote, say so in `notes` or a flag (`from_drawing:reach_mm`).

## Actuator link

Where a joint uses an actuator that is in the actuator registry (`../actuators/data/registry.json`), give its
`actuator_id`, or `actuator_vendor` + `actuator` exactly as the registry writes vendor and name. The builder
checks the id, tries a name match otherwise, and records `actuator_link: {"id", "how": "drop_id|name_match"}`
per joint; an id that is not in the registry is flagged `actuator_ref_unknown:<id>`.

## Derived (computed by `build_arms.py`, never entered)

| Quantity | Formula | Why |
|---|---|---|
| Payload-to-mass | payload_kg / mass_kg | the headline arm efficiency number |
| Reach × payload | reach_m × payload_kg [kg·m] | moment the arm can hold at full reach, per unit g |
| Moment per arm kg | reach_m × payload_kg / mass_kg [m] | lever-arm efficiency |
| Cost per payload kg | price_usd / payload_kg [$/kg] | the owner's cost lens |
| Cost per kg·m | price_usd / (reach_m × payload_kg) | cost of capability |
| Max joint speed | max over joints[].speed_dps | quick read of arm speed |
| Sourceability 0–3 | as actuators: 3 card + price, 2 price but CN-only or BOM, 1 RFQ, 0 discontinued / no route | buyability |

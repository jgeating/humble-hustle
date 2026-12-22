# robot data collection devices: record format

Made from `../common/template` on 2026-12-17. Drop envelope, sourcing rules, shared flags, coverage and tiers:
`../common/SCHEMA_COMMON.md`. This file holds only the scope and this library's fields. Metric only.

## Scope

In: devices for recording human demonstrations or teleoperating a robot to collect training data: handheld
gripper rigs (UMI and its descendants), leader arms and puppet arms (GELLO, ALOHA leaders), exoskeletons and
wearable arms, data gloves and hand trackers, VR teleoperation kits sold for robots, motion-capture suits and camera
rigs sold for robot learning, as products or published open designs. Out: general VR headsets and mocap studios not
offered for robot data, mobile robots with arms even when sold for data collection (Mobile ALOHA and its descendants are
in `../robots/`), force-torque sensors sold alone (keep a borderline item with flag `out_of_scope:<why>`).

## One record (JSON; synthetic example)

```json
{"id": "examplelab_handrig_v2", "vendor": "ExampleLab", "name": "HandRig v2", "family": "HandRig", "country": "US",
 "category": "handheld_gripper",     // CATEGORIES in build_collectors.py
 "dof_captured": 7, "n_cameras": 1, "camera": "fisheye 2.7K", "rate_hz": 60, "latency_ms": null,
 "tracking": "visual-inertial SLAM", "sensors": "IMU, gripper width encoder", "mass_kg": 0.8,
 "output": "LeRobot dataset", "robots": "UR5e, Franka FR3", "open_source": true,
 "price_usd": 1200, "price_route": "card",
 "related": [{"lib": "grippers", "vendor": "ExampleMaker", "name": "EG2-50", "kind": "pairs_with", "note": "The rig's fingers match the robot-side gripper.", "source": "https://..."}],
 "sources": [{"url": "https://...", "kind": "product", "accessed": "2026-12-17"}],
 "field_src": {"n_cameras": 0, "rate_hz": 0, "mass_kg": 0, "price_usd": 0}, "flags": [], "notes": ""}
```

## Fields (fill every number the maker publishes; null beats a guess)

| Group | Fields |
|---|---|
| Kind | `category`: `handheld_gripper`, `leader_arm`, `exoskeleton`, `glove`, `vr_kit`, `mocap`, `camera_rig`, `other` |
| Capture | `dof_captured` (joints or degrees of freedom recorded), `n_cameras`, `camera` (text), `rate_hz`, `latency_ms` (teleop), `tracking` (text: SLAM, optical, IMU, joint encoders), `sensors` (text: force, tactile, IMU) |
| Body | `mass_kg` |
| Use | `output` (dataset format or software), `robots` (text: robots it drives or records for) |
| Openness | `open_source` (true when the CAD and code are published) |
| Links | `related`: the gripper it carries or mirrors, the arm it drives, the actuators its leader arm is built from (format in `../grippers/SCHEMA.md`, "Links to other libraries") |
| Commercial | `price_usd`, `price_route` (`card` / `rfq` / `distributor` / `diy` for a bill of materials), `price_orig`, `price_currency_orig`, `price_date` |

## Derived (computed by the builder, never entered)

| Quantity | Formula |
|---|---|
| `usd_per_dof` | price_usd / dof_captured |

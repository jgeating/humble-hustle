# Motors

Frameless and housed motors for robot joints, plotted with the same explorer as the actuators
(sizes, torque, motor constant Km, price). The page is the actuator explorer opened on motors only;
`build_motors.py` writes it.

A motor has a gear ratio of 1:1; anything geared is an actuator (owner 2026-12-18). Besides the motor base, the
page lists the 1:1 products the actuator sweeps found (housed direct-drive motors with or without a driver, a few
frameless kits): `actuators/direct.py` moves them here, drops any the motor base already has (same vendor and
model code), and marks them `from_actuators` with the category "Direct-drive (found by the actuator sweeps)".

Data: the Gemini motor base v3.1 (`actuators/drops/motors.json`), read as-is and labelled T5: not
re-verified against the makers yet. `actuators/build_actuators.py` reshapes it into
`actuators/data/motors_compact.json` (the pages read `explorer/motors.json` and `motors_detail/`) and derives Km, sourceability and the cross-checks. Field names follow
the actuator schema (`actuators/SCHEMA.md`) wherever the meaning is the same.

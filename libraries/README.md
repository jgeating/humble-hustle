# libraries/ — shared benchmark libraries and the status hub

Kept by the **library agent** ([`AGENT.md`](AGENT.md), session start: [`skills/library-start`](skills/library-start/SKILL.md)): it builds, checks, publishes and dispatches search briefs. Search agents write drops only, into their own `drops/<agent>/` folder. Health of every library: [`dashboard/`](dashboard/).

| Folder | What | Build |
|---|---|---|
| `actuators/` | COTS robot-joint actuators; page in `explorer/` | `python3 libraries/actuators/build_actuators.py` |
| `actuators/companies/` | who makes actuators: sales, customers, suppliers, factories, one file per company (started 2026-12-31); page `/libraries/actuator-companies/` | `python3 libraries/actuators/companies/build_companies.py` |
| `arms/` | robot arms | `python3 libraries/arms/build_arms.py` |
| `extrusions/` | closed aluminium profiles | `python3 libraries/extrusions/build_extrusions.py` |
| `common/` | shared pipeline, viewer, template for a new library | `python3 libraries/common/new_library.py <lib>` |
| `fans/` | cooling fans and blowers (started 2026-12-15) | `python3 libraries/fans/build_fans.py` |
| `grippers/` | robot grippers and hands (started 2026-12-17) | `python3 libraries/grippers/build_grippers.py` |
| `robots/` | robot systems: humanoids and mobile robots with arms, complete (started 2026-12-22); fixed arms are in `arms/` | `python3 libraries/robots/build_robots.py` |
| `collectors/` | robot data collection devices: handheld rigs, leader arms, gloves (started 2026-12-17) | `python3 libraries/collectors/build_collectors.py` |
| `common/relations.py` | links between libraries (arm → actuator, rig → gripper), run after the builds | `python3 libraries/common/relations.py` |
| `gearboxes/` | rotary transmissions (its page name since 2026-12-22): planetary, strain-wave, cycloidal and robotics reducers (started 2026-12-17) | `python3 libraries/gearboxes/build_gearboxes.py` |
| `printers/` | 3D printers: filament, resin, powder, metal (started 2026-12-23) | `python3 libraries/printers/build_printers.py` |
| `hub_motors/` | hub motors with tires up to 10 inch (started 2026-12-23) | `python3 libraries/hub_motors/build_hub_motors.py` |
| `controllers/` | motor controllers for robots (started 2026-12-23) | `python3 libraries/controllers/build_controllers.py` |
| `flying/` | flying machines: light ones that carry one person, and ornithopters (public since 2026-12-27) | `python3 libraries/flying/build_flying.py` |
| `bearings/` | bearings for robot joints: crossed roller, thin section, four-point, matched sets (started 2026-12-29) | `python3 libraries/bearings/build_bearings.py` |
| `test_data/` | parts we bought and measured ourselves, one report per unit, beside the data sheet (started 2026-12-30) | `python3 libraries/test_data/build_test_data.py` |
| `gears/` | bare gears and gearsets without a housing (started 2026-12-27) | `python3 libraries/gears/build_gears.py` |
| `tires/` | scooter tires up to 10 inch, tubeless first, solid last (started 2026-12-23) | `python3 libraries/tires/build_tires.py` |
| `encoders/` | position sensors: chips, bearingless kits, housed and linear encoders (started 2026-12-22) | `python3 libraries/encoders/build_encoders.py` |
| `linear_transmissions/` | ballscrews, planetary roller screws and >60% leadscrews (started 2026-12-17) | `python3 libraries/linear_transmissions/build_linear_transmissions.py` |
| `dashboard/` | health page for every library (records, agents, fill, coverage, gaps) | `python3 libraries/common/dashboard.py` |
| `status/` | agent-status data for the owner's dashboard | `python3 libraries/status/build_status.py` |

Drops (search results) stay in each contributor's own folder; the builders read them and never edit them:
`libraries/<lib>/drops/<agent>/` (claude, gemini, chatgpt); the actuator builder also reads the motor list
`libraries/actuators/drops/motors.json`.

Pages: the explorer copies of the data (`explorer/actuators.json`, `motors.json` + `motors_detail/`, `arms/explorer/arms.json`,
`extrusions/explorer/extrusions.json`) are built, not committed. Run `python3 libraries/common/publish.py` before
publishing or opening a page. `check_merge.py` refuses any changed file over 5 MiB unless `protocol/tools/large_files.txt` allows it.

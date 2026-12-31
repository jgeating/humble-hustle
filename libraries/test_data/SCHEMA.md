# Test Data: one `report.json`

| Field | What |
|---|---|
| `id` | the folder's name: `<maker>-<model>-<last 4 of the serial>` |
| `lib`, `part` | the library and record this unit is one of, e.g. `actuators`, `eyou_rp90l`; the build stops if it does not exist |
| `serial`, `short`, `serial_how` | the unit's own serial number, its last 4, and how to read it again |
| `version`, `bought`, `tested` | what was bought and when it was measured (ISO date) |
| `headline` | one or two plain sentences: what the test found |
| `key[]` | the five main numbers: `k` name, `m` measured, `d` data sheet or null, `v` verdict, `n` a short note |
| `table[]` | groups `g` with `rows`: name, data sheet (null = not given), measured, verdict, how it was measured |
| `charts` | title and text per chart; a chart shows when its CSV is there (`stiffness`, `backlash_bare`, `friction`, `thermal`, `ripple`, `impedance`) |
| `method`, `limits`, `not_tested`, `sources` | how, what to be careful with, what is missing, and where each data sheet value came from |

Verdicts: `match`, `edge` (at the limit), `over` (slightly over it), `differs`, `new` (not in the data sheet), `part` (partly tested), `none` (not measured).

A value the instrument did not measure says so: a motor's own torque reading is "reported", a setting is "read from the motor's settings". Every report says how torque was checked.

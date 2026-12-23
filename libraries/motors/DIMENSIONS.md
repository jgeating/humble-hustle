# Frameless motor dimensions and CAD: record format

A frameless motor is two loose parts, so its outline alone does not let anyone design around it. This drop kind adds
the mechanical interface to motors already in the library (owner, 2026-12-23). Drops: `drops/<agent>/*.json` in this
folder; `../actuators/motor_dims.py` puts them on the motors when `build_actuators.py` runs, and the motor page draws them to scale.
Envelope, sourcing and picture rules: `../common/SCHEMA_COMMON.md`. Millimetres and grams.

```json
{"drop": "claude_dims_x_20261223", "kind": "motor_dims", "author": "...", "date": "2026-12-23", "searched": [], "blocked": [], "leads": [],
 "records": [{
  "id": "examplemaker_fr70_10",                // the motor's id in ../explorer/motors.json, exactly
  "vendor": "ExampleMaker", "name": "FR70x10",
  "stator_OD_mm": 70, "stator_ID_mm": 42, "rotor_OD_mm": 41, "rotor_ID_mm": 30,
  "stator_L_mm": 21.7, "stack_L_mm": 10, "rotor_L_mm": 12, "winding_OD_mm": 67, "winding_ID_mm": 44,
  "air_gap_mm": 0.5, "axial_offset_mm": 1.2,
  "stator_mass_g": 190, "rotor_mass_g": 60, "rotor_inertia_kgm2": 3e-5,
  "stator_fit": "OD h7 (0/-0.030)", "rotor_fit": "ID H7 (+0.021/0)", "concentricity_mm": 0.05,
  "mounting": "stator bonded or clamped; rotor 8 x M3 on 35 mm", "leads": "3 x 18 AWG, 300 mm", "sensor": "Hall board, 120 degrees",
  "cad": [{"format": "step", "url": "https://.../fr70.stp", "page": "https://...", "access": "open", "covers": "stator and rotor"}],
  "drawing": [{"url": "https://.../fr70.pdf", "pdf_page": 7, "what": "dimensioned drawing"}],
  "sources": [{"url": "https://...", "kind": "datasheet", "accessed": "2026-12-23"}],
  "field_src": {"stator_OD_mm": 0, "stator_ID_mm": 0}, "flags": [], "work_notes": ""}]}
```

| Field | Meaning |
|---|---|
| `stator_OD_mm`, `stator_ID_mm` | the two diameters of the stator iron (or its ring), the outer one being the fit into the housing on an inner-rotor motor |
| `rotor_OD_mm`, `rotor_ID_mm` | over the magnets or their sleeve; the hub bore the shaft goes into. On an outer-rotor motor the rotor is the bigger ring |
| `stator_L_mm` | over everything: end windings, connection ring, potting. `stack_L_mm`: the iron only. `rotor_L_mm`: the rotor's full length |
| `winding_OD_mm`, `winding_ID_mm` | the envelope of the end windings, what the housing must clear |
| `air_gap_mm` | radial, only as the maker states it; the page works out the magnetic gap from the two diameters |
| `axial_offset_mm` | where the rotor sits against the stator, with the reference in `work_notes` |
| `cad[].access` | `open` (downloads with one click), `form` (asks for a name or email), `login`, `rfq`, `none` (searched, the maker offers none: no url needed) |

A value read off a drawing: flag `from_drawing:<field>`; measured in a STEP file: flag `from_cad:<field>`, and the
file is the source. A tolerance band `70 h7` is filed as 70 with the fit in `stator_fit`. Never file the housing's or
a sibling frame's diameter. A field that differs between the winding or cooling versions takes the plain version, with a flag.
Axial-flux motors use the same fields for the outer and inner diameters of each disc.

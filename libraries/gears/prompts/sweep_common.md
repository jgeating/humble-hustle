# gears and unhoused gearsets sweep brief (library part)

Goal: find gears without a housing that carry high torque for a reasonable price: miter, bevel, differential, planetary, spur and helical. Real, sourced numbers beat volume.

Rules for every library: `libraries/common/prompts/sweep_rules.md` (read it first). Record format:
`libraries/gears/SCHEMA.md`; spaces: `libraries/gears/COVERAGE.md`; already ingested:
`libraries/gears/data/registry.json`.

This library's notes:
- One record per variant that changes a number.
- Torque: say what it holds for (speed, one or both directions, life) and which gear of a pair it is on. Bending and surface limits are two fields.
- Hardness decides strength: `material_class` comes from the printed heat treatment, never from the price or the look.
- Weight and face width sit in the maker's PDF tables more often than on the product page.

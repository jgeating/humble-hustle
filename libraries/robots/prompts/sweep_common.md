# robot systems sweep brief (library part)

Goal: compare complete robots that move and have arms, for research and robot learning: which one, how big, how much
it lifts, how long it runs, what it costs and whether it can be bought. Real, sourced numbers beat volume.

Rules for every library: `libraries/common/prompts/sweep_rules.md` (read it first). Record format and the line with the
arms library: `libraries/robots/SCHEMA.md`; spaces: `libraries/robots/COVERAGE.md`; already ingested:
`libraries/robots/data/registry.json`.

This library's notes:
- One record per version whose numbers or price differ.
- Payload is per arm. The cargo a base carries is not the arm's payload.
- Makers often count hand joints in the total: flag `dof_includes_hands`.
- An arm sold on its own belongs in `../arms/`; name it in `related` instead.

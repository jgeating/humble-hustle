# encoders sweep brief (library part)

Goal: choose the position sensor for a robot joint, a motor or a linear axis: how fine, how right, how big a hole it leaves, and
what it costs. Well-known makers first, whole current range, every published number. Real, sourced numbers beat volume.

Rules for every library: `libraries/common/prompts/sweep_rules.md` (read it first). Record format:
`libraries/encoders/SCHEMA.md`; spaces: `libraries/encoders/COVERAGE.md`; already ingested:
`libraries/encoders/data/registry.json`.

This library's notes:
- One record per variant that changes a number.
- Accuracy is the field that matters most and the one makers hide: look past the headline resolution in the datasheet's
  electrical table ("INL", "angular error", "system accuracy", "graduation accuracy"). Resolution is never accuracy.
- Latency, noise and air-gap tolerance sit in the datasheet, not on the product page.

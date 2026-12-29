---
name: onshape-design-readiness
description: >-
  Use this skill when auditing an Onshape model before it is called done, sent to a shop or released: which checks to run, in which order, and what passes.
---

# Onshape design readiness

Run these in order. Each one names the page that says what passes.

1. **Rebuild.** No failing or unexpectedly suppressed feature in any tab ([traps by task](../../cad/ONSHAPE_GOTCHAS.md)).
2. **Milled parts.** The [one-minute checklist](../../cad/dfm/CHECKLIST.md), then a blind pass by the [DFM reviewer](../../cad/agents/cad-dfm-review.md). Limits are in [`RULES.md`](../../cad/dfm/RULES.md).
3. **Clashes.** The [clearance critic](../../cad/agents/cad-clearance-critic.md), through each part's full motion. The only overlaps allowed are press fits and threads you listed beforehand.
4. **Release or purchase order.** The [sign-off checklist](../../tools/cad/readiness_assessments/release_readiness_checklist.md).

We have no rules of our own for sheet metal or injection moulding. Judge those parts from general practice and the chosen shop's published limits, and say that you did.

---
owner: cad-architect
status: working
last_reviewed: 2026-12-31
sources: [owner feedback 2026-12-15, owner feedback 2026-12-31]
---

# Handover hygiene

**Use it when:** before any CAD document, Part Studio, assembly or exported model is shown to the owner or another session.
**Result you get:** a model that reads in kinematic order with only the solids and the frames that matter on screen.

## Steps

1. **Order.** Tabs, folders, features, mate connectors and instances follow the kinematic chain (base → tip, J1 → Jn) or the build order, top level first. Reorder right after creating, not at the end.
2. **Names.** Number names so alphabetical sort equals the meaningful order (L0, L1 …; J1 …). Same names in code, CAD and reports.
3. **Visibility.** Hide default planes, construction planes and sketches, derived ones included. Parts stay visible. Keep one toggle (folder, configuration or display state) that brings back sketches, planes, points and mate connectors.
4. **Browser tabs** (browser-driven CAD). One tab per document, reused with navigate; close every tab you are done with; at the end of a turn leave only the tab under review.
5. **Report.** One screenshot of the tidy model plus a few lines: what changed, what is open.

## A part the owner will edit

"Put it in Onshape for me" means a part they can grab and reshape (owner, 2026-12-31). Do it without asking:

1. **Ordinary features only:** dimensioned sketches, extrudes, holes, fillets, in build order, each named. Pasted FeatureScript or an imported STEP is for agent-owned parts: a custom step shows a list of numbers, not a sketch to drag.
2. **By clicking in the browser,** zero API calls.
3. **Driven by the skeletons,** which are their own Part Studios: joints from the top-level one, interfaces from the actuator one, no copied numbers in the part ([skeletons](skeletons.md#the-skeleton-drives-everything)). Neighboring parts are derived in and hidden.
4. **Check it against the agent's version:** same volume, center of mass and inertia (equal volume alone does not prove the same shape), and one skeleton change carries through every feature (then undo it).
5. **From then on it is theirs.** Never overwrite it. After their pass, compare the two, carry the changes back, and write down what they changed and why.

## One page per project says what is in the CAD document

The next session must not have to search. Keep one page with a dated heading, the document link and this table, and update it in the same change as the CAD:

| Tab | What it is | Who edits it | Built from |
|---|---|---|---|

Mark superseded tabs in the table instead of dropping them.

## Check it worked

Open the document cold: the tree reads top to bottom in build or chain order, the viewport shows solids only, and the browser has one agent tab.

## Known limits

- Some tools cannot reorder imported instances; rename them instead so sorting matches.

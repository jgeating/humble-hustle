# Onshape gotchas

Traps found while driving Onshape through its web UI from an agent, with no REST or FeatureScript-MCP calls. Browser use does not count against the API call pool; every REST key call, every OAuth app call outside the App Store, and every Onshape Labs FeatureScript MCP call does. Add a line when you hit a new one, with the date.

## Open the page for your task

The traps are sorted by task, so you read about 1 to 6k tokens instead of all 17k. New trap: add it to the page for its task, dated.

| When | Page | Size |
|---|---|---|
| Before the first Onshape session on a machine, or when a click, menu or dialog does not do what you expect | [`onshape/setup-and-browser.md`](onshape/setup-and-browser.md) | 1.3k, 3 sections |
| Building or changing a skeleton, its frames and mate connectors, or deriving one document from another | [`onshape/skeletons-and-frames.md`](onshape/skeletons-and-frames.md) | 3.8k, 7 sections |
| Drawing a sketch, adding holes, patterns or small features, or modelling a part natively in a Part Studio | [`onshape/sketches-and-parts.md`](onshape/sketches-and-parts.md) | 6.3k, 10 sections |
| Placing parts, bearings and fasteners in an assembly, or setting materials and appearances | [`onshape/assemblies.md`](onshape/assemblies.md) | 1.4k, 3 sections |
| Writing a custom feature, or building a part from one pasted FeatureScript that reads the skeleton | [`onshape/featurescript.md`](onshape/featurescript.md) | 2.0k, 4 sections |
| Looking for a custom feature or add-on we already made, or adding or changing one on the public list (each needs a current tutorial: `tutorial_shots.py`) | [`onshape/CUSTOM_FEATURES.md`](onshape/CUSTOM_FEATURES.md) | 0.4k |
| Bringing a build123d or other script model into Onshape as STEP, or updating one already there | [`onshape/step-and-python-loop.md`](onshape/step-and-python-loop.md) | 2.6k, 5 sections |

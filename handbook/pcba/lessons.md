---
owner: electrical
status: working
last_reviewed: 2026-12-29
sources: [owner feedback 2026-11-14 to 2026-12-16, vendor quote tools read 2026-11-26/27, JLCPCB order form 2026-11-15, power board reviews and sensor board order 2026-12-21 to 2026-12-28]
---

# Circuit boards: lessons

Newest first. One line each: date, what happened, the fix, source link.
"Reviewed" below means found on paper by a review or check; none of the December power-board faults was seen on hardware.

- 2026-12-28 **The fault that would have shorted the board stood in a reviewer's "not checked" list, not among the findings: a diode reversed in the order files** → close every "not checked" line before ordering ([gotchas](gotchas.md)). Reviewed, one case.
- 2026-12-28 **Three brake paths passed the copper check one by one (+35, +32, +2 K); together they reached +42 K against a limit of 40** → also run paths that share copper at the same time, and at the load's real steady current, which here gave +17 K ([current check](methods/current-path-check.md)). Simulated.
- 2026-12-24 **A reviewer who caught 4 of 5 planted layout faults missed a connector hole cut too small and said the fit could not be verified** → measure the real connector's pins before ordering; no review of files settles a fit. One case.
- 2026-12-23 **The first review of the layout itself found 7 blockers on a board with DRC 0, every planted fault caught and an earlier blind review done: that reviewer had only the connection table** → review the layout too, and gate on [current per path](methods/current-path-check.md). Reviewed.
- 2026-12-23 **A copper simulation called the board good because it tied five parallel transistors together and left out the brake path** → a model that assumes the joint cannot check the joint. Reviewed.
- 2026-12-22 **The main switch could not turn on: a resistor's voltage drop had been computed as supply minus I×R. The check and its planted fault used the same wrong formula, so both passed** → a planted fault proves the check runs, not that its formula is right; confirm drive levels with a simulation or hand sum that shares nothing with the check. Reviewed.
- 2026-12-22 **A home-drawn power-transistor footprint left 21 % of the drain metal with no pad; DRC, review and renders all missed it until the owner asked about the 3-D view** → check drawn footprints against the package drawing by script (ours needs 93 % of the metal on a pad). Reviewed.
- 2026-12-22 **More copper at a hot neck changed nothing until vias could feed it, and a dense via block was worse because its clearance holes cut the ground below** → add vias in rows along the current, then copper; solve again after each. Simulated.
- 2026-12-21 **Owner's rule: on one board, plugs with different functions have different pin counts,** so the wrong cable cannot go in. Standard three-pin receiver leads keep their usual order.
- 2026-12-21 **Owner's rule: one CAN pin order on every board of a system,** ahead of matching an outside standard, so any cable is straight through.
- 2026-12-16 **A board page on the public site showed the old board's top, with connectors since replaced, under a caption about its bottom; the owner caught it** → before publishing, open every picture beside its caption and check it against the current design; take renders from the hub that is rebuilt on each change, not from older copies ([PCBA page](../../pcba/index.html)).
- 2026-12-15 **The public page described an encoder knob as motorized** → write each board's one-line summary from its brief, never from a guess, and have the owner read the summaries before publishing.
- 2026-12-15 **One board went by two names and the public page showed it twice, which confused readers** → one name per board on anything public; give any other name once, in brackets, on that board's page.
- 2026-12-15 **The starter kit's checker crashed on a planted unknown net instead of reporting it** → planted faults also prove a checker fails cleanly: after a completeness failure it reports and stops ([starter `check.py`](../../pcba/starter/README.md)).
- 2026-12-15 **Schematics drawn as every pin to a named label made the owner chase names; earlier wired redraws went wrong** → draw wires by function, labels only for rails/buses/links, and gate every redraw ([schematic redraw](methods/schematic-redraw.md)).
- 2026-11-29 **Fab feedback was scattered in email** → one living manufacturability record, updated after every quote, order or fab email, read before choosing a stackup ([JLCPCB facts](../../tools/pcba/JLCPCB_MANUFACTURABILITY.md)).
- 2026-11-27 **A per-board number (stack height ÷ boards) was quoted as "board thickness" and confused the question** → say exactly what each number is.
- 2026-11-27 **A search-result page claimed a stackup was unavailable; the live quote tool offered it** → the live quote tool beats any page, search snippet or cost model.
- 2026-11-27 **Board choice asked between two stackups** → the one the fab makes as standard wins; if equal, the thinner.
- 2026-11-27 **Simulation assumed 70 µm on every layer; the fab's 2 oz inner copper is 61 µm** → take finished copper per layer from the fab's stackup table before computing resistance (about +7 % R here).
- 2026-11-27 **Yesterday's 100/500-piece price included an expedite fee** → read prices at standard build time and say so.
- 2026-11-26 **A single-layer picture hid how coil turns chain through vias** → every layer picture is a toggle through all layers with each via labelled by the layers it joins ([layer views](methods/layer-views.md)).
- 2026-11-26 **Vias were placed on coil legs** → in coil artwork no vias on the torque-producing legs; one evenly pitched row in the outer end-turn zone ([gotchas](gotchas.md)).
- 2026-11-15 **The fab's order form overturned four design-record assumptions: Economic assembly refused a radio module and an LGA IMU; 0.2 mm via holes added a charge (with a Kelvin test and higher-Tg material switched on with them); the prepreg wasn't the assumed one until the stackup was specified; tariff (DDP) added 35 % on PCB + SMT** → walk the quote form with the real BOM and Gerbers before freezing parts, via size or stackup ([gotchas](gotchas.md), [JLCPCB facts](../../tools/pcba/JLCPCB_MANUFACTURABILITY.md)).
- 2026-11-14 **The owner found silkscreen overlaps in his own review; 58 silk warnings had been called cosmetic** → every DRC warning is a finding; silk overlaps nothing; never ship an accepted-warning count.
- 2026-11-14 **Pin legends enlarged to 1.0 mm no longer fitted and scattered across the board** → legends beside their connector or in one aligned table; 0.8 mm text is fine; when a requested change makes the layout worse, show the picture and say so before finishing.

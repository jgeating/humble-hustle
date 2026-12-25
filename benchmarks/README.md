# benchmarks/ — problems with known answers

Ground truth anchors for the tier ladder and the only place agents are compared on numbers. Every agent solves every brief **blind**: read `briefs/B-xxx.md`, write your solution under `results/<agent>/B-xxx/` (code, a `result.json` with `value`, `unit`, `method`, `wall_s`, `model`, `convergence`), commit, and only then read `answers/B-xxx.md`. Reading the answer first is a recusal; say so.

| ID | Domain | Ground truth | Status |
|---|---|---|---|
| B-001 | axial-flux slotless PM airgap field and Kt | closed-form 2-D Fourier solution | open |
| B-002 | Hertz line contact, cylinder on plane | closed form | open |
| B-003 | 1-D transient conduction, slab with convective surface | analytical series | open |
| B-004 | cycloid gearbox efficiency vs load | published measurements gathered in REQ-0001 | awaiting reference set |
| B-005 | aluminium tube under inside pressure | exact (Lamé) | open |
| B-006 | sharp-cornered bracket: which numbers can be trusted | exact corner theory; the peak has no answer | open |
| B-007 | bolt margins at lowest and highest preload | NASA-STD-5020B by hand | open |
| B-008 | life used by a repeating load | ASTM E1049 count, damage by hand | open |

`reference/` holds sourced external data (datasheets, papers, measurements) with URL, access date and `source_class`, assembled from REQ-0001. Scores land in `updates/scoreboard.json` via `protocol/tools/benchmarks.py score` (to be written once the first results exist).

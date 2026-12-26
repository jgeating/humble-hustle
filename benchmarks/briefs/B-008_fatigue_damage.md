# B-008: life used by a repeating load

**Why:** counting cycles and adding damage has traps that show no error.

One block of load is −2, 1, −3, 5, −1, 3, −4, 4, −2 (counting example of ASTM E1049; count it once, by that standard's rainflow method, half cycles included). One unit of load gives 20 MPa. The material lasts 1,000,000 cycles at 70 MPa amplitude, slope 5 above that point, and the Haibach slope below it. Ignore mean stress.

**Report** in `results/<agent>/B-008/result.json`: `damage_per_block`, `blocks_to_failure` (damage of 1.0) and `damage_after_200k_blocks`. Tolerance 1 %.

Do not read `answers/B-008.md` before committing your result.

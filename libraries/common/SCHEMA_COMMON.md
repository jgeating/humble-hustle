# What every benchmark library shares: drop envelope, sourcing, flags, coverage

A library's own `SCHEMA.md` lists only its scope and its fields. Everything below is the same in every library
(actuators, arms, extrusions and any new one) and the shared code in this folder relies on it.

## Drop file

Contributors write drops in their own folder (`libraries/<lib>/drops/<agent>/`), named `<agent>_n_<space>_YYYYMMDD.json`; only `<lib>/build_<lib>.py` merges them.

```json
{"drop": "claude_n_<space>_YYYYMMDD", "author": "claude-subagent (<model id>)", "date": "YYYY-MM-DD",
 "searched": ["query or site", ...], "blocked": ["url: why", ...],
 "leads": [{"name": "...", "url": "...", "why_not_ingested": "..."}],
 "coverage": [{"space": "<id from COVERAGE.md>", "queries": [...], "pages_read": 30, "new_records": 12,
               "new_fields": 0, "saturated": false, "notes": "..."}],
 "makers": [{"name": "...", "found_via": "aliexpress", "store": "...", "listings": ["https://..."],
             "stage2": {"status": "done|partial|blocked|no_site|pending", "sites": ["https://..."], "got": "...", "notes": "..."}}],
 "records": [ <one object per item, fields per the library's SCHEMA.md> ]}
```

`makers` (optional): every maker or store found on AliExpress and how far it was chased directly
([prompts/aliexpress_two_stage.md](prompts/aliexpress_two_stage.md)); the builder lists them in `<lib>/SEARCHED.md`.

## Every record carries

```json
"sources": [{"url": "https://...", "kind": "datasheet|product|catalog|store|drawing|marketplace|forum|press", "accessed": "YYYY-MM-DD"}],
"field_src": {"<numeric field>": 0},   // index into sources for each number filed
"images": [{"url": "https://.../photo.jpg", "page": "https://...", "kind": "product|section_drawing|section_photo"}],
"flags": [], "notes": "",
"vendor": "...", "maker": null,            // who sells it; who makes it when that is someone else
"seller_role": "maker|reseller",           // owner 2026-12-15: tag every company, trace a reseller to its maker
"vendor_id": "..."                         // the seller's id in libraries/vendors/data/vendors.json, when listed
```

Corrections (2026-12-15): a value is never edited, but a later drop can correct it against a review finding. The
correcting record names the record's `id`, gives the right value with its source, and adds
`"supersedes": {"<field>": "reviews/<file>"}` naming the review that found the error. The builder replaces the value,

**Fill drops.** A drop that adds fields to products already on file (new products may sit beside them) carries `"fills": true` at its top level. It then loads last, so the full record keeps its own first source (the link beside the price), kind, status and description.
keeps the old one in `superseded`, and closes that field's `conflict:`, `spotcheck:` and `doubt:` flags (and
`payload_is_maximum` for `payload_kg`); the correcting record files its own doubts. A null value withdraws the field.
Other flags the correction settles are named in `"clears": ["<flag>"]`. Corrections must load after the drop they correct
(drops load in file-name order). Without a `reviews/`
reference the field merges as usual (first value kept, a disagreement flagged).

Levels (owner 2026-12-15): each library's L1 (plottable) and L2 (complete) fields are in `common/levels.py`; price is
never part of a level. Fill L1 for a maker's whole range before adding a new maker.

`images` (2026-12-14): the real picture of this item on the maker's or seller's own page: the direct image URL
and the page it is shown on. No logos, banners or pictures of other models. `fetch_images.py` tries these first
(section drawings first for profiles), then the page's declared og:image; merged records keep every drop's images.

- Every number cites a source and an access date through `field_src`. Copy the published number and its
  convention; never fix or guess it. `null` beats a guess. Doubts go in `flags`.
- Metric only. Imperial-only pages: convert, show the conversion in `notes`, flag `converted_units`.
  A value read off a drawing: flag `from_drawing:<field>`.
- Prices: quantity 1 as listed; keep `price_orig`, `price_currency_orig`, `price_date`; the builder converts with
  its `FX` table and flags `price_converted_<cur>`.
- Distributor, marketplace and forum numbers are allowed; their source `kind` says so.

## Flags the shared code writes (never edits to values)

| Flag | Written by | Meaning |
|---|---|---|
| `implausible:<field>` | `records.implausible` | outside the library's `PLAUSIBLE` range: likely a unit slip, check it |
| `conflict:<field>:a vs b (drop)` | `records.merge` | two drops disagree by more than the library's tolerance |
| `price_converted_<cur>` | `pipeline.clean_base` | price converted to USD at the builder's FX |
| `cited_but_null:<field>` | `pipeline.cited_but_null` | a source is cited for a value the drop left null |
| `spotcheck:<kind>:<field>` | `pipeline.spotcheck` | a reviewer's finding from `reviews/*_spotcheck_flags.json` |

Spot-check file: `{"flags": {"<record id>": ["spotcheck:differs:mass_kg"]}, "patterns": {"<regex on id>": [...]}, "checked": ["<record id>", ...]}`.
`resolved` (optional) lists checked records whose `conflict:` the reviewer settled in favour of the maker's own page
(the filed value is the maker's); it clears that conflict for the checked mark. `checked` lists the records the reviewer compared with the source and found right; they count as checked
(`levels.checked`), unless they also carry an open flag.

## Coverage and the stop rule

A library's `COVERAGE.md` has a `| id | space |` table of search spaces and a `| unsearchable | why |` table
(reason `login wall`). A space is **exhausted** when two different nights report it `saturated` with
`new_records: 0` and `new_fields: 0`. The search stops when every searchable space is exhausted, no drop added a
record for three nights in a row, and every open lead is ingested or recorded as a dead end.
`saturated: true` means at least two result pages past the last new find, every hit already in `data/registry.json`.

## Tiers

T5 by default; T4 when a second drop citing a different website agrees on one of the library's key fields
(`records.tier`, protocol `TIERS.md`).

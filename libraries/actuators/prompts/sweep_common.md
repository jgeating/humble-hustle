# Actuator sweep brief (common part)

Goal: collect COTS rotary robot-joint actuators (motor + gearbox or direct drive, sold as one unit)
for a benchmark the owner uses to choose and position his own design: a Ø70 mm axial-flux motor
with a 15:1 cycloid, roughly 30 N·m peak at the output. He cares about COST and SOURCEABILITY as
much as performance and size. Every size and torque is in scope (owner 2026-12-22).

Record format: libraries/actuators/SCHEMA.md (paths are relative to the repository root; read it first).
Rules:
- Every number cites a source URL + access date (today). Copy the maker's number and
  convention as published; never fix or guess. Unknown = null. Doubts go in `flags`.
- Price: quantity 1, as listed, with route (official_store / aliexpress / taobao / 1688 /
  distributor / rfq / forum_quote) and `buy` (cc_direct if a US buyer can pay by card today).
  Convert CNY at 7.2 per USD and keep price_orig + price_currency_orig.
- Kt basis and R basis: say what the page says (output vs motor side, A rms vs A peak, line-line vs
  phase). If not stated, "unknown".
- motor_ref: only if the vendor names the motor inside (e.g. "uses the RI70 stator"); else how="none".
- Exhaustive and complete (owner 2026-11-26): every published number per SCHEMA.md's full field list, and
  every space in COVERAGE.md searched deep; add a `coverage` list to the drop. Maximum effort.
- Do not open the other agents' drop folders (gemini/actuator_research/, chatgpt/actuator_research/): the builder
  merges their drops itself, and a record copied from one would count the same source twice as corroboration.
  What has been searched, by anyone, is in SEARCHED.md.
- Network fetches: datasheets, official stores, AliExpress/Taobao listings, forums. If a site refuses you
  (403, 429, login, captcha), note it in `blocked` and move on; never retry it another way.
- Read libraries/actuators/SEARCHED.md first: do not repeat its queries or blocked hosts.
- AliExpress in two stages (owner 2026-12-14): find makers in AliExpress search results, then look each maker up
  directly (own site, Alibaba, Made-in-China, 1688). Brief: libraries/common/prompts/aliexpress_two_stage.md.
  Every maker found or chased goes in the drop's `makers` list.

Output: write ONE JSON file (path given below) with this shape, valid JSON, no comments:
{"drop": "<name>", "author": "claude-subagent", "date": "YYYY-MM-DD",
 "searched": ["query or site", ...], "blocked": ["url: why", ...],
 "leads": [{"name": "...", "url": "...", "why_not_ingested": "..."}],
 "coverage": [ <per COVERAGE.md> ], "makers": [ <per aliexpress_two_stage.md> ], "records": [ <records per SCHEMA.md> ]}
Validate it with: python3 -c "import json,sys;json.load(open(sys.argv[1]))" <path>
Finish with a 5-line summary: count of records, vendors covered, biggest gaps.

# gears and unhoused gearsets

Made from `../common/template` on 2026-12-27 (`python3 libraries/common/new_library.py`).

| File | Role |
|---|---|
| `SCHEMA.md`, `COVERAGE.md`, `prompts/sweep_common.md` | this library's fields, search spaces, sweep notes (shared rules: `../common/`) |
| `drops/claude/`, `drops/gemini/`, `drops/chatgpt/` | drops `<agent>_n_<space>_YYYYMMDD.json`; each agent's drops stay in its own folder, and the builder reads all three |
| `build_gears.py` | schema + derived numbers; the shared pipeline merges, flags and writes `data/` and `explorer/` |
| `reviews/` | spot checks (`*_spotcheck_flags.json`), `linkcheck.md`, `gaps.md` |
| `explorer/index.html` | the page: only its `CFG` is this library's own |

    python3 libraries/gears/build_gears.py --check
    python3 libraries/common/linkcheck.py libraries/gears/data/gears.json gears --strict
    python3 libraries/common/gaps.py gears

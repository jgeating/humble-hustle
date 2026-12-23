# 3D printers

Made from `../common/template` on 2026-12-22 (`python3 libraries/common/new_library.py`).

| File | Role |
|---|---|
| `SCHEMA.md`, `COVERAGE.md`, `prompts/sweep_common.md` | this library's fields, search spaces, sweep notes (shared rules: `../common/`) |
| `drops/claude/`, `drops/gemini/`, `drops/chatgpt/` | drops `<agent>_n_<space>_YYYYMMDD.json`; each agent's drops stay in its own folder, and the builder reads all three |
| `build_printers.py` | schema + derived numbers; the shared pipeline merges, flags and writes `data/` and `explorer/` |
| `reviews/` | spot checks (`*_spotcheck_flags.json`), `linkcheck.md`, `gaps.md` |
| `explorer/index.html` | the page: only its `CFG` is this library's own |

    python3 libraries/printers/build_printers.py --check
    python3 libraries/common/linkcheck.py libraries/printers/data/printers.json printers --strict
    python3 libraries/common/gaps.py printers

"""cleanup.py against a real temporary git repo: only clean, pushed, idle, unlocked worktrees are removed."""
from __future__ import annotations

import contextlib
import io
import os
import time
import unittest
from pathlib import Path

from _repo import Repo

import cleanup

OLD = time.time() - 10 * 86400


def age(path: Path) -> None:
    for dirpath, _dirs, files in os.walk(path):
        for f in files:
            os.utime(os.path.join(dirpath, f), (OLD, OLD))


class CleanupCase(unittest.TestCase):
    def setUp(self) -> None:
        self.r = Repo()
        self.base = self.r.root.parent

    def tearDown(self) -> None:
        self.r.close()

    def add(self, name: str, branch: str | None = None) -> Path:
        p = self.base / name
        if branch:
            self.r.git("worktree", "add", "-q", "-b", branch, str(p), "origin/main")
        else:
            self.r.git("worktree", "add", "-q", "--detach", str(p), "origin/main")
        return p

    def verdicts(self, *extra: str) -> dict[str, str]:
        out = io.StringIO()
        with contextlib.redirect_stdout(out):
            cleanup.main(["--repo", str(self.r.root), *extra])
        got = {}
        for line in out.getvalue().splitlines():
            for name in ("clean", "dirty", "unpushed", "fresh", "locked", "results", "venv"):
                if line.rstrip().split("  [")[0].endswith("/" + name):
                    got[name] = line.split()[0]
        return got

    def test_verdicts_and_apply(self) -> None:
        clean = self.add("clean")
        dirty = self.add("dirty")
        (dirty / "README.md").write_text("edited\n")
        unpushed = self.add("unpushed", "claude/topic")
        (unpushed / "x.txt").write_text("x\n")
        self.r.git("add", "-A", cwd=unpushed)
        self.r.git("commit", "-q", "-m", "local only", cwd=unpushed)
        fresh = self.add("fresh")
        locked = self.add("locked")
        self.r.git("worktree", "lock", "--reason", "dashboard snapshot", str(locked))
        results = self.add("results")
        (results / ".gitignore").write_text("out/\n")
        self.r.git("add", ".gitignore", cwd=results)
        self.r.git("commit", "-q", "-m", "ignore out", cwd=results)
        self.r.git("push", "-q", "origin", "HEAD:refs/heads/claude/results", cwd=results)
        (results / "out").mkdir()
        (results / "out" / "field.bin").write_bytes(b"\0" * (2 * 2**20))
        venv = self.add("venv")
        (venv / ".venv" / "lib").mkdir(parents=True)
        (venv / ".venv" / "lib" / "big.so").write_bytes(b"\0" * (2 * 2**20))
        info = Path(self.r.git("rev-parse", "--path-format=absolute", "--git-common-dir")) / "info"
        info.mkdir(exist_ok=True)
        (info / "exclude").write_text(".venv/\n")
        for p in (clean, dirty, unpushed, locked, results, venv):
            age(p)

        got = self.verdicts("--ignored-mb", "1")
        self.assertEqual(got, {"clean": "SAFE", "dirty": "REVIEW", "unpushed": "REVIEW", "fresh": "ACTIVE",
                               "locked": "LOCKED", "results": "REVIEW", "venv": "SAFE"})

        self.verdicts("--ignored-mb", "1", "--apply")
        self.assertFalse(clean.exists())
        self.assertFalse(venv.exists())
        for p in (dirty, unpushed, fresh, locked, results):
            self.assertTrue(p.exists(), p)
        self.assertIn("claude/topic", self.r.git("branch", "--list", "claude/topic"))

    def test_only_named_paths(self) -> None:
        a, b = self.add("clean"), self.add("venv")
        age(a), age(b)
        with contextlib.redirect_stdout(io.StringIO()):
            cleanup.main(["--repo", str(self.r.root), "--apply", str(a)])
        self.assertFalse(a.exists())
        self.assertTrue(b.exists())

    def test_check_disk(self) -> None:
        with contextlib.redirect_stdout(io.StringIO()):
            self.assertEqual(cleanup.main(["--repo", str(self.r.root), "--check-disk", "--min-free-gb", "0"]), 0)
            self.assertEqual(cleanup.main(["--repo", str(self.r.root), "--check-disk", "--min-free-gb", "1e9"]), 2)


if __name__ == "__main__":
    unittest.main()

"""cleanup.py — find (and with --apply, remove) worktrees that are safe to remove. Rules: protocol/CLEANUP.md.

    python3 protocol/tools/cleanup.py                       # table of every worktree of this repo (read-only)
    python3 protocol/tools/cleanup.py --apply               # remove every SAFE worktree; branches stay
    python3 protocol/tools/cleanup.py --apply <path> ...    # only these worktrees (end of a task)
    python3 protocol/tools/cleanup.py --check-disk          # exit 2 when free space is under --min-free-gb

Verdicts: SAFE (removable), REVIEW (something would be lost; the reason says what), ACTIVE (changed recently, or it is
the owner's checkout or the one you are in), LOCKED (a service uses it), MISSING (folder gone; --apply prunes it).
Standard library only.
"""
from __future__ import annotations

import argparse
import os
import shutil
import subprocess
import sys
import time
from dataclasses import dataclass, field
from pathlib import Path

from _root import ROOT

# Git-ignored things that rebuild themselves. Anything else ignored counts toward --ignored-mb.
REGENERABLE = {
    ".venv", "venv", ".venv-cad", "node_modules", "__pycache__", ".pytest_cache", ".mypy_cache", ".ruff_cache",
    ".astro", ".cache", ".parcel-cache", ".next", ".turbo", "build", "dist", "deps", ".DS_Store", ".tox", ".nox",
}
REGENERABLE_SUFFIXES = (".pyc", ".pyo")


def git(*args: str, cwd: Path) -> str:
    return subprocess.run(["git", *args], cwd=cwd, capture_output=True, text=True, check=True).stdout


@dataclass
class Worktree:
    path: Path
    head: str = ""
    branch: str = "detached"
    locked: str | None = None
    main_checkout: bool = False
    verdict: str = ""
    reasons: list[str] = field(default_factory=list)
    size: int = 0


def list_worktrees(repo: Path) -> list[Worktree]:
    out, cur = [], None
    for line in git("worktree", "list", "--porcelain", cwd=repo).splitlines():
        if line.startswith("worktree "):
            cur = Worktree(Path(line[9:]))
            cur.main_checkout = not out
            out.append(cur)
        elif cur is None:
            continue
        elif line.startswith("HEAD "):
            cur.head = line[5:]
        elif line.startswith("branch "):
            cur.branch = line[7:].removeprefix("refs/heads/")
        elif line == "locked" or line.startswith("locked "):
            cur.locked = line[7:] or "locked"
    return out


def _regenerable(rel: str) -> bool:
    parts = Path(rel.rstrip("/")).parts
    return any(p in REGENERABLE for p in parts) or rel.endswith(REGENERABLE_SUFFIXES)


def _tree_size(p: Path) -> int:
    if p.is_symlink() or p.is_file():
        try:
            return p.lstat().st_size
        except OSError:
            return 0
    total = 0
    for dirpath, _dirs, files in os.walk(p, onerror=lambda e: None):
        for f in files:
            try:
                total += os.lstat(os.path.join(dirpath, f)).st_size
            except OSError:
                pass
    return total


def newest_change(p: Path) -> float:
    """Newest mtime of any file outside .git and rebuildable folders (those are skipped, not walked)."""
    newest = 0.0
    for dirpath, dirs, files in os.walk(p, onerror=lambda e: None):
        dirs[:] = [d for d in dirs if d != ".git" and d not in REGENERABLE]
        for f in files:
            try:
                newest = max(newest, os.lstat(os.path.join(dirpath, f)).st_mtime)
            except OSError:
                pass
    return newest


def judge(wt: Worktree, here: Path, idle_days: float, ignored_mb: float, now: float) -> Worktree:
    if not wt.path.is_dir():
        wt.verdict = "MISSING"
        return wt
    wt.size = _tree_size(wt.path)
    if wt.main_checkout:
        wt.verdict, wt.reasons = "ACTIVE", ["the main checkout"]
        return wt
    if wt.path.resolve() == here.resolve() or here.resolve().is_relative_to(wt.path.resolve()):
        wt.verdict, wt.reasons = "ACTIVE", ["you are running from it"]
        return wt
    if wt.locked:
        wt.verdict, wt.reasons = "LOCKED", [wt.locked]
        return wt
    reasons = []
    status = git("status", "--porcelain", "-z", "--ignored=matching", cwd=wt.path).split("\0")
    changed = [s for s in status if s and not s.startswith(("??", "!!"))]
    untracked = [s for s in status if s.startswith("??")]
    ignored = [s[3:] for s in status if s.startswith("!!")]
    if changed:
        reasons.append(f"{len(changed)} uncommitted change{'s' * (len(changed) != 1)}")
    if untracked:
        reasons.append(f"{len(untracked)} new file{'s' * (len(untracked) != 1)} not in git")
    unpushed = int(git("rev-list", "--count", "HEAD", "--not", "--remotes", cwd=wt.path).strip() or 0)
    if unpushed:
        reasons.append(f"{unpushed} commit{'s' * (unpushed != 1)} on no remote branch")
    keep = sum(_tree_size(wt.path / rel) for rel in ignored if not _regenerable(rel))
    if keep > ignored_mb * 2**20:
        reasons.append(f"{keep / 2**20:.0f} MB of git-ignored files that do not rebuild themselves")
    age_days = (now - newest_change(wt.path)) / 86400
    if age_days < idle_days:
        wt.verdict, wt.reasons = "ACTIVE", [f"changed {age_days * 24:.0f} h ago", *reasons]
        return wt
    wt.verdict, wt.reasons = ("REVIEW", reasons) if reasons else ("SAFE", [f"idle {age_days:.0f} days"])
    return wt


def human(n: int) -> str:
    for unit in ("B", "KB", "MB", "GB", "TB"):
        if n < 1024 or unit == "TB":
            return f"{n:.0f} {unit}" if unit in ("B", "KB") else f"{n:.1f} {unit}"
        n /= 1024
    return ""


def free_gb(p: Path) -> float:
    return shutil.disk_usage(p).free / 2**30


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("paths", nargs="*", type=Path, help="only judge these worktrees (default: all of this repo)")
    ap.add_argument("--apply", action="store_true", help="remove SAFE worktrees and prune MISSING ones")
    ap.add_argument("--idle-days", type=float, default=3.0)
    ap.add_argument("--ignored-mb", type=float, default=50.0)
    ap.add_argument("--check-disk", action="store_true", help="only report free space; exit 2 if under --min-free-gb")
    ap.add_argument("--min-free-gb", type=float, default=100.0)
    ap.add_argument("--repo", type=Path, default=ROOT)
    a = ap.parse_args(argv)

    free = free_gb(a.repo)
    if a.check_disk:
        ok = free >= a.min_free_gb
        print(f"{free:.0f} GB free ({'ok' if ok else f'under {a.min_free_gb:.0f} GB: clean up first, see protocol/CLEANUP.md'})")
        return 0 if ok else 2

    wts = list_worktrees(a.repo)
    if a.paths:
        want = {p.expanduser().resolve() for p in a.paths}
        wts = [w for w in wts if w.path.resolve() in want]
        missing = want - {w.path.resolve() for w in wts}
        for p in sorted(missing):
            print(f"not a worktree of {a.repo}: {p}", file=sys.stderr)
    here, now = Path.cwd(), time.time()
    for w in wts:
        judge(w, here, a.idle_days, a.ignored_mb, now)

    order = {"SAFE": 0, "REVIEW": 1, "MISSING": 2, "ACTIVE": 3, "LOCKED": 4}
    home = str(Path.home())
    for w in sorted(wts, key=lambda w: (order[w.verdict], -w.size)):
        shown = str(w.path).replace(home, "~", 1)
        print(f"{w.verdict:<8} {human(w.size):>9}  {shown}  [{w.branch}]  {'; '.join(w.reasons)}")
    safe = [w for w in wts if w.verdict == "SAFE"]
    print(f"\n{len(safe)} safe to remove ({human(sum(w.size for w in safe))}); {free:.0f} GB free.")

    if not a.apply:
        if safe:
            print("Run again with --apply to remove them (their branches stay).")
        return 0
    freed = 0
    for w in safe:
        try:
            # --force: the worktree is clean and pushed, so --force only drops ignored, rebuildable files.
            git("worktree", "remove", "--force", str(w.path), cwd=a.repo)
            freed += w.size
            print(f"removed {w.path}")
        except subprocess.CalledProcessError as e:
            print(f"could not remove {w.path}: {e.stderr.strip()}", file=sys.stderr)
    if any(w.verdict == "MISSING" for w in wts):
        git("worktree", "prune", cwd=a.repo)
        print("pruned worktrees whose folders are gone")
    print(f"freed about {human(freed)}; {free_gb(a.repo):.0f} GB free.")
    return 0


if __name__ == "__main__":
    sys.exit(main())

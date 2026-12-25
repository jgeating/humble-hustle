"""Study files (.cvs): what a module of the viewer draws over a model (MODULES.md). A file of its own beside the model.

    s = Study("structures", title="Arm at full reach", solved={"shape": "v12", "date": "2026-01-31", "run": "coarse"},
              known="simulated", caveats=["one mesh size"])
    s["loads"] = [{"n": "2 kg", "moved": s.put(displacements)}]      # any JSON; put() stores numbers and returns their reference
    s.save("arm.structures.cvs")

    s = read("arm.structures.cvs");  s.header["loads"];  s.array(s.header["loads"][0]["moved"])

Layout: gzip of b"CVS1", uint32 header length, JSON header padded to 4 bytes, one binary block. A reference is
[offset, bytes, dtype, shape], or with a fifth item [lo, hi] when the numbers are kept as whole numbers from lo to hi.
"""
from __future__ import annotations

import gzip
import json
import struct
from pathlib import Path

import numpy as np

KNOWN = ("measured", "simulated", "estimated", "guess")
DTYPES = ("f4", "f8", "i1", "u1", "i2", "u2", "i4", "u4")


class Study:
    def __init__(self, module: str, title: str = "", say: str = "", solved: dict | None = None, known: str = "simulated",
                 caveats: list[str] | None = None, version: int = 1, **more):
        if known not in KNOWN:
            raise ValueError(f"known must be one of {', '.join(KNOWN)}: how sure the numbers are, not {known!r}")
        self.header = {"format": "cvs", "module": module, "version": version, "title": title, "say": say, "solved": solved or {},
                       "known": known, "caveats": list(caveats or []), **more}
        self._blob = bytearray()

    def __setitem__(self, k, v): self.header[k] = v
    def __getitem__(self, k): return self.header[k]

    def put(self, a, dtype: str | None = None, quantize: int = 0) -> list:
        """Store numbers, return their reference. dtype: f4 (default for decimals), u2 ...; quantize=8 or 16 keeps them as
        whole numbers between their lowest and highest (a quarter or half the size, one part in 255 or 65535)."""
        a = np.asarray(a)
        if a.dtype.kind == "f" and not np.isfinite(a).all():
            raise ValueError("a study array has numbers that are not finite")
        shape, extra = list(a.shape), []
        if quantize:
            if quantize not in (8, 16):
                raise ValueError("quantize is 8 or 16")
            dtype, full = ("u1", 255) if quantize == 8 else ("u2", 65535)
            lo, hi = (float(a.min()), float(a.max())) if a.size else (0.0, 0.0)
            a = np.rint((a.astype("f8") - lo) / ((hi - lo) or 1.0) * full)
            extra = [[lo, hi]]
        dtype = dtype or {"f": "f4", "i": "i4", "u": "u4", "b": "u1"}[a.dtype.kind]
        if dtype not in DTYPES:
            raise ValueError(f"dtype {dtype!r}: use one of {', '.join(DTYPES)}")
        if dtype[0] in "iu" and a.size:
            lim = np.iinfo(dtype)
            if a.min() < lim.min or a.max() > lim.max:
                raise ValueError(f"numbers from {a.min()} to {a.max()} do not fit {dtype}")
        b = a.astype("<" + dtype).tobytes()
        off = len(self._blob)
        self._blob += b + b"\0" * (-len(b) % 8)
        return [off, len(b), dtype, shape, *extra]

    def solved_on(self, model, patterns=("*",)) -> int:
        """Write down which parts were solved, by the fingerprint of each one's shape, so the viewer can say when one has changed
        since. model: the .cvz that was solved (path or bytes). Returns how many. Name only parts the numbers depend on."""
        from .cvz import decode
        from .presets import match, paths
        head = decode(model if isinstance(model, bytes) else Path(model).read_bytes())["head"]
        names, ks = paths(head), match(head, patterns)
        parts = {names[k][1]: head["parts"][k]["h"] for k in ks if head["parts"][k].get("h")}
        if not parts:
            raise ValueError("no part these patterns name has a fingerprint `h`: nothing to compare later")
        self.header["solved"]["parts"] = parts
        return len(parts)

    def array(self, ref: list) -> np.ndarray:
        off, n, dtype, shape, *extra = ref
        a = np.frombuffer(bytes(self._blob[off:off + n]), "<" + dtype).reshape(shape)
        if extra:
            lo, hi = extra[0]
            a = lo + a / (255 if dtype == "u1" else 65535) * (hi - lo)
        return a

    def encode(self, level: int = 6) -> bytes:
        hj = json.dumps(self.header, separators=(",", ":"), ensure_ascii=False, allow_nan=False).encode()
        raw = b"CVS1" + struct.pack("<I", len(hj)) + hj + b"\0" * (-len(hj) % 4) + bytes(self._blob)
        return gzip.compress(raw, level, mtime=0) if level else raw

    def save(self, path) -> Path:
        p = Path(path)
        p.write_bytes(self.encode())
        return p


def read(src) -> Study:
    data = src if isinstance(src, bytes) else Path(src).read_bytes()
    if data[:2] == b"\x1f\x8b":
        data = gzip.decompress(data)
    if data[:4] != b"CVS1":
        raise ValueError("not a study file (.cvs)")
    n = struct.unpack("<I", data[4:8])[0]
    head = json.loads(data[8:8 + n])
    s = Study.__new__(Study)
    s.header, s._blob = head, bytearray(data[8 + n + (-n % 4):])
    return s

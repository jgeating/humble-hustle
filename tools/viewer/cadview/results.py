"""Simulation results on a model (../FORMAT.md, Results): load cases with a number per point, a limit and a verdict.

    from cadview import save
    from cadview.results import surface, from_vtu, case

    pts, tri, keep = surface(nodes, tets)                     # the skin of a solved tetrahedral mesh; keep: its node numbers
    save([{"points": pts, "triangles": tri, "name": "Cap", "values": {"tight": vm1[keep], "hit": vm2[keep]}}, *context],
         "cap.cvz", title="Cap stress", results=[
           case("tight", "Screws tight", "Holds. 149 MPa in the strip, 3.4 below yield.", "holds", limit=503, limit_name="7075-T6 yield"),
           case("hit", "Plus 90 N·m", "Edges just reach yield.", "marginal", limit=503, limit_name="7075-T6 yield",
                pins=[{"at": [8.5, 29.2, 3.2], "t": "thin strip: 196 MPa"}])])

The verdict and its status are the words of whoever ran the simulation: nothing here works them out from the numbers,
because the highest number is often a sharp-corner artefact. Parts without values are drawn as context. An item can also
have "moves" ({case id: (n, 3) displacement in model units}) to show the bending, its own "limit", and an
"outline" (the CAD shape that was meshed), so its true edges are drawn instead of the solver mesh's creases.
"""
from __future__ import annotations

import numpy as np

STATUS = ("holds", "marginal", "fails", "not judged")


def case(id: str, name: str, verdict: str, status: str, *, quantity: str = "von Mises stress", unit: str = "MPa", limit: float | None = None,
         limit_name: str = "", lo: float = 0.0, hi: float | None = None, load: str = "", reads: str = "", shape: str = "", mesh: str = "", date: str = "",
         tested: bool = False, amp: float | None = None, look: list | None = None, pins: list | None = None, source: str = "") -> dict:
    """One load case. status: holds, marginal, fails or "not judged". lo, hi: ends of the colour scale (hi: the limit when
    there is one). load: the load in words. reads: how to read the colours, shown by the scale (peaks or averages, corner
    artefacts). shape, mesh, date: what was solved and when. tested: measured on a real part, not only simulated.
    look: [x, y, z], where to look from when the file opens (the first case's counts).
    amp: how many times the bending is drawn (parts with "moves"). A part of another metal carries its own "limit".
    pins: labelled points, [{"at": [x, y, z], "t": "words"}]. source: the run it came from."""
    if status not in STATUS:
        raise ValueError(f"status {status!r}: one of {', '.join(STATUS)}")
    if not verdict.strip():
        raise ValueError(f"case {id!r} needs a verdict in one line")
    hi = hi if hi is not None else limit
    if hi is None or hi <= lo:
        raise ValueError(f"case {id!r} needs a limit or hi, above lo")
    c = {"id": id, "n": name, "q": quantity, "u": unit, "lo": lo, "hi": hi, "status": status, "verdict": verdict}
    if limit is not None: c["limit"] = limit
    for k, v in (("limitName", limit_name), ("load", load), ("reads", reads), ("shape", shape), ("mesh", mesh), ("date", date),
                 ("tested", tested), ("amp", amp), ("look", look), ("pins", pins), ("src", source)):
        if v: c[k] = v
    return c


def surface(points, tets):
    """The outside of a tetrahedral mesh: (points, triangles facing out, node numbers of those points). 10-node elements:
    their corner nodes are used. Give each part its own nodes: never average across a contact, the stress jumps there."""
    P, T = np.asarray(points, float), np.asarray(tets, np.int64)[:, :4]
    f = np.concatenate([T[:, [1, 2, 3]], T[:, [0, 3, 2]], T[:, [0, 1, 3]], T[:, [0, 2, 1]]])
    opp = np.concatenate([T[:, 0], T[:, 1], T[:, 2], T[:, 3]])
    _, first, count = np.unique(np.sort(f, 1), axis=0, return_index=True, return_counts=True)
    f, opp = f[first[count == 1]], opp[first[count == 1]]
    n = np.cross(P[f[:, 1]] - P[f[:, 0]], P[f[:, 2]] - P[f[:, 0]])
    inward = np.einsum("ij,ij->i", n, P[opp] - P[f[:, 0]]) > 0
    f[inward] = f[inward][:, [0, 2, 1]]
    keep, inv = np.unique(f, return_inverse=True)
    return P[keep], inv.reshape(-1, 3), keep


def from_vtu(path, fields: dict, scale: float = 1.0):
    """A solver's .vtu (needs pyvista): {"points", "triangles", "values"} of its skin. fields: case id -> point array name;
    scale multiplies the values (a linear solve at another load)."""
    import pyvista as pv
    g = pv.read(str(path)); tets = g.cells_dict[10] if 10 in g.cells_dict else g.cells_dict[24][:, :4]
    pts, tri, keep = surface(g.points, tets)
    return {"points": pts, "triangles": tri, "values": {k: np.asarray(g.point_data[n], float)[keep] * scale for k, n in fields.items()}}

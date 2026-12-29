"""Detailed fasteners and realistic holes for build123d models. The code half of the screw-modeling skill (SKILL.md).

Frame of every builder: axis +z. A screw's head bearing face sits at z = 0, the shank runs toward -z, the head toward
+z. A hole cutter's entry face sits at z = 0 and the hole runs toward -z. Place with `place(shape, origin, axis)`.

Screws carry a real helical ISO 68-1 thread (60°, crest flat P/8, minor d - 1.2269 P), a point chamfer to the minor
diameter, one pitch of thread relief under the head, and the real drive recess (hex socket with a 118° drill-point
bottom, Phillips cross, or slot). Holes are cut at tap-drill size with a 90° entry countersink, enough depth for the
tap's lead plus relief, and a 118° drill point; a through tap is the same without the point. The screw's thread
overlapping the tap drill is the thread engagement: list screw/part pairs as intended contacts in clash checks.

Dimensions come from the tables below; every row says where it came from. Unknown rows raise, never guess.
"""
from __future__ import annotations

from math import cos, radians, sin, tan

from build123d import (Align, Axis, Box, Cylinder, Location, Plane, Polygon, Pos, Rot, Solid, Sphere, Vector,
                       Helix, sweep)

# ---- tables ------------------------------------------------------------------------------------------------------
PITCH = {1.6: 0.35, 2.0: 0.4, 2.5: 0.45, 3.0: 0.5, 4.0: 0.7, 5.0: 0.8, 6.0: 1.0, 8.0: 1.25, 10.0: 1.5}   # ISO 261 coarse
TAP_DRILL = {1.6: 1.25, 2.0: 1.6, 2.5: 2.05, 3.0: 2.5, 4.0: 3.3, 5.0: 4.2, 6.0: 5.0, 8.0: 6.8, 10.0: 8.5}   # ISO 2306 (d - P)
CLEARANCE = {1.6: 1.8, 2.0: 2.4, 2.5: 2.9, 3.0: 3.4, 4.0: 4.5, 5.0: 5.5, 6.0: 6.6, 8.0: 9.0, 10.0: 11.0}   # ISO 273 medium
# minimum thread engagement as a multiple of d, by the material the female thread is in
ENGAGE = {"steel": 1.0, "stainless": 1.0, "aluminium": 1.5, "brass": 1.5, "PA11": 2.0, "PA12": 2.0, "wood": 4.0}

# ISO 7380-1 button head hex socket: dk, k, s, t  (M3+ from the standard; M2.5 commercial, e.g. Accu SSBS-M2.5)
BUTTON = {2.5: (4.7, 1.38, 1.5, 0.8), 3.0: (5.7, 1.65, 2.0, 1.04), 4.0: (7.6, 2.2, 2.5, 1.3), 5.0: (9.5, 2.75, 3.0, 1.56)}
# ISO 7380-2 flanged button head: dc, dk, k, c (flange), s, t   (Westfield / Accu tables of ISO 7380-2:2022, max values)
FLANGED_BUTTON = {3.0: (6.9, 5.2, 1.65, 0.7, 2.0, 1.04), 4.0: (9.4, 7.0, 2.2, 0.8, 2.5, 1.3), 5.0: (11.8, 8.8, 2.75, 1.0, 3.0, 1.56)}
# ISO 10642 countersunk hex socket: dk (actual max), k, s, t
COUNTERSUNK = {2.5: (4.7, 1.5, 1.5, 0.85), 3.0: (5.54, 1.86, 2.0, 1.1), 4.0: (7.53, 2.48, 2.5, 1.5), 5.0: (9.43, 3.1, 3.0, 1.9)}
# ISO 7046-1 countersunk flat head, cross recess H (Phillips): dk actual max, k max, recess No., m ref (type H)
# (fasten.it DIN EN ISO 7046-1:2011 table, read 2026-12-08). Theoretical dk (90° cone to d) = d + 2k. Recess penetration q
# not in that table: treat recess depth as approximate until a maker's drawing is read.
# M1.6 row: fasten.it DIN EN ISO 7046-1 table (dk 3.0, k 1.0, H0, m 1.6), read 2026-12-08; matches EYOU RP50L STEP.
CROSS_CSK = {1.6: (3.0, 1.0, 0, 1.6), 2.0: (3.8, 1.2, 0, 1.9), 2.5: (4.7, 1.5, 1, 2.9)}
# ISO 4762 hex socket head cap screw: dk (max), k (max), s, t (min), b (thread length of partly threaded screws)
# (table "according to ISO 4762" at fasteners.eu/standards/ISO/4762, read 2026-11-29)
SOCKET_CAP = {2.0: (3.8, 2.0, 1.5, 1.0, 16.0), 2.5: (4.5, 2.5, 2.0, 1.1, 17.0), 3.0: (5.5, 3.0, 2.5, 1.3, 18.0), 4.0: (7.0, 4.0, 3.0, 2.0, 20.0),
              5.0: (8.5, 5.0, 4.0, 2.5, 22.0),
              # M6 up: bd_warehouse socket_head_cap table (dk is the knurled maximum); b = 2d + 12. Not yet checked on a maker's drawing
              # M2 to M5 above are smooth heads; knurled ones are larger (M5 8.72), so their head clearance reads about 0.1 a side too big
              6.0: (10.22, 6.0, 5.0, 3.0, 24.0), 8.0: (13.27, 8.0, 6.0, 4.0, 28.0), 10.0: (16.27, 10.0, 8.0, 5.0, 32.0)}
# Brass heat-set inserts, plain knurled (no flange): length, body OD (max), hole for printed nylon. ruthex RX-M3x5.7
# listing (3djake.com, length) + accu-components insert hole chart (OD 4.4 max, 4.0 pilot for nylon), read 2026-11-29.
# Confirm against the maker's drawing before release.
HEAT_SET = {3.0: dict(L=5.7, od=4.6, hole=4.0, part="ruthex RX-M3x5.7 brass heat-set insert")}   # od 4.6: critic v7 (lamp knob)
# Flanged: flange (OD, thickness) included in L. Accu-Components HTFBI-M3-BR (flange 5.5 x 0.58, L 5.7) and RS PRO 2040620
# (flange 5.5, hole 4.0, depth 5.7) agree, read 2026-11-29. Put the flange where the screw load pulls it INTO the part.
HEAT_SET_FLANGED = {3.0: dict(L=5.7, od=4.6, hole=4.0, flange=(5.5, 0.58), part="Accu-Components HTFBI-M3-BR flanged brass heat-set insert")}
# ISO 8734 dowel: nominal d -> end chamfer
SOCKET_NUT = {3.0: dict(od=5.0, h=4.6, thread=2.0, s=3.175, hole=5.1,
                        part="McMaster 90372A118 18-8 socket nut M3 (OD 5, 4.6 long, 2 thread, 1/8\" hex)")}
DOWEL_CHAMFER = {1.0: 0.2, 1.5: 0.3, 2.0: 0.35, 2.5: 0.4, 3.0: 0.5, 4.0: 0.63, 5.0: 0.8, 6.0: 1.2}
# Wood screws (ASME B18.6.1 / McMaster 90031A): major d, threads per inch, head dia, 82° head height, Phillips size
WOOD = {"#4": (2.845, 22, 5.72, 1.70, 1), "#6": (3.505, 18, 6.93, 2.08, 2)}
# Ball plungers, hex socket, steel body + ball (KIPP K0316 standard force, ball Ø1.5 for M3; listings, check drawing)
BALL_PLUNGER = {3.0: dict(L=9.0, ball=1.5, proud=0.4, s=1.5, t=1.5, F=(1.5, 3.0), material="stainless 1.4305",
                          part="KIPP K0316.03 M3 x 9 (standard force)")}   # KIPP K0316 datasheet: ball 1.5, H 0.4, L 9, hex 1.5


def _need(table, key, what):
    if key not in table:
        raise KeyError(f"no {what} data for {key}: add a sourced row to fasteners.py, do not guess")
    return table[key]


# ---- helpers -----------------------------------------------------------------------------------------------------
def place(shape, origin=(0, 0, 0), axis=(0, 0, 1), spin=0.0):
    """Put a part built along +z at `origin` with its +z along `axis`, turned `spin` degrees about its own axis."""
    pl = Plane(origin=Vector(*origin), z_dir=Vector(*axis))
    return Location(pl) * (Rot(0, 0, spin) * shape)


def _cyl(r, z0, z1):
    return Solid.make_cylinder(r, z1 - z0, Plane.XY.offset(z0))


def _cone(r0, r1, z0, z1):
    return Solid.make_cone(r0, r1, z1 - z0, Plane.XY.offset(z0))


def _hex_socket(s, t, z_top):
    """Hex recess across flats s, full depth t below z_top, with a 118° drill-point bottom."""
    rc = s / 2 / cos(radians(30))
    hexagon = Polygon(*[(rc * cos(radians(60 * k)), rc * sin(radians(60 * k))) for k in range(6)], align=None)
    prism = Pos(0, 0, z_top - t) * Solid.extrude(hexagon.face(), (0, 0, t + 0.01))
    point = rc / tan(radians(59))
    return prism + _cone(0.001, rc, z_top - t - point, z_top - t)


def _phillips(size, z_top, head_d):
    """Phillips cross recess (ASME B18.6.3 type I, simplified to straight wings and a conical centre)."""
    m, depth = {1: (2.6, 1.45), 2: (3.6, 1.9)}[size]
    w = 0.42 * size + 0.25
    wings = Box(m, w, depth * 2) + Box(w, m, depth * 2)
    wings = Pos(0, 0, z_top) * wings
    return (wings & _cone(0.15, m / 2 + depth * tan(radians(26.5)), z_top - depth, z_top + 0.01)) + \
        _cone(0.05, m / 2 * 0.55, z_top - depth, z_top + 0.01)


def thread(d, P, length, z_tip=0.0, profile="iso", root=None):
    """External thread solid from z_tip (point, chamfered to the minor diameter) up to z_tip + length."""
    r1 = d / 2
    r0 = (root / 2) if root else (d - 1.22687 * P) / 2
    crest = P / 8 if profile == "iso" else 0.05
    h = r1 - r0
    ri = r0 - 0.15
    half = 30.0 if profile == "iso" else 25.0
    bi = crest + 2 * (h + 0.15) * tan(radians(half))
    bi = min(bi, 0.92 * P)
    path = Helix(P, length + 2 * P, ri, center=(0, 0, z_tip - P))
    prof = Pos(0, 0, z_tip - P) * (Plane.XZ * Polygon((ri, -bi / 2), (r1, -crest / 2), (r1, crest / 2), (ri, bi / 2), align=None))
    ridge = sweep(prof, path=path, is_frenet=True).solids()[0]
    core = _cyl(r0, z_tip - 3 * P, z_tip + length + 3 * P)          # longer than the ridge: helical BOPs need clean ends
    th = core.fuse(ridge).clean()
    th = th & _cyl(r1 + 0.01, z_tip, z_tip + length)
    th = th & _cone(r0 - 0.05, r0 - 0.05 + length + 1, z_tip, z_tip + length + 1)   # 45° point chamfer
    return th.solids()[0] if hasattr(th, "solids") else th


def _shank(d, P, L, thread_len=None):
    """Threaded shank from z = -L (tip) to 0 (under head), one pitch of relief under the head, unthreaded rest at d."""
    tl = min(L - P, thread_len) if thread_len else L - P
    s = thread(d, P, tl, z_tip=-L)
    if L - tl > 1e-6:
        s = s.fuse(_cyl((d - 1.22687 * P) / 2 if not thread_len else d / 2 * 0.985, -L + tl, 0.001)).clean()      # joined on the flat end of the thread, never overlapping the ridge
    return s


# ---- screws ------------------------------------------------------------------------------------------------------
def button_head(d, L):
    """ISO 7380-1 hex socket button head, M d x L."""
    dk, k, s, t = _need(BUTTON, d, "ISO 7380-1")
    P = PITCH[d]
    R = (k ** 2 + (dk / 2) ** 2) / (2 * k) * 0.9                    # dome radius through the rim (0.25 k rim height)
    rim = 0.25 * k
    head = _cyl(dk / 2, 0, rim) + (Pos(0, 0, k - R) * Sphere(R) & _cyl(dk / 2, rim, k))
    head -= _hex_socket(s, t, k)
    return head.fuse(_shank(d, P, L)).clean()


def socket_cap(d, L):
    """ISO 4762 hex socket head cap screw, M d x L: cylindrical head with its top edge chamfered, threaded to one pitch
    under the head, or over the standard's thread length b when the screw is longer than that."""
    dk, k, sw, t, b = _need(SOCKET_CAP, d, "ISO 4762")
    P = PITCH[d]
    c = 0.1 * d
    head = _cyl(dk / 2, 0, k - c) + _cone(dk / 2, dk / 2 - c, k - c, k)
    head -= _hex_socket(sw, t, k)
    return head.fuse(_shank(d, P, L, thread_len=b if L > b + P else None)).clean()


def flanged_button_head(d, L):
    """ISO 7380-2 hex socket button head with flange, M d x L."""
    dc, dk, k, c, s, t = _need(FLANGED_BUTTON, d, "ISO 7380-2")
    P = PITCH[d]
    R = ((k - c) ** 2 + (dk / 2) ** 2) / (2 * (k - c))
    flange = _cyl(dc / 2, 0, c * 0.6) + _cone(dc / 2, dk / 2, c * 0.6, c)          # flange with a tapered rim
    dome = Pos(0, 0, k - R) * Sphere(R) & _cyl(dk / 2, c, k)
    head = flange.fuse(dome).clean() - _hex_socket(s, t, k)
    return head.fuse(_shank(d, P, L)).clean()


def countersunk(d, L):
    """ISO 10642 hex socket countersunk, M d x L (L includes the head). Head top at z = 0, cone below."""
    dk, k, s, t = _need(COUNTERSUNK, d, "ISO 10642")
    P = PITCH[d]
    hc = (dk - d) / 2                                                 # 90° cone up to the actual head dia, then the rim
    head = _cone(d / 2, dk / 2, -k, -k + hc) + _cyl(dk / 2, -k + hc - 0.001, 0)
    head -= _hex_socket(s, t, 0)
    return head.fuse(_shank(d, P, L - k).moved(Pos(0, 0, -k))).clean()


def wood_flat(size, L):
    """Phillips 82° flat head wood screw, ASME B18.6.1: head top at z = 0, partly threaded, gimlet point."""
    d, tpi, dh, kh, ph = _need(WOOD, size, "wood screw")
    P = 25.4 / tpi
    root = 0.66 * d
    hc = (dh - d) / 2 / tan(radians(41))                             # 82° under-head cone, flat rim above it
    head = _cone(d / 2, dh / 2, -kh, -kh + hc) + _cyl(dh / 2, -kh + hc - 0.001, 0)
    head -= _phillips(ph, 0, dh)
    tl = 2 / 3 * L
    th = thread(d, P, tl, z_tip=-L, profile="wood", root=root)
    g = 2.5 * root                                                    # gimlet point: thread runs out onto a cone
    th = th & _cone(0.05, 0.05 + (d / 2) * 40 / g, -L, -L + 40)
    shank = _cyl(0.94 * d / 2, -L + tl, -kh + 0.01)                 # sits on the thread's flat top: no overlap with the helix
    s = head.fuse(shank).fuse(th).clean()
    return s.solids()[0] if len(s.solids()) == 1 else s


def ball_plunger(d=3.0):
    """Hex socket ball plunger: threaded body from z = 0 (drive end) to L, ball proud at z = L. Steel, full thread."""
    b = _need(BALL_PLUNGER, d, "ball plunger")
    P = PITCH[d]
    body = thread(d, P, b["L"], z_tip=0.0)
    body = body - _hex_socket(b["s"], b["t"], 0.0).mirror(Plane.XY)                   # socket in the drive end
    body = body - _cyl(b["ball"] / 2 + 0.02, b["L"] - 1.2, b["L"] + 0.1)             # ball bore
    lip = _cone(b["ball"] / 2 + 0.02, b["ball"] / 2 * 0.86, b["L"] - 0.25, b["L"])    # spun-in lip keeps the ball
    body = body.fuse(_cyl(b["ball"] / 2 + 0.3, b["L"] - 0.25, b["L"]) - lip).clean()
    ball = Pos(0, 0, b["L"] + b["proud"] - b["ball"] / 2) * Sphere(b["ball"] / 2)
    return body, ball


def socket_nut(d=3.0):
    """Round socket ('Allen') nut from z = 0 (drive end, hex socket) to h (threaded end); bore at tap drill in the thread
    (the screw overlapping it is the engagement, as for inserts). 0.3 x 45° edges."""
    n = _need(SOCKET_NUT, d, "socket nut")
    r, h, t = n["od"] / 2, n["h"], n["thread"]
    body = _cyl(r - 0.3, 0, 0.3) + _cyl(r, 0.3, h - 0.3) + _cyl(r - 0.3, h - 0.3, h) + _cone(r - 0.3, r, 0, 0.3) + \
        _cone(r, r - 0.3, h - 0.3, h)
    body = body - _hex_socket(n["s"], h - t, 0.0).mirror(Plane.XY)
    return body - _cyl(TAP_DRILL[d] / 2, h - t - 0.1, h + 0.1)


def dowel(dd, L):
    """ISO 8734 hardened dowel, m6: chamfer one end, crowned other end; from z = 0 to L."""
    c = _need(DOWEL_CHAMFER, dd, "ISO 8734")
    p = _cyl(dd / 2, c, L - c) + _cone(dd / 2 - c, dd / 2, 0, c) + _cone(dd / 2, dd / 2 - 0.6 * c, L - c, L)
    return p


def heat_set_insert(d, flanged=False):
    """Knurled brass insert from z = 0 (top, flush) down to -L: body with two relief grooves (flanged: the flange is the
    top 0..-t), bore at tap drill (the screw's thread overlapping it is the engagement, same convention as tapped holes)."""
    h = _need(HEAT_SET_FLANGED if flanged else HEAT_SET, d, "heat-set insert")
    L, r = h["L"], h["od"] / 2
    b = _cyl(r, -L, 0)
    if flanged:
        b = b + _cyl(h["flange"][0] / 2, -h["flange"][1], 0)
    for z in (-L / 3, -2 * L / 3):
        b = b - (_cyl(r + 0.1, z - 0.3, z + 0.3) - _cyl(r - 0.25, z - 0.4, z + 0.4))
    return b - _cyl(TAP_DRILL[d] / 2, -L - 0.1, 0.1)


def heat_set_hole(d, extra=0.5, flat=False, flanged=False):
    """Cutter for the insert's hole entering at z = 0: insert hole `extra` deeper than the insert, 0.3 x 45° lead-in
    (flanged: a counterbore 0.3 over the flange, its depth, so the flange sits flush); 118° drill point if drilled, flat
    bottom (flat=True) if printed and the web below it is thin."""
    h = _need(HEAT_SET_FLANGED if flanged else HEAT_SET, d, "heat-set insert")
    r, depth = h["hole"] / 2, h["L"] + extra
    c = _cyl(r, -depth, 0.01) + _cone(r, r + 0.35, -0.3, 0.05)
    if flanged:
        c = c + _cyl(h["flange"][0] / 2 + 0.15, -h["flange"][1], 0.01)
    return c if flat else c + _cone(0.001, r, -depth - r / tan(radians(59)), -depth)


# ---- holes (cutters) ---------------------------------------------------------------------------------------------
def tapped_hole(d, thread_depth, through=False, total=None, entry=True, material=None):
    """Cutter for a tapped hole entering at z = 0: tap drill, 90° entry countersink to 1.1 d, plug-tap lead (3 P) plus
    relief (1 P) below the full thread, 118° drill point. through=True: drill and thread all the way (give `total`)."""
    P, dt = PITCH[d], TAP_DRILL[d]
    if material and thread_depth < ENGAGE[material] * d:
        raise ValueError(f"M{d} in {material}: {thread_depth:.1f} mm of thread is under {ENGAGE[material]} d")
    depth = total if through else thread_depth + 4 * P
    c = _cyl(dt / 2, -depth - (0.1 if through else 0), 0.01)
    if not through:
        c = c + _cone(0.001, dt / 2, -depth - dt / 2 / tan(radians(59)), -depth)
    if entry:
        c = c + _cone(dt / 2, 1.1 * d / 2 + 0.05, -(1.1 * d - dt) / 2 - 0.05, 0.05)
    return c


def drilled_hole(dia, depth, through=False):
    """Plain drilled hole with a 118° point (or through)."""
    c = _cyl(dia / 2, -depth - (0.1 if through else 0), 0.01)
    return c if through else c + _cone(0.001, dia / 2, -depth - dia / 2 / tan(radians(59)), -depth)


def clearance_hole(d, depth, cbore=None, csk=None, through=True):
    """ISO 273 medium clearance; cbore=(dia, depth) counterbore, or csk=(dia, angle°) countersink at the entry."""
    c = drilled_hole(CLEARANCE[d], depth, through)
    if cbore:
        c = c + _cyl(cbore[0] / 2, -cbore[1], 0.01)
    if csk:
        D, ang = csk
        h = (D - CLEARANCE[d]) / 2 / tan(radians(ang / 2))
        c = c + _cone(CLEARANCE[d] / 2, D / 2 + 0.01, -h, 0.01)
    return c


def engagement_ok(d, length, material):
    return length >= ENGAGE[material] * d

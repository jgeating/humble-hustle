"""Lineage: clones, white labels and where actuators are made (SCHEMA.md "Lineage drops").

candidates(acts)       spec-fingerprint pairs across brands (a lead, never evidence)
attach(acts, drops)    adds r["maker"], r["made_in"], r["lineage"] (links), r["lineage_group"]
"""
import itertools

FINGERPRINT = [("OD_mm", .03), ("L_mm", .04), ("mass_g", .05), ("T_peak_Nm", .05), ("T_rated_Nm", .06),
               ("ratio", .02), ("Kt_out_NmA", .05), ("R_ohm", .06), ("speed_noload_rpm", .06)]
GROUPING = {"white_label", "clone", "shared_platform", "licensed"}
CONF_RANK = {"confirmed": 3, "likely": 2, "suspected": 1, "unknown": 0, "ruled_out": -1}


def _close(a, b, tol):
    return a is not None and b is not None and abs(a - b) <= tol * max(abs(a), abs(b))


def _vkey(v):
    k = (v or "").lower().replace(" ", "")
    return "harmonicdrive" if k.startswith("harmonicdrive") else k[:6]   # six letters alone made Harmonic Drive the Nanjing firm Harmony-Motor


def candidates(acts):
    """Pairs of different brands agreeing on >= 3 fingerprint fields with at most one disagreement."""
    out = []
    for a, b in itertools.combinations(acts, 2):
        if _vkey(a["vendor"]) == _vkey(b["vendor"]):
            continue
        both = [k for k, _ in FINGERPRINT if a.get(k) is not None and b.get(k) is not None]
        same = [k for k, t in FINGERPRINT if _close(a.get(k), b.get(k), t)]
        if len(same) >= 3 and len(both) - len(same) <= 1:
            out.append({"a": a["id"], "b": b["id"], "match": same,
                        "differ": [k for k in both if k not in same]})
    return sorted(out, key=lambda p: -len(p["match"]))


class _UF:
    def __init__(self):
        self.p = {}

    def find(self, x):
        self.p.setdefault(x, x)
        while self.p[x] != x:
            self.p[x] = self.p[self.p[x]]
            x = self.p[x]
        return x

    def join(self, a, b):
        self.p[self.find(a)] = self.find(b)


def attach(acts, drops):
    lin = [d for d in drops if d.get("kind") == "lineage"]
    vendors, links = {}, []
    for d in lin:
        for v in d.get("vendors", []):
            k = _vkey(v.get("vendor"))
            if CONF_RANK.get(v.get("confidence"), 0) >= CONF_RANK.get((vendors.get(k) or {}).get("confidence"), -2):
                vendors[k] = dict(v, drop=d.get("drop"))
        for ln in d.get("links", []):
            links.append(dict(ln, drop=d.get("drop")))
    ids = {r["id"] for r in acts}
    by_vendor = {}
    for r in acts:
        by_vendor.setdefault(_vkey(r["vendor"]), []).append(r)
    uf, uf_v = _UF(), _UF()
    per_id = {}
    for ln in links:
        mem = ln.get("members", [])
        prods = [m for m in mem if m in ids]
        vend = [_vkey(m[7:]) for m in mem if isinstance(m, str) and m.startswith("vendor:")]
        for m in prods:
            per_id.setdefault(m, []).append(ln)
        for v in vend:
            for r in by_vendor.get(v, []):
                per_id.setdefault(r["id"], []).append(ln)
        grouping = ln.get("relation") in GROUPING and CONF_RANK.get(ln.get("confidence"), 0) >= 1
        if grouping:
            for x, y in zip(prods, prods[1:]):
                uf.join(x, y)
            for x, y in zip(vend, vend[1:]):
                uf_v.join(x, y)
    sizes, vsizes = {}, {}
    for r in acts:
        sizes[uf.find(r["id"])] = sizes.get(uf.find(r["id"]), 0) + 1
    vk = {_vkey(r["vendor"]) for r in acts}
    for v in vk:
        vsizes[uf_v.find(v)] = vsizes.get(uf_v.find(v), 0) + 1
    for r in acts:
        v = vendors.get(_vkey(r["vendor"]))
        if v and _vkey(r["vendor"]) == "harmonicdrive" and (v.get("vendor") or "").split("(")[0].strip().lower() != r["vendor"].lower():
            v = None   # three sister companies: an entry about one says nothing of the others
        r["maker"] = {k: v.get(k) for k in ("legal_entity", "legal_entity_local", "hq", "made_in", "made_in_basis",
                                             "role", "confidence", "drop")} if v else None
        own = sorted(per_id.get(r["id"], []), key=lambda ln: -CONF_RANK.get(ln.get("confidence"), 0))
        r["lineage"] = [{k: ln.get(k) for k in ("members", "relation", "made_by", "made_in", "confidence",
                                                 "evidence", "notes", "drop")} for ln in own]
        made = next((ln.get("made_in") for ln in own if ln.get("made_in")
                     and ln.get("relation") in GROUPING and CONF_RANK.get(ln.get("confidence"), 0) >= 2), None)
        r["made_in"] = made or (v or {}).get("made_in") or None
        g = uf.find(r["id"])
        if sizes[g] > 1:
            r["lineage_group"] = "product:" + g
        elif vsizes.get(uf_v.find(_vkey(r["vendor"])), 0) > 1:
            r["lineage_group"] = "vendor:" + uf_v.find(_vkey(r["vendor"]))
        else:
            r["lineage_group"] = None
    return {"n_links": len(links), "n_vendor_entries": len(vendors),
            "n_grouped": sum(1 for r in acts if r["lineage_group"])}

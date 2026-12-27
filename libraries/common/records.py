"""Drop loading, number cleaning, plausibility flags, duplicate merge and tiering shared by the libraries.

Factored out of actuators/build_actuators.py on 2026-12-13 without changing its output (the actuator build
was rebuilt and diffed against the pre-refactor build). Every function takes the library's field lists as
arguments, so a library keeps its schema in its own builder.
"""
import glob
import json
import math
import os
import re


def slug(s):
    return re.sub(r"[^a-z0-9]+", "_", (s or "").lower()).strip("_")


def num(v):
    if v is None or isinstance(v, bool):
        return None
    if isinstance(v, (int, float)):
        return float(v) if math.isfinite(v) else None
    try:
        return float(str(v).replace(",", "").strip())
    except ValueError:
        return None


def host(u):
    return re.sub(r"^https?://(www\.)?", "", u or "").split("/")[0].lower()


def load_drops(globs, repo):
    """Every JSON drop matched by globs, sorted by path ("fills" drops last); unreadable files come back as {"path", "error"}."""
    drops = []
    paths = sorted({p for g in globs for p in glob.glob(g, recursive=True)})
    for p in paths:
        try:
            d = json.load(open(p, encoding="utf-8"))
        except (json.JSONDecodeError, UnicodeDecodeError) as e:
            drops.append({"path": p, "error": f"unreadable: {e}"})
            continue
        if isinstance(d, list):
            d = {"drop": os.path.basename(p), "records": d}
        d["path"] = os.path.relpath(p, repo) if p.startswith(repo) else "~/" + os.path.relpath(p, os.path.expanduser("~"))
        d.setdefault("drop", os.path.splitext(os.path.basename(p))[0])
        drops.append(d)
    # a drop marked "fills": true only adds to products on file, so it loads last: the full record stays the base, with its own
    # first source (the link beside the price), kind and status
    return sorted(drops, key=lambda d: bool(d.get("fills")))


def implausible(r, plausible):
    """Flags 'implausible:<field>' for values outside the library's PLAUSIBLE ranges (flag only, never change)."""
    return [f"implausible:{k}" for k, (lo, hi) in plausible.items() if r.get(k) is not None and not lo <= r[k] <= hi]


def merge(base, new, num_fields, text_fields, commercial, agree_tol, basis_fields=()):
    """Fold a duplicate record into base; agreement corroborates, disagreement flags. Every field is kept.
    basis_fields: text fields where a stated value replaces "unknown" and two stated values conflict."""
    off = len(base["sources"])  # new's field_src indices point into its own sources; shift them
    nsrc0 = new.get("field_src") or {}
    sup = {f: ref for f, ref in (new.get("supersedes") or {}).items() if isinstance(ref, str) and ref.startswith("reviews/")}
    for f, ref in sup.items():  # a correction against a review finding replaces the value and clears its stale flags
        base.setdefault("superseded", []).append({"field": f, "was": base.get(f), "by": new["drops"][0], "ref": ref})
        base[f] = new.get(f)
        (base.get("field_src") or {}).pop(f, None)   # the old source backed the old value
        if isinstance(nsrc0.get(f), int):
            base.setdefault("field_src", {})[f] = nsrc0[f] + off
        stale = {f"doubt:{f}", "payload_is_maximum" if f == "payload_kg" else ""}   # said about the old value; the correction files its own
        base["flags"] = [x for x in base["flags"] if x not in stale]
        base["flags"] = [x for x in base["flags"] if not (x.startswith(f"conflict:{f}:") or x.split(":")[2:3] == [f])]
    base["flags"] = [x for x in base["flags"] if not ((sup or new.get("settled")) and x in (new.get("clears") or []))]   # flags a correction, or a review that confirms the value, settles by name
    if sup and new.get("clears_extra"):   # extra figures the maker's sheet disproves, by key
        base["specs_extra"] = [e for e in base.get("specs_extra") or [] if not (isinstance(e, dict) and e.get("key") in new["clears_extra"])]
    # order-independent: when the correction was loaded first (base), the older value arriving now is the superseded one
    bsup = {f: ref for f, ref in (base.get("supersedes") or {}).items() if isinstance(ref, str) and ref.startswith("reviews/")}
    for f, ref in bsup.items():
        if f not in sup and new.get(f) is not None:
            base.setdefault("superseded", []).append({"field": f, "was": new.get(f), "by": base["drops"][0], "ref": ref})
    if sup:
        base["supersedes"] = dict(base.get("supersedes") or {}, **sup)   # later merges must keep respecting it
    done = set(sup) | set(bsup)
    new = dict(new, **{f: None for f in done}, flags=[x for x in new.get("flags", [])
                                                     if not any(x.startswith(f"conflict:{f}:") or x.split(":")[2:3] == [f] for f in done)])
    # independent = the new drop cites at least one website the row did not already cite (TIERS.md T4)
    indep = bool({_host(s.get("url")) for s in new["sources"]} - {_host(s.get("url")) for s in base["sources"]})
    nsrc = nsrc0
    for f in num_fields:
        a, b = base.get(f), new.get(f)
        if a is None and b is not None:
            base[f] = b
            base.setdefault("filled_by", {})[f] = new["drops"][0]
            if isinstance(nsrc.get(f), int):
                base.setdefault("field_src", {})[f] = nsrc[f] + off
        elif a is not None and b is not None and f not in commercial:
            if abs(a - b) > agree_tol * max(abs(a), abs(b), 1e-9):
                base["flags"].append(f"conflict:{f}:{a} vs {b} ({new['drops'][0]})")
            elif indep:
                base.setdefault("agree", set()).add(f)
        elif f == "price_usd" and a and b and abs(a - b) > 0.15 * max(a, b):
            base.setdefault("price_alt", []).append({"usd": b, "drop": new["drops"][0],
                                                     "route": new.get("price_route")})
    for f in text_fields + ["price_breaks"]:
        a, b = base.get(f), new.get(f)
        if b not in (None, "", []) and (a in (None, "", []) or (a == "unknown" and f not in basis_fields)):   # "unknown" says nothing, so a stated value wins
            base[f] = new[f]
    # a field no list names (related, vendor_id, seller_role, a yes/no) is still kept when the row lacks it, whichever drop came first
    own = {"id", "name", "vendor", "field_src", "field_src_null", "sources", "images", "flags", "drops", "supersedes", "superseded", "clears", "clears_extra", "settled",
           "specs_extra", "agree", "filled_by", "tier", "derived", "work_notes", *num_fields, *text_fields, *basis_fields, *done}
    for f, v in new.items():
        if f not in own and v not in (None, "", [], {}) and base.get(f) in (None, "", [], {}, "unknown"):
            base[f] = v
    if new.get("images"):  # pictures from every drop are kept, first seen first (SCHEMA_COMMON.md)
        seen = {i.get("url") for i in base.get("images") or [] if isinstance(i, dict)}
        base["images"] = list(base.get("images") or []) + [i for i in new["images"] if isinstance(i, dict) and i.get("url") not in seen]
    for f in basis_fields:
        a, b = base.get(f), new.get(f)
        if a == "unknown" and b not in (None, "", "unknown"):
            base[f] = b
            base.setdefault("filled_by", {})[f] = new["drops"][0]
        elif a not in (None, "", "unknown") and b not in (None, "", "unknown") and a != b:
            base["flags"].append(f"conflict:{f}:{a} vs {b} ({new['drops'][0]})")
    ex = {(e.get("key"), e.get("basis")) for e in base.get("specs_extra") or []}
    for e in new.get("specs_extra") or []:
        if (e.get("key"), e.get("basis")) not in ex:
            e = dict(e)
            if isinstance(e.get("src"), int):
                e["src"] += off
            base.setdefault("specs_extra", []).append(e)
    base["sources"] += new["sources"]
    base["drops"] = sorted(set(base["drops"] + new["drops"]))
    done = {x for r, ok in ((base, bsup or base.get("settled")), (new, sup or new.get("settled"))) if ok for x in r.get("clears") or []}
    base["flags"] = sorted(set(base["flags"] + new.get("flags", [])) - done)   # whichever came first, a settled flag stays settled
    if done:
        base["clears"] = sorted(done)
        base["settled"] = base.get("settled") or new.get("settled") or True


def _host(u):  # case kept as the actuator builder had it (merge's independence test)
    return re.sub(r"^https?://(www\.)?", "", u or "").split("/")[0]


def tier(r, key_fields):
    """T4 when a drop citing a different website agrees on one of key_fields; else T5 (protocol TIERS.md)."""
    agree = r.get("agree", set())
    return "T4" if len(r["drops"]) > 1 and (set(key_fields) & agree) else "T5"

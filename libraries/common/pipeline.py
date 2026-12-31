"""The build steps every benchmark library repeats, so a library's builder holds only its schema and its physics.

A builder (see template/build_LIB.py) defines NUM_FIELDS, TEXT_FIELDS, PLAUSIBLE, a clean(raw, drop) that calls
clean_base, a dup_key(r), a merge_dup(base, new) that calls rec.merge, and a derive(r); then it calls, in order:

    drops = rec.load_drops([<lib>/drops/*.json], REPO)
    rows, problems = ingest(drops, clean, dup_key, merge_dup)
    unique_ids(rows); problems += spotcheck(rows, <lib>/reviews)
    ... per row: rec.implausible, derive, cited_but_null, rec.tier ...
    write(<lib dir>, "<name>", "<rows key>", rows, meta, registry_rows)   # data/, explorer/, viewer files

Nothing here changes a value a drop filed: problems are reported, findings become flags.
"""
import argparse
import datetime
import collections
import glob
import json
import os
import re
import shutil
import sys

from . import records as rec, levels, flag_text, progress, privacy, renown

COMMON = os.path.dirname(os.path.abspath(__file__))
VIEWER = ("scatter.js", "scatter.css", "gallery.js", "gallery.css", "mobile.css", "mobile.js", "role.js", "limits.js", "share.js", "glossary.js", "varpick.js", "select.js")  # copied beside every library page; common/explorer/ is the truth


def clean_base(raw, drop, num_fields, required, id_parts, fx=None, price=None):
    """The part of clean() every library shares: numbers coerced, required fields checked, id slugged from id_parts,
    sources normalised and tagged with the drop, flags/drops lists started; optional currency conversion.
    price = (usd_field, unit_required or None). Returns (row, problems); row is None when a required field is missing."""
    r = dict(raw)
    for f in num_fields:
        if f in r:
            r[f] = rec.num(r[f])
    miss = [f for f in required if not (r.get(f) if isinstance(f, str) else any(r.get(x) for x in f))]
    if miss:
        return None, ["missing " + ", ".join(f if isinstance(f, str) else "/".join(f) for f in miss)]
    r["id"] = rec.slug(r.get("id") or "_".join(str(next((r[x] for x in (p if isinstance(p, tuple) else (p,)) if r.get(x)), ""))
                                               for p in id_parts))
    probs = []
    if fx and price:
        usd, unit = price
        cur, p = (r.get("price_currency_orig") or "").upper(), rec.num(r.get("price_orig"))
        if r.get(usd) is None and p and cur in fx and (unit is None or (r.get("price_unit") or "") == unit):
            r[usd] = round(p * fx[cur], 2)
            src = r.get("field_src") or {}
            if isinstance(src.get("price_orig"), int):
                src.setdefault(usd, src["price_orig"])   # the converted price rests on the same page
            if cur != "USD":
                r.setdefault("flags", []).append(f"price_converted_{cur.lower()}")
    srcs = r.get("sources") or []
    if not srcs:
        probs.append("no sources")
    r["sources"] = [s if isinstance(s, dict) else {"url": str(s)} for s in srcs]
    for s in r["sources"]:
        s.setdefault("drop", drop)
    x = r.get("specs_extra")
    if x and not (isinstance(x, list) and all(isinstance(e, dict) and e.get("key") for e in x)):   # any other shape crashes the detail pane
        probs.append("specs_extra must be a list of {key, value, unit}: left out")
        r.pop("specs_extra")
    r["flags"] = list(r.get("flags") or [])
    r["drops"] = [drop]
    return r, probs


def enum(r, field, allowed, default, aliases=None):
    """Normalise a category-like text field to one of allowed (after aliases); unknown -> default + a problem."""
    v = (r.get(field) or "").lower().replace("-", "_").replace(" ", "_").replace("/", "_") or default
    v = (aliases or {}).get(v, v)
    if v is not None and v not in allowed:
        r[field] = default
        return [f"{field} '{v}' -> {default}"]
    r[field] = v
    return []


def ingest(drops, clean, dup_key, merge_dup, label=lambda raw: raw.get("id") or raw.get("name") or "?", fill_by_id=False):
    """Clean every record of every drop and fold duplicates (same dup_key) into the first one seen.
    fill_by_id: a drop record that names an explicit "id" already seen folds into that record even when it adds a
    field of the dup_key (a fill drop adding outer_w_mm would otherwise make a second record).
    Two records of one drop with the same dup_key but different explicit ids stay apart (variants a maker prints
    under one name); a later drop naming that name merges into the first."""
    rows, problems, by_key, by_id, origin = [], [], {}, {}, {}
    for d in drops:
        if "error" in d:
            problems.append(f"{d['path']}: {d['error']}")
            continue
        for raw in d.get("records", []):
            r, pr = clean(raw, d["drop"])
            problems += [f"{d['path']}: {label(raw)}: {x}" for x in pr]
            if r is None:
                continue
            k = dup_key(r)
            o = origin.get(k)  # one drop filing two explicit ids under one key means two products (maker variants)
            if raw.get("id") and o and o[0] == d["drop"] and o[1] and o[1] != raw["id"]:
                k = k + "#" + str(raw["id"])
            tgt = by_key.get(k)
            if tgt is None and fill_by_id and raw.get("id"):
                tgt = by_id.get(r["id"])
            if tgt is not None:
                merge_dup(tgt, r)
            else:
                by_key[k] = r
                origin.setdefault(k, (d["drop"], raw.get("id")))
                rows.append(r)
                by_id.setdefault(r["id"], r)
    return rows, problems


def unique_ids(rows):
    seen = set()
    for r in rows:
        while r["id"] in seen:
            r["id"] += "_b"
        seen.add(r["id"])


def spotcheck(rows, reviews_dir, ids=lambda r: r.get("ids") or [r["id"]]):
    """Spot-check findings from reviews/*_spotcheck_flags.json ride on the record as flags; the data stays as filed.
    File format: {"flags": {"<record id>": ["spotcheck:..."]}, "patterns": {"<regex on id>": ["spotcheck:..."]}}."""
    spot, pats = {}, {}
    for f in sorted(glob.glob(os.path.join(reviews_dir, "*_spotcheck_flags.json"))):
        j = json.load(open(f, encoding="utf-8"))
        for rid, fl in j.get("flags", {}).items():
            spot.setdefault(rid, []).extend(fl)
        for rx, fl in j.get("patterns", {}).items():
            pats.setdefault(rx, []).extend(fl)
    for r in rows:
        r["flags"] += [f for i in ids(r) for f in spot.pop(i, [])] + [f for rx, fl in pats.items() if re.search(rx, r["id"]) for f in fl]
        fixed = {s["field"] for s in r.get("superseded") or []}   # a review finding a later drop corrected is closed
        if fixed:
            r["flags"] = [f for f in r["flags"] if not (f.startswith("spotcheck:") and f.split(":")[2:3] and f.split(":")[2] in fixed)]
    return [f"spot-check flag for unknown id {rid}" for rid in spot]


def cited_but_null(r):
    """A field_src entry whose value the drop left null moves to field_src_null and is flagged (linkcheck --strict)."""
    for f in [f for f in (r.get("field_src") or {}) if "." not in f and r.get(f) is None]:
        r.setdefault("field_src_null", {})[f] = r["field_src"].pop(f)
        r["flags"].append(f"cited_but_null:{f}")


def drops_meta(drops):
    return [{"drop": d.get("drop"), "path": d["path"], "n": len(d.get("records", [])), "author": d.get("author"),
             "date": d.get("date"), "blocked": d.get("blocked", []), "leads": d.get("leads", [])} for d in drops]


def today():
    return datetime.date.today().isoformat()


def registry(rows, num_fields, keys, note, extra=None, more_missing=None):
    """data/registry.json body: what is already ingested and which numbers each record still lacks (for sweeps).
    extra(r) -> dict of more keys per record; more_missing(r) -> list of non-numeric gaps (e.g. ["joints"])."""
    return {"built": today(), "n": len(rows), "note": note,
            "records": [dict({k: r.get(k) for k in keys}, **(extra(r) if extra else {}),
                             missing=[k for k in num_fields if r.get(k) is None] + (more_missing(r) if more_missing else []))
                        for r in rows]}


def copy_viewer(explorer_dir, files=VIEWER):
    os.makedirs(explorer_dir, exist_ok=True)
    for f in files:
        shutil.copy(os.path.join(COMMON, "explorer", f), os.path.join(explorer_dir, f))


SHARD = 128
PHOTO_MB = 350   # all <lib>/photos still on the site, not at photos.humblehustle.dev (site manager 2026-12-23: GitHub Pages caps the whole site at 1 GB)
TABLE_FLAGS = ("implausible", "conflict", "basis", "check")  # the flags the explorer table shows; the rest wait in the shards


def split_detail(expl, name, rows, detail):
    """Explorer list + detail shards (site budget: under 8 MB of JSON before the page is usable).
    Keys in `detail` leave the list rows and go to explorer/<name>_detail/NNN.json, a list of SHARD dicts;
    row i is shard i // SHARD, item i % SHARD (scatter.js fetches it when the record is opened). The list keeps
    the table's flags only. No value changes; data/<name>.json stays the full truth."""
    d = os.path.join(expl, name + "_detail")
    shutil.rmtree(d, ignore_errors=True)
    os.makedirs(d)
    out = []
    for i in range(0, len(rows), SHARD):
        part = [{k: r[k] for k in detail if r.get(k) not in (None, [], {}, "")} for r in rows[i:i + SHARD]]
        with open(os.path.join(d, "%03d.json" % (i // SHARD)), "w", encoding="utf-8") as f:
            json.dump(part, f, ensure_ascii=False, separators=(",", ":"))
    for r in rows:
        o = {k: v for k, v in r.items() if k not in detail and v is not None}  # absent reads as null
        fl = [f for f in r.get("flags") or [] if f.startswith(TABLE_FLAGS)]
        if fl:
            o["flags"] = fl
        if o.get("co") == o.get("vendor"):    # scatter.js reads the vendor when no other company name is given
            o.pop("co", None)
        if o.get("missing") == []:
            del o["missing"]
        out.append(o)
    # the commonest text of a key that most rows share is kept once in meta["defaults"]; scatter.js puts it back
    dflt = {}
    for k in ("category", "seller_role", "form_factor", "form_basis"):
        n = collections.Counter(o[k] for o in out if isinstance(o.get(k), str))
        if len(out) > 5000 and n and all(k in o for o in out):
            dflt[k] = n.most_common(1)[0][0]
    for o in out:
        for k, v in dflt.items():
            if o[k] == v:
                del o[k]
    return out, dflt


def attach_photos(lib_dir, *row_lists):
    """data/photos.json (common/tools/photos.py): every product picture the record's own pages declare, full size."""
    libs = os.path.dirname(os.path.abspath(lib_dir))
    fs = []
    for dp in glob.glob(os.path.join(libs, "*", "photos")):   # photos at photos.humblehustle.dev take no room on the site
        lst = os.path.join(os.path.dirname(dp), "photos_hosted.txt")
        away = set(open(lst).read().split()) if os.path.exists(lst) else set()
        fs += [os.path.join(dp, f) for f in os.listdir(dp) if f not in away]
    mb = sum(os.path.getsize(f) for f in fs) / 1e6
    print(f"photos: {len(fs)} files, {mb:.0f} MB on the site itself (budget {PHOTO_MB} MB)")
    assert mb <= PHOTO_MB, "photos over the site budget: move them off the site (common/tools/photos_host.py <lib>)"
    p = os.path.join(lib_dir, "data", "photos.json")
    nf = os.path.join(lib_dir, "photo_notes.json")   # {"<record id> <file>": "the model printed on it"}: a sibling's picture says so
    notes = json.load(open(nf, encoding="utf-8")) if os.path.exists(nf) else {}
    by = json.load(open(p, encoding="utf-8"))["by_id"] if os.path.exists(p) else {}
    for rs in row_lists:
        for r in rs or []:
            if by.get(r.get("id")):   # the maker's own URL stays in data/photos.json ("orig")
                once = {ph["src"]: ph for ph in reversed(by[r["id"]]) if ph.get("src")}   # the same file twice shows once
                r["photos"] = [{k: v for k, v in ph.items() if k in ("src", "w", "h", "credit", "page")} for ph in by[r["id"]] if ph.get("src") and once[ph["src"]] is ph]
                for ph in r["photos"]:
                    if (m := notes.get(f"{r['id']} {os.path.basename(ph['src'])}")):
                        ph["credit"] = f"Shows the {m}, a sibling · {ph.get('credit') or ''}".rstrip(" ·")


def write(lib_dir, name, rows_key, rows, meta, reg, explorer_rows=None, lib=None, detail=None):
    """data/<name>.json (indented, diffable), data/registry.json, explorer/<name>.json (compact) and the viewer.
    lib: a key of levels.LEVELS; stamps level, missing and checked on every row first (explorer rows too).
    detail: keys the explorer loads only when a record is opened (see split_detail)."""
    out, expl = os.path.join(lib_dir, "data"), os.path.join(lib_dir, "explorer")
    if lib in levels.LEVELS:
        th = levels.thumbs_of(expl)
        for rs in (rows, explorer_rows or []):
            levels.stamp(lib, rs, os.path.join(lib_dir, "reviews"), th)
        meta["levels"] = {k: sum(r["level"] == k for r in rows) for k in (0, 1, 2)}
        meta["checked"] = sum(r["checked"] for r in rows)
    attach_photos(lib_dir, rows, explorer_rows)
    if lib in levels.LEVELS:   # per-record progress chain and blockers (owner 2026-12-16; common/progress.py)
        drafts = {os.path.basename(f)[:-5] for f in glob.glob(os.path.join(lib_dir, "recad", "draft", "*.json"))}
        for rs in (rows, explorer_rows or []):
            progress.attach(lib, rs, drafts=drafts)
        meta["progress"] = progress.summary(rows)
    for rs in (rows, explorer_rows or []):   # flags in plain words for readers (common/flag_text.py)
        for r in rs:
            r["doubts"] = flag_text.doubts(r.get("flags"))
            if r.get("notes") and not r.get("work_notes"):   # working notes out of what readers see
                r["notes"], r["work_notes"] = flag_text.reader_notes(r["notes"])
    if detail and "flags" in detail:
        detail = tuple(detail) + ("doubts", "work_notes")
    if detail:
        detail = tuple(detail) + ("progress", "photos")
        page = os.path.join(expl, "index.html")   # a field the chart plots must be in the list, or its view opens empty
        plotted = set(re.findall(r"\(r\) => r\.(\w+)\]", open(page, encoding="utf-8").read())) if os.path.exists(page) else set()
        assert not plotted & set(detail), f"{name}: plotted but kept back for the detail pane: {sorted(plotted & set(detail))}"
    meta["companies"] = renown.stamp(lib or name, rows, explorer_rows, own=os.path.join(lib_dir, "companies.json"))   # well-known makers first (common/renown.py)
    privacy.check(rows, name)   # no email that names a person (public repo)
    os.makedirs(out, exist_ok=True)
    json.dump({"meta": meta, rows_key: rows}, open(os.path.join(out, name + ".json"), "w"), ensure_ascii=False, indent=0)
    json.dump(reg, open(os.path.join(out, "registry.json"), "w"), ensure_ascii=False, indent=0)
    copy_viewer(expl)
    if detail:
        m = dict(meta, detail={"dir": name + "_detail", "n": SHARD})
        lst, dflt = split_detail(expl, name, explorer_rows if explorer_rows is not None else rows, detail)
        if dflt:
            m["defaults"] = dflt
        with open(os.path.join(expl, name + ".json"), "w", encoding="utf-8") as f:
            json.dump({"meta": m, rows_key: lst}, f, ensure_ascii=False, separators=(",", ":"))
    elif explorer_rows is None:
        shutil.copy(os.path.join(out, name + ".json"), os.path.join(expl, name + ".json"))
    else:
        json.dump({"meta": meta, rows_key: explorer_rows}, open(os.path.join(expl, name + ".json"), "w"), ensure_ascii=False)


def report(summary, problems, check):
    print(summary)
    for p in problems[:40]:
        print("  !", p)
    return 1 if (check and problems) else 0


def main(build):
    ap = argparse.ArgumentParser()
    ap.add_argument("--check", action="store_true", help="exit 1 on any schema problem")
    sys.exit(build(ap.parse_args().check))

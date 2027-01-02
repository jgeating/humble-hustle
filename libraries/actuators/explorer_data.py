"""Write the explorer's copy of the actuator data, split for a fast first paint (owner 2026-12-15: "feels slow").

    explorer/actuators.json            meta + every record with the fields the chart, table, filters and sidebar
                                       read (compact JSON); the heavy detail keys below are taken out
    explorer/actuators_detail/NNN.json the detail keys of SHARD records each, {"recs": [{...}, ...], "twins": {id: [...]}},
                                       fetched when a record's detail panel opens (record i is recs[i % SHARD] of shard i // SHARD)
    explorer/actuators_more.json       meta.drops and the de-duplicated lineage links, fetched by the Sources tab
    explorer/meta.json                 the meta alone, plus detail_motors
    explorer/motors.json               every motor without the MOTOR_DETAIL keys (a list)
    explorer/motors_detail/NNN.json    the motors' detail keys, SHARD records each, by position as above
    explorer/thumbs_motors.json        the motor thumbnails alone ("m:<id>" keys of thumbs.json)

data/actuators.json stays the full truth; no value is changed here, keys are only moved or (UNUSED) left out.
"""
import json
import os
import shutil

import reader

SHARD = 64
LATE = ("price_orig", "price_currency_orig", "Kt_basis", "R_basis", "R_basis_how", "I_basis", "km_ways", "ts_curve", "qty", "comm", "ip_rating")   # shown only in an open record, both lists
DETAIL = LATE + ("specs_extra", "sources", "lineage", "links", "maker", "doubts", "notes", "price_breaks", "motor_ref", "integration",
          "class_basis", "efficiency_cond", "T_backdrive_cond", "backdrivable_cond", "progress", "photos", "fw", "fit", "risk_why", "price_route")
UNUSED = ("flags", "compared", "clears", "clears_extra", "settled", "field_src", "filled_by", "drops", "agree", "images", "price_date", "price_alt", "work_notes", "vendor_id",
          "seller_role", "temp_ambient_min_C", "image_kind", "image_local", "from_actuators", "superseded", "supersedes")  # the viewer never reads these; in data/ only
UNUSED_DERIVED = ("Trated_per_kg", "J_how", "Km_how", "FoM3")   # how Km was worked out is told in the progress chain
# motors (owner 2026-12-18 via the site master): the motor page fetches meta.json + motors.json first and these
# detail shards when a record opens, so it no longer parses the actuator file up front
MOTOR_DETAIL = LATE + ("sources", "links", "maker", "doubts", "notes", "specs_extra", "progress", "photos", "tq_ref", "class_basis",
                "dims", "prop_test", "url", "buy_note", "topology_full", "status", "lead_time")
META_LAZY = ("clone_candidates", "drops")  # twins go to the shards, drops to actuators_more.json


def _dump(obj, path):
    with open(path, "w", encoding="utf-8") as f:
        json.dump(obj, f, ensure_ascii=False, separators=(",", ":"))


def lineage_links(acts):
    """Unique lineage links in record order, keyed as the Sources tab keys them (members + relation)."""
    seen, out = set(), []
    for r in acts:
        for l in r.get("lineage") or []:
            k = json.dumps(l.get("members"), ensure_ascii=False, separators=(",", ":")) + str(l.get("relation"))
            if k not in seen:
                seen.add(k)
                out.append(l)
    return out


def needed_est(r, own):
    """The estimates the page can show: only where the record has no own value (site budget: 8 MB before the page is usable)."""
    return {k: e for k, e in (r.get("est") or {}).items() if own(r, k) is None}


def own_actuator(r, k):
    d = r.get("derived") or {}
    return d.get("Km_motor_side" if k == "Km_motor" else k)


def own_motor(r, k):
    return r.get("Km") if k == "Km" else (r.get("derived") or {}).get(k)


PER_MAKER = ("co", "fame", "country", "made_in", "made_cc", "vendor_local")


def share_makers(slim):
    """What every record of a maker repeats, once per maker: {vendor: {field: value}}, taken out of the records.
    The page puts it back on load (explorer/app.js withMakers). A field that differs within a maker stays on the records."""
    by, out = {}, {}
    for r in slim:
        by.setdefault(r["vendor"], []).append(r)
    for v, rows in by.items():
        for k in PER_MAKER:
            x = rows[0].get(k)
            if x is not None and all(r.get(k) == x for r in rows):
                out.setdefault(v, {})[k] = x
                for r in rows:
                    del r[k]
    return out


def write(explorer, meta, acts):
    os.makedirs(explorer, exist_ok=True)
    twins = {}
    for p in meta.get("clone_candidates") or []:
        for k in (p.get("a"), p.get("b")):
            twins.setdefault(k, []).append(p)
    slim = [{k: ({dk: dv for dk, dv in v.items() if dk not in UNUSED_DERIVED and dv is not None and not (dk == "in_focus" and dv is False)} if k == "derived" else v)
             for k, v in r.items() if k not in DETAIL and k not in UNUSED and v not in (None, "", [], {})} for r in ({**a, "est": needed_est(a, own_actuator)} for a in acts)]
    m = {k: v for k, v in meta.items() if k not in META_LAZY}
    m["detail"] = {"dir": "actuators_detail", "shard": SHARD, "n": (len(acts) + SHARD - 1) // SHARD}
    _dump({"meta": m, "makers": share_makers(slim), "actuators": slim}, os.path.join(explorer, "actuators.json"))
    _dump(m, os.path.join(explorer, "meta.json"))  # the same meta, alone: pages that do not need the actuators read this
    d = os.path.join(explorer, "actuators_detail")
    shutil.rmtree(d, ignore_errors=True)
    os.makedirs(d)
    for s in range(m["detail"]["n"]):
        part = [reader.for_page(r) for r in acts[s * SHARD:(s + 1) * SHARD]]
        _dump({"recs": [{k: r[k] for k in DETAIL if k in r} for r in part],  # by position: ids are not unique
               "twins": {r["id"]: twins[r["id"]] for r in part if r["id"] in twins}},
              os.path.join(d, f"{s:03d}.json"))
    _dump({"drops": meta.get("drops") or [], "lineage_links": lineage_links(acts)},
          os.path.join(explorer, "actuators_more.json"))


def split_thumbs(explorer):
    """explorer/thumbs_motors.json: only the motor pictures ("m:<id>" keys) of thumbs.json, so the motor page skips the
    actuators' 4-5 MB of thumbnails. thumbs.json stays whole for the actuator page."""
    p = os.path.join(explorer, "thumbs.json")
    if not os.path.exists(p):
        return 0
    t = json.load(open(p, encoding="utf-8"))
    by = {k: v for k, v in t["by_id"].items() if k.startswith("m:")}
    keys = set(by.values())
    _dump({"by_id": by, "img": {k: t["img"][k] for k in keys if k in t["img"]},
           "src": {k: t["src"][k] for k in keys if k in t.get("src", {})}, "note": t.get("note")},
          os.path.join(explorer, "thumbs_motors.json"))
    return len(by)


WORDS = ("category", "form_factor", "topology", "price_route", "vendor", "co", "country", "made_in")   # said by many motors in the same words


def by_number(rows):
    """{"words": {field: [each wording once]}, "rows": rows with the wording's number in its place}: the page puts the words back
    (explorer/app.js withWords). Page budget: 8 MB of data to read before the actuator page is usable."""
    words = {}
    for k in WORDS:
        seen = {}
        for r in rows:
            if isinstance(r.get(k), str):
                r[k] = seen.setdefault(r[k], len(seen))
        words[k] = list(seen)
    return {"words": words, "rows": rows}


def with_words(j):
    """The rows of by_number with their words back; a plain list passes through."""
    if isinstance(j, list):
        return j
    for r in j["rows"]:
        r["kind"] = "motor"
        for k, w in j["words"].items():
            if isinstance(r.get(k), int):
                r[k] = w[r[k]]
    return j["rows"]


def write_motors(explorer, meta_path, motors):
    """explorer/motors.json (chart and card fields, {words, rows} of by_number) + explorer/motors_detail/NNN.json (MOTOR_DETAIL keys of SHARD
    records each, by position, {"recs": [...]}); meta.json gains "detail_motors": {dir, shard, n}."""
    slim = [{k: ({dk: dv for dk, dv in v.items() if dk not in UNUSED_DERIVED and dv is not None and not (dk == "in_focus" and dv is False)} if k == "derived" else v)
             for k, v in r.items() if k not in MOTOR_DETAIL and k not in UNUSED and v not in (None, "", [], {}) and k != "kind" and not (k == "km_check" and not v.get("status"))}
            for r in ({**m, "est": needed_est(m, own_motor)} for m in motors)]
    for r in slim:
        if r.get("km_check"):   # the page says its status; the working is in data/motors_compact.json
            r["km_check"] = {k: r["km_check"][k] for k in ("status", "cls") if r["km_check"].get(k)}
    _dump(by_number(slim), os.path.join(explorer, "motors.json"))
    d = os.path.join(explorer, "motors_detail")
    shutil.rmtree(d, ignore_errors=True)
    os.makedirs(d)
    n = (len(motors) + SHARD - 1) // SHARD
    for s in range(n):
        _dump({"recs": [{k: r[k] for k in MOTOR_DETAIL if k in r} for r in (reader.for_page(x, motor=True) for x in motors[s * SHARD:(s + 1) * SHARD])]},
              os.path.join(d, f"{s:03d}.json"))
    meta = json.load(open(meta_path, encoding="utf-8"))
    meta["detail_motors"] = {"dir": "motors_detail", "shard": SHARD, "n": n}
    _dump(meta, meta_path)

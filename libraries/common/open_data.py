#!/usr/bin/env python3
"""The libraries as plain files for people and agents outside (owner, 2026-12-27): one index, then a JSON and a CSV per library.

    python3 libraries/common/open_data.py --out site/public/data --root site/public

Standard library only, so the site build can run it; nothing here is committed. Writes index.json (what exists, size, date, fields with units,
the limits we ask for), <library>.json and <library>.csv. Only what a visitor sees on the pages goes out: no flags, drops, file names or
other working notes. Numbers worked out by us carry the prefix calc_; estimates are left out.
"""
import argparse
import csv
import io
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path[:0] = [ROOT, os.path.join(ROOT, "actuators")]
from common import dashboard, flag_text  # noqa: E402
import explorer_data  # noqa: E402  (actuators/)

LIMITS = {"requests_per_second": 1, "downloads_at_once": 1, "full_refresh": "at most once a day",
          "how": "Fetch index.json first and download a file only when its 'updated' date changed. Take whole files instead of crawling the pages: "
                 "one file holds the whole library.",
          "honestly": "These are plain files on a free host. We cannot throttle anyone, so this is a request. If traffic gets heavy we will have to add a real limit."}
REUSE = "Use the numbers freely and name humblehustle.dev; the makers' documents stay theirs."   # the owner's own yes, 2026-12-27: do not reword without another
CARE = ("Figures come from makers' data sheets and shops and can be wrong or out of date. 'checked' true means someone compared the record with a second source or "
        "the maker's own sheet. Follow the source link before you design or buy with a number.")
# never leaves the repository: working notes and bookkeeping
SKIP = {"flags", "drops", "field_src", "field_src_null", "work_notes", "filled_by", "superseded", "supersedes", "clears", "clears_extra", "settled", "corrects", "agree", "missing", "level",
        "progress", "images", "photos", "image", "image_url", "image_local", "image_kind", "tier", "lineage", "lineage_group", "links", "co", "fame", "ids", "price_alt", "est", "km_ways", "km_check", "fw", "maker",
        "vendor_id", "seller_role", "price_breaks", "motor_ref", "tq_ref", "compared", "related", "class_basis", "calc", "section", "rank", "buy_quote", "drawing", "drawings", "thumb", "watch", "cc",
        "phone", "email", "contact", "contacts", "people", "R_basis_how", "sources", "doubts", "notes", "derived", "specs_extra", "ts_curve", "prop_test", "pq_curve", "checked", "from_actuators", "risk_why", "made_cc"}
NOT_CALC = {"M0_how", "T_est", "T_cmp", "T_per_usd", "T_per_kg", "n_fields", "in_focus", "sourceability", "Km_how", "J_how", "class", "stages_by", "enc2", "driver", "hollow", "bore_any_mm", "km_agree", "km_off", "n_curves", "Km_test_how", "Km_from", "J_bad", "fw"}
# the numbers we work out: what each one is and its unit, as the pages say it (<library>:<name> where libraries differ)
KM, TD = "N·m/√W", "N·m/kg"
CALC = {
    "aspect_ratio": ("Wingspan squared over wing area", ""), "wing_loading_Nm2": ("Weight over wing area", "N/m²"), "power_per_kg": ("Power over flying mass", "W/kg"),
    "disk_loading_Nm2": ("Weight over the area the rotors sweep", "N/m²"), "strouhal": ("Flapping rate times stroke height, over flight speed", ""),
    "M0_cmp": ("Static moment rating: the maker's, or for crossed roller bearings static load times roller circle over two", "N·m"), "section_mm": ("Ring section: half of outer diameter minus bore", "mm"),
    "C0_per_kg": ("Static radial load per kg", "kN/kg"), "M0_per_kg": ("Static moment per kg", "N·m/kg"), "usd_per_kN": ("Price per kN of static radial load", "USD/kN"), "n_same": ("Makers on file that sell the same outside size", ""),
    "T_pub": ("Lowest torque the maker prints for the gear (bending, surface or rated)", "N·m"),
    "airflow_per_area": ("Airflow over the fan's area", "m/s"), "m3h_per_W": ("Airflow per watt", "m³/h per W"), "usd_per_m3h": ("Price per airflow", "USD per m³/h"),
    "payload_to_mass": ("Payload over own mass", "kg/kg"), "reach_x_payload_kgm": ("Reach times payload", "kg·m"), "moment_per_kg_m": ("Reach times payload, over own mass", "m"),
    "usd_per_payload_kg": ("Price per kg of payload", "USD/kg"), "usd_per_kgm": ("Price per reach times payload", "USD/(kg·m)"), "joint_speed_max_dps": ("Fastest joint", "°/s"),
    "rated_torque_density_Nm_kg": ("Rated torque per kg", TD), "torque_density_Nm_kg": ("Peak torque per kg", TD), "size_mm": ("Outer diameter or flange size", "mm"), "torque_per_L_Nm": ("Peak torque per volume", "N·m/L"),
    "usd_per_Nm": ("Price per peak torque", "USD/(N·m)"), "ideal_N_per_Nm": ("Thrust per input torque without friction", "N/(N·m)"), "force_per_Nm": ("Thrust per input torque", "N/(N·m)"),
    "nut_compactness": ("Nut diameter over screw diameter", ""), "ca_per_nut_kg": ("Dynamic load per kg of nut", "kN/kg"), "c0a_per_nut_kg": ("Static load per kg of nut", "kN/kg"), "usd_per_kN_Ca": ("Price per dynamic load", "USD/kN"),
    "Tpk_per_kg": ("Peak torque per kg", TD), "Trated_per_kg": ("Rated torque per kg", TD), "T_motor_side_Nm": ("Peak torque at the motor, before the gear", "N·m"), "stages": ("Gear stages", ""),
    "J_motor": ("Inertia at the motor", "kg·m²"), "J_at_out": ("Inertia at the output", "kg·m²"), "Km_motor_side": ("Motor constant of the motor", KM), "Km_out": ("Motor constant at the output", KM), "W_at_rated": ("Copper loss at rated torque", "W"),
    "Km_per_kg": ("Motor constant per kg", KM + "/kg"), "risk": ("Supply chain risk for a US buyer, 0 to 100, our judgement", ""),
    "KmJ": ("Motor constant squared over inertia: how fast it can accelerate for its heat", "1/s"),
    "FoM1": ("Thermal FOM: motor constant / (radius × √mass)", ""), "FoM2": ("Dynamics FOM: motor constant / inertia, at the output", ""), "FoM3": ("Combined FOM: thermal times dynamics", ""),
    "volume_L": ("Build volume", "L"), "longest_mm": ("Longest part side", "mm"), "volume_to_machine": ("Build volume over machine volume", ""), "usd_per_L": ("Price per litre of build volume", "USD/L"), "volume_per_kg": ("Build volume per kg of machine", "L/kg"),
    "Nm_per_kg": ("Peak torque per kg", TD), "Km": ("Motor constant at the wheel", KM), "heat_10Nm_W": ("Heat to hold 10 N·m", "W"), "push_N": ("Peak push at the ground", "N"), "Km_test": ("Torque per √watt lost, from a test", KM),
    "J": ("Rotor inertia at the wheel", "kg·m²"), "J_drive": ("Inertia at the wheel, whole drive with wheel and tire", "kg·m²"),
    "I_cont_pk_A": ("Continuous current, peak of the sine", "A"), "I_peak_pk_A": ("Burst current, peak of the sine", "A"), "volume_cm3": ("Volume", "cm³"), "A_per_cm3": ("Continuous current per volume", "A/cm³"), "usd_per_A": ("Price per continuous amp", "USD/A"),
    "usd_per_kg": ("Price per kg", "USD/kg"), "load_per_kg": ("Load per kg of tire", "kg/kg"), "width_to_OD": ("Width over diameter", ""), "step_deg": ("Smallest step", "°"), "accuracy_arcmin": ("Accuracy", "arcmin"),
    "true_bits": ("Bits that are right", "bit"), "tip_error_um": ("Error at the end of a 0.5 m link", "µm"), "avg_power_W": ("Average power", "W"), "usd_per_dof": ("Price per joint", "USD"),
    "human_like": ("How human-like, 0 to 5", ""), "force_per_kg": ("Grip force per kg", "N/kg"),
}
WHAT = {"actuators": "geared robot joints", "linear_transmissions": "ballscrews, planetary roller screws and leadscrews over 60 % efficient"}
UNIT = [("_N_um", "N/µm"), ("_Nm_A", "N·m/A"), ("KV", "rpm/V"), ("_mm_s", "mm/s"), ("_mm3_s", "mm³/s"), ("_cm3_h", "cm³/h"), ("_mm_h", "mm/h"), ("_kg_m", "kg/m"), ("_usd_m", "USD/m"), ("_mm_s2", "mm/s²"), ("_mm2", "mm²"), ("_mm3", "mm³"), ("_mm4", "mm⁴"), ("_cm3", "cm³"), ("_dB", "dB"), ("_wk", "weeks"), ("_ms", "ms"), ("_us", "µs"), ("_hz", "Hz"), ("_dps", "°/s"), ("_Vpk_krpm", "V peak per krpm"), ("Km", "N·m/√W"),
        ("_Nm_per_arcmin", "N·m/arcmin"), ("_NmA", "N·m/A"), ("_rpm_per_V", "rpm/V"), ("_kgm2", "kg·m²"), ("_Nm", "N·m"), ("_kN", "kN"), ("_N", "N"), ("_mm", "mm"), ("_in", "in"), ("_um", "µm"), ("_deg", "°"), ("_kg", "kg"),
        ("_g", "g"), ("_rpm", "rpm"), ("_kHz", "kHz"), ("_Hz", "Hz"), ("_V", "V"), ("_mA", "mA"), ("_A", "A"), ("_W", "W"), ("_Wh", "Wh"), ("_mohm", "mΩ"), ("_ohm", "Ω"), ("_mH", "mH"), ("_uH", "µH"),
        ("_arcmin", "arcmin"), ("_arcsec", "arcsec"), ("_pct", "%"), ("_C", "°C"), ("_usd", "USD"), ("_bits", "bit"), ("_dBA", "dB(A)"), ("_Pa", "Pa"), ("_bar", "bar"), ("_m3h", "m³/h"), ("_kmh", "km/h"), ("_mps", "m/s"), ("_s", "s"), ("_h", "h")]

FIXED = {"V_min": "V", "V_max": "V", "V_nom": "V", "made_in": "", "rpm_rated": "rpm", "rpm_noload": "rpm", "noise_distance_m": "m", "stiffness_Nm_arcmin": "N·m/arcmin"}


# a remark inside a value that is about our own work: cut it out, keep the rest
NOTE = re.compile(r"\s*\(repo's own note\)|\s*\((?:from specs_extra|found by)[^)]*\)|,? ?see flags|\s*\([^)]*Quarantined\)|\s*\([^)]*\bto Massachusetts\)", re.I)
DROP = {"motors": {"category"}}   # our own sorting ("found by the actuator sweeps", "watchlist"); topology says what the motor is
OWN = {"motors": ("FoM1", "FoM2", "FoM3")}   # worked out by us though they sit beside the published numbers
# whole doubts that are notes to ourselves: rule numbers, instructions, work log, scope of the library. Honest reading notes ("read from a picture") stay
OURS = re.compile(r"\b20\d{6}\b|audit fixed|do not import|manual patch|builder keeps|should be null|page verified|verified direct|case record|^spot check note\W*$|^spot check note: unclear|scraped|\bthe brief\b|fetch verified|"
                  r"cited but null|normalized key|out of focus|this library's scope|^suspect existing|^confirm |^in stock verified|tcp reset|separate record|duplicate row|possible duplicate|\bnot parsed|left null|siasun record|comp255", re.I)
QUAR = re.compile(r"\s*\((?=[^)]*quarantin).*\)$", re.I)
PLAIN = [(re.compile(r"\s*\((?:HFB|REQ)-\d+[^)]*\)|\b(?:per |see )?(?:HFB|REQ)-\d+(?:, ?(?:HFB|REQ)-\d+)*:? ?"), ""), (re.compile(r"^To check: "), "Not certain: "), (re.compile(r"^Spot check note: (?:note, )?"), "Checked again: "), (re.compile(r"\bno canonical "), "no single "),
         (re.compile(r"\bCanonical (\w)"), r"The listed \1")]   # an honest warning in our own shorthand: said plainly


def plain(t):
    for a, b in PLAIN:
        t = a.sub(b, t)
    t = NOTE.sub("", t).replace(" )", ")").strip()
    return t[:1].upper() + t[1:]


MIXED = {"motors": {"Km": "Motor constant: the maker's own, or worked out from other published figures; where the two differ it can be the worked-out one"}}   # no calc_: some are published
SAY = {("robots", "calc_payload_to_mass"): "Payload of all arms together over own mass (payload_kg is per arm)"}


def unit(k):
    if k in FIXED:
        return FIXED[k]
    if k.startswith("calc_"):
        return CALC[k[5:]][1]   # a new worked-out number needs its line in CALC: the build stops until it has one
    return next((u for e, u in UNIT if k.endswith(e)), "")


def rows_of(cfg):
    if cfg["id"] == "motors":
        d = explorer_data.with_words(json.load(open(os.path.join(ROOT, "explorer/motors.json"), encoding="utf-8")))
        n = json.load(open(os.path.join(ROOT, "explorer/meta.json"), encoding="utf-8"))["detail_motors"]["n"]
        det = [x for i in range(n) for x in json.load(open(os.path.join(ROOT, f"explorer/motors_detail/{i:03d}.json"), encoding="utf-8"))["recs"]]
        return [{**a, **b} for a, b in zip(d, det)]
    d = json.load(open(os.path.join(ROOT, cfg["data"]), encoding="utf-8"))
    return d if isinstance(d, list) else d.get(cfg["rows"]) or []


def doubts(lib, r):
    if lib == "actuators":
        import reader
        return reader.doubts(r.get("flags"), r)
    return r.get("doubts") or flag_text.doubts(r.get("flags"))


INSIDE = re.compile(r"registry|our file|DNS-blocked|snippet|blocked|(?:already|record) on file|\b403 from|session proxy|this session|without session|reviewer|\breview 20\d{6}|specs_extra|lineage check|hosted reader|re-check|SHA rows|sweep|quarantin|watchlist|column span|WebSearch|\bANS-\d|\bREV-\d{4}", re.I)   # a remark about our own work that slipped through


LLMS = """# Humble Hustle

> Open libraries of parts for people who build robots: {what}. {n:,} records, each with its sources.

{reuse}

## Raw data

Start with [/data/index.json](https://humblehustle.dev/data/index.json): it lists every library with its size, date, fields and units.
Then take a whole library as one file, JSON or CSV:

{rows}

## Please keep it light

- One request per second, one download at a time, a full refresh at most once a day.
- Read index.json first and fetch a file only when its `updated` date changed.
- Do not crawl the pages: each file already holds the whole library.

These are plain files on a free host. We cannot throttle anyone, so this is a request; if traffic gets heavy we will have to add a real limit.

## Before you rely on a number

{care}
`calc_` marks numbers we worked out from published ones; index.json says what each one is (`worked_out`). `doubts` lists what we are not sure about, in plain sentences.
"""
ROBOTS = """# Agents and scripts: please take the raw files instead of crawling, see https://humblehustle.dev/llms.txt
User-agent: *
Allow: /
Crawl-delay: 1

Sitemap: https://humblehustle.dev/sitemap-index.xml
"""


def public(cfg, r):
    o = {"id": r.get("id"), "maker": r.get(cfg.get("maker") or "vendor") or r.get("vendor"), "name": r.get("name") or r.get("part_number")}
    held = QUAR.search(str(o["name"]))
    if held:
        o["name"], o["id"] = QUAR.sub("", o["name"]).strip(), re.sub(r"_quarantin\w*", "", o["id"])
    for k, v in r.items():
        if k in SKIP or k in DROP.get(cfg["id"], ()) or k in ("id", "vendor", "supplier", "name") or v in (None, "", [], {}) or isinstance(v, dict):
            continue
        if isinstance(v, list):
            v = [x for x in v if not (isinstance(x, str) and INSIDE.search(x))]
            if v and all(isinstance(x, (str, int, float)) for x in v):
                o[k] = v
            continue
        if isinstance(v, str):
            v = NOTE.sub("", v).strip()
            if not v or INSIDE.search(v):
                continue
        o[("calc_" if k in OWN.get(cfg["id"], ()) else "") + k] = v
    for k, v in (r.get("derived") or {}).items():
        if k not in NOT_CALC and isinstance(v, (int, float)) and not isinstance(v, bool):
            o["calc_" + k] = v
    o["checked"] = bool(r.get("compared") or r.get("checked") or any(s.get("k") == "checked" and s.get("state") == "done" for s in r.get("progress") or []))
    if any("peak current should be null" in t for t in doubts(cfg["id"], r)):
        o.pop("I_peak_A", None)   # the source prints a dash there; the record still holds its rated current
    x = [t for t in map(plain, doubts(cfg["id"], r)) if t and not INSIDE.search(t) and not OURS.search(t)]
    if held:
        x.insert(0, "The published figures for this one contradict each other: check the maker's sheet.")
    if x:
        o["doubts"] = x
    src = list(dict.fromkeys(s.get("url") for s in r.get("sources") or [] if isinstance(s, dict) and re.match(r"https?://", str(s.get("url")))))
    if src:
        o["sources"] = src[:4]
    return o


def main(out, root=None):
    os.makedirs(out, exist_ok=True)
    index, total = [], 0
    for cfg in dashboard.LIBS:
        rows = [public(cfg, r) for r in rows_of(cfg)]
        assert len({r["id"] for r in rows}) == len(rows), cfg["id"] + ": two records share an id"
        if not rows:
            continue
        cols = list(dict.fromkeys(k for r in rows for k in r))
        meta = json.load(open(os.path.join(ROOT, cfg["data"]), encoding="utf-8")) if cfg["id"] != "motors" else json.load(open(os.path.join(ROOT, "explorer/meta.json"), encoding="utf-8"))
        built = (meta.get("meta") or meta).get("built") if isinstance(meta, dict) else None
        body = json.dumps({"library": cfg["id"], "title": cfg["title"], "updated": built, "reuse": REUSE, "about": CARE, "limits": LIMITS["how"], "records": rows}, ensure_ascii=False, separators=(",", ":"))
        buf = io.StringIO()
        w = csv.writer(buf)
        w.writerow(cols)
        for r in rows:
            w.writerow([" | ".join(map(str, v)) if isinstance(v, list) else v for v in (r.get(c, "") for c in cols)])
        files = {}
        for ext, text in (("json", body), ("csv", buf.getvalue())):
            raw = text.encode("utf-8")
            open(os.path.join(out, f"{cfg['id']}.{ext}"), "wb").write(raw)
            files[ext] = {"url": f"/data/{cfg['id']}.{ext}", "bytes": len(raw)}
            total += len(raw)
        index.append({"library": cfg["id"], "title": cfg["title"], "what": WHAT.get(cfg["id"], cfg["what"]), "records": len(rows), "checked": sum(r["checked"] for r in rows), "updated": built, "files": files,
                      "fields": {c: unit(c) for c in cols},
                      "worked_out": {**MIXED.get(cfg["id"], {}), **{c: SAY.get((cfg["id"], c)) or CALC[c[5:]][0] for c in cols if c.startswith("calc_")}}})
    json.dump({"site": "https://humblehustle.dev", "reuse": REUSE, "about": CARE, "please": LIMITS, "libraries": index}, open(os.path.join(out, "index.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    if root:
        open(os.path.join(root, "llms.txt"), "w", encoding="utf-8").write(LLMS.format(
            what=", ".join(x["title"].lower().replace("3d ", "3D ") for x in index), n=sum(x["records"] for x in index), care=CARE, reuse=REUSE,
            rows="\n".join(f"- {x['title']}: {x['what']}. {x['records']:,} records. [JSON](https://humblehustle.dev/data/{x['library']}.json), [CSV](https://humblehustle.dev/data/{x['library']}.csv)" for x in index)))
        open(os.path.join(root, "robots.txt"), "w", encoding="utf-8").write(ROBOTS)
    print(f"{len(index)} libraries, {sum(x['records'] for x in index)} records, {total / 1e6:.1f} MB in {out}")
    for x in index:
        print(f"  {x['library']:22} {x['records']:6} records {x['files']['json']['bytes'] / 1e6:5.1f} MB json {x['files']['csv']['bytes'] / 1e6:5.1f} MB csv")


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--out", required=True)
    ap.add_argument("--root", help="also write llms.txt and robots.txt here")
    a = ap.parse_args()
    main(a.out, a.root)

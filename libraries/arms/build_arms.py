#!/usr/bin/env python3
"""Merge robot-arm drops into one checked base, derive figures of merit, link joints to the actuator registry.

    python3 build_arms.py            # drops/*.json -> data/arms.json, data/registry.json, explorer/
    python3 build_arms.py --check    # exit 1 on any schema error

Format in SCHEMA.md, search spaces and stop rule in COVERAGE.md. Shared machinery (drop loading, merge, tiers,
plausibility flags, coverage, links) lives in ../common/ and is the same code the actuator builder runs.
Derived numbers only; nothing here invents a published value.
"""
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))
from common import records as rec, coverage as cov, pipeline as pl, searchlog, moved  # noqa: E402
from common.links import attach_links  # noqa: E402

REPO = os.path.abspath(os.path.join(HERE, "..", ".."))  # libraries/<lib> -> repository root
DROP_GLOBS = [os.path.join(HERE, "drops", a, "*.json") for a in ("claude", "gemini", "chatgpt")]  # other agents' drops are read, never edited
ACT_REGISTRY = os.path.join(HERE, "..", "actuators", "data", "registry.json")
FX = {"USD": 1.0, "CNY": 1 / 7.2, "RMB": 1 / 7.2, "EUR": 1.08, "GBP": 1.27, "JPY": 1 / 150, "CAD": 0.73, "KRW": 1 / 1350,
      "INR": 1 / 84, "AUD": 0.66, "CHF": 1.13}
CATEGORIES = {"industrial", "cobot", "research", "open_hobby", "humanoid", "mobile_manip", "other"}
GEARS = {"planetary", "cycloid", "strain_wave", "direct", "belt", "spur", "worm", "servo", "other"}
NUM_FIELDS = ["dof", "reach_mm", "payload_kg", "payload_max_kg", "repeatability_mm", "accuracy_mm", "mass_kg",
              "controller_mass_kg", "tcp_speed_max_mps", "cycle_time_s", "voltage_V", "power_W", "power_max_W",
              "temp_ambient_max_C", "noise_dB", "price_usd", "moq", "lead_time_wk", "warranty_months"]
TEXT_FIELDS = ["family", "vendor_local", "country", "kinematics", "controller", "interfaces", "ip_rating", "mount",
               "open_source", "license", "price_route", "price_date", "price_orig", "price_currency_orig", "buy", "notes"]
# plausible ranges: a value outside is flagged "implausible:<field>" for review, never changed (unit slips)
PLAUSIBLE = {"dof": (2, 10), "reach_mm": (100, 4500), "payload_kg": (0.02, 2400), "repeatability_mm": (0.001, 3),
             "mass_kg": (0.1, 12000), "tcp_speed_max_mps": (0.01, 15), "power_W": (1, 50000), "voltage_V": (3, 600),
             "price_usd": (20, 1_000_000)}
JOINT_PLAUSIBLE = {"speed_dps": (1, 3000), "range_deg": (5, 1080), "torque_Nm": (0.01, 50000)}
COMMERCIAL = {"price_usd", "lead_time_wk", "moq", "warranty_months"}
AGREE = 0.05
OFFICIAL = {"Universal Robots": ["universal-robots.com"], "FANUC": ["fanuc.co.jp", "fanucamerica.com", "fanuc.eu"],
            "ABB": ["abb.com"], "KUKA": ["kuka.com"], "Yaskawa": ["yaskawa.com", "motoman.com", "yaskawa.eu.com"],
            "UFACTORY": ["ufactory.cc", "ufactory.us"], "Franka Robotics": ["franka.de"], "Kinova": ["kinovarobotics.com"],
            "Elephant Robotics": ["elephantrobotics.com"], "Dobot": ["dobot-robots.com", "dobot.cc"], "igus": ["igus.com", "igus.eu"],
            "Trossen Robotics": ["trossenrobotics.com"], "AgileX Robotics": ["agilex.ai"], "Unitree": ["unitree.com"]}
# drops written while page fetches were blocked say so in many words; one canonical flag lets the page dim them
SUMMARY_ONLY = re.compile(r"snippet|summary_only|unverified_by_fetch|page_fetch_unavailable|fetch_blocked", re.I)


def clean_joints(js, probs):
    out = []
    for j in js or []:
        if not isinstance(j, dict):
            continue
        j = dict(j)
        for k in ("j", "range_deg", "speed_dps", "torque_Nm", "ratio"):
            if k in j:
                j[k] = rec.num(j[k])
        g = (j.get("gear") or "").lower().replace("-", "_").replace(" ", "_") or None
        g = {"harmonic": "strain_wave", "strainwave": "strain_wave", "harmonic_drive": "strain_wave", "rv": "cycloid",
             "smart_servo": "servo", "direct_drive": "direct"}.get(g, g)
        if g and g not in GEARS:
            probs.append(f"joint gear '{g}' -> other")
            g = "other"
        j["gear"] = g
        out.append(j)
    return out


ALIASES = {"open_source": "open_hobby", "hobby": "open_hobby", "mobile_manipulator": "mobile_manip", "humanoid_arm": "humanoid",
           "collaborative": "cobot"}


def clean(raw, drop):
    r, probs = pl.clean_base(raw, drop, NUM_FIELDS, ["name", "vendor"], ("vendor", "name"), FX, ("price_usd", None))
    if r is None:
        return None, probs
    probs = pl.enum(r, "category", CATEGORIES, "other", ALIASES) + probs
    r["joints"] = clean_joints(r.get("joints"), probs)
    r["summary_only"] = any(SUMMARY_ONLY.search(str(f)) for f in r["flags"])
    return r, probs


def merge_dup(base, new):
    base["summary_only"] = base["summary_only"] and new["summary_only"]  # one page read is enough
    merge_joints(base, new)
    jsup = {f: v for f, v in (new.get("supersedes") or {}).items() if _jkey(f)}
    if jsup:  # joint corrections are applied per joint above; records.merge would swap the whole list
        new = dict(new, supersedes={f: v for f, v in new["supersedes"].items() if f not in jsup})
    rec.merge(base, new, NUM_FIELDS, TEXT_FIELDS, COMMERCIAL, AGREE)
    if jsup:
        base["supersedes"] = dict(base.get("supersedes") or {}, **jsup)

def dup_key(r):
    """Vendor (first word) + model: 'Universal Robots' 'UR5e' and 'Universal Robots A/S' 'UR5e' merge."""
    v = rec.slug(r["vendor"]).split("_")[0]
    n = rec.slug(re.sub(r"\(.*?\)", " ", r["name"])).replace(v, "")
    return v + ":" + n.replace("_", "")


def _jkey(f):
    """A supersedes key that names joint values: 'joints', 'joints.<key>' or 'J<n>.<key>'."""
    return f == "joints" or f.startswith("joints.") or bool(re.match(r"J\d+\.", f))


def _jsup(r):
    return {f for f, ref in (r.get("supersedes") or {}).items() if _jkey(f) and str(ref).startswith("reviews/")}


def _covers(sup, n, k):
    return "joints" in sup or f"joints.{k}" in sup or f"J{n}.{k}" in sup


def merge_joints(base, new):
    """Fill joint values per joint. A reviewed correction (supersedes 'joints', 'joints.<key>' or 'J<n>.<key>')
    replaces the value and closes its conflict, whichever drop loads first; otherwise a differing value is a conflict."""
    if not base.get("joints"):
        base["joints"] = new.get("joints") or []
        return
    sup, bsup = _jsup(new), _jsup(base)
    by_j = {j.get("j"): j for j in base["joints"]}
    for j in new.get("joints") or []:
        b = by_j.get(j.get("j"))
        if b is None:  # a joint the base never listed: add it
            if j.get("j") is not None:
                base["joints"].append(dict(j))
                by_j[j["j"]] = base["joints"][-1]
                base["joints"].sort(key=lambda x: x.get("j") or 0)
            continue
        n = int(j["j"]) if j.get("j") else "?"
        for k, v in j.items():
            if k == "j" or v in (None, ""):
                continue
            if _covers(sup, n, k):
                if b.get(k) not in (None, "", v):
                    base.setdefault("superseded", []).append({"field": f"J{n}.{k}", "value": b[k], "by": new["drops"][0]})
                b[k] = v
                base["flags"] = [f for f in base["flags"] if not str(f).startswith(f"conflict:J{n}.{k}:")]
            elif b.get(k) in (None, ""):
                b[k] = v
            elif _covers(bsup, n, k):
                continue  # the base already holds a reviewed correction
            elif isinstance(v, float) and isinstance(b.get(k), float) and abs(v - b[k]) > AGREE * max(abs(v), abs(b[k]), 1e-9):
                base["flags"].append(f"conflict:J{n}.{k}:{b[k]} vs {v} ({new['drops'][0]})")


def link_actuators(arms):
    """joints[].actuator_link from actuator_id (checked) or vendor + name (exact after slugging)."""
    try:
        reg = json.load(open(ACT_REGISTRY, encoding="utf-8"))["records"]
    except (OSError, ValueError, KeyError):
        return {"registry": "missing", "linked": 0}
    ids = {a["id"]: a for a in reg}
    by_name = {(rec.slug(a["vendor"]), rec.slug(a["name"])): a for a in reg}
    n = 0
    for r in arms:
        for j in r["joints"]:
            aid, how = j.get("actuator_id"), None
            if aid and aid in ids:
                how = "drop_id"
            elif aid:
                r["flags"].append(f"actuator_ref_unknown:{aid}")
                aid = None
            if not aid and j.get("actuator") and j.get("actuator_vendor"):
                a = by_name.get((rec.slug(j["actuator_vendor"]), rec.slug(j["actuator"])))
                aid, how = (a["id"], "name_match") if a else (None, None)
            if aid:
                a = ids[aid]
                j["actuator_link"] = {"id": aid, "how": how, "name": f"{a['vendor']} {a['name']}"}
                n += 1
    return {"registry": os.path.relpath(ACT_REGISTRY, REPO), "linked": n,
            "arms_linked": sum(any(j.get("actuator_link") for j in r["joints"]) for r in arms)}


def sourceability(r):
    buy = (r.get("buy") or "").lower()
    if buy == "discontinued":
        return 0
    if buy == "cc_direct" and r.get("price_usd"):
        return 3
    if r.get("price_usd"):
        return 2
    return 1 if buy == "rfq" or r.get("price_route") == "rfq" else 0


def derive(r):
    d = {}
    m, p, reach, price = (r.get(k) for k in ("mass_kg", "payload_kg", "reach_mm", "price_usd"))
    if m and p:
        d["payload_to_mass"] = round(p / m, 4)
    if reach and p:
        d["reach_x_payload_kgm"] = round(reach / 1000 * p, 3)
        if m:
            d["moment_per_kg_m"] = round(reach / 1000 * p / m, 4)
    if price and p:
        d["usd_per_payload_kg"] = round(price / p, 1)
        if reach:
            d["usd_per_kgm"] = round(price / (reach / 1000 * p), 1)
    sp = [j["speed_dps"] for j in r["joints"] if j.get("speed_dps")]
    if sp:
        d["joint_speed_max_dps"] = max(sp)
    gears = sorted({j["gear"] for j in r["joints"] if j.get("gear")})
    d["gears"] = gears
    d["sourceability"] = sourceability(r)
    d["n_fields"] = sum(r.get(f) is not None for f in NUM_FIELDS) + sum(
        sum(v is not None for k, v in j.items() if k not in ("j", "gear")) for j in r["joints"])
    d["evidence"] = "search_summary" if r.pop("summary_only") else "page_read"
    if d["evidence"] == "search_summary":
        r["flags"].append("basis:search_summary")
    if d.get("payload_to_mass", 0) > 2:
        r["flags"].append("implausible:payload_to_mass")
    return d


def build(check=False):
    drops = rec.load_drops(DROP_GLOBS, REPO)
    arms, problems = pl.ingest(drops, clean, dup_key, merge_dup, label=lambda raw: raw.get("name") or "?")
    pl.unique_ids(arms)
    problems += pl.spotcheck(arms, os.path.join(HERE, "reviews"))
    arms = moved.leave_out("arms", arms)   # whole robots live in ../robots (owner 2026-12-22)
    act = link_actuators(arms)
    img_users = {}   # one picture used by several records: a series photo unless the record says so (spot check 2026-12-15)
    for r in arms:
        for u in {i.get("url") for i in r.get("images") or [] if isinstance(i, dict) and i.get("url")}:
            img_users.setdefault(u, []).append(r)
    for rs in img_users.values():
        if len(rs) > 1:
            for r in rs:
                if "image:series_level" not in r["flags"]:
                    r["flags"].append(f"image:shared:{len(rs)}")
    for r in arms:
        r["flags"] += rec.implausible(r, PLAUSIBLE)
        for j in r["joints"]:
            r["flags"] += [f"implausible:J{int(j['j']) if j.get('j') else '?'}.{k}" for k, (lo, hi) in JOINT_PLAUSIBLE.items()
                           if isinstance(j.get(k), float) and not lo <= j[k] <= hi]
        pl.cited_but_null(r)
        r["derived"] = derive(r)
        r["flags"] = sorted(set(r["flags"]))
        r["tier"] = rec.tier(r, ("payload_kg", "reach_mm"))
        r["agree"] = sorted(r.get("agree", []))
        attach_links(r, OFFICIAL)
    arms.sort(key=lambda r: (r["category"], r["vendor"].lower(), r.get("payload_kg") or 0))
    searchlog.write(HERE, drops, os.path.join(HERE, "COVERAGE.md"), "robot arms")
    meta = {"built": pl.today(), "n_arms": len(arms), "n_vendors": len({r["vendor"] for r in arms}),
            "by_category": {c: sum(r["category"] == c for r in arms) for c in sorted(CATEGORIES)},
            "n_search_summary": sum(r["derived"]["evidence"] == "search_summary" for r in arms),
            "actuator_links": act, "fx_to_usd": FX, "coverage": cov.summarize(drops, os.path.join(HERE, "COVERAGE.md")),
            "drops": pl.drops_meta(drops)}
    reg = pl.registry(arms, NUM_FIELDS, ("id", "vendor", "name", "category"),
                      "Already ingested. Same vendor + name so a new record merges; fill every 'missing' field the maker publishes.",
                      extra=lambda r: {"sources": [x.get("url") for x in r["sources"][:4]]},
                      more_missing=lambda r: [] if r["joints"] else ["joints"])
    pl.write(HERE, "arms", "arms", arms, meta, reg, lib="arms", detail=("progress", "sources", "field_src", "filled_by", "drops", "images", "notes",
                                                                            "work_notes", "specs_extra", "joints", "agree", "superseded", "supersedes"))
    return pl.report(f"{len(arms)} arms from {len(drops)} drops, {meta['n_vendors']} vendors; by category {meta['by_category']}; "
                     f"{sum(r['tier'] == 'T4' for r in arms)} corroborated (T4); {meta['n_search_summary']} from search summaries only; "
                     f"actuator links {act}; {sum(any(f.startswith('implausible') for f in r['flags']) for r in arms)} with implausible flags",
                     problems, check)


if __name__ == "__main__":
    pl.main(build)

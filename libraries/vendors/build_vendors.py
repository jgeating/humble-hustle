"""Build the vendor master from the drops: data/vendors.json, data/vendors.csv, SEARCHED.md.

Every file drops/<agent>/*.json holds a "vendors" list (SCHEMA.md). The builder merges entries of one company
(same website domain, or same normalised name), unions roles / categories / sources, links maker_behind names to
vendor ids, then applies the owner's verdicts from owner_review.json last. It never edits a drop.

Run: python3 libraries/vendors/build_vendors.py
"""
import csv
import datetime
import json
import re
from collections import Counter, defaultdict
from pathlib import Path
from urllib.parse import urlparse

import sys
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from common import privacy  # noqa: E402
import audience
import rank

WORK_NOTE_SPACES = {"brand-resellers"}
import reader_text

HERE = Path(__file__).resolve().parent
CATS = json.loads((HERE / "categories.json").read_text())
CAT_IDS = [c["id"] for c in CATS["categories"]]
ROLE_IDS = [r["id"] for r in CATS["roles"]]
SUFFIX = re.compile(r"\b(co|ltd|limited|inc|incorporated|gmbh|llc|corp|corporation|company|srl|spa|ag|sa|bv|plc|"
                    r"pty|pte|kk|oy|ab|as|sas|sarl|official store|store|shop)\b\.?", re.I)
MARKET_HOST = re.compile(r"aliexpress|alibaba|made-in-china|1688\.com|taobao|tmall|amazon\.|ebay\.|globalsources|"
                         r"indiamart|tradeindia|dhgate|temu|directindustry|thomasnet", re.I)


def latin(name):
    """The name to key on: a name written in CJK with a Latin name in brackets keys on the Latin one."""
    head = name.split("(")[0]
    m = re.search(r"\((?=[A-Za-z])", name)
    if not re.search(r"[A-Za-z0-9]", head) and m:
        return re.sub(r"\)\s*$", "", name[m.end():])
    return head


def name_key(name):
    n = latin(name).lower()
    n = SUFFIX.sub(" ", n)
    return re.sub(r"[^a-z0-9]", "", n)


def domain(url):
    if not url:
        return None
    host = urlparse(url if "//" in url else "https://" + url).netloc.lower().split(":")[0]
    host = re.sub(r"^(www\d?|us|uk|de|en|eu|global|shop|store|new|newweb)\.", "", host)
    if not host or MARKET_HOST.search(host):
        return None
    return host


def slug(name):
    return re.sub(r"-+", "-", re.sub(r"[^a-z0-9]+", "-", latin(name).lower())).strip("-")[:48] or "vendor"


def load_drops():
    for p in sorted((HERE / "drops").glob("*/*.json")):
        d = json.loads(p.read_text())
        d["_path"] = p
        yield d


def alias_map():
    p = HERE / "aliases.json"
    if not p.exists():
        return {}
    return {name_key(n): name_key(g[0]) for g in json.loads(p.read_text())["groups"] for n in g}


EXT = {"extrusion_tslot", "extrusion_profile"}
BASE_ROLES = {"maker", "distributor", "marketplace"}


def apply_profile(r):
    """The latest profile-pass entry (space 'profiles'): blurb, who it sells to, own products vs resale, brands."""
    P = r.pop("_profiles")
    r["blurb"] = r["b2"] = r["brands"] = None
    r["profile"] = None
    if not P:
        return
    date, drop, v = sorted(P, key=lambda x: (x[0], x[1]))[-1]
    pr = v["profile"]
    st = v.get("status") or "ok"
    r["profile"] = {"page": pr.get("page"), "accessed": pr.get("accessed"), "drop": drop, "status": st}
    if st == "dead":
        r["status"] = "dead"
    if st in ("not_found", "unreachable"):
        r["flags"].append("profile_" + st)   # own site not found (or the given site is someone else's) / blocked
    if st != "ok":
        return
    r["blurb"] = pr.get("blurb") or None
    r["b2"] = pr.get("b2") if pr.get("b2") in ("B2C", "B2B", "both") else None
    r["brands"] = pr.get("brands") or None
    roles = set(r["roles"])
    if pr.get("sells_own") is True:
        roles.add("maker")
    elif pr.get("sells_own") is False:
        roles.discard("maker")
    if pr.get("resells") is True:
        roles.add("distributor")
    elif pr.get("resells") is False:
        roles -= {"distributor", "robot_reseller"}
    if roles != set(r["roles"]):
        r.setdefault("corrections", []).append({"drop": drop, "date": date, "roles": [x for x in ROLE_IDS if x in roles]})
    r["roles"] = [x for x in ROLE_IDS if x in roles]
    for f in ("website", "country"):
        x = v.get(f)
        if x and x != r.get(f) and (f != "country" or len(x) == 2):
            r.setdefault("corrections", []).append({"drop": drop, "date": date, f: x})
            r[f] = x.upper() if f == "country" else x
    if r["roles"] and "role_unknown" in r["flags"]:
        r["flags"].remove("role_unknown")


TYPES = [("robot_shop", "Robot parts shop", "sells many makers' robot parts and assemblies: RobotShop, Seeed Studio"),
         ("supplier", "Component supplier", "broad parts distributor or stockist, not robot-specific: McMaster-Carr, Misumi, Digi-Key"),
         ("maker", "Component maker", "makes the part under its own name: Chalco, RobStride, Sunon"),
         ("marketplace", "Marketplace", "platform where third-party stores list: AliExpress, Alibaba"),
         ("unknown", "Not classified", "role not established yet")]


ROBOT_RANGE = {"actuator", "servo", "motor_driver", "robot_platform", "arm", "gripper", "lidar", "vision", "compute",
               "force_torque", "encoder"}


# makers of whole robots or joints under their own name that also resell a few parts: makers, not shops (2026-12-25)
OWN_BRAND = {"dobot", "trossen-robotics", "wheeltec", "kunshan-jingyue", "zhengzhou-defy-mechanical-electrical", "sdcq"}


def classify(r, verdict):
    """r["type"] (one of TYPES), r["sells"] (own / resale / both / None), r["b2_basis"]."""
    ro = set(r["roles"])
    own, res = "maker" in ro, bool(ro & {"distributor", "robot_reseller"})
    r["sells"] = "both" if own and res else "own" if own else "resale" if res else None
    if "marketplace" in ro:
        t = "marketplace"
        r["sells"] = None
    elif "robot_reseller" in ro or (own and res and len(set(r["categories"]) & ROBOT_RANGE) >= 3):
        t = "robot_shop"      # incl. robot-parts brands that also resell (REV, goBILDA, AndyMark)
    elif "distributor" in ro and (not own or len(r["categories"]) >= 4):
        t = "supplier"
    elif own:
        t = "maker"
    else:
        t = "unknown"
    if t == "robot_shop" and r["id"] in OWN_BRAND:
        t = "maker"
    r["type"] = verdict.get("type") or t
    r["b2_basis"] = "profile" if r.get("b2") else None
    if verdict.get("b2"):
        r["b2_basis"] = "owner"
    if not r.get("b2"):
        sb = (r.get("extrusion") or {}).get("sells_by")
        if sb in ("card", "rfq", "both"):
            r["b2"] = {"card": "B2C", "rfq": "B2B", "both": "both"}[sb]
            r["b2_basis"] = "extrusion check (sells by " + sb + ")"


def subtypes(out):
    """r["subtypes"] = ["<category>:<subtype>", ...] for the page's part tree (categories.json 'subtypes')."""
    for r in out:
        text = " " + (r["name"] + " " + (r["notes"] or "")).lower() + " "
        types = set((r.get("extrusion") or {}).get("profile_types") or [])
        subs = []
        for c in CATS["categories"]:
            if c["id"] not in r["categories"]:
                continue
            for s in c.get("subtypes") or []:
                if (c["id"] == "extrusion_profile" and s["id"] in types) or any(k in text for k in s["keywords"]):
                    subs.append(f"{c['id']}:{s['id']}")
        r["subtypes"] = subs


LIBS = {"actuators": "actuators", "arms": "arms", "extrusions": "profiles", "fans": "fans"}
LIB_URL = {k: f"https://humblehustle.dev/libraries/{k}/" for k in LIBS}


def lib_counts(out):
    """r["libraries"] = {library: records}: how many records each parts library holds from this vendor."""
    by_id = {r["id"]: r for r in out}
    by_key = {}
    alias = alias_map()
    for r in out:
        for n in [r["name"]] + (r["aka"] or []):
            k = name_key(n)
            by_key.setdefault(alias.get(k, k), r)
        r["libraries"] = {}
    for lib, key in LIBS.items():
        p = HERE.parent / lib / "data" / f"{lib}.json"
        if not p.exists():
            continue
        for rec in json.loads(p.read_text()).get(key) or []:
            hit = {id(v): v for v in [by_id.get(rec.get("vendor_id"))] if v}
            for n in (rec.get("vendor"), rec.get("supplier"), rec.get("maker")):
                if isinstance(n, str) and n:
                    k = name_key(n)
                    v = by_key.get(alias.get(k, k))
                    if v:
                        hit[id(v)] = v
            for v in hit.values():
                v["libraries"][lib] = v["libraries"].get(lib, 0) + 1


def collector_fields(r, m, d):
    """Structured corrections a library collector wrote on makers[] (common/prompts/sweep_rules.md, 2026-12-15):
    website, country, roles, status. Applied over discovery, recorded in r["corrections"]; the owner's verdict
    still wins because it is applied after this."""
    got = {}
    if isinstance(m.get("website"), str) and m["website"].startswith("http"):
        got["website"] = m["website"]
    if isinstance(m.get("country"), str) and len(m["country"]) == 2:
        got["country"] = m["country"].upper()
    roles = [x for x in (m.get("roles") or []) if x in ROLE_IDS]
    if roles:
        got["roles"] = [x for x in ROLE_IDS if x in set(roles) | ({"distributor"} if "robot_reseller" in roles else set())]
    if m.get("status") in ("dead", "not_extrusion"):
        got["status"] = m["status"]
    changed = {k: v for k, v in got.items() if r.get(k) != v}
    if changed:
        r.update(changed)
        r.setdefault("corrections", []).append({"drop": d.get("drop"), "date": d.get("date"), **changed})
        if "roles" in changed and "role_unknown" in r["flags"]:
            r["flags"].remove("role_unknown")
        if "website" in changed and "website_unverified" in r["flags"]:
            r["flags"].remove("website_unverified")


def library_sweeps(out):
    """r["sweep"]: the extrusions library's own verdict on a vendor, read from its vendor-list drops
    (makers[] entries with vendor_id and stage2.tier). The latest drop wins. Read-only: never edits a drop."""
    by_id = {r["id"]: r for r in out}
    for r in out:
        r["sweep"] = None
    files = set((HERE.parent / "extrusions" / "drops").glob("*/*vendor-list*.json"))
    for lib in LIBS:      # any library drop whose makers[] cite a vendor_id
        files |= {p for p in (HERE.parent / lib / "drops").glob("*/*.json") if b'"vendor_id"' in p.read_bytes()}
    for p in sorted(files, key=lambda p: p.name):
        d = json.loads(p.read_text())
        if not isinstance(d, dict):
            continue
        for m in d.get("makers") or []:
            r = by_id.get(m.get("vendor_id"))
            s2 = m.get("stage2") or {}
            if r:
                collector_fields(r, m, d)
            tier = s2.get("tier") or (re.findall(r"tier ([ABCDTX])\b", s2.get("notes") or "") or [None])[0]
            if not r or not tier or "extrusions" not in p.parts:
                continue
            rank = (d.get("date") or "", bool(s2.get("tier")), d.get("drop") or "")   # same day: a stated tier beats one read out of the notes
            if r["sweep"] and r["sweep"]["_rank"] > rank:
                continue
            r["sweep"] = {"library": "extrusions", "tier": tier, "status": s2.get("status"),
                          "sites": s2.get("sites") or None, "got": s2.get("got"), "notes": s2.get("notes"),
                          "die": m.get("die"), "drop": d.get("drop"), "date": d.get("date"), "_rank": rank}


    for r in out:
        if r["sweep"]:
            del r["sweep"]["_rank"]


def shop_score(r, rel):
    """Rank a place to buy from (robot shop, supplier, marketplace): range, reach, evidence, card checkout."""
    if r["type"] not in ("robot_shop", "supplier", "marketplace") or r["hidden"]:
        return None, None
    sh, why, pts = rel["shop"], [], 0

    def add(n, t):
        nonlocal pts
        if n:
            pts += n
            why.append(f"{n:+d} {t}")
    rng = sh["range"]["supplier" if r["type"] == "supplier" else "robot_shop"]
    n = len([c for c in r["categories"] if c in rng])
    add(min(sh["range_max"], n * sh["per_category"]), f"range: {n} relevant part categories")
    c, rc = r["country"], sh["reach"]
    if c in rel["home"]:
        add(rc["home"], f"buyable at home ({c})")
    elif c in rel["near"]:
        add(rc["near"], f"nearby ({c})")
    elif c in rel["export_hubs"]:
        add(rc["export_hub"], f"export hub ({c})")
    elif c is None:
        add(rc["unknown"], "country unknown")
    else:
        add(rc["elsewhere"], f"far from home ({c})")
    found = len([x for x in r["spaces"] if x not in ("roles", "libraries", "profiles")])
    add(sh["found_by_3"] if found >= 3 else sh["found_by_2"] if found == 2 else 0, f"found by {found} searches")
    add(sh["website"] if r["website"] else 0, "website known")
    add(sh["in_library"] if r.get("libraries") else 0, "already in a parts library")
    add(sh["card_checkout"] if r.get("b2") in ("B2C", "both") else 0, "card checkout")
    return max(0, min(100, pts)), why


def relevance(r, rel):
    """(score 0..100, why, hidden) from relevance.json. Transparent on purpose: every point has a reason."""
    st = str(r["status"])
    owner = r.get("owner") or {}
    if st in rel["hidden_status"] or st.startswith("duplicate_of") or owner.get("status") == "drop":
        return 0, [st if st != "listed" else "dropped by owner"], True, {}
    why, pts = [], 0

    def add(n, text):
        nonlocal pts
        if n:
            pts += n
            why.append(f"{n:+d} {text}")

    x = r.get("extrusion") or {}
    xs, types = rel["extrusion_scope"], set(x.get("profile_types") or [])
    sweep_tier = (r.get("sweep") or {}).get("tier")
    if sweep_tier in ("A", "B"):
        xf, xwhy = xs["in_scope"], f"closed profile in scope (library sweep, tier {sweep_tier})"
    elif sweep_tier == "D":
        xf, xwhy = xs["custom_die"], "custom-die extruder (library sweep)"
    elif sweep_tier in ("T", "X"):
        xf, xwhy = xs["out_of_scope"], f"library sweep: tier {sweep_tier}"
    elif types & set(xs["in_scope_types"]):
        xf, xwhy = xs["in_scope"], "closed profile in scope"
    elif "custom_die" in types:
        xf, xwhy = xs["custom_die"], "custom-die extruder"
    elif types:
        xf, xwhy = xs["out_of_scope"], "no in-scope profile seen"
    else:
        xf, xwhy = xs["not_checked"], "profile types not checked"
    sp = rel["specialist"]
    nc = len(r["categories"])
    spec = sp["up_to_2_categories"] if nc <= 2 else sp["up_to_4_categories"] if nc <= 4 else 0
    cat_pts = {c: round(rel["category"].get(c, 0) * (xf if c == "extrusion_profile" else 1)) for c in r["categories"]}
    if cat_pts:
        c = max(cat_pts, key=cat_pts.get)
        add(cat_pts[c], f"sells {c}" + (f" ({xwhy})" if c == "extrusion_profile" else ""))
        top_cat = cat_pts[c]
    else:
        top_cat = 0
    add(spec, f"specialist ({nc} categor{'y' if nc == 1 else 'ies'})")
    roles = r["roles"] or ["unknown"]
    n, ro = max((rel["role"].get(x, 0), x) for x in roles)
    add(n, ro.replace("_", " "))
    rc, c = rel["reach"], r["country"]
    if "maker" in roles:
        add(rc["maker"], "maker: worth knowing anywhere")
    elif r["roles"]:
        if c in rel["home"]:
            add(rc["reseller_home"], f"reseller at home ({c})")
        elif c in rel["near"]:
            add(rc["reseller_near"], f"reseller nearby ({c})")
        elif c in rel["export_hubs"]:
            add(rc["reseller_export_hub"], f"reseller in an export hub ({c})")
        elif c is None:
            add(rc["reseller_unknown_country"], "reseller, country unknown")
        else:
            add(rc["reseller_elsewhere"], f"reseller far from home ({c})")
    ev, e = rel["evidence"], 0
    evwhy = []
    if r["website"]:
        e += ev["has_website"]; evwhy.append("website known")
    found = len([x for x in r["spaces"] if x not in ("roles", "libraries")])
    if found >= 3:
        e += ev["found_by_3_searches"]; evwhy.append(f"found by {found} searches")
    elif found == 2:
        e += ev["found_by_2_searches"]; evwhy.append("found by 2 searches")
    if "libraries" in r["spaces"]:
        e += ev["in_a_parts_library"]; evwhy.append("already in a parts library")
        if max([int(n) for n in re.findall(r"\((\d+) records\)", r["notes"] or "")] or [0]) >= 10:
            e += ev["library_10_plus_records"]; evwhy.append("10+ records there")
    add(min(e, ev["max"]), "; ".join(evwhy))
    checked = ev["checked_ok"] if st == "ok" and x else 0
    if checked and cat_pts and c in EXT:
        add(checked, "checked on its own site")
    if x.get("sells_by") in ("card", "both"):
        add(rel["buyability"]["sells_by_card"], "sells by card")
    if x.get("drawings") == "public":
        add(rel["buyability"]["drawings_public"], "public drawings")
    pen = rel["penalty"]
    if r["lead"]:
        add(-pen["lead"], "unconfirmed lead")
    for f in ("unsourced", "unreachable_from_cloud"):
        if f in r["flags"]:
            add(-pen[f], f.replace("_", " "))
    if owner.get("status") == "evaluate":
        add(rel["owner"]["keep"], "kept by owner")
    base = pts - top_cat - (checked if cat_pts and c in EXT else 0)
    cat_score = {k: max(0, min(100, base + n + (checked if k in EXT else 0))) for k, n in cat_pts.items()}
    return max(0, min(100, pts)), why, False, cat_score


def main():
    alias = alias_map()
    reg_path = HERE / "data" / "ids.json"   # id -> name key, kept across builds so ids never change
    reg = json.loads(reg_path.read_text()) if reg_path.exists() else {}
    key_to_id = {k: i for i, k in reg.items()}
    groups = []            # merged vendors
    by_key, by_dom = {}, {}
    problems = []
    searched = []
    for d in load_drops():
        searched.append(d)
        for v in d.get("vendors") or []:
            name = (v.get("name") or "").strip()
            if not name:
                continue
            k, dom = name_key(name), domain(v.get("website"))
            if not k:
                k = "u:" + name   # no Latin letters at all: key on the name itself, never merge on an empty key
            k = alias.get(k, k)
            if v.get("id") in reg:           # stage-2 drops name the vendor by id
                k = alias.get(reg[v["id"]], reg[v["id"]])
            g = (by_dom.get(dom) if dom else None) or by_key.get(k)
            if g is None:
                g = {"names": Counter(), "websites": Counter(), "countries": Counter(), "roles": set(),
                     "categories": set(), "maker_behind": set(), "lead": [], "sources": [], "notes": [],
                     "spaces": set(), "drops": set(), "verified": [], "profiles": [], "key": k,
                     "brands": set(), "hints": [], "wnotes": []}
                groups.append(g)
            g["names"][name] += 1
            if v.get("website"):
                g["websites"][v["website"]] += 1
            if v.get("country"):
                g["countries"][str(v["country"]).upper()] += 1
            for r in v.get("roles") or []:
                (g["roles"].add(r) if r in ROLE_IDS else problems.append(f"{d['drop']}: {name}: unknown role {r}"))
            for c in v.get("categories") or []:
                (g["categories"].add(c) if c in CAT_IDS else problems.append(f"{d['drop']}: {name}: unknown category {c}"))
            mb = v.get("maker_behind")
            g["maker_behind"].update([mb] if isinstance(mb, str) else (mb or []))
            if "lead" in v:
                g["lead"].append(bool(v["lead"]))
            s = dict(v.get("source") or {})
            if s:
                s["drop"] = d["drop"]
                g["sources"].append(s)
            if v.get("notes"):     # a sweep's notes on how it sourced a reseller are working notes, never shown
                g["wnotes" if d.get("space") in WORK_NOTE_SPACES else "notes"].append(v["notes"])
            if v.get("verified"):
                g["verified"].append((d.get("date") or "", d["drop"], v))
            if isinstance(v.get("profile"), dict):
                g["profiles"].append((d.get("date") or "", d["drop"], v))
            if isinstance(v.get("brands"), list):     # brands a reseller carries, from any drop (brand partner pages)
                g["brands"].update(b.strip() for b in v["brands"] if isinstance(b, str) and b.strip())
            if v.get("audience"):
                g["hints"].append((d.get("date") or "", d["drop"], v))
            g["spaces"].add(d.get("space") or "?")
            g["drops"].add(d["drop"])
            by_key.setdefault(k, g)
            if dom:
                by_dom.setdefault(dom, g)
            for w in g["websites"]:
                if domain(w):
                    by_dom.setdefault(domain(w), g)

    review = json.loads((HERE / "owner_review.json").read_text()) if (HERE / "owner_review.json").exists() else {}
    verdicts = review.get("vendors") or {}

    out, ids = [], set()
    for g in groups:
        name = g["names"].most_common(1)[0][0]
        vid = key_to_id.get(g["key"]) or slug(name)
        while vid in ids:
            vid += "-2"
        ids.add(vid)
        reg[vid] = g["key"]
        # latest check wins, except that a check that saw the product ("ok") beats one that did not
        ver = sorted(g["verified"], key=lambda x: (x[2].get("status") == "ok", x[0], x[1]))[-1][2] if g["verified"] else None
        conflict = len({str(x[2].get("status")) for x in g["verified"]} - {"unreachable", "None"}) > 1
        vstat = str(ver.get("status") or "unconfirmed") if ver else None
        unreachable = bool(ver) and not (vstat in ("ok", "dead", "not_extrusion") or vstat.startswith("duplicate_of"))
        if ver and not unreachable:   # a stage-2 check on the vendor's own site replaces what discovery guessed
            g["websites"] = Counter({ver["website"]: 1}) if ver.get("website") else Counter()
            if ver.get("country"):       # a check that could not read the country keeps discovery's
                g["countries"] = Counter({ver["country"].upper(): 1})
            g["roles"] = (g["roles"] - BASE_ROLES) | (set(ver.get("roles") or []) & BASE_ROLES)
            g["categories"] = (g["categories"] - EXT) | (set(ver.get("categories") or []) & EXT)
            name = ver.get("name") or name
        if "robot_reseller" in g["roles"]:
            g["roles"].add("distributor")
        countries = [c for c, _ in g["countries"].most_common()]
        flags = ["verify_conflict"] if conflict else []
        if len(countries) > 1:
            flags.append("country_differs:" + "/".join(countries))
        if not g["roles"]:
            flags.append("role_unknown")
        site = g["websites"].most_common(1)[0][0] if g["websites"] else None
        if unreachable:
            flags.append("unreachable_from_cloud" if vstat == "unreachable" else "unconfirmed")   # check blocked or inconclusive: discovery values kept
        if site and (not ver or unreachable) and domain(site) not in {domain(s.get("url")) for s in g["sources"]}:
            flags.append("website_unverified")   # no cited page is on this domain: confirm in stage 2
        if not any(s.get("url") for s in g["sources"]):
            flags.append("unsourced")      # listed from memory or a search that did not show it: check in stage 2
        rec = {
            "id": vid, "name": name,
            "aka": sorted(set(g["names"]) - {name}) or None,
            "website": g["websites"].most_common(1)[0][0] if g["websites"] else None,
            "country": countries[0] if len(countries) == 1 else None,
            "roles": [r for r in ROLE_IDS if r in g["roles"]],
            "categories": [c for c in CAT_IDS if c in g["categories"]],
            "maker_behind": sorted(g["maker_behind"]) or None, "maker_behind_ids": None,
            "brands": None, "data_access": None,
            "lead": (bool(ver.get("lead")) if ver else all(g["lead"])) if g["lead"] else False,
            "stage": 2 if ver else 1,
            "status": vstat if ver else "listed",
            "verified": ver.get("verified") if ver else None,
            "extrusion": ver.get("extrusion") if ver and not unreachable else None,
            "spaces": sorted(g["spaces"]), "sources": g["sources"],
            "first_found": min((s.get("accessed") or "9999") for s in g["sources"]) if g["sources"] else None,
            "flags": flags, "notes": " | ".join(dict.fromkeys(g["notes"])) or None,
            "owner": None,
            "_profiles": g["profiles"], "_brands": g["brands"], "_hints": g["hints"], "_wnotes": g["wnotes"],
        }
        if rec["first_found"] == "9999":
            rec["first_found"] = None
        out.append(rec)

    keymap = {name_key(n): r["id"] for r in out for n in [r["name"]] + (r["aka"] or [])}
    for r in out:
        if r["maker_behind"]:
            r["maker_behind_ids"] = [keymap.get(name_key(m)) for m in r["maker_behind"]]
    for r in out:
        apply_profile(r)
        extra = r.pop("_brands")
        if extra:
            r["brands"] = sorted(set(r["brands"] or []) | extra, key=lambda b: (b.lower(), b))
    subtypes(out)
    lib_counts(out)
    library_sweeps(out)
    known, pages = audience.load(HERE / "drops")
    audience.apply_roles(out, known)      # well-known roles only where no drop named one; owner still wins below
    for r in out:
        verdict = verdicts.get(r["id"])
        if verdict:      # owner's word wins: applied after every drop, collector and sweep
            r["owner"] = verdict
            for f in ("roles", "categories", "country", "website", "maker_behind", "status", "b2"):
                if verdict.get(f) is not None:
                    r[f] = verdict[f]
            if verdict.get("reseller_not_maker"):
                r["roles"] = [x for x in r["roles"] if x != "maker"] or ["distributor"]
                r["flags"].append("owner:reseller_not_maker")
        classify(r, verdict or {})
        audience.classify(r, known, pages, verdict or {})
        rank.hint_audience(r, r.pop("_hints"))   # a drop's audience call fills only an empty one
    rel = json.loads((HERE / "relevance.json").read_text())
    for r in out:
        r["score"], r["why"], r["hidden"], r["cat_score"] = relevance(r, rel)
        r["shop_score"], r["shop_why"] = shop_score(r, rel)
        audience.adjust(r, rel)            # owner 2026-12-16: research-grade first (SCORING.md)
        r["research_score"], r["research_why"] = audience.research_score(r, rel)
    rank.apply(out, rel, verdicts)         # owner 2026-12-16: one relevance order, familiar names first (RANKING.md)
    unknown = sorted(set(verdicts) - {r["id"] for r in out})
    problems += [f"owner_review.json: no vendor with id {u}" for u in unknown]

    reg_path.write_text(json.dumps(reg, indent=0, sort_keys=True) + "\n")
    for r in out:
        wn = r.pop("_wnotes", None)
        reader_text.split(r)
        if wn:
            r["work_notes"] = (r.get("work_notes") or []) + wn               # collectors' working notes out of what readers see
    out.sort(key=lambda r: r["name"].lower())
    today = datetime.date.today().isoformat()
    by_role = Counter(r for v in out for r in v["roles"] or ["(unknown)"])
    by_cat = {c: Counter() for c in CAT_IDS}
    for v in out:
        for c in v["categories"]:
            bar = [r for r in v["roles"] if not (r == "distributor" and "robot_reseller" in v["roles"])]
            for r in bar or ["unknown"]:   # a robot reseller counts once, as robot_reseller
                by_cat[c][r] += 1
            by_cat[c]["total"] += 1
    meta = {"built": today, "n": len(out), "stage": 1, "focus": rel["focus"], "home": rel["home"], "types": [{"id": a, "label": b, "scope": c} for a, b, c in TYPES], "library_urls": LIB_URL,
            "drops": [d["drop"] for d in searched],
            "by_role": dict(by_role), "by_category": {c: dict(n) for c, n in by_cat.items()},
            "by_country": dict(Counter(v["country"] or "?" for v in out).most_common()),
            "leads": sum(v["lead"] for v in out), "problems": problems,
            "audiences": dict(Counter(v["audience"] or "none" for v in out).most_common())}
    privacy.check(out, "vendors")   # no email or named person (public repo)
    (HERE / "data").mkdir(exist_ok=True)
    logos = json.loads((HERE / "logos.json").read_text()) if (HERE / "logos.json").exists() else {}   # fetch_logos.py
    for v in out:
        lg = logos.get(v["id"]) or {}
        if lg.get("file") and (HERE / lg["file"]).exists():
            v["logo"] = lg["file"]
            if lg.get("bg") == "dark":
                v["logo_dark"] = True
    (HERE / "data" / "vendors.json").write_text(json.dumps({"meta": meta, "categories": CATS, "vendors": out},
                                                           indent=1, ensure_ascii=False) + "\n")
    with open(HERE / "data" / "vendors.csv", "w", newline="") as f:
        w = csv.writer(f)
        w.writerow(["id", "name", "website", "country", "roles", "categories", "maker_behind", "lead",
                    "first_found", "source_url", "flags", "notes", "score", "why", "audience"])
        for v in out:
            w.writerow([v["id"], v["name"], v["website"] or "", v["country"] or "", ";".join(v["roles"]),
                        ";".join(v["categories"]), ";".join(v["maker_behind"] or []), int(v["lead"]),
                        v["first_found"] or "", (v["sources"][0].get("url") if v["sources"] else "") or "",
                        ";".join(v["flags"]), v["notes"] or "", v["score"], "; ".join(v["why"]), v["audience"] or ""])
    write_searched(searched, today)
    print(f"{len(out)} vendors; roles {dict(by_role)}; leads {meta['leads']}; problems {len(problems)}")
    for p in problems[:20]:
        print("  ", p)


def write_searched(drops, today):
    L = ["# What the vendor search has covered", "", f"Generated by `build_vendors.py` on {today}; do not edit.",
         "Read before searching: do not repeat a query, retry a blocked site another way, or re-list a vendor.", ""]
    for d in drops:
        L += [f"## {d['drop']} ({d.get('space')}, {d.get('date')}, {len(d.get('vendors') or [])} vendors)", ""]
        s = d.get("searched") or []
        L += ["Searched: " + "; ".join(str(x) for x in s[:200]) + (" …" if len(s) > 200 else ""), ""]
        if d.get("blocked"):
            L += ["Blocked: " + "; ".join(str(x) for x in d["blocked"]), ""]
    (HERE / "SEARCHED.md").write_text("\n".join(L) + "\n")


if __name__ == "__main__":
    main()

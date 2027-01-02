"""Build the actuator companies page from the research files in drops/<agent>/<company>.json.

    python3 build_companies.py                       write data/ (and the list the actuator page reads)
    python3 build_companies.py --check               the same checks, nothing written
    python3 build_companies.py --mark-checked F...   a second agent has compared these files with their sources

data/index.json      one short entry per company: what the table, chart and filters use
data/co/<id>.json    everything about one company, loaded when it is opened
data/links.json      every "X sells to Y", loaded with that view
data/factories.json  every site, loaded with that view
report.json          what a person should look at: two files on one company, names and towns not recognised
"""
import datetime as dt
import glob
import hashlib
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
LIBS = os.path.dirname(os.path.dirname(HERE))
sys.path[:0] = [LIBS, HERE]
import check                                       # noqa: E402  the drop checker the researchers use
import facts                                       # noqa: E402
import kinds                                       # noqa: E402
import plain as plain_words                        # noqa: E402
import marks                                       # noqa: E402
import people                                      # noqa: E402
import periods                                     # noqa: E402
from common import privacy, renown                 # noqa: E402
from facts import part_year                        # noqa: E402
from parties import NOTE, Parties, bare, local     # noqa: E402
from places import code, place, ramp, site         # noqa: E402
from text import plain, web                        # noqa: E402

OUT = os.path.join(HERE, "data")
CERT = ("confirmed", "press", "claim", "rumour", "unsure")     # unsure: called confirmed, but its own words say the sale is not
SLICE = re.compile(r"\b(line|division|segment|business|modules|products) only\b|(orders|shop) only|\bsegment of\b|\ba floor\b|\bcounting only\b", re.I)
GOING = re.compile(r"\bcontinuing\b", re.I)          # what is left after a business is sold is the whole company, not a slice
APART = re.compile(r"\bis not in it\b", re.I)          # the company that makes the actuators is outside this figure


def load(path):
    return json.load(open(path, encoding="utf-8"))


def sha(path):
    return hashlib.sha256(open(path, "rb").read()).hexdigest()[:16]


# ---------- which files are about the same company ----------
def group(files, known, firms=None, apart=()):
    """[[file, ...], ...]: files that name one company, by companies.json, by the name, by the local name, or by hand (firms in parties.json).
    apart: pairs "A / B" that are two companies although they share a name, such as a parent and its daughter."""
    alone = {n for p in apart for n in p.split(" / ")}
    home, groups = {}, []
    for f in files:
        d = f["d"]
        c = renown.find(known, d["company"])
        keys = {"c:" + c["name"]} if c else set()
        keys |= {"k:" + renown.key(n) for n in (d["company"], d.get("local_name"), (firms or {}).get(d["company"]), *local(d.get("local_name"))) if renown.key(n)}
        keys = {"n:" + d["company"]} if d["company"] in alone else keys
        hits = []
        for k in keys:
            if k in home and not any(home[k] is h for h in hits):
                hits.append(home[k])
        hit = hits[0] if hits else []
        for h in hits[1:]:                                     # this file is what joins two groups made before it
            hit += h
            groups = [g for g in groups if g is not h]
            home.update({k: hit for k, v in home.items() if v is h})
        if not hits:
            groups.append(hit)
        hit.append(f)
        for k in keys:
            home.setdefault(k, hit)
    return groups


PLACE = re.compile(r"^(中国|北京|上海|天津|重庆|深圳|广州|东莞|杭州|宁波|苏州|无锡|常州|南京|武汉|成都|浙江|江苏|广东|湖北|四川|山东)市?|(股份|责任)?有限(责任)?公司$|(科技|智能|技术|集团|股份)+$")


def alike(groups):
    """Companies kept apart whose local names share their distinctive part: one firm under two names, or two that only look it."""
    def core(n):
        old = None
        while old != n:
            old, n = n, PLACE.sub("", n)
        return n
    C = [(g[0]["d"]["company"], {core(n) for n in local(f"{g[0]['d'].get('local_name') or ''} / {g[0]['d']['company']}") if re.search(r"[\u4e00-\u9fff]", n) and len(core(n)) > 1}) for g in groups]
    return [f"{a} / {b}" for i, (a, x) in enumerate(C) for b, y in C[i + 1:] if any(p in q or q in p for p in x for q in y)]


def zeros(A):
    """Each 0 gets its words, the same in the table, the record and Compare: [what stands for the figure, why]. A 0 by the company's own word is none sold; any other 0 only says that nothing is published."""
    for a in A:
        if a["hi"] <= 0:
            part = max((b for b in A if b.get("f") == "part" and b["hi"] > 0 and b["k"] == a["k"]), key=lambda b: b["y"] or 0, default=None)
            a["z"] = (["none sold", "by the company's own word"] if a["b"] == "reported" else
                      ["no full-year figure", f"a partial one is published: ${part['hi'] / 1e6:.3g}M in {part['y']}"] if part and a.get("f") != "part" else
                      ["no figure found", "no yearly total is published"])
    return A


def lead(fs):
    """The file the page leads with: checked first, then the one with more in it. The others stay, one click away."""
    return sorted(fs, key=lambda f: (not f["checked"], -len(json.dumps(f["d"])), f["file"]))


# ---------- the two sales figures ----------
def base(a, rs):
    """Which whole-company figure a file's share is a share of: its place in `revenue`, or None when it is none of them."""
    sh, hi = a.get("share_high"), a.get("high_usd") or 0
    if not sh or not hi:
        return None
    off = [(abs((r.get("high") or r["usd"]) * sh - hi) / hi, i) for i, r in enumerate(rs) if r.get("usd")]
    far, i = min(off, default=(9, None))
    if far > (0.3 if sh < 0.001 else 0.06):                        # a tiny share is rounded hard in the files
        return None
    lo, sl = a.get("low_usd") or 0, a.get("share_low") or 0        # the low end may be a share of another, lower total
    return i if sh < 0.001 or abs((rs[i].get("low") or rs[i]["usd"]) * sl - lo) <= 0.1 * max(lo, 1) else None


def worded(r):
    """An estimate whose range stands only in its words ("USD 1.5 to 3.5 million") gets it as numbers too."""
    m = re.match(r"(?:estimated )?USD ([\d.]+) to ([\d.]+) million\b", r.get("local") or "", re.I)
    if m and r.get("basis") == "estimate" and not r.get("low"):
        r["low"], r["high"] = float(m[1]) * 1e6, float(m[2]) * 1e6
    if r.get("basis") != "estimate" or r.get("low") or not r.get("usd"):
        return
    say = r.get("local") or ""
    for m in re.finditer(r"([A-Z]{3}) ([\d.,]+) ?(?:M|million)? ?(?:-|–|to) ?(?:[A-Z]{3} )?([\d.,]+)( million|M)?", say):
        lo, hi = (float(x.replace(",", "").rstrip(".")) for x in (m[2], m[3]))
        mids = [float(x.replace(",", "")) for x in re.findall(rf"midpoint {m[1]} ([\d.,]*\d)", say) + re.findall(rf"{m[1]} ([\d.,]*\d)(?: ?M| million)?(?: \(?estimated)? (?:estimated )?midpoint", say)] + ([r["usd"] / (1e6 if m[4] else 1)] if m[1] == "USD" else [])
        mid = next((x for x in mids if x and abs((lo + hi) / 2 / x - 1) < 0.05), None)
        if mid and 0 < lo < hi:                                    # "CNY 25 million - 45 million (midpoint CNY 35 million)": the same range in dollars
            r["low"], r["high"] = round(r["usd"] * lo / mid), round(r["usd"] * hi / mid)
            return


def short(t, n=150):
    """What a figure covers, for the table: the company's own file keeps the whole text."""
    return t if len(t or "") <= n else t[:n].rsplit(" ", 1)[0].rstrip(",;:(") + " …"


def actuator(d, look):
    out = []
    for i, a in enumerate(d.get("actuator_revenue") or []):
        k, flag, read = kinds.kind(d["company"], i, a)
        if not read:
            look["kind"].append({"company": d["company"], "covers": a.get("covers"), "suggestion": kinds.guess(a.get("covers"))})
        b, more = base(a, d.get("revenue") or []), kinds.unread(d["company"], a, flag)
        if more:
            look[more].append({"company": d["company"], "covers": a.get("covers")})
        say, ends = kinds.said(d["company"], a)
        flag = flag or ("plan" if a.get("plan") else "part" if a.get("part") else "")
        over = a.get("over") or b is not None and d["revenue"][b].get("over") and (a.get("share_low") or 0) >= 0.9      # nearly all of "more than CNY 100 million"
        out.append({"k": k, "lo": 0 if flag == "cap" else a.get("low_usd") or 0, "hi": a.get("high_usd") or 0, "y": a.get("year"), "b": "sum" if ends and a.get("basis") != "estimate" else a.get("basis"), "cov": short(a.get("covers")),
                    **({"f": flag} if flag else {}), **({"say": say} if say else {}), **({"ends": 1} if ends else {}), **({"sb": b} if b is not None else {}), **({"ov": 1} if over else {}), **({"to": a["to"]} if a.get("to") and flag != "part" else {})})
    return out


def whose(r):
    """Who a whole-company figure is of, without years and brackets: "Audited FY2024 group revenue: ..." is the same one each year."""
    return re.sub(r"[\d\W_]|FY", "", bare(r.get("of") or ""))[:14].lower()


def done(r, d):
    """True when the business year of a line was over on the day of the research."""
    now = d.get("researched") or "2026-12-31"
    return f"{r['year']}-{r.get('to') or 12:02}" < now[:7]


def whole(d, at=None):
    """The whole-company figure to show; at: take this line of `revenue`."""
    rs = d.get("revenue") or []
    past = [r for r in rs if r.get("usd") and not r.get("plan")]     # a forecast never leads while there are real sales, be they of a part only
    txt = lambda r: f"{r.get('local') or ''} {r.get('of') or ''}"   # noqa: E731
    r = next((r for r in past if not part_year(r) and (GOING.search(txt(r)) or not SLICE.search(txt(r)))), None)
    for x in rs[rs.index(r) + 1:] if r else []:                    # published years listed oldest first: the newest finished one of the same unbroken run leads
        same = (x.get("scope"), x.get("basis"), whose(x)) == (r.get("scope"), r.get("basis"), whose(r))
        if same and not x.get("plan") and x.get("basis") == "reported" and x.get("usd") and done(x, d) and x.get("year") == (r.get("year") or 0) + 1 and not part_year(x):
            r = x
    if r:                                                          # a part that is larger than an older "whole" says more: it leads, marked as a part
        r = next((x for x in past[:past.index(r)] if not part_year(x) and x["usd"] > r["usd"] and (x.get("year") or 0) >= (r.get("year") or 0) and x.get("scope") == r.get("scope")), r)
    r = rs[at] if at is not None else r
    r = r or next((r for r in past if not part_year(r)), None) or next(iter(past), None) or next((r for r in rs if r.get("usd")), None)     # a full year of a part of the company before a part of a year, and a forecast last
    part = bool(r) and not r.get("plan") and (part_year(r) or SLICE.search(txt(r)) and not GOING.search(txt(r)))
    if not r:
        return None
    return {"i": rs.index(r), "v": r["usd"], "y": r.get("year"), "b": r.get("basis"), "s": r.get("scope"), "of": r.get("of"), **({"lo": r["low"], "hi": r["high"]} if r.get("low") and r.get("high") else {}), **({"p": 2 if part_year(r) else 1} if part else {}), **({"x": 1} if APART.search(txt(r)) else {}),
            **{k: 1 for k, f in (("pl", "plan"), ("ov", "over"), ("nd", "undated")) if r.get(f)}, **({"to": r["to"]} if r.get("to") else {})}


# ---------- what stands in the files and must reach the page ----------
LISTS = ("revenue", "actuator_revenue", "units", "customers", "suppliers", "factories", "business", "products", "opinions", "shops", "documents", "searched")


def tidy(d):
    """A researcher's aside is "note" everywhere (the files also write "notes"); counts carry how they may be read; a sale whose own words doubt it is not confirmed."""
    for x in (x for k in LISTS for x in d.get(k) or []):
        said = [str(v) for v in (x.get("period") and f"Period: {x['period']}.", x.pop("note", None), x.pop("notes", None), x.pop("specs", None), x.pop("fx_note", None), x.pop("method", None) if "usd" in x else None) if v]
        if said:
            x["note"] = " ".join(said)
    for o in d.get("opinions") or []:
        o["where"] = o.get("where") or o.get("source") or o.get("by")
    for s in d.get("factories") or []:                             # names the brief does not have, put under the ones the page reads
        facts.area(s)
        n = next((s.pop(k) for k in ("employees", "headcount") if type(s.get(k)) in (int, float)), None)
        if n and not s.get("staff"):
            s["staff"] = n
        if s.get("role"):
            s["note"] = " ".join([f"Role: {s.pop('role')}.", s.get("note") or ""]).strip()
    for u in d.get("units") or []:
        if u["kind"] != "capacity" and facts.count(u):
            u["f"] = facts.count(u)
        if facts.over(u):
            u["over"] = 1
        if facts.old(u):
            u["old"] = 1
    for x in (d.get("customers") or []) + (d.get("suppliers") or []):
        if x["certainty"] == "confirmed" and not facts.sure(x):
            x["certainty"] = "unsure"


def staff(d, c, hand, listed):
    """facts.people with what it must know: who owns the company, and whether the count in common/companies.json is this company's at all."""
    if c and c["name"] != d["company"] and c["name"] in listed:
        return facts.people(d, None, c["name"])                 # that count belongs to another company of this list
    own = c and renown.key(c["name"]) in {renown.key(n) for n in (d["company"], d.get("local_name"), *local(d.get("local_name")))}
    return facts.people(d, c, (c or {}).get("parent") or "", hand.get(d["company"]) or ("" if own or not c else c["name"]))


def overlaps(groups, pairs, known):
    """{id: [[id of the other, 1 when this company's sales are inside the other's, whose sales these are when not its own]]}, and what parties.json lacks:
    daughters whose parent is on the list, and two daughters of one parent when the figure shown for one is the whole parent's."""
    ids = {f["d"]["company"]: g[0]["id"] for g in groups for f in g}
    out, new = {}, []
    for a, b in pairs.items():
        b, name = (b["in"], [b["as"]]) if isinstance(b, dict) else (b, [])
        if a in ids and b in ids:
            out.setdefault(ids[a], []).append([ids[b], 1, *name])
            out.setdefault(ids[b], []).append([ids[a], 0])
        else:
            new.append(f"{a} / {b}: a name in parties.json that no file has")
    top = {n: (renown.find(known, n) or {}).get("parent") or "" for n in ids}
    shown = {f["d"]["company"]: (whole(f["d"]) or {}).get("of") or "" for g in groups for f in g[:1]}
    for b, of in shown.items():
        word = re.split(r"[ (]", top.get(b) or "")[0]
        if len(word) > 3 and re.match(rf"{re.escape(word)}\b", of, re.I):
            new += [f"{a} / {b}" for a in ids if a != b and ids[a] != ids[b] and a not in pairs and renown.key(top[a]) == renown.key(top[b])]
    for n in ids:
        up = (renown.find(known, n) or {}).get("parent")
        up = next((x for x in ids if up and renown.key(x) == renown.key(up) and ids[x] != ids[n]), None)
        if up and n not in pairs:
            new.append(f"{n} / {up}")
    return out, new


# ---------- who sells to whom ----------
def edges(groups, P):
    """Every line of every file as one edge: [seller, buyer, what, certainty, year, value, share, url, file's company id, name as written, file checked, the researcher's note,
    how many parties the line names: what it says was sold is said of all of them together, what one of the two said to deny it]."""
    out = []
    for g in groups:
        for f in g:
            me = "@" + g[0]["id"]
            for side, what in (("customers", "buys"), ("suppliers", "sells")):
                for x in f["d"].get(side) or []:
                    both = P.split(x["name"])
                    if x.get("no"):                                    # read by a person: this line names firms, but no sale (marks.py)
                        x["refs"] = [[P.ref(n), n] for n in both]
                        continue
                    for n in both:
                        r = P.ref(n)
                        n = re.sub(r"^Customer-Supplier (\w+)", r"Company \1, both customer and supplier", n)
                        x.setdefault("refs", []).append([r, n])
                        if r == me:
                            continue
                        a, b = (me, r) if side == "customers" else (r, me)
                        out.append([a, b, x.get(what) or "", CERT.index(x["certainty"]), x.get("year"), x.get("value") or "", x.get("share"), web(x.get("url")), g[0]["id"], "" if r.startswith("@") else n, int(f["checked"]), x.get("note") or "", len(both), x.get("deny") or ""])
    return out


def parties(E, me, sells):
    """How many firms stand on one side of `me`, as the picture of who sells to whom counts them (links.js side()): a named firm once, each line with an unnamed one by itself."""
    far = [e[1 if sells else 0] for e in E if e[0 if sells else 1] == me]
    return len({x for x in far if x}) + sum(not x for x in far)


def actuator_page(groups, known):
    """{maker as the actuator and motor pages write it: id here}, for the link in their company panel."""
    want, by, exact = {}, {}, {f["d"]["company"]: g[0]["id"] for g in groups for f in g}
    for g in groups:
        for f in g:
            c = renown.find(known, f["d"]["company"])
            by.update({renown.key(n): g[0]["id"] for n in (f["d"]["company"], c and c["name"]) if n and renown.key(n)})
    page = os.path.join(LIBS, "explorer")
    acts, mots = load(os.path.join(page, "actuators.json")), load(os.path.join(page, "motors.json"))
    names = {r["vendor"] for r in acts["actuators"]} | {m.get("co") for m in acts["makers"].values()} | set(mots["words"].get("vendor") or []) | set(mots["words"].get("co") or [])
    for n in sorted(x for x in names if x):
        c = renown.find(known, n)
        hit = exact.get(n) or (exact.get(c["name"]) or by.get(renown.key(c["name"])) if c else by.get(renown.key(n)))
        if hit:
            want[n] = hit
    return want


def build(write=True):
    files, bad, marked, named = [], [], load(os.path.join(HERE, "checked.json"))["files"], []
    for p in sorted(glob.glob(os.path.join(HERE, "drops", "*", "*.json"))):
        name = os.path.relpath(p, os.path.join(HERE, "drops"))
        prob = check.problems(p)
        hard = [x for x in prob if x.startswith(("not JSON", "missing", "side", "cites", "type")) or " lacks " in x or "is not one of" in x]
        if hard:
            bad.append({"file": name, "problems": prob})
            continue
        d = load(p)
        privacy.check(d, name) if privacy.personal_emails(d) else None
        if re.search(r"/Users/|/private/tmp|claude\.ai/", json.dumps(d)):
            bad.append({"file": name, "problems": ["names a path or address that is not public"]})
            continue
        if people.found(d):                                     # the page never prints one; the file itself still has to be corrected
            named.append({"file": name, "names": len(people.found(d))})
            d = people.redact(d)
        prob = [x for x in prob if not x.startswith("names a person")]
        tidy(d)
        files.append({"file": name, "d": d, "id": os.path.splitext(os.path.basename(p))[0], "soft": prob,
                      "checked": marked.get(name, {}).get("sha") == sha(p), "stale": name in marked and marked[name]["sha"] != sha(p)})
    moved = [m for f in files for m in ramp(f["d"])]
    words, read, years = [], {}, []
    for f in files:
        for r in f["d"].get("revenue") or []:
            worded(r)
            if r.get("basis") == "estimate" and not r.get("low") and re.search(r"\d to [\d.]+ (m|b)illion", r.get("local") or ""):
                words.append({"file": f["file"], "local": r["local"]})
    cn = {c["c"]: c["n"] for c in load(os.path.join(LIBS, "vendors/data/countries.json"))["countries"] if c["c"]} | {"HK": "Hong Kong", "SG": "Singapore", "US": "United States", "MO": "Macau", "LI": "Liechtenstein"}
    abroad = {plain(n): c for c, n in cn.items()}
    for f in files:
        f["d"]["country"] = code(f["d"]["country"], abroad)
        for x in f["d"].get("factories") or []:
            x["country"] = code(x.get("country"), abroad)
        for x in (f["d"].get("customers") or []) + (f["d"].get("suppliers") or []):
            x["name"] = NOTE.sub("", x["name"]).strip() or x["name"]
        for k, v in marks.apply(f["d"]).items():
            read.setdefault(k, []).extend(v)
        marks.spread(f["d"])
        years += periods.settle(f["d"], marks.SET["periods"].get(f["d"]["company"]) or ())
    known, hand = renown.load(renown.PATH), load(os.path.join(HERE, "parties.json"))
    groups = [lead(g) for g in group(files, known, hand["firms"], hand["not_one"])]
    for f in files:
        plain_words.clean(f["d"])                               # the working log stays in the research file; after the leading file is chosen, which goes by how much a file holds
    ids = [g[0]["id"] for g in groups]
    for g in groups:                                            # two companies must never share an id
        if ids.count(g[0]["id"]) > 1:
            g[0]["id"] += "-" + plain(g[0]["d"]["country"])
    P, towns, missing, look = Parties(groups, known), load(os.path.join(HERE, "places.json")), set(), {"kind": [], "ends": [], "goods": []}
    E = edges(groups, P)
    index, sites, details, (over, daughters), listed = [], [], {}, overlaps(groups, hand["overlap"], known), {f["d"]["company"] for g in groups for f in g}
    for g in groups:
        f, d, cid = g[0], g[0]["d"], g[0]["id"]
        c = renown.find(known, d["company"])
        A = zeros(actuator(d, look))
        h = next((i for f in (None, "plan") for i, a in enumerate(A) if a.get("f") == f and a["hi"] > 0), None)   # the first the researcher gave that is a full year, else a forecast
        if h is None and any(a["hi"] <= 0 and not a.get("f") for a in A):   # nothing published for the actuators alone, but a limit from above is: lead with it
            h = next((i for i, a in enumerate(A) if a.get("f") == "cap" and a["hi"] > 0), None)
        ex = lambda side: parties(E, "@" + cid, side == "c")   # noqa: E731
        names = sorted({n for x in (d.get("customers") or []) + (d.get("suppliers") or []) for r, n in x.get("refs", []) if r})
        row = {"id": cid, "n": d["company"], "ln": d.get("local_name") or "", "c": d["country"], "cn": int(d["side"] == "china"), "t": d["summary"], "a": A, "h": h, "z": next((a["z"] for a in A if a["hi"] <= 0 and not a.get("f")), None) if h is None else None, "w": whole(d), "u": facts.units(d), "p": staff(d, c, hand["group_staff"], listed), "o": over.get(cid),
               "nc": ex("c"), "ns": ex("s"), "nf": len(d.get("factories") or []), "ok": int(f["checked"]), "q": "; ".join(names), "s": renown.score(c, "actuators") if c else 0,
               "e": int(not (any(a["hi"] > 0 for a in A) or d.get("revenue") or d.get("units") or d.get("factories") or ex("c"))), **({"two": len(g)} if len(g) > 1 else {})}
        b = A[h].get("sb") if h is not None else None           # the total this figure's share was worked out from
        if row["w"] and b is not None and b != row["w"]["i"] and A[h]["hi"] > 1.02 * (row["w"].get("hi") or row["w"]["v"]) and not part_year(d["revenue"][b]):
            row["w"] = whole(d, b)                              # more actuators than the first total: that one was a smaller firm of the group
        if h is not None and row["w"] and not row["w"].get("x") and not row["w"].get("p") and A[h]["hi"] > 1.02 * (row["w"].get("hi") or row["w"]["v"]):
            row["up"] = 1                                       # more than the whole company: one of the two figures is not what it says
        index.append({k: v for k, v in row.items() if v not in (None, "") and (k != "e" or v)})
        for x in d.get("factories") or []:
            sites.append(site(x, cid, place(x, towns, missing)))
        details[cid] = {"files": [{"by": x["d"]["by"], "date": x["d"]["researched"], "ok": x["checked"], **({"stale": 1} if x["stale"] else {}), **({"a": zeros(actuator(x["d"], look)), "w": whole(x["d"])} if x is not f else {}), "d": strip(x["d"])} for x in g],
                        "a": A, "h": h, "others": [e for e in E if "@" + cid in e[:2] and e[8] != cid]}
    dup = [{"company": g[0]["d"]["company"], "files": [f["file"] for f in g]} for g in groups if len(g) > 1]
    report = {"maybe_one_company": [x for x in alike(groups) if not {x, " / ".join(reversed(x.split(" / ")))} & set(hand["not_one"])], "two_files_on_one_company": dup, "files_left_out": bad, "checked_then_changed": [f["file"] for f in files if f["stale"]],
              "kind_not_read_yet": look["kind"], "towns_not_on_the_map": sorted(missing), "party_names_to_look_at": sorted(P.look), "names_joined_through_an_alias": sorted(P.joined),
              "capacity_still_to_come": moved, "range_only_in_words": words,
              "actuators_above_the_whole": [r["n"] for r in index if r.get("up")],
              "maybe_one_party": P.doubles(), "parent_also_on_the_list": daughters, "range_ends_not_read": look["ends"], "other_goods_not_read": look["goods"],
              "forecast_not_read": read["forecast"], "sale_not_read": read["sale"], "marks_without_a_line": [u for u in dict.fromkeys(read["unused"]) if u not in read["used"]],   # two files may cover one company "years_moved_to_the_rule": years,
              "files_naming_people": named,
              "minor_problems": [{"file": f["file"], "problems": f["soft"]} for f in files if f["soft"]]}
    mk = load(os.path.join(HERE, "markets.json"))                # does it make anything for dexterous robots: read by a person or agent, the filter the page opens with (owner 2027-01-01)
    for r in index:
        if r["id"] in mk["companies"]:
            r["mk"] = mk["companies"][r["id"]]["m"]
            details[r["id"]]["market"] = mk["companies"][r["id"]]
    report["market_not_read"] = [r["id"] for r in index if "mk" not in r]
    meta = {"markets": mk["groups"], "built": dt.date.today().isoformat(), "n": len(index), "checked": sum(r["ok"] for r in index), "kinds": kinds.SET["kinds"], "countries": {c: cn.get(c, c) for c in sorted(x for x in {r["c"] for r in index} | {s.get("cc", "") for s in sites} if len(x) == 2)}}
    if write:
        save(index, meta, E, P, sites, details, report, actuator_page(groups, known))
    print(f"{len(files)} files, {len(index)} companies, {meta['checked']} checked, {len(E)} sales links, {len(sites)} factory sites")
    print(f"actuator figure {sum(r.get('h') is not None for r in index)}, whole-company figure {sum('w' in r for r in index)}")
    for k, v in report.items():
        if v:
            print(f"  {k}: {len(v)}", *([json.dumps(x, ensure_ascii=False)[:170] for x in v[:8]]), sep="\n      ")
    return 1 if bad else 0


def strip(d):
    return {k: v for k, v in d.items() if v not in (None, "", []) and k not in ("company", "local_name", "country", "side", "researched", "by")}


def put(path, obj):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        json.dump(obj, f, ensure_ascii=False, separators=(",", ":"))
        f.write("\n")


def save(index, meta, E, P, sites, details, report, page):
    put(os.path.join(OUT, "index.json"), {"meta": meta, "companies": index})
    used = {k for e in E for k in e[:2]}
    put(os.path.join(OUT, "links.json"), {"names": {k: n for k, n in P.names.items() if k in used}, "ids": {k: i for k, i in P.ids.items() if k.isascii()}, "links": E})
    put(os.path.join(OUT, "factories.json"), sites)
    with open(os.path.join(HERE, "report.json"), "w", encoding="utf-8") as f:
        json.dump(report, f, ensure_ascii=False, indent=1)
        f.write("\n")
    os.makedirs(os.path.join(OUT, "co"), exist_ok=True)
    for p in glob.glob(os.path.join(OUT, "co", "*.json")):
        if os.path.splitext(os.path.basename(p))[0] not in details:
            os.remove(p)                                        # a company whose file was withdrawn
    for cid, d in details.items():
        put(os.path.join(OUT, "co", cid + ".json"), d)
    put(os.path.join(LIBS, "explorer", "company_files.json"), page)


def mark(paths):
    p = os.path.join(HERE, "checked.json")
    j = load(p) if os.path.exists(p) else {"_note": "Files a second agent compared with their sources. A file changed after that counts as unchecked again.", "files": {}}
    for f in paths:
        j["files"][os.path.relpath(os.path.abspath(f), os.path.join(HERE, "drops"))] = {"sha": sha(f), "date": dt.date.today().isoformat()}
    with open(p, "w", encoding="utf-8") as f:
        json.dump(j, f, indent=1, sort_keys=True)
        f.write("\n")
    print(f"{len(paths)} marked as checked")


if __name__ == "__main__":
    if "--mark-checked" in sys.argv:
        mark([a for a in sys.argv[1:] if not a.startswith("--")])
    else:
        sys.exit(build("--check" not in sys.argv))

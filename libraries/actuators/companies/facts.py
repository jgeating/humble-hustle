"""How a count of units, a count of staff and a "confirmed" sale may be read. Words decide, because the files say it only in words.

    count(u)            '' one year's actuators, motors or gears | 'sum' a running total | 'part' less than a year, or one order
                        | 'base' machines in use | 'plan' a target or forecast | 'wide' other goods, or not said what
    units(d)            the count the page shows for a company        people(d, c, ...)     its staff, marked when it is the whole group's
    sure(line)          False when a "confirmed" customer or supplier line says itself that the sale is not confirmed
"""
import json
import re

PARTYEAR = re.compile(r"first (half|nine|six|quarter)|\bJan(?:uary|\.)? ?(?:to|through|[-–—]) ?(?:Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov)[a-z]*\b|(second|third|fourth|half|six|nine)[- ](half|quarter|months|year)|months to|half year|\bH[12]\b|\b[12]H|(?<![$€£¥.,~\d–-])(?<!CNY )(?<!USD )(?<!RMB )(?<!EUR )(?<!GBP )(?<!SEK )(?<!KRW )\b(?:[369]M\b|\d\d?M(?= 20\d\d))|\b(?:[1-9]|1[01])[- ]months?(?= (?:cumulative|interim|only|ended|to |of 20|audited|unaudited)|\))|\binterim\b|year to date|\bQ[1-4]\b|Jan(uary)?[-–— ]+(?:\d+[-–— ]+)?(?:to |through )?(Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov)|for January", re.I)
FULLYEAR = re.compile(r"\b(?:FY ?\d\d|full[- ](?:financial |fiscal )?year|12 months|twelve months|year (?:ended|to)|Jan(?:uary)?[-–— ]+(?:\d+[-–— ]+)?(?:to )?Dec)", re.I)


def part_year(r):
    """True when a sales line covers less than a year. Its `period` decides when it has one; else the words of `local` and `of`; else the start of the
    researcher's note, which may name other periods further on."""
    if r.get("to"):                                                # periods.py has read when its twelve months end
        return False
    own, note = f"{r.get('local') or ''} {r.get('of') or ''}", str(r.get("note") or r.get("notes") or "")
    if r.get("period") and (PARTYEAR.search(str(r["period"])) or FULLYEAR.search(str(r["period"]))):
        return bool(PARTYEAR.search(str(r["period"])))
    start = re.split(r"[;(]|\. ", note)[0][:60]
    return bool(PARTYEAR.search(own) or not FULLYEAR.search(f"{own} {start}") and PARTYEAR.search(start))


MONTH = r"(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*"
TOTAL = re.compile(rf"\bsince\b|\bto date\b|\bso far\b|\bin all\b(?! (?:its |the |\d+ )?(?:plants?|factor|sites?|countr|markets?|sizes?|types?))|\bin total\b|cumulativ|milestone|\bsales total\b|\bfrom 20\d\d through\b|\bup to {MONTH}|\b(?:as of|by) (?:the end of )?(?:\d+ )?(?:{MONTH} )?20\d\d", re.I)
SHORT = re.compile(PARTYEAR.pattern + rf"|past few months|\bJanuary(?: to|–|-)|\b{MONTH} only\b|\bYTD\b|order batch|\bordered\b|single[- ]order|in one (?:order|site)|single-site|\b(?:adopted|bought|taken) by\b.*\b(?:test|testing|trial|R&D)\b|\bpilot batch\b", re.I)
BASE = re.compile(r"\bin operation\b|installed (?:customer )?base|\bin use\b|\bdeployed\b|\boperating inside\b|\bruns in its own\b", re.I)
PLAN = re.compile(r"\btarget(?:s|ed)?\b|\bforecast\b|\bexpected to\b|\bplanned\b|\bguidance\b", re.I)
WIDE = re.compile(r"not actuators|non-actuated|\bunpowered\b|car part|(?<!motors of )\b(?:all|every) kinds?\b|across categories|other (?:motion )?products|including (?:controllers|electronics|equipment|fans)|hydraulic|combined, including", re.I)
DENIED = re.compile(r"\b(?:not|no|excluding|excludes|excl\.?|without|separate from|independent of)\b[^,;.:]*", re.I)      # "not motion actuators" names what is not counted
FOR = re.compile(r"\b(?:for|in|inside|into|using|on|sold|shipped|made|produced|delivered|adopted)\b.*", re.I | re.S)                  # "joint modules for robots" counts modules
ROBOTS = re.compile(r"\b(?:robots|cobots?|humanoids?|quadrupeds?|exoskeletons?|robot (?:arms?|dogs?|bodies|hands?)|robotic (?:products?|arms?|hands?))\b(?!/)|robot shipments|installations", re.I)
GOODS = re.compile(r"actuator|\bmotor(?!\w*[- ]?(?:driver|controller|drives?\b))|gear|reducer|joint module|\bjoints?\b|servo(?! (?:drives|and control))|screw|strain[- ]wave|harmonic|cyclo|drive (?:unit|system|module|product)|anydrive", re.I)


def head(what):
    """The thing counted: the words before "for", "in", "sold" ..., without brackets and without what is denied."""
    w = DENIED.sub("", re.sub(r"\([^)]*\)", "", what or ""))
    return FOR.sub("", w) or w


def area(f):
    """A site's area under a name the brief does not know (size_m2, area_m2): floor or land as the line's own words say, else `area_m2`, shown as not said which."""
    n = next((f.pop(k) for k in ("size_m2", "area_m2") if f.get(k)), None)
    f.pop("size_m2", None)
    if not n or f.get("floor_m2") == n or f.get("land_m2") == n:
        return
    say = json.dumps({k: v for k, v in f.items() if "url" not in k}, ensure_ascii=False)
    if re.search(rf"\b{n:,} ?m[2²][^.;]{{0,30}}\b(?:building|floor|factory hall)", say):
        f.setdefault("floor_m2", n)
    elif re.search(r"\bm[2²] (?:of |total )?(?:land|owned|leased)|\bland [\d,]+ m[2²]", say):
        f.setdefault("land_m2", n)
    else:
        f["area_m2"] = n


def count(u):
    w, h = u.get("what") or "", head(u.get("what"))
    w += f" {u['period']}" if u.get("period") else ""
    if PLAN.search(w) or (u.get("year") or 0) > 2026:
        return "plan"
    if BASE.search(w):
        return "base"
    if WIDE.search(w) or ROBOTS.search(h) or not GOODS.search(DENIED.sub("", re.sub(r"\([^)]*\)", "", w))):
        return "wide"
    return "sum" if TOTAL.search(w) else "part" if SHORT.search(w) else ""


def per(what):
    """Times a year, from the first "a day / a month / a year" of the plain words. An aside in brackets or after a semicolon does not count."""
    m = re.search(r"\b(?:a|per) (day|month|year)\b", re.split(r";", re.sub(r"\([^)]*\)", "", what or ""))[0], re.I)
    return {"day": 365, "month": 12}.get(m[1].lower()) if m else None


ORDER = ("", "sum", "part", "base", "plan", "wide")
OLD = 2021                                                        # a count of a year before this one is more than five years old
MORE = re.compile(r"\b(?:over|more than|above|at least|exceed(?:s|ed|ing)?) (?:about )?([\d.,]*\d)( million| thousand|k|M)?\b", re.I)


def old(u):
    return (u.get("year") or OLD) < OLD


def over(u):
    """True when the words say that the count itself is only known to be more than this: "over 1.12 million", not "over 30 models"."""
    if re.search(r"lower threshold|(?:exceeded|above) this threshold|threshold exceeded|^at least\b|, more than this\b|, lower bound\b|\bas over this many\b|\bmore than a million\b", u.get("what") or "", re.I):
        return True
    if any(abs(num(m[1]) - u["n"]) < 0.005 * u["n"] for m in re.finditer(r"(?<![\d.,])(\d[\d,]*)\+", u.get("what") or "")):       # "8000+ shipped"
        return True
    return any(abs(num(m[1]) * {"million": 1e6, "m": 1e6, "thousand": 1e3, "k": 1e3}.get((m[2] or "").strip().lower(), 1) - u["n"]) < 0.005 * u["n"] for m in MORE.finditer(f"{u.get('what') or ''} {u.get('note') or ''}"))


def units(d):
    """The count to show: a year's actuators sold, else made, else the best of the rest with its mark. Never capacity: what a factory could make is not what it sold."""
    us = [u for k in ("sold", "made") for u in d.get("units") or [] if u.get("n") and u["kind"] == k]
    place = lambda u: ORDER.index(count(u)) + (0 if not old(u) else 1 if count(u) == "wide" else 3.5 - ORDER.index(count(u)))   # noqa: E731   an old count of actuators comes after the marked ones of these years, before other goods
    u = min(us, key=place, default=None)
    if not u:
        return None
    same = lambda x: re.findall(r"[a-z]+", re.split(r"\b(?:manufactured|at)\b", head(x.get("what")).lower())[0])[-2:]   # noqa: E731   the last two words of the thing counted
    u = max([u, *(x for x in us if x["kind"] == u["kind"] and old(x) == old(u) and count(x) == count(u) and same(x) == same(u) and not PARTYEAR.search(x.get("what") or ""))], key=lambda x: x.get("year") or 0)   # the same thing counted in several years: the newest full one
    return {"n": u["n"], "y": u.get("year"), "what": u.get("what"), "kind": u["kind"], "b": u.get("basis"), **({"per": per(u.get("what"))} if per(u.get("what")) else {}), **({"f": count(u)} if count(u) else {}), **({"old": 1} if old(u) else {}), **({"ov": 1} if over(u) else {})}


WHEN = rf"(?! in (?!\d|{MONTH}|early|late|mid|over \d|the (?:end|group)))"      # "300 employees in research" is a part, "3,332 employees in March 2026" is not
GROUPWIDE = re.compile(r"all businesses together|whole group|wider operation|\bgroup (?:headcount|employees|staff)\b", re.I)


def num(s):
    return float(s.replace(",", "")) if "." in s else int(s.replace(",", ""))


def people(d, c, owner="", theirs=""):
    """Staff: a business fact that opens with the number, else companies.json, else a fact that mentions it. owner: the parent company's name;
    theirs: whose count companies.json holds, when that is not the company itself.
    {"n", "url", "t", "y", "g": whose the count is, when it is the whole group's}. The company's own count always comes before the group's."""
    out = []
    facts = [(b["fact"], b.get("url"), b.get("year")) for b in d.get("business") or [] if not re.search(r"insured|insurance|plan|on average|(?:staff|employees|people) work on|namesake|cannot be (?:reliably )?(?:assigned|attributed)|histori(?:c|cal) (?:workforce|timeline|headcount)", b["fact"])]
    for pat in (rf"^(?:More than |About |Over )?([\d,]+) (?:staff|employees|people)\b{WHEN}", None, rf"\b(?:about|over|lists|has|of) ([\d,]+) (?:staff|employees|people)\b{WHEN}"):
        if pat is None:
            if c and c.get("employees"):
                src = next((s["url"] for s in c.get("sources") or [] if "employees" in (s.get("for") or [])), None) or next((s["url"] for s in c.get("sources") or [] if s.get("url")), "")
                out.append({"n": c["employees"], "url": src, **({"g": theirs} if theirs else {})})
            continue
        for t, u, y in facts:
            m = re.search(pat, t, re.I)
            if m:
                own = (owner or "").split(" (")[0]
                said = re.split(r"(?<=\.) ", t[:m.start(1)])[-1]              # the owner as the subject of the same sentence, not "part of Heidenhain"
                wide = GROUPWIDE.search(t) or (own and re.search(rf"(?<!of )(?<!by )\b{re.escape(own)}\b", said))
                out.append({"n": num(m[1]), "url": u, "t": t, **({"ov": 1} if re.search(r"\b(?:over|more than) $", t[:m.start(1)], re.I) else {}), **({"y": y} if y else {}), **({"g": owner or "whole group"} if wide else {})})
    return min(out, key=lambda x: "g" in x, default=None)


DOUBT = re.compile(r"\bnot (?:been )?verified\b|\bunverified\b|\bunconfirmed\b|\b(?:does|do|did) not confirm\b|\bno proof\b|\b(?:sales?|orders?|purchases?|suppl(?:y|ies)|deals?|customers?|suppliers?|it|this)(?: (?:is|are|was|were))? not confirmed\b", re.I)


def sure(x):
    return not DOUBT.search(" ".join(str(x.get(k) or "") for k in ("name", "buys", "sells", "note", "notes")))

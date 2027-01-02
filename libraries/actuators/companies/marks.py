"""What a person settled by reading single lines of the research files: marks.json. The words alone are not trusted; they only ask for a reader.

    apply(d)       puts the marks on one file, in place, and returns {"unused": marks that fit no line, "forecast": [...], "sale": [...]}, the last two
                   being lines whose words suggest a forecast, or no sale, and that nobody has read yet
    floor(r)       True when a published figure is only known to be more than this: "over CNY 100 million"
    plan           money lines that are a target or a forecast               no_sale   customer and supplier lines that are not a sale, with the reason
    denied         lines one of the two firms has denied, with what it said  periods   parts of a year whose months the line does not give
    plan_read, sale_read    lines that were read and are what they look like: no mark needed
"""
import json
import os
import re

HERE = os.path.dirname(os.path.abspath(__file__))
SET = json.load(open(os.path.join(HERE, "marks.json"), encoding="utf-8"))
SIDES = ("customers", "suppliers")
MONEY = ("revenue", "actuator_revenue")
PLAN = re.compile(r"\bforecast|\btarget(?!ed by)|\bexpected\b|\bguidance\b|\bproject(?:ed|ion)\b|\bhopes?\b|\bplans? to sell\b", re.I)
NOSALE = re.compile(r"sharehold|\bMoU\b|memorandum|letter of intent|not yet|\bno (?:order|purchase|deliver|sale|supply (?:deal|contract|agreement))|sponsor|under (?:discussion|negotiation)|in talks|being tested|status: testing"
                    r"|joint(?:ly)? (?:research|R&D|develop)|co-?develop|cooperat|collaborat|strategic|\bpilot\b|\btrial|\bpartner", re.I)
DENY = re.compile(r"\bden(?:y|ied|ies|ial)\b|does not supply|no business dealings|contradicts", re.I)
OVER = r"(?:over|more than|above|at least|exceed(?:s|ing)?)"
FLOOR = re.compile(rf"^(?:about )?{OVER} (?:[A-Z]{{2,3}}[$]?|[$€£¥]) ?[\d.,]+|^> ?[A-Z]{{3}} ?\d|\b(?:reported|company|published) (?:floor|lower threshold)|\blower threshold only|^[A-Z]{{3}} [\d.,]+ (?:million|billion) or more\b|^[A-Z]{{3}} [\d.,]+ ?(?:M|million|billion)\+", re.I)


def floor(r):
    return any(FLOOR.search(str(r.get(k) or "")) for k in ("local", "of", "covers"))


def text(r):
    return str(r.get("covers") or r.get("local") or r.get("of") or "")


def said(x):
    return " ".join(str(x.get(k) or "") for k in ("name", "buys", "sells", "note", "value"))


def apply(d):
    me, out = d["company"], {"unused": [], "used": [], "forecast": [], "sale": []}
    for part, key, put in (("plan", "plan", 1), ("no_sale", "no", None), ("denied", "deny", None)):
        for m in SET[part].get(me) or []:
            hit = [r for r in d.get(m[0]) or [] if (text(r).startswith(m[2]) and m[1] in (None, r.get("year")) if part == "plan" else r["name"] == m[1] and str(r.get("buys") or r.get("sells") or "").startswith(m[3] if len(m) > 3 else ""))]
            if len(hit) != 1:
                out["unused"].append(f"{me}: {part}: {m[1]} {m[2][:40]}")
            else:
                out["used"].append(f"{me}: {part}: {m[1]} {m[2][:40]}")
            for r in hit:
                r[key] = put or m[2]
    for k in MONEY:
        for r in d.get(k) or []:
            if floor(r):
                r["over"] = 1
            if re.search(r"no stated year|no year stated|year (?:covered )?(?:is )?not stated|fiscal year unstated", str(r.get("of") or "") + str(r.get("local") or "")):
                r["undated"] = 1
            if not r.get("plan") and PLAN.search(" ".join(str(r.get(x) or "") for x in ("local", "of", "covers"))) and not any(text(r).startswith(w) for w in SET["plan_read"].get(me) or []):
                out["forecast"].append({"company": me, "line": text(r)[:120]})
    for k in SIDES:
        for x in d.get(k) or []:
            if (NOSALE.search(said(x)) and not x.get("no") or DENY.search(said(x)) and not x.get("deny")) and not x.get("deny") and x["name"] not in (SET["sale_read"].get(me) or []):
                out["sale"].append({"company": me, "name": x["name"], "says": said(x)[len(x["name"]):][:160]})
    return out


def spread(d):
    """Two outside estimates of the same firm's sales in the same year: the page shows both as one range, not the higher one alone."""
    rs = d.get("revenue") or []
    a = rs[0] if rs else {}
    same = [r for r in rs if r.get("usd") and r.get("basis") == "estimate" and not r.get("plan") and not r.get("low") and (r.get("year"), r.get("of"), r.get("scope")) == (a.get("year"), a.get("of"), a.get("scope"))]
    if len(same) > 1 and same[0] is a:
        a["low"], a["high"] = min(r["usd"] for r in same), max(r["usd"] for r in same)
        a["note"] = " ".join([a.get("note") or "", "Shown as the range between the outside estimates listed here."]).strip()

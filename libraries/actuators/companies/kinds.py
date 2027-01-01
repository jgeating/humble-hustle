"""What an actuator sales figure covers: kinds.json, set by reading. An unread figure is "new" (shown as Not sorted yet); guess() only suggests
a kind for the report: tried on the first 84 figures, it agreed with a reader on 37, too few to show anyone."""
import json
import os
import re

HERE = os.path.dirname(os.path.abspath(__file__))
SET = json.load(open(os.path.join(HERE, "kinds.json"), encoding="utf-8"))
PART = re.compile(r"first half|nine months|first quarter|first six months|half[- ]year|\bH1\b|already counted|included in the figure", re.I)
CAP = re.compile(r"upper bound|upper limit only", re.I)
RULES = [  # first match wins; words of the covers text only
    ("fluid", r"pneumatic|hydraulic|air cylinder"), ("aero", r"aerospace|aircraft|missile|flight control|defen[cs]e"),
    ("car", r"automotive|vehicle|\bcars?\b|e-axle|steering"),
    ("joint", r"joint|humanoid|robot(ic)? actuator|servo actuator|rotary actuator|dexterous|hobby servo|smart servo"),
    ("linear", r"linear|cylinder|lifting column|roller screw|ball screw"),
    ("gears", r"gear|reducer|harmonic|cycloid|strain[- ]wave"),
    ("servo", r"servo|inverter|drives?\b|motion control|industrial motor"), ("small", r"motor|micro|stepper|coreless")]


def kind(company, i, fig):
    """(kind, flag, read)"""
    cov = fig.get("covers") or ""
    for row in SET["figures"].get(company) or []:
        if cov.lower().startswith(row[0].lower()):
            # a longer, later entry may match better: two figures can start with the same words
            best = max((r for r in SET["figures"][company] if cov.lower().startswith(r[0].lower())), key=lambda r: len(r[0]))
            return best[1], best[2] if len(best) > 2 else "", True
    flag = "part" if PART.search(cov) else "cap" if CAP.search(cov) else ""
    return "new", flag, False


def said(company, fig):
    """(what the row must say beside the figure, True when its two ends count different products). Both are set by reading: "also" and "ends" in kinds.json."""
    cov = (fig.get("covers") or "").lower()
    at = lambda part: next((t for w, t in SET[part].get(company) or [] if cov.startswith(w.lower())), "")   # noqa: E731
    ends = at("ends")
    return ends or at("also"), bool(ends)


LEFTOUT = re.compile(r"\b(?:exclud\w+|excl\.|not|no|without|left out|separate from|strictly for|outside|inside|for|from|into)\b[^;:.]*|[^;:.]*\b(?:excluded|left out)\b", re.I)
OTHER = re.compile(r"\b(?:robots|cobots?|robot(?:ic)? arms?|arm and legged|humanoid kits|installation work|body structures|pick-and-place|SCARA|dexterous hands)\b", re.I)
TWOENDS = re.compile(r"\b(?:low(?:er)?|high(?:er)?|upper)\b(?: end| figure)?\)?(?: also)?(?: counts?| adds?|[:=;])|\(low\)|\bupper end\b|\bpotentially\b|\bplus possible\b|\bthrough (?:complete|motors and|associated)", re.I)


def unread(company, fig, flag):
    """What a person must still read: ("ends", ...) a range that may count two different things, ("goods", ...) other goods in a figure for actuators."""
    cov, lo, hi = fig.get("covers") or "", fig.get("low_usd") or 0, fig.get("high_usd") or 0
    say, ends = said(company, fig)
    plain = any(cov.lower().startswith(w.lower()) for w in SET["plain"].get(company) or [])
    wide = lo > 0 and hi / lo > 1.06 and fig.get("basis") != "estimate"
    if not ends and (wide or lo > 0 and hi > lo and TWOENDS.search(cov)) and not plain:
        return "ends"
    if not say and not plain and flag not in ("wide", "part", "own", "cap") and OTHER.search(LEFTOUT.sub("", re.sub(r"\([^)]*\)", "", cov))):
        return "goods"
    return ""


def guess(cov):
    return next((k for k, w in RULES if re.search(w, cov or "", re.I)), "mix")

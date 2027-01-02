"""Which year a figure belongs to. One rule for every company: the calendar year in which the period it covers ends. A business year to March 2026 is 2026,
whatever the company or the researcher calls it; the months from April to September 2026 are 2026 too.

    ends(line)        -> (year, month, full) read from the line's own words, or None when they do not say
    settle(d, hand)   puts the rule into one research file: every line of sales gets the year its period ends in, and "to" (the month, 1 to 12) when it is
                      a full year whose end the file gives. hand: [[list, first words, "2025-06"], ...] from marks.json, for a part of a year that the
                      words do not date. Returns what was moved, for the report.
"""
import re

from facts import PARTYEAR, part_year

NAMES = ("January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December")
M = r"(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?"
SPAN = re.compile(rf"\b{M}(?: \d\d?)?,?(?: (20\d\d))? ?(?:to|through|[-–—]) ?(?:\d\d? )?{M}(?: \d\d?)?,? (20\d\d)")
END = re.compile(rf"\b(first half of (?:the )?)?(half[- ]year|year|FY ?\d{{2,4}}(?:/\d\d)?|FY|months|\d\d?M|weeks)\b[^.;]{{0,24}}?\b(?:ended|ending|ends|to)\b (?:on )?(?:the end of )?(?:\d\d? )?{M}(?: \d\d?)?,? (20\d\d)", re.I)
CLOSE = re.compile(rf"\b{M} year[- ]end\b")


def month(s):
    return [n[:3] for n in NAMES].index(s[:3].title()) + 1


def _read(text):
    a, b = SPAN.search(text), END.search(text)
    if a and (not b or b[1] or a.start() <= b.end() + 3):
        m1, m2, y2 = month(a[1]), month(a[3]), int(a[4])
        n = (y2 - int(a[2] or y2)) * 12 + m2 - m1 + 1
        return (y2, m2, n in (12, 13)) if n > 0 else None
    if not b:
        return None
    y, m, before = int(b[4]), month(b[3]), text[:b.end(2)]
    if b[1]:                                                       # the first half of the year to February 2027 ends in August 2026
        return (y, m - 6, False) if m > 6 else (y - 1, m + 6, False)
    weeks = re.search(r"(\d\d) weeks$", before)
    part = re.match(r"half|months|\d", b[2], re.I) and not re.search(r"(?:12|twelve) months$", before, re.I) or weeks and int(weeks[1]) < 50
    return y, m, not part


def ends(r):
    own = " ; ".join(str(r[k]) for k in ("period", "local", "of", "covers") if r.get(k))
    e = _read(own) or _read(str(r.get("note") or r.get("notes") or "")[:90])
    if not e and r.get("year") and CLOSE.search(own):              # "consolidated, June year end"
        e = r["year"], month(CLOSE.search(own)[1]), True
    return e


def worked(r):
    """The year named in how a figure was worked out, which may name other years too: only its own year counts."""
    e = _read(str(r.get("method") or ""))
    return e if e and e[2] and e[0] == r.get("year") else None


def settle(d, hand=()):
    lines = [(k, r) for k in ("revenue", "actuator_revenue") for r in d.get(k) or []]
    for _, r in lines:                                             # a file may bring its own end month: words that say "January to October" win over it
        if r.get("to") and PARTYEAR.search(" ".join(str(r.get(k) or "") for k in ("period", "local", "of", "covers"))):
            del r["to"]
    moved, label, read = [], {}, {id(r): ends(r) for _, r in lines}
    for k, w, e in hand:
        for kk, r in lines:
            if kk == k and str(r.get("covers") or r.get("local") or r.get("of") or "").startswith(w):
                read[id(r)], r["part"] = (int(e[:4]), int(e[5:]), False), 1

    def learn():                                                   # what this file means by "2025", when its full years say when they end
        for _, r in lines:
            e = read[id(r)]
            if e and e[2]:
                label.setdefault(r.get("year"), set()).add(e[:2])

    def same():                                                    # another figure of the same year in the same file covers the same twelve months
        for _, r in lines:
            if not read[id(r)] and len(label.get(r.get("year"), ())) == 1 and not part_year(r):
                read[id(r)] = (*next(iter(label[r["year"]])), True)
    learn()
    same()
    for _, r in lines:
        read[id(r)] = read[id(r)] or worked(r)
    learn()
    same()
    for k, r in lines:
        e = read[id(r)]
        if not e:
            continue
        if r.get("year") != e[0]:
            moved.append(f"{d['company']}: {k} {r.get('year')} -> {e[0]}, {'the year' if e[2] else 'a part of a year'} to {NAMES[e[1] - 1]}")
            r["year"] = e[0]
        if e[2]:
            r["to"] = e[1]
    return moved

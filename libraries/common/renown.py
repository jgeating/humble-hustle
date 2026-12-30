"""Which makers come first: how well known each company is for a kind of product, plus its size and money.

common/companies.json holds one entry per company (owner 2026-12-22: "the well known giants should show up first
across all domains"): renown per library (0-5, what a robotics engineer would recognise), employees, revenue,
valuation, funding, each with its source. stamp() puts two keys on every record of a library:

    r["fame"]  0..100 (108 for a flagship product)  = 14 x renown (0-5) + up to 30 for the largest known money figure (log scale, $1M -> 0, $100B -> 30)
    r["co"]    the company's name in companies.json (absent when the maker is not listed there)

A company's "revenue" entry (2026-12-30) is dated and sourced: {"usd", "year", "scope": company | group, "of", "basis":
reported | press | estimate | band, "low", "high", "local", "url"}. "revenue_usd", which counts towards fame, is copied
from it only when the figure is the company's own: a parent's billions never make a small maker look big.
stamp() also returns {name: facts} for the page (meta["companies"]). The viewer orders its plot picks, strip, gallery and table by
fame; it hides nothing. Money alone never lifts a company nobody knows for that product: with renown 0 or 1 it adds at most 6.
"""
import json
import math
import os
import re

PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "companies.json")
MONEY = (("market_cap_usd", "market value"), ("valuation_usd", "valuation"), ("revenue_usd", "yearly revenue"), ("funding_total_usd", "raised"))
_SUFFIX = re.compile(r"\b(inc|incorporated|ltd|limited|llc|gmbh|ag|se|corp|corporation|co|company|kg|srl|spa|sa|bv|plc|pty|oy|ab)\b\.?")


def key(name):
    n = re.sub(r"\(.*?\)|（.*?）", " ", str(name or "").lower())
    return re.sub(r"[^\w]", "", _SUFFIX.sub(" ", n))


def load(*paths):
    out, names = {}, []
    for c in [c for p in paths if os.path.exists(p) for c in json.load(open(p, encoding="utf-8"))["companies"]]:
        names.append((c["name"], c))
        out.setdefault("=" + c["name"], c)
        for a in c.get("aliases") or []:
            out.setdefault("=" + a, c)
    for n, c in names:                       # exact spellings win over the loose key
        for a in [n] + (c.get("aliases") or []):
            if key(a):
                out.setdefault(key(a), c)
    return out


def find(index, name):
    return index.get("=" + str(name)) or index.get(key(name)) if name else None


def score(c, lib):
    g = c.get("renown") or {}
    k = g.get(lib)
    if k is None:                            # known for something else: counts, two grades lower (never for machine shops)
        k = 0 if lib == "shops" else max([v for v in g.values() if isinstance(v, (int, float))] or [0]) - 2
    k = max(0, min(5, k))
    money = max([c.get(f) or 0 for f, _ in MONEY])
    m = max(0.0, min(30.0, 6 * (math.log10(money) - 6))) if money > 0 else 0.0
    return round(14 * k + (m if k >= 2 else min(m, 6)))


FLAGSHIP = 8


def flagship(c, lib, name):
    """companies.json "flagship": {"robots": ["Atlas"]}: names as filed, or how they start."""
    n = str(name or "").lower()
    return any(n == f.lower() or n.startswith(f.lower() + " ") for f in (c.get("flagship") or {}).get(lib) or [])


def facts(c, lib):
    d = {"s": score(c, lib)}
    u = (c.get("units_shipped") or {}).get(lib)   # {"n": 5500, "year": 2025, "what": "humanoids", "url": ...}
    if u and u.get("n"):
        d["units"], d["units_what"] = u["n"], " ".join(str(x) for x in (u.get("what"), *(("in", u["year"]) if u.get("year") and str(u["year"]) not in (u.get("what") or "") else ())) if x)
        if u.get("url"):
            d["units_url"] = u["url"]
        if u.get("period") == "cumulative" or "cumulative" in (u.get("what") or ""):
            d["units_cum"] = 1                    # sold in all, not in one year
        if u.get("say"):                          # when it is not a plain sale: "made a year", "forecast for 2026"
            d["units_say"] = u["say"]
        if u.get("also"):                         # a second count: [number, words, url]
            d["units2"] = u["also"]
    v = c.get("revenue") or ({"usd": c["revenue_usd"]} if c.get("revenue_usd") else None)
    if v and v.get("usd"):                        # [dollars, year, basis, low, high, url, whose]; grev = only the parent's is published
        d["grev" if v.get("scope") == "group" else "rev"] = [v["usd"], v.get("year"), v.get("basis") or "reported", v.get("low"), v.get("high"), v.get("url"), v.get("of")]
    for f in ("country", "founded", "employees", "parent", "why", "as_of"):
        if c.get(f):
            d[f] = c[f]
    if c.get("public"):
        d["listed"] = c.get("ticker") or True
    d["money"] = [[label, c[f]] for f, label in MONEY if c.get(f)][:2]
    s = [x for x in c.get("sources") or [] if x.get("url")]
    if s:
        d["url"] = s[0]["url"]
    return d


def names(r):
    """Who made it: the maker when a reseller's record names one, else the vendor."""
    for k in ("maker", "vendor", "supplier"):
        v = r.get(k)
        v = v.get("name") if isinstance(v, dict) else v
        if v:
            yield v


def stamp(lib, *row_lists, own=None):
    """own: a library's own companies.json (a library kept outside this repository), read before the shared one."""
    index, seen = load(*([own] if own else []), PATH), {}
    for rows in row_lists:
        for r in rows or []:
            hits = [c for c in (find(index, n) for n in names(r)) if c]
            c = max(hits, key=lambda x: score(x, lib)) if hits else None
            who = find(index, r.get("vendor")) or c      # a resold product ranks by its maker but shows its own seller's facts
            r.pop("co", None)
            r["fame"] = score(c, lib) if c else 0
            if c and flagship(c, lib, r.get("name")):
                r["fame"] += FLAGSHIP   # the product everyone knows leads its maker's range
            r["fame"] += r.pop("fame_add", 0)   # a library's own first interest (tires: fast tubeless ones), set by its builder
            if c:
                r["co"] = who["name"]
                seen[who["name"]] = who
    return {n: facts(c, lib) for n, c in sorted(seen.items())}

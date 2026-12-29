"""Country of manufacture and supply chain risk of a geared actuator (owner 2026-12-28).

    attach(acts, motors) -> meta["risk"]     r["made_cc"], r["derived"]["risk"] (0 safest .. 100), r["risk_why"]

The question it answers: how likely is a buyer in the United States to be stuck, because the part gets dearer, late or
unavailable and nothing else fits? Five causes, each with a fixed most, added up. Every point is explained in
r["risk_why"] = [label, points, most, why, source url]. The weights are a judgement; the facts under them are sourced:
supply.json holds one entry per maker (where it builds, age, size, status, sellers abroad) and the trade rules per
country, each with the page it was read from. A fact nobody states scores close to the bad end and the reason says so.

    Country and trade rules  30   extra US tariff, export licences, sanctions on goods made there
    Who sells it             25   independent sellers besides the maker; other brands selling the same product
    How you buy it           15   card, listed price, quote only, no route
    The maker's footing      15   listed or large, long established, or young and unknown
    Is there a stand-in      15   other makers' actuators close in size, torque and ratio
A product that is discontinued, or whose maker stopped, is 95 at least.
"""
import json
import math
import os
import re
from urllib.parse import urlparse

HERE = os.path.dirname(os.path.abspath(__file__))
SUPPLY = os.path.join(HERE, "supply.json")
LEVELS = [40, 60]   # below 40 low, 40 to 59 medium, 60 and up high
WHAT = ("How likely a US buyer is to be stuck: the part gets dearer, late or unavailable and nothing else fits. 0 is safest, 100 worst; "
        "under 40 is low, 60 and up is high. The weights are our judgement, the facts come from makers' pages, shops and official notices, linked where one page settles it.")
MAX = {"trade": 30, "sellers": 25, "route": 15, "maker": 15, "standin": 15}
YEAR = 2026
MARKET = re.compile(r"(^|\.)(alibaba|aliexpress|made-in-china|1688|taobao|tmall|globalsources|go4worldbusiness|bestsuppliers|dhgate|ebay|tradeindia|indiamart|jdzj|directindustry|directindustry-china|gkzhan|gys|yun88)\.")
CC = {"CN", "US", "DE", "KR", "JP", "CA", "SK", "BY", "CH", "TW", "IN", "PL", "IT", "DK", "FR", "FI", "AU", "NL", "NO", "SE", "GB", "AT", "CZ", "ES", "HK", "HU", "IL", "MX",
      "MY", "NZ", "PH", "PT", "RO", "SG", "SI", "TH", "TR", "VN", "BE", "BG", "UA", "BR", "ZA", "EE", "LT", "LV", "IE", "HR", "RS", "ID"}
FACTORY = re.compile(r"factory|plants?\b|production|origin|made in|assembly|localized|manufactur", re.I)   # an older note counts when it speaks of making
US_STATE = re.compile(r"\b[A-Z]{2}, US\b")
NAME = {"CN": "China", "US": "the United States", "DE": "Germany", "KR": "South Korea", "JP": "Japan", "CA": "Canada", "SK": "Slovakia", "BY": "Belarus", "CH": "Switzerland",
        "TW": "Taiwan", "IN": "India", "PL": "Poland", "IT": "Italy", "DK": "Denmark", "FR": "France", "FI": "Finland", "AU": "Australia", "PH": "the Philippines", "VN": "Vietnam", "RO": "Romania", "HU": "Hungary", "HK": "Hong Kong", "NL": "the Netherlands", "NO": "Norway", "CZ": "Czechia",
        "SE": "Sweden", "GB": "the United Kingdom", "AT": "Austria", "SI": "Slovenia", "ES": "Spain", "SG": "Singapore", "TH": "Thailand", "MX": "Mexico", "IL": "Israel", "TR": "Turkey"}


def made_cc(made_in):
    """"Wuxi / Chongqing, CN" -> ["CN"]; "Pittsburgh, PA, US (final assembly)" -> ["US"]; "US/CN" -> ["US", "CN"]."""
    t = US_STATE.sub("US", str(made_in or ""))
    out = []
    for c in re.findall(r"\b[A-Z]{2}\b", t):
        if c in CC and c not in out:
            out.append(c)
    return out


def load():
    return json.load(open(SUPPLY, encoding="utf-8"))


def country_points(cc, trade):
    """(points, words, url) for goods made in cc."""
    t = trade.get(cc)
    where = NAME.get(cc, cc)
    if cc == "US" and not t:
        return 0, "made in the United States", None
    if not t or t.get("points") is None:
        return 12, f"made in {where}; its trade rules are not on file", None
    return t["points"], f"made in {where}: {t['why']}", t.get("url")


def trade_part(r, m, trade):
    ccs = r["made_cc"]
    if ccs:
        p, why, url = max((country_points(c, trade) for c in ([c for c in ccs if c in trade] or ccs)), key=lambda x: x[0])
        if len(ccs) > 1:
            c0 = next(c for c in ccs if country_points(c, trade)[1] == why)
            gap = [NAME.get(c, c) for c in ccs if c not in trade and c != c0]
            why = f"the maker builds in {listed([NAME.get(c, c) for c in ccs])}; scored on {NAME.get(c0, c0)}: {why.split(': ', 1)[-1]}" + (f". The US duty on goods from {listed(gap)} is not on file" if gap else "")
        elif m.get("made_in_basis") == "own factory":
            why = why.replace("made in", "the maker's factory is in", 1)
        if "CN" in ccs and (r.get("T_peak_Nm") or 0) > 200 and (r["derived"].get("Tpk_per_kg") or 0) > 100:
            why += ". From 29 December 2026 China also licenses exports of legged-robot joints this strong for their weight"
        return p, why, url
    home = made_cc(r.get("country"))
    if home:
        p, why, url = country_points(home[0], trade)
        return min(MAX["trade"], p + 3), "no factory stated, so judged by the brand's home: " + why.replace("made in", "from", 1), url
    return 24, "neither a factory nor the brand's home country is stated", None


def listed(xs):
    return xs[0] if len(xs) == 1 else ", ".join(xs[:-1]) + " and " + xs[-1]


def host(u):
    return re.sub(r"^www\.", "", urlparse(u if "//" in str(u) else "//" + str(u)).netloc.lower())


SAME = {"gobilda": {"servocity"}, "igus": {"rbtx"}, "ti5": {"ti5robot"}, "hlabs": {"hlaboratories"}, "hitec": {"multiplex-rc"}}   # the maker's sister shops under another name


def shops(hosts):
    """Companies, not addresses: eu.robotshop.com and robotshop.com are one seller."""
    one = {"quadruped": "mybotshop"}
    out = set()
    for h in hosts:
        p = h.split(".")
        label = p[-3] if len(p) > 2 and p[-2] in ("co", "com", "ne", "or") else p[-2] if len(p) > 1 else h
        out.add(one.get(label, label))
    return out


def own_shop(key, h):
    """A shop carrying the maker's name (harmonicdrive.de, kst-servo-shop.de) is no independent seller; a three-letter name must open the address."""
    if h.split(".")[-2:-1] and h.split(".")[-2] in SAME.get(key, ()):
        return True
    return bool(key) and (key in h.replace("-", "") if len(key) > 3 else h.startswith(key + "-") or h.startswith(key + "."))


def independent(r):
    """Shops on file for this record that are neither the maker's own nor a trade directory."""
    key = re.sub(r"[^a-z0-9]", "", r["vendor"].lower().split("(")[0].split()[0])
    return {h for h in (re.sub(r"^www\.", "", d.get("host") or host(d.get("url"))) for d in (r.get("links") or {}).get("distributors") or [])
            if h and not MARKET.search(h) and not own_shop(key, h)}


def sellers_part(r, m, twins):
    L = r.get("links") or {}
    own = {host(x.get("url")) for x in L.get("maker_buy") or []} | ({host(L.get("product") or "")} if L.get("product_kind") != "distributor" else set())
    dist = {d.get("host") or host(d.get("url")) for d in L.get("distributors") or []}
    key = re.sub(r"[^a-z0-9]", "", r["vendor"].lower().split("(")[0].split()[0])   # harmonicdrive.de sells for its own family: no second seller
    abroad = m.get("stock_outside_home") or []
    family = {".".join(host(s["url"]).split(".")[-2:]) for s in abroad if s.get("own") and s.get("url")}
    dist = {re.sub(r"^www\.", "", h) for h in dist if h and not MARKET.search(h) and not own_shop(key, h) and ".".join(h.split(".")[-2:]) not in family} - own
    named, office = {s["seller"].lower() for s in abroad if not s.get("own")}, [s for s in abroad if s.get("own")]
    n = max(len(shops(dist)), len(named))
    p = {0: 25, 1: 14, 2: 7}.get(n, 2)
    why = {0: "only the maker sells it, as far as we found", 1: "one seller besides the maker"}.get(n, f"{n} sellers besides the maker")
    if not n and any(MARKET.search(d.get("host") or host(d.get("url"))) for d in L.get("distributors") or []):
        why = "no shop found besides the maker; marketplaces and trade directories do not count"
    if not n and office:   # its own office abroad helps with shipping and service, but it is still one company
        us = any(s["country"] == "US" for s in office)
        p, why = (18, "no independent seller found; the maker sells through its own office in the United States") if us else (21, "no independent seller found; the maker has its own offices abroad")
    if twins:
        p = max(0, p - 8)
        why += f"; the same product also comes from {', '.join(sorted(twins)[:2])}" + (" and others" if len(twins) > 2 else "")
    return p, why, next((s.get("url") for s in sorted(abroad, key=lambda s: (bool(s.get("own")), s["country"] != "US")) if bool(s.get("own")) == (not n)), None)


def route_part(r):
    s = r["derived"].get("sourceability", 0)
    return {3: (0, "listed price, pay by card"), 2: (5, "listed price, no card checkout found"), 1: (10, "price on request only"), 0: (15, "no way to buy on file")}[s] + (None,)


def maker_part(m):
    age, n = (YEAR - m["founded"]) if m.get("founded") else None, m.get("employees")
    bits = [x for x in (m.get("listed") and ("part of a listed group" if m.get("parent") else "listed company"), n and f"about {n:,} people", m.get("founded") and f"founded {m['founded']}") if x]
    url = m.get("employees_src") or m.get("ownership_src") or m.get("founded_src")
    if m.get("listed") or (n or 0) >= 1000:
        p = 0
    elif (age or 0) >= 25 or (n or 0) >= 250:
        p = 3
    elif (age or 0) >= 10 or (n or 0) >= 100:
        p = 6
    elif age is not None or n:
        p = 11
    else:
        return 13, "nothing found on its age or size", None
    return p, ", ".join(bits), url


def near(a, b, k, tol):
    return a.get(k) and b.get(k) and abs(math.log(a[k] / b[k])) <= tol


def standins(acts):
    """{id(r): number of other makers with an actuator close in outer size, peak (else rated) torque and ratio}; None = too few numbers."""
    out, cells = {}, {}
    T = lambda r: ("T_peak_Nm" if r.get("T_peak_Nm") else "T_rated_Nm" if r.get("T_rated_Nm") else None)
    W = math.log(1.15)
    live = [r for r in acts if r.get("OD_mm") and T(r) and r["derived"].get("sourceability", 0) > 0]
    for r in live:
        cells.setdefault(int(math.log(r["OD_mm"]) / W), []).append(r)
    for r in acts:
        k = T(r)
        if not (r.get("OD_mm") and k):
            out[id(r)] = None
            continue
        c = int(math.log(r["OD_mm"]) / W)
        out[id(r)] = len({o["vendor"].lower() for d in (-1, 0, 1) for o in cells.get(c + d, []) if o["vendor"].lower() != r["vendor"].lower()
                          and near(r, o, "OD_mm", W) and near(r, o, k, math.log(1.3)) and (not r.get("ratio") or near(r, o, "ratio", math.log(1.5)))})
    return out


def standin_part(n):
    if n is None:
        return 10, "too few numbers published to look for one", None
    p = 0 if n >= 5 else 5 if n >= 2 else 9 if n == 1 else 15
    return p, (f"{n} other makers have one" if n > 1 else "one other maker has one" if n else "no other maker has one") + " within 15 % on size and 30 % on torque, at a similar ratio", None


def attach(acts, motors=()):
    S = load()
    makers, trade = {m["maker"].lower(): m for m in S["makers"]}, S["countries"]
    for r in motors:
        r["made_cc"] = made_cc(r.get("made_in"))
    for r in acts:
        m, old = makers.get(r["vendor"].lower()) or {}, r.get("maker") or {}
        if m.get("made_in"):   # read again and checked in supply.json: it settles an older note
            if set(made_cc(r.get("made_in"))) != set(m["made_in"]):
                r["made_in"] = ", ".join(x for x in (m.get("made_in_place"), "/".join(m["made_in"])) if x)
        elif r.get("made_in") and r["made_in"] == old.get("made_in") and not (old.get("confidence") in ("confirmed", "likely") and FACTORY.search(str(old.get("made_in_basis")))):
            r["made_in"] = None   # an office address or a registration is where the company is, not where the product is made
        r["made_cc"] = made_cc(r.get("made_in"))
    group = {}
    for r in acts:
        if str(r.get("lineage_group") or "").startswith("product:"):
            group.setdefault(r["lineage_group"], set()).add(r["vendor"])
    alt = standins(acts)
    count = [0, 0, 0]
    for r in acts:
        m = makers.get(r["vendor"].lower()) or {}
        if not r.get("country") and m.get("brand_country"):
            r["country"] = m["brand_country"]
        twins = group.get(r.get("lineage_group"), set()) - {r["vendor"]}
        parts = [("Country and trade rules", "trade", trade_part(r, m, trade)), ("Who sells it", "sellers", sellers_part(r, m, twins)), ("How you buy it", "route", route_part(r)),
                 ("The maker's footing", "maker", maker_part(m)), ("Is there a stand-in", "standin", standin_part(alt[id(r)]))]
        score = sum(p for _, _, (p, _, _) in parts)
        why = [[label, p, MAX[k], w[0].upper() + w[1:] + ".", u] for label, k, (p, w, u) in parts]
        why.sort(key=lambda x: -x[1])
        for x in m.get("us_lists") or []:   # an official US list that names the maker itself, never a look-alike name
            why.insert(0, ["On a US government list", 10, 10, f"The maker is named on the {x['list']} ({x['date'][:10]}).", x["url"]])
            score = min(100, score + 10)
        gone = "the maker discontinued it" if r.get("buy") == "discontinued" else "its maker has stopped" if m.get("status") == "stopped" else None
        if gone and score < 95:
            why.insert(0, ["No longer made", 95 - score, 95 - score, gone[0].upper() + gone[1:] + ", which alone makes it 95.", m.get("status_src")])
            score = 95
        r["derived"]["risk"], r["risk_why"] = score, why
        count[0 if score < LEVELS[0] else 1 if score < LEVELS[1] else 2] += 1
    return {"levels": LEVELS, "what": WHAT, "as_of": S["as_of"], "count": count}

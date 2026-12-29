"""One relevance order for the vendor master (owner 2026-12-16: "the ones I'm familiar with aren't showing up at
top"). See RANKING.md. Adds to every vendor:

  rank       0-100, the default order of the page
  rank_why   ['+20 reason', ...] that add up to rank
  known      'household' | 'well_known' | 'known' | 'niche' | None  (web familiarity tier, from Tranco)
  big_brands the major robot/actuator brands it resells (from `brands`), for the brand filter

Familiarity comes from data/popularity.json (built by popularity.py from the public Tranco top-1M list); it is a
measure of how many people visit the vendor's site, so the names a robotics engineer already knows float up.
"""
import json
import math
import re
import sys
from collections import Counter
from pathlib import Path
from urllib.parse import urlparse

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
from common import renown  # noqa: E402
TIER_LABEL = {'household': 'household-name', 'well_known': 'well-known', 'known': 'known', 'niche': 'niche'}
TIERS = [(1_000, 'household'), (30_000, 'well_known'), (150_000, 'known'), (1_000_001, 'niche')]


def own_domain(d):
    """shop.acme.co.uk -> acme.co.uk, new.abb.com -> abb.com"""
    p = d.split('.')
    return '.'.join(p[-3:] if len(p) > 2 and len(p[-1]) == 2 and p[-2] in ('co', 'com', 'net', 'org', 'ac', 'or', 'ne') else p[-2:])


def domain(url):
    if not url:
        return None
    h = urlparse(url if '//' in url else '//' + url).netloc.lower().split(':')[0]
    return h[4:] if h.startswith('www.') else h or None


def popularity():
    p = HERE / 'data' / 'popularity.json'
    return json.loads(p.read_text()) if p.exists() else {'ranks': {}}


def norm_brand(b):
    return re.sub(r'[^a-z0-9]+', '', b.lower())


SUFFIX = re.compile(r'(robotics|robots|robot|technologies|technology|inc|ltd|gmbh|co)$')


def brand_key(b):
    """'HEBI Robotics' and 'HEBI', 'DOBOT' and 'Dobot' are one brand."""
    n = norm_brand(b)
    k = SUFFIX.sub('', n)
    return k if len(k) >= 3 else n


def match_brand(b, big):
    """'HEBI' matches 'Hebi Robotics', 'Unitree Robotics' matches 'Unitree': one name is the start of the other."""
    n = norm_brand(b)
    if n in big:
        return big[n]
    for k, v in big.items():
        if len(min(n, k, key=len)) >= 4 and (n.startswith(k) or k.startswith(n)):
            return v
    return None


def hint_audience(r, hints):
    """A drop that states an audience with evidence (brand-reseller sweep) fills an audience that is empty or only
    read from the record's own blurb; the owner, known facts and the vendor's own pages still win."""
    if not hints or (r.get('audience') and (r.get('audience_basis') or {}).get('by') != 'record'):
        return
    date, drop, v = sorted(hints, key=lambda x: (x[0], x[1]))[-1]
    if v['audience'] not in ('research_industrial', 'mixed', 'hobby_maker', 'education_competition'):
        return
    ev = v.get('audience_evidence') or v.get('audience_note') or {}
    if isinstance(ev, str):
        ev = {'text': ev}
    r['audience'] = v['audience']
    r['audience_basis'] = {'by': 'drop', 'note': ev.get('text'), 'page': ev.get('page') or (v.get('source') or {}).get('url'),
                           'drop': drop}


def apply(out, rel, verdicts):
    cfg = rel.get('rank') or {}
    pop = popularity()
    ranks = pop.get('ranks') or {}
    big = {norm_brand(b): b for b in cfg.get('big_brands', [])}
    spell = {}
    for r in out:
        for b in r.get('brands') or []:
            spell.setdefault(brand_key(b), Counter())[b] += 1
    one = {k: max(c.items(), key=lambda x: (x[1], x[0] != x[0].upper() and x[0] != x[0].lower(), -len(x[0]), x[0]))[0] for k, c in spell.items()}
    for r in out:      # 'DOBOT', 'Dobot' and 'dobot' are one brand, under its most-used spelling
        if r.get('brands'):
            r['brands'] = sorted({one[brand_key(b)] for b in r['brands']}, key=lambda b: (b.lower(), b))
    site = {}      # new.abb.com and abb.com are one site: a corrected address keeps the rank
    for k, v in ranks.items():
        site[own_domain(k)] = min(v, site.get(own_domain(k), v))
    companies = renown.load(renown.PATH)
    for r in out:
        why = []

        def add(n, t):
            if n:
                why.append([round(n), t])
        d = domain(r.get('website'))
        tr = (ranks.get(d) or site.get(own_domain(d))) if d else None
        r['tranco'] = tr
        r['known'] = next((t for lim, t in TIERS if tr and tr < lim), None)
        mkt = r.get('type') == 'marketplace'
        rs = r.get('research_score')
        share = (rs if rs is not None else min(r.get('score') or 0, 100) / 2) / 100
        if tr:
            # 0 at rank 1,000,000, full points at rank 1,000 or better (log scale)
            f = max(0.0, min(1.0, (6 - math.log10(max(tr, 1000))) / 3))
            # a famous name counts in proportion to how robot-relevant it is (Huawei, Nikon: famous, rarely the buy)
            k = (0.4 if mkt else 1) * (0.35 + 0.65 * min(1, share / 0.6))
            add(cfg.get('familiar', 35) * f * k, f'{TIER_LABEL[r["known"]]} website (#{tr:,} on the web)' + (' (marketplace: counts less)' if mkt else ''))
        if rs is not None:
            add(cfg.get('robot', 40) * rs / 100, f'robot-part fit {rs}/100')
        else:
            add(cfg.get('robot', 40) * min(r.get('score') or 0, 100) / 100 * 0.5, 'not a robot-part vendor: half weight')
        bb = sorted({hit for b in r.get('brands') or [] for hit in [match_brand(b, big)] if hit})
        r['big_brands'] = bb or None
        if bb:
            add(min(cfg.get('brand_cap', 18), cfg.get('per_brand', 3) * len(bb)),
                f'resells {len(bb)} major robot brand{"s" if len(bb) > 1 else ""} ({", ".join(bb[:4])}{"…" if len(bb) > 4 else ""})')
        r['fame'] = 0
        co = renown.find(companies, r.get('name'))   # the well-known, well-funded names first (owner 2026-12-22)
        if co:
            r['fame'] = max(renown.score(co, l) for l in (co.get('renown') or {'vendors': 0}))   # best grade over the libraries, plus size (Exploring order)
            add(cfg.get('renown', 20) * max([v for v in (co.get('renown') or {}).values() if isinstance(v, (int, float))] or [0]) / 5, 'well-known name in robotics hardware')
        if r.get('type') == 'robot_shop':
            add(cfg.get('robot_shop', 6), 'robot parts shop: one place for many brands')
        if r.get('libraries'):
            add(cfg.get('in_library', 4), 'has records in our parts libraries')
        v = verdicts.get(r['id']) or {}
        if v.get('verdict') == 'keep' or v.get('pin'):
            add(cfg.get('owner_pin', 30), 'kept by the owner')
        if r.get('lead'):
            add(-10, 'unconfirmed lead')
        if r.get('status') == 'dead' or r.get('hidden'):
            add(-40, 'dead or hidden')
        if r.get('audience') == 'education_competition':
            add(-8, 'sells mainly to schools and competitions')
        r['rank'] = max(0, min(100, sum(w[0] for w in why)))
        r['rank_why'] = [f'{w[0]:+d} {w[1]}' for w in sorted(why, key=lambda w: -abs(w[0]))]

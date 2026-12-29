"""Build data/shops.json and data/shops.csv from drops/*/*.json (see SCHEMA.md).

Merges drops by website domain, then by name; keeps stable ids in data/ids.json; normalises process,
industry and machine types to taxonomy.json; places each shop on the map (its own lat/lon, else the town
centre from data/basemap.json); measures distance from Boston; scores fit for robot parts.
Usage: python3 build_shops.py"""
import value
import catalog
import csv, glob, json, math, os, re, sys, unicodedata
from collections import Counter, defaultdict
from urllib.parse import urlparse

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import machines as M  # noqa: E402  maker spelling, kind, specs, price estimate
import machine_checks as MC  # noqa: E402  one kind and price per model; prices agree with their reasons
import model_names as MN  # noqa: E402  one spelling per maker + model
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from common import privacy, renown  # noqa: E402
import notes_text as NT  # noqa: E402  collectors' working notes out of what readers see
REWRITE = NT.load_rewrites(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'notes_rewrite.json'))

HERE = os.path.dirname(os.path.abspath(__file__))
TAX = json.load(open(os.path.join(HERE, 'taxonomy.json')))
PROC = {k: (g, n) for g, items in TAX['processes'] for k, n in items}
IND = dict(TAX['industries'])
HOME = (42.3601, -71.0589)   # Boston City Hall; the page can measure from any town
FINISH = {'anodize', 'chem_film', 'plating', 'powder_coat', 'passivation', 'heat_treat', 'blasting', 'laser_marking'}
MILLS = {'cnc_mill_3ax', 'cnc_mill_4ax', 'cnc_mill_5ax', 'cnc_router', 'mill_turn'}
SHEET2D = {'sheet_laser', 'tube_laser', 'waterjet', 'plasma', 'sheet_punch'}

# loose words agents use -> process ids
ACC = r'rotary|indexer|robot|cobot|automation|loader|presetter|insertion|pem|tool ?setter|bar ?feed|chiller|saw\b'
PSYN = [(r'photo.?(chem|etch)|chemical (etch|machin|mill)|\bpcm\b', 'photo_etching'), (r'electroform', 'electroforming'),
        (r'hole.?popper|edm.?drill', 'edm_sinker'), (r'tube.?laser|laser.?tube|trulaser tube|lasertube|fabri ?gear|bytube', 'tube_laser'), (r'fiber.?laser|laser.?cut', 'sheet_laser'), (r'vtl|vertical turret|vertical lathe', 'cnc_turn'),
        (r'jig.?bor|jig.?grind|drill.?tap|tapping cent|hsmc', 'cnc_mill_3ax'), (r'hon(e|ing)|lap(ping|master)?\b', 'grinding'),
        (r'optical|comparator|height ?gau|keyence|measur|micro-?vu|smartscope|profilometer', 'inspection_cmm'),
        (r'shear|\broll|iron ?worker|forming', 'fabrication'), (r'\bfinish', 'blasting'), (r'grain|deburr|tumbl|vibratory', 'blasting'), (r'5[- ]?ax|five[- ]?ax', 'cnc_mill_5ax'), (r'4[- ]?ax|four[- ]?ax|4th axis', 'cnc_mill_4ax'),
        (r'swiss', 'swiss'), (r'mill[- ]?turn|multi[- ]?task|integrex|nt[- ]?series', 'mill_turn'),
        (r'wire', 'edm_wire'), (r'sinker|ram edm|edm drill|hole popper', 'edm_sinker'),
        (r'router', 'cnc_router'), (r'grind', 'grinding'), (r'gear|hob', 'gear_cutting'),
        (r'manual|bridgeport|knee mill|engine lathe', 'manual_machining'),
        (r'lathe|turn', 'cnc_turn'), (r'vmc|hmc|mill|machining cent|3[- ]?ax', 'cnc_mill_3ax'),
        (r'laser.*(cut|sheet)|fiber laser|co2 laser', 'sheet_laser'), (r'punch|turret', 'sheet_punch'),
        (r'brake|bend|form', 'sheet_bend'), (r'water ?jet', 'waterjet'), (r'plasma', 'plasma'),
        (r'weld|tig|mig', 'welding'), (r'fab', 'fabrication'), (r'tube', 'tube_bending'), (r'stamp|press', 'stamping'),
        (r'(dmls|slm|metal).*(print|additive)|metal 3d|binder jet', '3dp_metal'),
        (r'3d|sla|sls|fdm|mjf|print|additive|polyjet', '3dp_polymer'),
        (r'injection|mold|moul', 'injection_molding'), (r'urethane|cast.*poly', 'urethane_casting'),
        (r'die cast', 'die_casting'), (r'investment', 'investment_casting'), (r'sand', 'sand_casting'),
        (r'anodi', 'anodize'), (r'chem.?film|alodine|chromate|conversion', 'chem_film'), (r'plat', 'plating'),
        (r'powder|paint|coat', 'powder_coat'), (r'passiv', 'passivation'), (r'heat.?treat|harden', 'heat_treat'),
        (r'blast|bead', 'blasting'), (r'mark|engrav', 'laser_marking'),
        (r'cmm|inspect|metrolog|faro|zeiss|optical comp|vision', 'inspection_cmm'),
        (r'assembl', 'assembly'), (r'pcb|electronic', 'pcb'), (r'design|engineer', 'design')]
ISYN = [(r'aero|aircraft|aviation', 'aerospace'), (r'defen[cs]e|military|dod|govern', 'defense'),
        (r'space|satellite|launch', 'space'), (r'medic|surgic|orthop|dental|implant|health', 'medical'),
        (r'semi|wafer|fab equip', 'semiconductor'), (r'robot', 'robotics'),
        (r'automation|machine build|packag.*mach|factory', 'industrial_automation'),
        (r'auto(motive)?|vehicle|racing|motorsport', 'automotive'), (r'\bev\b|electric veh|batter', 'ev'),
        (r'energy|power gen|nuclear|solar|wind|utilit|fusion', 'energy'), (r'oil|gas|petro', 'oil_gas'),
        (r'electronic|computer|hardware', 'electronics'), (r'optic|photonic|laser sys|imaging', 'optics'),
        (r'research|universit|lab|r&d|scien', 'research'), (r'consumer|sport|recreat', 'consumer'),
        (r'food|beverage|packag', 'food'), (r'marine|naval|undersea|boat|ship', 'marine'),
        (r'firearm|gun|weapon|munition', 'firearms'), (r'biotech|life sci|pharma|analytic', 'life_sciences'),
        (r'telecom|communic|rf\b|microwave', 'telecom'),
        (r'industrial|commercial|general|manufactur', 'general')]


def norm(v, table, known):
    if v is None:
        return None
    s = str(v).strip().lower().replace(' ', '_')
    if s in known:
        return s
    t = str(v).lower()
    for pat, k in table:
        if re.search(pat, t):
            return k
    return None


def domain(u):
    if not u:
        return None
    try:
        h = urlparse(u if '//' in u else '//' + u).netloc.lower()
    except ValueError:
        return None
    return h[4:] if h.startswith('www.') else h or None


def name_key(n):
    n = unicodedata.normalize('NFKD', n or '').encode('ascii', 'ignore').decode().lower()
    n = re.sub(r'&', ' and ', n)
    n = re.sub(r'\b(inc|llc|ltd|co|corp|corporation|company|incorporated|the|l\.?l\.?c)\b\.?', ' ', n)
    return re.sub(r'[^a-z0-9]+', '', n)


def slug(n):
    return re.sub(r'[^a-z0-9]+', '-', unicodedata.normalize('NFKD', n).encode('ascii', 'ignore').decode().lower()).strip('-')[:60]


def km(a, b):
    la1, lo1, la2, lo2 = map(math.radians, (*a, *b))
    h = math.sin((la2 - la1) / 2) ** 2 + math.cos(la1) * math.cos(la2) * math.sin((lo2 - lo1) / 2) ** 2
    return 2 * 6371 * math.asin(math.sqrt(h))


def num(x):
    try:
        return None if x is None or x == '' else float(x)
    except (TypeError, ValueError):
        return None


def machines(ms, problems, sid):
    out = []
    for m in ms or []:
        if not isinstance(m, dict):
            continue
        txt = ' '.join(str(m.get(k) or '') for k in ('type', 'model'))
        acc = bool(re.search(ACC, str(m.get('type') or ''), re.I))
        t = None if acc else (norm(m.get('type'), PSYN, PROC) or norm(txt, PSYN, PROC))
        if not t and not acc:
            problems.append(f'{sid}: machine type unknown: {m.get("type")!r} {m.get("make")} {m.get("model")}')
        tr = m.get('travel_mm')
        tr = [num(x) for x in tr] if isinstance(tr, list) else None
        if tr and not any(tr):
            tr = None
        cnt = m.get('count')
        cnt = int(cnt) if isinstance(cnt, (int, float)) and cnt > 0 else None
        if acc:
            t = 'accessory'
        out.append(M.enrich({'make': (str(m.get('make') or '')).strip() or None, 'model': (str(m.get('model') or '')).strip() or None,
                    'type': t, 'count': cnt, 'axes': m.get('axes'), 'travel_mm': tr,
                    'max_part_mm': m.get('max_part_mm'), 'bar_mm': num(m.get('bar_mm')),
                    'stated': m.get('stated'), 'page': m.get('page')}, m))
    return out


def main():
    drops = sorted(glob.glob(os.path.join(HERE, 'drops', '*', '*.json')))
    base = json.load(open(os.path.join(HERE, 'data', 'basemap.json')))
    towns = defaultdict(list)
    for t in base['towns']:
        towns[(name_key(t['n']), t['s'])].append(t)
        towns[(name_key(t['n']), None)].append(t)
    idp = os.path.join(HERE, 'data', 'ids.json')
    ids = json.load(open(idp)) if os.path.exists(idp) else {}
    groups, bykey, problems, searched, blocked = [], {}, [], [], []
    for p in drops:
        d = json.load(open(p))
        dn = d.get('drop') or os.path.basename(p)[:-5]
        searched += [(dn, s) for s in d.get('searched', [])]
        blocked += [(dn, s) for s in d.get('blocked', [])]
        for s in d.get('shops', []):
            if not s.get('name'):
                continue
            s['_drop'], s['_date'], s['_space'] = dn, d.get('date'), d.get('space')
            keys = [k for k in (domain(s.get('website')) and 'd:' + domain(s.get('website')), 'n:' + name_key(s['name'])) if k]
            g = next((bykey[k] for k in keys if k in bykey), None)
            if g is None:
                g = []
                groups.append(g)
            g.append(s)
            for k in keys:
                bykey.setdefault(k, g)
    rv = json.load(open(os.path.join(HERE, 'review.json'))) if os.path.exists(os.path.join(HERE, 'review.json')) else {}
    out, used = [], set()
    for g in groups:
        g.sort(key=lambda s: (len(s.get('machines') or []), len(json.dumps(s))), reverse=True)
        b = g[0]
        nk = name_key(b['name'])
        sid = next((i for i, k in ids.items() if k == nk), None) or slug(b['name'])
        while sid in used or (sid in ids and ids[sid] != nk):
            sid += '-2'
        ids[sid] = nk
        used.add(sid)
        first = lambda f: next((s.get(f) for s in g if s.get(f) not in (None, '', [])), None)
        procs, inds, certs, mats = set(), set(), set(), set()
        for s in g:
            for x in s.get('processes') or []:
                k = norm(x, PSYN, PROC)
                (procs.add(k) if k else problems.append(f'{sid}: process unknown: {x!r}'))
            for x in s.get('industries') or []:
                k = norm(x, ISYN, IND)
                (inds.add(k) if k else problems.append(f'{sid}: industry unknown: {x!r}'))
            certs |= {str(c).strip() for c in s.get('certs') or [] if c}
            mats |= {str(c).strip().lower() for c in s.get('materials') or [] if c}
        ms = machines(b.get('machines'), problems, sid)
        for m in ms:
            if m['type'] and m['type'] != 'accessory':
                procs.add(m['type'])
        res = [x for x in g if x.get('resolves')]
        kinds = [x.get('kind') for x in (res or g) if x.get('kind')]
        kind = next((k for k in kinds if k != 'lead'), None) or (kinds[0] if kinds else 'job_shop')
        status = next((x.get('status') for x in res + g if x.get('status')), None)
        if status and (status == 'closed' or str(status).startswith('acquired')):
            kind = 'closed'
        if kind == 'job_shop' and procs and procs <= FINISH | {'inspection_cmm', 'assembly', 'design'}:
            kind = 'finisher'
        lat, lon, geo = num(first('lat')), num(first('lon')), first('geo_basis')
        if lat is None or lon is None:
            t = towns.get((name_key(first('city') or ''), first('region'))) or towns.get((name_key(first('city') or ''), None))
            if t:
                lat, lon, geo = t[0]['lat'], t[0]['lon'], 'town_centre'
            else:
                geo = None
        dist = round(km(HOME, (lat, lon))) if lat is not None and lon is not None else None
        mills = [m for m in ms if m['type'] in MILLS and m['travel_mm'] and len(m['travel_mm']) == 3 and all(m['travel_mm'])]
        big = max((sorted(m['travel_mm'], reverse=True) for m in mills), key=lambda t: t[0] * t[1] * t[2], default=None)
        n_mach = sum(m['count'] or 1 for m in ms if m['type'] != 'accessory')
        r = {'id': sid, 'name': b['name'], 'aka': sorted({s['name'] for s in g} - {b['name']}) or None,
             'website': first('website'), 'kind': kind, 'network': first('network'),
             'address': first('address'), 'city': first('city'), 'region': first('region'), 'country': first('country'),
             'lat': lat, 'lon': lon, 'geo_basis': geo, 'km': dist, 'locations': first('locations'),
             'employees': first('employees'), 'founded': first('founded'),
             'processes': sorted(procs), 'materials': sorted(mats) or None,
             'machines': ms, 'n_machines': n_mach or None,
             'n_5ax': sum(m['count'] or 1 for m in ms if m['type'] == 'cnc_mill_5ax') or None,
             'makes': [k for k, _ in Counter(m['maker'] for m in ms if m['maker']).most_common()] or None,
             'max_mill_mm': big, 'machine_list_url': first('machine_list_url'),
             'machine_list_status': first('machine_list_status') or ('partial' if ms else 'not_checked'),
             'industries': sorted(inds), 'industries_stated': first('industries_stated'), 'industries_url': first('industries_url'),
             'certs': sorted(certs) or None, 'quoting': first('quoting'), 'min_order': first('min_order'),
             'lead_time': first('lead_time'), 'tolerance_mm': first('tolerance_mm'), 'blurb': first('blurb'),
             'notes': ' | '.join(dict.fromkeys(s['notes'] for s in g if s.get('notes'))) or None,
             'sources': [dict(s.get('source') or {}, drop=s['_drop']) for s in g],
             'spaces': sorted({s['_space'] for s in g if s.get('_space')}),
             'status': status, 'flags': []}
        if not r['website']:
            r['flags'].append('no_website')
        if status in ('not_found', 'no_site'):
            r['flags'].append('site_not_found' if status == 'not_found' else 'no_own_site')
        if lat is None:
            r['flags'].append('not_placed')
        if not any((x.get('url') for x in r['sources'])):
            r['flags'].append('unsourced')
        if sid in rv.get('not_shop', {}):
            r['kind'] = 'not_shop'
            r['notes'] = (r['notes'] + ' | ' if r['notes'] else '') + 'Not a machine shop: ' + rv['not_shop'][sid]
        NT.clean(r)
        NT.rewrite(r, REWRITE)
        r['fit'], r['fit_why'] = fit(r)
        out.append(r)
    out.sort(key=lambda r: -r['fit'])
    allm = [m for r in out for m in r['machines']]
    n_spell = MN.unify(allm)
    n_harm = MC.harmonise(allm)
    chk = MC.checks(allm)
    for r in out:
        cap = M.capital(r['machines'], r['machine_list_status'])
        r.update(cap or {'capital_usd': None, 'capital_usd_low': None, 'capital_usd_high': None, 'capital_basis': None,
                         'capital_quality': None, 'capital_units': None})
        r['value'], r['value_why'] = value.score(r)   # owner 2026-12-16: cost competitiveness (VALUE.md)
    print(f"machines: {n_spell} model spellings unified; {n_harm} set to their model's one kind and price; checks: {len(chk['hard'])} hard, "
          f"{len(chk['soft'])} soft, {len(chk['type'])} type conflicts")
    for x in chk['type'][:20]:
        print('  TYPE', x)
    for x in chk['hard'][:30]:
        print('  HARD', x)
    if chk['hard']:
        sys.exit('build stopped: price checks failed (machine_checks.py); nothing written')
    meta = {'built': __import__('datetime').date.today().isoformat(), 'home': {'name': 'Boston', 'lat': HOME[0], 'lon': HOME[1]},
            'drops': [os.path.basename(p)[:-5] for p in drops], 'n': len(out),
            'kinds': Counter(r['kind'] for r in out), 'problems': problems[:400], 'n_problems': len(problems),
            'taxonomy': TAX}
    json.dump(ids, open(idp, 'w'), indent=0, sort_keys=True)
    write_machines(out, meta['built'])
    for r in out:   # shops.json keeps the price rule's index; its reason and source are in meta.price_rules
        for m in r['machines']:
            m.pop('price_why', None), m.pop('price_src', None)
    meta['price_rules'] = M.PRICE_TABLE
    meta['type_prices'] = M.TYPE_PRICES
    meta['checks'] = {'harmonised': n_harm, 'spellings_unified': n_spell, 'type_conflicts': chk.get('type', []), 'price_soft': chk['soft'],
                      'about': 'price_soft: price range outside every dollar figure its reason gives; review'}
    meta['machine_kinds'] = M.TAX['machine_kinds']
    named = [{'vendor': r['name']} for r in out]   # the best known first (common/renown.py)
    renown.stamp('shops', named)
    for r, t in zip(out, named):
        r['fame'] = t['fame']
    privacy.check(out, 'shops')   # no email that names a person
    slim = [dict(r, machines=[filled(m) for m in r['machines']]) for r in out]
    json.dump({'meta': meta, 'shops': slim}, open(os.path.join(HERE, 'data', 'shops.json'), 'w'), separators=(',', ':'))
    write_page(meta, slim)
    with open(os.path.join(HERE, 'data', 'shops.csv'), 'w', newline='') as f:
        w = csv.writer(f)
        w.writerow(['id', 'name', 'kind', 'city', 'region', 'km', 'website', 'processes', 'n_machines', 'n_5ax', 'makes',
                    'machine_list_status', 'industries', 'certs', 'fit'])
        for r in out:
            w.writerow([r['id'], r['name'], r['kind'], r['city'], r['region'], r['km'], r['website'], ' '.join(r['processes']),
                        r['n_machines'], r['n_5ax'], ' '.join(r['makes'] or []), r['machine_list_status'],
                        ' '.join(r['industries']), '; '.join(r['certs'] or []), r['fit']])
    write_searched(searched, blocked)
    cm = catalog.build(out)
    print('catalog:', cm)
    print(len(out), 'shops from', len(drops), 'drops;', dict(meta['kinds']), ';', len(problems), 'problems')
    for p in problems[:15]:
        print('  ', p)


def fit(r):
    """0-100 fit for making robot parts for a small Boston maker. Every point has a reason."""
    s, why = 0, []
    def add(n, t):
        nonlocal s
        s += n
        why.append([n, t])
    p = set(r['processes'])
    if r['kind'] in ('network', 'digital_factory'):
        add(20, 'network: order online, no visit needed' if r['kind'] == 'network'
            else 'digital factory: its own machines, quoted and ordered online')
        if r['country'] in ('US', 'CA'):
            add(10, 'US or Canada based: short shipping, no overseas duty')
        elif r['country'] in ('CN', 'HK'):
            add(2, 'China: cheapest, slower shipping and duty')
    if p & MILLS:
        add(18, 'CNC milling')
    if 'cnc_mill_5ax' in p:
        add(8, '5-axis')
    if p & {'cnc_turn', 'mill_turn', 'swiss'}:
        add(7, 'CNC turning')
    if p & (SHEET2D | {'sheet_bend'}):
        add(5, 'sheet metal / cutting')
    if p & {'anodize', 'chem_film'}:
        add(3, 'anodize in house or arranged')
    if r['machine_list_status'] == 'full':
        add(10, 'full machine list published')
    elif r['machines']:
        add(5, 'some machines published')
    if 'robotics' in r['industries']:
        add(8, 'markets to robotics')
    elif r['industries'] and set(r['industries']) & {'industrial_automation', 'research', 'semiconductor', 'medical'}:
        add(4, 'markets to automation, labs, semi or medical')
    if r['quoting'] in ('instant_online',):
        add(6, 'instant online quote')
    elif r['quoting'] == 'rfq_form':
        add(2, 'online RFQ form')
    if r['kind'] not in ('network', 'digital_factory') and r['km'] is not None:
        d = r['km']
        n = 20 if d <= 15 else 16 if d <= 30 else 11 if d <= 50 else 6 if d <= 80 else 0
        add(n, f'{d} km from Boston')
    if r['kind'] == 'finisher':
        add(-15, 'finishing only, not a parts maker')
    if r['kind'] == 'lead':
        add(-10, 'lead: not pinned down')
    if r['kind'] in ('closed', 'not_shop'):
        add(-60, 'closed, moved or acquired')
    return max(0, min(100, s)), why


MFIELDS = ['shop_id', 'type', 'maker', 'model', 'count', 'axes', 'x_mm', 'y_mm', 'z_mm', 'year',
           'price_low_usd', 'price_high_usd', 'price_basis', 'price_quality', 'price_why', 'price_rule', 'source_url', 'model_stated', 'price_src']


def filled(m):
    """A machine line without its empty fields: with 20,000 lines on file they were a third of what the page downloads."""
    return {k: v for k, v in m.items() if v is not None}


# what the page's table, filters, map and search read; the rest of a shop comes with its shard when it is opened
LIST = ('id', 'name', 'aka', 'kind', 'city', 'region', 'lat', 'lon', 'website', 'blurb', 'notes', 'processes', 'industries',
        'industries_stated', 'certs', 'quoting', 'employees', 'makes', 'max_mill_mm', 'n_5ax', 'n_machines', 'machine_list_status',
        'fit', 'value', 'fame')
PANE = ('address', 'country', 'founded', 'network', 'tolerance_mm', 'min_order', 'lead_time', 'materials', 'machine_list_url',
        'industries_url', 'fit_why', 'value_why', 'sources', 'flags', 'machines')
M_LIST = ('make', 'model', 'model_stated', 'type', 'kind', 'count', 'travel_mm')
M_PANE = M_LIST + ('maker', 'bar_mm', 'price_basis', 'price_usd_low', 'price_usd_high')
SHARD = 60


def write_page(meta, shops):
    """data/shops_list.json (loaded first) and data/shops_detail/NNN.json ({id: fields}, SHARD shops each; a shop's d says which).
    data/shops.json stays the whole record for other tools; the page does not load it."""
    d = os.path.join(HERE, 'data', 'shops_detail')
    os.makedirs(d, exist_ok=True)
    pick = lambda r, keys: {k: r[k] for k in keys if r.get(k) not in (None, '', [], {})}
    rows, n = [], 0
    for i in range(0, len(shops), SHARD):
        part = shops[i:i + SHARD]
        rows += [dict(pick(r, LIST), machines=[pick(m, M_LIST) for m in r['machines']], d=n) for r in part]
        json.dump({r['id']: dict(pick(r, PANE), machines=[pick(m, M_PANE) for m in r['machines']]) for r in part},
                  open(os.path.join(d, f'{n:03d}.json'), 'w'), separators=(',', ':'), ensure_ascii=False)
        n += 1
    for f in os.listdir(d):
        if int(f[:3]) >= n:
            os.remove(os.path.join(d, f))
    keep = {k: meta[k] for k in ('built', 'home', 'n', 'taxonomy', 'type_prices')}
    json.dump({'meta': keep, 'shops': rows}, open(os.path.join(HERE, 'data', 'shops_list.json'), 'w'), separators=(',', ':'),
              ensure_ascii=False)


def write_machines(shops, built):
    """data/machines.json: one row per machine line (count says how many), for the machine view and search."""
    rows = []
    for r in shops:
        if r['kind'] in ('closed', 'not_shop'):
            continue
        for m in r['machines']:
            if m['kind'] == 'accessory':
                continue
            rows.append([r['id'], m['kind'], m['maker'], m['model'], m['count'], m['axes'], m['x_mm'], m['y_mm'], m['z_mm'],
                         m['year'], m['price_usd_low'], m['price_usd_high'], m['price_basis'], m['price_quality'],
                         m['price_why'], m['price_rule'], m['page'], m.get('model_stated'),
                         m.get('price_src') if m['price_basis'] == 'model estimate' else None])
    kinds = Counter(x[1] for x in rows)
    meta = {'built': built, 'n': len(rows), 'units': sum(x[4] or 1 for x in rows),
            'fields': MFIELDS, 'types': [[k, n, g, kinds.get(k, 0)] for g, items in M.TAX['machine_kinds'] for k, n in items],
            'makers': [[k, n] for k, n in Counter(x[2] for x in rows if x[2]).most_common()],
            'note': 'type = machine kind (taxonomy machine_kinds). count null = not stated (one or more). Prices are USD '
                    'estimates per machine, never quotes: basis list price / dealer / used market / published estimate / class estimate / '
                    'model estimate (price_src links it) / used, this model (dealers asked this for used ones of this model) / new, this model (a dealer asks this for a new one) / none (show no price), '
                    'quality good / fair / rough; price_why names the source, price_rule indexes meta.price_srcs for its link. '
                    'source_url = the shop page listing the machine. Join shop_id to shops.json for name, town, km.',
            'price_srcs': [r['src'] for r in M.PRICE_TABLE], 'type_prices': M.TYPE_PRICES}
    whys = {w: i for i, w in enumerate(dict.fromkeys(x[MFIELDS.index('price_why')] for x in rows))}
    meta['whys'] = list(whys)      # each reason once; a row's price_why is its place in this list
    rec = [filled(dict(zip(MFIELDS, x), price_why=whys[x[MFIELDS.index('price_why')]])) for x in rows]
    json.dump({'meta': meta, 'machines': rec}, open(os.path.join(HERE, 'data', 'machines.json'), 'w'), separators=(',', ':'))


def write_searched(searched, blocked):
    by = defaultdict(list)
    for d, s in searched:
        by[d].append(s)
    lines = ['# Searched (generated by build_shops.py)', '']
    for d, ss in by.items():
        lines += [f'## {d}', ''] + [f'- {s}' for s in ss] + ['']
    if blocked:
        lines += ['## Blocked', ''] + [f'- {s} ({d})' for d, s in blocked]
    open(os.path.join(HERE, 'SEARCHED.md'), 'w').write('\n'.join(lines) + '\n')


if __name__ == '__main__':
    main()

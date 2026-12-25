"""Estimated prices from MachineToolIndex's category pages. Run by hand to refresh: python3 type_prices.py

Writes index_prices.json:
  types   {kind: {n, low, mid, high, src}}: the middle half (25th to 75th percentile of the midpoints) of the n
          machines with a price in the category; copy low, high, src and n to the kind rules in prices.json
  models  only models our shops have: [{maker, model, low, high, src}]. A model matches when the whole model name is
          the same, apart from the maker, words like "CNC" and a series word one side leaves out. Listed twice: the
          full span. A span wider than 3x says too little: low and high are null and the page shows no price."""
import html, json, os, re, subprocess, time
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor

import machines as M

HERE = os.path.dirname(os.path.abspath(__file__))
SITE = 'https://machinetoolindex.com'
KINDS = {'vmc': 'vertical-machining-centers', 'mill_5ax': '5-axis-machining-centers', 'hmc': 'horizontal-machining-centers',
         'large_mill': 'cnc-boring-machines', 'router': 'cnc-routers', 'lathe': 'cnc-lathes', 'mill_turn': 'mill-turn-machines',
         'swiss': 'swiss-type-lathes', 'edm_wire': 'wire-edm', 'edm_sinker': 'sinker-edm', 'gear_machine': 'cnc-gear-cutting',
         'laser_cutter': 'cnc-laser-cutting', 'punch': 'cnc-punch-presses', 'press_brake': 'cnc-press-brakes',
         'waterjet': 'cnc-waterjet'}
MORE = ['cnc-grinding-machines', 'cnc-plasma-cutting', 'metal-additive-manufacturing', 'multi-spindle-automatics']  # models only
CARD = re.compile(r'<a href="(/machines/[^"]+)"(.*?)</a>', re.S)
GENERIC = re.compile(r'\b(cnc|type|series|machine|machining|cent(er|re)s?|vertical|horizontal|turning|lathe|mill|milling|mill-turn|swiss|'
                     r'swiss-type|abrasive|waterjet|wire|edm|sinker|press|brake|laser|fiber|punch|turret|surface|grinder|5-axis|'
                     r'multi-tasking|new)\b', re.I)
ALIAS = {'Mori Seiki': 'DMG MORI', 'DN Solutions': 'Doosan', 'Miyano': 'Citizen', 'Bridgeport': 'Hardinge'}  # the index files Miyano under Citizen, Bridgeport GX under Hardinge


def page(c, n):
    u = f'{SITE}/categories/{c}' + (f'?page={n}' if n > 1 else '')
    r = subprocess.run(['curl', '-sL', '-m', '40', '-A', 'Mozilla/5.0', u], capture_output=True, text=True).stdout
    time.sleep(.3)
    text = lambda s: re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', s))).strip()
    out = {}
    for href, body in CARD.findall(r):
        mk, name, est = re.search(r'<p[^>]*>(.*?)</p>', body, re.S), re.search(r'<h3[^>]*>(.*?)</h3>', body, re.S), \
            re.search(r'Est\. (\d+)K–(\d+)K', text(body))
        if mk and name and est:
            out[href] = (text(mk[1]), text(name[1]), int(est[1]) * 1000, int(est[2]) * 1000)
    last = re.search(r'page \d+ of (\d+)', text(r))
    return out, int(last[1]) if last else 1


def category(c):
    out, last = page(c, 1)
    for n in range(2, last + 1):
        out.update(page(c, n)[0])
    return out


def keys(mk, model):
    """(whole name, series words, name without them): letters and digits only."""
    t = re.sub(r'\(.*?\)', ' ', str(model or '')).replace('α', 'a')
    for w in (mk, *str(mk).split(), 'Yamazaki', 'Doosan', 'DN Solutions', 'Samsung', 'Mori Seiki', 'DMG MORI', 'DMG', 'Miyano', 'Citizen', 'Bridgeport', 'Hardinge'):
        t = re.sub(r'(?i)(?<![A-Za-z0-9])' + re.escape(w) + r'(?![A-Za-z0-9])', ' ', t)
    t = GENERIC.sub(' ', t)
    flat = lambda s: re.sub(r'[^A-Z0-9]', '', s.upper())
    lead = re.match(r'\s*((?:[A-Za-z]{4,}[\s-]+)*)(.*)$', t, re.S)
    return flat(t), flat(lead[1]), flat(lead[2])


def same(a, b):
    if a[0] == b[0]:
        return bool(re.search(r'\d', a[0])) or len(a[0]) >= 7      # ProtoMAX, but not a bare series word
    return a[2] == b[2] and len(a[2]) >= 3 and bool(re.search(r'[A-Z]', a[2]) and re.search(r'\d', a[2])) and not (a[1] and b[1])


def main():
    names = list(KINDS.values()) + MORE
    with ThreadPoolExecutor(3) as ex:
        cats = dict(zip(names, ex.map(category, names)))
    types, rnd = {}, lambda x: int(round(x, -4) if x >= 100000 else round(x / 5000) * 5000)
    for k, c in KINDS.items():
        mids = sorted((lo + hi) / 2 for _, _, lo, hi in cats[c].values())
        q = lambda p: rnd(mids[int(p * (len(mids) - 1) + .5)])
        types[k] = {'n': len(mids), 'low': q(.25), 'mid': q(.5), 'high': q(.75), 'src': f'{SITE}/categories/{c}'}
    site = defaultdict(list)
    for c in cats.values():
        for href, (mk, name, lo, hi) in c.items():
            k = M.maker(re.sub(r'\s+(Machinery|Micronics|Corporation|Corp|Inc|Co|Ltd)\b.*$', '', mk))
            site[ALIAS.get(k, k)].append((keys(mk, name), lo, hi, SITE + href, name))
    rows = json.load(open(os.path.join(HERE, 'data', 'machines.json')))['machines']
    models = []
    for mk, mo in sorted({(m['maker'], m['model']) for m in rows if m.get('maker') and m.get('model')}):
        mine = keys(mk, mo)
        hit = {x[3]: x for x in site.get(ALIAS.get(mk, mk), []) if same(mine, x[0])}
        if hit:
            lo, hi = min(x[1] for x in hit.values()), max(x[2] for x in hit.values())
            ok = hi <= 3 * lo
            models.append({'maker': mk, 'model': mo, 'low': lo if ok else None, 'high': hi if ok else None,
                           'src': next(iter(hit)), 'listed_as': [x[4] for x in hit.values()]})
    with open(os.path.join(HERE, 'index_prices.json'), 'w') as f:
        f.write(json.dumps({'read': time.strftime('%Y-%m-%d'), 'types': types}, ensure_ascii=False)[:-1] + ',\n "models": [\n  '
                + ',\n  '.join(json.dumps(x, ensure_ascii=False) for x in models) + '\n ]}\n')
    for k, v in types.items():
        print(k, v['n'], v['low'], v['high'])
    print(len(models), 'models matched')


if __name__ == '__main__':
    main()

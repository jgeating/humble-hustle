"""One maker + model, one kind and one price; and every price agrees with its own reason. Used by build_shops.py.

harmonise(ms) -> sets one kind and one price per maker + model (spelling normalised) across all shops, in place
checks(ms)    -> {'hard': [...], 'soft': [...]}: hard faults stop the build, soft ones (a price range that misses every figure in its reason) are listed"""
import re
from collections import Counter, defaultdict

import machines as M

OPTION = re.compile(r'4th|5th|\b[45][- ]?ax|trunnion|rotary|tilting|five[- ]?ax|four[- ]?ax', re.I)
TIER = {'model': 0, 'maker': 1, 'kind': 2, None: 3}
NOTE = ' Shop lists an added 4th/5th axis; price is for the base machine.'


STRIP = re.compile(r'\s(w/|with\b|\+|PC ?\d|pallet).*$|[\s,-]+(full\s)?([45](th)?[- ]?ax(is)?|five[- ]?ax(is)?|4th)\b.*$', re.I)


# here the suffix is the machine itself, not an option: a factory 5-axis, a lathe named by its bar feeder
OWN = re.compile(r'M460V-5AX|bar feeder', re.I)


def strip(model):
    t = str(model or '')
    return t if OWN.search(t) else STRIP.sub('', t)


def key(m):
    """maker + model spelling for grouping; an option the shop wrote into the model (w/ 4th axis, 5-axis) is dropped."""
    k = M.norm_model(strip(m.get('model')))
    return (m['maker'], k) if m.get('maker') and len(k) >= 2 and m.get('kind') != 'accessory' else None


def harmonise(ms):
    groups = defaultdict(list)
    for m in ms:
        if key(m):
            groups[key(m)].append(m)
    changed = 0
    for (mk, _), g in groups.items():
        own = M.kind_of(mk, strip(g[0]['model']), None, None, None, rule_only=True)   # the model name alone
        k = own or Counter(m['kind'] for m in g).most_common(1)[0][0]
        priced = [M.set_price(dict(m), k) for m in g]
        best = min(priced, key=lambda p: TIER[p['price_tier']])
        for m in g:
            before = (m['kind'], m['price_usd_low'], m['price_usd_high'])
            m['kind'] = k
            for f in ('price_usd_low', 'price_usd_high', 'price_basis', 'price_tier', 'price_quality', 'price_why',
                      'price_src', 'price_rule'):
                m[f] = best[f]
            if m['price_why'] and OPTION.search(f"{m.get('model')} {m.get('stated') or ''}") and k in ('vmc', 'hmc', 'drill_tap', 'knee_mill'):
                m['price_why'] += NOTE
            changed += before != (m['kind'], m['price_usd_low'], m['price_usd_high'])
    return changed


def checks(ms):
    hard, soft = [], []
    seen = defaultdict(set)
    for m in ms:
        if key(m):
            seen[key(m)].add((m['kind'], m['price_usd_low'], m['price_usd_high']))
        lo, hi, why = m.get('price_usd_low'), m.get('price_usd_high'), m.get('price_why') or ''
        if lo is None:
            continue
        nr = M.named_range(m.get('model'), why) if len(M.why_ranges(why)) > 1 else None
        if nr and not (abs(nr[0] - lo) <= 0.02 * nr[0] and abs(nr[1] - hi) <= 0.02 * nr[1]):
            hard.append(f"{m['maker']} {m['model']}: ${lo:,.0f}-{hi:,.0f} but the reason gives this model ${nr[0]:,.0f}-{nr[1]:,.0f}")
        nums = [float(a.replace(',', '')) * {'k': 1e3, 'm': 1e6}.get(u.lower(), 1)
                for a, u in re.findall(r'\$\s?(\d[\d,]*(?:\.\d+)?)\s?([KkMm]?)', why)]
        nums += [x for r in M.why_ranges(why) for x in r]
        if nums and (hi < min(nums) or lo > max(nums)):
            soft.append(f"{m['maker']} {m['model']} ({m['kind']}): ${lo:,.0f}-{hi:,.0f} vs reason figures "
                        f"${min(nums):,.0f}-{max(nums):,.0f}")
        if re.search(r'reasoned|placeholder', why, re.I):
            hard.append(f"{m['maker']} {m['model']}: reason says reasoned or placeholder")
    for k, v in seen.items():
        if len(v) > 1:
            hard.append(f'{k[0]} {k[1]}: {len(v)} kinds or prices {sorted(v, key=str)}')
    return {'hard': hard + rule_faults() + size_faults(ms), 'soft': sorted(set(soft)), 'type': type_faults(ms)}


MILLS = {'vmc', 'hmc', 'mill_5ax', 'drill_tap', 'large_mill', 'knee_mill', 'router', 'mill_turn'}
TURN = {'lathe', 'mill_turn', 'swiss', 'vtl', 'manual_lathe', 'screw_machine'}
GRIND = {'grinder_surface', 'grinder_cyl', 'grinder_centerless', 'grinder_other', 'hone', 'gear_machine', 'finishing', 'jig_borer'}
WORDS = [  # a word in the machine's own name -> the types it allows
    (r'\bvmc\b|vertical machining', MILLS - {'hmc'}), (r'\bhmc\b|horizontal machining', {'hmc', 'large_mill'}),
    (r'\blathe\b|turning cent', TURN), (r'vertical boring', {'vtl', 'large_mill'}),
    (r'(?<!end )(?<!rolling )(?<!boring )\bmill(s|ing)?\b(?![-/ ]?turn)', MILLS | {'gear_machine'}), (r'plasma', {'plasma', 'weld_robot'}),
    (r'grind', GRIND), (r'\bedm\b', {'edm_wire', 'edm_sinker', 'edm_drill'}),
    (r'\bcmm\b', {'cmm', 'vision_measure'}), (r'press ?brake', {'press_brake'}),
    (r'\b3d print|printer\b', {'printer_fdm', 'printer_resin', 'printer_powder', 'printer_polyjet', 'printer_metal'}),
    (r'water ?jet', {'waterjet'}), (r'\bsaw\b', {'saw'}), (r'\bweld', {'welder', 'weld_robot'}),
    (r'laser', {'laser_cutter', 'laser_marker', 'weld_robot', 'cmm', 'vision_measure', 'inspection_other'}),
    (r'electropolish|\banodi|\bplating|powder coat|\bblast|tumbl', {'finishing'}), (r'furnace', {'furnace'})]


def type_faults(ms):
    """Rows whose own name (model, else the shop's words when no model) says another type than `kind`."""
    out = []
    for m in ms:
        k = m.get('kind')
        if not k or k == 'accessory':
            continue
        name = str(m.get('model_stated') or m.get('model') or m.get('stated') or '')
        hits = [allowed for pat, allowed in WORDS if re.search(pat, name, re.I)]
        if hits and not any(k in a for a in hits):
            out.append(f"{m.get('maker')} {name!r}: typed {k}")
    return sorted(set(out))


def figures(why):
    out = {round(float(a.replace(',', '')) * {'k': 1e3, 'm': 1e6}.get(u.lower(), 1))
           for a, u in re.findall(r'\$\s?(\d[\d,]*(?:\.\d+)?)\s?([KkMm]?)(?![\w])', why)}
    return out | {x for r in M.why_ranges(why) for x in r}


def rule_faults():
    """Every price rule: its range is a range its reason states, or both ends are figures its reason gives; a class
    rule's reason names no model (no word with both letters and digits)."""
    out = []
    for i, r in enumerate(M.PRICES):
        if r['low'] is None:
            continue
        f = figures(r['why'])
        if not ((r['low'], r['high']) in M.why_ranges(r['why']) or (r['low'] in f and r['high'] in f)):
            out.append(f"rule {i} ({r['maker']} {r['model_re']}): ${r['low']:,}-{r['high']:,} is not in its reason")
        if not r['maker'] and re.search(r'\b(?=[A-Za-z-]*\d)(?=\d*[A-Za-z])[A-Za-z0-9-]{3,}\b', r['why']):
            out.append(f"rule {i} (class {r['kind']}): reason names a model")
    return out


SERIES = re.compile(r'([A-Z]+)[\s-]?(\d+)[\s-]?([A-Z]*)')


def size_faults(ms):
    """Within a maker's numbered series (same letters before and after the number, same kind, new or used alike),
    a bigger number must not be cheaper."""
    ser = defaultdict(dict)
    for m in ms:
        if m.get('price_usd_low') is None or m.get('price_tier') == 'kind' or not m.get('maker') \
                or m.get('price_basis') in ('model estimate', 'used, this model'):   # quoted as listed; a used one's price follows its age
            continue
        g = SERIES.fullmatch(re.sub(r'[^A-Z0-9 -]', '', STRIP.sub('', str(m['model'])).upper().replace('/', ' ')).strip())
        if not g:
            continue
        k = (m['maker'], m['kind'], g.group(1), g.group(3), m['price_basis'] == 'used market')
        ser[k][int(g.group(2))] = (m['price_usd_low'] + m['price_usd_high']) / 2, m['model']
    out = []
    for k, d in ser.items():
        nums = sorted(d)
        for a, b in zip(nums, nums[1:]):
            if d[b][0] < d[a][0]:
                out.append(f"{k[0]} {d[b][1]} (${d[b][0]:,.0f} mid) is priced below the smaller {d[a][1]} (${d[a][0]:,.0f})")
    return out

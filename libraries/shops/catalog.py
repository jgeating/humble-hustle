"""Machine catalog: one record per maker + model that a shop runs, from the models-* drops (prompts_models.md).

Writes data/models.json: {"meta": ..., "models": [{key, maker, model, type, axes, travel_mm, spindle_rpm, ...,
model_page, image, image_page, spec_page, shops, units}]}. The page joins a shop's machine to its model by key
(maker + ' ' + model, as data/machines.json spells them). A photo is kept only if check_images.py saw it load. A drop's model that did not get researched (no page and
no numbers) is left out. Latest drop wins per field.
"""
import glob
import json
import os
import re
from collections import defaultdict

HERE = os.path.dirname(os.path.abspath(__file__))
FIELDS = ('type', 'axes', 'travel_mm', 'table_mm', 'spindle_rpm', 'spindle_kw', 'taper', 'tools', 'rapid_m_min', 'bar_mm',
          'swing_mm', 'turn_len_mm', 'laser_kw', 'sheet_mm', 'tonnage_t', 'bend_len_mm', 'control', 'status', 'years',
          'stated', 'model_page', 'image', 'image_page', 'spec_page', 'canonical', 'notes', 'accessed')


# sites that sell used machines or list them: their photos show one machine, not the maker's product picture
DEALERS = (r'revelationmachinery|machinehub|theequipmenthub|machinesales\.com|kdmachinery|premierequipment|sterlingmachinery|'
           r'libertymachinery|machineryvalues')


def empty(v):
    return v in (None, '', []) or (isinstance(v, list) and not any(x not in (None, 0) for x in v))


def build(shops):
    rows = {}
    for p in sorted(glob.glob(os.path.join(HERE, 'drops', '*', '*models-*.json'))):
        d = json.load(open(p))
        for m in d.get('models') or []:
            if not m.get('maker') or not m.get('model'):
                continue
            useful = [f for f in FIELDS if f not in ('notes', 'accessed', 'status', 'type') and not empty(m.get(f))]
            if not useful:
                continue
            k = f"{m['maker']} {m['model']}"
            r = rows.setdefault(k, {'key': k, 'maker': m['maker'], 'model': m['model'], 'drop': d.get('drop')})
            for f in FIELDS:
                if not empty(m.get(f)):
                    r[f] = m[f]
            for f in ('image', 'model_page', 'image_page', 'spec_page'):
                if r.get(f) and not str(r[f]).startswith('https://'):
                    r[f] = None if not str(r[f]).startswith('http://') else r[f]
    for r in rows.values():
        if r.get('image') and re.search(DEALERS, r['image'] + ' ' + (r.get('image_page') or '')):
            r['photo_from'] = 'dealer'
        elif 'machinetoolindex' in (r.get('image') or ''):
            r['photo_from'] = 'index'
    chk_p = os.path.join(HERE, 'data', 'image_check.json')
    chk = json.load(open(chk_p)) if os.path.exists(chk_p) else {}
    for r in rows.values():      # keep a photo only once check_images.py has seen it load as an image
        c = chk.get(r.get('image') or '')
        if r.get('image') and not (c and c['status'] == 200 and c['type'].startswith('image/')):
            r['image'] = None
        use = defaultdict(lambda: [set(), 0])
    for s in shops:
        for m in s.get('machines') or []:
            k = f"{m.get('maker') or m.get('make') or ''} {m.get('model') or ''}"
            if k in rows:
                use[k][0].add(s['id'])
                use[k][1] += m.get('count') or 1
    for k, r in rows.items():
        r['shops'], r['units'] = len(use[k][0]), use[k][1]
    out = sorted(rows.values(), key=lambda r: (-r['units'], r['key']))
    meta = {'n': len(out), 'with_image': sum(1 for r in out if r.get('image')),
            'with_axes': sum(1 for r in out if r.get('axes')), 'with_travel': sum(1 for r in out if r.get('travel_mm')),
            'note': 'specs from the maker\'s own pages where possible; images are the maker\'s product photos, or a used machine from a dealer\'s listing (photo_from: dealer) or MachineToolIndex (index), linked, not copied'}
    json.dump({'meta': meta, 'models': out}, open(os.path.join(HERE, 'data', 'models.json'), 'w'), separators=(',', ':'))
    return meta

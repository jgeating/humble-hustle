"""Machine normalisation for build_shops.py: one maker spelling, a machine kind, key specs and a price estimate.

maker(s)      -> one spelling for a maker name as a shop wrote it (None for 'various')
enrich(m, raw) -> adds kind, specs and the price estimate to a built machine dict (see SCHEMA.md, Machines)
capital(ms)   -> the shop's capital estimate from its priced machines
Kinds are listed in taxonomy.json (machine_kinds); prices come from prices.json, every rule with a source."""
import json, os, re

HERE = os.path.dirname(os.path.abspath(__file__))
TAX = json.load(open(os.path.join(HERE, 'taxonomy.json')))
KINDS = {k: (n, g) for g, items in TAX['machine_kinds'] for k, n in items}

# lower-case pattern -> canonical maker (first match wins; the shop's own spelling stays in maker_stated)
MAKERS = [(r'^various$|^not stated', None), (r'dmg|deckel', 'DMG MORI'), (r'mori ?seiki', 'Mori Seiki'),
          (r'^haas', 'Haas'), (r'mazak', 'Mazak'), (r'okuma', 'Okuma'), (r'hurco', 'Hurco'), (r'brother', 'Brother'),
          (r'makino', 'Makino'), (r'fanuc', 'Fanuc'), (r'citizen', 'Citizen'), (r'^star\b', 'Star'),
          (r'tsugami', 'Tsugami'), (r'tornos', 'Tornos'), (r'sodick', 'Sodick'), (r'mitsubishi', 'Mitsubishi'),
          (r'trumpf', 'Trumpf'), (r'amada', 'Amada'), (r'bystronic', 'Bystronic'), (r'\bblm\b|adige', 'BLM Group'),
          (r'\bbodor\b', 'Bodor'), (r'\bhsg\b', 'HSG'), (r'zeiss', 'Zeiss'),
          (r'hexagon', 'Hexagon'), (r'brown ?& ?sharpe', 'Brown & Sharpe'), (r'stratasys', 'Stratasys'),
          (r'agie|charmilles', 'GF AgieCharmilles'), (r'hyundai', 'Hyundai WIA'), (r'doosan|daewoo|dn solutions', 'Doosan'),
          (r'nakamura|nakumora', 'Nakamura-Tome'), (r'southwestern|proto-?trak|^trak$', 'ProtoTRAK'),
          (r'omax', 'OMAX'), (r'^faro', 'FARO'), (r'dah.?lih', 'Dah Lih'), (r'ares.?seiki', 'Ares Seiki'),
          (r'acme.?gridley', 'Acme-Gridley'), (r'boy[ae]r.?schultz', 'Boyar-Schultz'), (r'harr?ig', 'Harig'),
          (r'micro-?vu', 'Micro-Vu'), (r'^tesa', 'TESA'), (r'super ?max', 'Supermax'), (r'^do-?all', 'DoALL'),
          (r'^(k\.?o\.?|ko|keo) lee', 'K.O. Lee'), (r'south ?bend', 'South Bend'), (r'colchester', 'Clausing-Colchester'),
          (r'^clausing', 'Clausing'), (r'^lincoln', 'Lincoln'), (r'accu?r?press', 'Accurpress'), (r'omni-?turn', 'Omniturn'),
          (r'petermann', 'Petermann'), (r'kitamura', 'Kitamura'), (r'strippit|^lvd', 'LVD Strippit'),
          (r'murata|muratec', 'Murata Wiedemann'), (r'^or laser', 'OR Laser'), (r'samsung|hanwha', 'Hanwha'),
          (r'toshiba', 'Toshiba'), (r'e-mill', 'E-Mill'), (r'^miller', 'Miller'), (r'^bridgeport', 'Bridgeport'),
          (r'cincinnati', 'Cincinnati'), (r'^jet\b', 'JET'), (r'akebono', 'Akebono'), (r'^amera', 'Amera-Seiki'),
          (r'^hardinge', 'Hardinge'), (r'leblond', 'LeBlond')]


def maker(s):
    if not s:
        return None
    t = str(s).strip().lower()
    for pat, k in MAKERS:
        if re.search(pat, t):
            return k
    return str(s).strip()


# (maker or None, regex on 'model stated type', kind); first match wins, so specific before general
RULES = [
    (None, r'tumbl|vibratory|portaburr|electropolish', 'finishing'),
    (None, r'drill press|iron ?worker|^punch press', 'press'), ('CoastOne', r'', 'press_brake'), (None, r'(manual|mechanical).*press brake', 'press'), ('Di-Acro', r'brake', 'press'), ('Salvagnini', r'^p\d', 'other'),
    ('Milwaukee|Cincinnati', r'^(#\d )?horizontal', 'knee_mill'), ('DeVlieg', r'', 'other'), ('Soraluce', r'', 'large_mill'),
    ('Extrude Hone', r'', 'finishing'), ('GF AgieCharmilles', r'^drill', 'edm_drill'), ('Mitsubishi', r'^3015', 'laser_cutter'),
    ('VulcanForms', r'', 'printer_metal'), ('Okuma', r'^osp\b', 'accessory'),   # OSP: Okuma's control, not a machine
    ('Baileigh', r'roller', 'other'), ('Herr-Voss|OR Laser', r'', 'other'), ('KOMA Precision', r'^rt-', 'accessory'),
    (None, r'^welding positioner|^oxygen', 'other'), ('Okuma', r'm460v-5ax', 'mill_5ax'), ('Hurco', r'\dui\b', 'mill_5ax'),
    ('TOS', r'^sn', 'manual_lathe'), ('Summit', r'flatbed', 'manual_lathe'), ('Birmingham', r'^dl-', 'manual_lathe'),
    ('JET|Acer', r'^1760', 'manual_lathe'), (None, r'^lathes$|^cnc, engine', 'lathe'), ('Newall', r'', 'knee_mill'),
    ('Whitney', r'punch', 'press'), (None, r'tool ?(&|and) ?cutter grind|universal ?& ?tool grind', 'grinder_other'),
    ('Doosan', r'^svm', 'vmc'), ('Okuma', r'^560 mill', 'vmc'), (None, r'^vertical mills \(many', 'vmc'),
    ('Mazak', r'nexus.*bar feed', 'lathe'), ('Haas', r'^trt?-?\d', 'accessory'), ('Toshiba', r'boring', 'large_mill'),   # TR: a trunnion table
    ('Universal Robots', r'weld', 'weld_robot'), ('Universal Robots', r'', 'accessory'),
    (None, r'spot weld|\bkva\b', 'welder'), (None, r'pad print', 'other'),
    (None, r'swiss|sliding head|escomatic', 'swiss'),
    (None, r'engine lathe|toolroom lathe|tool room lathe|manual lathe', 'manual_lathe'),
    (None, r'mill ?/ ?turn|mill-turn|multi-?task', 'mill_turn'), (None, r'horizontal machining|\bhmc\b|horizontal boring', 'hmc'),
    (None, r'wire ?edm|wire-cut|\bwedm|robocut|robofil', 'edm_wire'),
    (None, r'hole ?popper|edm ?drill|fast ?hole|small ?hole', 'edm_drill'),
    (None, r'sinker|ram ?edm|roboform|die.?sink', 'edm_sinker'),
    (None, r'screw machine|ultramatic|davenport|acme|multi-?spindle|#\d+ automatic|\b0?0g\b', 'screw_machine'),
    (None, r'\bvtl\b|vertical (turret|boring|turning)|vertical lathe|megaturn|\bvt-?\d', 'vtl'),
    (None, r'centerless|centreless', 'grinder_centerless'),
    (None, r'(universal|cylindrical|\bi\.?d\.?\s?[-/&]\s?o\.?d\b|\bo\.?d\.?\s?[-/&]\s?i\.?d\b).*grind', 'grinder_cyl'),
    (None, r'jig ?grind', 'grinder_other'), (None, r'jig ?bor', 'jig_borer'),
    (None, r'\bcmm\b|coordinate meas|crysta|contura|eclipse|duramax|global s|\bxcel|romer|faro|scanning arm|absolute arm', 'cmm'),
    (None, r'comparator|vision|smartscope|optical meas|keyence ?(im|xm)|\bim-?\d|\bxm-?\d|micro-?vu|quick ?vision|profile proj', 'vision_measure'),
    (None, r'press ?brake|\bbrake\b|trubend', 'press_brake'),
    (None, r'turret punch|punch press|trupunch|trumatic|\bpunch', 'punch'),
    (None, r'trumark|laser mark|engrav|marking|\b\d{1,2} ?w\b.*laser|laser.*\b\d{1,2} ?w\b', 'laser_marker'),
    (None, r'fiber laser|fibre laser|co2 laser|laser cut|tube ?laser|laser ?tube|trulaser|lasertube|fabri ?gear|bytube|ensis|regius|optiplex|kw\b.*laser|laser.*\bkw\b', 'laser_cutter'),
    (None, r'water ?jet|protomax|maxiem', 'waterjet'), (None, r'plasma', 'plasma'),
    (None, r'\bshear', 'shear'), (None, r'\bsaw\b|bandsaw|band saw|cold saw', 'saw'),
    (None, r'tube bend|pipe bend', 'tube_bender'),
    (None, r'robot.*weld|weld.*robot|electron beam|laser weld', 'weld_robot'),
    (None, r'\bhon(e|ing)\b|lapping|lapmaster|sunnen', 'hone'),
    (None, r'gear (hob|shap|cut|grind)|hobb', 'gear_machine'), (None, r'router', 'router'),
    (None, r'robodrill|robo drill|speedio(?! ?m\d)|drill.?tap|milltap|tapping cent', 'drill_tap'),
    ('Stratasys', r'polyjet|objet|connex|eden|\bj\d', 'printer_polyjet'), ('Stratasys', r'origin', 'printer_resin'),
    ('Markforged', r'metal', 'printer_metal'), ('Formlabs', r'fuse', 'printer_powder'), ('Formlabs|Carbon|3D Systems', r'', 'printer_resin'),
    ('EOS', r'^m|\bm ?\d', 'printer_metal'), ('EOS|HP', r'', 'printer_powder'), ('Desktop Metal|Velo3D|VulcanForms', r'', 'printer_metal'),
    ('Stratasys|Markforged|Ultimaker|Prusa|MakerBot|BCN3D|Modix|Airwolf 3D', r'', 'printer_fdm'),
    ('Engel|Arburg|Nissei|Sumitomo|Van Dorn|Boy|JSW', r'', 'injection_press'),
    ('Amada', r'ensis|lcg|\blc|\bfo|pulsar|lasmac|regius|laser|brevis', 'laser_cutter'),
    ('Amada', r'\bem|\bae|pega|vipros|emk|acies|aries|punch|turret|apelio', 'punch'),
    ('Amada', r'fabrivision', 'vision_measure'), ('Amada', r'\bha-?\d|saw', 'saw'), ('Amada', r'techster|grind', 'grinder_surface'),
    ('Trumpf', r'trubend|\bv\d|brake', 'press_brake'), ('Trumpf', r'trupunch|trumatic|\btc ?\d|punch', 'punch'),
    ('Trumpf', r'trumark|mark', 'laser_marker'),
    ('Haas', r'^umc|vf-?\d+ ?(tr|5)', 'mill_5ax'), ('Haas', r'^ec-?\d', 'hmc'), ('Haas', r'^(dt|dm)-?\d', 'drill_tap'),
    ('Haas', r'^(st|sl|tl|ds|gt)-?\d+.*(y|my)\b|^ds-?\d', 'mill_turn'), ('Haas', r'^(st|sl|tl|gt)-?\d', 'lathe'),
    ('Haas', r'^gr-?\d', 'router'), ('Haas', r'^(vf|mini|tm|om|vm|super)', 'vmc'),
    ('Mazak', r'hcn|\bfh-?\d|pfh|hcr|horizontal|nexus ?[4-8]\d{3}', 'hmc'),
    ('Mazak', r'integrex|\d ?m?s?y\b|hqr|multiplex', 'mill_turn'), ('Mazak', r'variaxis|vcu|5x', 'mill_5ax'),
    ('Mazak', r'qt|quick ?turn|primos|slant|sqt|turn|\bsg-', 'lathe'), ('Mazak', r'nexus|vcn|vtc|vcc|vcs|\d{3}c\b|410a|ajv|vqc', 'vmc'),
    ('Okuma', r'multus|myw|\bmw\b|\d ?my\b|live tool|2sp', 'mill_turn'), ('Okuma', r'mu-?\d|5 ?ax', 'mill_5ax'),
    ('Okuma', r'mb-?\d+ ?h|\bma-?\d|horizontal', 'hmc'),
    ('Okuma', r'\blb|\blu|genos ?l|captain|cadet|es-?l|\blc-?\d|heritage|lnc|space ?turn|lathe', 'lathe'),
    ('Okuma', r'genos ?m|\bm\d{3}|millac|mb-?\d+ ?v|mc-?v|vertical', 'vmc'),
    ('Mori Seiki|DMG MORI', r'\bnt|ntx|\bzt|\bnz|nl.*y|sl-?\d+ ?(m|mc|y)\b|amc|nlx.*y|multi', 'mill_turn'),
    ('Mori Seiki|DMG MORI', r'nmv|dmu|5 ?ax|dmc.*u\b', 'mill_5ax'), ('Mori Seiki|DMG MORI', r'\bnh|\bsh-?\d|nhx|dmc.*h', 'hmc'),
    ('Mori Seiki|DMG MORI', r'\bsl|\bnl|\bcl|nlx|\bzl|duraturn|clx|\btl-|lathe', 'lathe'),
    ('Mori Seiki|DMG MORI', r'\bmv|\bnv|nvx|\bsv|\btv|duravertical|frontier|cmx|dmc.*v|vertical', 'vmc'),
    ('Matsuura', r'mam|\bmx-?\d|\blx-?\d|cublex|5 ?ax', 'mill_5ax'), ('Matsuura', r'h\.? ?plus|-\d+h\b|\bmh|\d+ ?h\b', 'hmc'),
    ('Matsuura', r'', 'vmc'),
    ('Kitamura', r'\bh-?\d|\bhx|horizontal', 'hmc'), ('Kitamura', r'5x|trunnion|xt\b|medcenter', 'mill_5ax'),
    ('Kitamura', r'my ?center|vertical', 'vmc'), ('Kitamura', r'', 'vmc'),
    ('Fanuc', r'', 'drill_tap'), ('Brother', r'u500|5 ?ax', 'mill_5ax'), ('Brother', r'm1[45]0|m200|m300', 'mill_turn'), ('Brother', r'', 'drill_tap'),
    ('Nakamura-Tome', r'wt|ntj|nty|\btw|ntrx|\bjx|\bmx|my|tmc|\bm\b|\d+m\b|live|\by\b|sub', 'mill_turn'), ('Nakamura-Tome', r'', 'lathe'),
    ('Miyano', r'bna|bne|bnx|abx|bnd|anx|sy|y\b', 'mill_turn'),
    ('Hanwha', r'\bmill', 'vmc'), ('Tsugami', r'chucker|\bm\d+y|\bp\d', 'lathe'), ('Hanwha', r'^sl-?\d', 'lathe'), ('Citizen|Star|Tsugami|Tornos|Hanwha|Nexturn', r'', 'swiss'),
    ('Hardinge', r'hsl|hlv|toolroom|tool room|manual|engine', 'manual_lathe'), ('Hardinge', r'hand screw|\bdsm|\bhc\b|chucker', 'screw_machine'),
    ('Hardinge', r'bridgeport|vmc|\bxr|\bv\d|vertical', 'vmc'),
    ('Fadal', r'trunnion|5 ?ax', 'mill_5ax'), ('Fadal', r'', 'vmc'),
    ('Bridgeport', r'lathe|ez ?path', 'manual_lathe'), ('Bridgeport', r'torq|xp\d|machining cent|gx|vmc|xr|xv|v\d{3}|romi|interact|boss|vertical machining', 'vmc'), ('Bridgeport', r'', 'knee_mill'),
    ('ProtoTRAK', r'trl|lathe|\blx\b|slx|\b(1440|1630|1745|1840|1845|2460|2470)(?!\d)', 'manual_lathe'), ('ProtoTRAK', r'', 'knee_mill'),
    ('Hurco', r'\d+u\b|vc.*sr|5 ?ax|\bu\b', 'mill_5ax'), ('Hurco', r'\btm', 'lathe'), ('Hurco', r'\bvm|\bbx|\bkm|vmx', 'vmc'),
    ('Doosan|Hyundai WIA', r'dvf|5 ?ax', 'mill_5ax'), ('Doosan|Hyundai WIA', r'vt\b|vtr|puma ?v', 'vtl'), ('Doosan|Hyundai WIA', r'(puma|lynx|l\d+).*(y|m|smx)\b|(puma|lynx) ?\d+ ?\w*(y|m)\w*\b|\bsy ?\d|smx|mx', 'mill_turn'),
    ('Doosan|Hyundai WIA', r'puma|lynx|skt|\bl-?\d|lathe|\bhd', 'lathe'), ('Doosan|Hyundai WIA', r'dbc|\bbm\b', 'large_mill'),
    ('Doosan|Hyundai WIA', r'\bhp|nhp|\bhc|\bkh|\bhs\d|horizontal', 'hmc'), ('Doosan|Hyundai WIA', r'dnm|mynx|\bkf|\bf\d|\bvc|\bxf|i-?cut', 'vmc'),
    ('Makino', r'^u\d|^up|duo|^sp\d|^eu|wire', 'edm_wire'), ('Makino', r'edaf|ednc|edbv|edge', 'edm_sinker'),
    ('Makino', r'^d\d|da300|5e\b|5 ?xr|5 ?ax', 'mill_5ax'), ('Makino', r'^a\d|nx|^mag|^j\d', 'hmc'), ('Makino', r'^ps|^f\d|^v\d|^s\d', 'vmc'),
    ('Sodick', r'^a[dgl]|^ag|^al', 'edm_sinker'), ('Sodick|GF AgieCharmilles|Mitsubishi', r'', 'edm_wire'),
    ('Brown & Sharpe', r'\bo\.? ?d\.?\W.*grind|cylind', 'grinder_cyl'), ('Brown & Sharpe', r'grind', 'grinder_surface'),
    ('Brown & Sharpe', r'ultramatic|automatic|screw|#\d|\b0?0g|\bno\.? ?\d', 'screw_machine'),
    ('Brown & Sharpe', r'gage|mistral|\bval|global|xcel|cmm', 'cmm'),
    ('Vision Wide', r'', 'large_mill'), ('Haeger|PennEngineering', r'', 'press'), ('Virtek', r'', 'inspection_other'),
    (None, r'expander|insertion|pemserter|broach', 'press'), (None, r'rotary draw|bender', 'tube_bender'), ('Zoller', r'', 'inspection_other'),
    ('Zeiss|Hexagon|Mitutoyo|Wenzel', r'', 'cmm'), ('Keyence|OGP|Micro-Vu|Nikon', r'', 'vision_measure'),
    ('Amada', r'', 'press_brake'), ('Trumpf', r'', 'laser_cutter'), ('Bystronic', r'', 'laser_cutter'),
    ('BLM Group', r'lt|lasertube|tube|laser', 'laser_cutter'), ('Bodor|HSG', r'', 'laser_cutter'),
    ('Mazak', r'fabri ?gear|ft-?150', 'laser_cutter'),
    ('LVD Strippit|Murata Wiedemann', r'', 'punch'), ('OMAX|Flow', r'', 'waterjet'),
    ('Studer|Kellenberger|Toyoda|Shigiya|Landis|Okamoto', r'cylind|\bod\b|\bid\b|universal|igm|ogm|\bs\d{2}', 'grinder_cyl'),
    ('Okamoto|Chevalier|Kent|Mitsui|Boyar-Schultz|Reid|Supertec|Blanchard|Covel|Hamill|Harig|Jones & Shipman|Brown & Sharpe|DoALL|Clausing',
     r'surface|\d+ ?x ?\d+|grind', 'grinder_surface'),
    ('Agathon|Moore', r'surface', 'grinder_surface'), ('Agathon|Moore', r'', 'grinder_other'),
    ('Miller|Lincoln|Thermal Arc|OTC Daihen|ESAB|Hobart|Fronius|Jetline|Unitek Miyachi|Sciaky', r'', 'welder'),
    ('Universal Robots|Motoman|ABB / Fronius|C-Rob', r'', 'weld_robot'),
]
# process type (as built) -> fallback kind, refined by words in the text
BYTYPE = {'cnc_mill_3ax': 'vmc', 'cnc_mill_4ax': 'vmc', 'cnc_mill_5ax': 'mill_5ax', 'cnc_turn': 'lathe',
          'mill_turn': 'mill_turn', 'swiss': 'swiss', 'edm_wire': 'edm_wire', 'edm_sinker': 'edm_sinker',
          'grinding': 'grinder_other', 'cnc_router': 'router', 'gear_cutting': 'gear_machine', 'sheet_laser': 'laser_cutter', 'tube_laser': 'laser_cutter',
          'sheet_punch': 'punch', 'sheet_bend': 'press_brake', 'waterjet': 'waterjet', 'plasma': 'plasma', 'welding': 'welder',
          'fabrication': 'other', 'tube_bending': 'tube_bender', 'stamping': 'press', '3dp_metal': 'printer_metal',
          '3dp_polymer': 'printer_fdm', 'injection_molding': 'injection_press', 'inspection_cmm': 'inspection_other',
          'laser_marking': 'laser_marker', 'heat_treat': 'furnace', 'anodize': 'finishing', 'chem_film': 'finishing',
          'plating': 'finishing', 'powder_coat': 'finishing', 'passivation': 'finishing', 'blasting': 'finishing',
          'forming': 'press', 'sheet_shear': 'shear', 'saw': 'saw', 'finishing': 'finishing', 'honing': 'hone', 'lapping': 'hone',
          'marking': 'laser_marker'}
REFINE = [(r'horizontal|\bhmc\b|pallet', {'vmc': 'hmc'}), (r'gantry|bridge|boring mill|\bhbm\b|floor', {'vmc': 'large_mill', 'hmc': 'large_mill'}),
          (r'knee|bed mill|manual|bridgeport|conventional', {'vmc': 'knee_mill'}),
          (r'live tool|y-?axis|\bm?s?y\b|sub-?spindle|twin spindle|multi-?task|dual spindle', {'lathe': 'mill_turn'}),
          (r'engine|toolroom|tool room|manual|conventional|turret lathe', {'lathe': 'manual_lathe'}),
          (r'surface', {'grinder_other': 'grinder_surface'}), (r'cylind|\bod\b|\bid\b|universal|i\.?d\./o\.?d', {'grinder_other': 'grinder_cyl'}),
          (r'lathe|turn', {'other': 'manual_lathe', 'knee_mill': 'manual_lathe'}), (r'mill', {'other': 'knee_mill'}),
          (r'press', {'other': 'press'}), (r'shear', {'other': 'shear'}), (r'robot', {'welder': 'weld_robot'}),
          (r'\bsla\b|\bdlp\b|resin|form ?[234]', {'printer_fdm': 'printer_resin'}), (r'\bsls\b|mjf|multi jet', {'printer_fdm': 'printer_powder'}),
          (r'polyjet|objet|connex', {'printer_fdm': 'printer_polyjet'})]
RX = [(re.compile(p, re.I), m and set(m.split('|')), k) for m, p, k in RULES]


SURFACE_MAKERS = {'Harig', 'Boyar-Schultz', 'Reid', 'Kent', 'Mitsui', 'Supertec', 'Chevalier', 'Okamoto', 'Covel', 'Hamill',
                  'Jones & Shipman', 'Brown & Sharpe', 'Blanchard', 'Gallmeyer & Livingston', 'Elb', 'Jakobsen', 'Sharp'}


# gauges that share a maker with CMMs
GAUGE = re.compile(r'contracer|profilometer|contour tracer|roughness|surftest|height ga|tesa-?hite|micro-?hite(?! ?3d)', re.I)


def kind_of(mk, model, stated, rawtype, ptype, rule_only=False):
    """The machine kind (taxonomy machine_kinds) from the maker, the model and the words the shop used.
    rule_only: only a rule with a pattern that matches decides (None otherwise): what the model name alone says."""
    text = ' '.join(str(x) for x in (model, stated, rawtype) if x)
    own = ' '.join(str(x) for x in (model, stated) if x)
    if ptype == 'accessory':
        k = next((k for p, ms, k in RX if ms is None and p.search(text)), None)
        return k if k in ('saw', 'weld_robot', 'shear') else 'accessory'
    if GAUGE.search(own):
        return 'inspection_other'
    if re.search(r'\bvmc\b|vertical machining', str(model or ''), re.I):   # the model's own name says VMC
        return 'mill_5ax' if re.search(r'\b5[- ]?ax', text, re.I) else 'vmc'
    for p, ms, k in RX:
        if rule_only and not p.pattern:
            continue
        if ms is None and p.search(text) or ms is not None and mk in ms and p.search(own):
            break
    else:
        if rule_only:
            return None
        k = BYTYPE.get(ptype) or BYTYPE.get(str(rawtype or '').lower()) or 'other'
        for pat, change in REFINE:
            if k in change and re.search(pat, text, re.I):
                k = change[k]
    if k in ('vmc', 'hmc', 'drill_tap') and re.search(r'\b5[- ]?ax|five[- ]?ax', text, re.I) and not re.search(r'4th', text, re.I):
        k = 'mill_5ax'
    if k == 'mill_5ax' and not mk and re.search(r'\b[34][- ]?ax|\b[34](?:th)?[- ]?(?:and|or|&|/|to)\s*5', text, re.I):
        k = 'vmc'   # "4-axis and 5-axis" with no split: the lower count (owner review 2026-12-16)
    if k == 'grinder_other' and mk in SURFACE_MAKERS and not re.search(r'jig|tool|cutter|cylind|\bod\b|\bid\b|centerless', text, re.I):
        k = 'grinder_surface'
    if k == 'inspection_other' and mk in ('Brown & Sharpe', 'Hexagon', 'Zeiss', 'Mitutoyo', 'Wenzel', 'FARO'):
        k = 'cmm'
    return k


def _num(x):
    try:
        return float(str(x).replace(',', ''))
    except (TypeError, ValueError):
        return None


def specs(m, raw, k):
    """Key specs: the drop's own field first, else only what the stated text says outright."""
    t = ' '.join(str(x) for x in (m.get('model'), m.get('stated')) if x)
    out = {}
    rpm = _num(raw.get('spindle_rpm'))
    g = re.search(r'(\d{1,2}(?:,\d{3})|\d{3,5}|\d+(?:\.\d)?\s?k)\s*-?\s*rpm', t, re.I)
    if rpm is None and g:
        v = g.group(1).lower().replace(' ', '')
        rpm = _num(v[:-1]) * 1000 if v.endswith('k') else _num(v)
    out['spindle_rpm'] = int(rpm) if rpm else None
    ton = _num(raw.get('tonnage_t'))
    g = re.search(r'(\d[\d,]*(?:\.\d+)?)\s*-?\s*(?:tons?|tonnes?)\b', t, re.I)
    if ton is None and g and k in ('press_brake', 'punch', 'press', 'injection_press', 'shear'):
        ton = _num(g.group(1))
    out['tonnage'] = ton
    kw = _num(raw.get('laser_kw'))
    g = re.search(r'(\d+(?:\.\d+)?)\s*kw\b', t, re.I) or re.search(r'(\d{3,5})\s*w(?:att)?\b', t, re.I)
    if kw is None and g and k in ('laser_cutter', 'laser_marker', 'weld_robot'):
        kw = _num(g.group(1)) / (1 if 'kw' in g.group(0).lower() else 1000)
    out['laser_kw'] = kw
    ax = m.get('axes') if isinstance(m.get('axes'), (int, float)) else None
    g = re.search(r'\b([3-9])[- ]?ax', t, re.I)
    out['axes'] = int(ax) if ax else (int(g.group(1)) if g else ({'mill_5ax': 5}.get(k)))
    out['axes_basis'] = 'stated' if (ax or g) else ('kind' if out['axes'] else None)
    y = raw.get('year')
    g = re.search(r'(?:year|built|purchased|installed|new in|model year|\byr)\D{0,6}((?:19[5-9]|20[0-2])\d)|\(((?:19[5-9]|20[0-2])\d)\)', t, re.I)
    out['year'] = int(y) if isinstance(y, (int, float)) or str(y or '').isdigit() else (int(g.group(1) or g.group(2)) if g else None)
    return out


RANGE = re.compile(r'\$\s?(\d[\d,]*(?:\.\d+)?)\s?([KkMm])?\s?(?:-|–|to)\s?\$?\s?(\d[\d,]*(?:\.\d+)?)\s?([KkMm])?')


def why_ranges(why):
    """Dollar ranges written in a reason, as (low, high) USD."""
    out = []
    for a, ua, b, ub in RANGE.findall(why or ''):
        ua, ub = (ua or ub).lower(), (ub or ua).lower()
        f = lambda v, u: float(v.replace(',', '')) * {'k': 1e3, 'm': 1e6}.get(u, 1)
        lo, hi = round(f(a, ua)), round(f(b, ub))
        if hi >= lo:
            out.append((lo, hi))
    return out


def range_fault(low, high, why):
    """None when the price agrees with the reason: the reason states no range, or one of its ranges (or their span) is
    the price within 2 %; else a short fault text."""
    rs = why_ranges(why)
    if low is None or not rs:
        return None
    near = lambda a, b: abs(a - b) <= 0.02 * max(a, b)
    span = (min(r[0] for r in rs), max(r[1] for r in rs))
    if any(near(low, a) and near(high, b) for a, b in rs + [span]):
        return None
    return f'price ${low:,.0f}-{high:,.0f} but the reason says ' + ', '.join(f'${a:,.0f}-{b:,.0f}' for a, b in rs)


def _load_prices():
    d = json.load(open(os.path.join(HERE, 'prices.json')))
    rules = []
    for r in d['rules']:
        r = dict(r, maker=maker(r['maker']) if r.get('maker') else None)
        r['rx'] = re.compile(r['model_re'], re.I) if r.get('model_re') else None
        rules.append(r)
    return rules


PRICES = _load_prices()
PRICE_TABLE = [{k: r.get(k) for k in ('maker', 'model_re', 'kind', 'low', 'high', 'basis', 'quality', 'why', 'src')} for r in PRICES]
NOPRICE = {'accessory'}
# what the page shows for a machine without a list price: the kind's range, only when the kind has a source whose
# machines are in the state the range is for ('state' in prices.json: new or used; no state = no price shown)
TYPE_PRICES = {r['kind']: {'low': r['low'], 'high': r['high'], 'state': r['state'], 'src': r['src'], 'n': r.get('n'), 'note': r.get('note')}
               for r in PRICES if not r['maker'] and r.get('state') and r.get('src')}


def price(mk, model, k):
    """Rules in order for this maker + model and kind, then maker + kind, then the kind's class range. A rule whose
    reason gives several models' ranges prices only the models it names (with that model's range); the others move on.
    Returns (tier, rule, low, high) or None."""
    if k in NOPRICE:
        return None
    mo = str(model or '')
    for tier, test in (('model', lambda r: mk and r['maker'] == mk and r['rx'] and r['rx'].search(mo)),
                       ('maker', lambda r: mk and r['maker'] == mk and not r['rx']), ('kind', lambda r: not r['maker'])):
        for r in (r for r in PRICES if r['kind'] == k and test(r)):
            if tier != 'kind' and len(why_ranges(r['why'])) > 1:
                nr = named_range(model, r['why'])
                if nr:
                    return tier, r, nr[0], nr[1]
                continue
            return tier, r, r['low'], r['high']
    return None

TOKEN = re.compile(r'[A-Za-z0-9][A-Za-z0-9.\-/]*')


def norm_model(t):
    """Model spelling for comparing: no bracketed notes; alpha, α or a before a T/D model number dropped (Robodrill
    αT-14iB = aT14iB = T14iB); the word Robodrill dropped; letters and digits only, upper case."""
    t = re.sub(r'\(.*?\)', ' ', str(t or ''))
    t = re.sub(r'robo ?drill', ' ', t, flags=re.I)
    t = re.sub(r'(?:α|\b(?i:alpha)\b|(?<![A-Za-z0-9])a|(?<![A-Za-z0-9])A(?=-))[\s\-.]*(?=[TD][\s\-.]?\d)', ' ', t)
    return re.sub(r'[^A-Z0-9]', '', t.replace('α', 'A').upper())


def _words(win):
    """Word lists of a clause, one per reading of a slashed pair (DBC 110/130 -> DBC 110 and DBC 130)."""
    ws = [[]]
    for w in win.split():
        alts = w.split('/') if re.fullmatch(r'\d+(/\d+)+', w) else [w]
        ws = [x + [a] for x in ws for a in alts]
    return ws


def named_range(model, why):
    """The range the reason gives for this very model, else None. A model is named when consecutive words just before
    the range spell it (spacing and dashes aside), or a lettered model number of the row is written there (SC-200 for
    SC-200II, 3Xi for 3XiG)."""
    if not model:
        return None
    full = norm_model(model)
    mine = {norm_model(x) for x in TOKEN.findall(str(model)) if re.search(r'\d', x) and re.search(r'[A-Za-z]', x)}
    mine = {x for x in mine if len(x) >= 3}
    prev = 0
    for g in RANGE.finditer(why or ''):
        win = (why[prev:g.start()].split(';')[-1]).split(',')[-1]
        prev = g.end()
        hit = False
        for ws in _words(win):
            n = [norm_model(w) for w in ws]
            for i in range(len(n)):
                for j in range(i + 1, len(n) + 1):
                    later = [w for w in ws[j:] if re.search(r'\d', w) and re.search(r'[A-Za-z]', w)]
                    if ''.join(n[i:j]) == full and len(n) - j <= 5 and not later:
                        hit = True
        last = [x for x in TOKEN.findall(win) if re.search(r'\d', x) and re.search(r'[A-Za-z]', x)][-1:]
        toks = {norm_model(x) for x in last}
        gen = {t[:-len(x)] for t in toks for x in ('III', 'II', 'IV', 'G') if t.endswith(x)}
        if hit or mine & (toks | gen):
            return why_ranges(g.group(0))[0]
    return None


def _load_models():
    """(maker, model) -> MachineToolIndex's estimate for that very model (type_prices.py)."""
    p = os.path.join(HERE, 'index_prices.json')
    return {(x['maker'], x['model']): x for x in json.load(open(p))['models']} if os.path.exists(p) else {}


MODEL_PRICES = _load_models()
# gantry and bridge mills: the index files vertical-spindle ones with the VMCs, so neither range fits
NO_TYPE_PRICE = re.compile(r'bridge|gantry|^(SF|VB)\d', re.I)


# rules that give what dealers asked for this one model ("Used Haas SL-10T: a dealer asked $17,000 for one machine built
# 2004."); a rule that covers a family of models does not count
OWN_USED = re.compile(r'^Used [^:;]+: (a dealer|dealers) asked \$[\d,]+(-\$[\d,]+)? for (one machine|\d+ machines)')

# the same for a dealer's price for a new one ("New Miller Dynasty 400: $13,615 at store.cyberweld.com.")
OWN_NEW = re.compile(r'^New [^:;]+: (\$[\d,]+ at |a dealer asked \$)')


def set_price(m, k):
    """The price the page shows: a list price, else what dealers asked for this very model, used or new, else the index's
    estimate for this very model, else the type's range
    (basis 'none': no price at all, not even the type's). The other rules' prices stay in the data."""
    _rule_price(m, k)
    if m['price_basis'] == 'list price' or k in NOPRICE:
        return m
    if m['price_basis'] == 'used market' and m['price_tier'] == 'model' and OWN_USED.match(m['price_why'] or ''):
        m.update(price_basis='used, this model')
        return m
    if m['price_basis'] == 'dealer' and m['price_tier'] == 'model' and OWN_NEW.match(m['price_why'] or '') and ' / ' not in str(m['model']):   # not for a line that lists several machines
        m.update(price_basis='new, this model')
        return m
    x = MODEL_PRICES.get((m['maker'], m.get('model')))
    if x and x['low']:
        m.update(price_usd_low=x['low'], price_usd_high=x['high'], price_basis='model estimate', price_tier='model',
                 price_quality='fair', price_src=x['src'], price_rule=None,
                 price_why=f"MachineToolIndex estimates this model at ${x['low']:,}-${x['high']:,} new.")
    elif x or k == 'large_mill' and NO_TYPE_PRICE.search(str(m.get('model') or '')):
        m.update(price_usd_low=None, price_usd_high=None, price_basis='none', price_tier='model', price_quality=None,
                 price_why=None, price_src=None, price_rule=None)
    return m


def _rule_price(m, k):
    """Price estimate for machine m as kind k (see price)."""
    p = price(m['maker'], m.get('model'), k)
    if not p or p[2] is None:
        m.update(price_usd_low=None, price_usd_high=None, price_basis=None, price_tier=None, price_quality=None,
                 price_why=None, price_src=None, price_rule=None)
        return m
    tier, r, lo, hi = p
    m.update(price_usd_low=lo, price_usd_high=hi, price_basis=r['basis'], price_tier=tier,
             price_quality=r['quality'] if tier != 'kind' else 'rough',
             price_why=r['why'], price_src=r.get('src'),
             price_rule=PRICES.index(r))
    return m


def enrich(m, raw):
    """Adds maker (one spelling), kind, specs and the price estimate to a built machine (in place)."""
    m['maker_stated'] = m.get('make')
    m['maker'] = m['make'] = maker(m['maker_stated'])   # make: the old field name the page still reads
    if m['maker'] == m['maker_stated']:
        m['maker_stated'] = None
    k = kind_of(m['maker'], m.get('model'), m.get('stated'), raw.get('type'), m.get('type'))
    m['kind'] = k
    m.update(specs(m, raw, k))
    tr = m.get('travel_mm') or [None, None, None]
    m['x_mm'], m['y_mm'], m['z_mm'] = (list(tr) + [None, None, None])[:3]
    return set_price(m, k)


def capital(ms, status):
    """Capital estimate: count x midpoint over priced machines; says how much of it rests on what."""
    pr = [m for m in ms if m.get('price_usd_low') is not None]
    skip = sum(m.get('count') or 1 for m in ms if m.get('price_usd_low') is None and m.get('kind') != 'accessory')
    if not pr:
        return None
    n = lambda m: m.get('count') or 1
    lo = sum(n(m) * m['price_usd_low'] for m in pr)
    hi = sum(n(m) * m['price_usd_high'] for m in pr)
    units = sum(n(m) for m in pr)
    share = {t: round(100 * sum(n(m) for m in pr if m['price_tier'] == t) / units) for t in ('model', 'maker', 'kind')}
    used = sum(n(m) for m in pr if m['price_basis'] == 'used market')
    q = 'fair' if share['model'] + share['maker'] >= 60 else 'rough'
    basis = (f"Sum of {units} machines at the midpoint of each estimate: {share['model']}% priced by model, {share['maker']}% by "
             f"maker, {share['kind']}% by class only; {used} out-of-production machines at used prices, the rest at new prices."
             + (f' {skip} machines with no price estimate are left out.' if skip else '')
             + (' Lower bound: the shop publishes only part of its machine list.' if status != 'full' else ''))
    return {'capital_usd': round((lo + hi) / 2, -3), 'capital_usd_low': lo, 'capital_usd_high': hi,
            'capital_basis': basis, 'capital_quality': q, 'capital_units': units}


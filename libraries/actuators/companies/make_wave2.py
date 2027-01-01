"""The longer list: every further maker of actuators, servos, gear units and motors in the libraries, half Chinese, half not,
best known and largest first. Dealt in turn to chatgpt and gemini. python3 make_wave2.py   (reads the library data, writes wave2.json)"""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); LIB = os.path.join(HERE, "..", "..")
sys.path.insert(0, os.path.join(LIB, "common"))
import renown
from make_assignments import CN, ROW
EACH = 288                                       # further companies per model: 32 + 288 = ten times the first list
GROUPS = [("actuator", 4), ("servo", 3), ("gearbox", 2), ("motor", 1)]
ix = renown.load(renown.PATH)
rows = lambda p: next(v for v in json.load(open(os.path.join(LIB, p), encoding="utf-8")).values() if isinstance(v, list) and len(v) > 20)
def names_in(n): return [x for x in re.split(r"\(|\)|,|\band\b", n) if x.strip()]
def same(n):
    c = renown.find(ix, n); return renown.key(c["name"]) if c else renown.key(n)
taken = {same(p) for n in CN + ROW for p in names_in(n)} | {same(n) for n in CN + ROW}
found = {}
def add(name, country, kind, weight, products=0):
    c = renown.find(ix, name) or {}; k = same(name); country = c.get("country") or country
    if not k or k in taken or not country: return
    e = found.setdefault(k, {"name": c.get("name") or name, "country": country, "kinds": set(), "w": 0, "products": 0, "c": c})
    e["kinds"].add(kind); e["w"] = max(e["w"], weight); e["products"] += products
for p, kind, w in (("actuators/data/actuators.json", "actuator", 4), ("gearboxes/data/gearboxes.json", "gearbox", 2)):
    for r in rows(p):
        if r.get("seller_role") in (None, "maker"): add(r.get("vendor"), r.get("country"), kind, w, 1)
for v in rows("vendors/data/vendors.json"):
    if v.get("type") == "maker" and not v.get("hidden"):
        for kind, w in GROUPS:
            if kind in (v.get("categories") or []): add(v["name"], v.get("country"), kind, w)
def rank(e):
    s = max(renown.score(e["c"], l) for l in ("actuators", "gearboxes", "motors")) if e["c"] else 0
    return (-(e["w"] * 12 + s), -e["products"], e["name"])
side = {"china": [], "elsewhere": []}
for e in sorted(found.values(), key=rank): side["china" if e["country"] in ("CN", "HK") else "elsewhere"].append(e)
out = {m: {s: [] for s in side} for m in ("chatgpt", "gemini")}
for s, es in side.items():
    print(s, len(es), "candidates")
    for i, e in enumerate(es[:EACH]):            # EACH a side in all = EACH a model, half and half
        out[("chatgpt", "gemini", "gemini", "chatgpt")[i % 4]][s].append({"name": e["name"], "country": e["country"], "makes": sorted(e["kinds"])})
json.dump(out, open(os.path.join(HERE, "wave2.json"), "w", encoding="utf-8"), indent=1, ensure_ascii=False)
for m, v in out.items(): print(m, {s: len(x) for s, x in v.items()})

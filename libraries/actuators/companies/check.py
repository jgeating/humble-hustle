"""Check company drops: python3 check.py drops/*/*.json   (no arguments: every drop)"""
import glob, json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "common"))
import privacy                                   # noqa: E402
sys.path.insert(0, HERE)
import people                                    # noqa: E402
NEED = {"revenue": ("usd", "year", "scope", "basis", "url"), "actuator_revenue": ("low_usd", "high_usd", "covers", "basis", "method"),
        "units": ("n", "what", "kind", "basis", "url"), "customers": ("name", "certainty", "url"), "suppliers": ("name", "certainty", "url"),
        "factories": ("country", "basis", "url"), "business": ("fact", "url"), "products": ("family", "url"), "opinions": ("says", "url"),
        "shops": ("site", "url"), "documents": ("title", "url"), "searched": ("looked_for", "result")}
ALLOW = {"scope": {"company", "group"}, "kind": {"sold", "made", "capacity"}, "certainty": {"confirmed", "press", "claim", "rumour"},
         "basis": {"reported", "press", "estimate", "claim"}, "status": {"installed", "planned"}}
SHUT = ("inelso.ru", "e-motionsupply.com", "myactuator.us", "andymark.com", "https://aifitlab.com")

NUMBERS = ("usd", "low_usd", "high_usd", "low", "high", "share", "share_low", "share_high", "n", "floor_m2", "land_m2", "staff", "count")

def types(x, at=""):
    """Years are whole numbers and amounts are numbers, wherever they stand: the page sorts by them and prints them."""
    if isinstance(x, list): return [p for i, y in enumerate(x) for p in types(y, f"{at}[{i}]")]
    if not isinstance(x, dict): return []
    out = []
    for k, v in x.items():
        here = f"{at}.{k}".lstrip(".")
        if k in ("year", "opened") and v not in (None, "") and (type(v) is not int or not 1800 <= v <= 2100): out.append(f"type: {here} must be a year like 2025, not {v!r}"[:160])
        elif k in NUMBERS and v not in (None, "") and type(v) not in (int, float): out.append(f"type: {here} must be a plain number, not {v!r}"[:160])
        else: out += types(v, here)
    return out

def problems(path):
    try: d = json.load(open(path, encoding="utf-8"))
    except ValueError as e: return [f"not JSON: {e}"]
    if not isinstance(d, dict): return ["not JSON: one company object expected"]
    if types(d): return types(d)                     # nothing below can be trusted until these are numbers
    out = [f"missing {k}" for k in ("company", "country", "side", "researched", "by", "summary") if not d.get(k)]
    if d.get("side") not in ("china", "elsewhere"): out.append("side must be china or elsewhere")
    for k, need in NEED.items():
        for i, x in enumerate(d.get(k) or []):
            out += [f"{k}[{i}] lacks {n}" for n in need if x.get(n) in (None, "")]
            for f, ok in ALLOW.items():
                if x.get(f) not in (None, "") and x[f] not in ok: out.append(f"{k}[{i}].{f}: {x[f]!r} is not one of {sorted(ok)}")
            for c in x.get("capacity") or [] if k == "factories" else []:
                if c.get("status") not in ALLOW["status"] or not c.get("url") or not c.get("n"): out.append(f"factories[{i}] capacity needs n, status and url")
    if any(x.get(k) is not None and not isinstance(x[k], list) for x in d.get("factories") or [] for k in ("machines", "made_a_year", "capacity")): out.append("a factory's machines, made_a_year and capacity are lists")
    for a in d.get("actuator_revenue") or []:
        if (a.get("low_usd") or 0) > (a.get("high_usd") or 0): out.append("actuator_revenue low above high")
        if a.get("basis") != "estimate" and not a.get("url"): out.append("a published actuator_revenue needs its url")
    top = max([r.get("usd") or 0 for r in d.get("revenue") or []] or [0])
    if top and any((a.get("low_usd") or 0) > top * 1.02 for a in d.get("actuator_revenue") or []): out.append("actuator revenue above the whole company's")
    if d.get("revenue") and not d.get("actuator_revenue"): out.append("whole revenue given without an actuator figure or estimate")
    t = json.dumps(d).lower()
    out += [f"personal email: {e}" for e in privacy.personal_emails(d)] + [f"names a person: {n}" for n in sorted({*privacy.named_people(d), *people.found(d)})]
    return out + [f"cites {s}" for s in SHUT if s in t]

if __name__ == "__main__":
    files, bad = sys.argv[1:] or sorted(glob.glob(os.path.join(HERE, "drops/*/*.json"))), 0
    for f in files:
        p = problems(f); bad += bool(p)
        print(("FIX  " if p else "ok   ") + os.path.basename(f), *p[:12], sep="\n       " if p else "")
    sys.exit(bool(bad))

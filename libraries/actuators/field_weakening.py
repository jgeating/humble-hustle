"""Can the driver built into a joint do field weakening? (owner 2026-12-25)

field_weakening.json holds one rule per maker or product family, each with the page or manual where it stands:
    {"rules": [{"vendors": [...], "match": "<regex on the name, empty = all>", "value": "yes" | "no", "how", "note", "quote", "url", "date"}]}
"yes": the maker documents it, or a setting for it. "no": the maker rules it out, or the joint has a brushed motor.
A joint no rule covers is "not stated". FOC, a high top speed or a cabinet drive of the same maker prove nothing.

attach(acts) sets derived["fw"] (True / False) and r["fw"] = {note, url, how} on joints with a built-in driver only.
Two rules that disagree on one joint stop the build.
"""
import json
import os
import re

RULES = os.path.join(os.path.dirname(os.path.abspath(__file__)), "field_weakening.json")
VALUE = {"yes": True, "no": False}


def rules(path=RULES):
    out = []
    for x in json.load(open(path, encoding="utf-8"))["rules"]:
        assert x["value"] in VALUE and x["url"].startswith("http") and x["note"], f"field weakening rule incomplete: {x}"
        out.append((frozenset(x["vendors"]), re.compile(x.get("match") or "", re.I), x))
    return out


def brushed(r, _rs=[]):
    """The rules name it a brushed motor: its currents and constants are plain DC."""
    if not _rs:
        _rs.append([(v, rx) for v, rx, x in rules() if x["how"] == "brushed motor"])
    return any(r["vendor"] in v and rx.search(r["name"]) for v, rx in _rs[0])


def attach(acts, rs=None):
    rs, n, used = rules() if rs is None else rs, {True: 0, False: 0}, set()
    for r in acts:
        r.pop("fw", None)
        if r["derived"].get("driver") is not True:
            continue
        hit = [x for v, rx, x in rs if r["vendor"] in v and rx.search(r["name"])]
        if not hit:
            continue
        assert len({x["value"] for x in hit}) == 1, f"field weakening rules disagree on {r['vendor']} {r['name']}"
        x = hit[0]
        used.update(id(h) for h in hit)
        r["derived"]["fw"] = VALUE[x["value"]]
        r["fw"] = {"note": x["note"], "url": x["url"], "how": x["how"]}
        n[VALUE[x["value"]]] += 1
    idle = [x for _, _, x in rs if id(x) not in used]
    print(f"field weakening: {n[True]} joints can, {n[False]} cannot" + (f"; {len(idle)} rules match nothing: {[x['vendors'] for x in idle][:6]}" if idle else ""))

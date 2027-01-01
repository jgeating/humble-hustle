"""Factory sites: the country and the spot on the map, capacity that is still to come, and one short entry per site for the page's list.
places.json holds the towns; a town that is not there is reported and its site stands in the table only."""
import re

from text import plain, web

RAMP = re.compile(r"full output due|not yet (reached|running)", re.I)


def ramp(d):
    """Capacity whose own words say it is still to come is planned, whatever its status field says. Returns what was moved."""
    moved = [c for f in d.get("factories") or [] for c in f.get("capacity") or [] if c.get("status") == "installed" and RAMP.search(c.get("unit") or "")]
    for c in moved:
        c["status"] = "planned"
    return [f"{d['company']}: {c['n']} {c['unit']}" for c in moved]


ABROAD = {"czech republic": "CZ", "czechia": "CZ", "usa": "US", "united states": "US", "uk": "GB", "china & japan": "CN"}


def code(country, names):
    """Two letters, as the brief asks; some files write the country out."""
    return country if len(country or "") == 2 else names.get(plain(country)) or ABROAD.get(plain(country)) or country or ""


def place(f, towns, missing):
    cc, city = f.get("country") or "", f.get("city") or ""
    t = towns.get(cc) or {}
    if plain(city) in t:                                        # "louisville, colorado": a town name that several places share
        return t[plain(city)]
    for w in re.split(r"[,;()/]| and | & | - |\bnear\b| area\b", plain(city)):
        if w.strip() in t:
            return t[w.strip()]
    if city and not re.search(r"not (announced|stated|published|named)|undisclosed|unconfirmed|unspecified|unclear|cities|present plant|^Texas$|^Remote\b|^(Czech Republic|Serbia)$|^Vietnam\b|^Jiangxi, Vietnam", city, re.I):
        missing.add(f"{city}, {cc}")
    return None


def site(f, cid, ll):
    cap = lambda s: [[c["n"], c.get("unit") or "", c.get("year"), web(c.get("url"))] for c in f.get("capacity") or [] if c.get("status") == s]   # noqa: E731
    o = {"c": cid, "name": f.get("name"), "city": f.get("city"), "cc": f.get("country"), "for": f.get("dedicated_to"), "made": [[m["n"], m.get("unit") or "", m.get("year"), web(m.get("url"))] for m in f.get("made_a_year") or [] if m.get("n")],
         "inst": cap("installed"), "plan": cap("planned"), "m2": f.get("floor_m2"), "staff": f.get("staff"), "open": f.get("opened"), "nm": len(f.get("machines") or []), "b": f.get("basis"), "u": web(f.get("url")), "ll": ll}
    return {k: v for k, v in o.items() if v not in (None, "", [], 0)}

"""Customer and supplier names as the files write them, made into parties: who is who, who is on the list, and who is not named at all.

    Parties(groups, known)      .split(name) -> the parties one line names;  .ref(name) -> "@id" | key | ""
    bare(name), local(text)     a name without its brackets; the full names in Asian script inside a name field
parties.json holds what was settled by hand. What still needs a person is left in .look and .joined, which go to report.json.
"""
import json
import os
import re

from common import renown

HERE = os.path.dirname(os.path.abspath(__file__))
TAIL = re.compile(r"( (?:and|&) (?:(?:its|their) )?(?:own )?subsidiaries$| and (its|their) (own )?(subsidiaries|group|affiliates).*| and affiliates|, (part of|sister company|a CNC machine builder).*)$", re.I)
UNNAMED = re.compile(r"^(overseas |largest |key )?(customers?|suppliers?|customer-supplier)\b|unnamed|not named|undisclosed|withheld|not published|\bTop (?:Customer|Supplier) [A-Z]\b|^(?:no single|former)\b|\becosystem\b|regional subsidiaries$|^(several|leading|most|many|more than|about|outside|a (well|leading|technology|taiwanese)|one|dealers|distributors|five largest|other|various|unconfirmed|anonymi[sz]ed|\d+\+) "
                     r"|^(several|many|dealers|distributors)\b|\b(OEMs?|makers|builders|customers|buyers|vendors|resellers|distributors|integrators|suppliers|developers|universities|hospitals|startups|dealers|farmers|(?-i:labs)|teams|schools|agencies|programs|chains|producers|brands|clients|companies)$", re.I)
ONLYLEGAL = re.compile(r"^(原|曾用名|简称|子公司|株式会社|주식회사|(股份|责任)?有限(责任)?公司|集团|科技|技术|智能|机器人|全资|控股)+$")
ASIAN = re.compile(r"[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]")


def local(text):
    """The names in Chinese, Japanese or Korean script inside a name field: each is a full name of its own."""
    t = re.sub(r"[(（]([\u4e00-\u9fff]{2,3})[)）](?=[\u4e00-\u9fff])", r"\1", text or "")      # 库卡机器人（广东）有限公司 is one name
    return {x.strip() for x in re.split(r"[()（）/;；,，:：\[\]]", t) if len(ASIAN.findall(x)) >= 3 and not ONLYLEGAL.match(x.strip())}


def bare(name):
    """Without what stands in brackets, brackets inside brackets too."""
    old, n = None, name
    while old != n:
        old, n = n, re.sub(r"\s*[(（][^()（）]*[)）]", "", n)
    return n.strip() or name


LEGAL = re.compile(r",(?= ?(?:Inc|Ltd|LLC|L\.L\.C|Co\b|Corp|S\.p\.A|S\.r\.l|s\.r\.o|a\.s|GmbH|AG\b|SA\b|Limited|KG\b|PLC|d\.o\.o|K\.K))", re.I)
NOTE = re.compile(r"\s*\[[^\]]*\]")                          # a researcher's aside about his own files: "[cross-link: ...]"


def bits(name):
    """"Ecovacs, BYD (比亚迪) and Geely" -> its parties. Only for three or more, each short and starting like a name; else the line stays whole."""
    t = re.sub(r"^[A-Za-z][\w /&-]{3,60}: ", "", LEGAL.sub("\x00", name))
    old, top = None, t                                         # commas inside brackets do not count
    while old != top:
        old, top = top, re.sub(r"[(（][^()（）]*[)）]", lambda m: "\x01" * len(m[0]), top)
    for sep in (r", and |, & |, |、", r" / "):
        cut = [0, *(x for m in re.finditer(sep, top) for x in m.span()), len(t)]
        out = [t[i:j] for i, j in zip(cut[::2], cut[1::2])]
        if len(out) < 3:
            continue
        m = re.search(r" (?:and|&) (?!Co\b)", top[cut[-2]:])
        if m:
            out[-1:] = [t[cut[-2]:][:m.start()], t[cut[-2]:][m.end():]]
        out = [x.replace("\x00", ",").strip() for x in out]
        out = [x for x in out if x and not re.match(r"(and )?others?\b|etc", x)]
        if all((re.match(r"[A-Z0-9]|[a-z]+[A-Z]|maxon|igus", x) or ASIAN.match(x)) and len(re.sub(r"[(（].*?[)）]", "", x).split()) < 7 for x in out):
            return out
    return [name]


def unnamed(name):
    return UNNAMED.search(name) or UNNAMED.search(bare(name))


class Parties:
    def __init__(self, groups, known):
        self.known, self.ids, self.names, self.look, self.joined, self.own = known, {}, {}, set(), set(), set()
        self.hand = json.load(open(os.path.join(HERE, "parties.json"), encoding="utf-8"))
        for g in groups:
            for f in g:
                d = f["d"]
                c = renown.find(known, d["company"])
                mine = {renown.key(n) for n in (d["company"], d.get("local_name"), *local(d.get("local_name")))}
                self.own |= mine
                for n in [d["company"], d.get("local_name"), *local(d.get("local_name")), *((c.get("aliases") or []) + [c["name"]] if c else [])]:
                    if renown.key(n):
                        self.ids.setdefault(renown.key(n), g[0]["id"])

        words = {n for g in groups for f in g for n in (f["d"]["company"], re.sub(r"\s*[(（].*", "", f["d"]["company"]), *local(f["d"].get("local_name"))) if len(renown.key(n)) > 4}
        self.exact = {n.strip().lower(): g[0]["id"] for g in groups for f in g for n in (f["d"]["company"],)}
        self.one = {renown.key(a): b for a, b in self.hand["one"].items()}
        self.written = {}                                      # a name in Asian script -> the parties it was written beside
        self.near = re.compile("|".join(re.escape(n) if ASIAN.search(n) else rf"\b{re.escape(n)}\b" for n in sorted(words, key=len, reverse=True)) or r"(?!)", re.I)

    def split(self, name):
        n = NOTE.sub("", name).strip() or name
        for x in (name, n):
            if x in self.hand["split"]:
                return [self.same(y) for y in self.hand["split"][x]]
            if x in self.hand["same"]:
                return [self.hand["same"][x]]
        if unnamed(n) or n in [*self.hand["apart"], *self.hand["unnamed"]]:
            return [n]
        return [self.same(x) for x in bits(n)]

    def same(self, x):
        """One spelling for a party the files write in several ways."""
        return self.hand["same"].get(x) or self.hand["same"].get(bare(x)) or self.one.get(renown.key(bare(x))) or (self.one.get(renown.key(bare(x).split(" / ")[0])) if ASIAN.search(x) else None) or TAIL.sub("", x)

    def here(self, name):
        """The company on the list this name is, by its whole name, by one of the two names in "A / B", or by its full local name in brackets."""
        c = renown.find(self.known, name)
        hit = (self.ids.get(renown.key(c["name"])) if c else None) or self.ids.get(renown.key(name))
        if hit:
            return hit
        found = {self.here(x) for x in bare(name).split(" / ")} if " / " in bare(name) else set()
        found |= {self.ids.get(renown.key(x)) for x in local(name)}
        found.discard(None)
        return found.pop() if len(found) == 1 else None

    def ref(self, name):
        """'@id' for a company on the list, 'key' for a named one that is not, '' for a party the source does not name."""
        if name in self.hand["apart"]:
            k = "apart" + renown.key(name)
            self.names.setdefault(k, name)
            return k
        if name in self.hand["unnamed"] or unnamed(name):
            return ""
        full = next((self.exact[x] for x in (name.strip().lower(), bare(name).lower()) if x in self.exact), None)
        brand = self.hand["brands"].get(renown.key(bare(name)))
        if brand and not full:                                 # the name of a product, of which more than one company is the maker
            self.names.setdefault("apart" + renown.key(brand), brand)
            return "apart" + renown.key(brand)
        hit = full or self.here(name)
        if hit:
            if not {renown.key(name)} & self.own and not any(renown.key(x) in self.own for x in [*name.split(" / "), *local(name)]):
                self.joined.add(f"{name} -> {hit}")            # joined through another of its names: worth a look
            return "@" + hit
        c = renown.find(self.known, name)
        two = [x for x in bare(name).split(" / ") if x]
        short = two[0] if len(two) == 2 and ASIAN.search(two[1]) and not ASIAN.search(two[0]) else name   # "Annu / 安努" is Annu
        k = renown.key(c["name"] if c else bare(short))
        if not k:
            return ""
        for x in local(name):
            self.written.setdefault(re.sub(r"(股份|责任)?有限(责任)?公司$", "", x), set()).add(k)
        self.names.setdefault(k, bare(short))
        if name not in self.hand["fine"] and (re.search(r" and | & |, |/", re.sub(r" & Co\b.*", "", LEGAL.sub("", bare(short)))) or self.near.search(name)):
            self.look.add(name)
        return k

    def doubles(self):
        """Parties that may be one firm under two names: written with the same Asian name, or one name being the other and a general word."""
        two = {frozenset(x.split(" / ")) for x in self.hand["two"]}
        out = {frozenset(self.names[k] for k in ks) for ks in self.written.values() if len(ks) > 1}
        for k, n in self.names.items():
            w = re.sub(MORE, "", bare(n))
            if w != bare(n) and renown.key(w) != k and renown.key(w) in self.names:
                out.add(frozenset((n, self.names[renown.key(w)])))
        return sorted(" / ".join(sorted(x)) for x in out if x not in two and len(x) > 1)


MORE = re.compile(r"(?: (?:motors?|robots?|robotics|group|technology|industr(?:y|ies)|manufacturing|electronics?|machine(?:ry| tool)?|corporation|automation|holdings?|international|new materials|milling machine|systems?|flight|d\.o\.o\.|merilna tehnika|motion control|automation group|laser technology industry group))+[.,]*(?: (?:Co|Ltd|Inc|Corp)\.?,?)*$", re.I)

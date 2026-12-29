"""Product page, maker shop, distributor and document links per record, from its cited sources.

attach_links(r, official, vendor_key="vendor") sets r["links"] = {"product", "product_kind", "maker_buy",
"distributors", "docs"}. A host is the maker's own only if listed in `official` (vendor -> domains, checked by
hand), or, for vendors not listed, when the domain label is a word of the vendor name. Factored out of
actuators/links.py on 2026-12-13; the actuator build output is unchanged.
"""
import re

from .records import host

SHOP_HINT = re.compile(r"taobao|tmall|1688|jd\.com|aliexpress|amazon|ebay|shop|store|mall|digikey|mouser|robotshop|"
                       r"seeedstudio|aifitlab|rcdrone|roboticscenter|openelab|ozrobotics|4gltemall|jlcfa|torquemicro|"
                       r"yun88|ichome|rbtx|hooos", re.I)
# cited for a fact, never a place to buy: exchange rates, code, search engines, encyclopedias, price archives, a university's own stores
NO_SHOP = re.compile(r"(^|\.)(ecb\.europa\.eu|bancaditalia\.it|github\.com|github\.io|baidu\.com|accio\.com|pricearchive\.org|wikipedia\.org|youtube\.com|globy\.com|cdn\.shopify\.com|(hit|buaa)\.edu\.cn)$|^forum\.", re.I)
BANK = re.compile(r"(^|\.)(ecb\.europa\.eu|bancaditalia\.it)$", re.I)
DOC = re.compile(r"\.(pdf|xlsx?|zip|step|stp)([?#]|$)", re.I)
STOP = {"robotics", "robot", "motor", "motors", "technology", "tech", "group", "drive", "shenzhen", "co", "ltd", "inc", "gmbh"}


def is_official(vendor, h, official):
    """The maker's own host: listed in `official`, or (vendors not listed) the domain label is a word of the vendor name."""
    if vendor in official:
        return any(h == d or h.endswith("." + d) for d in official[vendor])
    label = h.split(".")[-3] if re.search(r"\.(com?|net|org)\.[a-z]{2}$", h) else (h.split(".")[-2] if "." in h else h)
    words = {w for w in re.split(r"[^a-z0-9]+", (vendor or "").lower()) if len(w) >= 4 and w not in STOP}
    return bool(label) and (label in words or "".join(re.split(r"[^a-z0-9]+", (vendor or "").lower())) == label)


def attach_links(r, official, vendor_key="vendor", price_key="price_usd"):
    srcs = r.get("sources") or []
    vendor = r.get(vendor_key)
    pi = (r.get("field_src") or {}).get(price_key)
    price_url = srcs[pi]["url"] if isinstance(pi, int) and 0 <= pi < len(srcs) else None
    seen, product, maker_buy, dist, docs = set(), None, [], [], []
    for s in srcs:
        u = s.get("url")
        if not u or u in seen:
            continue
        seen.add(u)
        h, kind, own = host(u), s.get("kind"), is_official(vendor, host(u), official)
        is_doc = bool(DOC.search(u))
        item = {"url": u, "host": h}
        if u == price_url and r.get(price_key):
            item["usd"] = r[price_key]
        if own and not is_doc and product is None and kind in ("store", "datasheet"):
            product = u
        if is_doc or kind in ("manual", "datasheet") and not (kind == "store" or SHOP_HINT.search(h)):
            docs.append(item)
        elif NO_SHOP.search(h) and not own:
            docs.append(item)
        elif own:
            maker_buy.append(item) if kind == "store" else docs.append(item)
        elif kind == "store" or SHOP_HINT.search(h):
            dist.append(item)
        else:
            docs.append(item)
    pkind = "maker" if product else None
    if product is None and maker_buy:
        product, pkind = maker_buy[0]["url"], "maker"
    if product is None:  # fall back: the maker's own document, then a distributor listing
        chart = {(c.get("url") or "") for c in r.get("ts_curve") or []}   # a page read for its chart alone does not outrank a shop's product page
        own_doc = next((d["url"] for d in docs if is_official(vendor, d["host"], official) and not (dist and d["url"] in chart)), None)
        if own_doc:
            product, pkind = own_doc, "maker_doc"
        elif dist:
            product, pkind = dist[0]["url"], "distributor"
        elif [d for d in docs if not BANK.search(d["host"])]:
            product, pkind = next(d["url"] for d in docs if not BANK.search(d["host"])), "doc"
    r["links"] = {"product": product, "product_kind": pkind, "maker_buy": maker_buy, "distributors": dist, "docs": docs}

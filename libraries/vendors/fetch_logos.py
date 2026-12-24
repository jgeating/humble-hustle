#!/usr/bin/env python3
"""Company logos for the vendor list (owner, 2026-12-21: pictures are a key target, "vendors (e.g. logo)").

    python3 libraries/vendors/fetch_logos.py [--max N] [--workers 6] [--retry]

One visit per company site: robots.txt, the home page, then the square icon the company made for phones (apple-touch-icon), else a
large favicon, else the logo named in its structured data or header. Saved once as logos/<vendor id>.webp, 96 px high at most, or .svg when the company offers only that; what happened
is in logos.json ({id: {"file", "src", "bg"} or {"why"}}), so a second run only visits sites never tried. A refusal is final: no retry with
another client. The same picture on several unrelated companies is a web shop's stock icon, not a logo: dropped. build_vendors.py puts
`logo` on the record. Best-known companies first.
"""
import argparse
import collections
import concurrent.futures as cf
import datetime as dt
import hashlib
import io
import json
import re
import urllib.parse as up
import urllib.robotparser as rp
from html import unescape
from pathlib import Path

import requests
from PIL import Image, ImageChops

HERE = Path(__file__).resolve().parent
OUT, LOG = HERE / "logos", HERE / "logos.json"
UA = {"User-Agent": "Mozilla/5.0 (compatible; parts-library-logo-fetch/1.0)", "Accept-Language": "en"}
SIDE, SMALLEST, MOST = 96, 44, 3_000_000
# a company's page on someone else's platform shows the platform's icon
PLATFORM = re.compile(r"(^|\.)(alibaba|aliexpress|made-in-china|globalsources|1688|taobao|tmall|jd|amazon|ebay|etsy|github|gitlab|facebook|linkedin|youtube|"
                      r"instagram|x|twitter|google|wikipedia|indiamart|thomasnet|directindustry|tindie|crowdsupply|kickstarter|indiegogo|hackaday|notion|carrd|wixsite|"
                      r"wordpress|blogspot|weebly|myshopify|exporthub|ecplaza|tradekorea)\.", re.I)
# pictures called "logo" that belong to someone else: payment, search, review, cookie and social services
OTHERS = re.compile(r"algolia|paypal|visa|mastercard|amex|stripe|klarna|affirm|trustpilot|google|facebook|linkedin|youtube|wechat|whatsapp|shopify|onetrust|cookiebot|"
                    r"cookieyes|usercentrics|norton|mcafee|dhl|ups[-_.]|fedex|iso[-_]?9001|tuv|footer|partner|client|customer|award|certif", re.I)
REJECT = HERE / "logo_rejects.json"   # {"<vendor id>": "why"}: seen and found wrong; never fetched again
Image.MAX_IMAGE_PIXELS = 40_000_000


def get(url, limit=MOST):
    r = requests.get(url, headers=UA, timeout=15, stream=True)
    b = b""
    for c in r.iter_content(65536):
        b += c
        if len(b) > limit:
            break
    r.close()
    return r.status_code, r.url, b


def attrs(tag):
    return {k.lower(): unescape(v1 or v2 or v3) for k, v1, v2, v3 in re.findall(r"""([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))""", tag)}


def candidates(html):
    """(rank, url) best first: phone icons by size, large favicons, the logo in structured data, a header picture called logo."""
    out = []
    for t in re.findall(r"<link\b[^>]*>", html, re.I):
        a = attrs(t)
        rel, href = a.get("rel", "").lower(), a.get("href", "")
        if not href:
            continue
        if ".svg" in href.lower():
            if "icon" in rel.split():
                out.append((2, 2, href))
            continue
        m = re.search(r"(\d+)x\d+", a.get("sizes", "") + " " + href)
        n = int(m[1]) if m else 0
        if "apple-touch-icon" in rel:
            out.append((0, -min(n or 120, 400), href))
        elif "icon" in rel.split() and (n >= 64 or not n):
            out.append((1 if n else 3, -min(n, 400), href))
    for m in re.findall(r'"logo"\s*:\s*(?:\{[^{}]*?"url"\s*:\s*)?"(https?:[^"]+?\.(?:png|jpe?g|webp|svg)[^"]*)"', html[:600_000]):
        out.append((2, 0, m.replace("\\/", "/")))
    for t in re.findall(r"<img\b[^>]*>", html[:120_000], re.I):
        a = attrs(t)
        src = a.get("src") or a.get("data-src") or ""
        if src and not src.startswith("data:") and re.search(r"logo", " ".join((src, a.get("alt", ""), a.get("class", ""), a.get("id", ""))), re.I):
            out.append((2, 1, src))
            break
    seen, best = set(), []
    for _, _, u in sorted(out):
        if u not in seen:
            seen.add(u)
            best.append(u)
    return [u for u in best if not OTHERS.search(u.rsplit("/", 1)[-1])][:6]


def vector(b):
    """An SVG kept as it is, if small and self-contained (nothing that runs or loads); white-only artwork gets a dark tile."""
    t = b.decode("utf-8", "replace")
    if len(b) > 30_000 or "<svg" not in t[:3000].lower() or re.search(r"<script|<foreignobject|<image|<iframe|\bon\w+\s*=|javascript:|@import|<!entity|(?:href|src)\s*=\s*[\"'](?!#)|url\(\s*[\"']?(?!#)", t, re.I):
        return None
    m = re.search(r"viewBox\s*=\s*[\"']\s*[-\d.]+[\s,]+[-\d.]+[\s,]+([\d.]+)[\s,]+([\d.]+)", t)
    if not m or max(float(m[1]), float(m[2])) / max(0.1, min(float(m[1]), float(m[2]))) > 9:
        return None
    inks = {c.lower() for c in re.findall(r"(?:fill|stroke|stop-color)\s*[:=]\s*[\"']?\s*(#[0-9a-f]{3,8}|white|black|rgb\([^)]*\))", t, re.I)}
    white = {"#fff", "#ffffff", "white", "#ffffffff"}
    if "currentcolor" in t.lower() and not inks - white:
        return None
    dark = any(sum(int(h[1:][i] * 2 if len(h) in (4, 5) else h[1 + 2 * i:3 + 2 * i], 16) for i in range(3)) < 240 for h in inks if h.startswith("#")) or "black" in inks
    return b, "dark" if inks & white and not dark else None


def picture(b):
    im = Image.open(io.BytesIO(b))
    im.load()
    im = im.convert("RGBA")
    box = im.getchannel("A").point(lambda v: 255 if v > 8 else 0).getbbox()
    if not box:
        return None
    im = im.crop(box)
    c = im.getpixel((0, 0))   # a logo adrift in a plain square: the margin goes, a small one stays
    if c[3] > 250 and all(im.getpixel(p) == c for p in ((im.size[0] - 1, 0), (0, im.size[1] - 1), (im.size[0] - 1, im.size[1] - 1))):
        art = ImageChops.difference(im.convert("RGB"), Image.new("RGB", im.size, c[:3])).convert("L").point(lambda v: 255 if v > 18 else 0).getbbox()
        if art and (art[3] - art[1]) < 0.45 * im.size[1] and min(c[:3]) > 235:
            m = im.size[1] // 40
            im = im.crop((max(0, art[0] - m), max(0, art[1] - m), min(im.size[0], art[2] + m), min(im.size[1], art[3] + m)))
    if max(im.size) < SMALLEST or max(im.size) / max(1, min(im.size)) > 9:
        return None
    im.thumbnail((SIDE * 2 if im.size[0] > 2 * im.size[1] else SIDE, SIDE), Image.LANCZOS)
    px = [p for p in im.get_flattened_data() if p[3] > 60]
    lum = [0.3 * r + 0.59 * g + 0.11 * b for r, g, b, _ in px]
    white, black = (sum(t(v) for v in lum) / max(1, len(lum)) for t in (lambda v: v > 225, lambda v: v < 80))
    clear = len(px) < 0.97 * im.size[0] * im.size[1]
    if not clear and max(max(c) - min(c) for c in zip(*[p[:3] for p in px])) < 12:
        return None   # one flat colour
    buf = io.BytesIO()
    im.save(buf, "WEBP", quality=82, method=6)
    return buf.getvalue(), ("dark" if clear and white > 0.12 and black < 0.12 else None)


def one(v):
    url = v["website"] if "//" in v["website"] else "https://" + v["website"]
    p = up.urlsplit(url)
    if PLATFORM.search("." + p.netloc) and p.path.strip("/") or PLATFORM.search("." + p.netloc) and p.netloc.count(".") > 1 and not p.netloc.startswith("www."):
        return {"why": "its page is on someone else's platform"}
    home = f"{p.scheme}://{p.netloc}/"
    try:
        s, _, b = get(home + "robots.txt", 200_000)
        if s == 200 and b"<html" not in b[:500].lower():
            r = rp.RobotFileParser()
            r.parse(b.decode("utf-8", "replace").splitlines())
            if not r.can_fetch("parts-library-logo-fetch", home):
                return {"why": "robots.txt asks not to"}
        s, at, b = get(home)
        if s != 200:
            return {"why": f"the site answered {s}"}
        for c in candidates(b.decode("utf-8", "replace")) + ["/apple-touch-icon.png", "/favicon.ico"]:
            u = up.urljoin(at, c)
            if not u.startswith("http"):
                continue
            try:
                s, _, i = get(u)
                svg = b"<svg" in i[:3000].lower()
                got = (vector(i) if svg else picture(i)) if s == 200 else None
            except Exception:   # not a picture, or a broken one
                got = None
            if got:
                return {"src": u, "bg": got[1], "_b": got[0], "_x": "svg" if svg else "webp"}
        return {"why": "no usable picture"}
    except requests.RequestException as e:
        return {"why": "the site did not answer (" + type(e).__name__ + ")"}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--max", type=int, default=2000)
    ap.add_argument("--workers", type=int, default=6)
    a = ap.parse_args()
    vs = json.loads((HERE / "data/vendors.json").read_text())["vendors"]
    log = json.loads(LOG.read_text()) if LOG.exists() else {}
    for i, why in (json.loads(REJECT.read_text()) if REJECT.exists() else {}).items():
        if "file" in log.get(i, {}):
            (HERE / log[i]["file"]).unlink(missing_ok=True)
        log[i] = {"why": why, "date": dt.date.today().isoformat()}
    todo = sorted((v for v in vs if v.get("website") and not v.get("hidden") and v["id"] not in log), key=lambda v: -(v.get("fame") or 0))[:a.max]
    OUT.mkdir(exist_ok=True)
    today, n = dt.date.today().isoformat(), 0
    with cf.ThreadPoolExecutor(a.workers) as ex:
        for v, r in zip(todo, ex.map(one, todo)):
            b, x_ = r.pop("_b", None), r.pop("_x", "webp")
            if b:
                (OUT / f"{v['id']}.{x_}").write_bytes(b)
                r["file"], r["sha"] = f"logos/{v['id']}.{x_}", hashlib.sha256(b).hexdigest()[:16]
            log[v["id"]] = {k: x for k, x in {**r, "date": today}.items() if x}
            n += 1
            if n % 25 == 0:
                LOG.write_text(json.dumps(log, indent=0, ensure_ascii=False, sort_keys=True))
    site = {v["id"]: ".".join(up.urlsplit(v["website"] if "//" in v["website"] else "//" + v["website"]).netloc.split(".")[-2:]) for v in vs if v.get("website")}
    by = collections.defaultdict(list)
    for i, r in log.items():
        if r.get("sha"):
            by[r["sha"]].append(i)
    for ids in by.values():
        if len({site.get(i) for i in ids}) > 2:
            for i in ids:
                (HERE / log[i]["file"]).unlink(missing_ok=True)
                log[i] = {"why": "a stock icon many sites share", "date": today}
    LOG.write_text(json.dumps(log, indent=0, ensure_ascii=False, sort_keys=True))
    ok = sum("file" in r for r in log.values())
    print(f"{ok} logos of {len(log)} sites tried;", collections.Counter(re.sub(r" \(.*|\d+", "", r["why"]) for r in log.values() if "why" in r).most_common())


if __name__ == "__main__":
    main()

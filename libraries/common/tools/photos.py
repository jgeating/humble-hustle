#!/usr/bin/env python3
"""More and larger product photos: every product picture a record's own pages declare, at full size.

    python3 common/tools/photos.py --lib arms [--limit 300]
    python3 common/tools/photos.py --lib actuators

Owner 2026-12-16: show more product photos, high resolution above all; a click opens one large. No model is used.
For each record, its product page (links.product, else store/catalog sources) is read once and the pictures it
declares as the product's are taken: schema.org Product "image" entries, og:image / twitter:image, and gallery
images from srcset at 800 px wide or more (only when the page declares none: those are guesses). Logos, icons and banners are dropped, and so is any picture that more
than 6 pages of one site share (a site banner). Each picture's size is read from its first bytes. Pictures under
500 px on the long side, and banners wider than 2.2:1, are dropped. Up to 8 per record, declared ones first.

Writes <lib>/data/photos.json = {"built", "by_id": {id: [{"url", "page", "w", "h"}]}}; then --localize keeps the best 2-3
per record (KEEP) as <lib>/photos/<sha16>.webp (1000 px, q75; a saved photo is never re-encoded) with src, w, h, credit, page, orig. The build puts them on the
record as "photos" (detail shards); readers never fetch from maker sites.
Run with .venv-cad (requests, Pillow). One request at a time per host.
"""
import argparse
import concurrent.futures as cf
import datetime
import html
import io
import json
import os
import re
import subprocess
import sys
import time
from urllib.parse import urljoin, urlparse

import requests
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
LIBS = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, LIBS)
from common.images import UA, META, CONTENT, BAD  # noqa: E402

DATA = {"actuators": ("actuators/data/actuators.json", "actuators"), "arms": ("arms/data/arms.json", "arms"),
        "fans": ("fans/data/fans.json", "fans"), "extrusions": ("extrusions/data/extrusions.json", "profiles"),
        "gearboxes": ("gearboxes/data/gearboxes.json", "gearboxes"),
        "linear_transmissions": ("linear_transmissions/data/linear_transmissions.json", "linear_transmissions"),
        "robots": ("robots/data/robots.json", "robots"), "encoders": ("encoders/data/encoders.json", "encoders"), "flying": ("flying/data/flying.json", "flying"), "gears": ("gears/data/gears.json", "gears"), "bearings": ("bearings/data/bearings.json", "bearings"), "hub_motors": ("hub_motors/data/hub_motors.json", "hub_motors"), "controllers": ("controllers/data/controllers.json", "controllers"), "tires": ("tires/data/tires.json", "tires"), "printers": ("printers/data/printers.json", "printers"),
        "grippers": ("grippers/data/grippers.json", "grippers"), "collectors": ("collectors/data/collectors.json", "collectors")}
PAGE_KINDS = {"store", "official", "manufacturer", "maker_page", "storefront", "product", "catalog", None, ""}
LDJSON = re.compile(r'<script[^>]+application/ld\+json[^>]*>(.*?)</script>', re.I | re.S)
ZOOM = re.compile(r'data-(?:large_image|zoom-image|zoom|full|large|original)=["\']([^"\']+)["\']', re.I)
SRCSET = re.compile(r'srcset=["\']([^"\']+)["\']', re.I)
IMGEXT = re.compile(r"\.(jpe?g|png|webp)(\?|$)", re.I)
WORKERS = int(os.environ.get("PHOTO_WORKERS", "1"))  # hosts fetched at once while saving photos
MIN_LONG, MAX_N, LONG, Q = 500, 8, 1000, 75   # site budget (site manager 2026-12-23): all photos under PHOTO_MB in common/pipeline.py
KEEP = {"arms": 3, "actuators": 2, "motors": 2, "fans": 2, "extrusions": 2, "gearboxes": 2, "linear_transmissions": 2, "robots": 4, "grippers": 3, "collectors": 3, "encoders": 2, "flying": 2, "gears": 1, "bearings": 1, "tires": 3, "hub_motors": 3, "controllers": 1, "printers": 3}


def pages(r):
    lk = r.get("links") if isinstance(r.get("links"), dict) else {}
    out = [lk.get("product")] if lk.get("product") else []
    out += [s["url"] for s in r.get("sources") or [] if isinstance(s, dict) and s.get("url")
            and s.get("kind") in PAGE_KINDS and not re.search(r"\.(pdf|zip|step|stp)(\?|$)", s["url"], re.I)]
    seen, res = set(), []
    for u in out:
        if u not in seen:
            seen.add(u)
            res.append(u)
    return res[:2]


def _ld_images(obj, out):
    if isinstance(obj, list):
        for o in obj:
            _ld_images(o, out)
    elif isinstance(obj, dict):
        t = obj.get("@type")
        if (t == "Product" or (isinstance(t, list) and "Product" in t)) and obj.get("image"):
            im = obj["image"]
            for i in im if isinstance(im, list) else [im]:
                out.append(i.get("url") if isinstance(i, dict) else i)
        for v in obj.values():
            if isinstance(v, (list, dict)):
                _ld_images(v, out)


def page_images(url):
    try:
        r = requests.get(url, headers=UA, timeout=15)
    except requests.RequestException:
        return []
    if r.status_code != 200 or "html" not in r.headers.get("content-type", ""):
        return []
    t = r.text[:1_500_000]
    found = []   # (url, rank): 0 schema.org Product, 1 Shopify product list, 2 og/twitter, 3 zoom gallery, 4 srcset
    ld = []
    for m in LDJSON.finditer(t):
        try:
            _ld_images(json.loads(html.unescape(m.group(1).strip())), ld)
        except ValueError:
            pass
    found += [(f, 0) for f in ld]
    if "/products/" in urlparse(url).path:   # Shopify: the product's own picture list, full size
        try:
            j = requests.get(url.split("?")[0].rstrip("/") + ".js", headers=UA, timeout=15).json()
            found += [("https:" + i if i.startswith("//") else i, 1) for i in j.get("images") or [] if isinstance(i, str)]
        except (requests.RequestException, ValueError, AttributeError):
            pass
    for m in META.finditer(t):
        c = CONTENT.search(m.group(0))
        if c:
            found.append((c.group(1), 2))
    for m in ZOOM.finditer(t):
        if IMGEXT.search(m.group(1)):
            found.append((m.group(1), 3))
    if found:   # any large picture on the page is a guess (related products, banners): only when nothing is declared
        return _clean(url, found)
    for m in SRCSET.finditer(t):
        best = None
        for part in m.group(1).split(","):
            bits = part.strip().split()
            if len(bits) == 2 and bits[1].endswith("w") and bits[1][:-1].isdigit() and int(bits[1][:-1]) >= 800:
                if not best or int(bits[1][:-1]) > best[1]:
                    best = (bits[0], int(bits[1][:-1]))
        if best:
            found.append((best[0], 4))
    return _clean(url, found)


def _clean(url, found):
    out, seen = [], set()
    for f, rank in found:
        if not isinstance(f, str) or not f.strip():
            continue
        u = urljoin(url, html.unescape(f.strip()))
        if u.startswith("//"):
            u = "https:" + u
        if u.startswith("http") and not BAD.search(u.rsplit("/", 1)[-1]) and u not in seen:
            seen.add(u)
            out.append((u, rank))
    return out


def size_of(u):
    try:
        with requests.get(u, headers=UA, timeout=15, stream=True) as r:
            if r.status_code != 200 or not r.headers.get("content-type", "").startswith("image"):
                return None
            buf = b""
            for chunk in r.iter_content(16384):
                buf += chunk
                try:
                    return Image.open(io.BytesIO(buf)).size
                except Exception:  # noqa: BLE001  header not complete yet
                    if len(buf) > 2_000_000:
                        return None
    except requests.RequestException:
        return None
    return None


def credit(page):
    host = urlparse(page or "").netloc.replace("www.", "")
    return f"{host} product page" if host else None


def fetch(url):
    """The file's bytes. A site that leaves a certificate out of its chain (elmomc.cn) fails in requests; curl still checks the
    certificate, with the system's own list."""
    try:
        return requests.get(url, headers=UA, timeout=30).content
    except requests.exceptions.SSLError:
        return subprocess.run(["curl", "-sSfL", "-m", "30", "-A", UA["User-Agent"], "--proto", "=https", "--", url],
                              capture_output=True, check=True).stdout


def localize(lib, by_id):
    """Each record's best KEEP[lib] photos as <lib>/photos/<sha16>.webp, LONG px on the long side, webp quality Q
    (site manager, 2026-12-16: readers never fetch from maker sites). Entries get src, w, h, credit, page, orig."""
    import hashlib
    d = os.path.join(LIBS, lib, "photos")
    os.makedirs(d, exist_ok=True)
    same = {}                    # one picture serves many records (a family photo): fetched once per URL
    for v in by_id.values():
        for ph in v[:KEEP[lib]]:
            if not ph.get("src"):
                same.setdefault(ph["url"], []).append(ph)
    jobs = {}
    for u, phs in same.items():
        jobs.setdefault(urlparse(u).netloc, []).append(phs)

    def run(items):
        for i, phs in enumerate(items):
            if i:
                time.sleep(0.5)
            try:
                im = Image.open(io.BytesIO(fetch(phs[0]["url"])))
                im.load()
            except Exception:  # noqa: BLE001  a failed picture is skipped
                continue
            if im.mode not in ("RGB", "RGBA"):
                im = im.convert("RGBA" if "A" in im.getbands() or im.mode == "P" else "RGB")
            im.thumbnail((LONG, LONG), Image.LANCZOS)
            buf = io.BytesIO()
            im.save(buf, "WEBP", quality=Q, method=6)
            b = buf.getvalue()
            name = hashlib.sha256(b).hexdigest()[:16] + ".webp"
            open(os.path.join(d, name), "wb").write(b)
            for ph in phs:
                ph.update({"src": f"photos/{name}", "w": im.size[0], "h": im.size[1], "credit": credit(ph.get("page")),
                           "orig": ph.pop("url")})

    with cf.ThreadPoolExecutor(WORKERS) as ex:  # 1 keeps the Mac under its guard (one job > 150 % CPU is paused)
        list(ex.map(run, jobs.values()))
    for rid in list(by_id):
        by_id[rid] = [p for p in by_id[rid][:KEEP[lib]] if p.get("src")]
        if not by_id[rid]:
            del by_id[rid]
    used = {p["src"].split("/")[-1] for v in by_id.values() for p in v}
    for f in os.listdir(d):
        if f not in used:
            os.remove(os.path.join(d, f))


def rejects(lib):
    """Image URLs checked by eye and rejected (site banners, logos): <lib>/image_rejects.txt, one per line.
    "<record id> <url>" refuses it for that record only (a seller's picture of another model)."""
    f = os.path.join(LIBS, lib, "image_rejects.txt")
    return {l.strip() for l in open(f, encoding="utf-8") if l.strip() and not l.startswith("#")} if os.path.exists(f) else set()


def purge(by_id, rej):
    """Drop rejected photos already saved; a record left with none loses its entry. Returns how many went."""
    n = 0
    for rid in list(by_id):
        keep = [p for p in by_id[rid] if not {u := p.get("orig") or p.get("url"), f"{rid} {u}"} & rej]
        n += len(by_id[rid]) - len(keep)
        if keep:
            by_id[rid] = keep
        else:
            del by_id[rid]
    return n


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--lib", required=True, choices=sorted(DATA))
    ap.add_argument("--limit", type=int, default=0)
    ap.add_argument("--localize", action="store_true", help="only copy the found photos into <lib>/photos/")
    ap.add_argument("--from-images", action="store_true",
                    help="take the image URLs the drops already carry (r['images'][].url) for records with no photos yet, then --localize")
    a = ap.parse_args()
    f, k = DATA[a.lib]
    rows = json.load(open(os.path.join(LIBS, f), encoding="utf-8"))[k]
    more = os.path.join(LIBS, a.lib, "data", "motor_images.json")   # the 1:1 records the actuator build moves to the motor page
    if a.from_images and os.path.exists(more):
        rows = rows + json.load(open(more, encoding="utf-8"))
    outp = os.path.join(LIBS, a.lib, "data", "photos.json")
    old = json.load(open(outp))["by_id"] if os.path.exists(outp) else {}
    rej = rejects(a.lib)
    if purge(old, rej):
        print("dropped rejected photos (image_rejects.txt)")
    if a.from_images:  # the sweeps already read the maker's product image off its page (grippers, collectors)
        for r in rows:
            ims = [i for i in r.get("images") or [] if isinstance(i, dict) and i.get("url", "").startswith("http")
                   and not {i["url"], f"{r['id']} {i['url']}"} & rej]
            if r["id"] not in old and ims:
                old[r["id"]] = [{"url": i["url"], "page": i.get("page"), "w": None, "h": None, "via": 0} for i in ims[:MAX_N]]
        a.localize = True
    if a.localize:
        localize(a.lib, old)
        json.dump({"built": datetime.date.today().isoformat(), "by_id": old}, open(outp, "w"), ensure_ascii=False, indent=0)
        print(f"{len(old)} records, {sum(len(v) for v in old.values())} photos saved")
        return 0
    todo = [r for r in rows if r["id"] not in old and pages(r)][: a.limit or None]   # run --localize after
    page_of = {r["id"]: pages(r) for r in todo}
    allp = sorted({p for ps in page_of.values() for p in ps})
    by_host = {}
    for p in allp:
        by_host.setdefault(urlparse(p).netloc, []).append(p)
    found = {}

    def run(ps):
        res = {}
        for i, p in enumerate(ps):
            if i:
                time.sleep(1.0)
            res[p] = page_images(p)
        return res

    with cf.ThreadPoolExecutor(12) as ex:
        for res in ex.map(run, by_host.values()):
            found.update(res)
    share = {}
    for p, ims in found.items():
        for u in ims:
            share.setdefault((urlparse(p).netloc, u[0]), set()).add(p)
    want = {}
    for rid, ps in page_of.items():
        lst = [(u, p, rk) for p in ps for u, rk in found.get(p, []) if len(share[(urlparse(p).netloc, u)]) <= 6 and u not in rej]
        seen, keep = set(), []
        for u, p, rk in sorted(lst, key=lambda x: x[2]):
            if u not in seen:
                seen.add(u)
                keep.append((u, p, rk))
        if keep:
            want[rid] = keep[:16]
    urls = sorted({u for v in want.values() for u, _, _ in v})
    sizes = {}
    by_host = {}
    for u in urls:
        by_host.setdefault(urlparse(u).netloc, []).append(u)

    def run_sz(us):
        return {u: size_of(u) for u in us}

    with cf.ThreadPoolExecutor(12) as ex:
        for res in ex.map(run_sz, by_host.values()):
            sizes.update(res)
    n = 0
    for rid, v in want.items():
        ph = [{"url": u, "page": p, "w": sizes[u][0], "h": sizes[u][1], "via": rk} for u, p, rk in v
              if sizes.get(u) and max(sizes[u]) >= MIN_LONG and 0.4 <= sizes[u][0] / sizes[u][1] <= 2.2]  # no banners
        ph.sort(key=lambda x: (x["via"], -x["w"] * x["h"]))   # declared product pictures first, then the largest
        if ph:
            old[rid] = ph[:MAX_N]
            n += 1
    os.makedirs(os.path.dirname(outp), exist_ok=True)
    json.dump({"built": datetime.date.today().isoformat(), "by_id": old}, open(outp, "w"), ensure_ascii=False, indent=0)
    print(f"{len(todo)} records, {len(allp)} pages, {len(urls)} candidate pictures; {n} records got photos; "
          f"{sum(len(v) for v in old.values())} photos in all")
    return 0


if __name__ == "__main__":
    sys.exit(main())

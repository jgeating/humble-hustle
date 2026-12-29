"""Put a library's photos on photos.humblehustle.dev, so they take no room on the site itself.

    python3 libraries/common/tools/photos_host.py tires            # upload, check every photo, write tires/photos_hosted.txt
    python3 libraries/common/tools/photos_host.py tires --check    # only check that every listed photo answers

GitHub Pages stops at 1 GB. Each library's photos/ is served by its own small Cloudflare Worker (files only, no code; free, at most
20,000 files each) at https://photos.humblehustle.dev/<library>/<name>.webp. The site build reads photos_hosted.txt: a photo on the
list is left out of the site and its address is written into the pages' data; a photo not on it still ships with the site. So run this
after adding photos, and commit the list with them. A name is the picture's own hash, so a file never changes under its address.
Photos taken out of photos/ go from the address at the next upload. Needs `npx wrangler login` once on the machine.
"""
import argparse
import concurrent.futures as cf
import os
import shutil
import subprocess
import sys
import tempfile
import time
import urllib.request

LIBS = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
HOST = "photos.humblehustle.dev"
MAX_FILES = 19_000                                             # the free plan takes 20,000 files in one Worker


def deploy(name, files, routes):
    """files: {path under the address: file on disk}"""
    with tempfile.TemporaryDirectory() as t:
        for rel, src in files.items():
            dst = os.path.join(t, "out", rel)
            os.makedirs(os.path.dirname(dst), exist_ok=True)
            shutil.copyfile(src, dst)
        with open(os.path.join(t, "out", "_headers"), "w") as f:
            f.write("/*.webp\n  Cache-Control: public, max-age=31536000, immutable\n  Access-Control-Allow-Origin: *\n  X-Content-Type-Options: nosniff\n")
        with open(os.path.join(t, "wrangler.toml"), "w") as f:
            f.write(f'name = "{name}"\ncompatibility_date = "2026-12-01"\nworkers_dev = false\npreview_urls = false\n{routes}\n[assets]\ndirectory = "out"\nhtml_handling = "none"\n')
        subprocess.run(["npx", "--yes", "wrangler", "deploy"], cwd=t, check=True)


def size_there(lib, name):
    req = urllib.request.Request(f"https://{HOST}/{lib}/{name}", method="GET", headers={"User-Agent": "humble-hustle-photo-check"})
    for _ in range(4):
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                return len(r.read()) if r.headers.get("Content-Type") == "image/webp" else -1
        except OSError:                                        # a new upload can take a few seconds to answer everywhere
            time.sleep(3)
    return -1


def missing(lib, names):
    d = os.path.join(LIBS, lib, "photos")
    with cf.ThreadPoolExecutor(16) as ex:
        sizes = ex.map(lambda n: size_there(lib, n), names)
        return [n for n, s in zip(names, sizes) if s != os.path.getsize(os.path.join(d, n))]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("lib")
    ap.add_argument("--check", action="store_true")
    a = ap.parse_args()
    d, listing = os.path.join(LIBS, a.lib, "photos"), os.path.join(LIBS, a.lib, "photos_hosted.txt")
    if a.check:
        names = open(listing).read().split()
    else:
        names = sorted(n for n in os.listdir(d) if n.endswith(".webp"))
        if len(names) > MAX_FILES:
            sys.exit(f"{len(names)} photos: more than one Worker holds; split the library first")
        deploy(f"hh-photos-{a.lib.replace('_', '-')}", {f"{a.lib}/{n}": os.path.join(d, n) for n in names},
               f'[[routes]]\npattern = "{HOST}/{a.lib}/*"\nzone_name = "humblehustle.dev"\n')
    bad = missing(a.lib, names)
    if bad:
        sys.exit(f"{len(bad)} of {len(names)} photos do not answer with the right size, e.g. {bad[:3]}; the list was not changed")
    if not a.check:
        with open(listing, "w") as f:
            f.write("\n".join(names) + "\n")
    print(f"{a.lib}: all {len(names)} photos are at https://{HOST}/{a.lib}/")


if __name__ == "__main__":
    main()

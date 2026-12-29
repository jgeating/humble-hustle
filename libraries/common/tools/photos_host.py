"""Put a library's photos on photos.humblehustle.dev, so they take no room on the site itself.

    python3 libraries/common/tools/photos_host.py tires            # upload, check every photo, write tires/photos_hosted.txt
    python3 libraries/common/tools/photos_host.py tires --check    # only check that every listed photo answers

GitHub Pages stops at 1 GB. Each library's photos/ is served by its own small Cloudflare Worker (files only, no code; free, at most
20,000 files each) at https://photos.humblehustle.dev/<library>/<name>.webp. The site build reads photos_hosted.txt: a photo on the
list is left out of the site and its address is written into the pages' data; a photo not on it still ships with the site. So run this
after adding photos, and commit the list with them. A name is the picture's own hash, so a file never changes under its address.
Nothing is taken down by an upload: the address keeps its own list (index.txt), and a photo that is there but not in this checkout is
carried over, so an old checkout, or a rollback of the site, breaks no picture. To take removed photos down (a wrong picture, say), run
with --prune from an up-to-date checkout once the release without them is live. Needs `npx wrangler login` once on the machine.
"""
import argparse
import concurrent.futures as cf
import os
import re
import shutil
import subprocess
import sys
import tempfile
import time
import urllib.error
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


def get(lib, name):
    """The file's bytes; None when the address says it has no such file. Any other trouble stops the run."""
    req = urllib.request.Request(f"https://{HOST}/{lib}/{name}", headers={"User-Agent": "humble-hustle-photo-check"})
    for i in range(4):
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                return r.read()
        except OSError as e:                                   # a new upload can take a few seconds to answer everywhere
            err = e
            if i < 3:
                time.sleep(3)
    if isinstance(err, urllib.error.HTTPError) and err.code == 404:
        return None
    sys.exit(f"{HOST}/{lib}/{name}: {err}")


def wrong(lib, names):
    """The names that do not answer with this checkout's bytes (or, for one not in this checkout, with any)."""
    def ok(n):
        b, f = get(lib, n), os.path.join(LIBS, lib, "photos", n)
        return bool(b) and (not os.path.exists(f) or b == open(f, "rb").read())
    with cf.ThreadPoolExecutor(16) as ex:
        return [n for n, good in zip(names, ex.map(ok, names)) if not good]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("lib")
    ap.add_argument("--check", action="store_true", help="only check that every listed photo answers")
    ap.add_argument("--first", action="store_true", help="the library's first upload: nothing is there yet")
    ap.add_argument("--prune", action="store_true", help="take down photos that are no longer in photos/")
    a = ap.parse_args()
    d, listing = os.path.join(LIBS, a.lib, "photos"), os.path.join(LIBS, a.lib, "photos_hosted.txt")
    if a.check:
        names = open(listing).read().split()
    else:
        here = {n for n in os.listdir(d) if re.fullmatch(r"[0-9a-f]+\.webp", n)}
        there = get(a.lib, "index.txt")
        if there is None and not a.first:
            sys.exit(f"{HOST}/{a.lib}/ has no list of its photos: add --first if this library was never uploaded")
        gone = sorted(set((there or b"").decode().split()) - here)
        print(f"{a.lib}: {len(here)} photos here; {len(gone)} at the address but not here: {'taking them down' if a.prune else 'keeping them'}")
        names = sorted(here if a.prune else here | set(gone))
        if len(names) > MAX_FILES:
            sys.exit(f"{len(names)} photos: more than one Worker holds; run --prune, or split the library")
        with tempfile.TemporaryDirectory() as t:
            files = {f"{a.lib}/{n}": os.path.join(d, n) for n in here}
            for n in [] if a.prune else gone:
                b = get(a.lib, n)
                if b is None:
                    sys.exit(f"{n} is on the address's list but does not answer")
                files[f"{a.lib}/{n}"] = os.path.join(t, n)
                with open(os.path.join(t, n), "wb") as f:
                    f.write(b)
            files[f"{a.lib}/index.txt"] = os.path.join(t, "index.txt")
            with open(os.path.join(t, "index.txt"), "w") as f:
                f.write("\n".join(names) + "\n")
            deploy(f"hh-photos-{a.lib.replace('_', '-')}", files, f'[[routes]]\npattern = "{HOST}/{a.lib}/*"\nzone_name = "humblehustle.dev"\n')
    bad = wrong(a.lib, names)
    if bad:                                                    # right after an upload a few can still answer 404
        time.sleep(20)
        bad = wrong(a.lib, bad)
    if bad:
        sys.exit(f"{len(bad)} of {len(names)} photos do not answer as they should, e.g. {bad[:3]}; the list was not changed")
    if not a.check:
        with open(listing, "w") as f:
            f.write("\n".join(names) + "\n")
    print(f"{a.lib}: all {len(names)} photos are at https://{HOST}/{a.lib}/")


if __name__ == "__main__":
    main()

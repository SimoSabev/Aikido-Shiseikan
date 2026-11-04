"""Packages one concept as a standalone site folder and zip: index.html with asset paths rewritten
from ../assets/ to assets/, plus only the assets the page references.
Usage: python docs/concepts-v2/tools/package-site.py <NN-slug> <out-name>
Output: docs/concepts-v2/dist/<out-name>/ and docs/concepts-v2/dist/<out-name>.zip
"""
import os
import re
import shutil
import sys
import zipfile

W = "docs/concepts-v2"
slug, name = sys.argv[1], sys.argv[2]
src = f"{W}/concepts/{slug}.html"
out = f"{W}/dist/{name}"
if os.path.isdir(out):
    shutil.rmtree(out)
os.makedirs(out)

html = open(src, encoding="utf-8").read()
refs = sorted(set(re.findall(r"\.\./assets/([A-Za-z0-9_./-]+\.(?:webp|png|jpg|svg))", html)))
missing = [r for r in refs if not os.path.isfile(f"{W}/assets/{r}")]
if missing:
    sys.exit(f"missing assets: {missing}")
for r in refs:
    os.makedirs(os.path.dirname(f"{out}/assets/{r}"), exist_ok=True)
    shutil.copy2(f"{W}/assets/{r}", f"{out}/assets/{r}")
html = html.replace("../assets/", "assets/")
open(f"{out}/index.html", "w", encoding="utf-8", newline="\n").write(html)

zpath = f"{W}/dist/{name}.zip"
with zipfile.ZipFile(zpath, "w", zipfile.ZIP_DEFLATED) as z:
    for root, _, files in os.walk(out):
        for f in files:
            p = os.path.join(root, f)
            z.write(p, os.path.relpath(p, f"{W}/dist"))
print(len(refs), "assets;", f"{out}/index.html", round(os.path.getsize(zpath) / 1024), "KB zip")
for r in refs:
    print(" ", r)

"""Packages a multi-page concept (landing NN-slug.html plus pages in concepts/NN/) as a site folder.
The landing becomes index.html, the pages and their scripts, styles and data stay in NN/,
with asset paths rewritten; assets are copied as referenced.
Usage: python docs/concepts-v2/tools/package-multi.py <NN-slug> <NN> <out-name>
Output: docs/concepts-v2/dist/<out-name>/
"""
import os
import re
import shutil
import sys

W = "docs/concepts-v2"
slug, num, name = sys.argv[1], sys.argv[2], sys.argv[3]
out = f"{W}/dist/{name}"
if os.path.isdir(out):
    shutil.rmtree(out)
os.makedirs(f"{out}/{num}")

ASSET = r"assets/([A-Za-z0-9_./-]+\.(?:webp|png|jpg|svg))"
refs = set()

landing = open(f"{W}/concepts/{slug}.html", encoding="utf-8").read()
refs |= set(re.findall(r"\.\./" + ASSET, landing))
landing = landing.replace("../assets/", "assets/")
open(f"{out}/index.html", "w", encoding="utf-8", newline="\n").write(landing)

TEXT = (".html", ".js", ".css", ".json")
for f in sorted(os.listdir(f"{W}/concepts/{num}")):
    if not f.endswith(TEXT):
        shutil.copy2(f"{W}/concepts/{num}/{f}", f"{out}/{num}/{f}")
        continue
    src = open(f"{W}/concepts/{num}/{f}", encoding="utf-8").read()
    refs |= set(re.findall(r"\.\./\.\./" + ASSET, src))
    src = src.replace("../../assets/", "../assets/").replace(f"../{slug}.html", "../index.html")
    open(f"{out}/{num}/{f}", "w", encoding="utf-8", newline="\n").write(src)

missing = [r for r in refs if not os.path.isfile(f"{W}/assets/{r}")]
if missing:
    sys.exit(f"missing assets: {missing}")
for r in sorted(refs):
    os.makedirs(os.path.dirname(f"{out}/assets/{r}"), exist_ok=True)
    shutil.copy2(f"{W}/assets/{r}", f"{out}/assets/{r}")
for root, _, files in os.walk(out):
    for f in files:
        print(os.path.relpath(os.path.join(root, f), out).replace("\\", "/"))

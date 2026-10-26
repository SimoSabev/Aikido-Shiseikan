"""Builds docs/concepts-20/index.html from results.json: thumbnails from the 1440 fold shots
and the concept data injected into index.template.html. Prints the file map for publishing.
Usage: python docs/concepts-20/tools/assemble.py
"""
import json
import os
from PIL import Image

W = "docs/concepts-20"
res = json.load(open(f"{W}/results.json", encoding="utf-8"))
os.makedirs(f"{W}/assets/thumbs", exist_ok=True)

data = []
for c in res["chosen"]:
    rel = os.path.relpath(c["file"].replace("\\", "/"), W).replace("\\", "/")
    stem = os.path.splitext(os.path.basename(rel))[0]
    shot = f"{W}/shots/{c['num']}/{stem}-1440-fold.png"
    thumb = f"assets/thumbs/{stem}.webp"
    im = Image.open(shot).convert("RGB")
    im.thumbnail((560, 350))
    im.save(f"{W}/{thumb}", "WEBP", quality=80, method=6)
    data.append({
        "num": c["num"], "name": c["name_bg"], "tagline": c["tagline_bg"], "file": rel,
        "thumb": thumb,
    })

tpl = open(f"{W}/index.template.html", encoding="utf-8").read()
html = tpl.replace("/*DATA*/[]", json.dumps(data, ensure_ascii=False))
open(f"{W}/index.html", "w", encoding="utf-8").write(html)
print(len(data), "concepts in index.html")

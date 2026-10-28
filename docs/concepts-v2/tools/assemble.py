"""Builds docs/concepts-v2/index.html from results.json: thumbnails from the 1440 and 390 fold
shots and the concept data injected into index.template.html. Prints the file map for publishing.
Usage: python docs/concepts-v2/tools/assemble.py
"""
import json
import os
from PIL import Image

W = "docs/concepts-v2"
res = json.load(open(f"{W}/results.json", encoding="utf-8"))
os.makedirs(f"{W}/assets/thumbs", exist_ok=True)

data = []
files = {}
for c in res["chosen"]:
    rel = c["file"].replace("\\", "/")
    rel = rel[rel.index("concepts/"):] if "concepts/" in rel else rel
    stem = os.path.splitext(os.path.basename(rel))[0]
    shot = f"{W}/shots/{c['num']}/{stem}-1440-fold.png"
    thumb = f"assets/thumbs/{stem}.webp"
    im = Image.open(shot).convert("RGB")
    im.thumbnail((560, 350))
    im.save(f"{W}/{thumb}", "WEBP", quality=80, method=6)
    files[thumb] = f"{W}/{thumb}"
    files[rel] = f"{W}/{rel}"
    data.append({
        "num": c["num"], "name": c["name_bg"], "tagline": c["tagline_bg"], "file": rel,
        "thumb": thumb, "fonts": c.get("fonts", ""), "colors": c.get("colors", ""),
    })

tpl = open(f"{W}/index.template.html", encoding="utf-8").read()
html = tpl.replace("/*DATA*/[]", json.dumps(data, ensure_ascii=False))
open(f"{W}/index.html", "w", encoding="utf-8").write(html)
for sub in ("photos", "brand", "partners"):
    for f in os.listdir(f"{W}/assets/{sub}"):
        files[f"assets/{sub}/{f}"] = f"{W}/assets/{sub}/{f}"
json.dump(files, open(f"{W}/files.json", "w", encoding="utf-8"), ensure_ascii=False, indent=0)
print(len(data), "concepts in index.html;", len(files), "files in files.json")

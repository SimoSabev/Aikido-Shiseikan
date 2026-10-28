"""Contact sheets of the first screens of every concept, for the final review.
Writes shots/_sheets/desktop-1.png, desktop-2.png (10 concepts each, 1440 folds) and phone.png (20 folds).
Usage: python docs/concepts-v2/tools/sheet.py
"""
import glob
import os
from PIL import Image, ImageDraw

W = "docs/concepts-v2"
OUT = f"{W}/shots/_sheets"
os.makedirs(OUT, exist_ok=True)


def folds(width: int) -> list[tuple[str, str]]:
    found = []
    for d in sorted(glob.glob(f"{W}/shots/[0-9][0-9]")):
        for f in sorted(glob.glob(f"{d}/*-{width}-fold.png")):
            found.append((os.path.basename(d), f))
            break
    return found


def sheet(items: list[tuple[str, str]], cols: int, cell_w: int, path: str) -> None:
    if not items:
        return
    first = Image.open(items[0][1])
    cell_h = round(first.height * cell_w / first.width)
    rows = (len(items) + cols - 1) // cols
    im = Image.new("RGB", (cols * (cell_w + 8) + 8, rows * (cell_h + 28) + 8), "#222")
    d = ImageDraw.Draw(im)
    for i, (num, f) in enumerate(items):
        x = 8 + (i % cols) * (cell_w + 8)
        y = 8 + (i // cols) * (cell_h + 28)
        thumb = Image.open(f).convert("RGB").resize((cell_w, cell_h), Image.LANCZOS)
        im.paste(thumb, (x, y + 20))
        d.text((x, y + 4), f"{num}  {os.path.basename(f)[:40]}", fill="#fff")
    im.save(path)
    print(path, im.size)


desk = folds(1440)
sheet(desk[:10], 2, 700, f"{OUT}/desktop-1.png")
sheet(desk[10:], 2, 700, f"{OUT}/desktop-2.png")
sheet(folds(390), 10, 150, f"{OUT}/phone.png")

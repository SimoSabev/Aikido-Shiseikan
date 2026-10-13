"""Tile the images of a folder into numbered, captioned contact sheets.

Usage: python scripts/contact-sheet.py <dir> <out_dir> [cols=4] [thumb=420]
Writes sheet-01.png, sheet-02.png, ... (about 12 images per sheet) to out_dir.
"""
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageOps

PER_SHEET = 12
EXTS = {".jpg", ".jpeg", ".png", ".webp"}
GAP, CAPTION_H = 12, 22
BACKGROUND, TEXT = (24, 24, 24), (235, 235, 235)


def load_thumb(path: Path, thumb: int) -> Image.Image:
    with Image.open(path) as im:
        im = ImageOps.exif_transpose(im).convert("RGB")
        im.thumbnail((thumb, thumb))
        return im.copy()


def build_sheet(files: list[Path], cols: int, thumb: int) -> Image.Image:
    rows = -(-len(files) // cols)
    cell_w, cell_h = thumb + GAP, thumb + CAPTION_H + GAP
    sheet = Image.new("RGB", (cols * cell_w + GAP, rows * cell_h + GAP), BACKGROUND)
    draw = ImageDraw.Draw(sheet)
    for i, path in enumerate(files):
        x = GAP + (i % cols) * cell_w
        y = GAP + (i // cols) * cell_h
        im = load_thumb(path, thumb)
        sheet.paste(im, (x + (thumb - im.width) // 2, y + (thumb - im.height) // 2))
        draw.text((x, y + thumb + 4), path.name, fill=TEXT)
    return sheet


def main(argv: list[str]) -> int:
    if len(argv) < 3:
        print(__doc__)
        return 1
    src, out = Path(argv[1]), Path(argv[2])
    cols = int(argv[3]) if len(argv) > 3 else 4
    thumb = int(argv[4]) if len(argv) > 4 else 420
    files = sorted(p for p in src.iterdir() if p.suffix.lower() in EXTS)
    if not files:
        print(f"No images found in {src}")
        return 1
    out.mkdir(parents=True, exist_ok=True)
    for n, start in enumerate(range(0, len(files), PER_SHEET), 1):
        target = out / f"sheet-{n:02d}.png"
        build_sheet(files[start : start + PER_SHEET], cols, thumb).save(target)
        print(target)
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))

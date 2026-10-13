"""Build 1200x630 OG images: a real dojo photo above a solid washi strip with the original wordmark.

Usage: python scripts/make-og.py        (writes public/media/og/*.jpg)
No gradients or overlays on the photo. Add a row to JOBS to make another image.
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public/media/og"
W, H, STRIP = 1200, 630, 130
WASHI = (244, 247, 249)
INK = (40, 26, 57)
FONT = Path("C:/Windows/Fonts/segoeuib.ttf")

# name, photo, focus (x, y as fractions of the photo), tagline
JOBS = [
    ("home", "throw-bw-4", (0.52, 0.42), "Първата тренировка е безплатна · Варна"),
    ("schedule", "adults-practice-3", (0.5, 0.5), "Седмична програма · Варна"),
    ("course", "kids-class-hall", (0.5, 0.55), "Курс за начинаещи · Варна"),
    ("free", "adults-seiza-line", (0.5, 0.55), "Запиши се безплатно · Варна"),
    ("news", "dojo-hall-warm-2", (0.5, 0.6), "Новини и семинари · Варна"),
]

def cover(im, w, h, fx, fy):
    scale = max(w / im.width, h / im.height)
    nw, nh = round(im.width * scale), round(im.height * scale)
    im = im.resize((nw, nh), Image.LANCZOS)
    left = min(max(round(fx * nw - w / 2), 0), nw - w)
    top = min(max(round(fy * nh - h / 2), 0), nh - h)
    return im.crop((left, top, left + w, top + h))

def main():
    OUT.mkdir(parents=True, exist_ok=True)
    mark = Image.open(ROOT / "public/media/brand/wordmark.png").convert("RGBA")
    mh = 92
    mark = mark.resize((round(mark.width * mh / mark.height), mh), Image.LANCZOS)
    font = ImageFont.truetype(str(FONT), 30) if FONT.exists() else ImageFont.load_default()
    for name, photo, (fx, fy), tag in JOBS:
        canvas = Image.new("RGB", (W, H), WASHI)
        canvas.paste(cover(Image.open(ROOT / f"public/media/photos/{photo}.jpg").convert("RGB"), W, H - STRIP, fx, fy), (0, 0))
        canvas.paste(mark, (36, H - STRIP + (STRIP - mh) // 2), mark)
        draw = ImageDraw.Draw(canvas)
        tw = draw.textlength(tag, font=font)
        draw.text((W - 36 - tw, H - STRIP + (STRIP - 36) // 2), tag, font=font, fill=INK)
        canvas.save(OUT / f"{name}.jpg", quality=84, optimize=True)
        print("wrote", OUT / f"{name}.jpg")

if __name__ == "__main__":
    main()

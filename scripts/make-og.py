"""Build 1200x630 OG images: a real dojo photo, black and white, above a paper strip with the original wordmark.

Usage: python scripts/make-og.py        (writes public/media/og/*.jpg)
Design v2 (2026-10-15, requested by the owner): the strip is paper (#f3eee3) with sumi (#1e1b22) text in
a serif, topped by the site's double rule; the photograph gets the same monochrome treatment as the
site (CSS: grayscale(1) sepia(.12) contrast(1.06) brightness(.98)) so a social preview matches the page.
No gradients or overlays on the photo. Add a row to JOBS to make another image.
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public/media/og"
W, H, STRIP = 1200, 630, 130
PAPER = (243, 238, 227)  # --washi #f3eee3
SUMI = (30, 27, 34)  # --sumi #1e1b22
# Georgia has Cyrillic; the site's Source Serif 4 is not installed as a desktop font on this machine.
FONT = Path("C:/Windows/Fonts/georgia.ttf")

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


def channel_lut(gain):
    """The CSS chain on a grey value v: sepia(.12) tint, contrast(1.06), brightness(.98)."""
    def f(v):
        x = min(v * gain / 255, 1.0)
        x = (x - 0.5) * 1.06 + 0.5
        return round(min(max(x * 0.98, 0.0), 1.0) * 255)

    return [f(v) for v in range(256)]


# sepia(.12) of a grey pixel: each channel is v * (1 - .12 + .12 * row sum of the sepia matrix)
GAINS = (0.88 + 0.12 * 1.351, 0.88 + 0.12 * 1.203, 0.88 + 0.12 * 0.937)


def monochrome(im):
    grey = im.convert("L")
    r, g, b = (grey.point(channel_lut(gain)) for gain in GAINS)
    return Image.merge("RGB", (r, g, b))


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    mark = Image.open(ROOT / "public/media/brand/wordmark.png").convert("RGBA")
    mh = 92
    mark = mark.resize((round(mark.width * mh / mark.height), mh), Image.LANCZOS)
    font = ImageFont.truetype(str(FONT), 32) if FONT.exists() else ImageFont.load_default()
    for name, photo, (fx, fy), tag in JOBS:
        canvas = Image.new("RGB", (W, H), PAPER)
        shot = cover(Image.open(ROOT / f"public/media/photos/{photo}.jpg").convert("RGB"), W, H - STRIP, fx, fy)
        canvas.paste(monochrome(shot), (0, 0))
        draw = ImageDraw.Draw(canvas)
        # the site's double rule: 3px, a 4px gap, 1px
        top = H - STRIP
        draw.rectangle((0, top, W, top + 2), fill=SUMI)
        draw.rectangle((0, top + 7, W, top + 7), fill=SUMI)
        canvas.paste(mark, (36, top + 8 + (STRIP - 8 - mh) // 2), mark)
        tw = draw.textlength(tag, font=font)
        draw.text((W - 36 - tw, top + 8 + (STRIP - 8 - 40) // 2), tag, font=font, fill=SUMI)
        canvas.save(OUT / f"{name}.jpg", quality=84, optimize=True)
        print("wrote", OUT / f"{name}.jpg")


if __name__ == "__main__":
    main()

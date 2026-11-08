"""Build the 1200x630 share images (Open Graph) in the look of design v25 "Плоскости в движение".

Usage: python scripts/make-og.py [--fonts DIR]
  writes public/media/og/<name>.jpg (BG) and <name>-en.jpg (EN), and the default public/media/brand/og.jpg.
  src/content/og.ts maps the pages to these files.

Each image: one of the site's darkened black-and-white page-head photographs (public/media/v25/photos,
pre-rendered so white text passes AA), the page name in Montserrat 700 and one short line in Fira Sans,
both white, top left; at the foot a paper plane whose upper edge is the logo's wave (the --wa and --wb
paths of src/app/v25/tokens.css), with the original logo artwork standing in the crest.
No gradients, no shadows, no rings. Text is only what the site already says: the page name and the dojo name.
If a bright patch of photo would sink the text below 4.5:1, the whole photo is darkened evenly.

Fonts: Montserrat (variable, set to Bold) and Fira Sans from Google Fonts' GitHub. Pass --fonts DIR holding
Montserrat[wght].ttf (or Montserrat.ttf) and FiraSans-Regular.ttf; otherwise they are downloaded once
into the system temp folder. They are never written into the repo.
"""
import argparse
import sys
import tempfile
import urllib.request
from pathlib import Path
from typing import NamedTuple

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public/media/og"
DEFAULT_OUT = ROOT / "public/media/brand/og.jpg"
PHOTOS = ROOT / "public/media/v25/photos"
LOGO = ROOT / "public/media/brand/logo.png"  # the original Wix artwork on a transparent ground

W, H = 1200, 630
SS = 2  # supersampling for the wave edge
PAPER = (245, 248, 250)  # --paper #f5f8fa
WHITE = (255, 255, 255)
MARGIN, TOP = 72, 84
QUALITY = 84
WAVE_H, WAVE_SHIFT = 250, -205  # the paper plane: its height, and how far the crest moves right
CREST_X, LOGO_H = 867 - WAVE_SHIFT, 176  # the crest of --wa (x≈1040 of 1440) after the shift, clear of the photo's action
TITLE_MAX, TITLE_MIN, TITLE_LINES = 80, 56, 2  # the page name: px at 1200 wide, and at most two lines
LINE_MAX, LINE_MIN = 40, 32  # the short line under it, never under 32px at 1200 wide
FONT_URLS = {
    "Montserrat.ttf": "https://github.com/google/fonts/raw/main/ofl/montserrat/Montserrat%5Bwght%5D.ttf",
    "FiraSans-Regular.ttf": "https://github.com/google/fonts/raw/main/ofl/firasans/FiraSans-Regular.ttf",
}


class Frame(NamedTuple):
    """Where the photo is cut (focus as fractions, zoom past cover) and how wide the text may run."""
    photo: str
    fx: float = 0.5
    fy: float = 0.5
    zoom: float = 1.0
    width: int = W - 2 * MARGIN


KICKER_BG = "Шисейкан Айкидо Доджо, Варна"  # the landing kicker (src/content/landing.ts)
KICKER_EN = "Shiseikan Aikido Dojo, Varna"
HOME = Frame("hero-throw-dark", 0.62, 0.5, 1.0, 470)  # Sensei's throw under the scroll stays clear of the text

# file name, frame, BG (title, line), EN (title, line).
# Titles are the pages' own names on the site (pages.ts meta titles, landing.ts section titles).
JOBS = [
    ("home", HOME,
     ("Шисейкан Айкидо Доджо", "Айкидо във Варна, при Сенсей Тодор Гетов."),
     ("Shiseikan Aikido Dojo", "Aikido in Varna, with Sensei Todor Getov.")),
    ("schedule", Frame("head-programa", fy=0.46), ("Седмична програма", KICKER_BG), ("Weekly schedule", KICKER_EN)),
    ("course", Frame("head-kurs"), ("Курс за начинаещи", KICKER_BG), ("Beginners’ course", KICKER_EN)),
    ("free", Frame("head-zapis"), ("Безплатна тренировка", KICKER_BG), ("Free class", KICKER_EN)),
    ("news", Frame("head-novini", fy=0.4), ("Новини и семинари", KICKER_BG), ("News and seminars", KICKER_EN)),
    ("sensei", Frame("head-sensei", fy=0.6), ("Сенсей и доджо", KICKER_BG), ("Sensei and dojo", KICKER_EN)),
    ("contacts", Frame("head-kontakti", fy=0.8), ("Контакти", KICKER_BG), ("Contacts", KICKER_EN)),
]
# The default image for every other page, BG or EN, so it names the dojo in both scripts.
DEFAULT = (HOME, ("Шисейкан Айкидо Доджо", KICKER_EN))

# The two wave paths of tokens.css (viewBox 1440x120), as cubic segments from a start point.
WAVE_A = ((0, 92), [((160, 90), (420, 86), (600, 70)), ((760, 56), (860, 22), (985, 14)),
                    ((1075, 8), (1150, 24), (1172, 48)), ((1192, 70), (1220, 86), (1262, 90)),
                    ((1330, 94), (1390, 93), (1440, 92))])
WAVE_B = ((0, 100), [((180, 98), (360, 84), (520, 66)), ((640, 52), (720, 40), (810, 42)),
                     ((910, 44), (970, 70), (1090, 84)), ((1220, 98), (1340, 100), (1440, 100))])


def font_dir(arg: str | None) -> Path:
    if arg:
        return Path(arg)
    cache = Path(tempfile.gettempdir()) / "shiseikan-og-fonts"
    cache.mkdir(exist_ok=True)
    for name, url in FONT_URLS.items():
        if not (cache / name).exists():
            print("downloading", url)
            urllib.request.urlretrieve(url, cache / name)
    return cache


def load_fonts(folder: Path):
    mont = next((folder / n for n in ("Montserrat[wght].ttf", "Montserrat.ttf") if (folder / n).exists()), None)
    fira = folder / "FiraSans-Regular.ttf"
    if not mont or not fira.exists():
        sys.exit(f"fonts missing in {folder}: need Montserrat[wght].ttf and FiraSans-Regular.ttf")

    def display(size: int) -> ImageFont.FreeTypeFont:
        font = ImageFont.truetype(str(mont), size)
        font.set_variation_by_name("Bold")
        return font

    return display, lambda size: ImageFont.truetype(str(fira), size)


def cover(im: Image.Image, frame: Frame) -> Image.Image:
    scale = max(W / im.width, H / im.height) * frame.zoom
    nw, nh = round(im.width * scale), round(im.height * scale)
    im = im.resize((nw, nh), Image.LANCZOS)
    left = min(max(round(frame.fx * nw - W / 2), 0), nw - W)
    top = min(max(round(frame.fy * nh - H / 2), 0), nh - H)
    return im.crop((left, top, left + W, top + H))


def bezier(p0, p1, p2, p3, steps=40):
    for i in range(1, steps + 1):
        t = i / steps
        u = 1 - t
        yield tuple(u**3 * a + 3 * u * u * t * b + 3 * u * t * t * c + t**3 * d for a, b, c, d in zip(p0, p1, p2, p3))


def wave_mask(path, height: int, shift: int) -> Image.Image:
    """The plane under a wave path, `height` px tall at the foot of the image, moved left by `shift` px."""
    start, segs = path
    pts, cur = [start], start
    for c1, c2, end in segs:
        pts.extend(bezier(cur, c1, c2, end))
        cur = end
    sx, sy = W * SS / 1440, height * SS / 120
    top = (H - height) * SS
    poly = [(0, top + pts[0][1] * sy)] + [(x * sx - shift * SS, top + y * sy) for x, y in pts]
    poly += [(W * SS, top + pts[-1][1] * sy), (W * SS, H * SS), (0, H * SS)]
    mask = Image.new("L", (W * SS, H * SS), 0)
    ImageDraw.Draw(mask).polygon(poly, fill=255)
    return mask.resize((W, H), Image.LANCZOS)


def luminance(v: int) -> float:
    c = v / 255
    return c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4


def worst_contrast(img: Image.Image, box) -> float:
    """White against the brightest pixel (99.5th percentile) behind the text."""
    hist = img.crop(box).convert("L").histogram()
    total, seen, level = sum(hist), 0, 255
    for level in range(255, -1, -1):
        seen += hist[level]
        if seen > total * 0.005:
            break
    return 1.05 / (luminance(level) + 0.05)


def wrap(draw, text: str, font, width: int) -> list[str]:
    """Greedy line breaks so no line runs wider than `width`."""
    lines: list[str] = []
    for word in text.split():
        if lines and draw.textlength(f"{lines[-1]} {word}", font=font) <= width:
            lines[-1] = f"{lines[-1]} {word}"
        else:
            lines.append(word)
    return lines


def fit(draw, text: str, make, size: int, width: int, smallest: int, max_lines: int = 99):
    """The largest size up to `size` at which every word fits the width in at most `max_lines` lines."""
    def fits(n: int) -> bool:
        font = make(n)
        return all(draw.textlength(w, font=font) <= width for w in text.split()) and len(wrap(draw, text, font, width)) <= max_lines
    while size > smallest and not fits(size):
        size -= 2
    font = make(size)
    return font, balance(draw, text, font, width)


def balance(draw, text: str, font, width: int) -> list[str]:
    """Like text-wrap: balance: the narrowest measure that keeps the same number of lines, so no line ends as an orphan."""
    lines = wrap(draw, text, font, width)
    while len(lines) > 1 and width > 0:
        narrower = wrap(draw, text, font, width - 8)
        if len(narrower) > len(lines) or any(draw.textlength(w, font=font) > width - 8 for w in text.split()):
            break
        lines, width = narrower, width - 8
    return lines


def text_block(draw, y: int, lines: list[str], font, gap: int, fill=None):
    """Lays the lines out from y (drawing them when `fill` is given); returns the bounding box."""
    box = None
    for line in lines:
        b = draw.textbbox((MARGIN, y), line, font=font)
        if fill:
            draw.text((MARGIN, y), line, font=font, fill=fill)
        box = b if box is None else (min(box[0], b[0]), box[1], max(box[2], b[2]), b[3])
        y = b[3] + gap
    return box


def compose(frame: Frame, title: str, line: str, display, text):
    img = cover(Image.open(PHOTOS / f"{frame.photo}.webp").convert("RGB"), frame)
    draw = ImageDraw.Draw(img)
    tfont, tlines = fit(draw, title, display, TITLE_MAX, frame.width, TITLE_MIN, TITLE_LINES)
    lfont, llines = fit(draw, line, text, LINE_MAX, frame.width, LINE_MIN)
    blocks = [(TOP, tlines, tfont, 12)]
    tb = text_block(draw, *blocks[0])
    blocks.append((tb[3] + 26, llines, lfont, 10))
    lb = text_block(draw, *blocks[1])
    box = (MARGIN - 8, tb[1] - 8, max(tb[2], lb[2]) + 8, lb[3] + 8)
    while (contrast := worst_contrast(img, box)) < 4.5:
        img = img.point(lambda v: round(v * 0.94))
    draw = ImageDraw.Draw(img)
    for block in blocks:
        text_block(draw, *block, fill=WHITE)
    # the two wave layers, as on the page heads: a broad swell at .42 behind, the crest in front
    paper = Image.new("RGB", (W, H), PAPER)
    swell = wave_mask(WAVE_B, WAVE_H - 20, WAVE_SHIFT + 60).point(lambda v: round(v * 0.42))
    img = Image.composite(paper, img, swell)
    img = Image.composite(paper, img, wave_mask(WAVE_A, WAVE_H, WAVE_SHIFT))
    return img, contrast, f"title {tfont.size}px in {len(tlines)} lines, line {lfont.size}px"


def place_logo(img: Image.Image, logo: Image.Image) -> Image.Image:
    """The logo stands in the crest of the wave, on clean paper."""
    mark = logo.resize((round(logo.width * LOGO_H / logo.height), LOGO_H), Image.LANCZOS)
    img.paste(mark, (CREST_X - mark.width // 2, H - LOGO_H - 22), mark)
    return img


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--fonts", help="folder with Montserrat[wght].ttf and FiraSans-Regular.ttf")
    display, text = load_fonts(font_dir(parser.parse_args().fonts))
    logo = Image.open(LOGO).convert("RGBA")
    logo = logo.crop(logo.getchannel("A").getbbox())
    OUT.mkdir(parents=True, exist_ok=True)
    jobs = [(OUT / f"{name}.jpg", frame, *bg) for name, frame, bg, _ in JOBS]
    jobs += [(OUT / f"{name}-en.jpg", frame, *en) for name, frame, _, en in JOBS]
    jobs.append((DEFAULT_OUT, DEFAULT[0], *DEFAULT[1]))
    for path, frame, title, line in jobs:
        img, contrast, sizes = compose(frame, title, line, display, text)
        place_logo(img, logo).save(path, quality=QUALITY, optimize=True, progressive=True)
        kb = path.stat().st_size // 1024
        print(f"wrote {path.relative_to(ROOT).as_posix()}  {kb} KB, white text at least {contrast:.1f}:1, {sizes}")


if __name__ == "__main__":
    main()

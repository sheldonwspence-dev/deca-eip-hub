"""
RETIRED (Dec 24): the deck now uses Advik's drawings from tools/make_growth_art.py. Running this would overwrite them.
Recolors the illustrations in tools/art-originals/ (gpt1-8.png, 1536 px wide,
red on cream) to forest green on cream and saves them as web/art/pic-<name>.webp.
The seed-packet frame around each picture is drawn in CSS (deck.css, .packet),
not baked into the image. Replace this with Advik's growth-1..8.png when they arrive.

Run:  python3 -I tools/make_photos.py   (needs Pillow and numpy; originals are not in git)
The file numbers do not match the order Advik listed them in, so NAMES maps each
file by what it actually shows (checked by eye on Dec 6).
"""
from pathlib import Path
import numpy as np
from PIL import Image

SRC = Path(__file__).resolve().parent / "art-originals"
OUT = Path(__file__).resolve().parent.parent / "web" / "art"
NAMES = {"pair": 6, "maya": 7, "daniel": 2, "handshake": 4,
         "whiteboard": 1, "farmer": 3, "party": 5, "mentor": 8}
W = 900
# darkness 0 -> cream paper, 0.5 -> leaf green, 1 -> deep forest
STOPS = [(0.0, (255, 250, 240)), (0.18, (231, 238, 214)), (0.55, (110, 168, 76)), (1.0, (14, 82, 46))]


def recolor(src: Path) -> Image.Image:
    im = Image.open(src).convert("RGB")
    im = im.resize((W, round(im.height * W / im.width)), Image.LANCZOS)
    a = np.asarray(im).astype(float)
    lum = 0.2126 * a[..., 0] + 0.7152 * a[..., 1] + 0.0722 * a[..., 2]
    lo, hi = np.percentile(lum, 1), np.percentile(lum, 97)
    d = np.clip((hi - lum) / (hi - lo), 0, 1)
    xs = [s[0] for s in STOPS]
    out = np.stack([np.interp(d, xs, [s[1][c] for s in STOPS]) for c in range(3)], axis=-1)
    return Image.fromarray(out.astype("uint8"))


if __name__ == "__main__":
    for name, n in NAMES.items():
        im = recolor(SRC / f"gpt{n}.png")
        p = OUT / f"pic-{name}.webp"
        im.save(p, "WEBP", quality=82, method=6)
        print(p.name, im.size, p.stat().st_size // 1024, "KB")

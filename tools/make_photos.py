"""
Turns the illustrations in tools/art-originals/ (gpt1-8.png, 1536 px wide) into
postage-stamp frames in web/art/ (stamp-<name>.webp): each picture is resized to
1100 px wide, set in a paper-colored stamp with perforated edges and a thin red
inner border, and saved as a compressed WebP with transparency.

Run:  python3 -I tools/make_photos.py   (needs Pillow)
The file numbers do not match the order Advik listed them in, so NAMES maps each
file by what it actually shows (checked by eye on Dec 6).
"""
from pathlib import Path
from PIL import Image, ImageDraw

SRC = Path(__file__).resolve().parent / "art-originals"
OUT = Path(__file__).resolve().parent.parent / "web" / "art"
NAMES = {"pair": 6, "maya": 7, "daniel": 2, "handshake": 4,
         "whiteboard": 1, "farmer": 3, "party": 5, "mentor": 8}
PAPER, RED = (255, 253, 248), (200, 32, 43)
PW = 1100        # picture width in the stamp
M = 46           # paper margin around the picture
SS = 2           # supersampling for the perforation mask


def stamp(src: Path) -> Image.Image:
    pic = Image.open(src).convert("RGB")
    ph = round(pic.height * PW / pic.width)
    pic = pic.resize((PW, ph), Image.LANCZOS)
    W, H = PW + 2 * M, ph + 2 * M
    card = Image.new("RGB", (W, H), PAPER)
    d = ImageDraw.Draw(card)
    d.rectangle([M - 14, M - 14, W - M + 13, H - M + 13], outline=RED, width=4)
    card.paste(pic, (M, M))
    mask = Image.new("L", (W * SS, H * SS), 255)
    md = ImageDraw.Draw(mask)
    r = 14 * SS
    def holes(length, fixed_along_x):
        n = round(length / 46)
        step = length / n
        for i in range(n + 1):
            p = i * step * SS
            for edge in (0, 1):
                e = (0 if edge == 0 else (H if fixed_along_x else W)) * SS
                x, y = (p, e) if fixed_along_x else (e, p)
                md.ellipse([x - r, y - r, x + r, y + r], fill=0)
    holes(W, True)
    holes(H, False)
    mask = mask.resize((W, H), Image.LANCZOS)
    out = card.convert("RGBA")
    out.putalpha(mask)
    return out


if __name__ == "__main__":
    for name, n in NAMES.items():
        im = stamp(SRC / f"gpt{n}.png")
        p = OUT / f"stamp-{name}.webp"
        im.save(p, "WEBP", quality=80, method=6)
        print(p.name, im.size, p.stat().st_size // 1024, "KB")

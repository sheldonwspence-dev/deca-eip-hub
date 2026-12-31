"""NOT USED since Dec 31: the deck has symbols instead of drawings of people. Kept in case the drawings come back.

Turn Advik's approved drawings (outputs/advik/growth-*.png) into the pictures the deck uses.

Run: python3 tools/make_growth_art.py     (needs Pillow)
This replaces make_photos.py and make_transparent.mjs, which made the older all-green pictures.
Don't run those two again: they would overwrite this art.
"""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
PICTURES = {1: "pair", 2: "maya", 3: "daniel", 5: "whiteboard", 6: "farmer", 7: "party", 8: "mentor"}

for number, name in PICTURES.items():
    picture = Image.open(ROOT / f"outputs/advik/growth-{number}.png").convert("RGBA")
    picture.thumbnail((1200, 1200), Image.LANCZOS)
    target = ROOT / f"web/art/pic-{name}.webp"
    picture.save(target, quality=90, method=6)
    print(target.name, picture.size, f"{target.stat().st_size // 1024} KB")

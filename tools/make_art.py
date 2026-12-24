"""Generate the deck's original SVG artwork into web/art/ (growth look).

Run: python3 tools/make_art.py
All shapes are drawn here from scratch (no template artwork, no photos).
The palette is the locked Common Ground palette (deck/scdc-plan.md); keep it
in step with web/theme.css. Illustrations (pic-*.webp) come from make_photos.py.
"""
import math
import random
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "web" / "art"
FOREST, LEAF, ROOT, CREAM = "#126438", "#649c40", "#84522f", "#fffaf0"


def svg(w, h, body):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">'
            f'{body}</svg>\n')


def leaf(x, y, length, width, angle, fill, vein=True):
    """A leaf with its base at (x, y), pointing `angle` degrees clockwise from straight up."""
    L, w = length, width
    d = f"M0,0 C{w * .75:.1f},{-L * .22:.1f} {w * .6:.1f},{-L * .8:.1f} 0,{-L:.1f} C{-w * .6:.1f},{-L * .8:.1f} {-w * .75:.1f},{-L * .22:.1f} 0,0 Z"
    s = f'<path transform="translate({x:.1f},{y:.1f}) rotate({angle:.1f})" d="{d}" fill="{fill}"/>'
    if vein:
        s += (f'<path transform="translate({x:.1f},{y:.1f}) rotate({angle:.1f})" d="M0,{-L * .08:.1f} L0,{-L * .78:.1f}" '
              f'stroke="{CREAM}" stroke-opacity=".55" stroke-width="1.6" stroke-linecap="round" fill="none"/>')
    return s


def sprig(name, w, h, leaves, seed, flip=False):
    """A curved stem with alternating leaves, growing up and to the right."""
    rnd = random.Random(seed)
    pts = [(14, h - 10), (w * .35, h * .55), (w * .7, h * .38), (w - 20, h * .12)]
    stem = f'M{pts[0][0]:.1f},{pts[0][1]:.1f} C{pts[1][0]:.1f},{pts[1][1]:.1f} {pts[2][0]:.1f},{pts[2][1]:.1f} {pts[3][0]:.1f},{pts[3][1]:.1f}'
    parts = [f'<path d="{stem}" fill="none" stroke="{ROOT}" stroke-width="3.5" stroke-linecap="round"/>']

    def at(t):
        u = 1 - t
        x = u**3 * pts[0][0] + 3 * u * u * t * pts[1][0] + 3 * u * t * t * pts[2][0] + t**3 * pts[3][0]
        y = u**3 * pts[0][1] + 3 * u * u * t * pts[1][1] + 3 * u * t * t * pts[2][1] + t**3 * pts[3][1]
        return x, y
    for i in range(leaves):
        t = .18 + .72 * i / max(leaves - 1, 1)
        x, y = at(t)
        side = -1 if i % 2 == 0 else 1
        size = 44 - 20 * t + rnd.uniform(-3, 3)
        parts.append(leaf(x, y, size, size * .46, side * rnd.uniform(52, 68) + 18, FOREST if i % 2 == 0 else LEAF))
    x, y = pts[3]
    parts.append(leaf(x, y, 30, 13, 28, LEAF))
    body = "".join(parts)
    if flip:
        body = f'<g transform="translate({w},0) scale(-1,1)">{body}</g>'
    (OUT / f"{name}.svg").write_text(svg(w, h, body))


def mini_sprout():
    """Marker for the 'Their story' aside, 28 x 26."""
    body = (f'<path d="M14,25 L14,12" stroke="{ROOT}" stroke-width="2.6" stroke-linecap="round"/>'
            + leaf(14, 14, 15, 7, -52, LEAF, vein=False) + leaf(14, 12, 17, 8, 48, FOREST, vein=False))
    (OUT / "mini-sprout.svg").write_text(svg(28, 26, body))


def strike():
    """A hand-drawn strike-through, 200 x 16, stretched over the word 'Not'."""
    body = (f'<path d="M3,9 C40,5 70,12 104,8 C140,4 168,11 197,7" fill="none" stroke="{ROOT}" stroke-width="7" stroke-linecap="round"/>'
            f'<path d="M6,12 C50,9 90,13 130,10 C160,8 180,11 194,10" fill="none" stroke="{ROOT}" stroke-width="3.5" stroke-linecap="round" opacity=".7"/>')
    (OUT / "strike.svg").write_text(svg(200, 16, body))


def arrow_hand():
    body = (f'<path d="M4,16 C26,13 48,18 76,15" fill="none" stroke="{ROOT}" stroke-width="4" stroke-linecap="round"/>'
            f'<path d="M64,5 C72,9 80,13 84,15 C79,19 71,23 63,26" fill="none" stroke="{ROOT}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>')
    (OUT / "arrow-hand.svg").write_text(svg(90, 30, body))


def arrow_dash():
    body = (f'<path d="M4,30 C26,10 56,8 92,20" fill="none" stroke="{ROOT}" stroke-width="4" stroke-linecap="round" stroke-dasharray="9 9"/>'
            f'<path d="M80,8 C88,12 96,17 100,21 C94,26 86,31 78,34" fill="none" stroke="{ROOT}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>')
    (OUT / "arrow-dash.svg").write_text(svg(110, 44, body))


def leaf_ask():
    """The ask block: a forest-green leaf (round top-left and bottom-right, pointed top-right and bottom-left)."""
    r = 170
    d = f"M0,318 L0,{r} A{r},{r} 0 0 1 {r},0 L560,0 L560,{318 - r} A{r},{r} 0 0 1 {560 - r},318 Z"
    (OUT / "leaf-ask.svg").write_text(svg(560, 318, f'<path d="{d}" fill="{FOREST}"/>'))


def icons():
    """Stage icons, 56 x 56: seed, sprout, bloom. Each sits on a small mound of soil."""
    soil = f'<path d="M6,50 C14,40 42,40 50,50 Z" fill="{ROOT}"/>'
    seed = (soil + f'<ellipse cx="28" cy="35" rx="7" ry="10" transform="rotate(25 28 35)" fill="{ROOT}"/>'
            f'<path d="M25,28 C27,33 28,36 28,40" stroke="{CREAM}" stroke-width="1.8" fill="none" stroke-linecap="round" transform="rotate(25 28 35)"/>')
    sprout = (soil + f'<path d="M28,44 L28,26" stroke="{FOREST}" stroke-width="3" stroke-linecap="round"/>'
              + leaf(28, 30, 20, 9, -58, LEAF, vein=False) + leaf(28, 27, 22, 10, 55, FOREST, vein=False))
    petals = "".join(f'<ellipse cx="28" cy="10" rx="5.5" ry="8" transform="rotate({a} 28 19)" fill="{LEAF}"/>' for a in range(0, 360, 60))
    bloom = (soil + f'<path d="M28,46 L28,20" stroke="{FOREST}" stroke-width="3" stroke-linecap="round"/>'
             + leaf(28, 38, 16, 7, -62, FOREST, vein=False) + leaf(28, 34, 16, 7, 62, LEAF, vein=False)
             + petals + f'<circle cx="28" cy="19" r="5" fill="{ROOT}"/>')
    for n, b in (("seed", seed), ("sprout", sprout), ("bloom", bloom)):
        (OUT / f"icon-{n}.svg").write_text(svg(56, 56, b))


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    sprig("sprig-a", 200, 170, 6, seed=5)
    sprig("sprig-b", 130, 120, 4, seed=9, flip=True)
    mini_sprout()
    strike()
    arrow_hand()
    arrow_dash()
    leaf_ask()
    icons()
    print("wrote", sorted(p.name for p in OUT.glob("*.svg")))

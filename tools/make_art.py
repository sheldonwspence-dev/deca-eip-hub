"""Generate the deck's original SVG artwork into web/art/ (growth look).

Run: python3 tools/make_art.py
All shapes are drawn here from scratch (no template artwork, no photos).
The palette is the locked Common Ground palette (deck/scdc-plan.md); keep it
in step with web/theme.css. Illustrations (pic-*.webp) come from make_photos.py.
"""
import re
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


def line(d, color=FOREST, w=3):
    return f'<path d="{d}" fill="none" stroke="{color}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/>'


def drawings():
    """Small drawings for slide 8 (96 x 72) and the roots-into-one-sprout drawing (110 x 100)."""
    ground = line("M4,62 C30,59 60,64 92,60", ROOT, 3)
    rnd = random.Random(2)
    seeds = ground
    for x, y, a in [(14, 20, 30), (34, 34, -20), (52, 14, 60), (70, 30, 10), (84, 18, -40), (26, 50, 20), (62, 48, -30), (80, 50, 40)]:
        seeds += f'<ellipse cx="{x}" cy="{y}" rx="4.2" ry="2.6" transform="rotate({a} {x} {y})" fill="{ROOT}"/>'
    seeds += line("M6,40 C12,26 18,22 22,22", LEAF, 2) + line("M72,56 C78,46 84,42 90,40", LEAF, 2)
    (OUT / "draw-seeds.svg").write_text(svg(96, 72, seeds))
    # greenhouse: peaked glass house with small plants inside
    gh = (line("M12,62 L12,34 L48,10 L84,34 L84,62 Z", FOREST, 3.5) + line("M12,34 L84,34 M48,10 L48,62 M30,22 L30,62 M66,22 L66,62", LEAF, 2)
          + ground + line("M24,62 L24,54", FOREST, 2.5) + leaf(24, 56, 12, 6, -45, LEAF, vein=False) + leaf(24, 56, 12, 6, 45, FOREST, vein=False)
          + line("M72,62 L72,52", FOREST, 2.5) + leaf(72, 54, 12, 6, -45, FOREST, vein=False) + leaf(72, 54, 12, 6, 45, LEAF, vein=False))
    (OUT / "draw-greenhouse.svg").write_text(svg(96, 72, gh))
    # a plant lifted out of the ground and moved into a pot
    tr = (line("M4,64 C14,60 24,60 34,64", ROOT, 3) + line("M18,60 L18,40", FOREST, 3) + leaf(18, 46, 16, 8, -50, LEAF, vein=False) + leaf(18, 42, 18, 8, 50, FOREST, vein=False)
          + line("M26,22 C40,6 56,6 66,20", ROOT, 3) + '<path d="M60,12 L67,21 L56,24" fill="none" stroke="#84522f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'
          + f'<path d="M62,46 L90,46 L86,68 L66,68 Z" fill="{ROOT}"/><rect x="59" y="42" width="34" height="7" rx="2" fill="{ROOT}"/>'
          + line("M76,42 L76,30", FOREST, 3) + leaf(76, 34, 15, 7, -50, LEAF, vein=False) + leaf(76, 31, 17, 8, 50, FOREST, vein=False))
    (OUT / "draw-transplant.svg").write_text(svg(96, 72, tr))
    # two roots growing into one sprout
    rs = (line("M6,92 C24,86 34,70 54,56", ROOT, 5) + line("M104,92 C86,86 76,70 56,56", ROOT, 5)
          + line("M20,90 C26,84 28,80 26,74", ROOT, 3) + line("M92,90 C86,84 84,80 86,74", ROOT, 3)
          + line("M55,58 L55,30", FOREST, 5) + leaf(55, 44, 30, 14, -55, LEAF) + leaf(55, 36, 34, 15, 55, FOREST) + leaf(55, 30, 22, 10, 0, LEAF))
    (OUT / "draw-roots-sprout.svg").write_text(svg(110, 100, rs))


def garden_icons():
    """Slide 16 icons (64 x 64): water tank, watering can, bag of plant food. Slide 17: harvest."""
    tank = (f'<rect x="12" y="8" width="36" height="34" rx="6" fill="{FOREST}"/>'
            f'<rect x="12" y="16" width="36" height="3" fill="{CREAM}" opacity=".7"/><rect x="12" y="28" width="36" height="3" fill="{CREAM}" opacity=".7"/>'
            + line("M16,42 L12,60 M44,42 L48,60 M14,52 L46,52", ROOT, 3.5)
            + line("M48,34 L58,34 L58,44", ROOT, 3.5)
            + f'<path d="M58,48 C55,53 55,56 58,57 C61,56 61,53 58,48 Z" fill="{LEAF}"/>')
    can = (f'<path d="M12,26 L12,52 Q12,56 16,56 L40,56 Q44,56 44,52 L44,26 Z" fill="{FOREST}"/>'
           f'<rect x="10" y="22" width="36" height="6" rx="3" fill="{FOREST}"/>'
           + line("M44,34 L58,20", FOREST, 5) + f'<path d="M54,13 L62,21 L58,24 L52,16 Z" fill="{FOREST}"/>'
           + line("M12,32 C0,32 0,50 12,48", FOREST, 4) + line("M20,22 C24,12 34,12 38,22", FOREST, 3.5)
           + f'<circle cx="61" cy="30" r="1.8" fill="{LEAF}"/><circle cx="58" cy="37" r="1.8" fill="{LEAF}"/><circle cx="63" cy="40" r="1.8" fill="{LEAF}"/>')
    food = (f'<path d="M14,14 L50,14 L54,60 L10,60 Z" fill="{FOREST}"/>'
            f'<path d="M14,14 L50,14 L48,8 L16,8 Z" fill="{ROOT}"/>'
            f'<rect x="19" y="26" width="26" height="24" rx="3" fill="{CREAM}"/>'
            + leaf(32, 46, 16, 7, -50, LEAF, vein=False) + leaf(32, 46, 18, 8, 50, FOREST, vein=False) + line("M32,47 L32,38", FOREST, 2.2))
    basket = (f'<path d="M8,34 L56,34 L50,58 L14,58 Z" fill="{ROOT}"/>' + line("M16,34 L19,58 M26,34 L27,58 M38,34 L37,58 M48,34 L45,58", CREAM, 1.6)
              + f'<circle cx="20" cy="30" r="8" fill="{LEAF}"/><circle cx="34" cy="26" r="9" fill="{FOREST}"/><circle cx="46" cy="30" r="7.5" fill="{LEAF}"/>'
              + leaf(34, 20, 14, 6, 10, LEAF, vein=False) + leaf(20, 24, 12, 5, -30, FOREST, vein=False))
    # the two people (Dec 31): a magnifying glass over a sprout, and a laptop with code. They stand in for Maya and Daniel.
    sprout = (f'<path d="M25,51 L25,40.5" fill="none" stroke="{FOREST}" stroke-width="2.6" stroke-linecap="round"/>'
              f'<path d="M25,42.5 C22,34.8 14.5,33 10.8,35.8 C12.700,42.500 19.300,45.300 25,42.500 Z" fill="{LEAF}"/>'
              f'<path d="M25,40.500 C27,32 35.500,29 40.200,32 C39.300,39.600 32.600,44.300 25,40.500 Z" fill="{FOREST}"/>')
    expert = ('<g transform="translate(4.5,-4)">' + f'<path d="M4,58 C12,49 38,49 46,58 Z" fill="{ROOT}"/>' + sprout
              + f'<circle cx="26" cy="33" r="19" fill="none" stroke="{FOREST}" stroke-width="5"/>' + line("M40.5,47 L55,58", FOREST, 7) + "</g>")   # shifted so the lens, not the handle, sits near the middle
    builder = (f'<rect x="10" y="12" width="44" height="32" rx="4" fill="{FOREST}"/>'
               f'<path d="M4,50 L60,50 Q59,56 54,56 L10,56 Q5,56 4,50 Z" fill="{ROOT}"/>'
               + line("M25,21 L18,28 L25,35 M39,21 L46,28 L39,35", CREAM, 3.4) + line("M34.5,20 L29.5,36", "#a9d080", 3.4))
    mentor = (f'<path d="M8,60 C16,51 48,51 56,60 Z" fill="{ROOT}"/>' + line("M40,56 L40,6", ROOT, 5) + line("M28,54 C27,44 30,36 29,22", FOREST, 4)
              + leaf(29, 40, 17, 8, -62, LEAF, vein=False) + leaf(29, 24, 18, 8, -28, FOREST, vein=False) + leaf(29.5, 31, 15, 7, -80, FOREST, vein=False)
              + leaf(29, 24, 14, 6.5, 24, LEAF, vein=False) + line("M27,45 C31,49 38,48 43,44 M27,30 C31,34 38,33 43,29", LEAF, 3))
    # slide 14: the same can watering a seed, a sprout and a bloom
    icon = lambda n: re.sub(r"</?svg[^>]*>", "", (OUT / f"icon-{n}.svg").read_text())
    drop = lambda x, y: f'<path d="M{x},{y} c-3,4.5 -3,8 0,8.500 c3,-0.500 3,-4 0,-8.500 Z" fill="{LEAF}"/>'
    for i, (n, k, drops) in enumerate((("seed", 1.0, 2), ("sprout", 1.25, 4), ("bloom", 1.5, 6)), 1):
        rain = "".join(drop(94 + (j % 2) * 9 + (j // 2) * 3, 37 + (j // 2) * 13 + (j % 2) * 6) for j in range(drops))   # from the spout's tip, down onto the plant
        plant = f'<g transform="translate({114 - 28 * k},{148 - 50 * k}) scale({k})">{icon(n)}</g>'
        tilted = re.sub(r'<circle[^>]*/>', "", can)
        (OUT / f"water-{i}.svg").write_text(svg(178, 150, f'<g transform="translate(20,-4) rotate(16 32 32) scale(1.08)">{tilted}</g>{plant}{rain}'))
    for n, b in (("tank", tank), ("can", can), ("food", food), ("harvest", basket), ("expert", expert), ("builder", builder), ("mentor", mentor)):
        (OUT / f"icon-{n}.svg").write_text(svg(67 if n == "can" else 64, 64, b))   # the can is wider so its last drop isn't cut off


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
    drawings()
    garden_icons()
    print("wrote", sorted(p.name for p in OUT.glob("*.svg")))

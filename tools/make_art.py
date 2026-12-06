"""Generate the deck's original SVG artwork into web/art/.

Run: python3 tools/make_art.py
All shapes are drawn here from scratch (no template artwork, no photos).
Colors are read by the browser from the SVG files themselves; if Advik's design
notes change the palette, update PALETTE below and re-run, and match web/theme.css.
"""
import math
import random
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "web" / "art"
PALETTE = {
    "red": "#c8202b",
    "brick": "#8f2424",
    "cream": "#fbf3e4",
    "paper": "#fffdf8",   # stamp body
    "ink": "#2b211e",
}
R, B, C, P, INK = (PALETTE[k] for k in ("red", "brick", "cream", "paper", "ink"))


def svg(w, h, body):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">'
            f'{body}</svg>\n')


def heart_path(cx, cy, s, wobble=0.0, rnd=None):
    """A heart centred at (cx, cy), size s, with optional hand-drawn wobble."""
    pts = [(0, -0.30), (-0.55, -0.95), (-1.25, -0.35), (-0.95, 0.25), (0, 1.0),
           (0.95, 0.25), (1.25, -0.35), (0.55, -0.95), (0, -0.30)]
    j = (lambda: rnd.uniform(-wobble, wobble)) if rnd else (lambda: 0)
    q = [(cx + (x + j()) * s, cy + (y + j()) * s) for x, y in pts]
    (x0, y0), c1, c2, p1, c3, p2, c4, c5, p3 = q
    return (f"M{x0:.1f},{y0:.1f} C{c1[0]:.1f},{c1[1]:.1f} {c2[0]:.1f},{c2[1]:.1f} {c3[0]:.1f},{c3[1]:.1f} "
            f"L{p2[0]:.1f},{p2[1]:.1f} L{p1[0] + 2 * (cx - p1[0]):.1f},{p1[1]:.1f} "
            f"C{c4[0]:.1f},{c4[1]:.1f} {c5[0]:.1f},{c5[1]:.1f} {p3[0]:.1f},{p3[1]:.1f} Z")


def hearts_cluster(name, w, h, n, seed):
    """Scattered hand-drawn hearts: some filled brick, some red outlines."""
    rnd = random.Random(seed)
    parts, placed = [], []
    tries = 0
    while len(placed) < n and tries < 4000:
        tries += 1
        s = rnd.uniform(9, 20)
        x, y = rnd.uniform(s * 1.4, w - s * 1.4), rnd.uniform(s * 1.1, h - s * 1.1)
        if any(math.hypot(x - a, y - b) < (s + t) * 1.6 for a, b, t in placed):
            continue
        placed.append((x, y, s))
        rot = rnd.uniform(-25, 25)
        d = heart_path(0, 0, s, wobble=0.06, rnd=rnd)
        if rnd.random() < 0.55:
            style = f'fill="{B}"'
        else:
            style = f'fill="none" stroke="{R}" stroke-width="2.6" stroke-linejoin="round"'
        parts.append(f'<path transform="translate({x:.1f},{y:.1f}) rotate({rot:.1f})" d="{d}" {style}/>')
    (OUT / f"{name}.svg").write_text(svg(w, h, "".join(parts)))


def heart_loop():
    """Single-line flourish: a line that loops into a heart and carries on."""
    d = ("M4,84 C60,86 96,88 128,86 C112,72 92,60 88,44 C84,26 100,14 116,20 C124,23 128,30 128,36 "
         "C128,30 132,23 140,20 C156,14 172,26 168,44 C164,60 144,72 128,86 C170,84 232,80 296,82")
    body = f'<path d="{d}" fill="none" stroke="{R}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'
    (OUT / "heart-loop.svg").write_text(svg(300, 100, body))


def oval():
    body = (f'<ellipse cx="300" cy="170" rx="296" ry="166" fill="{R}"/>'
            f'<ellipse cx="300" cy="170" rx="276" ry="146" fill="none" stroke="{C}" stroke-width="5"/>')
    (OUT / "oval.svg").write_text(svg(600, 340, body))


def stamp_frame(w=240, h=300, r=7, step=20):
    """Postage stamp: paper body with perforated (scalloped) edges and an inner border."""
    # Perforations: paper rect, then circles of slide background color cut along the edges.
    holes = []
    for x in range(step // 2, w, step):
        holes += [(x, 0), (x, h)]
    for y in range(step // 2, h, step):
        holes += [(0, y), (w, y)]
    mask = "".join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="black"/>' for x, y in holes)
    body = (f'<defs><mask id="perf"><rect width="{w}" height="{h}" fill="white"/>{mask}</mask></defs>'
            f'<rect width="{w}" height="{h}" fill="{P}" mask="url(#perf)"/>'
            f'<rect x="16" y="16" width="{w - 32}" height="{h - 32}" fill="none" stroke="{R}" stroke-width="2.5"/>')
    return body


def person(x, y, hair, facing=0, s=1.0):
    """Flat figure: cream face, brick hair, red top. (x, y) = top of head. Returns SVG parts."""
    t = lambda px, py: f"{x + px * s:.1f},{y + py * s:.1f}"
    parts = []
    # body (red top)
    parts.append(f'<path d="M{t(-34, 118)} C{t(-34, 70)} {t(-22, 58)} {t(0, 58)} C{t(22, 58)} {t(34, 70)} {t(34, 118)} Z" fill="{R}"/>')
    # neck
    parts.append(f'<rect x="{x - 7 * s:.1f}" y="{y + 44 * s:.1f}" width="{14 * s:.1f}" height="{16 * s:.1f}" fill="{C}" stroke="{B}" stroke-width="2"/>')
    if hair == "long":
        parts.append(f'<path d="M{t(-26, 22)} C{t(-30, -6)} {t(-12, -14)} {t(0, -14)} C{t(14, -14)} {t(30, -6)} {t(26, 22)} '
                     f'L{t(28, 62)} L{t(-28, 62)} Z" fill="{B}"/>')
    # head
    parts.append(f'<circle cx="{x:.1f}" cy="{y + 24 * s:.1f}" r="{22 * s:.1f}" fill="{C}" stroke="{B}" stroke-width="2.5"/>')
    if hair == "long":
        parts.append(f'<path d="M{t(-23, 18)} C{t(-18, -2)} {t(14, -8)} {t(23, 16)} C{t(10, 6)} {t(-6, 8)} {t(-23, 18)} Z" fill="{B}"/>')
    else:
        parts.append(f'<path d="M{t(-22, 20)} C{t(-22, -2)} {t(22, -6)} {t(23, 18)} C{t(12, 8)} {t(-8, 6)} {t(-22, 20)} Z" fill="{B}"/>')
    # eyes, smile (simple, friendly)
    ex = 7 * s
    parts.append(f'<circle cx="{x - ex + facing * 3:.1f}" cy="{y + 26 * s:.1f}" r="{2.2 * s:.1f}" fill="{INK}"/>')
    parts.append(f'<circle cx="{x + ex + facing * 3:.1f}" cy="{y + 26 * s:.1f}" r="{2.2 * s:.1f}" fill="{INK}"/>')
    parts.append(f'<path d="M{t(-6 + facing * 3, 34)} Q{t(facing * 3, 39)} {t(6 + facing * 3, 34)}" fill="none" stroke="{INK}" stroke-width="2" stroke-linecap="round"/>')
    return parts


def sprout(x, y):
    return (f'<path d="M{x},{y} L{x},{y - 22}" stroke="{B}" stroke-width="3" stroke-linecap="round"/>'
            f'<path d="M{x},{y - 14} C{x - 16},{y - 20} {x - 18},{y - 32} {x - 4},{y - 30} C{x - 2},{y - 24} {x - 2},{y - 18} {x},{y - 14} Z" fill="{C}" stroke="{B}" stroke-width="2"/>'
            f'<path d="M{x},{y - 18} C{x + 16},{y - 24} {x + 18},{y - 36} {x + 4},{y - 34} C{x + 2},{y - 28} {x + 2},{y - 22} {x},{y - 18} Z" fill="{C}" stroke="{B}" stroke-width="2"/>'
            f'<path d="M{x - 14},{y} L{x + 14},{y}" stroke="{B}" stroke-width="4" stroke-linecap="round"/>')


def laptop(x, y, w=86):
    h = w * 0.58
    return (f'<rect x="{x - w / 2:.1f}" y="{y - h:.1f}" width="{w:.1f}" height="{h:.1f}" rx="5" fill="{C}" stroke="{B}" stroke-width="3"/>'
            f'<path d="M{x - w / 2 - 12:.1f},{y + 2:.1f} L{x + w / 2 + 12:.1f},{y + 2:.1f} L{x + w / 2 + 4:.1f},{y + 10:.1f} L{x - w / 2 - 4:.1f},{y + 10:.1f} Z" fill="{B}"/>'
            # screen icon: a small sprout (Soilgrowth), not a heart, so nothing reads as romantic
            f'<path d="M{x:.1f},{y - 8:.1f} L{x:.1f},{y - h + 14:.1f}" stroke="{R}" stroke-width="3" stroke-linecap="round"/>'
            f'<path d="M{x:.1f},{y - h / 2:.1f} C{x - 14:.1f},{y - h / 2 - 4:.1f} {x - 16:.1f},{y - h / 2 - 14:.1f} {x - 3:.1f},{y - h / 2 - 13:.1f} Z" fill="{R}"/>'
            f'<path d="M{x:.1f},{y - h / 2 - 5:.1f} C{x + 14:.1f},{y - h / 2 - 9:.1f} {x + 16:.1f},{y - h / 2 - 19:.1f} {x + 3:.1f},{y - h / 2 - 18:.1f} Z" fill="{R}"/>')


def stamp_scene(name, inner):
    w, h = 240, 300
    clip = f'<clipPath id="win"><rect x="22" y="22" width="{w - 44}" height="{h - 44}"/></clipPath>'
    body = stamp_frame(w, h) + f'<defs>{clip}</defs><g clip-path="url(#win)">{inner}</g>'
    (OUT / f"{name}.svg").write_text(svg(w, h, body))


def scenes():
    # Maya alone, with a sprout (soil science)
    stamp_scene("stamp-maya", "".join(person(120, 92, "long", s=1.15)) + sprout(186, 268))
    # Daniel alone, with a laptop
    stamp_scene("stamp-daniel", "".join(person(120, 92, "short", s=1.15)) + laptop(120, 272, 92))
    # Side by side (co-founders, shoulder to shoulder)
    stamp_scene("stamp-pair", "".join(person(84, 104, "long", facing=1, s=0.95) + person(158, 104, "short", facing=-1, s=0.95)))
    # Handshake
    hs = "".join(person(74, 98, "long", facing=1, s=0.9) + person(166, 98, "short", facing=-1, s=0.9))
    arms = (f'<path d="M96,170 C108,186 118,192 120,196" stroke="{R}" stroke-width="12" stroke-linecap="round" fill="none"/>'
            f'<path d="M144,170 C132,186 122,192 120,196" stroke="{R}" stroke-width="12" stroke-linecap="round" fill="none"/>'
            f'<circle cx="120" cy="196" r="9" fill="{C}" stroke="{B}" stroke-width="2.5"/>')
    stamp_scene("stamp-handshake", hs + arms)
    # Working at a laptop together
    wk = "".join(person(80, 100, "long", facing=1, s=0.9) + person(160, 100, "short", facing=-1, s=0.9))
    desk = f'<rect x="22" y="232" width="196" height="12" fill="{B}"/>' + laptop(120, 230, 78)
    stamp_scene("stamp-laptop", wk + desk)


def heart_band():
    """A soft border band of small hand-drawn hearts, 1280 x 30, for the top edge of loud slides."""
    rnd = random.Random(21)
    parts, x = [], 14
    while x < 1280 - 10:
        s_ = rnd.uniform(7, 11)
        y = 15 + rnd.uniform(-4, 4)
        rot = rnd.uniform(-22, 22)
        d = heart_path(0, 0, s_, wobble=0.06, rnd=rnd)
        style = (f'fill="{B}" fill-opacity=".55"' if rnd.random() < .5
                 else f'fill="none" stroke="{R}" stroke-opacity=".7" stroke-width="2" stroke-linejoin="round"')
        parts.append(f'<path transform="translate({x:.1f},{y:.1f}) rotate({rot:.1f})" d="{d}" {style}/>')
        x += rnd.uniform(24, 36)
    (OUT / "hearts-band.svg").write_text(svg(1280, 30, "".join(parts)))


def heart_underline():
    """The heart-loop flourish as a short underline for headlines, 300 x 36."""
    d = ("M4,28 C50,29 82,30 104,29 C94,24 80,19 77,12 C74,5 83,1 91,4 C96,6 98,9 98,12 "
         "C98,9 101,6 106,4 C114,1 123,5 120,12 C117,19 108,24 104,29 C140,28 200,26 296,27")
    body = f'<path d="{d}" fill="none" stroke="{R}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>'
    (OUT / "heart-underline.svg").write_text(svg(300, 36, body))


def mini_heart():
    """A small brick heart for the 'Their story' aside, 28 x 26."""
    d = heart_path(14, 12, 10, wobble=0.05, rnd=random.Random(3))
    (OUT / "mini-heart.svg").write_text(svg(28, 26, f'<path d="{d}" fill="{B}"/>'))


def strike():
    """A hand-drawn red strike-through, 200 x 16, stretched over the word 'Not'."""
    d = "M3,9 C40,5 70,12 104,8 C140,4 168,11 197,7"
    d2 = "M6,12 C50,9 90,13 130,10 C160,8 180,11 194,10"
    body = (f'<path d="{d}" fill="none" stroke="{R}" stroke-width="7" stroke-linecap="round"/>'
            f'<path d="{d2}" fill="none" stroke="{R}" stroke-width="3.5" stroke-linecap="round" opacity=".7"/>')
    (OUT / "strike.svg").write_text(svg(200, 16, body))


def arrow_hand():
    """A hand-drawn solid arrow, 90 x 30."""
    body = (f'<path d="M4,16 C26,13 48,18 76,15" fill="none" stroke="{R}" stroke-width="4" stroke-linecap="round"/>'
            f'<path d="M64,5 C72,9 80,13 84,15 C79,19 71,23 63,26" fill="none" stroke="{R}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>')
    (OUT / "arrow-hand.svg").write_text(svg(90, 30, body))


def arrow_dash():
    """A hand-drawn dashed path that curves up and ends in an arrowhead, 110 x 44."""
    body = (f'<path d="M4,30 C26,10 56,8 92,20" fill="none" stroke="{R}" stroke-width="4" stroke-linecap="round" stroke-dasharray="9 9"/>'
            f'<path d="M80,8 C88,12 96,17 100,21 C94,26 86,31 78,34" fill="none" stroke="{R}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>')
    (OUT / "arrow-dash.svg").write_text(svg(110, 44, body))


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    hearts_cluster("hearts-a", 220, 150, 9, seed=4)
    hearts_cluster("hearts-b", 180, 120, 7, seed=11)
    hearts_cluster("hearts-strip", 120, 520, 14, seed=7)
    heart_loop()
    heart_band()
    heart_underline()
    mini_heart()
    strike()
    arrow_hand()
    arrow_dash()
    oval()
    scenes()
    print("wrote", sorted(p.name for p in OUT.glob("*.svg")))

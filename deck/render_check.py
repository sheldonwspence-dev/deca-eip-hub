"""Overflow check and PNG preview for the district deck.

Usage: python render_check.py OUT_DIR
Builds the deck in memory (via build_deck.build), measures every text box with
Arial metrics using the same wrapping PowerPoint uses (word wrap at box width
minus insets, 1.2 line height), reports any box whose text is taller than the
box or any box that runs off the slide, and writes one PNG per slide.

This is an approximation of PowerPoint's renderer, not a replacement: check the
final file in PowerPoint or Google Slides too.
"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
import pptx_kit as K
from build_deck import build

FONT_REG = "/System/Library/Fonts/Supplemental/Arial.ttf"
FONT_BOLD = "/System/Library/Fonts/Supplemental/Arial Bold.ttf"
SCALE = 100  # pixels per inch in the preview


def font(size_pt, bold):
    # measure at 1pt = 1/72 in; preview pixel size = pt/72*SCALE
    return ImageFont.truetype(FONT_BOLD if bold else FONT_REG, max(1, round(size_pt / 72 * SCALE)))


def wrap(text, f, width_px):
    lines, cur = [], ""
    words = []
    for word in text.split(" "):
        # PowerPoint breaks a word that is wider than the box mid-word; model that.
        while f.getlength(word) > width_px:
            k = len(word)
            while k > 1 and f.getlength(word[:k]) > width_px:
                k -= 1
            words.append(word[:k])
            word = word[k:]
        words.append(word)
    for word in words:
        trial = word if not cur else cur + " " + word
        if f.getlength(trial) <= width_px:
            cur = trial
        else:
            if cur:
                lines.append(cur)
            cur = word
    lines.append(cur)
    return lines


def layout(box):
    """Return list of (line, font, color, align, y_offset_px) and total height in px."""
    inner_w = (box.w - 2 * K.MARGIN_X) * SCALE
    out, y = [], 0.0
    for i, p in enumerate(box.paras):
        f = font(p.size, p.bold)
        text = ("•  " if p.bullet else "") + p.text
        lh = p.size / 72 * SCALE * p.line
        for ln in wrap(text, f, inner_w):
            out.append((ln, f, p.color, p.align, y))
            y += lh
        if i < len(box.paras) - 1:
            y += p.space_after / 72 * SCALE
    return out, y


def main(out_dir):
    out = Path(out_dir)
    out.mkdir(parents=True, exist_ok=True)
    deck = build()
    problems = []
    for n in range(1, deck.n + 1):
        img = Image.new("RGB", (int(K.W_IN * SCALE), int(K.H_IN * SCALE)), "white")
        d = ImageDraw.Draw(img)
        for b in [b for b in deck.boxes if b.slide == n]:
            x0, y0 = b.x * SCALE, b.y * SCALE
            x1, y1 = (b.x + b.w) * SCALE, (b.y + b.h) * SCALE
            if b.x < 0 or b.y < 0 or b.x + b.w > K.W_IN + 1e-6 or b.y + b.h > K.H_IN + 1e-6:
                problems.append(f"slide {n}: box at ({b.x},{b.y}) runs off the slide")
            fill = tuple(b.fill) if b.fill is not None else None
            line = tuple(b.line) if b.line is not None else None
            if b.shape == "arrow":
                mid = (y0 + y1) / 2
                d.polygon([(x0, y0 + (y1 - y0) * .25), (x1 - (y1 - y0) * .5, y0 + (y1 - y0) * .25),
                           (x1 - (y1 - y0) * .5, y0), (x1, mid), (x1 - (y1 - y0) * .5, y1),
                           (x1 - (y1 - y0) * .5, y0 + (y1 - y0) * .75), (x0, y0 + (y1 - y0) * .75)],
                          fill=fill, outline=line)
            elif fill or line:
                d.rounded_rectangle([x0, y0, x1, y1], radius=12 if b.shape == "round" else 0,
                                    fill=fill, outline=line, width=2)
            if not b.paras:
                continue
            lines, total = layout(b)
            avail = (b.h - 2 * K.MARGIN_Y) * SCALE
            if total > avail + 1:
                first = b.paras[0].text[:50] if b.paras else ""
                problems.append(f"slide {n}: text overflows box by {(total-avail)/SCALE:.2f} in  [{first}...]")
            top = y0 + K.MARGIN_Y * SCALE
            if b.anchor == "middle":
                top = y0 + (b.h * SCALE - total) / 2
            for ln, f, color, align, yo in lines:
                tw = f.getlength(ln)
                left = x0 + K.MARGIN_X * SCALE
                if align == "center":
                    left = x0 + (b.w * SCALE - tw) / 2
                elif align == "right":
                    left = x1 - K.MARGIN_X * SCALE - tw
                d.text((left, top + yo), ln, font=f, fill=tuple(color))
        # overlap check between filled/text boxes on this slide (skip intended layering)
        img.save(out / f"slide-{n:02d}.png")
    print(f"{deck.n} slides rendered to {out}")
    if problems:
        print("PROBLEMS:")
        for p in problems:
            print("  " + p)
    else:
        print("No overflow or off-slide boxes found.")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1] if len(sys.argv) > 1 else "preview"))

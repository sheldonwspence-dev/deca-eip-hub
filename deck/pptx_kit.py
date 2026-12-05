"""Small layout kit for the district deck.

Every text box and shape is drawn through this module, which also records it,
so render_check.py can measure each text box with real Arial metrics and draw
a PNG preview of every slide. No LibreOffice needed.

Requires: python-pptx, pillow (pip install python-pptx pillow).
"""
from dataclasses import dataclass, field
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE

FONT = "Arial"
ACCENT = RGBColor(0x1F, 0x5F, 0x8B)      # one accent color
INK = RGBColor(0x22, 0x22, 0x22)
GREY = RGBColor(0x66, 0x66, 0x66)
TINT = RGBColor(0xE8, 0xF0, 0xF6)        # light tint of the accent, for boxes
WHITE = RGBColor(0xFF, 0xFF, 0xFF)
W_IN, H_IN = 13.333, 7.5
MIN_PT = 14
LINE = 1.2          # line height as a multiple of font size
MARGIN_X = 0.1      # python-pptx default text-frame insets (inches)
MARGIN_Y = 0.05


@dataclass
class Para:
    text: str
    size: int = 16
    bold: bool = False
    color: RGBColor = INK
    bullet: bool = False
    space_after: int = 6     # points
    align: str = "left"
    line: float = LINE       # line height multiple


@dataclass
class Box:
    slide: int
    x: float
    y: float
    w: float
    h: float
    paras: list = field(default_factory=list)
    fill: RGBColor = None
    line: RGBColor = None
    shape: str = "rect"      # rect | round | arrow
    anchor: str = "top"


class Deck:
    def __init__(self):
        self.prs = Presentation()
        self.prs.slide_width = Inches(W_IN)
        self.prs.slide_height = Inches(H_IN)
        self.blank = self.prs.slide_layouts[6]
        self.boxes = []          # every Box, for render_check
        self.n = 0

    def new_slide(self):
        self.n += 1
        return self.prs.slides.add_slide(self.blank)

    def box(self, slide, x, y, w, h, paras=(), fill=None, line=None,
            shape="rect", anchor="top"):
        kind = {"rect": MSO_SHAPE.RECTANGLE, "round": MSO_SHAPE.ROUNDED_RECTANGLE,
                "arrow": MSO_SHAPE.RIGHT_ARROW}[shape]
        if fill is None and line is None and shape == "rect":
            shp = slide.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
        else:
            shp = slide.shapes.add_shape(kind, Inches(x), Inches(y), Inches(w), Inches(h))
            shp.shadow.inherit = False
            if fill is not None:
                shp.fill.solid()
                shp.fill.fore_color.rgb = fill
            else:
                shp.fill.background()
            if line is not None:
                shp.line.color.rgb = line
                shp.line.width = Pt(1.25)
            else:
                shp.line.fill.background()
        tf = shp.text_frame
        tf.word_wrap = True
        tf.auto_size = None
        tf.margin_left = tf.margin_right = Inches(MARGIN_X)
        tf.margin_top = tf.margin_bottom = Inches(MARGIN_Y)
        tf.vertical_anchor = {"top": MSO_ANCHOR.TOP, "middle": MSO_ANCHOR.MIDDLE}[anchor]
        paras = list(paras)
        for i, p in enumerate(paras):
            assert p.size >= MIN_PT, f"slide {self.n}: font {p.size} < {MIN_PT}"
            para = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
            para.alignment = {"left": PP_ALIGN.LEFT, "center": PP_ALIGN.CENTER,
                              "right": PP_ALIGN.RIGHT}[p.align]
            para.space_after = Pt(p.space_after)
            para.line_spacing = p.line
            run = para.add_run()
            run.text = ("•  " if p.bullet else "") + p.text
            f = run.font
            f.name = FONT
            f.size = Pt(p.size)
            f.bold = p.bold
            f.color.rgb = p.color
        self.boxes.append(Box(self.n, x, y, w, h, paras, fill, line, shape, anchor))
        return shp

    def save(self, path):
        self.prs.save(path)

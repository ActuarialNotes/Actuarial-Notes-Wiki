"""Draw a few resource covers in the current style and black-and-white variants."""
# Design exploration for docs/image-refresh-plan.md: not wired into the generator.
import inspect, re, sys
from pathlib import Path
sys.path.insert(0, "/home/user/Actuarial-Notes-Wiki/scripts")
import generate_resource_covers as g, cover_kit as ck, cover_motifs as cm

OUT = Path(sys.argv[1]); PAGES = sys.argv[2:]
src = inspect.getsource(g.draw)
INKC = "#111111"


class Flat(ck.Cover):
    """No greys: a translucent shape becomes a 1.5 px outline in ink."""
    def circle(self, cx, cy, r, fill="none", stroke=None, width=None, opacity=None):
        if opacity is not None and opacity < 0.6:
            fill, stroke, width, opacity = "none", INKC, 1.5, None
        super().circle(cx, cy, r, fill=fill, stroke=stroke, width=width, opacity=opacity)

    def path(self, d, fill="none", stroke=None, width=None, opacity=None, cap="round", join="round"):
        if opacity is not None and opacity < 0.6:
            fill, stroke, width, opacity = "none", INKC, 1.5, None
        super().path(d, fill=fill, stroke=stroke, width=width, opacity=opacity, cap=cap, join=join)

    def rect(self, x, y, w, h, fill, opacity=None, rx=None):
        if opacity is not None and opacity < 0.6:
            self.raw(f'<rect x="{ck.n(x)}" y="{ck.n(y)}" width="{ck.n(w)}" height="{ck.n(h)}" '
                     f'fill="none" stroke="{INKC}" stroke-width="1.5"/>')
            return
        super().rect(x, y, w, h, fill, opacity=opacity, rx=rx)

    def line(self, x1, y1, x2, y2, stroke, width=1.0, opacity=None, cap=None):
        super().line(x1, y1, x2, y2, INKC, width, None, cap)


def variant(name, edits, livery, white, paper, cover=None, post=None):
    s = src.replace("def draw(", f"def draw_{name}(")
    for a, b in edits:
        assert a in s, a
        s = s.replace(a, b)
    ns = dict(g.__dict__)
    ns["jacket_for"] = lambda *_: livery
    ns["PAPER"], ns["GRAPHITE"] = paper, INKC
    if cover:
        ns["Cover"] = cover
    exec(s, ns)
    def run(attrs):
        old = cm.WHITE; cm.WHITE = white
        try:
            svg = ns[f"draw_{name}"](attrs)
        finally:
            cm.WHITE = old
        return post(svg) if post else svg
    return run

B_EDITS = [
    ('stop-color="{mix(lv.base, "#ffffff", 0.14)}"', 'stop-color="#fafafa"'),
    ('stop-color="{darken(lv.base, 0.22)}"', 'stop-color="#ececec"'),
    ('"#fbfaf7"', '"#fafafa"'),
    ('c.rect(0, BAND - 6, W, 6, lv.accent)', 'c.rect(0, BAND - 1.5, W, 1.5, "#111111")'),
    ('fill="#ffffff", opacity=0.92)', 'fill="#111111", opacity=0.92)'),
]
A = variant("a", [('"#fbfaf7"', '"#fafafa"')], ck.Livery("#161616", "#ffffff"), "#ffffff", "#f4f4f4")
B = variant("b", B_EDITS, ck.Livery(INKC, INKC), INKC, "#f4f4f4")

def flatten(svg):
    for a in ("#fafafa", "#ececec", "#f4f4f4"):
        svg = svg.replace(a, "#ffffff")
    # every grey line of type and rule to ink
    return re.sub(r'(fill|stroke)="#(?!ffffff)[0-9a-f]{6}"', r'\1="#111111"', svg).replace(' opacity="0.92"', "").replace(' opacity="0.14"', "")

B2 = variant("b2", B_EDITS, ck.Livery(INKC, INKC), INKC, "#ffffff", cover=Flat, post=flatten)

for i, rel in enumerate(PAGES):
    attrs, _ = g.parse_front_matter(Path(rel).read_text(encoding="utf-8"))
    for tag, fn in (("now", g.draw), ("a", A), ("b", B), ("b2", B2)):
        (OUT / f"{tag}{i}.svg").write_text(fn(attrs), encoding="utf-8")

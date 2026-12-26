#!/usr/bin/env python3
"""
fsa_layout.py — an SOA FSA question or solution PDF, read into blocks.

The layout half of the FSA converter (`fsa_extract.py`). A page becomes a list
of blocks in reading order: paragraphs, list items, tables, and pictures.

- **Text is moved, never retyped.** A line is rebuilt from the characters'
  positions, so a two-column list of assumptions stays one row a line, and a
  raised or lowered character becomes a superscript or subscript.
- **What the text layer can't say is cut out of the page.** An equation set in
  an equation editor reads as scattered fragments, and a chart as nothing. Those
  regions are recorded as pictures of the page as the SOA printed it, never
  rebuilt from the fragments.

PyMuPDF only, imported lazily so the pure half (rows, tables, paragraphs) can be
tested without it.
"""

from __future__ import annotations

import re
import unicodedata
from dataclasses import dataclass, field

# ── what the reader works on ────────────────────────────────────────────────


@dataclass
class Word:
    text: str
    x0: float
    y0: float
    x1: float
    y1: float
    base: float          # the baseline
    size: float
    italic: bool = False
    bold: bool = False
    math: bool = False   # carries a character only an equation editor sets
    spaced: bool = False  # a printed space stands before it, however tight
    tex: bool = False    # set in a mathematics font, and read back as TeX (`tex=True` only)


@dataclass
class Row:
    """One printed line."""
    words: list[Word]
    script: dict[int, str] = field(default_factory=dict)  # id(word) → 'sup' | 'sub'
    broken: bool = False   # fragments that don't lie on one line

    @property
    def x0(self): return min(w.x0 for w in self.words)
    @property
    def x1(self): return max(w.x1 for w in self.words)
    @property
    def y0(self): return min(w.y0 for w in self.words)
    @property
    def y1(self): return max(w.y1 for w in self.words)
    @property
    def base(self):
        main = [w for w in self.words if id(w) not in self.script] or self.words
        return sorted(w.base for w in main)[len(main) // 2]
    @property
    def size(self):
        return max(w.size for w in self.words)


@dataclass
class Block:
    kind: str                 # 'text' | 'item' | 'table' | 'image'
    md: str
    page: int                 # 0-based
    x0: float
    y0: float
    x1: float = 0
    y1: float = 0
    italic: bool = False
    bold: bool = False
    marker: str = ""          # '(a)', '(ii)', 'a)', '3.' — set apart from its text
    boxes: list = field(default_factory=list)  # an image's [page, x0, y0, x1, y1]
    alt: str = ""
    size: float = 0


BULLETS = "•●▪■◦‣⁃\uf0b7\uf0a7\uf0d8\uf076\uf0fc\uf02d"
MATH_FONT = re.compile(r"CambriaMath|Cambria Math|MT-?Extra|Euclid(Math|Ext|Symb)|CMMI|CMSY|CMEX|LatinModernMath", re.I)
SYMBOL_FONT = re.compile(r"^(?:[A-Z]{6}\+)?Symbol", re.I)
# Symbol-font characters that sit happily on a line of text.
PLAIN_SYMBOLS = set("ℓ×÷±≤≥≠≈=+−-–<>%°′→←·•αβγδεζηθικλμµνξοπρσςτυφϕχψωΓΔΘΛΞΠΣΦΨΩ()[]{},.:;/|∞∈ ")
# The Greek letters of the Symbol font, where a PDF gives them private codes.
SYMBOL_GREEK = {chr(0xF061 + i): g for i, g in enumerate("αβχδεφγηιϕκλμνοπθρστυϖωξψζ")}
TALL = set("∑∏∫√∂⎛⎜⎝⎞⎟⎠⎡⎢⎣⎤⎥⎦⎧⎨⎩⎫⎬⎭⎪\u239b\u239c\u239d")
PUA = re.compile(r"[\ue000-\uf8ff]")
MATH_ALNUM = re.compile(r"[\U0001d400-\U0001d7ff\u210e]")
MARKER = re.compile(r"^(?:\((?:[a-z]|[ivxIVX]{1,5}|\d{1,2}|[A-H])\)|[a-z]\)|[ivx]{1,4}[.)]|\d{1,2}[.)]|[A-Za-z]\.)$")

_LIG = {"ﬁ": "fi", "ﬂ": "fl", "ﬀ": "ff", "ﬃ": "ffi", "ﬄ": "ffl", "\u00a0": " ", "\u00ad": "",
        "\u200b": "", "\ufeff": "", "µ": "μ", "\u2212": "−", }


def clean(text: str) -> str:
    return "".join(_LIG.get(c, c) for c in text)


def is_math_char(ch: str, font: str) -> bool:
    if ch.isspace() or ch in BULLETS:
        return False
    if MATH_ALNUM.match(ch) or ch in TALL:
        return True
    if PUA.match(ch) or ch == "\ufffd":
        return True
    if MATH_FONT.search(font):
        return not (ch.isascii() or ch in PLAIN_SYMBOLS)
    if SYMBOL_FONT.search(font):
        return ch not in PLAIN_SYMBOLS and not ch.isascii()
    return False


# ── rows ────────────────────────────────────────────────────────────────────


def page_words(page, tex: bool = False) -> list[Word]:
    """Every word with its place, its style and its baseline. With `tex`, words set
    in Cambria Math are kept apart from the prose they stand in, and the second copy
    of each character that Word's PDFs give such a font (no width) is dropped."""
    out: list[Word] = []
    for b in page.get_text("rawdict")["blocks"]:
        for line in b.get("lines", []):
            if abs(line["dir"][1]) > 0.1:
                continue  # turned text: a chart's axis, a watermark
            cur: Word | None = None
            spaced = False
            for s in line["spans"]:
                font, size, flags = s["font"], s["size"], s["flags"]
                italic = bool(flags & 2) or "italic" in font.lower() or "oblique" in font.lower()
                bold = bool(flags & 16) or "bold" in font.lower()
                maths = tex and bool(MATH_FONT.search(font))
                for c in s["chars"]:
                    ch = clean(c["c"])
                    if tex and "Symbol" in font:
                        ch = SYMBOL_GREEK.get(ch, ch)
                    if ch == "\uf06c" and "Extra" in font:
                        ch = "ℓ"  # the equation editor's script l
                    if not ch or ch.isspace():
                        spaced = spaced or bool(ch and out)
                        cur = None
                        continue
                    x0, y0, x1, y1 = c["bbox"]
                    base = c["origin"][1]
                    if maths and out and x1 - x0 < 0.05 and out[-1].text.endswith(ch):
                        continue
                    same = (cur is not None and abs(cur.base - base) < 1 and abs(cur.size - size) < 0.6
                            and x0 - cur.x1 < 0.22 * size and x0 >= cur.x0 - 1 and cur.tex == maths)
                    if same:
                        cur.text += ch
                        cur.x1 = max(cur.x1, x1)
                        cur.y0, cur.y1 = min(cur.y0, y0), max(cur.y1, y1)
                    else:
                        cur = Word(ch, x0, y0, x1, y1, base, size, italic, bold, spaced=spaced, tex=maths)
                        spaced = False
                        out.append(cur)
                    if is_math_char(ch, font):
                        cur.math = True
    # A font's box can be three lines tall (Cambria Math); the print isn't.
    for w in out:
        if not (w.math and any(c in TALL for c in w.text)):
            w.y0, w.y1 = max(w.y0, w.base - 0.95 * w.size), min(w.y1, w.base + 0.3 * w.size)
        else:
            w.y0, w.y1 = max(w.y0, w.base - 1.6 * w.size), min(w.y1, w.base + 1.0 * w.size)
    return out


def body_size(words: list[Word]) -> float:
    sizes: dict[float, int] = {}
    for w in words:
        sizes[round(w.size, 1)] = sizes.get(round(w.size, 1), 0) + len(w.text)
    return max(sizes, key=lambda s: sizes[s]) if sizes else 12


def build_rows(words: list[Word], body: float | None = None) -> list[Row]:
    """Words → printed lines, with scripts attached to the line they belong to."""
    if not words:
        return []
    if body is None or not any(w.size >= 0.86 * body for w in words):
        body = body_size(words)
    small = [w for w in words if w.size < 0.86 * body]
    main = [w for w in words if w.size >= 0.86 * body]
    rows: list[Row] = []
    for w in sorted(main, key=lambda w: (w.base, w.x0)):
        for r in rows[-4:][::-1]:
            if abs(r.words[0].base - w.base) <= 2.2:
                r.words.append(w)
                break
        else:
            rows.append(Row([w]))
    loose: list[Word] = []
    for w in small:
        best = None
        for r in rows:
            d = w.base - r.words[0].base
            if not (-0.75 * body < d < 0.5 * body):
                continue
            near = [m for m in r.words if -2.5 < w.x0 - m.x1 < 5]
            if near and abs(d) > (0.3 if w.size < 0.75 * body else 0.8):
                key = abs(d)
                if best is None or key < best[0]:
                    best = (key, r, "sup" if d < 0 else "sub", near[0])
        if best:
            best[1].words.append(w)
            best[1].script[id(w)] = best[2]
        else:
            loose.append(w)
    # A second character of a script sits beside the first, not beside the base.
    still: list[Word] = []
    for w in loose:
        for r in rows:
            hit = [m for m in r.words if id(m) in r.script and abs(m.base - w.base) < 1 and -2 < w.x0 - m.x1 < 4]
            if hit:
                r.words.append(w)
                r.script[id(w)] = r.script[id(hit[0])]
                break
        else:
            still.append(w)
    for w in sorted(still, key=lambda w: (w.base, w.x0)):
        for r in rows:
            if abs(r.words[0].base - w.base) <= 2.2:
                r.words.append(w)
                break
        else:
            rows.append(Row([w]))
    for r in rows:
        r.words.sort(key=lambda w: w.x0)
    rows.sort(key=lambda r: r.base)
    # Two lines closer than a line apart, over the same stretch, are one equation.
    for a, b in zip(rows, rows[1:]):
        gap = b.base - a.base
        if gap < 0.85 * min(a.size, b.size) and any(
                v.x0 < w.x1 + 4 and w.x0 < v.x1 + 4 for v in a.words for w in b.words):
            a.broken = b.broken = True
        elif gap < 1.02 * body and (is_fragment(a) or is_fragment(b)):
            a.broken = b.broken = True
    return rows


def is_fragment(r: Row) -> bool:
    """A limit, an exponent or half a fraction left on a line of its own."""
    texts = [w.text for w in r.words]
    if any(MARKER.match(t) or t in BULLETS for t in texts[:1]):
        return False
    return all(len(t) <= 4 for t in texts) and sum(map(len, texts)) <= 8


SCRIPT_BASE = re.compile(r"^(.*?)([A-Za-zα-ωΑ-Ω]{1,6}|\d+(?:\.\d+)?|\))$")


def esc(text: str) -> str:
    """Printed text, safe as markdown."""
    text = text.replace("\\", "\\\\").replace("$", "\\$").replace("*", "\\*").replace("_", "\\_")
    text = text.replace("<", "&lt;").replace("~", "\\~")
    return text


def _math(base: str, scripts: list[tuple[str, str]]) -> str:
    if re.fullmatch(r"[A-Za-z]{2,6}", base):
        base = r"\mathrm{%s}" % base
    parts = {"sup": "", "sub": ""}
    for how, t in scripts:
        parts[how] += t
    out = base
    for how, mark in (("sub", "_"), ("sup", "^")):
        t = parts[how]
        if t:
            t = t.replace("%", r"\%").replace("$", r"\$").replace("#", r"\#").replace("&", r"\&").replace("_", r"\_")
            t = t.replace("−", "-").replace("–", "-")
            if re.fullmatch(r"[A-Za-z]{2,}", t):
                t = r"\mathrm{%s}" % t
            out += f"{mark}{{{t}}}"
    return f"${out}$"


TEX_SIGNS = {"∈": r"\in ", "ℝ": r"\mathbb{R}", "≤": r"\leq ", "≥": r"\geq ", "≠": r"\neq ", "≈": r"\approx ",
             "∶": ":", "×": r"\times ", "÷": r"\div ", "±": r"\pm ", "−": "-", "–": "-", "∞": r"\infty ", "%": r"\%",
             "→": r"\to ", "·": r"\cdot ", "ℓ": r"\ell ", "{": r"\{", "}": r"\}", "|": r"\mid ", "_": r"\_", "&": r"\&", "#": r"\#",
             **{g: "\\" + n + " " for g, n in zip("αβγδεϵζηθικλμνξπρστυφϕχψωΓΔΘΛΞΠΣΦΨΩ", (
                 "alpha beta gamma delta epsilon epsilon zeta eta theta iota kappa lambda mu nu xi pi rho sigma tau upsilon "
                 "varphi phi chi psi omega Gamma Delta Theta Lambda Xi Pi Sigma Phi Psi Omega").split())}}


def tex_text(text: str) -> str | None:
    """A word set in a mathematics font, as TeX: an italic letter is a variable, an
    upright word a name. None when it holds a
    character this can't place, whose line stays a picture."""
    out = ""
    for run in re.findall(r"(?:[\U0001d434-\U0001d467\u210e])+|[A-Za-z]+|.", text):
        flat = unicodedata.normalize("NFKC", run)
        if MATH_ALNUM.match(run) and flat.isascii() and flat.isalpha():
            if len(flat) > 2:   # an italic word: Word's PDFs often name every letter of it alike
                return None
            out += flat
        elif run.isascii() and run.isalpha():
            out += r"\mathrm{%s}" % run
        elif flat in TEX_SIGNS or run in TEX_SIGNS:
            out += TEX_SIGNS.get(run) or TEX_SIGNS[flat]
        elif run.isascii() and run not in "$\\~^":
            out += run
        else:
            return None
    return out


def tex_run(words: list[Word], script: dict[int, str]) -> str | None:
    """A run of words in a mathematics font as one `$…$`, its raised and lowered
    characters scripts, or, over one another after a sign, a fraction."""
    out = ""
    i = 0
    while i < len(words):
        w = words[i]
        piece = tex_text(w.text)
        if piece is None:
            return None
        up, down, j = [], [], i + 1
        if id(w) in script:
            return None
        while j < len(words) and id(words[j]) in script:
            (up if script[id(words[j])] == "sup" else down).append(words[j])
            j += 1
        sup, sub = ("".join(tex_text(v.text) or "\0" for v in vs).strip() for vs in (up, down))
        if "\0" in sup + sub:
            return None
        out += (" " if out and i and w.spaced else "") + piece
        if sup and sub and not re.search(r"[\w)\]}]\s*$", piece):
            out += r"\frac{%s}{%s}" % (sup, sub)
        elif (sup or sub) and not piece.strip()[-1:].isalnum() and piece.strip()[-1:] not in ")]}":
            return None
        else:
            if sup or sub:
                out = out.rstrip() + (f"_{{{sub}}}" if sub else "") + (f"^{{{sup}}}" if sup else "")
        i = j
    out = re.sub(r"(?<=\d),(?=\d{3})", "{,}", out)
    return f"${re.sub(r' {2,}', ' ', out).strip()}$"


def settable(r: Row) -> bool:
    """Whether a line's mathematics can be written as TeX: it lies on one line, and
    every run of it reads back."""
    if r.broken or any(w.math and not w.tex for w in r.words):
        return False
    return "\0" not in words_md(r.words, r.script)


def words_md(words: list[Word], script: dict[int, str]) -> str:
    """A run of words as markdown: spaces from the gaps, scripts as TeX."""
    out = ""
    prev: Word | None = None
    i = 0
    while i < len(words):
        w = words[i]
        scripts: list[tuple[str, str]] = []
        j = i + 1
        if w.tex and not w.text.startswith("$"):
            while j < len(words) and (words[j].tex or id(words[j]) in script) and not words[j].text.startswith("$"):
                j += 1
            gap = "" if prev is None else (" " if w.x0 - prev.x1 > (0.01 if w.spaced else 0.12) * w.size else "")
            run = words[i:j]
            wordy = all(v.text.isascii() and not re.search(r"[A-Za-z=<>+]", v.text) and id(v) not in script for v in run)
            out += gap + (esc("".join((" " if k and v.spaced else "") + v.text for k, v in enumerate(run))) if wordy
                          else tex_run(run, script) or "\0")
            prev, i = words[j - 1], j
            continue
        if id(w) not in script:
            while j < len(words) and id(words[j]) in script and words[j].x0 - words[j - 1].x1 < 5:
                scripts.append((script[id(words[j])], words[j].text))
                j += 1
        gap = "" if prev is None else (" " if w.x0 - prev.x1 > (0.01 if w.spaced else 0.12) * w.size else "")
        if scripts:
            tail = "".join(t for _, t in scripts)
            if re.fullmatch(r"(?:st|nd|rd|th)", tail) and re.search(r"\d$", w.text):
                piece = esc(w.text + tail)
            elif re.fullmatch(r"[*†‡®™]+", tail):
                piece = esc(w.text + tail)
            else:
                m = SCRIPT_BASE.match(w.text)
                if m:
                    piece = esc(m.group(1)) + _math(m.group(2), scripts)
                else:
                    piece = esc(w.text) + _math("{}", scripts)
        else:
            piece = esc(w.text)
        out += gap + piece
        prev = words[j - 1]
        i = j
    return re.sub(r"\s+", " ", out).strip()


def segments(row: Row, gap: float = 11) -> list[tuple[float, float, list[Word]]]:
    """A line cut where the white space is wider than a tab's worth."""
    segs: list[list[Word]] = []
    for w in row.words:
        if segs and w.x0 - max(v.x1 for v in segs[-1]) < gap:
            segs[-1].append(w)
        else:
            segs.append([w])
    return [(s[0].x0, max(w.x1 for w in s), s) for s in segs]


# ── tables ──────────────────────────────────────────────────────────────────

NUMERIC = re.compile(r"^[\(\-−–]?\\?\$?\s*[\d,.]+\s*[%)]*$|^[-–—]$|^N/?A$", re.I)


def cluster_columns(rows: list[list[tuple[float, float, str]]]) -> list[tuple[float, float]]:
    """Column extents: spans that overlap across the rows, the widest rows first."""
    want = max(len(r) for r in rows)
    cols: list[list[float]] = [[a, b] for a, b, _ in next(r for r in rows if len(r) == want)]
    changed = True
    spans = [(a, b) for r in rows if len(r) > 1 for a, b, _ in r]
    while changed:
        changed = False
        for a, b in spans:
            hits = [c for c in cols if a < c[1] and b > c[0]]
            if len(hits) == 1:
                c = hits[0]
                if a < c[0] - 0.1 or b > c[1] + 0.1:
                    c[0], c[1] = min(c[0], a), max(c[1], b)
                    changed = True
            elif not hits:
                cols.append([a, b])
                cols.sort()
                changed = True
        merged: list[list[float]] = []
        for c in sorted(cols):
            if merged and c[0] < merged[-1][1]:
                merged[-1][1] = max(merged[-1][1], c[1])
                changed = True
            else:
                merged.append(c)
        cols = merged
    return [(a, b) for a, b in cols]


def grid(rows: list[list[tuple[float, float, str]]]) -> list[list[str]]:
    cols = cluster_columns(rows)
    out: list[list[str]] = []
    for r in rows:
        line = [""] * len(cols)
        for a, b, t in r:
            best = max(range(len(cols)), key=lambda i: (min(b, cols[i][1]) - max(a, cols[i][0]), -abs(cols[i][0] - a)))
            line[best] = (line[best] + " " + t).strip()
        out.append(line)
    return out


def squeeze_columns(rows: list[list[str]]) -> list[list[str]]:
    """Merge side-by-side columns no row fills both of (a stair-shaped triangle's
    ruled steps read as extra columns), and drop the empty ones."""
    if not rows:
        return rows
    n = max(len(r) for r in rows)
    rows = [r + [""] * (n - len(r)) for r in rows]
    keep = [j for j in range(n) if any(r[j] for r in rows)]
    rows = [[r[j] for j in keep] for r in rows]
    j = 0
    while rows and j + 1 < len(rows[0]):
        both = any(r[j] and r[j + 1] for r in rows)
        # only columns with something to join: two half-empty ones
        if not both:
            rows = [r[:j] + [r[j] or r[j + 1]] + r[j + 2:] for r in rows]
        else:
            j += 1
    return rows


def join_wrapped(rows: list[list[str]], tops: list[float], size: float) -> list[list[str]]:
    """A cell's second printed line belongs to the row above when the line's
    first column is empty and it sits a line's height below."""
    out: list[list[str]] = []
    for i, r in enumerate(rows):
        filled = [j for j, c in enumerate(r) if c]
        close = i > 0 and tops[i] - tops[i - 1] < 1.32 * size
        if (out and close and filled and not r[0] and len(filled) < len(r)
                and not any(NUMERIC.match(r[j]) for j in filled)
                and all(out[-1][j] for j in filled)):
            out[-1] = [(a + " " + b).strip() if b else a for a, b in zip(out[-1], r)]
        else:
            out.append(list(r))
    return out


def merge_header(rows: list[list[str]]) -> list[list[str]]:
    """Header lines above the first row of figures, as one header where they are
    one heading wrapped, kept apart where a heading spans several columns."""
    first = next((i for i, r in enumerate(rows) if sum(bool(NUMERIC.match(c)) for c in r) >= max(1, len(r) // 2)), None)
    if not first or first == 1 or first > 5:
        return rows
    head = rows[:first]
    joined = [" ".join(h[j] for h in head if h[j]) for j in range(len(rows[0]))]
    if all(joined):
        return [joined] + rows[first:]
    return rows


def shredded(rows: list[list[str]]) -> bool:
    """Tall cells of prose split line by line: rows that are only a cell's tail."""
    tails = sum(1 for r in rows if not r[0] and sum(map(bool, r)) == 1 and not any(NUMERIC.match(c) for c in r))
    return len(rows[0]) > 2 and tails >= 3 and tails > 0.12 * len(rows)


def holds(rows: list[list[str]], words: list[Word]) -> bool:
    """Whether a rebuilt table carries everything printed in it."""
    if any(w.tex for w in words):   # TeX's own words are no print
        words = [Word(tex_text(w.text) or w.text, w.x0, w.y0, w.x1, w.y1, w.base, w.size) if w.tex else w for w in words]
        rows = [[re.sub(r"\\(?!\$)[a-z]+", "", c) for c in r] for r in rows]
        words = [Word(re.sub(r"\\[a-z]+", "", w.text), w.x0, w.y0, w.x1, w.y1, w.base, w.size) for w in words]
    flat = lambda t: sorted(re.sub(r"&lt;|\\math\w+|[^A-Za-z0-9]", "", t))  # noqa: E731
    return flat("".join(c for r in rows for c in r)) == flat("".join(w.text for w in words))


def set_in_tex(rows: list[list[str]], words: list[Word]) -> bool:
    """A table whose mathematics all read back as TeX."""
    return all(w.tex for w in words if w.math) and not any("\0" in c for r in rows for c in r)


def headless(rows: list[list[str]]) -> list[list[str]]:
    """A list of labels and values has no heading row: `Discount rate: | 5%`."""
    return [[""] * len(rows[0])] + rows if rows[0][0].rstrip().endswith(":") else rows


def columns_at(words: list[Word], body: float, edges: list[float], heading: int = 1) -> list[list[str]]:
    """An unruled table read by its columns' edges, its `heading` lines one row, and a
    label over two lines joined to the figures beside its second."""
    rows: list[tuple[float, list[str]]] = []
    for n, r in enumerate(build_rows(words, body)):
        cells = [""] * (len(edges) - 1)
        for a, b, ws in segments(r, 7):
            at = max(i for i, e in enumerate(edges[:-1]) if i == 0 or e <= (a + b) / 2)
            cells[at] = f"{cells[at]} {words_md(ws, r.script)}".strip()
        last = rows[-1] if rows else None
        if last and (n < heading or r.base - last[0] < 1.4 * r.size and last[1][0] and not any(last[1][1:])):
            rows[-1] = (r.base, [f"{x} {y}".strip() for x, y in zip(last[1], cells)])
        else:
            rows.append((r.base, cells))
    return [c for _, c in rows]


def _names_columns(rows: list[list[str]]) -> bool:
    """Whether a two-column table's first row names the columns (`Calendar year | Losses`
    over figures) rather than being its first label and value (`Stock price | $100`)."""
    return not re.search(r"\d", rows[0][1]) and len(rows) > 2 and sum(bool(re.search(r"\d", r[1])) for r in rows[1:]) > 0.6 * (len(rows) - 1)


def table_md(rows: list[list[str]]) -> str:
    rows = [[c.replace("|", "\\|") for c in r] for r in rows]
    n = max(len(r) for r in rows)
    lines = ["| " + " | ".join(r + [""] * (n - len(r))) + " |" for r in rows]
    lines.insert(1, "|" + "---|" * n)
    return "\n".join(re.sub(r" {2,}", " ", l) for l in lines)


def suspicious(rows: list[list[str]]) -> bool:
    """A grid that doesn't read back as the table it came from."""
    if len(rows) < 2 or len(rows[0]) < 2:
        return True
    crowded = 0
    for r in rows:
        for c in r:
            nums = re.findall(r"(?<![\w.,])[\d,]*\d(?:\.\d+)?%?(?![\w])", c)
            if len(nums) >= 2 and re.fullmatch(r"[\d,.%$()\\\s-]+", c) and not re.fullmatch(r"\(?\d+\)?\s*[-–]\s*\(?\d+\)?", c):
                crowded += 1
    return crowded > 0


# ── a page into blocks ──────────────────────────────────────────────────────


def _inside(w: Word, box, slack: float = 1.5) -> bool:
    cx, cy = (w.x0 + w.x1) / 2, (w.y0 + w.y1) / 2
    return box[0] - slack <= cx <= box[2] + slack and box[1] - slack <= cy <= box[3] + slack


def cell_lines(words: list[Word], body: float | None = None) -> list[tuple[float, str]]:
    return [(r.base, words_md(r.words, r.script)) for r in build_rows(words, body)]


@dataclass
class RuledRow:
    cells: list


@dataclass
class RuledGrid:
    """A table as its rules draw it: a box for each cell, None where a cell spans over."""
    bbox: tuple
    rows: list[RuledRow]
    row_count: int
    col_count: int


def _clusters(values: list[float], tol: float = 3) -> list[float]:
    out: list[list[float]] = []
    for v in sorted(values):
        if out and v - out[-1][-1] <= tol:
            out[-1].append(v)
        else:
            out.append([v])
    return [sum(c) / len(c) for c in out]


def rule_grids(across: list[tuple], down: list[tuple], tol: float = 3) -> list[RuledGrid]:
    """The tables a page's rules make: `across` holds the horizontal ones as
    (y, x0, x1), `down` the vertical ones as (x, y0, y1). Rules that touch are one
    table; a place with no rule beside it is one cell with its neighbour."""
    rules = [("h", *a) for a in across] + [("v", *d) for d in down]
    group = list(range(len(rules)))

    def find(i, g):
        while g[i] != i:
            g[i] = g[g[i]]
            i = g[i]
        return i

    def touch(a, b):
        if a[0] == b[0]:
            return abs(a[1] - b[1]) <= tol and a[2] <= b[3] + tol and b[2] <= a[3] + tol
        h, v = (a, b) if a[0] == "h" else (b, a)
        return h[2] - tol <= v[1] <= h[3] + tol and v[2] - tol <= h[1] <= v[3] + tol

    for i in range(len(rules)):
        for j in range(i):
            if find(i, group) != find(j, group) and touch(rules[i], rules[j]):
                group[find(i, group)] = find(j, group)
    out = []
    for g in sorted({find(i, group) for i in range(len(rules))}):
        mine = [r for i, r in enumerate(rules) if find(i, group) == g]
        hs, vs = [r[1:] for r in mine if r[0] == "h"], [r[1:] for r in mine if r[0] == "v"]
        if not hs or not vs:
            continue
        ys, xs = _clusters([h[0] for h in hs]), _clusters([v[0] for v in vs])
        # A table carried over from the page before has no rule over its first row.
        tops = [v[1] for v in vs if v[1] < ys[0] - 8]
        if len(tops) >= 2 and max(tops) - min(tops) <= tol:
            hs.append((min(tops), xs[0], xs[-1]))
            ys = [min(tops), *ys]
        # Tables set one straight under another share a rule, not their columns.
        kept = [{i for i, x in enumerate(xs) if any(abs(v[0] - x) <= tol and v[1] <= (a + b) / 2 <= v[2] for v in vs)}
                for a, b in zip(ys, ys[1:])]
        for i in range(1, len(kept)):
            over, under = kept[i - 1], kept[i]
            short = under < over and under == {x for x in over if x <= max(under)}    # its last column runs out
            if len(over) > 1 and len(under) > 1 and not short and (max(over) != max(under) or not (over <= under or under <= over)):
                return sorted((g for part in (
                    ([h for h in across if h[0] <= ys[i] + tol], [(x, a, min(b, ys[i])) for x, a, b in down if a < ys[i] - tol]),
                    ([h for h in across if h[0] >= ys[i] - tol], [(x, max(a, ys[i]), b) for x, a, b in down if b > ys[i] + tol]))
                    for g in rule_grids(*part, tol)), key=lambda g: g.bbox[1])
        n, m = len(ys) - 1, len(xs) - 1
        if n < 1 or m < 1:
            continue
        cell = list(range(n * m))
        for a in range(n):
            for b in range(m):
                y, x = (ys[a] + ys[a + 1]) / 2, (xs[b] + xs[b + 1]) / 2
                if b + 1 < m and not any(abs(v[0] - xs[b + 1]) <= tol and v[1] <= y <= v[2] for v in vs):
                    cell[find(a * m + b + 1, cell)] = find(a * m + b, cell)
                if a + 1 < n and not any(abs(h[0] - ys[a + 1]) <= tol and h[1] <= x <= h[2] for h in hs):
                    cell[find((a + 1) * m + b, cell)] = find(a * m + b, cell)
        spans: dict[int, list] = {}
        for a in range(n):
            for b in range(m):
                spans.setdefault(find(a * m + b, cell), []).append((a, b))
        rows = [RuledRow([None] * m) for _ in range(n)]
        for places in spans.values():
            a0, b0 = min(p[0] for p in places), min(p[1] for p in places)
            a1, b1 = max(p[0] for p in places), max(p[1] for p in places)
            rows[a0].cells[b0] = (xs[b0], ys[a0], xs[b1 + 1], ys[a1 + 1])
        out.append(RuledGrid((xs[0], ys[0], xs[-1], ys[-1]), rows, n, m))
    return out


def page_rules(page, foot: float) -> tuple[list[tuple], list[tuple]]:
    """The horizontal and vertical rules a page draws: lines, thin fills and the sides
    of boxes, those end to end on one line joined."""
    across, down = [], []
    for d in page.get_drawings():
        if d["rect"].y0 > page.rect.height - foot or _paper_white(d):
            continue
        for it in d["items"]:
            if it[0] == "l":
                a, b = it[1], it[2]
                if abs(a.y - b.y) < 1:
                    across.append((a.y, min(a.x, b.x), max(a.x, b.x)))
                elif abs(a.x - b.x) < 1:
                    down.append((a.x, min(a.y, b.y), max(a.y, b.y)))
            elif it[0] == "re":
                q = it[1]
                if q.height < 2.5:
                    across.append(((q.y0 + q.y1) / 2, q.x0, q.x1))
                    if q.width >= 2.5:
                        continue
                if q.width < 2.5:
                    down.append(((q.x0 + q.x1) / 2, q.y0, q.y1))
                elif q.height >= 2.5 and d.get("color"):
                    across += [(q.y0, q.x0, q.x1), (q.y1, q.x0, q.x1)]
                    down += [(q.x0, q.y0, q.y1), (q.x1, q.y0, q.y1)]
    def joined(rules):
        out: list[list[float]] = []
        for at, a, b in sorted(rules, key=lambda r: (round(r[0]), r[1])):
            for o in out[-6:]:
                if abs(o[0] - at) < 1.2 and a <= o[2] + 2.5 and b >= o[1] - 2.5:
                    o[1], o[2] = min(o[1], a), max(o[2], b)
                    break
            else:
                out.append([at, a, b])
        return [tuple(o) for o in out if o[2] - o[1] > 5]
    return joined(across), joined(down)


def ruled_table(table, words: list[Word], body: float | None = None, by_line: bool = False) -> list[list[str]] | None:
    """A ruled table's cells, a row that lumps several printed lines split back
    (`by_line`: even where some of its cells hold fewer lines than others)."""
    rows: list[list[str]] = []
    for tr in table.rows:
        cells = []
        for box in tr.cells:
            cells.append(cell_lines([w for w in words if _inside(w, box, 0.5)], body) if box else [])
        counts = [len(c) for c in cells if c]
        n = max(counts, default=0)
        most = [c for c in cells if len(c) == n]
        figures = sum(bool(NUMERIC.match(t)) for c in most for _, t in c)
        if n >= 2 and len(most) >= 2 and figures >= 0.5 * n * len(most) and all(k in (0, 1, n) for k in map(len, cells)):
            lead = most[0]
            for i in range(n):
                line = []
                for c in cells:
                    if len(c) == n:
                        line.append(c[i][1])
                    else:
                        hit = [t for b, t in c if abs(b - lead[i][0]) < 4]
                        line.append(hit[0] if hit else "")
                rows.append(line)
        elif by_line and sum(len(c) >= 3 and sum(bool(NUMERIC.match(t)) for _, t in c) > 0.6 * len(c) for c in cells) >= 2:
            for at in _clusters([b for c in cells for b, _ in c], 4):
                rows.append([" ".join(t for b, t in c if abs(b - at) < 4) for c in cells])
        else:
            rows.append([" ".join(t for _, t in c) for c in cells])
    rows = [r for r in rows if any(r)]
    if by_line and rows and not rows[0][0] and all(rows[0][1:]) and all(r[0] for r in rows[1:]):
        return rows        # labels under a blank corner, the rest left to be filled in
    return squeeze_columns(rows) if rows else None


def _paper_white(d: dict) -> bool:
    """The white a word processor paints behind each line: a fill nobody sees."""
    return not d.get("color") and d.get("fill") is not None and min(d["fill"]) > 0.98


def picture_regions(page, tables: list, foot: float = 0) -> list[tuple[float, float, float, float]]:
    """Charts and pasted pictures: embedded images of a useful size, and drawings
    that aren't rules and boxes. `foot` is the depth of a page footer drawn in
    colour (the CIA's 2024 papers): with it, nothing drawn in the footer is a picture,
    and the white painted behind the text no longer ties the page to one."""
    out = []
    H = page.rect.height
    for info in page.get_image_info():
        x0, y0, x1, y1 = info["bbox"]
        if x1 - x0 > 90 and y1 - y0 > 35 and y0 > 40 and y1 < H - 40:
            out.append((x0, y0, x1, y1))
    paths = page.get_drawings()
    if foot:
        paths = [d for d in paths if d["rect"].y0 < H - foot and not _paper_white(d)]
    if len(paths) < 20000:  # a scatter plot draws one path a point (CIA F1ILA June 2025 Q4 has 10,000)
        odd = []
        for d in paths:
            r = d["rect"]
            slanted = sum(1 for it in d["items"] if it[0] == "c" or (
                it[0] == "l" and abs(it[1].x - it[2].x) > 3 and abs(it[1].y - it[2].y) > 3))
            if slanted:
                odd.append((r.x0, r.y0, r.x1, r.y1, slanted))
        groups: list[list[float]] = []
        for x0, y0, x1, y1, n in odd:
            for g in groups:
                if x0 < g[2] + 40 and x1 > g[0] - 40 and y0 < g[3] + 40 and y1 > g[1] - 40:
                    g[0], g[1], g[2], g[3] = min(g[0], x0), min(g[1], y0), max(g[2], x1), max(g[3], y1)
                    g[4] += n
                    break
            else:
                groups.append([x0, y0, x1, y1, n])
        for x0, y0, x1, y1, n in groups:
            if n < 2 or x1 - x0 < 60 or y1 - y0 < 30:
                continue
            for d in paths:  # the frame, axes and bars that belong to the curve
                r = d["rect"]
                if r.x0 < x1 + 25 and r.x1 > x0 - 25 and r.y0 < y1 + 25 and r.y1 > y0 - 25 and r.height < 420:
                    x0, y0, x1, y1 = min(x0, r.x0), min(y0, r.y0), max(x1, r.x1), max(y1, r.y1)
            out.append((x0, y0, x1, y1))
    if foot:   # a bar chart: a frame round a good many coloured bars
        bars = [it[1] for d in paths for it in d["items"] if d.get("fill") and max(d["fill"]) - min(d["fill"]) > 0.2 and it[0] == "re"]
        for d in paths:
            r = d["rect"]
            if 150 < r.width < 480 and 100 < r.height < 380 and sum(r.contains(b) for b in bars) >= 8:
                out.append((r.x0, r.y0, r.x1, r.y1))
    merged: list[list[float]] = []
    for b in sorted(out, key=lambda b: b[1]):
        for m in merged:
            if b[0] < m[2] + 8 and b[2] > m[0] - 8 and b[1] < m[3] + 8 and b[3] > m[1] - 8:
                m[0], m[1], m[2], m[3] = min(m[0], b[0]), min(m[1], b[1]), max(m[2], b[2]), max(m[3], b[3])
                break
        else:
            merged.append(list(b))
    return [tuple(m) for m in merged]


def plain(words: list[Word]) -> str:
    return re.sub(r"\s+", " ", " ".join(w.text for w in words)).strip()


def code_listings(page) -> list[tuple[str, tuple]]:
    """A program and what it printed, set in Courier over several lines: as set, in a fence."""
    lines = [(ln["bbox"], "".join(s["text"] for s in ln["spans"])) for b in page.get_text("dict")["blocks"]
             for ln in b.get("lines", []) if ln["spans"] and all("Courier" in s["font"] or not s["text"].strip() for s in ln["spans"])
             and any("Courier" in s["font"] for s in ln["spans"])]
    runs: list[list] = []
    for box, text in sorted(lines, key=lambda ln: (round(ln[0][1]), ln[0][0])):
        if runs and abs(box[1] - runs[-1][-1][0][1]) < 3:    # the rest of a line, after a tab
            runs[-1][-1] = (runs[-1][-1][0], f"{runs[-1][-1][1]} {text}")
        elif runs and box[1] - runs[-1][-1][0][3] < 6 and abs(box[0] - runs[-1][0][0][0]) < 3:
            runs[-1].append((box, text))
        else:
            runs.append([(box, text)])
    out = []
    for run in runs:
        while run and not run[-1][1].strip():
            run.pop()
        if len(run) > 4:
            box = (min(b[0] for b, _ in run), run[0][0][1], page.rect.width - 40, run[-1][0][3])
            out.append(("```text\n" + "\n".join(t.rstrip() for _, t in run) + "\n```", box))
    return out


def page_blocks(page, number: int, furniture=None, foot: float = 0, tex: bool = False, cuts: list[tuple] = ()) -> list[Block]:
    """A page's blocks. `cuts` are boxes to keep whole: `(x0, y0, x1, y1)` as a picture,
    with `"prose"` after it as one paragraph, with a list of column edges and a number of
    heading lines after it as an unruled table. Two options, off for the SOA's papers and the CIA's solved ones:
    `foot`, the depth of a footer the page draws in colour, which also reads a ruled
    table row for row as it is ruled (its title set above it) and a bar chart as a
    picture; and `tex`, mathematics set in Cambria Math written as TeX where it can be."""
    words = page_words(page, tex)
    if foot:
        words = [w for w in words if w.y0 < page.rect.height - foot]
    body = body_size(words)
    if furniture:
        words = furniture(words, page.rect.height)
    blocks: list[Block] = []
    for *box, how in [(*c, None) if len(c) == 4 else (*c[:4], c[4:]) for c in cuts]:
        held = [w for w in words if _inside(w, box, 0)]
        words = [w for w in words if not _inside(w, box, 0)]
        if how is None:
            blocks.append(Block("image", "", number, *box, boxes=[[number, *box]], alt="chart"))
        elif how == ("prose",):
            blocks.append(Block("text", " ".join(t for _, t in cell_lines(held, body)), number, *box))
        else:
            blocks.append(Block("table", table_md(columns_at(held, body, *how)), number, *box))
    if foot:
        for text, box in code_listings(page):
            words = [w for w in words if not _inside(w, box, 1)]
            blocks.append(Block("text", text, number, *box))
    kept_whole = [(b.x0, b.y0, b.x1, b.y1) for b in blocks]
    def clear(box):
        return not any(box[0] < k[2] and box[2] > k[0] and box[1] < k[3] and box[3] > k[1] for k in kept_whole)
    # 1. pictures
    # The optional layout model, where it is installed, finds the same ruled
    # tables here nine times slower.
    import pymupdf
    pymupdf._get_layout = None
    tables = []
    try:
        found = rule_grids(*page_rules(page, foot)) if foot else page.find_tables().tables
        tables = [t for t in found if t.col_count > (0 if foot else 1) and t.row_count > (2 if t.col_count == 1 else 1)]
    except Exception:  # a page PyMuPDF's finder can't read has no ruled tables
        tables = []
    tables = [t for t in tables if clear(t.bbox)]
    for box in picture_regions(page, tables, foot):
        if not clear(box):
            continue
        wide = (box[0] - 12, box[1] - 12, box[2] + 12, box[3] + 12)
        hit = [w for w in words if _inside(w, wide, 0)]
        # A line of text just clear of the picture isn't its label when the line runs on past it.
        hit = [w for w in hit if _inside(w, box, 0) or w.y0 < box[3] and w.y1 > box[1]
               or all(_inside(o, wide, 0) for o in words if abs(o.base - w.base) < 2)]
        x0 = min([box[0]] + [w.x0 for w in hit]); x1 = max([box[2]] + [w.x1 for w in hit])
        y0 = min([box[1]] + [w.y0 for w in hit]); y1 = max([box[3]] + [w.y1 for w in hit])
        words = [w for w in words if not any(w is h for h in hit)]
        tables = [t for t in tables if not (t.bbox[1] < y1 and t.bbox[3] > y0 and t.bbox[0] < x1 and t.bbox[2] > x0)]
        blocks.append(Block("image", "", number, x0, y0, x1, y1, boxes=[[number, x0, y0, x1, y1]], alt="chart"))
    # 2. ruled tables
    for t in tables:
        box = t.bbox
        hit = [w for w in words if _inside(w, box)]
        if len(hit) < 4:
            continue
        rows = ruled_table(t, hit, body, bool(foot))
        title = []
        if foot and rows:
            if t.col_count == 1:
                if len(rows) > 2 and all(len(row) == 1 and len(row[0]) < 90 for row in rows):
                    words = [w for w in words if not any(w is h for h in hit)]
                    blocks.append(Block("table", table_md(rows), number, *box))
                continue
            top = [c for c in t.rows[0].cells if c]
            if len(top) == 1 and len(t.rows) > 2:   # one cell across the table: its title
                title = [w for w in hit if _inside(w, top[0], 0.5)]
                rows = ruled_table(t, [w for w in hit if not any(w is h for h in title)], body, True)
                rest = [w for w in hit if not any(w is h for h in title)]
            else:
                rest = hit
        if rows and suspicious(rows):  # columns the rules don't mark
            loose = [r for r in build_rows(rest if foot else hit, body)]
            segs = [[(a, b, words_md(ws, r.script)) for a, b, ws in segments(r, 7)] for r in loose]
            if segs:
                again = join_wrapped(grid(segs), [r.base for r in loose], body)
                if not suspicious(again):
                    rows = again
        if not rows or len(rows[0]) < 2 or len(rows) < 2:
            continue
        # a box drawn round prose is not a table
        longest = max(len(c) for r in rows for c in r)
        if longest > 420 and len(rows) < 3:
            continue
        words = [w for w in words if not any(w is h for h in hit)]
        if foot:
            head = [w for w in rest if w.base < min(v.base for v in rest) + 3]
            if len(rows[0]) != 2 or all(w.bold for w in head) or rows[0][0] == "" or _names_columns(rows):
                rows = headless(rows)
            else:
                rows = [["", ""], *rows]
            if title:
                x0, y0 = min(w.x0 for w in title), min(w.y0 for w in title)
                said = " ".join(t for _, t in cell_lines(title, body))
                blocks.append(Block("text", said, number, x0, y0, max(w.x1 for w in title), y0 + 5, bold=True))
                box, hit = (box[0], y0 + 6, box[2], box[3]), rest
        else:
            rows = headless(merge_header(rows))
        if suspicious(rows) or shredded(rows) or not holds(rows, hit) or any(w.math for w in hit) and not set_in_tex(rows, hit):
            blocks.append(Block("image", "", number, box[0], box[1], box[2], box[3],
                                boxes=[[number, *box]], alt="table"))
        else:
            blocks.append(Block("table", table_md(rows), number, box[0], box[1], box[2], box[3]))
    # 3. the lines left
    rows = build_rows(words, body)
    if tex:
        for r in rows:
            if not any(w.tex for w in r.words):
                continue
            if settable(r):
                for w in r.words:
                    w.math = False
            else:
                r.broken = True
    fences = sorted((b.y0, b.y1) for b in blocks)
    i = 0
    while i < len(rows):
        r = rows[i]
        # an equation: the fragments' lines, whole
        if r.broken or any(w.math for w in r.words):
            j = i + 1
            top, bottom = r.y0, r.y1
            group = [r]
            while j < len(rows):
                n = rows[j]
                overlaps = n.y0 < bottom - 0.3 * n.size
                more = (n.broken or any(w.math for w in n.words)) and n.y0 - bottom < 10 or (is_fragment(n) and n.y0 - bottom < 3)
                if not (overlaps or more):
                    break
                if any(bottom <= f[0] <= n.y0 for f in fences):
                    break
                group.append(n)
                top, bottom = min(top, n.y0), max(bottom, n.y1)
                j += 1
            ws = [w for g in group for w in g.words]
            first = segments(group[0])[0]
            marker = plain(first[2])
            block = Block("image", "", number, min(w.x0 for w in ws), top, max(w.x1 for w in ws), bottom,
                          italic=all(w.italic for w in ws if not w.math), alt="equation")
            if MARKER.match(marker) and first[1] < min((w.x0 for w in ws if w not in first[2]), default=0):
                block.marker = marker
                block.x0 = min(w.x0 for w in ws if w not in first[2])
            block.boxes = [[number, block.x0, top, block.x1, bottom]]
            blocks.append(block)
            i = j
            continue
        # an unruled table: lines of several columns that line up
        j = i
        run: list[list[tuple[float, float, str]]] = []
        tops: list[float] = []
        used: list[Row] = []
        while j < len(rows):
            n = rows[j]
            if n.broken or any(w.math for w in n.words):
                break
            if used and (n.base - used[-1].base > 2.4 * n.size or any(used[-1].y1 - 2 <= f[0] <= n.y0 + 2 for f in fences)):
                break
            segs = segments(n)
            head = plain(segs[0][2])
            if MARKER.match(head) and len(segs) <= 2 or head in BULLETS:
                break
            if len(segs) < 2:
                # a value's second line, under the value
                if used and n.base - used[-1].base < 1.35 * n.size and n.x0 > used[0].x0 + 40 \
                        and any(abs(n.x0 - a) < 4 for a, _, _ in segments(used[-1])[-1:]):
                    run.append([(a, b, words_md(ws, n.script)) for a, b, ws in segs])
                    tops.append(n.base)
                    used.append(n)
                    j += 1
                    continue
                # one lone cell may sit inside a table: a heading over columns
                nxt = rows[j + 1] if j + 1 < len(rows) else None
                inside = used and nxt is not None and len(segments(nxt)) >= 2 and nxt.base - n.base < 1.6 * n.size \
                    and not nxt.broken and n.x1 - n.x0 < 200 and n.x0 > used[0].x0 + 20
                if not inside:
                    break
            run.append([(a, b, words_md(ws, n.script)) for a, b, ws in segs])
            tops.append(n.base)
            used.append(n)
            j += 1
        if len(run) >= 2 and sum(any(t.startswith("=") for _, _, t in r_) for r_ in run) >= 0.4 * len(run):
            # working set out in columns: a line of it is a line
            for u in used:
                blocks.append(Block("line", words_md(u.words, u.script), number, u.x0, u.y0, u.x1, u.y1,
                                    italic=all(w.italic for w in u.words), alt=str(u.x0)))
                blocks[-1].kind = "text"
            i = j
            continue
        if len(run) >= 2:
            g = grid(run)
            g = merge_header(join_wrapped(g, tops, used[0].size))
            cols = len(g[0])
            if cols >= 2 and len(g) >= 2:
                x0, x1 = min(u.x0 for u in used), max(u.x1 for u in used)
                figs = sum(bool(NUMERIC.match(c)) for r_ in g for c in r_)
                if cols == 2 and figs < len(g) and not any("=" in r_[1][:2] for r_ in g):
                    # a label and its value, line by line
                    md = table_md([["", ""]] + g)
                else:
                    md = table_md(g)
                kind = "image" if suspicious(g) or not holds(g, [w for u in used for w in u.words]) else "table"
                b = Block(kind, md if kind == "table" else "", number, x0, used[0].y0, x1, used[-1].y1,
                          italic=all(w.italic for u in used for w in u.words), alt="table")
                if kind == "image":
                    b.boxes = [[number, x0, used[0].y0, x1, used[-1].y1]]
                blocks.append(b)
                i = j
                continue
        # a paragraph's line
        segs = segments(r, 7)
        head = plain(segs[0][2])
        marker = ""
        body = r.words
        if head and head[0] in BULLETS or head == "o" and len(r.words) > 1:
            marker = "•" if head != "o" else "o"
            body = r.words[1:]
            if len(r.words[0].text) > 1:   # the bullet is set against its first word
                w0 = r.words[0]
                body = [Word(w0.text[1:], w0.x0 + 5, w0.y0, w0.x1, w0.y1, w0.base, w0.size, w0.italic, w0.bold)] + r.words[1:]
        elif r.words and MARKER.match(r.words[0].text) and (len(r.words) == 1 or r.words[1].x0 - r.words[0].x1 > 2):
            marker = r.words[0].text
            body = r.words[1:]
        md = words_md(body, r.script) if body else ""
        letters = [w for w in body if re.search(r"[A-Za-z]", w.text)] or body
        blocks.append(Block("line", md, number, body[0].x0 if body else r.x1, r.y0, r.x1, r.y1,
                            italic=bool(letters) and sum(w.italic for w in letters) > 0.6 * len(letters),
                            bold=bool(letters) and all(w.bold for w in letters), marker=marker))
        blocks[-1].alt = str(r.x0)
        blocks[-1].size = r.size
        i += 1
    blocks.sort(key=lambda b: b.y0 + (min(b.y1 - b.y0, 10)) * 0.5)
    return blocks


def reflow(blocks: list[Block], right: float | None = None) -> list[Block]:
    """Printed lines → paragraphs. A line joins the one above when that one ran
    to the margin, or when it hangs under the same indent mid-sentence."""
    lines = [b for b in blocks if b.kind == "line"]
    if right is None:
        ends = sorted(b.x1 for b in lines)
        right = ends[int(0.93 * (len(ends) - 1))] if ends else 540
    out: list[Block] = []
    prev: Block | None = None
    for b in blocks:
        if b.kind != "line":
            out.append(b)
            prev = None
            continue
        if prev is not None and not b.marker:
            same_page = b.page == prev.page
            gap = b.y0 - prev.y1 if same_page else 0
            h = b.y1 - b.y0
            ran_on = prev.x1 > right - 85
            aligned = abs(b.x0 - prev.x0) < 14 or (out[-1].marker and abs(b.x0 - out[-1].x0) < 26)
            ended = re.search(r"[.:?!;]$", prev.md) is not None
            lower = bool(re.match(r"[a-z(\d]", b.md))
            style = b.italic == prev.italic or not ended
            bold_head = prev.bold and not b.bold and ended
            join = False
            aligned = aligned and abs(b.size - prev.size) < 1.6
            if aligned and not bold_head and style and gap < 0.45 * h:
                join = ran_on or (lower and not ended)
            if re.match(r"^\W{0,3}=|^[^=]{1,45} = ", b.md) and "=" in prev.md:
                join = False         # working: each step is a line
            if not same_page and aligned and not ended and lower and style:
                join = True
            if out[-1].md == "" and out[-1].marker and same_page and gap < 0.45 * h:
                join = True
            if join:
                last = out[-1]
                sep = "" if re.search(r"[A-Za-z]-$", last.md) else " "
                last.md = (last.md + sep + b.md).strip()
                last.bold = last.bold and b.bold
                last.x1, last.y1 = max(last.x1, b.x1), b.y1
                prev = Block("line", b.md, b.page, b.x0, b.y0, b.x1, b.y1, b.italic, b.bold, size=b.size)
                continue
        nb = Block("text", b.md, b.page, b.x0, b.y0, b.x1, b.y1, b.italic, b.bold, b.marker)
        nb.alt, nb.size = b.alt, b.size
        out.append(nb)
        prev = b
    return [b for b in out if b.md or b.marker or b.kind == "image"]

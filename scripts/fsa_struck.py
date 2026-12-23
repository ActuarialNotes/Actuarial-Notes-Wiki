#!/usr/bin/env python3
"""Question parts the SOA has struck out of a curated set but a bank still has.

The curated sets cross out a part that is no longer on the course. The line is a
drawing on the page, so the text extraction in `fsa_extract.py` can't see it (it
drops only the parts marked "NOT RELEVANT" in words). This compares every part in
a bank with the words that have a line through them.

    python3 scripts/fsa_struck.py                 # every bank
    python3 scripts/fsa_struck.py GH-201C         # one course

Each line is a question, then each part with the share of its question text that is
struck. 1.0 is a part that is gone from the course. A small share is wording the SOA
changed. Look at the page before changing a file. PyMuPDF, imported lazily.
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
ROOT = Path(__file__).resolve().parent.parent
BOILERPLATE = re.compile(r"response for this part|excel|show (?:all|your) work", re.I)
OWN_OR_SITTING = re.compile(r"-an-|-20\d\d(?:nov|mar|jul)-")
FLOOR = 0.15


def norm(text: str) -> str:
    return re.sub(r"[^a-z0-9]", "", text.lower())


def is_struck(word: tuple, lines: list[tuple]) -> bool:
    """Whether a rule runs through the middle of a word's box, over most of its width."""
    x0, y0, x1, y1 = word
    h = y1 - y0
    return any(y0 + .35 * h < y < y0 + .75 * h and min(x1, b) - max(x0, a) > .6 * (x1 - x0) for a, b, y in lines)


def rules(page) -> list[tuple]:
    out = []
    for g in page.get_drawings():
        for t in g["items"]:
            if t[0] == "l" and abs(t[1].y - t[2].y) < .6:
                out.append((min(t[1].x, t[2].x), max(t[1].x, t[2].x), t[1].y))
            elif t[0] == "re" and t[1].height < 1.6:
                out.append((t[1].x0, t[1].x1, (t[1].y0 + t[1].y1) / 2))
    return out


def words_of(path: str) -> list[tuple[str, bool]]:
    import pymupdf
    pymupdf.TOOLS.mupdf_display_errors(False)
    out = []
    for page in pymupdf.open(path):
        lines = rules(page)
        out += [(norm(w[4]), is_struck(w[:4], lines)) for w in page.get_text("words") if norm(w[4])]
    return out


def shares(body: str, words: list[tuple[str, bool]]) -> dict[str, float]:
    """Each part's label → the share of its question's words that are struck."""
    blob, at = "", []
    for j, (w, _) in enumerate(words):
        blob += w
        at += [j] * len(w)
    out = {}
    for part in re.split(r"^## Part ", body, flags=re.M)[1:]:
        label, _, rest = part.partition("\n")
        struck = total = 0
        for line in re.split(r"^### ", rest, flags=re.M)[0].split("\n"):
            if line.startswith("|") or BOILERPLATE.search(line):
                continue
            text = norm(re.sub(r"^\W*\(?[ivx]+\)\W", "", line))
            if len(text) < 18:
                continue
            i = blob.find(text)
            if i < 0:
                text = text[-35:]
                i = blob.find(text)
            if i < 0:
                continue
            hit = set(at[i:i + len(text)])
            total += len(hit)
            struck += sum(words[j][1] for j in hit)
        if total:
            out[label.split()[0]] = round(struck / total, 2)
    return out


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("course", nargs="*", help="GH-201C, CFE-201 …; every course when none is named")
    args = ap.parse_args(argv)
    import verify_sources as V
    man = json.loads((ROOT / "scripts/question_sources.json").read_text())
    docs = man.get("sources") or man.get("documents") or man
    docs = docs.items() if isinstance(docs, dict) else [(d["id"], d) for d in docs]
    want = {c.lower() for c in args.course}
    for sid, d in docs:
        if not sid.startswith("soa-") or not sid.endswith("-curated-questions") or not d["url"].endswith(".pdf"):
            continue
        course = re.sub(r"-(\d+)-([ciu])$", r"-\1\2", sid[4:-len("-curated-questions")])
        if want and course not in want:
            continue
        words = words_of(str(V.source_file(d["url"])))
        for f in sorted((ROOT / f"questions/exam-{course}").glob("*.md")):
            if OWN_OR_SITTING.search(f.name):
                continue
            got = shares(f.read_text().split("\n---\n", 1)[1], words)
            if any(v > FLOOR for v in got.values()):
                print(f.stem, " ".join(f"{k}={v}" for k, v in got.items()))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

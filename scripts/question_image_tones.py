"""Sort the question bank's images by how they can be shown in dark mode.

    python3 scripts/question_image_tones.py           # rewrite the JSON
    python3 scripts/question_image_tones.py --check   # fail if it is out of date

A question image is a scan cut from the examining body's PDF, white paper with
black print. In dark mode the app shows it one of two ways
(`docs/image-refresh-plan.md`, I4):

- **invert**: greyscale print on a white background. Inverting it turns the
  page black and the print white, so it sits on the app's ground like text.
- **plate** (everything else): a scan with colour, or a background that isn't
  white. Inverting would change what the examiners drew, so it is shown on a
  white plate instead.

The list of images to invert is written to
`quiz/src/data/questionImageTones.json`, which `components/MarkdownText.tsx`
reads. Light mode shows every image as it is. Needs Pillow.
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
OUT = REPO / "quiz/src/data/questionImageTones.json"
MEDIA_RE = re.compile(r"Media/[^)\s\"']+\.(?:png|jpe?g|gif|webp)", re.I)

# A pixel is "coloured" when its channels differ by more than this, and an
# image is coloured when more than this share of its pixels are. Anti-aliased
# print leaves a faint fringe of colour, which these sit above.
CHROMA = 60
COLOURED_SHARE = 0.005
# The paper is the image's most common shade, and it must be this bright.
WHITE_PAPER = 245


def referenced_images() -> list[str]:
    paths: set[str] = set()
    for md in (REPO / "questions").rglob("*.md"):
        for m in MEDIA_RE.finditer(md.read_text(encoding="utf-8")):
            paths.add(m.group(0))
    return sorted(paths)


def invertible(path: Path) -> bool:
    from PIL import Image

    with Image.open(path) as im:
        im = im.convert("RGBA")
        bg = Image.new("RGBA", im.size, (255, 255, 255, 255))
        rgb = Image.alpha_composite(bg, im).convert("RGB")
    rgb.thumbnail((400, 400))
    px = list(rgb.get_flattened_data() if hasattr(rgb, "get_flattened_data") else rgb.getdata())
    coloured = sum(1 for r, g, b in px if max(r, g, b) - min(r, g, b) > CHROMA)
    if coloured / len(px) > COLOURED_SHARE:
        return False
    counts: dict[int, int] = {}
    for r, g, b in px:
        shade = (r + g + b) // 3
        counts[shade] = counts.get(shade, 0) + 1
    paper = max(counts, key=counts.__getitem__)
    return paper >= WHITE_PAPER


def build() -> dict:
    invert = []
    for rel in referenced_images():
        f = REPO / rel
        if f.exists() and invertible(f):
            invert.append(f.name)
    return {"invert": sorted(invert)}


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--check", action="store_true")
    args = ap.parse_args()
    text = json.dumps(build(), indent=1, ensure_ascii=False) + "\n"
    if args.check:
        if not OUT.exists() or OUT.read_text(encoding="utf-8") != text:
            print(f"{OUT.relative_to(REPO)} is out of date; run {Path(__file__).name}")
            return 1
        print("question image tones up to date")
        return 0
    OUT.write_text(text, encoding="utf-8")
    n = len(json.loads(text)["invert"])
    print(f"{n} of {len(referenced_images())} images invert in dark mode")
    return 0


if __name__ == "__main__":
    sys.exit(main())

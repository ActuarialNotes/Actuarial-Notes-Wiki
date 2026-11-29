"""Build the Exam P figures demo page from the rendered Direction A set.

    python3 build.py   (run from the repo root's scratch; paths are absolute)
"""
import json, re, shutil, sys
from pathlib import Path

REPO = Path("/home/user/Actuarial-Notes-Wiki")
HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(REPO / "scripts")); sys.path.insert(0, str(REPO / "scripts/explorations"))

from figure_registry import REGISTRY  # noqa: E402
import figures_exam_p  # noqa: E402,F401
import importlib  # noqa: E402
from mass_kit import MASS  # noqa: E402
for m in sorted(p.stem for p in (REPO / "scripts/explorations").glob("mass_p_*.py")):
    importlib.import_module(m)


def slug(c):
    return re.sub(r"[^A-Za-z0-9\-]+", "_", c).strip("_")


old = [s for s in REGISTRY if s.build.__module__ == "figures_exam_p"]
new = {s.concept: s for s in MASS}
SECTIONS = [(0, "General probability"), (18, "Univariate random variables"),
            (43, "Insurance and risk management"), (50, "Multivariate random variables")]

(HERE / "new").mkdir(exist_ok=True); (HERE / "old").mkdir(exist_ok=True)
items = []
for i, spec in enumerate(old):
    sec = [name for start, name in SECTIONS if i >= start][-1]
    s = slug(spec.concept)
    shutil.copy(REPO / "Media/Figures" / f"{spec.slug}.svg", HERE / "old" / f"{s}.svg")
    n = new.get(spec.concept)
    if n:
        fig = n.build(); fig.alt = n.alt
        (HERE / "new" / f"{s}.svg").write_text(fig.svg(), encoding="utf-8")
    items.append({"name": spec.concept, "file": s, "section": sec,
                  "alt": n.alt if n else spec.alt, "oldAlt": spec.alt, "ready": bool(n)})

page = (HERE / "template.html").read_text(encoding="utf-8")
page = page.replace("/*DATA*/[]", json.dumps(items, ensure_ascii=False))
(HERE / "exam-p-figures.html").write_text(page, encoding="utf-8")
print(f"{sum(x['ready'] for x in items)} of {len(items)} redrawn")

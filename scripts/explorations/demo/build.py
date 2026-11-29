"""Build an exam's figures demo page from its rendered Direction A set.

    python3 build.py p     → exam-p-figures.html, new/ and old/
    python3 build.py fm    → exam-fm-figures.html, fm/new/ and fm/old/
"""
import importlib, json, re, shutil, sys
from pathlib import Path

REPO = Path("/home/user/Actuarial-Notes-Wiki")
HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(REPO / "scripts")); sys.path.insert(0, str(REPO / "scripts/explorations"))

from figure_registry import REGISTRY  # noqa: E402
from mass_kit import MASS  # noqa: E402

EXAMS = {
    "p": dict(module="figures_exam_p", prefix="mass_p_", out="exam-p-figures.html", dir="",
              title="Exam P figures", tab="Exam P Figures",
              sections=[(0, "General probability"), (18, "Univariate random variables"),
                        (43, "Insurance and risk management"), (50, "Multivariate random variables")],
              move={}),
    "fm": dict(module="figures_exam_fm", prefix="mass_fm_", out="exam-fm-figures.html", dir="fm/",
               title="Exam FM figures", tab="Exam FM Figures",
               sections=[(0, "Interest theory"), (23, "Annuities"), (41, "Loans"), (51, "Bonds"),
                         (68, "Duration and immunization")],
               move={"Annuity Immediate": "Annuities"}),   # registered last, belongs after it
    "mas1": dict(module="figures_exam_mas_i", prefix="mass_mas1_", out="exam-mas-i-figures.html",
                 dir="mas1/", title="Exam MAS-I figures", tab="Exam MAS-I Figures",
                 sections=[(0, "Probability models"), (17, "Statistics"),
                           (41, "Extended linear models")],
                 move={}),
    "mas2": dict(module="figures_exam_mas_ii", prefix="mass_mas2_", out="exam-mas-ii-figures.html",
                 dir="mas2/", title="Exam MAS-II figures", tab="Exam MAS-II Figures",
                 sections=[(0, "Credibility"), (13, "Linear mixed models"),
                           (23, "Statistical learning"), (56, "Time series")],
                 move={}),
    "5": dict(module="figures_exam_5", prefix="mass_e5_", out="exam-5-figures.html",
              dir="e5/", title="Exam 5 figures", tab="Exam 5 Figures",
              sections=[(0, "Ratemaking"), (60, "Estimating claim liabilities")],
              move={}),
    "6c": dict(module="figures_exam_6c", prefix="mass_6c_", out="exam-6c-figures.html",
               dir="e6c/", title="Exam 6C figures", tab="Exam 6C Figures",
               sections=[(0, "Regulation and insurance law"), (42, "Government and industry programs"),
                         (59, "Financial reporting and solvency")],
               move={}),
}


def slug(c):
    return re.sub(r"[^A-Za-z0-9\-]+", "_", c).strip("_")


def main(key):
    ex = EXAMS[key]
    importlib.import_module(ex["module"])
    for m in sorted(p.stem for p in (REPO / "scripts/explorations").glob(ex["prefix"] + "*.py")):
        importlib.import_module(m)
    if key == "p":
        importlib.import_module("mass_p_examples")
    old = [s for s in REGISTRY if s.build.__module__ == ex["module"]]
    for name, after in ex["move"].items():
        spec = next(s for s in old if s.concept == name)
        old.remove(spec)
        old.insert(next(i for i, s in enumerate(old) if s.concept == after) + 1, spec)
    new = {s.concept: s for s in MASS}
    base = HERE / ex["dir"]
    for d in ("new", "old"):
        shutil.rmtree(base / d, ignore_errors=True); (base / d).mkdir(parents=True)
    items = []
    for i, spec in enumerate(old):
        sec = [name for start, name in ex["sections"] if i >= start][-1]
        s = slug(spec.concept)
        shutil.copy(REPO / "Media/Figures" / f"{spec.slug}.svg", base / "old" / f"{s}.svg")
        n = new.get(spec.concept)
        if n:
            fig = n.build(); fig.alt = n.alt
            (base / "new" / f"{s}.svg").write_text(fig.svg(), encoding="utf-8")
        items.append({"name": spec.concept, "file": s, "section": sec,
                      "alt": n.alt if n else spec.alt, "oldAlt": spec.alt, "ready": bool(n)})
    page = (HERE / "template.html").read_text(encoding="utf-8")
    page = page.replace("/*DATA*/[]", json.dumps(items, ensure_ascii=False))
    page = page.replace("<title>Exam P Figures</title>", f"<title>{ex['tab']}</title>")
    page = page.replace("<h1>Exam P figures</h1>", f"<h1>{ex['title']}</h1>")
    page = page.replace("Every Exam P concept figure", f"Every {ex['title'].split(' figures')[0]} concept figure")
    page = page.replace("const src = (dir, it) => `${dir}/", "const src = (dir, it) => `" + ex["dir"] + "${dir}/")
    page = page.replace("'pfig-", f"'{key}fig-")
    (HERE / ex["out"]).write_text(page, encoding="utf-8")
    print(f"{ex['title']}: {sum(x['ready'] for x in items)} of {len(items)} redrawn")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "p")

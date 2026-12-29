---
paths:
  - "Media/**"
  - "scripts/{generate_concept_figures,figure_*}.py"
  - "scripts/figures/**"
  - "quiz/src/components/wiki/FigureFold.tsx"
  - "quiz/src/hooks/useFiguresCollapsed.ts"
---

# Generated concept figures

- `docs/concept-figures.md` — the **generated concept figures**: one SVG per Exam P / FM /
  MAS-I / MAS-II / 5 / 6C concept in `Media/Figures/`, drawn by
  `scripts/generate_concept_figures.py` on top of the dependency-free
  `scripts/figure_kit.py`. Each is **one picture and nothing else** — no title, formula,
  caption or table; labels of a word or two where the picture needs them, and the words
  in the `alt` text. Read before editing a figure — they are generated, so a hand edit
  to an SVG is lost on the next run.

- `generate_concept_figures.py` (+ `figure_kit.py`, `figure_registry.py` and the builders in
  `scripts/figures/`: `mass_kit.py` and one `mass_<exam>_<n>.py` per batch of an exam's
  concepts) draws the per-concept SVGs in `Media/Figures/` and inserts their embeds. Every
  figure is black and white in the **Mass** style (ink and ground only, no grey — the test
  fails one that draws grey); read `scripts/figures/BRIEF.md` before drawing one. The figures
  are **generated** — edit the builder, not the SVG. See `docs/concept-figures.md`. Each figure
  **plays in** once, in the steps its builder sets out, so the motion explains the idea (CSS in the
  SVG, written by `figure_kit.py`; choreography must leave the still unchanged: `mass_still.py`;
  the finished picture must be the plain markup, and reduced motion gets no animation). In the app
  a figure is shown by default under a small **Hide figure** link at the top right that stays put and reads **Show figure** once hidden, one
  choice for the concept page and the reader (`components/wiki/FigureFold.tsx`,
  `hooks/useFiguresCollapsed.ts`; `docs/image-refresh-plan.md`).

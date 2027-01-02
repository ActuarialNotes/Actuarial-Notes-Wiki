---
paths:
  - "quiz/src/lib/{vaultMath,formula,displayMath,mathFocus,imageFocus,distribution}*"
  - "quiz/src/components/{MathFocus,ImageFocus,FormulaSymbols,MarkdownText,MarkdownCallout}*"
  - "quiz/src/components/learn/Formula*"
  - "quiz/src/components/wiki/{Distribution,WikiArticle}*"
  - "quiz/e2e/{formula-sheet,math-focus}.spec.ts"
  - "quiz/src/lib/{printBook,printDistributions}*"
  - "quiz/src/data/workbookProblems*"
  - "quiz/scripts/study-guide-{book,box}.mjs"
---

# Rendered math, formula sheets, simulators and image zoom

- `vaultMath.ts` — normalises the vault's math delimiters into the shapes `remark-math`
  can tokenise. The content is authored for Obsidian, whose math parser is looser: an
  escaped dollar inside inline math (`$\$400$` — currency is everywhere in ratemaking
  examples) closes the span early and swallows the rest of the sentence as italic "math",
  and a multi-line `$$\begin{align*}` block whose fence is not alone on its line loses the
  `\begin` as fence *meta* and runs to the end of the page. Both render as red KaTeX error
  text. `normalizeVaultMath` is applied by `WikiArticle` and `MarkdownText` before parsing;
  it only ever moves delimiters, never edits a LaTeX body, and is idempotent. Write the
  vault the Obsidian way — this module is what makes that render. Its last pass,
  `formulaBoxes.ts`, gives **every equation its own formula box**: a `> $$…$$` box holding
  several equations (more `$$` lines, or `a = 1, \qquad b = 2` on one line, or an `aligned`
  block whose rows each have their own left-hand side) is split at render time — never in
  the vault, so no page's fact check goes stale. It splits only at top-level separators, only
  between pieces that each carry an `=`, and keeps an index range (`k = 1, 2, \ldots`) and
  anything with an implication arrow whole; `formulaBoxes.test.ts` holds it to the vault.
  Because a one-line `$$…$$` parses as *inline* math, KaTeX would typeset every formula box in
  text style (a small ∫ with its limits beside it, shrunk fractions); `displayMath.ts`
  (`remarkDisplayFormulaBoxes`, after `remark-math` in `WikiArticle` and block `MarkdownText`)
  prefixes `\displaystyle` to every `$$` span written on a line of its own, and breaks the line
  either side of one that shares a paragraph with prose or with more lines of working.

- `docs/formula-sheet.md` — an exam's **Formula sheet** (`/wiki/formulas/<exam page>`, lazy, free; a
  button in the exam page's header, `components/learn/FormulaSheetButton.tsx`): every formula box of its concept pages in syllabus order, All /
  Know (Level 2 up) / Don't know yet, Main formulas (the default) or All formulas. **Open PDF**
  makes the PDF in the browser (`lib/formulaPdf.ts`, read off the sheet the browser typeset) and opens it in the
  app's PDF viewer, which downloads it, with the logo and name on every page. Each exam's sheet is a search result of its own (`formulaSheetSeo`; docs/seo.md). Derived, nothing authored (`lib/formulaSheet.ts`, pure and tested); the paper is
  `components/learn/FormulaPrintSheet.tsx`. Read before touching its print CSS: the traps are there.

- `docs/formula-symbols.md` — **what each symbol of a magnified formula means**: rows under the
  formula in math focus mode, read off the concept page's own bullets and lead-in sentence
  (`lib/formulaSymbols.ts`, pure and tested over the vault), gaps filled from other pages with the same
  formula (`virtual:formula-pages`). A symbol no page defines is left out, never guessed; a row is
  fixed by editing the page's bullet.

- `docs/distribution-simulators.md` — the **interactive distribution simulators** that replace the
  static `Media/*_pdf.svg` / `*_pmf.svg` embeds on the distribution concept pages: parameter
  sliders, live moments, PDF↔CDF, and a Monte-Carlo histogram. Read before touching
  `lib/distribution*.ts` or adding a distribution.

- `distributionMath.ts` / `distributions.ts` / `distributionPlot.ts` — the distribution-simulator
  engine: special functions + seeded samplers, the per-distribution spec catalogue (with the
  `Media/*.svg` → spec map), and the pure curve/histogram/tick helpers the SVG reads. Rendered by
  `components/wiki/DistributionSimulator.tsx`. See `docs/distribution-simulators.md`.

- `mathFocus.ts` — math focus mode: tapping a rendered equation magnifies it in a
  full-screen overlay with Previous/Next through the equations around it. This module
  is the decision layer (what counts as a hit, which equations form one set, how far
  to scale); `components/MathFocus.tsx` is the single delegated click listener mounted
  in `App`, and `components/MathFocusOverlay.tsx` is the overlay. It works on *any*
  surface that renders KaTeX because nothing opts in: a formula box is marked
  `data-math-block` by `MarkdownCallout`, a container that groups equations into one
  prev/next set is marked `data-math-scope` (`WikiArticle`, `MarkdownText`, and the
  popup/flashcard bodies that stack several of them), and `data-math-magnify="none"`
  opts a subtree out. Note the vault writes formulas as `> $$…$$` on one line, which
  remark parses as *inline* math — so equations are matched on `.katex`, not
  `.katex-display`.

- `imageFocus.ts` — image focus: tapping a figure opens it in the full-screen
  `ImageGalleryModal` (pan/zoom, Previous/Next), so the diagrams the exam banks ship
  with are readable on a phone. Same shape as math focus — this module is the decision
  layer, `components/ImageFocus.tsx` is the single delegated click listener mounted in
  `App` — but the *opposite* default: an avatar, a cosmetic and an exam diagram are all
  `<img>`, so nothing is clickable until a surface opts in by marking its images
  `data-zoomable`. `MarkdownText` does that for every rendered markdown image, which is
  what makes a quiz stem, a part and an explanation tappable; `data-image-scope` groups
  the images that step together, and `data-image-zoom="none"` opts a subtree out. An
  image inside a control (an answer option) is that control's label and never opens.
- `docs/study-guide-book.md` — **the printed workbooks** (`npm run book`; Exams P and FM, boxed as the
  *Preliminary Actuarial Exam Starter Pack* by `npm run book:box`; not yet sold): a coil-bound book, a concept to a
  spread with ruled notes at the foot, a formula sheet and distribution pages at the back, typeset from the concept pages
  (`lib/printBook.ts` and `lib/printDistributions.ts`, pure and tested; `scripts/study-guide-book.mjs`). Both have five
  questions a concept beside the notes, unanswered, with a key at the back: the exam's comprehension questions and
  `data/workbookProblems.ts`, whose answers are computed, never typed. Topic pages print our
  own learning outcomes (`data/workbookOutcomes.ts`), never the syllabus's sentences. Prints only fact-checked pages and our own figures.
  Its codes print each concept's address, so a concept in a book keeps its URL.

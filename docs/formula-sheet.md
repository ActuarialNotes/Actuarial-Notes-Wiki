# Formula sheet

Roadmap L27, built 2026-12-25. One exam's formulas in syllabus order, narrowed to the ones the
reader knows or doesn't know yet, and opened as a PDF in the app's own viewer, which downloads it. At `/wiki/formulas/<exam page>`,
opened from the **Formula sheet** button in the header of the exam's study guide (a row at its foot until 2026-12-31). Free, and open to a
visitor.

| Piece | Where |
|---|---|
| What is on the sheet, the filters, the remembered choice, the sheet as markdown for its static file | `quiz/src/lib/formulaSheet.ts` (pure, tested) |
| The screen | `quiz/src/pages/wiki/FormulaSheet.tsx` (lazy) |
| The paper, typeset off screen | `quiz/src/components/learn/FormulaPrintSheet.tsx`, `.formula-print` in `index.css` |
| The PDF | `quiz/src/lib/formulaPdf.ts` (fetched by the button) |
| The button on the exam page | `quiz/src/components/learn/FormulaSheetButton.tsx`, a small printed page and the number of formulas; its count from `virtual:formula-counts` (worked out by the build) |
| Tests | `formulaSheet.test.ts`, `formulaPdf.test.ts`, `formulaSheetVault.test.ts` (every formula of every exam typesets, in shapes the PDF can draw), `e2e/formula-sheet.spec.ts` |

## What is on it

Nothing is authored for the sheet and no LaTeX is edited. A formula is a `> $$…$$` box on a
concept page, one equation a box as the page draws it (`splitFormulaBoxes`). The working inside a
callout (an example, a trap) is not a formula box.

- **Order**: the exam page's objectives and their concepts. A concept two objectives name is under
  the first.
- **Section headings stay.** The `##` heading a formula is under is printed over it, because it
  often says when the formula holds.
- **A formula written on two pages prints once**, under the first of them on *this* sheet. The
  repeats are dropped after the filter, so hiding a concept the reader knows never hides a formula
  of one they don't. A *Mean and variance* section is the exception: it prints whole unless all of it
  has printed, so the uniform distribution keeps its mean (2027-01-02).
- **A condition has to be in the heading.** The sheet prints a formula and its `##` heading, not the
  sentence before it. A formula that holds only in one case gets a section named for the case
  (*Macaulay duration of a bond bought at par*), or carries the condition in its box.
  In a box, a condition with an equals sign (*for g = i*) goes on its own line of an `aligned`: after a
  `\quad` it is read as a second formula and dropped as a repeat.
- **Another exam's formulas stay off** where a page teaches a different use of the word:
  Inflation on Exam FM (`isAnotherExams`, which the printed book uses too).
  Where only some of a page's sections are another exam's, `ANOTHER_EXAMS_SECTIONS` names those
  sections by objective and concept (2027-01-02): exposure curves and chain-ladder residuals are off
  MAS-I, excess complements, Harwayne's method and the copula choice are off MAS-II, and the rest of each page stays on. The sheet on the exam those sections belong to keeps them.
- **A long formula breaks at its operators, never inside a bracket** that fits the column
  (`lib/formulaBreaks.ts`): *P(N = 0)* stays whole.
- **A formula says what it gives.** A bare expression (*e^β*) reads in its paragraph and not on a
  sheet, so its box names the quantity: *Relativity =*.
- **A page with a critical issue open** (docs/verification.md) is left off, and the sheet names it.
  The screen also says how many of its concept pages are fact checked.
- An exam whose pages hold no formula has no button.

## Opening an objective

Every objective starts folded, so the sheet opens as a list of the exam's objectives with each one's
weight and number of formulas (2027-01-02; the first was open until then). One is open at a time.

## The two choices

Both are remembered in the browser (`formula-sheet:choice`).

- **All / Know / Don't know yet**, each with its count. A concept is known at **Level 2 or
  Level 3**; New, Level 1 and Forgotten are not known yet (the maintainer's decision, 2026-12-25).
  The level is the concept's best across exams (`useConceptLevels`).
- **Main formulas / All formulas**. Main is what a page opens with, before its first `##`, and a
  *Mean and variance* section (`isMainSection`). It is a rule about where a formula sits, so there
  is no list to keep. The sheet opens on Main (decided 2026-12-25).

## The PDF

**Open PDF** makes the PDF in the browser and opens it in the app's PDF viewer
(`components/PdfViewerPanel.tsx`), whose Download button saves it as `Exam FM formula sheet.pdf`
(2026-12-26; it was the browser's print dialog). `lib/formulaPdf.ts` copies the sheet the browser
has already typeset off screen: each word at its place in KaTeX's own fonts, each rule, each root
sign and brace as its path. The text is real text. It is black on white in either theme, with each concept on
a pale grey card, three columns, Letter or A4 by the reader's country, with the learning objectives as bookmarks, which
the viewer's page bar is cut at.

- **A concept is a card** (2027-01-01). One up to 35% of a column tall is never split
  (`KEEP_WHOLE`); a longer one that runs on into another column is two cards, its name over each.
  The card's colour, corners and padding are read from `.formula-print-card`.
- **Short formulas under one heading share a line** where they fit (`.formula-print-run`).
- **A sheet prints up to 6% smaller where that saves a page** (`placeToFit`), and at full size
  otherwise.
- Off screen the sheet is drawn at ten times its printed size (`--fp`, `SCREEN_SCALE`): a browser
  rounds a font's height and a rule's thickness to whole pixels, which shows at 8pt. Change the two
  together.
- A path command KaTeX doesn't use today makes `parsePath` throw rather than draw a wrong shape;
  `formulaSheetVault.test.ts` runs it over every formula.
- If the PDF can't be made (a font didn't load), the button opens the browser's print dialog.
- The document is a `blob:` URL, which `lib/examPdf.ts` hands through without the proxy.

## The name on it

The sheet is what gets passed around, so it says where it came from: the logo and *Actuarial Notes*
at the top right of page 1 and at the foot of every page, each a link to the sheet's own address.
If the logo doesn't load, the name stands alone. The browser's own Print carries the same line, and
on a phone the page's top row does (a wide screen's rail already names the app).

## Found on Google

Since 2026-12-26 each exam's sheet is a page of its own to a search engine (docs/seo.md, "Formula
sheets"): *SOA Exam FM Formula Sheet (PDF)*. Its static file holds every formula, as TeX, under its
objective and concept.

## Printing

The paper hangs off `<body>` beside the app, and `@media print` drops the app, so the browser's own
Print on this page gives the sheet alone. Three traps:

- The columns are on an inner box. On the body itself, Chromium prints one page and silently drops
  the rest.
- The cards need `print-color-adjust: exact`, or the browser prints them white. The browser's own
  Print can't repeat a split concept's name; the PDF does.
- A long formula breaks at its operators, so don't set `white-space: nowrap` on it: that shrank 72
  of Exam 5's main formulas, one to 43%. Only what still doesn't fit is shrunk, in steps, off the
  page before printing. It is measured against the line it sits on (`.formula-print-run`), not
  its own box: that box is as wide as the formula, so a rounded pixel shrank it to nothing.

Pages on US Letter, Main / All: Exam P 2 / 6, Exam FM 2 / 5, Exam 5 3 / 7, MAS-I 4 / 12.

## Not built

What a formula's symbols mean, ticking single formulas, printing one objective, and a self-test
sheet with the right-hand sides blank.

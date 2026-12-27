# Open in Spreadsheet

A question from an exam sat with a spreadsheet can be worked in one, beside the question, under
the exam day's rules or not, as the reader chooses. The cell they select drops into their answer
with **Insert**.

The CAS sits Exams MAS-I, MAS-II and 5–9 in Pearson VUE's test driver, whose spreadsheet is part
of the exam: "candidates can expect to see this spreadsheet on all CAS exams at Pearson VUE test
centers", and for Exams 5–9 some answers are typed into it and "the entire spreadsheet, including
all formulas used, will be sent to the graders" (CAS, *Candidate Know Before You Go*). Practicing
in that environment is part of preparing for the exam.

The SOA sits its written-answer exams ALTAM and ASTAM at Prometric with Excel: "Candidates will
also be provided with an Excel Workbook", one of the six questions "will be answered in the Excel
Workbook", and for the other five "candidates may use Excel for calculations" (the exams'
syllabi). Those two banks open the same pane under a profile of their own (below).

## What the reader sees

- **Open in spreadsheet**, a row of the question screen's **More** menu
  (`components/session/SessionMoreMenu.tsx`). It shows only for a question whose exam has a
  spreadsheet profile (below). **The spreadsheet is Pro's (2026-11-28; it was free):** a
  reader without Pro sees the row with a Pro tag and every part's **Use spreadsheet** button,
  and each opens a popup over the question saying the spreadsheet comes with Pro, with
  **Upgrade to Pro** and **Not now** (`components/quiz/SpreadsheetProPopup.tsx`,
  `questionSheetStore.proPrompt`; `sheetLocked` / `sheetRow` in `pages/Quiz.tsx`). Pressing
  either button never leaves the question (2026-11-29; until then the row went to Upgrade and
  the parts had no button). The sheet stays open from question to question until it is closed,
  and while it is open the row reads **Close the spreadsheet**. (It was a button in the question
  bar, beside Flag and Info, until the session was rebuilt on 2026-11-23.)
- **Use spreadsheet, at the part.** A part that asks for numbers carries the same toggle beside its
  *Part A* label ("Construct an … triangle", "Calculate the indicated rate change"), so the reader
  is shown where the sheet is meant to be used. Which parts is `partWantsSheet` in
  `lib/questionSheet.ts`: the part's own command word, as the Tutor reads a part's kind — a
  calculation word (calculate, construct, determine, estimate the …) marks it; a part whose words
  are all *explain*, *assess*, *recommend* doesn't; a part with no command word of its own answers
  the question's preamble, so the preamble decides. Table rows are data and never count. Multiple
  choice never gets it.
- **Docked, by default.** On a wide screen the sheet takes the right of the window and the question
  moves out from under it (`html[data-question-sheet='docked'] .question-sheet-host` in
  `index.css`). The left edge drags to resize. On a narrow screen it is a sheet up from the bottom,
  its top edge the handle. Sizes are remembered in localStorage.
- **A finger scrolls the grid.** Fortune-sheet's own touch scrolling jumped further the longer the
  finger moved and let the quiz behind pan with it, so `hooks/useSheetTouchScroll.ts` takes the
  grid's touches first: the grid follows the finger, a drag mostly along one axis keeps to it, a
  flick carries on and slows (`lib/touchScroll.ts`), and a tap still selects the cell.
  `useContainTouches` keeps a drag anywhere else on the pane from panning the page. The Projects
  tab's spreadsheet uses the same hook.
- **The keypad, on a phone.** A phone's own keyboard covers half the sheet and hides the
  operators, so the narrow pane has a keypad (`components/quiz/SheetKeypad.tsx`, its rules
  `lib/sheetKeypad.ts`): an entry line, a row of functions (only those on the exam-day list) and
  a number pad. It opens from the footer's **Keypad** button, or by tapping the selected cell
  again. Like a desktop spreadsheet a cell is *ready* (the first key replaces it) or *edited*
  (keys go in at the caret); ↵ enters and moves down, → enters and moves right, and open brackets
  are closed. While a formula waits for an argument, tapping a cell types its address, and another
  tap swaps it. While a formula is edited, each cell reference in it takes a colour, and the
  cells it names are outlined in that colour on the grid, as a desktop spreadsheet does
  (`lib/formulaRefs.ts`, `components/quiz/FormulaRefBoxes.tsx`). The function row scrolls, so its
  keys act on a tap, never on a swipe along it. A formula cell shows its formula in the entry
  line even when it evaluates to an error. Values are entered through Fortune-sheet's own API, so the exam-day rules and
  recalculation apply as if typed. The keyboard button raises the phone’s keyboard for a label (the pane then
  sits on top of it). The grid's toolbar and formula bar are hidden while the keypad is open. Above the
  functions are **undo and redo** and the **number formats** (General, 0, 0.00, % and $), which apply
  to the selected cells (`KEYPAD_FORMATS` in `lib/sheetKeypad.ts`); the one the cells share is filled.
  A figure typed as the question prints them, `$1,200` or `15%`, goes in as a number in that format
  (`parseCell`, the same reader as the question's tables). ↵ on the last row adds rows.
- **A phone's sheet is cut to fit** (2026-12-14). The grid's desktop toolbar is hidden on a phone (its
  undo, redo and number formats are on the keypad, undo and redo in the footer too). The sheet opens
  with the question's rows and four spare, at least eight (`phoneRowCount`), not a hundred, and the
  row under the last one is one button, **Add 5 more rows**. A finger on the grid scrolls it, so the
  selected cells carry a **handle** at their bottom-right corner, dragged to stretch the range
  (`components/quiz/SelectionHandle.tsx`, `cellAt`). The footer doesn't repeat the cell the formula
  bar already names.
- **Copy formula, beside the highlight** (2026-12-24). Highlight a formula and the empty cells after it, on
  any screen, and a button comes up by the range once the finger or mouse lifts: **Copy formula down** for a
  column, **Copy formula across** for a row, **Copy formula to all** for a block with only its first cell
  filled (`fillDirection` in `lib/formulaFill.ts`, `components/quiz/CopyFormulaButton.tsx`). A block whose top row
  is all formulas copies down; one whose left column is, across. Relative references move and `$` holds them
  (`shiftFormula`), the number format goes with the formula, and one Undo takes the copy back. It is not
  offered where the range holds a typed figure, so it never replaces the question's numbers, nor once
  the cells already hold the copy.
- **Sum, Average and Count.** A range selected, on any screen, shows what it adds up to in the footer
  (or above the keypad), as a desktop spreadsheet's status bar does (`selectionStats`).
- **A second tap edits.** Tapping the selected cell again opens it for editing: in the keypad on a
  phone, in the grid's own editor on a wider touch screen.
- **No zoom.** A phone zooms in on a field under 16px when it is focused, so the entry line is
  18px and, on a touch screen, the grid's cell editor, formula bar and name box are 16px
  (`index.css`).
- **The header** is the concept reader's: *Spreadsheet* in its title size (left out on a phone under
  400px wide, where there is no room for it), the exam-day rules as a dropdown that says what it is,
  **Exam rules: Warn**, then three 44px round buttons. **More** (⋯) holds Pop out or Dock beside the question,
  Download as .xlsx and Reset sheet (Reset asks first, inside the menu). **Full screen** spreads the
  sheet over the whole screen, docked or popped, on a phone too, until it is pressed again or Esc;
  the page reads `data-question-sheet="full"` meanwhile. In full screen a strip under the header keeps
  the question in reach: its points and opening words on one line, the whole question when tapped. **Close** is last.
- **Pop out.** On a wide screen More's Pop out lifts the sheet into a window of its own,
  over the question, moved by its title bar and sized by its corner, kept on screen
  (`clampWindowRect`). The window's place is remembered. More's Dock beside the question puts it
  back. A phone only docks.
- **The question's tables, already in.** Every markdown table in the stem and the parts is laid down
  column A under its caption (the bold line the bank writes above it), a blank row between tables,
  numbers as numbers in the format they were printed in: `\$1,709,000` is 1709000 shown as
  `$1,709,000` (`questionWorkbook` in `lib/questionSheet.ts`). A lead-in that names nothing ("Given the
  following information:") isn't a caption. A cell can't typeset math, so TeX is read out as the
  symbols it draws, `${}_{10}p_x^{00}$` as ₁₀pₓ⁰⁰ (`plainText` over `latexToText` in
  `lib/latexText.ts`, which the page descriptions use too), and a figure keeps its printed decimals
  (6.5690). A heading longer than 16 characters wraps onto more lines
  rather than widening its column past 130px (`columnWidths`, `rowHeights`). The cells are set in the
  app's own face: Fortune-sheet drew a cell with no font in Times New Roman, the first of its list,
  which `lib/sheetFont.ts` replaces with the system face (for the Projects workspace's sheet too). The cells are read off the question
  mechanically, so nothing is retyped. A question with no table opens a blank sheet. **Reset** puts
  the question's tables back after a confirm, as the test driver's Reset does. **Download** saves
  the sheet as `.xlsx`.
- **One worksheet.** The test driver's spreadsheet "is not a workbook… a single worksheet per
  instance" (Pearson VUE), so there are no sheet tabs.
- **Insert.** Under a written part's response box, and under a short-answer box, an **Insert H3 ·
  88** button appears while the sheet is open on that question and a cell holding something is
  selected. It puts the cell's displayed value in at the caret (`insertAtCaret`), spaced off a word
  before it. The spreadsheet is never embedded in the answer; this button is the only link between
  them.
- **The working is kept** with the quiz session (`quizStore.sheets`, keyed by question), so leaving
  `/quiz` to look something up and coming back keeps it. Quitting the quiz discards it with the rest
  of the session. It is not graded and not saved to the account.

## Exam-day rules: Off, Warn, Enforce

The dropdown in the sheet's header picks how closely the sheet keeps to the exam's spreadsheet:

| Rules | What happens |
|---|---|
| **Off** | The full spreadsheet. Nothing is checked. |
| **Warn** | Everything works. A formula calling a function that isn't on the exam's list is pointed out in the footer ("G2 uses FORECAST.LINEAR, which Pearson VUE doesn't have"), with **Show** stepping through such cells. |
| **Enforce** | Such a formula is refused before it is entered, with a note saying which function. Function keys F1–F10 do nothing ("function keys such as F2, F4, etc. do not operate in the Pearson VUE environment"). |

The choice is remembered per mode, like when the answers show (`lib/revealMode.ts`), and the
defaults split the same way (`DEFAULT_SHEET_RULES` in `lib/sheetRules.ts`): **Warn** for a quiz,
which is practice, and **Enforce** for a practice exam, which is the rehearsal.

What Enforce doesn't do: it doesn't reproduce the test driver's own quirks. CAS warns that "common
differences include unexpected results from using the MIN function with empty cells, incorrect
anchored references, and array sums with incorrect rows or columns", and that "typing in a formula
incorrectly will result in a blank cell". The grid is Fortune-sheet, so a function on Pearson VUE's
list that Fortune-sheet doesn't implement shows `#NAME?` here and works there. The rules decide what
is *allowed*; they don't emulate how it is *computed*.

## The profiles: which exams, and what their rules rest on

`quiz/src/data/examSpreadsheets.ts` lists each test driver's spreadsheet, the exams sat with it (by
progress key) and the facts its rules rest on, each with its source page and the date it was read.
An exam not listed gets no button. To add an exam sat with a spreadsheet, add its key to the
profile matching its test driver, or add a profile with its own sources. There are two:

| Profile | Exams | Function list | Sheet tabs | Keys Enforce disables |
|---|---|---|---|---|
| **Pearson VUE** | MAS-I, MAS-II, Exams 5–9 | Pearson VUE's published list: Warn and Enforce check formulas against it | none (one worksheet) | F1–F10 |
| **Excel** (Prometric) | ALTAM, ASTAM | none: it is Excel 2024, so the rules are **Off** and **Enforce** only, and a stored Warn reads as Off | yes (a workbook) | F1, F3, F11 |

Excel's keys are the function keys on the SOA's list of disabled shortcut keys; F2 and F4 work.
What the SOA says Excel lacks at Prometric (Analysis-ToolPak, Solver) the grid doesn't have
either, so nothing is enforced for it. The SOA's other written-answer exams (the FSA exams) are
sat with Word and Excel too, but have no question bank here yet; add their keys to the Excel
profile when they do. A profile's `functionList`, `blockedKeys` and `rulesPage` (the rules
menu's link) are what the pane reads; nothing in the pane names a vendor.

The function list is the vendor's own file: Pearson VUE's *Athena Spreadsheet Function Comparison*
workbook, linked from its CAS page, whose column "Pearson VUE test driver spreadsheet (2023)" lists
523 functions. `scripts/spreadsheet_functions.py` reads that column mechanically into
`quiz/src/data/pearsonVueFunctions.json`, with the file's URL, sha256 and the date it was read, plus
the Excel functions the column leaves out (24 of them, among them `FORECAST.LINEAR`, `LET` and
`CELL`; `XLOOKUP`, `LINEST` and `LAMBDA` are on the list). **Never hand-edit the JSON.** For a new
edition, re-run the script, and the diff is the PR. The JSON is imported only by the lazy pane, so
the quiz page doesn't carry it.

Sources, read 2026-11-08:

- CAS, *Candidate Know Before You Go*: https://www.casact.org/exams-admissions/exams/candidate-know-you-go
- Pearson VUE, CAS page and its downloads: https://www.pearsonvue.com/us/en/cas.html
- Pearson VUE, *New Spreadsheet Functionality for CAS Exams* (PDF, from the CAS page)
- CAS, *New Item Types FAQ* (March 2024): https://www.casact.org/sites/default/files/2024-03/CAS_Exam_New_Item_Types_FAQ_03_2024.pdf

Sources for the Excel profile, read 2026-11-29:

- SOA, *The Prometric Center Experience for SOA Written-Answer Exams*, "Updated August 17, 2026"
  (sha256 `898b4dae7af2a0b6cc4875020ba9067a14e5d26ecee9b2ffe2121df8c8a91453`):
  https://www.soa.org/globalassets/assets/files/edu/prometric-exp-written-exams.pdf
- SOA, ALTAM syllabus, Spring 2026: https://www.soa.org/globalassets/assets/files/edu/2026/spring/syllabi/2026-spring-exam-altam-syllabus.pdf
- SOA, ASTAM syllabus, October 2026: https://www.soa.org/globalassets/assets/files/edu/2026/astam/2026-fall-exam-astam-syllabus.pdf

## Where the code is

| Piece | File |
|---|---|
| Tables → sheet, formula checks, cell address and value, caret insert, pane geometry (pure, tested) | `quiz/src/lib/questionSheet.ts` |
| The rules, their defaults and storage, which keys Enforce swallows (pure, tested) | `quiz/src/lib/sheetRules.ts` |
| Profiles and their sources | `quiz/src/data/examSpreadsheets.ts` |
| The function list (generated) | `quiz/src/data/pearsonVueFunctions.json`, `scripts/spreadsheet_functions.py` |
| The pane: docked / popped, header, grid, footer (lazy chunk) | `quiz/src/components/quiz/QuestionSheet.tsx` |
| The phone keypad's entry rules: ready / edit, pointing, brackets, values as formulas (pure, tested) | `quiz/src/lib/sheetKeypad.ts` |
| The phone keypad | `quiz/src/components/quiz/SheetKeypad.tsx` |
| Copying a formula over a range: when it is offered, and the formulas (pure, tested); its button | `quiz/src/lib/formulaFill.ts`, `quiz/src/components/quiz/CopyFormulaButton.tsx` |
| Touch scrolling, and touches kept off the page (pure maths tested) | `quiz/src/hooks/useSheetTouchScroll.ts`, `quiz/src/lib/touchScroll.ts` |
| A formula's references and their colours, and its text out of Fortune-sheet's HTML (pure, tested) | `quiz/src/lib/formulaRefs.ts` |
| The references outlined on the grid | `quiz/src/components/quiz/FormulaRefBoxes.tsx` |
| A range `setSelection` can be given safely (tested) | `quiz/src/lib/sheetSelection.ts` |
| The toggle: More's row, and the part's **Use spreadsheet** button | `quiz/src/components/session/SessionMoreMenu.tsx`, `SpreadsheetPartButton` in `quiz/src/components/quiz/SpreadsheetButton.tsx` |
| The Pro popup, for a reader without Pro | `quiz/src/components/quiz/SpreadsheetProPopup.tsx` |
| Insert | `quiz/src/components/quiz/InsertCellButton.tsx`, wired in `QuestionCard.tsx` |
| Working per question, open/closed | `quizStore.sheets`, `quizStore.sheetOpen` |
| Where the pane is, the selected cell | `quiz/src/stores/questionSheetStore.ts` |
| Flows | `quiz/e2e/question-sheet.spec.ts` |

Two details hold the feature together:

- **The grid owns its keys.** The pane carries `data-own-keys`, which `isTypingTarget`
  (`hooks/useKeyboard.ts`) treats as a typing target, so Enter moves down a row instead of
  confirming the answer, and a digit or `f` doesn't pick an option or flag the question.
- **Fortune-sheet measures itself on a window resize only**, so the pane's `ResizeObserver` sends
  one when it is dragged, docked or popped out.
- **Fortune-sheet’s API has traps the keypad works around.** Toggling the Workbook's
  `showToolbar` or `showFormulaBar` hangs it, so the keypad hides those bars with CSS
  (`.question-sheet-keypad` in `index.css`). `setSelection` writes onto the range it is given,
  which throws once Immer has frozen it and React runs the update again (always under Strict Mode,
  sometimes in production), so every call goes through `cellSelection`. And `setCellValue`
  recalculates the formulas that use a cell only for a formula, so a plain value is entered as
  the formula that gives it first (`valueAsFormula`), then as itself. (A fourth:
  `getCellValue(…, { type: 'f' })` returns the formula as HTML, one span per token, so it is read
  back through `formulaText`.)

## Not yet

- The setting isn't in the quiz setup sheet or the launch URL. It lives in the pane's pill, per
  mode.
- Column widths aren't saved: they are re-fitted to the content each time the sheet opens. Values,
  formulas and formatting are kept.
- The Review screen doesn't show the working beside the sample answer.
- ALTAM's own Excel tables workbook, which the SOA puts beside every question on exam day, isn't
  loaded into the sheet: only the question's own tables are.
- Pearson VUE's one scratch sheet for the whole exam (beside each question's response sheet) isn't
  modelled. Each question has its own sheet.

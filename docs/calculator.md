# Calculator keys and the calculator simulator

**Status:** Phases 1 and 2 (Exam FM's worked examples, the calculator in the quiz, and the keys in the
solutions of FM's practice questions) are built, 2026-12-25. The other exams are not. Roadmap L38; decisions D56 to D60, all taken
2026-12-25 (§6).
**Mock-up:** `docs/calculator-mockup.html`, one file that opens in a browser. Its calculators
run; they are not pictures.

A worked example shows the formula. In the exam the candidate has a calculator, and for many
questions its worksheets are quicker than the formula. This feature puts the keys beside the
example for the BA II Plus and the TI-30XS MultiView, and a simulator that presses them.

## 1. What the reader sees

**On a concept page and in the reader.** A worked example that has keys ends with one button, **On
your calculator**. **It shows only while the example is unfolded** (the maintainer's rule,
2026-12-25): a folded example shows nothing about a calculator, and folding one puts its calculator
away. Pressed, the button becomes:

- A switch, **BA II Plus | TI-30XS**. It opens on the BA II Plus when the concept is read for Exam
  FM and on the TI-30XS otherwise; the reader's own choice is remembered for each.
- The keys as steps. Each step says what it does ("Payment and amount at the end"), shows its keys
  as caps and its numbers as plain figures, and shows what the screen reads once it is done, where
  the example prints that figure. A second function is written as `2ND` then the word printed above
  the key (`2ND` `CLR TVM`), as TI writes it.
- **Play the keys**, **Next key** and **Start over**. The next key is ringed on the calculator, and
  pressing it there moves the steps on too. Any other key does what it would really do, the steps
  say it isn't the next one, and **Take it back** returns to where they were.
- At the end, the screens are compared with the figures printed in the example.

**The calculator** sits at the bottom right of a wide screen, and the page keeps clear of it. On a
narrow one it is a sheet at the foot: its screen always shows, **Show keypad** opens the keys, all
of them in view at once with nothing to scroll to (on a phone held sideways, beside the screen), and
the step being pressed is kept in view above it. It is a whole calculator: a reader can ignore the
steps and use it, with the computer's own number keys too. One is open at a time.

**In a quiz.** **Open the calculator** is a row of the question screen's More menu, for every exam
but the DISCs. It opens blank, ready to type on, and keeps its memory and its screen from question to
question. It and the spreadsheet are open one at a time. On a phone, Check and Next ride above its
screen.

**In a solution.** A question that has keys ends its solution with the same **On your calculator**
button. **A question's keys are part of its solution**: the button is drawn only where the solution is,
so never before the answer is checked, and not while answers are held to the end; the results' question
review has it then. So does the question's own page. The last screen is compared with the answer choice
it lands on ("E) 202, as in the solution.").

**The exam-door reset.** The SOA requires a candidate to show that the calculator's memory has
been cleared (`CALCULATOR_POLICIES` in `data/storeCatalog.ts`). On a BA II Plus a reset also puts
P/Y back to 12, the display to 2 decimals and the method to chain (guidebook p. 25). With P/Y at 12
the Bond Price keys give 1,730.67, not 1,148.77. So the simulator keeps these settings between
examples as a real one does, **Reset, as at the exam door** puts it in that state, and the card
says when a setting would give a wrong answer, with **Set it up** to fix it. The simulator starts
set up, and under keys that use P/Y a line gives the ones that set it to 1 on the reader's own. In full:

```
2ND P/Y 1 ENTER  2ND QUIT  2ND FORMAT 9 ENTER  2ND QUIT
```

## 2. What counts as a shortcut

An example gets keys when a worksheet, a menu or a memory key replaces part of the formula on at
least one of the two calculators. It then shows both, since a reader may own only one. Plain
arithmetic gets none. Where the TI-30XS can't do it (it has no key that solves for a rate), it says so,
and checks the rates the example tries.

| Calculation | BA II Plus | TI-30XS |
|---|---|---|
| Present and future values, payments, loans, bonds | TVM keys | the formula, typed once |
| Unknown rate or number of periods | `CPT` `I/Y`, `CPT` `N` | N by `ln`; a rate only by trial in the table |
| Payments at the start of a period | `BGN` | the formula × (1 + i) |
| Interest and principal in a payment | `AMORT` | the formula |
| Uneven cash flows, NPV, yield | `CF`, `NPV`, `IRR` | the formula; a rate by the table |
| Nominal and effective rates | `ICONV` | the formula |
| Increasing and decreasing annuities | `CF` for a few payments; for more, TVM with P + Q/i as PMT and −nQ/i as FV | the formula |
| Combinations, permutations, factorials | `nCr`, `nPr`, `x!` | the `prb` menu |
| Mean and variance of data or of a table | `DATA`, `STAT` | `data`, `stat` |
| Regression line and correlation | `STAT`, LIN | 2-Var Stats |

Two notes belong beside the keys wherever they apply: `Sx` divides by n − 1 and `σx` by n (a
probability table needs `σx`); and on the TI-30XS `▸` leaves an exponent, without which the rest of
the line is typed into it.

## 3. Nothing is shown that doesn't work

This is the rule the design rests on, and it is the tools' rule (`docs/actuarial-tools.md` §17).

1. **The simulator is tested against published keys.** Each fixture is a key sequence and the
   screen its source prints: TI's BA II Plus guidebook, TI's TI-30XS MultiView guidebook, and the
   SOA's own study note FM-23-05 (Broverman). They are in `calculator.test.ts`.
2. **Every example's keys are run in CI.** `calculatorKeys.test.ts` presses each sequence from the
   set-up state and requires each figure a step names to be on the screen, rounded as the example
   rounds it, and to be printed in the example. It also fails a sequence that leaves a setting
   changed (BGN put back to END) or uses a key the simulator doesn't model.
3. **A question's keys land on its answer.** `questionKeys.test.ts` requires the last screen to be
   nearest the keyed choice, and within 1% of it, so a changed answer key fails the build too.
4. **An edited example loses its keys, loudly.** A sequence names its example by the question's own
   words. If the page's question changes, the test fails and names the file.

A key the simulator doesn't model says so. It never does something approximate.

### Sources

| Source | sha256 |
|---|---|
| SOA FM-23-05, *Review of Calculator Functions for the Texas Instruments BA II Plus* | `1b71586c…e6b466fa` (already cited by the vault) |
| TI, *BA II PLUS Calculator* guidebook, 1997, 2002 (third-party copy, rbcpa.com) | `6b0887b0c5106430ad7579278813849590feb0706338c6982e2a21d3de5f1a01` |
| TI, *TI-30XS MultiView* guidebook, 2006 (third-party copy, people.math.wisc.edu) | `adb602ffc9fd0dd608a2bb217b3e7b671cd91425223e6d95c65e4a444e8007ee` |

**Open:** TI's own download links returned an error page from this environment on 2026-12-25, so
the two guidebooks were read from other sites' copies. Fetch both from TI and check the editions.

## 4. How it is built

**The engine**, `quiz/src/lib/calculator/`, pure and tested, in the calculator's own lazy chunk:

| File | Is |
|---|---|
| `ba2plus.ts` | the BA II Plus as a state machine: `press(key)`, `text()`, `screen()`, `settings` |
| `ti30xs.ts` | the TI-30XS: the entry line, its order of operations, stored variables, menus and data editor |
| `shared.ts` | ten digits, counting, one-variable statistics, the shape of a screen |
| `keySequence.ts` | a sequence's keys and labels, the `Keystrokes/` file, which example a section belongs to, whether a screen matches a printed figure |
| `replay.ts` | the keys pressed so far, run from the starting settings: the next key, the step, the screens |
| `questionKeys.ts` | a question's file, and which answer choice a screen lands on |
| `calculator.test.ts`, `calculatorKeys.test.ts`, `questionKeys.test.ts` | the published fixtures; every example's keys; every question's (`KEYS=fm-187` runs a few) |

Behaviour that has to be right, because an answer depends on it: chain or AOS on the BA II Plus;
the sign of money in and out; P/Y and C/Y; that `AMORT` rounds the payment to the decimals shown
(guidebook p. 28), so its balance can differ by a cent from `CPT` `PV`; that `STAT` starts on LIN,
so the step says "until 1-V", not "four times"; MathPrint exponents on the TI-30XS.

**The keys**, `Keystrokes/<Concept>.md`, one file a concept, several examples in it:

```markdown
---
concept: "Bond Price"
---

## What is the price of a $\$1{,}000$ 10-year bond paying 8% coupons semiannually, at a yield of 6% convertible semiannually?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `20 N 3 IY`
- Payment and amount at the end: `40 PMT 1000 FV`
- Price: `CPT PV` = 1,148.77

### TI-30XS

- Price: `40 * ( 1 - 1.03 ^ neg 20 RT ) / .03 + 1000 / 1.03 ^ 20 enter` = 1,148.77
```

A section's heading is the example's question, compared on its letters and digits; two examples that
ask the same words take their sections in turn. A step is `` - Label: `keys` = figure (note) ``, the
figure and the note optional. The figure is one the example prints, with its `%` when it is a
percentage. A model with no way to do it has a sentence in place of steps, or before them.

A practice question's keys are `Keystrokes/questions/<bank>/<id>.md`: `question: "fm-187"` in the
frontmatter, then the two lists with no `##` heading. Its last step ends on the letter of the choice it
lands on (`= E`), or on a figure the solution prints when the choice isn't one number.

They are not in the concept page because an edit there makes its fact check stale (`verification.md`
P4) and can move a quote the answerability check relies on. The build parses the examples' into
`virtual:calculator-keys`, and the questions' into a chunk per bank behind
`virtual:calculator-question-keys`, which lists the questions that have any.

**The screens.** `WikiArticle` gives a concept's examples a foot (`ExampleFootContext` in
`components/exampleFoot.ts`), which `MarkdownCallout` draws only while the example is unfolded. It is
`components/calculator/ExampleCalculator.tsx` (lazy: the button, and nothing for an example without
keys). A solution's is `QuestionCalculator.tsx`, through `components/SolutionCalculator.tsx`, and the
blank one `QuizCalculator.tsx`. The first two are `KeysOpener.tsx`, over `CalculatorSession.tsx` (the steps) and `CalculatorDock.tsx` (the drawing, and where it
sits; `calculator.css`). `stores/calculator.ts` holds which example has it open, the calculator chosen
and the BA II Plus's settings, the last two kept in the browser. The dock carries `data-own-keys` and
keeps its key presses to itself, so Escape closes the calculator and not the reader behind it. The flow
is `e2e/calculator.spec.ts`.

## 5. Phases

1. **Exam FM. Built 2026-12-25.** Both engines with their fixtures, the keys on the concept page and
   in the reader, and the keys for 179 of FM's 276 worked examples, on 75 of its 91 concept pages. All
   276 were read; the others are plain arithmetic, continuous interest or words.
2. **The quiz. Built 2026-12-25.** The calculator in More, and keys in the solutions of 240 of FM's 460
   practice questions. All were read; the others are words or symbols, force of interest, algebra or
   plain arithmetic.
3. **Exam P, MAS-I and MAS-II.** Counting, data and probability tables, regression. The CAS puts a
   TI-30XS MultiView on screen in its exams, so there the simulator is practice for the real one.
4. **Later, if asked for.** The TI-30X II and TI-30Xa, which the bodies also allow, and a
   "press it yourself" drill that hides the next key.

## 6. Decisions

All taken by the maintainer, 2026-12-25.

| ID | Decision | Taken |
|---|---|---|
| D56 | Free or Pro. The spreadsheet is Pro | Free, both the keys and the simulator |
| D57 | Where the keys are kept | `Keystrokes/`, apart from the concept page |
| D58 | How the calculators are drawn | Our own drawing with the real key positions and names, no TI logo, and "Not made or endorsed by Texas Instruments" |
| D59 | What counts as a shortcut | §2: a worksheet, menu or memory key; both calculators shown |
| D60 | Which calculator a reader sees first | BA II Plus for Exam FM, TI-30XS for everything else, until they choose |

## 7. What the simulator leaves out

On the BA II Plus it doesn't model the bond, depreciation,
date, profit, breakeven, percent-change and memory worksheets, two-variable statistics, trigonometry
or random numbers; on the TI-30XS, the fraction template, the table, frequencies in the data editor, two-variable
statistics, the cursor inside a line and the mode menu. Phase 3 needs two-variable
statistics on both.

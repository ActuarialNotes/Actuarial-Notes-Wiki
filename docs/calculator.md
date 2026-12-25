# Calculator keys and the calculator simulator

**Status:** design, 2026-12-25. Nothing in the app yet. Roadmap L38; decisions D56 to D60.
**Mock-up:** `docs/calculator-mockup.html`, one file that opens in a browser. Its calculators
run; they are not pictures.

A worked example shows the formula. In the exam the candidate has a calculator, and for many
questions its worksheets are quicker than the formula. This feature puts the keys beside the
example for the BA II Plus and the TI-30XS MultiView, and a simulator that presses them.

## 1. What the reader sees

**On a concept page and in the reader.** Under a worked example that has keys, a card named
**On your calculator**:

- A switch, **BA II Plus | TI-30XS**, each with how many keys it takes. The choice is remembered
  for the reader, not for the page.
- The keys as steps. Each step says what it does ("20 half-years"), shows its keys as caps and
  its numbers as plain figures, and shows what the screen reads once it is done. A second function
  is written as `2ND` then the word printed above the key (`2ND` `CLR TVM`), as TI writes it.
- **Play the keys**, **Next key** and **Start over**. The next key is ringed on the calculator, and
  pressing it there moves the steps on too. Any other key does what it would really do, the card
  names the key that was next, and **Undo that key** goes back.
- At the end, the calculator's screen is compared with the answer printed in the example.

**The calculator** sits beside the page on a wide screen. On a phone it is a sheet at the foot: its
screen always shows, **Show keypad** opens the keys, and the step being pressed is kept in view
above it. It is a whole calculator: a reader can ignore the steps and use it.

**In a quiz.** **Calculator** is a row of the question screen's More menu, beside *Open in
spreadsheet*, and docks in the same place (one of the two is open at a time). It opens blank.
A question's keys are part of its solution: they show only after the answer is checked, and not
while answers are held to the end.

**The exam-door reset.** The SOA requires a candidate to show that the calculator's memory has
been cleared (`CALCULATOR_POLICIES` in `data/storeCatalog.ts`). On a BA II Plus a reset also puts
P/Y back to 12, the display to 2 decimals and the method to chain (guidebook p. 25). With P/Y at 12
the Bond Price keys give 1,730.67, not 1,148.77. So the simulator keeps these settings between
examples as a real one does, **Reset, as at the exam door** puts it in that state, and the card
says when a setting would give a wrong answer, with **Set it up** to fix it:

```
2ND P/Y 1 ENTER  2ND QUIT  2ND FORMAT 9 ENTER  2ND QUIT
```

## 2. What counts as a shortcut

An example gets keys when a worksheet, a menu or a memory key replaces part of the formula on at
least one of the two calculators. It then shows both, since a reader may own only one. Plain
arithmetic gets none.

| Calculation | BA II Plus | TI-30XS |
|---|---|---|
| Present and future values, payments, loans, bonds | TVM keys | the formula, typed once |
| Unknown rate or number of periods | `CPT` `I/Y`, `CPT` `N` | N by `ln`; a rate only by trial in the table |
| Payments at the start of a period | `BGN` | the formula × (1 + i) |
| Interest and principal in a payment | `AMORT` | the formula |
| Uneven cash flows, NPV, yield | `CF`, `NPV`, `IRR` | the formula; a rate by the table |
| Nominal and effective rates | `ICONV` | the formula |
| Increasing and decreasing annuities | TVM with BGN and an FV (FM-23-05, pp. 14–15) | the formula |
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
   SOA's own study note FM-23-05 (Broverman). The mock-up's engine already
   matches 40 of these, checked by a script that is not in the repo yet.
2. **Every example's keys are run in CI.** `calculatorKeys.test.ts` presses each sequence from the
   set-up state and requires the last screen, rounded as the example rounds it, to be the answer
   the example prints. A sequence that ends elsewhere fails the build.
3. **An edited example loses its keys, loudly.** A sequence names its example by the question's own
   words. If the page's question changes, the test fails and names the file.

A key the simulator doesn't model says so. It never does something approximate.

### Sources

| Source | sha256 |
|---|---|
| SOA FM-23-05, *Review of Calculator Functions for the Texas Instruments BA II Plus* | `1b71586c…e6b466fa` (already cited by the vault) |
| TI, *BA II PLUS Calculator* guidebook, 1997, 2002 (third-party copy, rbcpa.com) | `6b0887b0c5106430ad7579278813849590feb0706338c6982e2a21d3de5f1a01` |
| TI, *TI-30XS MultiView* guidebook, 2006 (third-party copy, people.math.wisc.edu) | `adb602ffc9fd0dd608a2bb217b3e7b671cd91425223e6d95c65e4a444e8007ee` |

TI's own download links returned an error page from this environment on 2026-12-25. Fetch both
guidebooks from TI and check the editions before the fixtures are written.

## 4. How it is built

**The engine**, `quiz/src/lib/calculator/`, pure and tested, in its own lazy chunk:

| File | Is |
|---|---|
| `ba2plus.ts` | the BA II Plus as a state machine: `press(state, key)`, `screen(state)` |
| `ti30xs.ts` | the TI-30XS: the entry line, its order of operations, menus and data editor |
| `keySequence.ts` | reads a sequence (`20 N`, `2nd FV`), labels its keys, counts them, runs it |
| `fixtures/*.json` | published key sequences and screens, each with its page |

Behaviour that has to be right, because an answer depends on it: chain or AOS on the BA II Plus;
the sign of money in and out; P/Y and C/Y; that `AMORT` rounds the payment to the decimals shown
(guidebook p. 28), so its balance can differ by a cent from `CPT` `PV`; that `STAT` starts on LIN,
so the step says "until 1-V", not "four times"; MathPrint exponents on the TI-30XS.

**The keys**, `Keystrokes/<Concept>.md`, one file a concept, several examples in it:

```markdown
---
concept: "[[Bond Price]]"
---
## What is the price of a $\$1{,}000$ 10-year bond paying 8% coupons semiannually, …?

### BA II Plus
- Clear the last problem: `2nd FV`
- 20 half-years: `20 N`
- 3% a half-year: `3 IY`
- Coupon of 40: `40 PMT`
- Redeemed at 1,000: `1000 FV`
- Compute the price: `CPT PV` (Negative: the price is money you pay.)

### TI-30XS
- …
```

They are not in the concept page because an edit there makes its fact check stale (`verification.md`
P4) and can move a quote the answerability check relies on. A question's keys go in the same folder
under its id. The build bundles them as `virtual:calculator-keys`, an index in the page's chunk and
the sequences with the engine.

**The screens.** `components/calculator/CalculatorKeys.tsx` (the card, placed under its example by
`WikiArticle`), `Calculator.tsx` (the drawing), `CalculatorDock.tsx` (the side panel and the phone's
sheet, on `useStopSheet`), `stores/calculator.ts` (one calculator for the app, its settings kept in
the browser). The keypad carries `data-own-keys`, as the spreadsheet does, so Enter never confirms
an answer.

## 5. Phases

1. **Exam FM.** Both engines with their fixtures, the card on the concept page and in the reader,
   and the keys for FM's worked examples. FM has 276 worked examples on 91 concept pages, and 106
   use an annuity symbol; that is the first list to go through.
2. **The quiz.** The calculator in More, and keys in the solutions of FM's sample questions.
3. **Exam P, MAS-I and MAS-II.** Counting, data and probability tables, regression. The CAS puts a
   TI-30XS MultiView on screen in its exams, so there the simulator is practice for the real one.
4. **Later, if asked for.** The TI-30X II and TI-30Xa, which the bodies also allow, and a
   "press it yourself" drill that hides the next key.

## 6. Decisions

| ID | Decision | Default |
|---|---|---|
| D56 | Free or Pro. The spreadsheet is Pro | Free, both the keys and the simulator |
| D57 | Where the keys are kept | `Keystrokes/`, apart from the concept page |
| D58 | How the calculators are drawn | Our own drawing with the real key positions and names, no TI logo, and "Not made or endorsed by Texas Instruments" |
| D59 | What counts as a shortcut | §2: a worksheet, menu or memory key; both calculators shown |
| D60 | Which calculator a new reader sees first | BA II Plus for SOA exams, TI-30XS for CAS exams, until they choose |

## 7. What the mock-up leaves out

It runs six examples and one question. On the BA II Plus it doesn't model the bond, depreciation,
date, profit, breakeven, percent-change and memory worksheets, two-variable statistics, trigonometry
or random numbers; on the TI-30XS, the fraction template, the table, stored variables, two-variable
statistics, the cursor inside a line and the mode menu. Phase 3 needs two-variable
statistics on both.

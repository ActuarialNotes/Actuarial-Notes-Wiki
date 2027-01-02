# The printed workbooks

Each is a coil-bound US Letter **workbook** (the maintainer's name for them, 2026-12-27) of one exam's concepts, with ruled notes at
the foot of every spread and its formula sheet at the back. Exam P (73 concepts, 208 pages, 365 questions) and Exam FM (90 concepts, 216 pages, 450 questions) are ready to print, 2027-01-02. Together, in a box, they are the
**Preliminary Actuarial Exam Starter Pack**. Built, not yet printed or sold.

```bash
cd quiz && npm run book -- --out book-out/p   # Exam P in its accent colour (quiz/book-out/ is git-ignored)
npm run book -- --mono                  # black pages, cheaper to print
npm run book -- --exam "Exam FM-2 (SOA)" --out book-out/fm
npm run book -- --exam "Exam FAM (SOA)" --draft    # one with concepts not ready yet
npm run book:box -- book-out/p book-out/fm         # the box's artwork, from the books' own output folders
```

| Piece | Where |
|---|---|
| Which concepts, in what order, what of a page is printed, the normal table | `quiz/src/lib/printBook.ts` (pure, tested) |
| The distribution pages: which, their plots | `quiz/src/lib/printDistributions.ts` (pure, tested) |
| Both books' problems and their answers | `quiz/src/data/workbookProblems.ts` (tested) |
| Both books' learning outcomes, in our words | `quiz/src/data/workbookOutcomes.ts` (tested) |
| The typesetting and the PDFs | `quiz/scripts/study-guide-book.mjs` |
| The box's artwork | `quiz/scripts/study-guide-box.mjs` → `box.pdf`: back, edge and front on one sheet, with bleed |
| Output | `interior.pdf` (trim size, no bleed), `cover-front.pdf`, `cover-back.pdf` (0.125 in bleed), `cover-art.svg`, `book.json` |

## What is on a page

- **A concept is a spread**: it opens on a left page and ends on its right one, so nothing is turned to finish it.
  The content is set at the least height that holds it and the notes take the rest. A concept that would leave
  under 1.6 in of notes is set in slightly smaller type, and one that still would gets as many more spreads as it needs.
- **Key concepts**, on the notes bar: the other concepts that page names, with their page numbers.
- **A code** on each concept opens its page in the app (`/wiki/concept/…?utm_source=book-p`). These addresses are
  printed, so **a concept page that is in a book must never lose its address**.
- **The cover is black, with the app's cover art** (style guide §14; the maintainer's request, 2026-12-29): the exam's own design and hue
  from `examCover.ts`, fading to black where the words are, with the exam's logo tile in the corner and check marks for what is inside. The
  box layers its books' art. A change to an exam's design in the app changes its book at the next build. The pages inside carry the accent.
- **A topic opens on its study guide**: the guide's *Start with* path, then the learning outcomes, each with a box to
  tick and the page of every concept it covers (`BookPart.lines`). The outcomes are our own words and order, not the syllabus's (the
  maintainer's decision, 2027-01-02); the app's study guides keep the syllabus's. The concepts follow in the guide's own order.
- `npm run book -- --exam "Exam FM-2 (SOA)" --covers` makes the covers alone.
- **Probability distributions**, two facing pages at the back, discrete and continuous: for each distribution the exam's syllabus names, its
  page's opening sentence, probability function, mean and variance, and a plot drawn from the simulators' densities. Exam P has 11;
  Exam FM's syllabus has none, so its book has no such pages. A lognormal, Pareto or Weibull isn't drawn yet (`BOOK_DISTRIBUTIONS`), so check
  FAM's and MAS-I's before printing. Moment generating functions aren't printed: Exam P's readings leave them out.
- **Questions beside the notes** (the maintainer's request: Exam FM 2026-12-29, Exam P 2027-01-02). The foot of each page is two columns: questions on the left,
  ruled notes on the right. Every concept has its three comprehension questions (`comprehension-questions/`, the app's own check) and
  two problems to work out, printed without answers; the key is two facing pages at the back. The problems are ours
  (`quiz/src/data/workbookProblems.ts`): each answer is computed there from the question's figures, never typed, and all 326 (146 for
  Exam P, 180 for Exam FM) were solved again by a second reader who hadn't seen the key. Eight of Exam P's were
  replaced after that and worked again by hand. A concept too long to hold them gets a spread for its questions and
  notes (19 do in Exam P, six in Exam FM). Another exam's book has them once every concept has questions; until then its notes run the full width.
- **The formula sheet**, eight pages in Exam P's and six in Exam FM's: the formula boxes of the book's own concepts in syllabus order (`bookFormulas`, the app's
  sheet in `formula-sheet.md`), a concept to a card with its page, the main ones in white. A card that runs on
  into the next column has its name again. Its type is as large as an even number of pages holds.
- **Check marks on the front cover and the box** say what is inside: `included` in the script, read off the book being built, so a
  cover never ticks what its book lacks.
- **Before the index**: a page of BA II Plus keys in Exam FM's book, the standard normal table in the others. The keys are the
  vault's own (`Keystrokes/`), eight examples named in `CALCULATOR_EXAMPLES`, and CI runs them on the simulator.
- The contents, index and calculator pages are set smaller until they fit, and the build says when one still doesn't.
- Only the learning outcomes and the problems to work out are written for the book. A mistake is fixed on the concept page and the book rebuilt.

## What stays out

- **A page that isn't fact checked, or has a finding open.** The build stops: a printed page can't be corrected.
- **The syllabus's own sentences.** The build stops for an exam with a topic missing from `workbookOutcomes.ts`; a `--draft` prints them.
- **Other people's material** (`NOTICE.md`): the SOA's sample questions and syllabus wording, and the
  distribution plots in `Media/*.svg`. Only `Media/Figures/` is printed, and the objectives appear by name and weight.
- Sections headed "on other exams" or "on later exams", and a section that opens "On Exam FAM …" in the book of an exam it
  doesn't name. A trap card at the foot of one is the page's own, and stays.
- **A page written for another exam** (`ANOTHER_EXAMS` in `formulaSheet.ts`; the build names it). The Inflation page is all insurance
  claims, so Exam FM's book leaves it out: FM's inflation is defined on Real Rate of Interest.

The font is Source Sans 3 (SIL Open Font License), which may be embedded in a book that is sold.

## Who prints it

**Lulu, on demand.** Read 2026-12-27.

| | What it says | Source |
|---|---|---|
| Coil | 2 to 470 pages, black plastic coil, 10 pt colour cover | Lulu's Getting Started guide |
| Margin | The coil takes about 0.375 in; at least 0.5 in inside. Ours is 0.85 | [Coil cover help](https://help.lulu.com/en/support/solutions/articles/64000306954-creating-your-coil-bound-cover) |
| Time | 3 to 5 days under 100 copies, longer at holidays | [Production time](https://help.api.lulu.com/en/support/solutions/articles/64000254637-what-is-the-production-time-for-an-order-) |
| Fee through its API or shop apps | US$0.75 or CA$1.05 an order | [Fulfilment fee](https://help.api.lulu.com/en/support/solutions/articles/64000265990-per-order-fulfillment-fee) |
| Retailers | Coil isn't offered, and Amazon and Ingram don't take study guides or workbooks through Lulu | [Exclusions](https://help.lulu.com/en/support/solutions/articles/64000267552-retail-distribution-print-exclusions) |

### What each printer charges for this book

Read off each printer's own calculator on 2026-12-27 for Exam P at 162 pages, before the distributions and formula sheet were added (it is 208
now, which at Lulu works out to about US$18.64 in blue and $14.93 in black): letter, 60 lb uncoated, black coil, colour cover
(gloss laminated at Sure Print and Newprint). A copy, in Canadian dollars, before tax and shipping. US prices at 1.4339, the
Bank of Canada's rate for 2026-12-24.

| Blue pages | 25 | 50 | 100 | 250 | 500 | 1,000 |
|---|---|---|---|---|---|---|
| [Lulu](https://www.lulu.com/pricing) (US$16.05) | 23.01 | 23.01 | 23.01 | 23.01 | 23.01 | 23.01 |
| [Sure Print & Design](https://sureprintanddesign.ca/short-run-book-printing-calculator/), Ontario | 35.52 | 28.71 | 22.99 | 18.87 | 16.05 | ask |
| [Newprint](https://www.newprint.ca/spiral-coil-bound-books) | 36.71 | 31.74 | 25.00 | 19.62 | 15.72 | 12.00 |
| [48 Hour Books](https://www.48hrbooks.com/book-printing/pricing-calculator) (160 colour + 2 black) | 58.69 | 45.90 | 35.09 | 38.77 | 38.90 | not priced |

| Black pages | 25 | 50 | 100 | 250 | 500 | 1,000 |
|---|---|---|---|---|---|---|
| Lulu (US$13.19) | 18.91 | 18.91 | 18.91 | 18.91 | 18.91 | 18.91 |
| Sure Print & Design | 14.13 | 12.19 | 10.84 | 9.47 | 8.11 | ask |
| Newprint | 33.85 | 26.36 | 21.61 | 17.42 | 14.29 | 10.74 |
| 48 Hour Books (25 free from 100 up) | 18.77 | 14.70 | 10.14 | 10.40 | 9.19 | not priced |

- **Newprint's "from CA$2.96" is an 8-page black booklet, 4.75 in square, at 100 copies.** It is the cheapest in blue from
  500 copies (CA$7.38 at 2,500), and its smallest listed run is 10.
- **Lulu prints and posts single orders.** A batch is paid for first, then stored and posted by us; Newprint puts 100 copies
  at 104 lb.
- PrintingCenterUSA is US$19.48 in colour and $15.80 in black at 100, after its 10% first-order code. BD Print stops at 100
  pages and starts at 500 copies. DocuCopies showed no price, Short Run Printing asks for a postcode, and Grafix Media,
  Printivity and Mixam couldn't be read.

## The size: US Letter

Lulu is the printer (the maintainer's choice, 2026-12-27). It charges the same a page for letter, A4, 7 × 10 and Crown
Quarto, so a smaller page costs more because the book runs longer. Exam P typeset at each size, before those pages were added:

| Size | Pages | Lulu, colour (US$) | |
|---|---|---|---|
| 8.5 × 11 | 162 | 16.05 | Everything fits |
| A4 | 158 | about 15.80 | Two concepts have lines wider than the column |
| 7 × 10 | 192 | about 17.75 | Three do. MAS-I would be about 460 pages, and Lulu's coil stops at 470 |
| 6 × 9 | 268 | about 18.20 | Nine do, and four concepts run out of room for notes |

## Every exam

The same command makes any exam's book. As drafts on 2027-01-02, at letter size, with Lulu's colour price worked out from
the page counts it quoted (about US$0.056 a page):

| Exam | Pages | Print (US$) | Concepts ready |
|---|---|---|---|
| P | 208 | 18.64 | 73 of 73 |
| FM | 216 | 19.09 | 90 of 90 |
| FAM | 232 | 19.99 | 43 of 86 |
| SRM | 104 | 12.79 | 8 of 41 |
| PA | 78 | 11.33 | 5 of 27 |
| ALTAM | 162 | 16.05 | 18 of 64 |
| ASTAM | 154 | 15.60 | 30 of 58 |
| MAS-I | 410 | 30.00 | 117 of 178 |
| MAS-II | 244 | 20.66 | 21 of 102 |
| 5 | 372 | 27.86 | 131 of 143 |
| 6C | 352 | 26.74 | 23 of 159 |
| 7 | 120 | 13.69 | 20 of 43 |

*Ready* is fact checked with no finding open. Still to fix in the typesetter: DISC-IA stops the build (*CGL Coverage A
Exclusions* has a block taller than a page's column), one formula in Exam 9's book doesn't typeset, the contents and index of Exams 5, 6C and MAS-I run off their one page (and one part's opening page in 6C), and a few tables are wider than
their column (the build names them).

## Box sets

The coil leaves a book no spine to read, so the box carries each exam's tile on its edge. The first is the
**Preliminary Actuarial Exam Starter Pack**, P and FM: about US$37.73 of printing in a box about 1.6 in wide. The box is black like the
covers, with both tiles, both covers' pictures and a space for the barcode; its artwork is 9.25 × 11.25 × 1.6 in until a box
maker's template replaces it (`--panel`). At $76 (15% off two $39 books, plus $10 for the box) it leaves about
$28 before shipping, with the box and packing **guessed at $8** until a box maker quotes. Books over 300 pages are
proposed at $49.

| Who boxes it | What it says |
|---|---|
| Us, with a box maker | The only way to box Lulu's books. Start with 25 sets |
| [BookVault](https://help.bookvault.app/how-much-does-a-box-set-or-slipcase-cost) | £10 to £15 a box, [no minimum](https://help.bookvault.app/is-there-a-minimum-order-quantity-for-boxsets/slipcases), [made in the UK](https://help.bookvault.app/where-are-box-sets-and-slipcases-printed) and shipped worldwide, [only with books it printed](https://help.bookvault.app/can-i-order-a-box-set-on-its-own). It prints spiral books, but doesn't say whether they can go in a box: ask |
| [Lulu bundle](https://help.luludirect.lulu.com/en/support/solutions/articles/64000306950) | Two to ten books as one item, printed to order, with no box. Sold through our own store, not Lulu's bookstore |

## The plan to sell it

At **$39**, a proposal (printed ASM and ACTEX manuals start at $189 with their digital licence, `storeCatalog.ts`):

| Where | Colour | Black | What it takes |
|---|---|---|---|
| Lulu Bookstore (80% after print cost) | about $16.29 | about $19.26 | A listing. No code |
| Our own checkout, Lulu ships | about $18.18 | about $21.89 | Stripe checkout, Lulu's API, support and tax |

The second row takes off Lulu's fee and an assumed 2.9% + $0.30 card fee. The buyer pays shipping in both.

1. **Proof.** One copy in colour and one in black. Check the coil margin, the blue, the codes and a pen on the paper.
2. **Lulu Bookstore, January 2027**, before registration closes on February 2 for the March 1 to 12 sitting. Linked from
   the Store, Exam P's study guide and its formula sheet, and one email. Those links are the first test of demand.
3. **April 6 is the next deadline**, for the May 7 to 18 sitting. Judge it after that one: at 50 sold, build our own
   checkout, which earns about $1.90 more a copy but, more usefully, knows the buyer and can include Pro.
4. **At 250 a sitting**, print a batch: Sure Print at 250, Newprint at 500 or more. Exam FM is listed beside Exam P, and the first box is the Starter Pack.

## Before the first sale

- **The licence.** The text is CC BY-SA 4.0, so anyone may reprint it, though not under our name or logo. The book says so.
- **The SOA.** Its [terms](https://www.soa.org/legal/about-terms-cond-website/) need permission for its marks and for
  commercial use of its website's material. The book uses "Exam P" to say what it is for and carries a disclaimer. The topic
  names and weights are the syllabus's; its sentences aren't printed. Have a lawyer look at all of it.
- **Contributors.** Confirm nobody else's text needs crediting by name.
- **Tax, if sold from Canada.** Registration for GST/HST is required past $30,000 of sales in four quarters. CRA's
  [GI-065](https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/gi-065/point-sale-rebate-on-books.html)
  lists "exam preparatory books" as qualifying for the book rebate and "notebooks" and books "designed primarily for writing on"
  as not, which is why the cover doesn't say notebook. *Workbook* makes this worth asking an accountant before the first sale.
- **`docs/store.md` says nothing is sold here.** Linking to Lulu keeps that true; our own checkout changes it.

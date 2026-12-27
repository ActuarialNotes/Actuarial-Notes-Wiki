# The printed study guide

A coil-bound US Letter book of one exam's concepts, with ruled notes at the foot of every spread. Exam P
is the first (2026-12-27): 72 concepts, 162 pages. Built, not yet printed or sold.

```bash
cd quiz && npm run book                 # Exam P in its accent colour → quiz/book-out/ (git-ignored)
npm run book -- --mono                  # black pages, cheaper to print
npm run book -- --exam "Exam FM-2 (SOA)" --draft   # a draft of another exam
```

| Piece | Where |
|---|---|
| Which concepts, in what order, what of a page is printed, the normal table | `quiz/src/lib/printBook.ts` (pure, tested) |
| The typesetting and the PDFs | `quiz/scripts/study-guide-book.mjs` |
| Output | `interior.pdf` (trim size, no bleed), `cover-front.pdf`, `cover-back.pdf` (0.125 in bleed), `book.json` |

## What is on a page

- **A concept is a spread**: it opens on a left page and ends on its right one, so nothing is turned to finish it.
  The content is set at the least height that holds it and the notes take the rest. A concept that would leave
  under 1.6 in of notes is set in slightly smaller type, and one that still would gets a second spread.
- **Key concepts**, on the notes bar: the other concepts that page names, with their page numbers.
- **A code** on each concept opens its page in the app (`/wiki/concept/…?utm_source=book-p`). These addresses are
  printed, so **a concept page that is in a book must never lose its address**.
- **The cover is black** with the exam's logo tile in its accent colour (the maintainer's choice, 2026-12-27); the pages inside carry the accent.
- Nothing is authored for the book. A mistake is fixed on the concept page and the book rebuilt.

## What stays out

- **A page that isn't fact checked, or has a finding open.** The build stops: a printed page can't be corrected.
- **Other people's material** (`NOTICE.md`): the SOA's sample questions and syllabus wording, and the
  distribution plots in `Media/*.svg`. Only `Media/Figures/` is printed, and the objectives appear by name and weight.
- Sections headed "on other exams" or "on later exams".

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

Read off each printer's own calculator on 2026-12-27: 162 letter pages, 60 lb uncoated, black coil, colour cover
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

## The plan to sell it

At **$39**, a proposal (printed ASM and ACTEX manuals start at $189 with their digital licence, `storeCatalog.ts`):

| Where | Colour | Black | What it takes |
|---|---|---|---|
| Lulu Bookstore (80% after print cost) | about $18.36 | about $20.65 | A listing. No code |
| Our own checkout, Lulu ships | about $20.77 | about $23.63 | Stripe checkout, Lulu's API, support and tax |

The second row takes off Lulu's fee and an assumed 2.9% + $0.30 card fee. The buyer pays shipping in both.

1. **Proof.** One copy in colour and one in black. Check the coil margin, the blue, the codes and a pen on the paper.
2. **Lulu Bookstore, January 2027**, before registration closes on February 2 for the March 1 to 12 sitting. Linked from
   the Store, Exam P's study guide and its formula sheet, and one email. Those links are the first test of demand.
3. **April 6 is the next deadline**, for the May 7 to 18 sitting. Judge it after that one: at 50 sold, build our own
   checkout, which earns about $2.40 more a copy but, more usefully, knows the buyer and can include Pro.
4. **At 250 a sitting**, print a batch: Sure Print at 250, Newprint at 500 or more. Exam FM is the next book.

## Before the first sale

- **The licence.** The text is CC BY-SA 4.0, so anyone may reprint it, though not under our name or logo. The book says so.
- **The SOA.** Its [terms](https://www.soa.org/legal/about-terms-cond-website/) need permission for its marks and for
  commercial use of its website's material. The book uses "Exam P" to say what it is for and carries a disclaimer. Have a
  lawyer look at both.
- **Contributors.** Confirm nobody else's text needs crediting by name.
- **Tax, if sold from Canada.** Registration for GST/HST is required past $30,000 of sales in four quarters. CRA's
  [GI-065](https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/gi-065/point-sale-rebate-on-books.html)
  lists "exam preparatory books" as qualifying for the book rebate and "notebooks" and books "designed primarily for writing on"
  as not, which is why the cover doesn't say notebook. Confirm with an accountant.
- **`docs/store.md` says nothing is sold here.** Linking to Lulu keeps that true; our own checkout changes it.

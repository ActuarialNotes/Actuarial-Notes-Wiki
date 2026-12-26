# The Store

The **Store** (`/store`, in the sidebar after Projects, where it reads **Shop** — the name on screen) gathers the real products an
actuarial candidate buys — **exam registration**, **study materials**, the
**calculators** the exams allow and the syllabus **textbooks** — and sends the reader to
the page where each is sold. **Nothing is sold on Actuarial Notes.** Every product opens
a sheet of what its seller says about it, and the sheet's one button goes to the seller,
in a new tab.

The **Gem Shop** (`/store/gems`) is a corner of it: the characters, skins and banners
bought with the gems earned for correct answers. It is the one place in
the Store where anything is bought in the app. Before the Store existed it *was* `/store`;
the old `?tab=` links are sent on to it.

**Pro** is listed beside it, in the panel at the foot of the shelf: one row to `/upgrade`,
where the subscription is taken through Stripe. It reads *Active* for a reader who has it.

## The rules

1. **Transcribed, never constructed.** The vault's rule (`docs/verification.md`,
   `docs/mock-exam-browser.md`) holds for every product: a name is the seller's title for
   it, a price is the price its page showed on the date the product carries, a list of
   contents is what the page says is included — condensed, never added to — and a quote
   is verbatim. A fact the page doesn't state is **absent**, and the Store shows nothing
   in its place: no estimated price, no "about", no invented edition. Where a seller's own
   pages disagree with each other (a manual that is "14 full length exams" in one place and
   "3 practice exams" in another), the Store takes neither.
2. **Every price carries its date and its page.** Prices go stale. Each offer has a
   `checked` date, and the sheet prints it under the button beside a link to the page, so
   a reader can check before buying. Re-read a page and move its date *together*, never
   one without the other.
3. **Out, not in.** The buttons are plain links to the sellers (`target="_blank"`,
   `rel="noopener noreferrer"`), and each sheet says nothing is sold here. A click is
   recorded as `store_outbound_clicked` (`lib/analytics.ts`: product, seller, aisle) — the
   one thing the Store learns.
4. **Nothing is fetched from a seller just by browsing.** The sellers' logos are copies in
   `quiz/public/store-sellers/` — the files their sites serve, resized — never hotlinks,
   for the reason `lib/resourceMeta.ts` gives for the "Get a copy" logos. The one live
   request is a textbook's Amazon price, asked when its sheet opens
   (`lib/amazonPrice.ts`), and only on a deployment with Associates credentials.
5. **The seller's own picture, or the Store's book.** A product whose seller's (or for
   a calculator, maker's) page shows a picture of it carries that picture as `image`
   (`ProductImage` in `lib/store.ts`): copied into `quiz/public/store-products/` — trimmed,
   given a transparent background where it had a white one, resized to WebP, never redrawn
   — with the page it came from in `from`, which `storeCatalog.test.ts` holds to the
   seller's own domain. A `cover` (a manual's flat front) is bound into a book in 3/4 view,
   its spine printed with the cover's own left edge (`BoundCover` in
   `components/store/ProductArt.tsx`); a `photo` (a calculator, a laptop, an app tile) is
   shown as it is (`ProductPhoto`). A textbook's vault cover is bound the same way. Where no
   page shows the product — Coaching Actuaries' pricing pages, a seller whose only image is
   its logo — the card shows the **Store's book** (`MockupBook`): the same binding, its cover
   printed in the exam's accent (`lib/examColors.ts`) with the product's own title
   (`coverTitle` fits it), its seller and its kind, in the Store's type, so it can't pass for
   a real jacket. The BA-35, discontinued and pictured nowhere, is still drawn from what
   tells the models apart (`CalculatorArt`), in the object's own colours.

## The kit

With an exam chosen and nothing else (no aisle, no search, no refinement) the Shop is that
exam's **kit** (`components/store/ExamKit.tsx`, `components/store/KitChooser.tsx`,
`lib/storeKit.ts`): its shelf read as what a candidate needs for the exam. Redesigned
2026-12-07 after a review of the step-by-step kit, which had three filled buttons on one
screen, a Register button beside "Dates not published yet", a "0 of 4 done" bar that graded
shopping, and an accordion that showed one step at a time. With no exam in the address the
Shop opens on the exam in focus; choosing **All** writes `?exam=all`.

From the top:

- **The sitting**: its date and how far off it is.
- **Your kit costs**: the registration fee, which counts before anything is chosen, plus the
  lowest price of each product the reader has chosen, as one total ("from" when any of them
  is sold at more than one price), with the bar of each part's share folded under it, opened
  by a tap on the total (`kitCost`). A step ticked
  with no product named, or a product with no printed price, adds nothing; a choice priced in
  another currency is left out of the total and the card says so, never converted.
- **Registration**, a status rather than a button, in a few words: open until when,
  opens when, closed, or dates not out yet, from `registrationStatus`; the fee; **Dates
  and fee**, which opens the registration's sheet (its timeline, and the button out to the
  body); and **I’ve registered**. An exam whose registration is several course packages (the
  DISCs) gets a row in the list below instead.
- **What you’ll use**: one row per step (Calculator, Study guide or course, Practice
  questions, Review with flashcards), never reordered. A row says what the reader chose,
  **Included** where the app already gives it (the exam's question bank in Practice and the
  flashcard deck, for an exam in `QUIZ_EXAMS`), or, for a step not yet chosen, the price tag of
  its cheapest product ("from $13.49", or **Free option**); the count of options is in the chooser. A step with no products and nothing included is left out.
- **Browse**: the aisles as rows, with their counts, then Pro with its price tag. The aisle pills are drawn only
  off the kit; their first pill, **Your kit**, comes back to it.
- **One filled button** at the foot, for the next decision the reader can act on: register
  while registration is open, then the first step with neither a choice nor anything included.

A row opens the **chooser**, a popup of the step's products: a kind filter where the step has
two kinds or more (`stepKinds`), **By kind** (the shelf's order) or **Lowest price first**
(`stepOptions`), each product with its kind, seller, price range and a bar on the step's one
price scale, and a chevron to its sheet. The study steps end in **Something not listed here**;
practice and flashcards begin with what the app includes. Picking is confirmed (**Use this
one**), so a stray tap changes nothing, and **Clear choice** undoes it. **Compare N** opens the
comparison for the step's kinds.

The choices are the reader's own, kept in this browser only (`hooks/useStoreKit.ts`,
`actuarial_store_kit_v1`: per exam, per step, the product's id or `''` for a choice that names
no product; the first version's list of ticked steps still reads). The step id `practise` keeps
its old spelling for those saved choices. The kit decides nothing about what to buy: every
product still opens its sheet, and the sheet's one button goes to the seller.

## The shelf

An aisle, a search, a refinement or **All** shows the shelves.


| Aisle | Built from | What a card is |
|---|---|---|
| **Registration** | `data/examFees.ts` (the fee table, also the study guide info panel's "Fee" row) and the sittings tables (`data/examSittings.ts`, `data/examSittingDetails.ts`) — plus the DISC course packages, which include the exam | an outlined row: the exam's logo, its name, one line on where registration stands, and the fee; the sitting's dates are on its sheet |
| **Study materials** | `STUDY_PRODUCTS` in `data/storeCatalog.ts` | a product card: the drawing, the kind, the name, the seller, the price ("From" when the page offers choices) |
| **Calculators** | `CALCULATORS` and `CALCULATOR_POLICIES` in `data/storeCatalog.ts` | a product card with the bodies whose lists carry it |
| **Textbooks** | `virtual:store-books` (`lib/storeBooks.ts`) | the book's cover |

The header is the Resources page's: the **search bar** on top (`StoreSearchBar`, `?q=` —
it narrows every aisle at once and counts as a refinement, matching an item's name, its
seller and authors, its exams and its kind: `itemMatchesQuery`), then the title with the
**SOA / CAS** picker beside it — the same stored choice as the Study Guides and Quiz tabs
(`lib/bodyFilter.ts`); a URL naming an exam opens on that exam's ladder
(`storeBodyForExam`) — and under it the strip of that body's exams. The exams are
`lib/storeExams.ts`: each carries the `ladders` it stands on (P and FM on both, the DISCs
on CAS's, FAM through ATPA and the FSA exams on the SOA's). With no exam chosen, the shelf
holds what is for one of the body's exams and the calculators its list allows
(`itemMatchesBody`).

An exam sat under a syllabus per region — CAS Exam 6 (6C, 6U, 6I, 6T), the SOA's GH 201
and ILA 201 — is **one exam** here, narrowed by region (`?region=6C`,
`lib/examVariants.ts`): the region of the reader's page in focus, or the one the address
names. The region picker that stood under the strip went with Phase E. A region narrows the textbooks to the ones that region's study
guide assigns and the study materials to those written for it (`StudyProduct.variant`,
set only where the seller's title names the region) or for the exam whichever region;
the registration is one exam, one fee.

Two choices narrow it, and both ride the URL (`?exam=FM&aisle=study`) so Back and a shared
link keep them: the **exam** and the **aisle pills**. The exam is the reader's exam in focus
(`docs/redesign-spec.md` §6) unless the address names another (`?exam=FM`) or every exam
(`?exam=all`); the header's one switch, this exam or All exams, moves between the two. The
strip of exam logos and the SOA / CAS picker that stood here went with Phase E, and an exam
sat by region opens on the region of the page in focus (`?region=6U` still names another). With no aisle chosen, an aisle shows six products and "See all": for
the whole Store, one exam at a time up the ladder (`showcase`), and for registration the
ones open now, soonest deadline first (`registrationUrgency`); the aisle itself stays in
ladder order. Study materials stand exam by exam, and within an exam like with like —
manuals, courses, practice, flashcards, bundles — cheapest first.

Below the pills is the filter row every list in the app carries (Resources, the question
search): two dropdowns, always on screen, that narrow every aisle at once, each choice in the URL
too (`?free=1&price=under-100&by=ACTEX+Learning`, repeated for several). **Price** offers Free
(every price nothing, or a textbook its publisher puts online) and then bands on the lowest price
an item is sold at (under $100, $100–$299, $300–$599, $600+), each with how many items it would
leave (`priceOptions`); an item with no printed price is in
none of the bands. Then **Publisher / author** (the seller, the examining body or a book's publisher, and the
people a product's "By" line or a book's Authors names — `splitPeople` drops credentials, roles
and team names, and `canonicalAuthors` joins "Weishaus" to "Abraham Weishaus" when the shelf
has exactly one such full name). OR within a filter, AND across them; with any refinement on,
the aisles show every match rather than a preview.

Every card is an outlined tile on the ground (style guide §13.1): no shadow, no wash behind the picture, the exam's colour only on its logo and in the Store's own book. A card leads with its picture, the exam's tile in the picture's top-left corner (a
calculator's SOA / CAS verdicts there instead), then its name, and ends on one line: the seller on the left,
the price on the right as a **price tag** (`PriceTag` in `components/store/StoreCards.tsx`: 17px bold on a light
highlight, "from" small before it), the one thing on a card with a highlight behind it. A card says no more
than that: the kind, the reviews, an edition and a sitting's dates are on the sheet it opens. Every price
the kit and its chooser print is the same tag.

### Comparing study materials

**Compare** opens one exam's study materials (`components/store/CompareSheet.tsx`,
`comparisonFor` / `comparisonFactLabels`), read **question by question**: the products first,
each with a tick that keeps it in the comparison or takes it out (**Just the first two** /
**Show all**), then a section per thing the sellers state — the price, the kind, the options,
what's included, every fact any of them prints (Format, Access, Author, Edition…), the exam
windows, the reviews, the date the page was read, and where to buy — with every product's
answer on its own line under it, headed by its seller's logo and its name — never a number,
which left the reader remembering what "3" was by the fourth section. Nothing scrolls sideways, so it reads the
same at 390 px as on a desk (`e2e/store.spec.ts` checks it). The price section draws every range
on one scale (`priceScale` / `priceBar` in `lib/storeKit.ts`, the top rounded up to the next
hundred; none when the prices are in two currencies) and marks the lowest. A seller that doesn't
state something gets a dash, never a guess. Opened from a kit step it holds that step's kinds
(`comparableKinds`) under the step's name; from the study-materials heading, all of them, with
kind pills to narrow. The sheet's own exam strip moves between exams.

### Reviews

`data/storeReviews.ts` quotes what candidates and sellers say, from three places: **r/actuary**
(read through the Arctic Shift archive, which keeps a comment's text as posted — Reddit's own
site refuses the session's requests), the **Actuarial Outpost** forum, and **the seller's own**
reviews or testimonials. Every quote is copied from the page it links to, cut only at an
ellipsis, never reworded, with its author as shown and its date; the selection follows what the
threads say rather than picking the praise. A seller's aggregate rating is carried only when its
page prints one (`PUBLISHER_RATINGS`). The sheet shows a tally by source, then the quotes, newest
first; a card shows the count beside its kind; the comparison has a row for them.
`storeReviews.test.ts` holds each to a known product, a link on its source's own domain, a date
no later than the day they were gathered and a quotable length. To add one: read the post,
copy the words, record the permalink and date — and when a product's threads turn critical, the
quotes should too.

### The disclaimer

Every listing ends in the same legal notice (`storeDisclaimer` in `lib/store.ts`), naming its own
seller and the date its page was read: independent of the seller and the examining bodies, marks
used only to identify, details transcribed and governed by the seller's page, nothing sold here,
reviews their authors' opinions, provided "as is" with no advice and no paid placement. The
Store's footer carries it folded under "Nothing is sold here. Disclaimer", and the comparison table carries it too. Change the wording there, once.

### Registration

A registration is assembled, not authored: for each exam with a transcribed fee, the fee
(`EXAM_FEES` — one table, so the ticket and the info panel can't disagree), the exam's
facts from `EXAM_ABOUT`, and where its registration stands (`registrationStatus`):

- **open** — the first published sitting whose deadline hasn't passed: "Register by
  Dec 15 · in 74 days", amber in the last fortnight (§4.1, *due*);
- **opens** — that sitting has a published opening date still to come ("Registration
  opens the week of Oct 26" — SOA dates P's by the week, and the milestone's label says
  so);
- **closed** — the next published sitting's registration has closed;
- **unscheduled** — no sitting published yet.

A deadline transcribed into `examSittingDetails.ts` replaces the one its sittings row
carries — the timeline's rule — so PCPA's December project, whose row has none, reads
its December 9 from the details. The sheet draws the sitting with the study guide's own
`SittingTimeline`. A fee paid in parts prints as its parts ("$300 + $700"), not a total
that would read as one payment. The DISCs have no CAS fee — "The course fee includes one
attempt at the exam" — so their registration is The Institutes' course package, which
stands in this aisle; `storeCatalog.test.ts` holds that only a product whose every option
"Includes Exam Fee" may.

### Study materials

Each product is one seller's page: its title, its options (licence lengths, print or
digital, with or without videos, packages — grouped the way the page groups them, and
drawn as a grid when they are a ladder of access lengths), what's included, its format,
edition, author and access, and a sentence of its own description. The sellers are the
providers on the CAS's own list of study-aid vendors ("Seminars and Study Aids",
casact.org) and the established providers of SOA Exams P and FM; ASM's manuals and Howard
Mahler's guides are listed under The Actuarial Bookstore, where both send their buyers.

### Calculators

The SOA and the CAS list the same six entries, and the Store has one card per entry —
"TI-30XS MultiView (or XB battery)" is one card with the TI-30XB as its twin, as the lists
have it. Facts and features are Texas Instruments' (the BA-35's from its Quick Reference
Guide, the only page TI keeps for it); prices are retailers' listings. Each body's rules
(memory cleared at the door, how many calculators, what happens if you forget one — the
CAS embeds a digital TI-30XS MultiView in its exams) are kept in their words.
`storeCatalog.test.ts` pins every card to the exact line it occupies on both lists.

### Textbooks

`lib/storeBooks.ts` reads the vault at bundle time: every `Resources/Books` page typed
Textbook or Casebook with an ISBN that at least one exam's `Source Material` lists, with
each exam's assigned chapters. It is the study guides' own reading list, so a book added
to an exam's sources is on the shelf at the next build. A book's sheet offers a library
(WorldCat), The Actuarial Bookstore (for a book it stocks) and Amazon — the same places as
the resource page's "Get a copy" menu — and links back to its page in the study guide. A book the publisher puts
online free says **Free online** where a card prints its price.

## Files

| File | What |
|---|---|
| `quiz/src/pages/Store.tsx` | The page: header, the exam switch, aisle pills, shelves, Pro and Gem Shop rows (lazy route) |
| `quiz/src/pages/GemShop.tsx` | The gem cosmetics shop, `/store/gems` |
| `quiz/src/components/store/StoreCards.tsx` | Ticket, product card, book card, the exam chips and price |
| `quiz/src/components/store/ProductSheet.tsx` | The product sheet, per aisle — with its reviews and disclaimer |
| `quiz/src/components/store/CompareSheet.tsx` | The comparison table of one exam's study materials |
| `quiz/src/components/store/useStoreDialog.ts` | What both dialogs do while open: focus, Tab, Escape, scroll lock |
| `quiz/src/components/store/ExamKit.tsx` | The kit: the cost, registration's status, what the reader will use, the aisles as rows |
| `quiz/src/components/store/KitChooser.tsx` | The kit's chooser: one step's products, filtered, sorted and picked |
| `quiz/src/components/store/ProductArt.tsx` | The pictures: bound covers, product photos, the Store's book, the drawn calculator |
| `quiz/src/components/store/SellerLogo.tsx` | A seller's logo tile, monogram fallback |
| `quiz/src/lib/store.ts` | Types, aisles, prices, registration status, the shelf and its filters (pure, tested) |
| `quiz/src/lib/storeExams.ts` | The exams the shelf narrows to, their ladders and regional variants |
| `quiz/src/components/store/StoreSearchBar.tsx` | The Shop's floating search bar |
| `quiz/src/lib/storeBooks.ts` | The textbook aisle from the vault (pure, tested; runs in `vite.config.ts`) |
| `quiz/src/data/storeCatalog.ts` | Sellers, study materials, calculator policies and calculators |
| `quiz/src/data/storeReviews.ts` | The quoted reviews and the sellers' printed ratings |
| `quiz/src/data/examFees.ts` | The exam fee tables |
| `quiz/public/store-sellers/` | The sellers' logos |
| `quiz/public/store-products/` | The sellers' and makers' own product pictures (`image`) |
| `quiz/public/review-sources/` | Reddit's logo (Actuarial Outpost serves only its web host's default icon, so it gets a monogram) |

## Adding or updating a product

1. Read the seller's page — the HTML, its JSON-LD or the data the page itself draws its
   price from. A price only a script can show, behind a bot check, is left out rather than
   guessed.
2. Add or edit the entry in `data/storeCatalog.ts` with today's `checked` date. A new seller
   needs a `STORE_SELLERS` entry and its logo in `public/store-sellers/` (the site's own
   icon — `apple-touch-icon` or the largest favicon — resized to 96px). If the page shows
   the product, copy its picture into `public/store-products/` as WebP and set `image`
   (`cover` for a flat front cover, `photo` for anything else) with the page in `from`.
3. `npm test` — `data/storeCatalog.test.ts` checks every offer goes to the domain of the
   seller it names, every date and price is well formed, every exam is one the shelf
   knows, every calculator is on the list it claims, and every logo is in the bundle.

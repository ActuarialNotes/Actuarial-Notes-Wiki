---
paths:
  - "quiz/src/pages/wiki/WikiResource*"
  - "quiz/src/components/wiki/{Resource,GetCopyMenu,SourceMaterial,VintageChanges}*"
  - "quiz/src/lib/{resource,sourceMaterial,copyPlaces,bookOffers,amazonPrice}*"
  - "quiz/src/data/syllabusVintages*"
  - "quiz/api/{book-offers,amazon-price}.js"
  - "quiz/src/hooks/useCopyCountry.ts"
---

# The Resources shelf and how a resource page is drawn

- `docs/resource-page-v2.md` — **how a resource page is drawn**, the Reference Card: the cover,
  title and authors, the facts as one strip of label-over-value pairs, then **On the syllabus**, a
  row per exam (`components/wiki/ResourceReferenceCard.tsx`, `resourceFacts`); *Read PDF* / *Get a
  copy* is the one filled button, at the **foot** where a concept has Practice (the reader's foot
  in `ConceptPopup`, reported up by `ConceptPagePanel`'s `onResourceMeta`; a sticky foot on
  `/wiki/resource/…`, which has no place bar); Fact Check is a row of More, then the lead and the document's divisions gathered under **Contents** —
  folded into one `<details>` per chapter past 12 rows, with front and back matter named on a
  list (Preface, Index, References…) put on one "Also included" line (`lib/resourceContents.ts`,
  a rehype plugin on the one article, so anchors and highlights still land — they open a folded
  chapter first). Phase 1 is built; "Where it's used", "New in this edition" and the syllabus
  marked on the contents are the open phases. Read before touching either file.

- `resourceExams.ts` — which exam(s) a resource is a syllabus reading for. A
  `Resources/Books` page names no exam; the relationship is authored the other way round, in
  each exam page's `Source Material` callout, so this module inverts those callouts into a
  resource-name → exam-labels map. It is built once at bundle time (`vite.config.ts`) and
  hung on the wiki index's `document` items as `exams`, which is what lets a resource card
  lead its pill row with **Exam P-1** / **Exam MAS-I** without re-reading every exam page.
  Imports are relative, not `@/`-aliased — the vite config pulls it into its own Node graph.

- `resourceFilters.ts` — the **Resources** page (`/wiki/resources`, `pages/wiki/WikiResources.tsx`),
  the Study Guides tab's second page: every `Resources/Books` page as one shelf, filtered by
  **Exam**, **Publisher**, **Year** and **Topic** (`resourceTopics.ts`: the emerging risks a page's
  `Topics` frontmatter files it under, a short fixed list; a shelf filtered by topic shows every
  exam, since a topic's sources are mostly on no syllabus). This module is what each filter matches (the index
  item's `exams`, `publisher`, `year`, `topics` — a page that names none is under none), the options
  each offers with the count choosing it would leave (the other filters applied, OR within a
  filter, AND across them — `questionFilters.ts`'s rule), and the URL the choice rides
  (`?exam=…&year=…&topic=Climate+change`, so Back and Learn's return keep it). Drawn with the question
  lists' `MultiSelectDropdown`. The shelf's card is
  `components/wiki/ResourceCard.tsx`, which an exam page's Readings (`SourceMaterialGallery`) draws
  too: the cover fills the card's left side in a fixed 112 by 160 frame, trimmed to fit so every
  cover is the same size, with a PDF mark on one the app reads; then a title of two lines at most,
  the authors as surnames (`shortAuthors`; a lone author or any organisation as written), the year
  and edition. The publisher is left to the filter and the reader. Both pages are in Learn, and Resources is a row of Study Guides'
  home. Learn itself returns to the page last read there from another
  place and leads to its home from inside it (`learnTarget` in `lib/places.ts`); a question's page and
  a page opened as a search result are never that remembered page (`remembersWikiPlace`,
  `FROM_SEARCH`); which one a path is under is `studyGuidesSection` in `wikiRoutes.ts`
  (a resource page is under Resources, an exam or concept page under Exams). Pure and tested.

- `resourceVintages.ts` — the Resources page's **Vintage** filter: with exactly one exam
  chosen, which *edition* of its syllabus the shelf shows (the newest by default, so a
  retired reading an exam page keeps for the record is off it), and what that edition
  **added** and **dropped** against the one before. Additions are **always** marked (a green
  *Added in* pill, a fixed *Added N* count under the filter row, which shows only when the edition changed something — not a toggle: switching it off left
  the additions leading the grid with nothing saying why); **Dropped** is the one toggle,
  putting the dropped readings back on the shelf (red pill, struck title) to be seen. The
  changes lead the grid. The editions are
  `data/syllabusVintages.ts`: per exam, newest first, each edition's document (URL and the
  version line it prints — CAS overwrites outline files in place) and its diff; the newest
  edition's list is the exam page's Source Material and every earlier one is walked back
  through the diffs. **Transcribed, never constructed** — an edition is listed once its PDF
  has been read, and one that's no longer published is absent. `syllabusVintages.test.ts`
  holds the table to the vault. Rides the URL as `?vintage=…&changes=dropped`.
  Pure and tested.

- `copyPlaces.ts` / `bookOffers.ts` / `amazonPrice.ts` — the *Get a copy* menu
  (`components/wiki/GetCopyMenu.tsx`, also the Store's "Where to get it"). `copyPlaces.ts` is the
  places, grouped Borrow free (WorldCat), Buy new (The Actuarial Bookstore, only for a book it stocks,
  with its prices and availability transcribed with the day read; Amazon), Ebook and preview (Google
  Books) and Used and compare prices (AbeBooks, BookFinder), every one a search on the ISBN, each led by
  the place's own logo from `quiz/public/copy-sources/`. It opens the redesign's `Popup` (outlined
  `ListPanel`s, no fills). Its country row (`COUNTRY_CODES`: every ISO 3166-1 country and territory
  plus Kosovo, named by `Intl.DisplayNames` in English and the reader's language; `NATIONAL_STORES` the
  ones with their own Amazon or AbeBooks site, the rest sent to the .com sites in USD;
  `hooks/useCopyCountry.ts`: guessed from the time zone, never a location request, changed from a
  searchable list, kept in localStorage and on the account as `user_metadata.copy_country`, which wins
  on sign-in) swaps in the national sites and
  prints a foreign currency as such (US$ / CA$). `bookOffers.ts` reads `quiz/api/book-offers.js`
  (Google Books, server-side: the ebook's price in that country and how much can be previewed, only for
  the volume carrying the ISBN). A row with no known price shows none. `amazonPrice.ts` is the **Amazon
  price** on the amazon.com row. The price comes from
  `quiz/api/amazon-price.js`, which asks Amazon's **Creators API** with an Associates account's
  credentials (Vercel env: `AMAZON_CREATORS_CREDENTIAL_ID` / `_SECRET` / `_VERSION`,
  `AMAZON_PARTNER_TAG`); with none set it answers `price: null` and the row is the plain ISBN
  search. Rules from Amazon's licence that the code keeps: a price only for an item carrying
  the page's own ISBN, the vended detail-page link used untouched, an hour at the CDN and
  nothing cached in the browser, and the "as of" stamp, disclaimers and associate disclosure
  beside any price (the wording is pinned by `amazonPrice.test.ts`).

- `resourceTimeline.ts` / `resourceTimelineFilters.ts` — build/filter the dated Resources timeline (heatmap)

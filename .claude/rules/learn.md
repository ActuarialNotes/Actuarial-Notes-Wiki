---
paths:
  - "quiz/src/pages/wiki/**"
  - "quiz/src/components/learn/**"
  - "quiz/src/components/wiki/**"
  - "quiz/src/components/Concept{Popup,ActionMenu}*"
  - "quiz/src/lib/{examPage,syllabusChapters,conceptPapers,pageStack,spotlight,wiki,conceptMatch}*"
  - "quiz/src/hooks/{useConceptPopup,useSpotlight,usePastPapers,useWikiPage}*"
  - "quiz/e2e/wiki.spec.ts"
  - "quiz/src/lib/conceptExam.ts"
  - "quiz/src/lib/{comprehensionQuestions,readConceptSync}*"
  - "quiz/src/hooks/{useReadConcept,useComprehensionCheck}*"
  - "quiz/e2e/comprehension-check.spec.ts"
  - "comprehension-questions/**"
---

# Study guides, concept pages and the concept popup

- **Phase D,
  Learn, is built** (§8 again): the exam page is `pages/wiki/WikiExam.tsx` over `lib/examPage.ts`
  — the page's markdown read into objectives, their lines and each line's concepts as pills, a
  concept once per objective under the first line that names it, the set `parseExamSyllabus`
  counts (`examPage.test.ts` holds every exam page to it) — with `components/learn/ObjectiveCard.tsx`
  (one open at a time; its **Practice** is the page's held foot), the labelled **Official syllabus**
  and **Dates and fees** buttons (the sitting picker is in that panel) with the **Formula sheet** button under them, and foot rows for
  Readings (the Source Material shelf), the page's other notes and Fact Check; **About the exam** is a row above the objectives. **A pill opens the
  concept in the concept popup**, over the exam page, never by navigating; the open concept's
  pill is filled and the walk opens the objective that holds it. The popup's foot is Previous,
  Check, Practice, Next. The concept's own page (`pages/wiki/WikiConcept.tsx`, `?from=<exam>`: a
  new tab, a search result, a shared link) no longer redirects into the exam page and ends the
  same way: back to where the reader came from, the level button, more, the article, **Next in
  <objective>** and the fixed **Practice**.

- `comprehensionQuestions.ts` — the **Comprehension Check** (2026-12-28; in the foot since
  2027-01-02): **Check**, outlined beside Practice in the foot of a concept's page and of the reader
  (`hooks/useComprehensionCheck.tsx`, which hands back the button and the sheet it opens,
  `components/learn/ComprehensionCheck.tsx`): three short
  questions on what the page says, one at a time, each answered by pressing an option and followed
  by its explanation. Closed part way, the button reads "1 of 3" and takes the check up again (for
  the visit, in memory). A missed one comes round again, and once all three are right the page is
  **read** (`hooks/useReadConcepts.ts`): a green disc with a tick (`components/learn/ReadMark.tsx`)
  after the title on the concept's own page (not in the reader's header, where the foot's is enough:
  the maintainer, 2027-01-02), in the foot in place of the word Check, and before the name on the concept's pill on
  the exam page (its level square is after the name). While the sheet is up the reader leaves Escape and the arrows to it. The questions are
  `comprehension-questions/<exam-id>/*.md` (the `concept-comprehension-questions` skill), in the
  question bank's format and outside the bank, built as `virtual:comprehension-questions` (a chunk
  per exam folder behind an index of concepts). A check moves no level and records nothing but
  the read mark, which is only ever added: kept in the browser and, signed in, in
  `user_read_concepts` (`lib/readConceptSync.ts`, a union with the server at sign-in, mounted with
  the flashcard sync). A concept with no questions draws nothing. The questions are under Fact
  Check (`docs/verification.md`): an answered one carries its badge, and one with an open critical
  finding is left out of the check. `e2e/comprehension-check.spec.ts`.

- `syllabusChapters.ts` — the syllabus's **chapters**: which learning objective each stop of
  an exam page's walk belongs to, read off the page's `[!example]` callouts
  (`buildObjectiveIndex`), and the marks that cut the **concept popup's** progress bar into
  them (`objectiveMarks` → `NavProgressBar segments`). Plumbed as `objectives` through
  `openAt` → `useConceptPopup` → `ConceptPopup`, so a walk down an exam's concepts shows
  which part of the syllabus it is in; a walk with no syllabus behind it (the dashboard, a
  search result) keeps the plain bar. The index has two halves and the popup's mode picks
  one: `byOccurrence` for the document-ordered walk (a *mention* belongs to the callout it
  sits in — keying by first introduction breaks a chapter apart wherever a later objective
  re-uses a concept) and `byConcept` for a walk of concepts. Nothing is inferred — a concept
  outside every callout belongs to no objective and its stretch stays unnamed. `isSyllabusConcept`
  is the shared "this link is a concept, not a source" predicate the exam page walks too, so
  both sides count the same mentions. Pure and tested. See `docs/style-guide.md` §7.5.

- `conceptPapers.ts` — **a concept on the past papers** (roadmap L22, L23): the **On past papers**
  row of a concept's More menu, on its page and in the reader (`hooks/usePastPapers.tsx`, which
  hands back the row and the overlay it opens, `components/learn/PastPapers.tsx`; no row when
  there is nothing to show). **One exam at a time**: the exam the concept is being read for
  (`conceptExam`, Learning Progress's rule), and only the questions in that exam's bank.
  `conceptPaperSeries` counts how many of the papers the bank holds the concept is on (one
  square a paper), a moved question counted on the paper it was sat on (`originally_exam`), an
  off-syllabus or withheld question left out. `conceptExaminerNotes` is **Where candidates lost
  credit**: the Tutor's `lossPassages`, verbatim, kept only where the words say the sentence is
  about this concept — the part's own prompt names it, or the sentence does (a "Common mistakes:"
  list is cut to the items that name it) — each linked to its question. Read off the bank at
  draw time, so no vault file changes and no fact check goes stale. Pure and tested over the
  Exam 5, 7 and 9 banks.

- `docs/stacked-pages.md` — the concept popup's **page stack** (Obsidian's stacked pages):
  a link followed inside the popup opens a new page on top of the one being read, and the
  pages behind it fold up into title bars — vertically, along the pane's short axis, so a
  folded page keeps a readable title. Covers the push/open/close rules in `lib/pageStack.ts`,
  why exactly one page is open at a time, how a folded page keeps its scroll position, and
  the one thing to keep straight — the *stack* (what's on screen) and the *walk* (the
  Previous/Next footer) are different sequences, so every move of the walk rebuilds the
  stack from the page it landed on.

- `pageStack.ts` — the concept popup's **page stack**: which pages a followed link leaves
  open and which one of them is open on screen (one at a time — the rest are folded into
  title bars down the pane). Pure and tested; the store half is `pages`/`pageIndex` in
  `hooks/useConceptPopup.ts`, the rendering is `ConceptPopup` (shell + bars) over
  `ConceptPagePanel` (the open page, mounted per ref, with the scroll memory that lets a
  folded page come back where it was left). A page's **Read PDF** stacks its document the
  same way (`PdfPageRef` → `components/wiki/PdfPagePanel.tsx`), whose own page bar and
  footer stand in for the walk's while it is open. See `docs/stacked-pages.md`. The popup is one store
  for the whole app, so a concept opened outside the wiki (the search, Today, Flashcards, a
  tool) is closed when the reader goes to another page (`closeIfLeft`, called from `App.tsx` on
  every change of path); without it the popup came up again over the next page that mounts it.

- `spotlight.ts` — **Spotlight** (2026-12-19): on a concept's page and in the reader, one block
  at full contrast and the rest dimmed (Gentle, Medium or Strong, the default — `--spotlight-dim`), from the
  rows under Listen in the concept's More menu (`components/learn/SpotlightRows.tsx`); off by
  default, kept in the browser. The block in focus is the first whose top shows under the page's
  top edge (the header, or a pinned section heading), with 12px of grace; a clicked or tapped
  block holds the focus while it is on screen; with a mouse the block under the pointer is in
  focus, until a scroll hands it back to the top block (scrolling never lifts the dimming). In Listen the voice leads:
  the block being read aloud is in focus (`spokenBlock`, `ListenView`'s `spotlight` prop). The rule is pure and tested here; `hooks/useSpotlight.ts` measures and marks the
  blocks (`data-spotlight`), through `WikiArticle`'s `spotlight` / `spotlightScroll` props, and
  `.spotlight` in `index.css` dims them (headings by colour, since a pinned one has a background).

- `wikiParser.ts` / `wikiIndex.ts` / `wikiExtract.ts` — parse wiki pages, build search index, extract syllabus structure

- `conceptMatch.ts` — resolves concept name variants/aliases to a canonical slug (`slugForLink`)

# The past-paper browser

**Past papers** (`quiz/src/pages/PastPapers.tsx`, `/papers`, a row on Practice) is a browser of
the exam's **past sittings**, not a single generated draw: one row for every paper the exam has
released, newest first, the older ones folded under one row, and a paper the reader has already
sat showing its last result as a small bar. A row opens the paper's popup, which carries how many
questions it holds, the **pass ratio** where one is published, the paper's documents and Start
Practice Exam.

## What it's called on screen

The mode id is still `mock-exam` — it is in URLs (`/quiz?mode=mock-exam`), in stored quiz
sessions and in the `quiz_sessions` table, so renaming it would break saved links and
history — but nothing on screen says "mock" any more. Two labels replace it, both in
`lib/pastExams.ts`:

| Label | Where | When |
|---|---|---|
| `examSourceLabel(rows)` → **Past papers** | The row on Practice, and the screen it opens | The exam has released sittings (Exam 5, Exam 7, MAS-I, MAS-II) |
| `examSourceLabel(rows)` → **Sample questions** | The same row, which opens a popup | It has none — Exam P and FM draw on the SOA's rolling sample set, published as a questions PDF and a solutions PDF |
| `PRACTICE_EXAM_LABEL` → **Practice Exam** | The row on Practice, the popups' Start button, the quit dialog, the completion heading | The session is sat as a practice exam: a past paper, or a draw from the whole bank |

**Where it sits.** Practice's home (`docs/redesign-spec.md` §7a) is a card for the reader's own
**quiz** and three rows. **Practice Exam** opens a popup for the whole bank drawn to the paper's
shape (`drawPracticeExam`). **Past papers** goes to the shelf at `/papers?topic=<bank label>`.
Both are sat as a **Practice Exam** (full length, every difficulty, answers at the end by
default; the popup's three switches change the reveal, the clock and the concept links,
remembered for the format). The mode id `mock-exam` is the format. A link to `/` carrying
`mode=mock-exam` goes on to `/papers`, and `/papers?paper=2019|Spring` opens that paper's popup.

**The shelf** (`foldPapers` in `lib/practiceHome.ts`) lists the newest eight sittings and puts
the rest under one row named for the years it spans ("2011 to 2015"), never splitting a year. A
paper not added yet is dimmed and says so.

**A paper's popup** (`components/practice/PaperPopup.tsx`; decided 2026-11-23, the design draws
no screen for it): the questions the bank holds for the sitting and the time they take at the
exam's pace; the pass ratio under its own label ("Effective pass rate" is a CAS measure, so an
SOA sitting only ever shows "Pass rate"); **Last sat**; the examiner's report (or the sample
set's two PDFs), read in the app; the switches; **Start Practice Exam**; and, outlined under it,
**Browse questions**, which lists the questions Start would sit (on the syllabus, or all of them)
in the paper's order over the popup, to read or to pick a few to practice (the practice overlay,
`questionIds` in `stores/practiceOverlay.ts`). A paper not added yet has neither button.

**The last result** (`lib/paperResults.ts`) is written when a quiz launched as a sitting
(`year=` in its address) is finished in the practice-exam format: how many of its questions were
correct, incorrect, partial and unanswered, kept in the browser under the sitting's key. A retry
of the paper's misses is not the paper and leaves it alone. The bar is in the answer colours
(`docs/style-guide.md` §13.10).

**A practice exam of no one sitting is shaped like the paper** (`lib/practiceExam.ts`,
`drawPracticeExam`, used by `useQuestions` and the builder's shuffle alike):

- **Length.** A paper paced per question takes its question count from `EXAM_PACE`
  (`lib/quizTiming.ts`) — P and FM 30, FAM 34, SRM 35, MAS-I and MAS-II 45, the DISCs 75 — so
  the timer and the paper agree; a written paper paced per point (Exam 5's ~55 points, ASTAM's
  and ALTAM's 60) is drawn to its **point total**, since its questions run from half a point
  to a dozen. Exams with neither (6C, 7, 8, 9) take their released papers' size from
  `PRACTICE_EXAM_QUESTIONS`.
- **Spread.** Each syllabus section gets its share at its published weight (the midpoint of
  `{20–30%}`; an unweighted syllabus, like the DISCs', counts each topic alike), largest
  remainder, a short section's shortfall handed to the others. A question is placed by its
  `learning_objective`, else its concepts; `practiceExamVault.test.ts` holds every question of
  every bank to a section.
- **Formats.** Only what the paper sets (`PRACTICE_EXAM_TYPES`: multiple choice for the SOA's
  MC papers and the DISCs; multiple choice and fill-in-the-blank for MAS; written parts,
  multiple choice and free entry for CAS's upper exams; written answer for ASTAM/ALTAM), and
  every one of those the bank holds appears at least once — swapped in for a question of the
  commonest format in the same section, nearest in points.

The rule is the one the report button follows (`Examiner's Report` vs `Exam & Answer Key`):
**the label follows the content.** "Mock" said the paper was a fabrication, which for most of
this shelf is the one thing it isn't — these are the real released papers. Calling the
generated Mix "past papers" would be the same mistake in the other direction, which is why
the tab reads the shelf rather than being a constant.

Because the tab is named after the rows, `pastExamRows` is computed near the top of
`Landing.tsx`'s render, above the `sourceOptions` memo that consumes it.

This replaced a row of pills (`Mix · Spring 2019 · Spring 2018 · …`) in the bottom action
bar. A pill can carry a label and nothing else: it couldn't say how long a paper was, how
hard it turned out to be, or that a sitting exists but hasn't been imported yet.

## The three pieces

| File | Role |
|---|---|
| `quiz/src/data/pastExams.ts` | The authored catalogue: which sittings exist, plus their published statistics |
| `quiz/src/lib/pastExams.ts` | Pure read side: merges the catalogue with the question bank into `PastExamRow[]` |
| `quiz/src/pages/PastPapers.tsx` | The shelf: a row a sitting, the fold, the last-result bar |
| `quiz/src/components/practice/PaperPopup.tsx` | What a paper opens to |
| `quiz/src/lib/paperResults.ts` | A paper's last result, kept in the browser |

### Rows come from the catalogue *and* the bank

`buildPastExamRows(questions, exam)` unions two sources:

- **The catalogue** (`PAST_EXAM_SITTINGS`) — every sitting that really happened, including
  the ones with no questions in the bank. These render greyed out and unselectable, marked
  "Not added yet". This is the point of the browser: a candidate sees the exam's real
  history rather than "whatever has been converted so far", and knows a paper is coming.
- **The question bank** — any `(year, session)` pair present in `questions/<exam-id>/*.md`
  for the exam. A newly converted paper therefore appears in the browser the moment its
  questions land, whether or not anyone remembered to add it to the catalogue.

**Except questions the syllabus moved.** A question re-tagged onto this exam from another
one carries `originally_exam` in its frontmatter and keeps the `year`/`session` of the paper
it was really sat on — so its date names a sitting of the *other* exam.
`isFromAnotherExamsPaper` (in `lib/parser.ts`) skips those, in the row builder and in the
`filterQuestions` sitting filter alike. Without it the bank half of the union invents papers:
the CAS moved Time Series, Statistical Learning and PCA from MAS-I to MAS-II, and the 23
re-tagged MAS-I 2018 questions would otherwise raise an **MAS-II Spring 2018** row — a
sitting half a year before MAS-II first existed — and pad the real **MAS-II Fall 2018** paper
with 11 questions nobody sat on it. The questions themselves are untouched and still reachable
by topic; they simply never claim to be a paper.

Rows sort **newest first**, with Fall ahead of Spring within a year. Session strings in
frontmatter are inconsistent (`Spring`, `spring`, `Sp`), so `normalizeSession` folds them —
without it one sitting splits into two rows.

The first entry in the shelf is always **Mix**: the generated, syllabus-distributed practice
exam (`drawPracticeExam` in `lib/practiceExam.ts`), which is all this source was before there
was a browser. Selecting it is `selectedSitting === null`, exactly as before.

### Scope of the catalogue

Only sittings whose papers the examining body released publicly. CAS stopped publishing past
papers, answer keys and examiners' reports when the exams moved to CBT, so the shelf ends at
**Fall 2019** for Exam 5, MAS-I and MAS-II alike. It starts where each exam does: Exam 5 at
Spring 2011, MAS-I at Spring 2018, and MAS-II at **Fall 2018** — MAS-II was introduced half a
sitting behind MAS-I, so it has three released papers, not four. Exam 7 is sat once a year,
so its shelf is eight Spring papers, **May 2012 to Spring 2019** — 2012 is the first sitting
CAS published an Examiner's Report for. Those papers predate CAS moving ERM to Exam 9, so
their ERM questions sit in the Exam 9 bank with `originally_exam: "Exam 7"` and an Exam 7
sitting row holds its reserving and valuation questions; the valuation ones carry
`off_syllabus: true` (no current exam covers them), which keeps them out of quiz draws but
not out of their paper. Exam 9's shelf is its own seven Spring papers, **2013 to 2019** —
casact.org lists none earlier. They are filed in the Exam 9 bank under their own sittings,
and since today's Exam 9 kept only four of their readings, 149 of their 172 questions are
`off_syllabus`: the shelf still holds every paper whole. A question its publisher released
without a solution carries `no_solution: true` (the CIA's 2024 papers and May 2025's F3FIE): the
shelf holds it, the paper's popup says how many have no answer yet, its solution's place says
*No answer yet*, and it asks for no grade. It is out of the score, the bar's counts, *To fix*, the
paper's kept result, every mastery and attempt record, and every quiz draw
(`lib/noSolution.test.ts`). Exam P and Exam FM have
**no** sittings — the SOA publishes a rolling sample-question set rather than dated papers —
so they have no shelf: Practice offers **Sample questions**, a popup with the sample set's PDFs.

A sitting is transcribed from the examining body's list, never inferred from what the bank
happens to hold — the same rule the pass ratios below follow, and for the same reason: a row
is a claim that a paper exists and can be sat.

## Pass-rate statistics

`PastExamStats` carries three optional figures per sitting: `candidates`, `passRate`, and
`effectivePassRate`. The browser leads with the **effective** ratio — the raw pass ratio
with candidates who scored under half the pass mark removed, i.e. the pass rate among
people who made a serious attempt — because that's the number a candidate is actually
comparing themselves against. It falls back to the raw ratio when only that is known.

**These are real-world figures, so they are only ever transcribed, never estimated.** They
arrive one of two ways — live from the publisher, or authored into the catalogue as a
floor.

Until a sitting has a figure from either source, the browser shows no statistics column at
all (`hasPublishedStats`) — a shelf of em-dashes reads as a broken readout — and the exam's
lookup page (`PASS_RATE_LOOKUP`) is linked from the builder's exam info panel instead
(**Pass rates**, in `QuizExamInfoButton`'s footer: a fact about the exam, not a control on the shelf). One figure lights the
column for the whole shelf.

### Live figures (`api/pass-rates.js`)

The examining bodies serve no CORS headers, so the browser cannot fetch these tables
itself — the request is blocked before it starts. The fetch therefore happens server-side:

```
PaperPopup ← PastPapers ← applyPassRates(rows, records)
                                               ↑
                               hooks/useExamPassRates → GET /api/pass-rates?exam=Exam%205
                                                               ↓  (Vercel function)
                                                         fetch(source) → extractPassRateRecords()
```

| Piece | Where |
|---|---|
| Fetch + cache headers + failure handling | `api/pass-rates.js` |
| Table parsing (pure, no network) | `api/lib/passRates.js` |
| Client cache, sanitising, overlay | `quiz/src/lib/passRates.ts` |
| The hook the builder calls | `quiz/src/hooks/useExamPassRates.ts` |

**Configuring a source.** Nothing is fetched until an operator sets `PASS_RATE_SOURCES` on
the Vercel project — a JSON object of exam → source, so the endpoint can be re-aimed at a
moved page without a redeploy:

```json
{ "Exam 5": { "url": "https://…/exam-statistics", "format": "html" } }
```

`format` is `html` (default), `csv`, `tsv` or `json`. Confirm the source permits automated
fetching before pointing at it; the fetcher identifies itself honestly in its User-Agent
and requests the page once per CDN cache window (six hours fresh, a week of
stale-while-revalidate), not once per user.

**Parsing is by column heading, not by selector.** `extractPassRateRecords` reads every
table on the page, matches headings (`DATE`/`SITTING`, `EXAMS TAKEN`, `PASS RATIO`,
`EFFECTIVE PASS RATIO`, …) and keeps the table that yields the most rows. Headings survive
redesigns that CSS selectors don't, and — importantly — a layout it doesn't recognise
returns **zero** records, so the app falls back rather than displaying garbage. Sitting
labels are normalized from both the seasonal (`Spring 2019`) and monthly (`Mar-2026`)
conventions; when a table gives counts but no percentage, the rate is derived from them.

**Failure is quiet on the client, loud on the server.** A source that's down, unconfigured,
or newly redesigned returns 502/empty from the endpoint; `useExamPassRates` swallows it and
leaves the authored figures in place. Nothing in the UI reports a fetch error — the figures
are a nicety beside the papers themselves. Responses (including "no source configured") are
cached in `localStorage` for a week, since ratios are republished twice a year.

**Authored figures** in `PAST_EXAM_SITTINGS` are the floor beneath all that — used when no
live record matches, and per-field, so a live source that publishes only the effective
ratio doesn't erase an authored raw one:

```ts
{ exam: 'Exam 5', year: 2019, session: 'Spring', candidates: 1234, passRate: 42.0, effectivePassRate: 46.2 },
```

**The effective ratio is a CAS measure.** The SOA publishes a raw pass rate only, so
`StatCell` labels each row by the figure it actually holds — an SOA row reads `PASS RATE`,
never `EFF. PASS`. Monthly SOA records match no row on the shelf (a testing window isn't a
paper anyone can sit) and `applyPassRates` drops them.

## What the selection drives

Selecting a sitting sets `selectedSitting` in `Landing.tsx`, which already fed everything
downstream and still does:

- the builder's pool (`builderPool`, `lib/quizBuilder.ts`) filters the bank to that sitting, so the sheet's Start draws from that paper
  only;
- `startPapers` (`Landing.tsx`) passes `year` / `session` to `/quiz`, and the sitting's full question count
  as `count` (a past paper is sat whole, not sampled) — and in the paper's own order:
  `useQuestions` hands a sitting to `inPaperOrder` (`lib/pastExams.ts`) instead of the
  shuffle every other draw gets. The order is read off the id, whose `-q<n>` suffix is the
  number the paper printed (`paperQuestionNumber`, compared as a number so Q10 follows Q9);
  `lib/questionBank.test.ts` fails on a dated question with no number or a sitting that
  numbers two questions the same;
- the selected row itself carries that sitting's examiner's report as a PDF button
  (`data/examPdfLinks.ts`), beside its checkmark;
- `searchFilter` carries the sitting's `year` / `session` into the floating search bar, so
  opening the search while Spring 2019 is picked lists *that paper's* questions rather than
  the whole exam's. The panel opens with **Exam 5** ticked in its Exam filter and
  **Spring 2019** in its Sitting filter — each dropdown names its one choice on the pill —
  and either can be widened from the panel without changing the shelf behind it
  (`splitSearchFilter` in `lib/questionFilters.ts`). The builder's exam used to narrow the
  panel's pool instead, which left its Exam filter a single option and hid it: the panel
  filtered by an exam it no longer showed.

A sitting can also be picked from inside the search panel itself: the **Sitting** filter
(`lib/questionFilters.ts`, over `sittingLabels` / `questionSittingLabel` in
`lib/pastExams.ts`) lists the sittings the pool holds once the other filters are applied,
newest first, with a count each. It is keyed by display label — `"Spring 2019"` is how a
candidate thinks of a paper — and read off each question's own frontmatter, so an undated
question contributes no option. A question re-tagged onto another exam's syllabus lists
under the date it was sat on; once an exam is chosen, though, a sitting means *that exam's*
paper, and the carried-over question is on none of its sittings — the same rule
`filterQuestions` keeps for the shelf. Source, Exam and Sitting are on every list of
questions, the same row everywhere (`components/QuestionFilterBar.tsx` — the quiz builder's
search panel, the concept question browser, the concept detail modal, and the Search page's
Source and Sitting). Source is the publisher — SOA, CAS or Actuarial Notes, see
`lib/questionPublisher.ts`. A pool with no dated questions shows Sitting disabled rather
than dropping it.

### The papers and the pass rates

| Control | What it is | Shown when |
|---|---|---|
| Examiner's report | The sitting's paper, a row in its popup, opened in the in-app PDF viewer | `getSittingPdfLink` has that sitting. For an exam with no dated papers, the Sample questions popup carries `getExamPdfLink`'s question PDF and `getExamSolutionsPdfLink`'s solutions |

A sitting whose report isn't in `SITTING_PDF_LINKS` shows no row rather than a dead one.

## Reading the paper (`PdfViewerPanel`)

Tapping the report opens it **in the app**, in the concept popup's shell: the same slide-up
bottom panel, the same drag handle and shared preferred height (`useSplitHeight`), the same
focus-mode expand, the same Previous / position / Next footer — with pages where the popup
has concepts. Reading what the examiners said about question 7 shouldn't cost you the quiz
you were building.

| Piece | Role |
|---|---|
| `quiz/src/components/PdfViewerPanel.tsx` | `PdfDocumentView`, the reader without a frame — header (title, download, the frame's controls), canvas, page scrubber, paging footer — and `PdfViewerPanel`, that view in the slide-up shell with its expand, close and Esc |
| `quiz/src/hooks/usePdfDocument.ts` | Loads one document; imports pdf.js on demand and destroys the loading task on close |
| `quiz/src/lib/pdfjsSetup.ts` | The pdf.js instance, its worker and the URLs of the assets it fetches at run time — reached only through a dynamic import |
| `quiz/src/lib/pdfjsAssets.ts` | The one list of those asset directories, shared with `vite.config.ts` so the two halves can't drift |
| `quiz/src/lib/pdfViewer.ts` | Fit-to-width, the render resolution and pixel budget, the zoom range, the pan/anchor maths, page clamping (pure) |
| `quiz/src/lib/examPdf.ts` | Which sources are viewable, and the endpoint URLs |
| `quiz/src/components/NavProgressBar.tsx` | The shared position bar, scrubbable here (`onScrub`) and cut into chapters (`segments`) |
| `quiz/src/lib/navScrub.ts` | Which page a point on the scrubber means, what a key press moves to, and how chapter marks become segments (pure) |
| `quiz/src/lib/pdfChapters.ts` | The document's outline turned into chapters — which level of the tree, cleaning a bookmark's title, dropping what didn't resolve (pure) |
| `quiz/src/hooks/usePdfChapters.ts` | Reads the outline off the open document and resolves each bookmark's destination to a page |
| `quiz/api/exam-pdf.js` | Serves the publisher's PDF from our own origin |

**Why the app draws the pages itself.** The obvious implementation — `<iframe src={pdf}>` —
depends on the browser having a PDF viewer, and Chrome on Android has none (nor do the
headless browsers this repo's e2e suite runs: they report `navigator.pdfViewerEnabled ===
false`). An embedded PDF is a blank rectangle there, and no event fires to say so. pdf.js
renders identically everywhere, and makes the panel's controls ours rather than a plugin's.

Two consequences worth remembering:

- It is the **legacy** pdfjs-dist build. The modern one calls
  `Map.prototype.getOrInsertComputed`, which only the newest browsers ship — everything else
  throws on the first render.
- **A good deal of pdf.js lives outside its bundle**, in directories it fetches from at run
  time and expects the caller to point it at. `pdfjsAssetsPlugin` in `vite.config.ts` copies
  them out of `node_modules`, `lib/pdfjsSetup.ts` turns them into URLs, and
  `hooks/usePdfDocument.ts` hands those to `getDocument`. See below — getting this wrong is
  the most consequential mistake available here.

### The assets pdf.js fetches at run time

| Directory | Served from | What is lost without it |
|---|---|---|
| `standard_fonts` | `/pdf-standard-fonts/` | Text in a PDF that names Helvetica/Times/Courier without embedding it — routine for anything produced from Word, so most of what CAS publishes |
| `wasm` | `/pdf-wasm/` | **The image codecs: CCITT fax, JBIG2, JPEG 2000, colour management** |
| `cmaps` | `/pdf-cmaps/` | Text in CID-keyed fonts that name a predefined encoding rather than embedding one |
| `iccs` | `/pdf-iccs/` | The fallback ICC profile |

`wasm` is the one that decides whether a **scanned** page has any ink on it. The older
papers are photocopies: the page is one big bitonal image, CCITT- or JBIG2-compressed, and
in pdf.js 6 both of those decode through `jbig2.wasm`. Without the URL,
`JBig2CCITTFaxImage.decode` throws "JBig2 failed to initialize", the image object resolves
to **null**, and the scan is never painted — while everything else on the page draws
normally. The result is a page that looks haunted rather than broken: ghost text from a
background layer, a few crisp fragments, thin air where the rest of the paper should be.
It is easy to read as a resampling or font problem, and it is neither.

**None of these failures are loud.** pdf.js warns to the console and carries on drawing the
rest of the page, so a missing or mistyped URL surfaces as a document that renders *almost*
right — which is much harder to place than one that doesn't render at all. That is why the
directory list lives in `lib/pdfjsAssets.ts` and is imported by both halves, and why
`lib/pdfjsAssets.test.ts` asserts pdfjs-dist still ships each directory: an upgrade that
renames one would otherwise put the ghost pages back with nothing failing.

The trailing slash on each URL is required — pdf.js throws `Invalid factory url` without
one. Nothing is fetched until a document actually needs it, so a reader who never opens a
paper pays for none of it.

**How big a page is drawn.** A canvas is sized in device pixels and laid out in
CSS pixels, and the obvious ratio between them — `devicePixelRatio` — is the wrong
one here. Fitted to a phone, a letter page is about 0.6 device pixels per PDF point
even on a 3× screen: ~125 dpi. That is plenty for the pages that are *vector* text,
which pdf.js rasterises at whatever size it is asked for and which come out crisp at
any resolution. It is not plenty for the pages that are **scans** — the examining
bodies' older papers include photocopied instruction and question pages, 200–300 dpi
bitmaps that then have to be squeezed ~2.5× to fit that canvas, which costs a scan
more than it costs vector text: strokes near a pixel wide are what a photocopy is made
of.

(This resolution floor is *not* what fixed the ghost pages — that was `wasmUrl`, above.
The two were diagnosed together and only one of them was the bug. Drawing a scan at a
real resolution is worth doing on its own, but it is a quality choice, not a cure.)

`canvasPixelRatio` therefore holds the ratio to whatever reaches
`MIN_DEVICE_PIXELS_PER_POINT` (3 px/pt, ~216 dpi) rather than to the screen's, so a
scan's strokes stay wider than a pixel however the panel is sized, and the last step
down to the screen's own pixels is left to the compositor. It takes the render scale
(`fit × zoom`) for this: zoomed in far enough the scale alone clears the floor and the
ratio is the screen's again. `MAX_CANVAS_PIXELS` still has the final say — a fitted
letter page at that resolution is ~4.4 of the 8 megapixels allowed, and a deep zoom is
capped by the budget exactly as before.

**Zooming, and reaching the rest of the page.** Zoom is a multiple of fit-to-width, so
1× is the page drawn across the panel, and the range runs up to 4×. The *bottom* of the
range is not 1× but `pageFitZoom` — the zoom at which the whole page is on screen, which
is the size a document opens at. On a phone the panel is about the shape of a page, so
the two are the same number and the range is 1×–4×; on a desktop the panel is a wide,
short strip, where a page fitted to its width runs two or three panel-heights down and
the reader would open a document to the top third of page 1 with no way to see the rest
at once. There the fit is well below 1× and the width fit sits a little way up the range.
`MIN_ZOOM` (0.2) is the floor under it, for a panel dragged down to a sliver.

Two things follow in the panel. The page is **measured before it is drawn** — a
`getPage`/`getViewport({scale: 1})` pass of its own fills `pageBase`, and the render
effect waits for it and for the zoom to have settled on the fit, because drawing first
would show a fitted-width page for a moment and then shrink it. And the fit is only the
*default*: `zoomed` records whether the reader has set the zoom themselves, so the page
re-fits as the panel is resized until they zoom it themselves, and after that their zoom
is kept (clamped back into range when a resize raises the floor). There is **no zoom
control in the chrome** — the gestures are the zoom, and the slider that used to sit above
the paging footer (the same `.zoom-slider` the image gallery and math focus mode use) is
gone, giving the page that strip of height back. Pinch is the phone gesture: the page area
sets `touch-action: pan-x pan-y`, which keeps a one-finger drag scrolling natively (with
the momentum no hand-rolled pan matches) while taking the pinch away from the browser,
which would otherwise zoom the whole site. A mouse gets grab-and-drag over the page, a
trackpad's pinch arrives as ctrl+wheel, and `+`/`−` nudge by 0.25.

Three things follow, and all three are load-bearing:

- **The page is centred with `m-auto`, never `justify-content: center`.** Once the page is
  wider than the panel, centring it in a flex row pushes half of it off the *left* edge,
  into space a scroll container cannot reach — `scrollLeft` bottoms out at 0 with the
  page's left margin already 150px past it. Auto margins collapse to zero instead when the
  free space goes negative, so the whole page stays inside the scrollable area. This is
  what made a zoomed page only half readable.
- **A zoom gesture does not redraw the page.** A pinch across the range fires ~60 changes;
  each redraw would be cancelled by the next, so the reader would never see a sharp page.
  The panel keeps three zooms — what was asked for, what the renderer is working towards
  (140ms behind), and what the drawn bitmap is sized for — and covers the gap by scaling
  that bitmap with a CSS transform, which comes off in the same statement that resizes the
  canvas (a frame later would paint the new page scaled up again).
- **The layout follows the zoom immediately, even though the bitmap doesn't.** The page
  sits in a box (`pageBoxRef`) sized for the zoom that was *asked* for, and the stand-in
  bitmap is scaled from its top-left corner to fill it. So the scrollable area grows
  continuously under the gesture, every point of the page is already where the redraw will
  put it, and the redraw changes sharpness and nothing else. Transforming the canvas alone
  is what the first version did, and it is why zoom used to jump: a transform doesn't
  resize anything, so the page ballooned about its own centre over a scroll area that
  hadn't moved, and the redraw then snapped it all into place.
- **The scroll position is re-anchored on every zoom change** (`anchoredScroll`), in a
  layout effect so it lands in the same frame — on the fingers' midpoint for a pinch,
  which is why a pinch holds whatever is between the fingers, on the pointer for a
  trackpad zoom, and on the panel's midpoint for the `+`/`−` keys, which name no point of
  their own. The measurement it works from is taken in the event that asked for the
  zoom, before the DOM has changed under it. Without any of this, zooming re-anchors at
  the top-left corner and the paragraph you zoomed in to read has to be hunted down again:
  measured on a 4× zoom while reading two-thirds down a page, the old panel drifted ~30%
  of the page away from that point, in steps of up to 3% at a time; it now holds to
  within 0.15%.

**Moving through the document.** The footer's "1 of 423" says where you are and nothing
about how far that is, and Previous / Next is 422 presses from one end of a Basic Ratemaking
to the other. So the panel carries the app's shared `NavProgressBar` between the zoom row
and the footer — the same green bar every Previous / Next surface has — with the
`onScrub` handler that makes it a control as well as a readout: press anywhere on it to go
to that page, or drag along it, the gesture a video timeline uses. A bubble above the
finger names the page it would land on, because 62% of a 423-page report is not a page
number. Keyboard: arrows step a page, PageUp/PageDown a tenth of the document, Home/End the
ends. The maths — which page a point on the track means, and where a key press goes — is
`lib/navScrub.ts`, kept as the exact inverse of `navProgressPercent` so the page the drag
lands on is always the one whose fill reaches the finger.

**Chapters on the bar.** Where the document carries bookmarks — the tree a PDF viewer shows
in its sidebar, which the examining bodies' reports carry a question at a time because they
are produced from Word — the bar is cut into them the way a YouTube timeline is cut into
chapters: one piece of track per section, a hairline gap at each boundary, the hovered one
lifted out of the track, and the section's name above the page number in the bubble. The
footer carries the same name under the page count, so it answers "where am I" while you are
reading and not only while you are dragging. That turns a 72-page report from a strip you
scrub through into a visible list of its questions: you can see that question 14 starts here
and runs four pages before you have read any of it.

`hooks/usePdfChapters.ts` reads the outline off the document and resolves each bookmark's
destination to a page — a bookmark points at a page *object*, so only pdf.js can say which
page that is — and `lib/pdfChapters.ts` does everything decidable without it: descending past
a single root bookmark that wraps the whole paper (one chapter covering everything is no
chapters at all), using only that one level (the bookmarks *under* a question are its parts,
and a bar cut into parts is a hatched strip), flattening a title broken across two lines,
dropping a bookmark that didn't resolve or has no title, and collapsing two bookmarks on one
page to the first. `navSegments` then shapes them into the segments the bar draws, and
returns none — a plain bar — when the marks say nothing.

The rule here is the one the pass-rate table and `data/examPdfLinks.ts` follow: **chapters
are transcribed, never constructed**. A document with no outline — a scanned photocopy,
which is most of the older papers — gets the plain bar it has always had. Evenly spaced
fictions would read as the paper's real structure and send a candidate to the wrong page.

The panel therefore keeps **two page numbers**, for the same reason it keeps three zooms:
`page` is where the reader is, live under their finger, and `renderPage` is the one being
drawn, 60ms behind. A drag crosses a page every few milliseconds; parsing each one only to
cancel it on the next frame would leave the reader watching a spinner instead of the page
they stopped on. The delay is short enough that a Previous / Next press still starts
drawing immediately as far as anyone can tell, and the scroll-to-top and the canvas's
`aria-label` follow `renderPage` so they happen once, with the page that arrives.

Scrubbing is **silent**, unlike the Previous / Next buttons either side of it — a drag past
200 pages would fire the page-flick cue 200 times. See `docs/sound-design.md`.

**Why the endpoint lives under `quiz/`.** The quiz app is its own Vercel project rooted at
`quiz/`, so a function in the repo-root `api/` is *not* on the app's origin. Worse than
missing: `quiz/vercel.json` rewrites unmatched paths to `index.html`, so `/api/exam-pdf`
answered **200 with the app's own HTML**, and pdf.js reported that as "Invalid PDF
structure" — a message that reads as a corrupt paper and sends you looking at the links.
The function therefore sits in the quiz project, the SPA rewrite excludes `/api/`, and the
client checks the response really is a PDF before parsing it, naming the deployment when it
isn't (`describeNonPdfResponse`). If the app and the functions are ever split apart again,
`VITE_EXAM_PDF_URL` points the viewer at whichever origin serves them.

**Why the bytes come through `quiz/api/exam-pdf.js`.** The publishers send no CORS headers, so the
page cannot read the file itself (the same reason `api/pass-rates.js` exists), and
`<a download>` is ignored cross-origin, so "Download" would navigate away instead of saving.
The endpoint re-serves the file from our origin with `Content-Disposition` chosen by the
caller (`?download=1` for a save), and caches it hard at the edge — a past paper never
changes. Because it takes a URL from the client it is **allowlisted to the publishers we
link source PDFs from** (the two examining bodies, the Actuarial Standards Board, and every
other host a resource page's `Available from` names a PDF on) and to `.pdf` paths over https, re-checked after redirects, and it refuses a response
that isn't really a PDF (publishers answer 200 with an HTML "not found" page often enough
that this would otherwise render as an empty panel). Set `EXAM_PDF_HOSTS` to re-aim the
allowlist without a redeploy — an override *replaces* the default list, so it must carry
every host in it or the resource cards on the missing hosts stop opening.

Every failure path ends in the same place: the panel says so in a sentence and offers the
publisher's own copy, which is the only action any of them leaves.

### The link table (`data/examPdfLinks.ts`)

A URL in that table is **transcribed from the publisher, never constructed**. The CAS
filenames look regular and are not — Spring 2019 is `admissions_studytools_exam5_sp19-5.pdf`,
Spring 2015 is `sp15-5_0.pdf`, Spring 2018 is `sp18-5_examiners_report.pdf`, and Spring 2012
still sits under `/old/` — so extrapolating the pattern is precisely how the table filled up
with 404s. A sitting whose PDF hasn't been located is **absent**, and the button simply
doesn't render.

The same table also holds each exam's **syllabus** (`SYLLABUS_PDF_LINKS`, keyed by the wiki
exam id — so Exam 5 is `5-1`, as in `data/examGuides.ts`). That one is read by
`components/wiki/ExamSyllabusButton.tsx`, which sits in a study-guide page's sticky header,
at the right-hand end of the strip beside the exam's logo (`pages/wiki/WikiExam.tsx` passes
it in the `pageTitleBadge` slot, so it stays in reach however far down the page you are,
after the exam's **version** menu — `components/wiki/ExamVersionMenu.tsx`, which names the
sitting the page is read for from `data/examSittings.ts`) and opens the publisher's
document in the same `PdfViewerPanel`: the page under it is *our* reading of that syllabus,
and checking one against the other shouldn't cost you the page you were on.

Two things differ from the sittings above:

- **The label follows the body.** The SOA publishes a per-sitting *Syllabus*; since the move
  to CBT, CAS's per-exam *Content Outline* is the document that defines what's examined, so
  that is what the button says on a CAS page.
- **A syllabus is reissued, not just published once**, so these entries rot into *superseded*
  rather than dead — a link that still opens and is no longer what the candidate sits. Each
  entry records which edition it is, so staleness shows up in the diff. The same "absent
  beats guessed" rule applies: Exam 6U has no entry and therefore no button.
  CAS's own naming is the warning against extrapolating — the newer outlines are
  `Exam_6C_CO_2026_Fall.pdf` where the older ones are `Exam7_Content_Outline.pdf` (the 2023
  Exam 7 outline this table carried until the Fall 2026 one replaced it).

### The sitting's details (`ExamSittingInfoButton`)

Between the version menu and the syllabus button sits an **info button**
(`components/wiki/ExamSittingInfoButton.tsx`) that says what the selected sitting asks of a
candidate, and when: registration opening and closing, the window (for PCPA, the *project*
window and the exam deadline that gates it), and results. It opens a dialog that lays the
dates out as a timeline — a check on what has passed, a dot on what is happening today, a
ring and a countdown on what comes next — followed by how the exam is sat and links to the
publisher's pages the dates were taken from.

Three pieces, each doing one thing:

- **`hooks/useExamVersion.ts`** is the selection. The version menu and the info button both
  call it, so switching the version switches what the dialog describes. For a signed-in
  reader who is sitting the exam, choosing a version writes their exam date; the last pick
  is remembered for the visit too (`selectVersion` in `data/examSittings.ts`), which is what
  tells Exam P's paper day from the CBT window it falls inside.
- **`data/examSittingDetails.ts`** is the transcription: per sitting, the milestones the
  publisher names (under the publisher's own label), any note it attaches ("subject to
  change"), and the pages they came from; per exam, how it is sat. The table-level rule is
  this document's rule — **transcribed, never constructed**. A results date that "is always
  about eight weeks later" is exactly the guess the file exists to keep out: an unpublished
  date is absent, and the dialog shows the dates that are and nothing in the gap.
- **`lib/sittingTimeline.ts`** is pure: it merges a sittings row's own window and
  registration deadline with the transcribed milestones (a transcribed window or deadline
  replaces the row's), orders them, and places today among them — at most one step is
  *next*, and none is while a window is open, because then the window is the news.

An exam with no sitting on file still gets the button; the dialog says none is published
yet and links the publisher's exam page, rather than the header dropping a control the
reader expects to find. A requirement with no sittings *at all* — the three DISCs, online
courses CAS runs with The Institutes — says so instead (`ExamAbout.noSittings`), since
"not published yet" would read as a gap in a calendar that doesn't exist.

What the table held on 2026-09-27, and why it looks the way it does:

- **PCPA's sittings are its project windows** (format `Project` in `data/examSittings.ts`):
  the exam half is sat on demand at Pearson VUE, and gates the project through an *exam
  deadline*. The project calendar comes from CAS's PCPA content outline, which prints no
  year, and CAS's per-project notices have moved it before (June 2026 registration closed
  June 1, not the calendar's June 8) — so a date from the standing calendar says so in the
  dialog. CAS also disagrees with itself on the September 2026 start (the Syllabus of Basic
  Education says the 16th, the PCPA page and outline the 15th); the row follows the PCPA
  page and the dialog carries both.
- **CAS publishes no results date for an exam sitting**, only a rule of thumb in its
  candidate guide, so CAS sittings show none and say so. PCPA's project results do have
  dates ("subject to change").
- **SOA publishes P and FM through December 2027** on its exam schedule, results dates
  (candidate numbers, then transcripts) only a few sittings ahead, and no registration
  opening date — both exams are "continuous registration". One published date is wrong on
  SOA's own page (December 2026 FM's candidate numbers "February 5, 2026", before the exam)
  and is left out rather than corrected.

### Source documents on a resource page (`ResourceMetaCard`)

The third caller of the viewer isn't an exam at all. A `Resources/Books/*.md` page whose
frontmatter carries an `Available from:` link to a PDF — the ASOPs, the CAS study notes,
the SOA's *Risk and Insurance* — shows a **Read PDF** button on its metadata card
(`components/wiki/ResourceMetaCard.tsx`, rendered both on the resource page and inside the
concept popup), and that opens the same reader. The reasoning is the one the
syllabus button uses: the page under it is *our* summary of the source, and checking one
against the other shouldn't throw a candidate out to a browser tab they then have to find
their way back from — least of all on a phone, where the tab that opens is a different app
shell entirely.

The button is a **plain anchor to the publisher underneath**, exactly as the syllabus button
is: only an unmodified left click is intercepted, so ⌘/ctrl-click, middle-click and
long-press still behave like a link and the real URL stays visible on hover.

That card is read *inside* the concept popup as often as on the standalone page, and there
the document is **a page of the popup's stack** (`components/wiki/PdfPagePanel.tsx`), not
the app's reader. It used to be the reader, laid over the whole popup — which hid the page
that offered the document, the trail above that page and the walk below, when the popup
already had the model for "read this next without losing what I was reading": a followed
link stacks, and the page behind folds into a bar. So `ConceptPagePanel` hands the card an
`onReadPdf`, which `PdfLinkButton` takes as `onRead` in place of `openPdfReader`, and the
document opens on top of the page with the page folded above it — same click rules, same
view (`PdfDocumentView`), just a different frame. `docs/stacked-pages.md` has the rest:
the document's own footer standing in for the walk's, and the page it is left on kept when it
folds.

On the standalone resource page nothing changes — there is no stack to join, so the card
opens the app's reader like every other PDF button. The popup still hands its keys over
whenever that reader is up (`useIsReadingPdf()`, `hooks/usePdfReader.ts`), since a sheet
above the popup — the Fact Check panel — can open it. Kept apart from the image gallery's
hand-over, which *also* makes the footer's Previous / Next carry the gallery to the next
concept: a document being read must not do that.

What decides between reading and out-linking is `isSupportedPdfSource` — the same predicate
the exam shelf uses, so the viewer never opens on a request the endpoint would refuse. A
resource whose link is a library catalogue (`worldcat.org`), a publisher's shop page, or an
ASOP *landing* page rather than the document is not a PDF, and keeps the ordinary out-link
it always had (`Get a copy`).

**A PDF is always read, never downloaded.** The card used to split PDFs in two — `Read PDF`
on an allowlisted host, `Download PDF` (an out-link to a browser tab) anywhere else — so four
PCPA readings on a university's, the IFoA's, MSA's and PACICC's sites looked like second-class
documents beside the ASOPs next to them. The split is gone: every host the vault links a PDF
on is on the allowlist, and `examPdf.test.ts` reads every `Resources/` page and fails on a
PDF the reader can't open (a host missing from the list, or an `http:` link that needs its
`https:` form). Adding a publisher means adding the host in **both** lists —
`EXAM_PDF_HOSTS` in `lib/examPdf.ts` and `DEFAULT_HOSTS` in `quiz/api/exam-pdf.js`, which
can't import from `src/` — and a test in `examPdfEndpoint.test.ts` walks the client list
through the endpoint's resolver so the two can't drift.

**The shelves say so before a card is opened.** A resource card on the Study Guides tab's
Resources page and in an exam page's Source Material gallery carries a **PDF** pill (`PdfPill` in
`components/wiki/ResourcePills.tsx`) — the same page icon, in the same tint, that leads the
Read PDF button it opens onto — so a reader can see at a glance which sources are readable
right now. It rests on the index's `pdf` flag, set at build time by `resourcePdfUrl` (the
helper the vault test uses too), so a card never promises a document its page can't open.

The gaps are researched, not forgotten: CAS began publishing Examiner's Reports with the
**May 2012** sitting (2011 has none), stopped when testing moved to CBT in **Fall 2020**, and
MAS-II was first sat in **Fall 2018**. Fall 2012 Exam 5 has not been located. What's
published also differs by exam — Exams 5–9 are written papers with an Examiner's Report,
while the MAS exams are multiple choice and come with a final answer key — so the button's
label follows the document (`Examiner's Report` vs `Exam & Answer Key`), not the button.

## One reader, mounted once

**Every PDF button in the app reads its document in the app.** The rule has no exceptions:
the past-paper shelf's report and solutions, the study guide's syllabus, a resource card's
**Read PDF**, the paper behind the question on screen (the quiz's **Info** panel), and the
sources on the Fact Check panel's *Checked against* shelf all open the same reader — the one
panel at the app root, or, for a Read PDF on a page being read inside the concept popup, a
page of that popup's stack. A published paper opened in a browser tab costs a candidate their
place; mid-quiz it costs them the quiz.

Four pieces hold that up:

| Piece | Role |
|---|---|
| `quiz/src/hooks/usePdfReader.ts` | The store: which document is being read, `openPdfReader`, and `useIsReadingPdf()` |
| `quiz/src/components/PdfReaderHost.tsx` | The one `PdfViewerPanel`, mounted in `App` |
| `quiz/src/components/wiki/PdfPagePanel.tsx` | The exception: a Read PDF on a page *inside* the concept popup, read as a page of its stack (see §"Source documents on a resource page") |
| `quiz/src/components/PdfLinkButton.tsx` | The button every surface uses |

It is one store rather than a panel each surface mounts for itself because a panel mounted
inside its opener fails in two ways, and both read on screen as *the button did nothing*:

- **Layering.** A `z-index` only orders an element inside its nearest stacking context, so a
  reader rendered inside a dialog is pinned to that dialog's layer. That is why the Fact
  Check shelf's cards carried a `linkOnly` flag and the quiz's Question info panel sent its
  paper to a new tab — neither could paint above the sheet that opened it. Hosted at the app
  root the panel is a top-level child, and takes `z-index: 135` (`.pdf-viewer-aside` in
  `index.css`, matching the class on the panel): above every sheet that can open it
  (`z-[130]`), below the onboarding tour's spotlight (141). The ladder is
  `docs/style-guide.md` §8.2.
- **Lifetime.** A reader rendered inside a card unmounts when the card does — stepping to the
  next concept, or closing the panel that opened it, took the document with it.

`PdfLinkButton` is where the click rule lives, as `opensInReader` in `lib/examPdf.ts`
(pure, tested): a plain left click reads here, and a ⌘/ctrl-click, shift-click, alt-click or
middle-click stays an ordinary link, because the button is an anchor to the publisher
underneath. A source `isSupportedPdfSource` refuses never opens the panel at all — a reader
that can't load is worse than the tab it replaced.

Two hosts do something extra when they hand over:

- **The quiz's Question info panel closes.** It is a signpost, not a reading surface: once
  the paper is up, the only thing behind it worth returning to is the question.
- **The Fact Check sheet stays.** It is a record the reader came from and goes back to, so it
  waits underneath; it only stops binding `Esc` while the document is up.

`components/PdfLinkButton.test.ts` pins both halves — every listed surface goes through the
button (or through `opensInReader` + `openPdfReader`, for the research feed's differently
shaped chip), and the reader's layer clears every host that can open it.

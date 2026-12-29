---
paths:
  - "quiz/src/pages/PastPapers.tsx"
  - "quiz/src/components/{Pdf,SittingTimeline}*"
  - "quiz/src/components/practice/PaperPopup.tsx"
  - "quiz/src/components/wiki/{ExamSyllabusButton,ExamSittingInfoButton,PdfPagePanel,ExamVersionMenu}*"
  - "quiz/src/lib/{pastExams,paperResults,passRate,examPdf,pdf,sitting}*"
  - "quiz/src/hooks/{usePdf,useExamPassRates,useExamVersion}*"
  - "quiz/src/data/{pastExams,examPdfLinks,examSitting,examFees}*"
  - "quiz/api/exam-pdf.js"
  - "api/pass-rates.js"
  - "api/lib/passRates.js"
---

# Past papers, sittings and the PDF reader

- `docs/mock-exam-browser.md` — the **past-paper browser** on the quiz builder (the mode id is
  still `mock-exam`, and it is the *format*, not the source: on the quiz setup screen the
  **Past Papers** tile — **By Source** for an exam with no released sittings (`examSourceLabel`) —
  opens the shelf in the setup sheet, and a paper is sat whole as a **Practice Exam**
  (`PRACTICE_EXAM_LABEL` in `lib/pastExams.ts`), as is the **Practice exam** tile's draw): the
  authored sitting catalogue (`data/pastExams.ts`), how `lib/pastExams.ts` merges it with the
  question bank so unimported papers still list (greyed out), the **live pass-rate
  pipeline** (`api/pass-rates.js` → `lib/passRates.ts` → `hooks/useExamPassRates`) that lays
  published ratios over the authored ones, and the **in-app PDF viewer** that reads a
  sitting's examiner's report (`components/PdfViewerPanel.tsx` → `quiz/api/exam-pdf.js`). Read
  before touching any of it — in particular the rule that a ratio is transcribed or fetched,
  never estimated, that an unparseable source must yield *no* figures rather than wrong ones,
  and the same rule for the report links in `data/examPdfLinks.ts`: transcribed from the
  publisher, never constructed from the filename pattern. That doc also covers the
  **syllabus button** on a study-guide page (`components/wiki/ExamSyllabusButton.tsx`),
  which reads the same table and reuses the same viewer, and the **Read PDF** button on a
  resource page's metadata card (`components/wiki/ResourceMetaCard.tsx`), which opens an
  `Available from:` PDF — an ASOP, a CAS study note — in that viewer instead of a browser tab.
  A PDF is always *read*, never downloaded: every host the vault links a PDF on is on the
  proxy's allowlist (`examPdf.test.ts` reads every `Resources/` page to hold it there), and
  the resource cards on both shelves carry a **PDF** mark on the cover (`components/wiki/ResourceCard.tsx`) for such a source.
  And the study guide header's **info button** (`components/wiki/ExamSittingInfoButton.tsx`),
  which lays the selected sitting's dates out as a timeline — see "The sitting's details".

- `pastExams.ts` — the past-sitting shelf behind Practice's **Past papers** row:
  `buildPastExamRows` unions the authored catalogue (`data/pastExams.ts`) with the sittings the
  question bank actually holds, so a released paper that hasn't been imported still lists
  (greyed out, "Not added yet") and a freshly converted one appears without a catalogue edit.
  A sitting is sat in the paper's own order, not shuffled: `inPaperOrder` sorts on the
  number in the question id (`cas5-2019s-q12` → 12), which `useQuestions` applies whenever
  the draw is a sitting — so a converted question's id must keep its `-q<n>` suffix.
  Drawn by `pages/PastPapers.tsx` (`/papers`): one row a sitting, the older ones folded under one
  row (`foldPapers`), and a paper already sat showing its last result as a bar in the answer
  colours — `lib/paperResults.ts`, kept in the browser when a whole sitting is finished as a
  Practice Exam (`keepPaperResult` in `stores/quizStore.ts`). A row opens `PaperPopup`
  (`components/practice/`): the paper's size, the pass rate where one is published, the last
  result, its PDFs and Start Practice Exam. See `docs/mock-exam-browser.md`.

- `passRates.ts` — the client half of the live pass-rate pipeline: sanitises what
  `api/pass-rates.js` returns, caches it in localStorage for a week, and `applyPassRates`
  lays the published ratios over the authored catalogue per field (live wins, authored is
  the floor). The fetch is server-side because the examining bodies send no CORS headers;
  the parsing lives in `api/lib/passRates.js` — one implementation, exercised from
  `lib/passRateParser.test.ts` / `lib/passRateEndpoint.test.ts` rather than mirrored.

- `sittingTimeline.ts` — **one sitting, as a timeline**: the study guide header's info
  button (`components/wiki/ExamSittingInfoButton.tsx`, **Dates and fees** on the exam page, with the version menu at the top of its panel) shows the
  selected sitting's registration dates, window and results in date order, a check on what
  has passed and a countdown on what comes next. This module merges a sittings row's own
  window / registration deadline with what `data/examSittingDetails.ts` transcribes (a
  transcribed one replaces the row's, under the publisher's label) and places today among
  them — at most one step is *next*, none while a window is open.
  It also writes the panel's **status banner** — the headline and countdown
  (`sittingHeadline`: "Exam window open · Closes Nov 15 · 7 days") and the to-scale
  **ruler** under it (`sittingRuler`: every date placed by its distance in days, today
  ticked) — and the rest of the panel is grouped lists (`components/ui/GroupedList.tsx`;
  the fee first and long values under their label, sources folded past two —
  `lib/sittingInfo.ts`). A note about sitting the window itself is the details'
  `windowNote`, drawn under the window's row. Which sitting is selected
  is `hooks/useExamVersion.ts`, shared with `ExamVersionMenu` so the two can't disagree.
  Pure and tested. The drawing is `components/SittingTimeline.tsx`, which the Store's
  registration sheet draws too — its own small module, so the Store importing it doesn't
  pull the info button into a chunk the exam page then waits on. See
  `docs/mock-exam-browser.md`.

- `pdfChapters.ts` — the exam-PDF reader's **chapters**: a document's own outline (the
  bookmarks a viewer shows in a sidebar) turned into the marks that segment the page bar,
  resolved against the document by `hooks/usePdfChapters.ts`. Pure and tested. Chapters are
  *transcribed, never constructed* — the same rule as the pass-rate and examiner's-report
  tables: a document with no outline keeps the plain bar rather than being cut into even
  pieces. See `docs/mock-exam-browser.md`.

- `examPdf.ts` / `pdfViewer.ts` / `pdfjsSetup.ts` — the exam-PDF reader behind the mock-exam
  shelf's **Examiner's Report** button. `examPdf.ts` decides which sources are viewable (the
  same allowlist `quiz/api/exam-pdf.js` enforces) and builds the proxy/download URLs — the page
  can't fetch a publisher's PDF itself, and can't save one cross-origin; `pdfViewer.ts` is
  the pure reading maths: the fits (a document opens with the *whole page* on screen —
  `pageFitZoom`, which is fit-to-width on a phone and well below it on a wide desktop
  panel), the render resolution and pixel budget (a page is drawn at ~216 dpi rather than
  the screen's ratio, so a scan is squeezed less far to fit), and the zoom range —
  whole-page fit up to 4× — with the pan/re-anchor maths behind pinch, ctrl+wheel and the
  `+`/`−` keys (the panel has no zoom control in its chrome);
  `pdfjsSetup.ts` is the dynamically-imported pdf.js instance (the **legacy** build) and the
  URLs of the four asset directories pdf.js fetches at run time — `pdfjsAssets.ts` is the
  shared list, copied out of node_modules by `vite.config.ts`. `wasm` is the load-bearing
  one: CCITT fax and JBIG2 decode through it, so without it every *scanned* page renders
  as a ghost, and pdf.js only warns. The reader itself is `PdfDocumentView` (in
  `components/PdfViewerPanel.tsx`) and it has two frames: `PdfViewerPanel`, in the concept
  popup's shell, mounted **once** at the app root by `components/PdfReaderHost.tsx` off the
  `hooks/usePdfReader.ts` store, for every PDF button outside the popup; and a page of the
  popup's own stack (`components/wiki/PdfPagePanel.tsx`) for a **Read PDF** on a page
  being read *in* the popup, which stacks like a followed link instead of covering the pane
  (`PdfLinkButton`'s `onRead`; see `docs/stacked-pages.md`).
  `components/PdfLinkButton.tsx` is the one PDF button that opens either. The
  rule: *every* PDF the app offers is read in the app, never in a browser tab — the
  past-paper shelf's report and solutions, an exam's syllabus, a resource card's **Read
  PDF**, the paper behind the question in the quiz's **Question info** sheet, and the sources on the
  Fact Check panel's *Checked against* shelf. `opensInReader` (in `examPdf.ts`) decides:
  a plain left click reads here, a modified or middle click stays a link, and a source the
  proxy won't serve is left as an out-link rather than opening a panel that can't load. A
  surface that binds `Esc` or the arrows hands them over while a document is up
  (`useIsReadingPdf()`). Pinned by `components/PdfLinkButton.test.ts`. See
  `docs/mock-exam-browser.md`.

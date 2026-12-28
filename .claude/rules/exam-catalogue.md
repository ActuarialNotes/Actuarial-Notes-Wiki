---
paths:
  - "quiz/src/lib/{examStatus,examColors,examLogo,examIds,examMenu,examGuides,examCatalog,examSetup}*"
  - "quiz/src/components/{ExamLogo,ExamRow,LogoTile}*"
  - "quiz/src/data/{tracks,examGuides}*"
  - "scripts/exam_catalog.json"
---

# Exam status, tracks, colours and logos

- `examStatus.ts` — how far along each exam's material is, keyed by exam_progress key:
  `ready` (an exam that passes all eight gates of `scripts/publication_readiness.py --check` —
  **P and FM today**: the twelve that were — P, FM, FAM, SRM, MAS-I, MAS-II, the three DISCs and
  Exams 5, 7 and 9 — went back to beta on 2026-12-07, when the concept pages rewritten since
  2026-11-06 had lost their fact checks (G4) and the quotes the answerability record leans on (G8);
  each is promoted again once `--check` passes, P on 2026-12-19 and FM on 2026-12-26),
  `beta` (the other ten, Exams 6C, 6U, 6I and 8, the FSA pathway's 23 courses, keyed `FSA-GH101` etc.,
  the CIA's F1PC, F2PC, F3PC, F1ILA, F2ILA, F3ILA, F1GB, F2GB, F3GB, F1RET, F2RET, F3RET, F1FIE, F2FIE and the ACIA Capstone,
  ASTAM and ALTAM, from their sample sets and
  released papers, PA and ATPA — their banks the vault's own questions, since both are sat as
  projects — and PCPA) or `development` (Exam 6T, the CIA's other requirements — and the **non-exam
  requirements**: the three VEEs (`VEE-MS`, `VEE-ECON`, `VEE-AF`), the SOA's e-learning modules
  PAF, ASF, FAP and DMAC (`FSA-DMAC`), its APC and FAC (`FSA-FAC`), and the CAS's Course on
  Professionalism, page id `COP`, still keyed `CAS-APC` because readers' progress is stored
  under it — a syllabus outline with no question bank yet). Exam 6T is the CAS's credit for
  the Actuarial Institute of Chinese Taipei's Exams 6GA3 and 6GB3, not a CAS sitting. The DISCs publish no papers — The Institutes sells their sample questions —
  so their banks (`exam-disc-da` / `-rm` / `-ia`) are the vault's own, written for
  the DISC campaign (`docs/content-plan.md`, Appendix A.2). PCPA's first part is a
  40-question exam the CAS publishes nothing for, so its bank (`exam-pcpa`) is questions shared from
  other banks (`sharedQuestions.ts`) and the vault's own (`pcpa-an-001` …). No exam is exempt from having questions. The CIA's own requirements are keyed under the body —
  `CIA-F1PC`, `CIA-PC-M1`, `CIA-ACIA-CAPSTONE` (`wikiExamIdToProgressKey`) — with their own
  ACIA and FCIA tracks in `data/tracks.ts` (the FCIA's five specialty tracks as pathways,
  `electiveSlots: 5`). Exam 6's variants share `CAS-6` but not a status, so a surface that knows
  which page it is drawing passes the page's id too (`examStatus(key, '6U')`, the id from
  `examPageIdFromFile` in `lib/examMenu.ts`); with no id, `CAS-6` reads as beta. A beta exam
  promoted before all its readings had `Resources/Books/` pages carries
  `"source_pages": "partial"` in `scripts/exam_catalog.json`, and `syllabus_lint.py` warns
  about a missing source on it rather than failing — drop the key once the pages exist. No
  exam carries it today (Exam 9's and then Exam 8's readings all have pages). The DISC pages
  (`DISC-DA (CAS).md` …) transcribe The Institutes' course syllabi, which carry no
  section weights — `"weighted": false` in `scripts/exam_catalog.json`, and the app counts
  each topic equally. The one definition; the exam rows on both tabs dim
  those exams under a dashed *In Development* tag instead of a Beta one (`components/ExamRow.tsx`),
  the exam page shows the amber *In Development* banner (`WikiFloatingSearch`), and Add an exam uses it (together with "does
  the vault have an `Exam *.md` page at all?") to decide which exams get an **Add** button.
  Move an exam out of development here (and in `scripts/exam_catalog.json`, which
  `lib/examCatalog.test.ts` holds to it), not in the surfaces — and add it to the DEFAULT
  track in `data/tracks.ts`, which `data/tracks.test.ts` requires to offer every studiable
  exam. The quiz builder offers any exam with a question bank (its hand-kept `QUIZ_EXAMS` in
  `lib/quizBuilder.ts`, a practice exam's shape — length or points, formats, section weights — in `lib/practiceExam.ts`) and would show an
  in-development one dimmed, under the same dashed *In Development* tag. Exam 6's regional variants share the
  `CAS-6` progress key and two have banks, so `bankLabelFor` in `lib/examIds.ts` binds
  the 6C syllabus to `Exam 6C`, the 6U one to `Exam 6U` and the 6I one to `Exam 6I` (6T stays unbound) — read a
  syllabus's bank label through it (or `questionExamLabel`), never through
  `EXAM_ID_TO_LABEL[progressKey]`, which names only Exam 6C; `labelsForExamId('CAS-6')` is
  all three, for a store filed by label (`quiz_sessions.exam`). The credential tracks in
  `data/tracks.ts` list ~50 requirements and the vault has a page for every one of them
  (a syllabus page, `isSyllabusPage`), but most are still in development, so
  an exam can be tracked on a credential path without being studiable — `data/tracks.test.ts` pins the
  DEFAULT track (what a new account lands on) to exams that *are*.

- `data/tracks.ts` — the credential tracks. Each associate credential's sections run
  **Preliminary Exams → Exams → `MODULES_AND_COURSES` → `VEE_CREDITS`** (the two
  `NON_EXAM_SECTIONS`: what the body requires but doesn't call an exam — the DISCs, the SOA's
  modules and ATPA assessment and the professionalism courses under the first, the VEEs under
  the second). The FSA puts what every pathway shares first (its Modules and Courses — DMAC and
  FAC — then Cross Practice) and then its six practice areas, marked `pathway: true`, which the
  Study Guides page draws together under a *Pathways* heading as a grid of small lists; the FCAS
  lists its ACAS requirements in one collapsed section and so has no group of its own. The Study
  Guides page (`pages/wiki/WikiHome.tsx`) draws a credential in chunks, one heading per section,
  when it has electives or a non-exam section, and titles a non-exam requirement's row without "Exam"
  (`requirementDisplayName` in `lib/wikiRoutes.ts` — `examDisplayName` keeps "Exam DISC-DA",
  which is the DISC banks' quiz label).

- `examGuides.ts` — turns the tip pages the build collects out of `Guides/<exam page>/` into
  one guide per exam, in the reading order their `order:` frontmatter authors (a page with
  none sorts last rather than into the middle of the run). Pure and tested;
  `data/examGuides.ts` applies it to `virtual:exam-guides`. **Nothing renders it today** —
  the exam page's *How to Study* card was removed — but the content, the bundle and the
  `kind: 'guide'` walk in the concept popup are all still here, so resurfacing it is a
  matter of adding a surface. Every tip ref carries an explicit `path` — "Scoring" is a page
  under every exam, so only the folder says which one to fetch.

- `examColors.ts` — the **exam accent colour**: one hue per exam, stepping chromatically
  around the wheel from blue at Exam P to red at Exam 9, so the colour says where on the
  ladder an exam sits. Pure and tested, and it paints nothing itself —
  `examAccentStyle(examKey)` hands back four CSS custom properties (`--exam-accent`,
  `--exam-accent-muted`, `--exam-accent-soft`, `--exam-accent-vivid`) to spread onto whatever
  element scopes the exam. The first three are translucent or mid-lightness so they wash over
  either theme; `--exam-accent-vivid` is the opaque fill for a shape carrying white text.
  Anything that needs an exam's feature colour should read it from there rather than growing
  a second palette. **Every ready or beta exam has a colour** (the test fails otherwise), so promoting
  an exam to beta means adding it to its **series** (`EXAM_SERIES`: the DISCs, Cross Practice, each
  practice area's fellowship exams at the SOA and at the CIA). A series is one hue that only gets
  brighter, first exam darkest; PCPA sits between Exams 5 and 6. Requirements still in development get
  `undefined`, not a colour. `compareExams` is "earliest exam": the ladder's first. See
  `docs/style-guide.md` §2.3.

- `examLogo.ts` — the **exam logo**'s monogram: an exam key cut down to something that fits a
  square (`MAS-I` → `MAS` over `I`, `CAS-5` → `5`) and the type scale that says how big it may
  be drawn, as a fraction of the tile's edge. Pure and tested; the tile itself is
  `components/ExamLogo.tsx`, filled with the exam's own `--exam-accent-vivid` so a row of
  logos also reads as the ladder. The tile's *shape* — the three edge lengths and the radius
  that tracks them — is one level down in `components/LogoTile.tsx`, shared with the Study
  Guides page's general-guide card, which carries an icon in the same `lg` tile so a guide
  and an exam lead their cards with the same object. It leads every exam row on the Study Guides and Quiz
  tabs (`components/ExamRow.tsx`), and it is branding rather than information — the row's title
  names the exam, so the tile is `aria-hidden`. See `docs/style-guide.md` §2.3.

---
paths:
  - "quiz/src/components/switcher/**"
  - "quiz/src/contexts/**"
  - "quiz/src/lib/{examFocus,bodyFilter,planSetup,planForming}*"
  - "quiz/src/hooks/{useExamInFocus,useExamProgress}*"
  - "quiz/src/stores/{examSwitcher,examAdded}*"
  - "quiz/e2e/exam-switcher.spec.ts"
---

# The exam in focus and the exam switcher

- **Phase E, the exam switcher, is built** (§6 and §8): one
  exam in focus, the sheet, Add an exam and the date question, read by Today, the exam page,
  Study Guides, Practice, Resources, the Store, Apply, Tools, You and the league
  (`examFocus.ts` below).

- `examFocus.ts` — the **exam in focus** and the **exam switcher** (`docs/redesign-spec.md` §6
  and §8, Phase E, built). One exam every place opens on: always one of the reader's exams, the
  one last used (`resolveFocus`; the nearest date the first time), kept on the account
  (`user_metadata.exam_in_focus`) and mirrored in the browser by
  `contexts/ExamProgressContext.tsx`, where the account's value wins on load and on return to
  the tab. `hooks/useExamInFocus.ts` is the hook. **An address that names an exam still opens
  that exam**: if it is one of the reader's it comes into focus, and any other is a **visit**
  that leaves the focus alone (`addressFocus`); reading an exam never requires adding it. Because
  the address wins, **choosing an exam in the sheet moves a page whose address names one**
  (`switchDestination`): an exam's study guide goes to the chosen exam's guide, and Practice
  opened on `?topic=` drops the topic. Resources, the Store and Quiz history drop
  their Exam filter the same way (`EXAM_FILTER_PARAMS`), a named exam or All exams, and keep the rest. An exam added from Practice lands on Practice, on its
  quiz setup (`AddExamFlow`'s `to`); added anywhere else the reader stays on that page.
  The page underneath moves to the new exam in the same tick it comes into focus
  (`useAddExam`'s `onFocus`): a tick later, an address naming another exam has put that one back. It replaces the history entry, so Back can't either. The
  module is also what the sheet lists (`switcherRows`), what Add an exam lists
  (`addExamSections`: ready and beta exams by credential, in-development ones folded; it is the
  full ladder) and which sittings "When is your exam?" offers (`offeredSittings`: rows of
  `data/examSittings.ts`, never made up; a sitting held over a window then asks which day,
  `windowWeeks` in `lib/planSetup.ts`). The exam is then added and its cover holds the screen with **Generate study plan** (Pro's;
  without it, it opens `StudyPlanOffer` over the cover) and **Stay here**. Generate goes on to the plan's own questions —
  **When do you want to be ready?** (the day before, 1 week or 2 weeks before, or another date)
  and **How do you want to study?** (Recommended path, syllabus order or heaviest topics first) — saves them as the
  exam's study-plan config, builds the plan Today will show and plays it forming, from the ready
  date back to today (`components/switcher/PlanForming.tsx`, paced by `lib/planForming.ts`). A **visitor's exams live in the browser**
  (`quiz.browserExams`, read and written by the same context, joined to the account once on
  sign-in), so `useExamProgress` works signed out and Today is open to a visitor. The screens are
  `components/switcher/`: `ExamSwitcherButton` (the control: logo, name, chevron;
  **the phone's alone**: on a wide screen the rail's is the only switcher drawn, and on a visit the
  button tells it which exam to name, `visit` in `stores/examSwitcher.ts`),
  `ExamSwitcherSheet` (Your exams, with Edit: change date, mark as passed, remove) and
  `AddExamFlow`, mounted once by `ExamSwitcherHost` and opened through `stores/examSwitcher.ts`.
  **Each place reads it and has no chooser of its own:** Today; the exam page (the strip's logo
  and name are the control); Study Guides' home (`pages/wiki/WikiHome.tsx`: the exam in focus as
  one row, Your exams, Resources, the six credentials); Practice (`hooks/useQuizExamScreen.ts`
  over `practiceTopic` in `lib/practiceHome.ts`: the exam `?topic=` names, else the exam in focus;
  Add an exam for a reader with none; a sentence for an exam with no bank; the old exam list and
  `?exams=1` are gone); Resources (`shelfExams`
  in `lib/resourceFilters.ts`: `?exam=` names, `?exam=all`, else the exam in focus) and the Store
  (`?exam=<key>`, `?exam=all`, else the exam in focus, on the region of the page in focus). The
  last two carry one switch, this exam or **All exams**. Pure and tested; the flows are
  `e2e/exam-switcher.spec.ts`. You, the league, Apply, Tools and the one search read the same
  hook. The parked onboarding tour's `quiz-exam-p` target went with the exam list; re-enabling the tour means re-pointing that step.
  **All exams is the exam switcher's last row, Browse all exams** (2026-12-02; the Your exams / All
  exams switch on Study Guides and Practice is gone): it opens `/wiki?exams=all`, or
  `/practice/quiz?exams=all` from Practice — every exam by society (`AllExamsList.tsx`, lazy, over
  `addExamSections`), each opening its study guide (Learn) or its questions (Practice, `/?topic=`,
  only exams with a bank) as a visit, never adding it. `ExamScopeSwitch` is still Flashcards',
  Resources' and Add cards' this-exam / all switch. A reader with no exams sees one **Add an exam** row
  (`AddExamPanel`, opening the switcher) on Today, Study Guides and Practice, never the inline flow.

- **A Beta exam is disclosed before it is added** (`BetaExamScreen.tsx`): picked in `AddExamFlow`,
  from the list, a region or a visited page, it fills the screen with the Beta popup's own words
  (`BetaExamDetails`) until **I understand** is pressed. Every spec that adds a Beta exam presses it.

- **An added exam's cover fills the screen** (`ExamAddedCover.tsx`, style guide §14.6). `AddExamFlow`
  awaits `useExamAdded().play` after the exam is saved: it resolves with the reader's choice,
  `plan` or `stay`, and the flow changes what is underneath. The store resolves `stay` by itself if
  the picture never draws (`EXAM_ADDED_WAIT_MS`), so the flow always goes on. Today's finished-session popup
  waits for it. The
  way out carries each band on the way it came in (`COVER_ONWARD`, `lib/coverArt.ts`), so a new
  direction in the `cover-draw-*` keyframes is changed there too. It waits for the page underneath to be drawn and the popup closed. It holds in every spec that adds an
  exam, motion or not: press *Stay here*. Its key handler runs ahead of every popup's, so it also
  keeps Tab and Escape for the offer open over it (`StudyPlanOffer.tsx`). The exam's theme starts beside
  it (`lib/examThemePlayer.ts`, `docs/sound-design.md`) and fades when they pick.

- `bodyFilter.ts` — the **SOA / CAS / CIA picker**: which body's exams a list shows, one stored
  choice with one fallback (the reader's track's body). Until Phase E it rode the title row of
  the Quiz tab, Study Guides, Resources and the Store; those four read the exam in focus now and
  have no picker. It is the picker on **Add an exam** (`GuideBody`, with the CIA) and on
  Flashcards (`ExamBody`; a stored `CIA` reads as no choice there, `loadBody`). Pure and tested.

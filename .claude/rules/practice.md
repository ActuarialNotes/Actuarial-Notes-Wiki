---
paths:
  - "quiz/src/pages/{PracticeHome,Landing,Flashcards,Sprint,Sprints}.tsx"
  - "quiz/src/components/{practice,flashcards,sprint,landing}/**"
  - "quiz/src/components/QuizExamInfoButton.tsx"
  - "quiz/src/lib/{placement,practice,quizBuilder,quizSetup,quizDifficulty,quizBankInfo,sprint,todayDeck,flashcardScope,flashcardDeck,flashcardStudy}*"
  - "quiz/src/hooks/{useQuizExamScreen,useBuilderPool,useQuizBuilderSettings,usePractice}*"
  - "quiz/src/data/sprintSkills*"
  - "quiz/src/data/sprints/**"
  - "quiz/e2e/{placement,quiz-format,sprint,flashcard-focus,quiz-shuffle}.spec.ts"
---

# Practice's home, the quiz builder, Flashcards and Sprints

- **Phase G, Practice, is built** (§8 again), and reworked by roadmap X12 (2026-11-29):
  **Practice's home** (`pages/PracticeHome.tsx`, `/`) is the exam in focus and two cards in Apply's shape (`PlaceCard` in `components/apply/ApplyParts.tsx`): **Quiz**
  (the bank's count — counted at build time, `virtual:question-counts`, so `/` never fetches the
  bank — and the last quiz on it), **Practice Exam** (since 2026-12-29: the paper's time, or its
  length with no pace on file, opening `components/practice/PracticeExamPopup.tsx`, which is mounted only while open so
  the bank is fetched then and not before) and **Flashcards** (the exam in focus's cards as level
  squares and *Continue at*). The Quiz card opens the **Quiz screen** (`pages/Landing.tsx`,
  `/practice/quiz`, `QUIZ_SCREEN` in `lib/practiceHome.ts`): the setup popup and
  Past papers. An old address of the home that asked the builder for something (`/?topic=…`,
  an autostart, `?concept=`) opens the Quiz screen with the same query (`quizScreenRedirect`).
  See `past-papers-pdf.md` and `search.md` beside this file, and `quizBuilder.ts` here. Flashcards
  (`pages/Flashcards.tsx`) is one card at a time with Previous, **Focus** (focus mode) and Next at the
  foot, and **two decks** under the top row (2026-12-09, `lib/todayDeck.ts`,
  `components/flashcards/TodayDeck.tsx`): **Today** — the Learn and then Review concepts of the
  session Today built for the exam in focus, collected or not, read only, outlined in the plan's
  tint, its Got it kept per day apart from My deck's completed marks, ending on a done screen
  (*Practice today's concepts*, *Keep going in My deck*); it opens first while today has cards —
  and **My deck**, the reader's own, where **+** and Edit live. My deck **follows the exam in
  focus** (`lib/flashcardScope.ts`): a card belongs to every exam whose syllabus names its
  concept, a chip shows that exam's cards or all of them, and the reader sees only the exams they have added — a card on none of them is under **Not on
  your exams**, naming its exam. The **Deck** popup groups the cards under the exam's learning
  objectives (or the reader's exams), its level square after the name, and **Edit** for removing
  and reordering; adding is **+**, the **Add cards** sheet (`components/flashcards/AddCardsSheet.tsx`):
  one search drawn like the deck, with today's session, the levelled-up concepts not in the deck
  and the exam's objectives before anything is typed. Practice, shuffle and the back's content
  are in **More**. `/practice/quiz`, `/papers`, `/flashcards` and `/search` are sheets over Practice (`/project` is a sheet over Apply) (`deskPlace`), each
  with a back arrow to it (`components/practice/PracticeHeader.tsx`) and no phone navigation
  button of its own.

- `placement.ts` — the **placement quiz** (roadmap L17, 2027-01-02; Exam FM only): a card on Practice's
  home for a reader with no exams, **Take a placement quiz**, above Add an exam. It never starts by
  itself: the card opens a popup (`components/practice/PlacementPopup.tsx`, lazy) on Add an exam's list
  (`AddExamList` with an `offer`: exams with no placement are dimmed), then the chosen exam's quiz. Two or three comprehension questions as a binary search over the learning objectives
  (`readPlacement`; the answers are kept and the rest replayed), then one exam question
  (`/quiz?…&placement=1`, which skips the pre-quiz concept list), then the exam date on the results
  (`ExamDateAsk`, surface `placement`), then the account. It finds a **starting point, never a level**:
  it writes no mastery, and only turns a free session's Learn to begin there (`fromStart` in
  `useTodaySession`). That one question isn't credited to the day's session (`placementFirstQuestion`):
  it covers enough concepts to finish Learn on its own. Browser only. A new exam needs its objectives to build on one another and an easy
  question on each. `e2e/placement.spec.ts`.

- `quizBuilder.ts` — the **quiz builder** (the Quiz screen, `pages/Landing.tsx`) as data: the
  exams it offers and their track headings (`QUIZ_EXAMS`, `quizTrackGroups`), an exam's
  concepts in syllabus order and grouped by objective, today's plan's pool
  (`todaysPlanSelection`), the pool each source covers (`builderPool`), the draw's size and
  signature, and the `/quiz` address every launch writes (`quizLaunchUrl` — each kind keeps
  its key order, since a quiz resumes by its address). A quiz on one concept names its exam
  (`exam=` beside `concept=`): without it the draw mixes exams, and right answers level up ones
  the reader isn't studying. The page holds only the state that
  joins it to what it draws: `components/practice/` (and the Games row, `components/landing/`).
  **The Quiz screen** (`docs/redesign-spec.md` §7a, built as Phase G; its own screen since X12) opens on the exam in focus
  (`useQuizExamScreen`, `practiceTopic` in `lib/practiceHome.ts`: `?topic=`, else the exam in
  focus; the exam at the top is the exam switcher, and the old exam list is gone; the top row's magnifier opens the search on the exam's questions), under `components/practice/QuizCover.tsx`, the study guide's header (on a phone the exam's cover, which must be there on the first frame for Practice's to grow into): `QuizCard`, the reader's quiz, on a wide screen on
  a pale wash of the exam's colour (the count between a minus and a plus, typed when pressed, the time it should take, two
  plain labels — **Topics**, saying the topics picked, and **Settings**, with no count on it
  (`settingPills`) — **Shuffle**, a round icon after them, which draws the questions now at random
  (`drawIdsAtRandom`), shows them as marks beside the time (a press lists them) and is what Start then sits (a stored-ids launch; any change to the card
  clears the draw)); **Start**, the page's one filled
  button, is held at the foot (`StickyFoot`); then a row for **Past papers** (`/papers`, `pages/PastPapers.tsx`; or
  **Sample questions**, a popup, for an exam with no released sittings) and one for Quiz history. Each
  opens its own `StartPopup` (`SetupSheet.tsx`, a black popup): **Topics** the learning objectives as
  checkboxes with their question counts (`topicQuestionCounts`, `toggleTopic`; a chevron unfolds a
  topic's concepts), **Settings** difficulty as three buttons with counts, the **All / Not tried /
  Tried** box for a signed-in reader (`keepsTried`, `triedCounts`, remembered in localStorage) and
  three switches; each with its own Start. Today's
  Study Plan has no tile here; the page still launches the session Today's Start hands over
  (`useDashboardAutostart`, `useTodaysPlanQuiz`). What the card says is `lib/quizSetup.ts` and
  `lib/practiceHome.ts`. Pure and tested; the flows are `e2e/quiz-format.spec.ts`.

- `quizDifficulty.ts` — the quiz builder's **difficulty multi-select** (the setup sheet, the
  card's quiz only): Easy / Med / Hard, any combination, at least one ticked. It is a *filter* —
  an unticked level is out of the pool, so the setup card's count, the count clamp and
  Today's Plan pool all move with it (`inDifficultyLevels`, the quiz builder's `inLevels`), and each level
  shows how many questions it holds. It rides the URL as `levels=easy,hard`
  (`QuestionFilter.difficulties`, applied by `filterQuestions`; omitted when every level is
  ticked). The module also keeps the older weighted *lean* (`drawByDifficulty` /
  `orderByDifficulty`, a 0–1 target) that Quiz Battle draws with, and that an old
  `level=0–100` link still applies. Pure and tested.

- `quizBankInfo.ts` — what the Quiz screen's **Question bank** button (`components/QuizExamInfoButton.tsx`,
  on its cover) says about
  one exam's bank: how many questions a quiz can draw, where they came from (the exam's own past
  papers with their sittings and span, the body's published samples, questions moved here from
  another exam's paper, the vault's own), how many are kept off-syllabus, and the real paper's
  length and time per question or point from `quizTiming.ts`'s pace table — none for an exam
  with no pace on file. Pure and tested.

- `docs/sprints.md` — **Sprints** (roadmap L15; free): 90 seconds of one-step calculations done in
  the reader's head, the third card on Practice for an exam with skills (P and FM so far,
  `SPRINT_EXAMS` in `lib/sprintStore.ts`). `/practice/sprints` (`pages/Sprints.tsx`) is a card
  for each sprint under *What you should know first*, each learning objective and *All objectives*
  (Mixed); a card opens its skills against a five-second line and Start sprint. `/sprint?set=` (`pages/Sprint.tsx`, a session route)
  is one sprint and its results. The engine is `lib/sprint.ts`, the lists `data/sprintSkills.ts` and
  the draws `data/sprints/`: a skill is one formula of one concept page under that objective, its answer picked first, and
  `sprintSkills.test.ts` works each formula again from the figures shown. The clock counts
  answering time only. Five right keeps the daily streak; no points, XP or gems, and Today doesn't
  offer one. Times are localStorage only. Read before adding a skill.

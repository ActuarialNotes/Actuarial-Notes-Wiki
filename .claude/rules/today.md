---
paths:
  - "quiz/src/pages/Dashboard.tsx"
  - "quiz/src/components/today/**"
  - "quiz/src/components/RegistrationNudge.tsx"
  - "quiz/src/lib/{today,sessionDraw,sessionIntro,doneReveal,readingRoutes,readiness,examOutcome,analyticsSummary,analyticsInsights,performanceAnalytics,accuracyTrend,difficultyBreakdown,registrationNudge,syllabusObjectives}*"
  - "quiz/src/hooks/{useToday,useDayReadings,useDoneReveal,useAccuracyTrend,useReadinessDelta,useExamOutcomes,useDashboardAutostart}*"
  - "quiz/e2e/{today-*,dashboard-session,accuracy}.spec.ts"
---

# Today, its session, readiness and Analytics

- **Phase B, Today, is
  built** (its §8 lists what was decided while building it): the daily session is free and sized by
  time, Pro is the pacing, Analytics and the podcast.

- `todaySession.ts` — **Today's session** (`docs/redesign-spec.md` §4), the one card of work on
  Today (`pages/Dashboard.tsx`, `components/today/SessionCard.tsx`). A session is **sized by
  time**: the reader's length (10 / 25 / 45 / 120 minutes, one setting for every exam —
  `StoredLength`) at the exam's own pace is a budget of questions (`secondsPerQuestion`,
  `sessionBudget`; a paper paced by the point prices a question at its bank's average points, an
  exam with no pace uses a 5-minute default kept in the code), shared between **Fix mistakes**,
  **Learn** and **Review** by `splitSession` (a third to Fix, a third of the rest to Learn, the
  rest to Review; a floor of one each; unused shares to Review, Fix, Learn). A paid plan's Learn
  and Review are today's study plan, and its default length is **Today's plan** (`PLAN_LENGTH`):
  `planBudget` is the shortest session holding every concept the plan has today, offered first in
  the length sheet at its minutes (`sessionMinutes`); a shorter length takes the first of the
  plan, a longer one finishes it and goes on to the plan's next concepts and what is due for
  review (`SessionSupply.more`). **A length in minutes is a quiz of N questions**: the quiz covers every concept first and then adds more questions on the same concepts up to the count. **Today's plan is not padded** (2026-12-07): its quiz stops once every concept is covered, the misses counting for the concepts they are on, and the card's minutes and the plan row's question count are that draw's (`StoredSession.questions`, `SessionOption.questions`); the length sheet prints each row's questions and what they are (`questionsLine`, `countsSummary`). A free reader's are the next New concepts in syllabus order
  and the concepts closest to stepping down (`learnCandidates`, `reviewCandidates`). The session
  is **built once a day and kept in the browser** (`StoredSession`, by `hooks/useTodaySession.ts`)
  and read against the day (`readSession`): finished when everything has been got right, or tried and wrapped up. A concept is ticked when an answer today moved its level, or when its latest answer today, on a question crediting it, was right (`rightToday` in `lib/sessionDraw.ts`, over each answer's result kept per day by `appendTodayResults` in `lib/dailyProgressStore.ts`): a question answered again the same day moves no level, and without this a reader who got every question right was left with concepts open. **Everything answered right, or put right after a miss, always finishes the day** (`sessionCompletesVault.test.ts`, `e2e/today-completes.spec.ts`): Start pressed before the bank has loaded waits for it (without the bank the quiz held the misses alone), a miss in Fix mistakes is fixed when its latest answer today is right, without waiting for the account (`questionsRightToday`), a miss got right on the similar question queued after it counts as put right for today (`similarOf` in the quiz store, `withCorrections`), and a concept no question can ask is dropped from a kept session (`askableSession`). **Practice done before the session is built counts
  towards it** (an exam practised, then added), whichever concepts it was on (`SessionCredit`, `buildCreditedSession`). Start hands
  the misses and the concepts to the quiz builder (`storeSessionMistakes` with `concepts`), whose
  autostart launches one quiz. Also here: the week row (`weeksAround`: it scrolls a week at a time,
  from the first day studied to the exam date) and what the card shows for a day picked in it,
  under that day's date in place of "Today" (`planDayView`: a paid plan's concepts for a day
  ahead; `dayNote` / `dayPractice`: one sentence for any other day), and the plan's tick on the
  syllabus bar (`planTickPct`). Pure and tested; the flows are `e2e/dashboard-session.spec.ts`.
  **Ticks land**: back on Today after a quiz, a tick new since Today was last on screen plays once —
  the concept's mark pops in and its line is struck through, one after another (its step unfolds),
  then the card's check and today's circle in the week, each with the pencil `tick` cue
  (`lib/doneReveal.ts`, `hooks/useDoneReveal.ts`, `.done-reveal` in `index.css`; what was seen is kept
  per account, exam and day). The first time the whole session is done, the card's header draws no check:
  once the ticks land, Today plays `components/today/SessionCelebration.tsx` (confetti over the screen,
  the desk bell `complete`, a popup saying what the day got done — `finishedSummary`). It shows on the first frame because `useConceptMastery` opens on the
  browser's copy of mastery, which a quiz writes before the database, and keeps a local record newer
  than the database's (`preferNewer` in `lib/localMasteryStore.ts`); the week counts a quiz finished
  on this device today the same way. `e2e/today-ticks.spec.ts`.
  Which exam Today shows is the exam in focus (`hooks/useExamInFocus.ts`, `exam-focus.md` beside this file). **Syllabus and Analytics open as overlays on
  Today**, never as screens: `SyllabusOverlay` (`components/today/SyllabusPanel.tsx`: each learning
  objective's concepts as level squares, with the way to the exam's study guide) and
  `AnalyticsOverlay` (`components/today/AnalyticsScreen.tsx`, lazy, the drawing maths in
  `lib/todayAnalytics.ts`; Pro only; `/dashboard/analytics` redirects to Today and opens it). A
  square (`components/today/ConceptSquares.tsx`) names its concept when pointed at, with its figure
  above the name where it has one (`lib/conceptFigureIndex.ts`), and opens it in the concept popup.

- `sessionDraw.ts` / `sessionIntro.ts` — **Start's quiz and its intro** (`docs/redesign-spec.md` §4.3, "Starting
  the session"): `drawSessionQuiz` (`sessionDraw.ts`, small enough for Today's card to size the
  plan by) draws today's session as one quiz. A question covers only the concepts it gives a full
  point (`credited`, `lib/masteryCredit.ts` below) and not answered today, and a concept by a question that **mainly tests it** whenever one would, a side credit only when none does (`coverLinks`): the misses, one answered today covering nothing; the
  fewest questions covering the rest (`selectQuestionsForCoverage`, whose `onPick` reports each
  pick), reaching first for one never answered, then one answered before (the longest ago first),
  then one that covers nothing (`repeat`), then
  one answered today (`QuestionHistory` from `useQuestionAttempts` and the browser's record); and a top-up only for a
  length in minutes (`fill`). `planSessionQuiz` (`sessionIntro.ts`) names each question and
  returns the record the intro plays (the pool, each pick and what it covered first, the
  questions held back). One more rule: no question brings in a New concept outside today's
  Learn, unless nothing else is left. Start hands the ids to the builder (`SessionMistakes.quiz`), which launches them as
  they are. The intro is `components/today/SessionIntro.tsx` (lazy, one screen, about four seconds:
  the concepts and how many questions are on them, then each question picked dropping into the
  session, marked **New** or with what the reader did on it before (`questionSeen`, none for a
  signed-out reader), lighting up the concepts it covers, ending on "N questions · M min";
  Skip, a tap or Esc ends it; reduced motion shows its last frame). Pure and tested; the flows are in `e2e/dashboard-session.spec.ts`.

- `readingRoutes.ts` — **readings in the daily study plan** (`docs/study-plan-generation.md`,
  "Readings"): Today's card lists a **Read** step above the session's steps, the fewest readings
  that cover the day's Learn concepts. Derived, never scheduled: the plan engine, its cache, the
  email and the podcast don't know about it. `buildReadingRoutes` runs at build time
  (`virtual:reading-routes`, relative imports): a syllabus concept is tied to one of a reading's
  own `##` divisions when the resource page links it there, or when its fact check cites that
  reading's chapter; a reading the newest syllabus dropped is left out; a concept neither names
  has no reading. `dayReadings` is the greedy cover and `hooks/useDayReadings.ts` the lazy load,
  the ticks (localStorage, a division's key to the day ticked; a division ticked on an earlier
  day covers its concepts from then on) and `openReading`. Reading pays no XP, adds no minutes
  and is no part of Done. A resource page's link is a mention, not always where a concept is
  taught, which is the open content item (roadmap L30). Pure and tested;
  `e2e/today-readings.spec.ts`.

- `examOutcome.ts` — **How did the exam go?** (roadmap L18, D34): once an exam date the reader set
  has gone by (from the published results date where `examSittingDetails.ts` transcribes one, never
  a guessed one), Today shows one notice (`components/today/ExamOutcomeNotice.tsx`): Passed, Didn't
  pass, Didn't sit, Waiting for results (asked again in 14 days or on the results date) or Rather not
  say; no score. Once per exam and date (`outcomeToAsk`), kept in the browser and, for an account,
  in `exam_outcomes` (`hooks/useExamOutcomes.ts`; private rows, read only in aggregate). A pass
  offers Mark as passed; Didn't sit, the date question; Didn't pass, nothing more. Pure and tested.

- `docs/exam-readiness.md` — the **Exam Readiness Score**: syllabus coverage (each section at
  its exam weighting), the bands and the insight line. `computeExamReadiness` is the *one* readiness
  number — the exam-page card, the Dashboard radial, the exam grid and the readiness
  projection all call it. Read before changing `lib/readiness.ts` or any readiness readout.

- `readiness.ts` — exam-readiness scoring. `computeExamReadiness` is **the** readiness score
  (syllabus coverage, plus band, section breakdown and concept
  tally); every surface that prints the percentage calls it — Today's **Syllabus** tile and
  desktop panel (`components/today/`, where the number is labelled *Syllabus*: it is coverage, and
  "ready" read as a forecast), the exam grid and the readiness projection. The readiness wheel and
  the Exam Readiness popup were removed with the old Dashboard. The exam page prints it as the
  syllabus bar in its header, and each objective's own on its card (`lib/syllabusObjectives.ts`,
  the figures Today's Syllabus panel prints). `computeReadiness` is the
  weighted section score it is built from — an input, not a second number to display.

- `readinessDelta.ts` — the **movement arrow** beside that KPI: how far the score has moved
  *today*, green up / red down, absent when it hasn't moved. A mastery record carries no
  history, so yesterday's score can't be recomputed — this is the memory that makes the arrow
  possible (pure core here, `hooks/useReadinessDelta.ts` persists it to localStorage). The rule
  to keep: the day after a sighting baselines on **yesterday's last score**, so overnight decay
  shows as a red arrow, while a gap longer than a day starts flat rather than blaming today for
  a week of decay. The delta is measured between the *rounded* scores so it always agrees with
  the number on screen. See `docs/exam-readiness.md`.

- **Analytics' cards** are `OUTLINE_CARD` / `ROW_CARD` / `ListPanel`, never a hand-made outline. The
  headline's chart is `components/today/AnswersCard.tsx` over `chartBars`, counted from the same rows
  as the headline so the two agree. Today's tile keeps its dots (`AnswerMarks`).

- `analyticsSummary.ts` — the Analytics figures' helpers (`dailyColumns`, `formatMarks`, accuracy
  by difficulty) that Today's Analytics overlay draws through `lib/todayAnalytics.ts`. Pure and tested.

- `accuracyTrend.ts` / `difficultyBreakdown.ts` / `registrationNudge.ts` — three answers to one
  reader's review: the accuracy figures behind Today's **Analytics** tile and screen (via
  `hooks/useAccuracyTrend.ts` — one exam's `question_responses` over a 7 / 30 / 90-day span the
  reader picks, every figure covering that one span), a **Pro** feature: a free account's tile is
  locked and links to Upgrade, the old `/dashboard/analytics` address sends it there too, and none of its answers
  are fetched (Today passes `useAccuracyTrend` a null exam). Beside it, `lib/performanceAnalytics.ts`:
  **marks lost**, each syllabus section's misses weighed by its share of the paper (`sectionLeaks`),
  and **pace**, the median time a question or point took against `quizTiming.ts`'s allowance
  (`pacing`); a quiz's score **by difficulty** (`scoreByDifficulty`, `difficultyHeadline`), which
  no screen draws since the results were rebuilt (its one caller, `ConceptCoverageSection`, is
  unused; Today's Analytics screen reads only the module's `DIFFICULTY_LABEL`); and the
  **what to do about it**, `lib/analyticsInsights.ts` (pure and tested): the **one question** the
  overlay leads with, above the figures (`focusQuestion`, `components/today/FocusQuestion.tsx`;
  every Practice button in Analytics starts one question, never a set), the **Biggest win** it is drawn from
  (`biggestWin`: a section's marks lost shared among the concepts its misses were on; its misses
  also go first in Today's Fix mistakes, `winConcept` → `focusFirst` in `useTodaySession`), the
  questions *Missed more than once*, the slowest answers, and a section's **Learning Objectives**
  (`objectiveGroups`: the exam page's numbered lines, read through `ObjectiveLine.names`) — each
  opened in place of the main view by `components/today/AnalyticsViews.tsx`; and the
  **registration deadline nudge** (`components/RegistrationNudge.tsx`, lazy, on the quiz builder, drawn as a `Notice` — `components/ui/Notice.tsx`, the one shape of every inline banner, style guide §13.11): within 14 days of the deadline `registrationStatus` reads off the transcribed
  sittings tables, dismissed per sitting in localStorage; its **Dates and fees** opens the study guide's
  panel (`ExamSittingInfoDialog`) on the notice's sitting, without changing the reader's exam date. Pure and tested; flows in
  `e2e/accuracy.spec.ts`.

- **Today's cover** (style guide §14.6, `TODAY_COVER_ENABLED`, on): on a phone the top row and
  `DaysLeft` sit on the exam's `Cover` (`lib/examCover.ts` picks its design and hue), and every
  card, tile and notice on Today takes its surface from `components/today/todayLook.ts`: never
  `OUTLINE_*` or `FILLED_*` directly, or the screen is two looks with one flag state. With the
  cover the week has a card of its own, so the day's cards get no `week`.
  `e2e/today-cover.spec.ts` holds Start to the first screen.

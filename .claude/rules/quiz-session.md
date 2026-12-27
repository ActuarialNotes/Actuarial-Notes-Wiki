---
paths:
  - "quiz/src/pages/{Quiz,Review}.tsx"
  - "quiz/src/components/session/**"
  - "quiz/src/components/{QuestionCard,AnswerReference,AnswerOption,SampleChecklist,SelfGradeButtons,GradeSuggestion,GradePartsDialog,QuizResumeButton,ResumeDock,QuizTimer,PreQuizConcepts,ExplanationPanel}*"
  - "quiz/src/stores/quizStore*"
  - "quiz/src/stores/checklistStore.ts"
  - "quiz/src/lib/{session,quizResume,quizTiming,quizScore,revealMode,conceptMentions,quizConceptLinks,writtenAnswer,writtenGrades,writtenFeedback,numericCheck,essayChecklist,answerChecks,similarQuestion,gradeWords,levelUpCeremony}*"
  - "quiz/e2e/{quiz,quiz-resume,reveal,results-*,written-answers}.spec.ts"
  - "quiz/src/hooks/useAnswerChecks.ts"
  - "quiz/src/hooks/useConceptHighlight.ts"
  - "quiz/src/hooks/useSimilarQuestion.ts"
  - "quiz/src/hooks/useWrittenGrades.ts"
  - "quiz/src/lib/checklistKeys.ts"
---

# The quiz, its answers and its results

- **Phase C, the
  session, is built** (spec §5 and §8; style guide §13.6): `/quiz` and `/review` have no rail, no place bar
  and no app header (`isSessionRoute`). The question screen (`pages/Quiz.tsx`) has one row above
  the question: leave, the progress bar, the timer, and **More** (`components/session/`:
  `SessionProgress`, `SessionMoreMenu`, `AnswerFeedback`), with **Check** and then **Next** at the
  foot. `lib/sessionProgress.ts` is the bar, one segment per question; `lib/sessionSteps.ts`
  groups it Fix mistakes / Learn / Review when the quiz is today's session;
  `lib/similarQuestion.ts` picks **Try a similar one** after a miss (`hooks/useSimilarQuestion.ts`,
  the store's `queueQuestion`; no button when no other question exists); `lib/sessionResults.ts`
  is the results (`pages/Review.tsx`): the score, the bar (each segment opens its question),
  **Questions** — every question numbered in the order sat, on any score, with All / To fix /
  Correct chips that open on To fix (`questionsChips`, `questionsShown`), a row opening the question
  in a review popup with Previous / Next through that list (`stepReview`) — **Fix these N**,
  **Levelled up**, **Back to Today**; `lib/gradeWords.ts` is the words
  on a written part's grade buttons. Two decisions made with the maintainer: while answers are
  held to the end, no segment of the bar shows whether an answer was right; and the full-screen
  `ConceptLevelUpCeremony` plays for every concept that levelled up (`ceremonyMoves`; until
  2026-12-19 only for a first collection or Level 3), every move up also a row under Levelled up.

- `quizResume.ts` — **a quiz outlives its page**: the session lives in `stores/quizStore.ts`
  (including the timed quiz's clock, the unconfirmed answer and whether the pre-quiz concept
  list was read past), so a reader can leave `/quiz` mid-question — to look something up —
  and come back to the same question with their answers intact and the clock still running.
  The rules are here: what counts as *in progress* (started, not finished), and that opening
  `/quiz` **at the URL the session was started under** resumes it (the pill's Return, or the
  browser's Back) while any other URL starts a new quiz. `components/QuizResumeButton.tsx`,
  mounted once in `App`, is the **Return to quiz** pill on every other page — position,
  timer when timed — which opens a choice of **Return** or **Leave** (`leaveQuiz`, the same
  discard the quiz page's Quit does). **A reload keeps it too**: the session is written to
  localStorage as it changes (`savedSession` / `restoreSession`, the questions under their own key
  so an answer rewrites only the small record) and read back when the store is created, so a
  refresh lands on the same question with its answers, unconfirmed answer and clock. The quiz screen has no navigation of its own, so its
  leave dialog's **Come back later** is the way out that keeps the quiz open for the pill. It is still chrome in a page move (`paper-resume`) and
  rides above `--action-bar-height` / `--concept-split-height`, in the **resume dock**
  (`components/ResumeDock.tsx`) it shares with Quiz Battle's **Return to lobby** pill — a
  ready player's place in the battle queue outlives the lobby screen the same way
  (`lib/battleQueue.ts`, `stores/battleQueueStore.ts`, `e2e/battle.spec.ts`). One trap, commented in
  `Quiz.tsx`: after Quit resets the store the page is still mounted until the (deferred)
  route change lands, so the start effect is guarded or it would draw a phantom new quiz.
  Pure and tested; the flow is `e2e/quiz-resume.spec.ts`.

- `revealMode.ts` — **when the answers show**: `'during'` marks and explains each
  answer as soon as it's confirmed, `'end'` holds the lot back for /review. The quiz
  page has always read a `reveal` search param; this module is the reader's side of
  it — the *Show answers after each question* switch in the quiz setup popup
  (`components/practice/SetupSheet.tsx`, opened by any pill on Practice's quiz card; a Practice
  Exam's and a past paper's popups carry the same three switches), remembered per mode in localStorage. The defaults split (`DEFAULT_REVEAL`) because the two modes are for
  different things: a quiz is practice *with* feedback (`during`), a practice exam is
  a rehearsal of the sitting (`end`). Reveal is a *choice*, not a property of the
  mode — `Quiz.tsx` gates `showExplanation` on the choice alone, so a practice exam
  run for feedback reveals and a quiz run as a dry run doesn't. A launch surface that
  sets no `reveal` param gets the saved choice rather than a hardcoded `during`.
  With `'end'` the right-answer chime is silent too — it would give the verdict away
  (`docs/sound-design.md` rule 7). Pure and tested (the storage read/write wrap pure `revealFromStored` /
  `storedWithReveal`).

- `conceptMentions.ts` / `quizConceptLinks.ts` — **concepts in a question, tappable**: a concept
  the question is tagged with (`wiki_link`) and writes out in its stem or a part's ("the concept
  of materiality") is wrapped by a rehype plugin in a `button.concept-mention` carrying the study
  guide's `data-wikiref`; a tap opens it in `ConceptPopup` and the popup walks every mention on the
  card (`mentionWalk`, walk kind `question`), highlighting and scrolling each one through
  `hooks/useConceptHighlight.ts` — the hook `WikiArticle` uses for the same thing. Only words already
  on screen are marked. On by default for a quiz, off for a practice exam — the setup sheet's
  *Tap concepts to read them*, per mode, riding the URL as `links=1`/`links=0`. The quiz's **Question info**
  panel's concept rows open the same popup. Pure and tested.

- `quizTiming.ts` — **Timed** quizzes: the per-exam pace table (transcribed from each exam's
  `Guides/<exam page>/Format and pacing.md` — per question for the MC papers, per *point* for
  Exam 5), the set's time budget (`timeAllowanceSeconds`, null rather than invented for an
  exam with no pace), and the per-mode stored choice. The setup sheet's *Timed* switch sets
  `timed=1` (and the setup card's time estimate is this pace, `estimateSeconds` in `lib/quizSetup.ts`); `components/QuizTimer.tsx` counts down in the quiz header from the first
  question (not the pre-quiz concept list), goes amber in the last tenth and counts the
  overrun in red rather than ending the quiz. Pure and tested.

- `writtenAnswer.ts` — the **written parts** of a long-answer question (`answer === ''`: a CAS
  essay or calculation part the reader marks against the sample answer). `splitSampleAnswers`
  cuts a part's sample answer into the separate answers the examiners printed — `Alternatively:`,
  `Or:`, a lead-in such as `Alternatively, with phasing:`, `Sample Answer #1` and `Accepted Answer 2 — <title>` headings (the title kept) — so
  `components/AnswerReference.tsx` can draw each as its own card inside one *Sample answer*
  panel, with the examiner's report a card of its own. A bare `or`, and an alternative *inside*
  one section of a sectioned answer, split nothing: both are used within one answer as often as
  between two. `ungradedWrittenParts` is what makes Next (or Finish) on a question with written
  parts still ungraded open `components/GradePartsDialog.tsx`, which takes the grades right there
  (`components/SelfGradeButtons.tsx`, the one Full / Partial / None control, in green, amber and
  red, each button saying the points it gives) — only
  while answers are revealed as the quiz goes. The grades are recorded (`manualGrades`) and
  scored: `questionCredit` counts a self-graded written part like a keyed one (full, half, none),
  each part weighted by its points, leaves an ungraded one out, and gives a question with nothing
  graded no credit — never a free "correct"; the store's `effectiveIsCorrect` is that credit at 1.
  The results screen weights each question by its `points` too (`quizPoints` in `lib/quizScore.ts`).
  Pure and tested; the flow is in `e2e/quiz.spec.ts`.

- `numericCheck.ts` — the **suggested grade** for a written part's final figure
  (`docs/answer-checking.md`): the reader's last figure (`finalFigures`) against the part's
  `### Answer` line (`keyFigures`) or where each sample answer ends, read through markdown and
  LaTeX with labels — AY 2012, 36 months, `($000)` — left out (`parseNumbers`). Within 0.5% is a
  match (Full), within 3% close (Partial), else None against a key and nothing against
  a sample. `components/GradeSuggestion.tsx` says why, as `SelfGradeButtons`' `hint`, and the
  suggested button is outlined until the reader picks — it never grades for them. No model.
  `numericCheckVault.test.ts` holds every key to checking as a match against itself. Pure and tested.

- `essayChecklist.ts` — the **essay checklist** (roadmap L14, `docs/answer-checking.md` layer 2):
  an essay part's sample answer cut into points where its text already breaks — a top-level
  bullet or numbered item, a paragraph of prose — with headings, lead-ins, formulas and short
  labels left as text and the "Other acceptable …" paragraph a box that stands in for a point
  (`sampleChecklist`); a heading over candidates' responses ("Sample responses:", "Responses for
  Model 1") makes its list a **pool**, any one (or the heading's or stem's count) making the point.
  Where the examiner's report lists what full credit needed ("Candidates were expected to:", "Any
  two of the following received full credit:"), that list is the checklist instead (`reportRubric`,
  its boxes in the Examiner's report card, ticks under `RUBRIC` from `lib/checklistKeys.ts`). The reader ticks what their answer makes (`components/SampleChecklist.tsx`,
  inside `SampleAnswerCards`; ticks in `stores/checklistStore.ts`), and the ticks suggest Full
  credit or Partial against the sample the answer covers most of, as many points as the stem asks
  for (`askedFor`, `checklistSuggestion`). `essayChecklistVault.test.ts` holds every cut to keeping
  every word of the sample (and of a report used as the rubric). With `numericCheck.ts` it is one lazy chunk, `lib/answerChecks.ts`,
  fetched by `hooks/useAnswerChecks.ts` when a written part is locked in — keep both off the first
  page's bundle. Pure and tested.

- `writtenGrades.ts` / `writtenFeedback.ts` — **written-answer feedback across attempts** (Pro,
  Exams 5 to 9; `docs/answer-checking.md`, "Feedback across attempts"). `writtenGrades.ts` turns a
  quiz's `manualGrades` into `written_part_grades` rows (one per self-graded part, with the grade
  the checks suggested; written by `persistSessionToCloud` for quizzes, Fix mistakes, a question's
  page and the Tutor). Nothing read off the vault is stored: `writtenFeedback.ts` reads each part's
  kind, command word (`commandWord` in `lib/tutor/items.ts`) and examiners' lost-credit sentences
  (`lossPassages`) at draw time, for the **Written answers** section of Today's Analytics overlay
  (`components/today/WrittenAnswers.tsx`, `hooks/useWrittenGrades.ts`): points kept by kind and by
  command word over the span, and a group's lost parts with every attempt and the report's words.
  Pure and tested over the five banks; the flow is `e2e/written-answers.spec.ts`.

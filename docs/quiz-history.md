# Quiz history

**Pro.** Every quiz the reader has finished, listed with its score and time, and its results
screen opened again. Roadmap L35, asked for and built 2026-12-09. The design is the canvas
"Quiz history — design proposal" (four screens: the wide-screen table, the phone list, a past
quiz's results and the free reader's popup).

## Where it is

- **`/practice/history`** (`pages/QuizHistory.tsx`, lazy), a sheet over Practice like Past papers.
- **`/practice/history/<session id>`** (`pages/QuizHistoryResult.tsx`, lazy): one quiz's results.
- The ways in: a **Quiz history** row on the Quiz screen under Practice Exam and Past papers
  (`pages/Landing.tsx`), a row on You between League and Settings (`pages/You.tsx`), and *Go to*
  in the one search (`lib/appPages.ts`). Both rows are `components/practice/QuizHistoryEntry.tsx`.
- **Today** has a Quiz history card for the exam in focus, over the last 30 days
  (`components/today/QuizHistoryCard.tsx`, lazy, what it says is `todayHistory` in
  `lib/quizHistory.ts`): on a phone a tile under Syllabus and Analytics, the quiz count, the share
  of points kept and each quiz's score as a column, opening the history; on a wide screen a
  section of *Where you stand* under Analytics, the same figure and the last three quizzes, each
  opening its results. **Both open over Today**, as Analytics does, never by navigating
  (`components/today/QuizHistoryOverlay.tsx`, lazy): the history's own body
  (`QuizHistoryBody` in `pages/QuizHistory.tsx`, its filters kept by the overlay rather than the
  address) and a quiz's results in place over it (`PastQuizResults` in
  `pages/QuizHistoryResult.tsx`, `Review`'s `past` mode with `onLeave`: no reader of its own, the
  popup's foot), whose back arrow returns to the list. A free reader gets one locked row to `/upgrade?for=history`
  (`QuizHistoryLockedRow` in `components/today/TodayTiles.tsx`), and nothing is read for them.

## Who sees it

Pro, signed in. For anyone else the rows carry the Pro tag and open a popup
(`QuizHistoryProPopup`): **Upgrade to Pro**, or **Sign in** for a visitor, since the history is
kept with the account. Nothing is fetched for them (`useQuizHistory`'s `enabled`). A free reader
keeps today's `/review` as before. Decided with the maintainer: no free taste of the last few
quizzes.

**Upgrade** has a card for it, *Look Back at Every Quiz* (`history` in `lib/upgradeBenefits.ts`):
the popup's and the locked page's Upgrade to Pro open `/upgrade?for=history`, which leads with it
and the headline "Look back at every <exam> quiz you've taken." Its picture is a demo
(`HistoryArt` in `components/ProBenefitArt.tsx`, data `historyDemo` in `lib/proBenefitDemo.ts`):
four made-up quizzes told with the exam in focus's concepts, filtered by kind, and one opened on
its score, bar and To fix.

## The list

Top to bottom: the exam switch (the exam in focus, or All exams, which also names each row's
exam), the kind (All, Today's session, Quiz, Practice Exam) and the span (7, 30 or 90 days, or All
time, 30 by default). All three ride the address (`?exams=all&kind=quiz&span=90`, `filtersFrom` /
`filtersInto`). Then four figures for the rows shown (quizzes, questions, points kept, time) and
the score of each quiz as a column, oldest first. Then the rows: a table on a wide screen (when,
what, questions, score, time) and the same rows under the day each was finished on a phone. 24 at
a time, then Show more (`usePagedList`).

A row's score bar is drawn from its answers (`question_responses`, read for the rows on screen
only, `useHistoryStates`), so quizzes from before the migration have bars too.

## A quiz read back

`usePastResults` reads the session, its answers, its written-part grades and its level changes,
loads the bank (`loadParsedQuestions`) and `rebuildQuiz` puts them in the shape the results screen
draws. `Review.tsx` takes it as `past`: the same score, bar, counts, To fix (each opening the
question and its explanation), Fix these N, Levelled up and the folded right answers. Nothing of
the moment is played again: no level-up ceremony, streak, rewards, plan bonus, guest save prompt
or syllabus gain. The top row's way out is a back arrow to the history; the foot is **Back to Quiz
history**. Leaving a past quiz never clears the last quiz's `/review`.

A question since removed from the bank is left out and said so under the heading. Written parts
are read back with the grades the reader gave them (`written_part_grades.session_id`, keyed as the
quiz keyed them, `gradesFrom`).

## One question's attempts

**Free, signed in.** Question info has an **Attempts** row: folded, the latest attempt (a dot in the
answer colours, the day, the time it took); open, every attempt, newest first. It reads that one
question's `question_responses` when the panel opens (`hooks/useQuestionHistory.ts`), so answers
banked one at a time (`kind = 'review'`) count here although the list below leaves them out. In a
quiz, the answer just given leads the list once its result shows (`currentAttempt` in
`pages/Quiz.tsx`): it isn't saved until the quiz ends. Logic `lib/questionHistory.ts`, drawing
`components/QuestionHistoryRow.tsx`.

## What is listed

What `quiz_sessions` holds, less `kind = 'review'`: the answers the Tutor, a class or a question's
own page bank one at a time through `recordReviewAnswers` are not quizzes. Quiz Battle saves
nothing, so it is never in it. Decided with the maintainer: a quiz can't be deleted from the
history, since it feeds mastery and Analytics.

## The data (`supabase/migrations/20261209_quiz_history.sql`)

| Column | Written by | Why |
|---|---|---|
| `question_responses.position` | `persistSessionToCloud` | The served order; a quiz's rows share one `answered_at`. |
| `quiz_sessions.kind` | `sessionKind(mode, steps)`, or `review` | The list's kind, and leaving the one-at-a-time answers out. |
| `quiz_sessions.sitting` | `paperSitting` (a quiz launched with `year=`) | "Spring 2019 paper" on a whole paper's row. |
| `quiz_sessions.points_earned` / `points_possible` | `historyPoints` (`quizPoints`) | The score the results screen printed, without reading the bank. |
| `concept_level_events.session_id` | `insertLevelEvents` | Levelled up for a past quiz. |

Each insert is retried without the new columns when the database refuses one by name, as
`insertResponses` already did for `credit`, so the app can ship before the migration is applied.
Until it is: new quizzes are saved as before, and the history lists them by `mode`.

Rows from before the migration: listed by their `mode` (so a Tutor answer saved before then reads
as a quiz), scored by whole questions, in the order the database returns their answers, with no
Levelled up.

## Code

- `lib/quizHistory.ts`, pure and tested (`quizHistory.test.ts`): kinds, a row of the list, the
  filters, the summary, the words, and `rebuildQuiz`.
- `hooks/useQuizHistory.ts`: `useQuizHistory`, `useHistoryStates`, `usePastResults`.
- `stores/quizStore.ts`: `persistSessionToCloud` writes the columns above.
- `pages/Review.tsx`: `PastResultsView`, the `past` prop.
- Routing: `App.tsx`; `lib/places.ts` (no place bar under a past quiz); `lib/viewTransition.ts`.

# Sprints

Ninety seconds of one-step calculations, done in the reader's head, to build speed on the steps
that should be automatic: *v* from *d*, a coupon, a z-score, Var(X) from two moments. The third
card on Practice, for the exams that have skills. Free, signed in or not. Roadmap L15; the case
for fluency practice is `learning-review.md` §3.5.

Decided 2026-12-25: the calculations are done in the reader's head (no calculator), a sprint with
five right keeps the daily streak, and Today does not offer a sprint.

## What is built

Step 1: Exams P and FM, eight skills each, times kept in the browser. Not built:

- **Step 2:** Exam 5 and MAS-I skills, and an account table, so times follow a reader between devices.
- **Step 3:** sprints done on a calculator (TVM keys, the statistics worksheet).

## Where it is

| Piece | File |
|---|---|
| The skills and their draws | `quiz/src/data/sprintSkills.ts` |
| The engine: draw, marking, times, automatic | `quiz/src/lib/sprint.ts` |
| What the browser keeps, and which exams have skills | `quiz/src/lib/sprintStore.ts` (read in first paint, so it imports neither of the above) |
| Practice's card | `SprintsCard` in `pages/PracticeHome.tsx` |
| Sprints, `/practice/sprints` | `pages/Sprints.tsx` |
| One sprint and its results, `/sprint` | `pages/Sprint.tsx`, a session route (`isSessionRoute`) |

## Rules

- **A skill is one formula of one concept page, used once.** It is named as the page is, and the
  page must be on that exam's syllabus. The answer is picked first and the givens worked back from
  it, so it always comes out clean. At least 30 different sets of figures. `sprintSkills.test.ts`
  holds each skill to all of this and works its formula again from the figures shown. An id is
  never changed or reused: a reader's times are kept by it.
- **Skills on.** Until the reader chooses, those whose concept is at Level 1 or above; with fewer
  than two, all of them. A sprint never runs on fewer than two.
- **A right answer** shows a green popup over the keypad, **Correct** and the answer, for 1.5
  seconds (`RIGHT_POPUP_MS`). Next, or Enter, moves on sooner.
- **The formula** can be opened at any time. While answering, **Formula** puts it in the keypad's
  place, with the givens still on screen and the clock running, so looking it up costs the time it
  takes. From the green popup it adds the working and the concept's page, and the sprint waits for
  Next. A miss always shows it. A formula's right side is printed on its concept page
  (`sprintSkills.test.ts`); `where` says what its letters are.
- **The clock counts answering time.** It stops at every answer, and starts again with the next
  calculation. The
  calculation on screen when time runs out isn't counted. **No clock** is 15 calculations.
- **While answering, the skill isn't named**, since the name gives the formula away; a reader who wants it opens Formula.
- **The draw.** Never one skill twice running. A skill that isn't automatic is three times as
  likely as one that is. A missed skill is back by the third calculation after the miss, with new
  figures.
- **A skill's time** is the middle of its last five right answers. It is **automatic** when its
  last five answers are all right and that time is 5 seconds or less.
- **The start screen** is the count that are automatic, one line, and the skills that have a time,
  slowest first. A skill with none yet is only behind the skills button, so a first visit has no list.
- **The best** is the most right in one timed sprint. A sprint with no clock leaves it alone.
- **What it pays.** Five or more right in a finished sprint keeps the day's streak, through
  `recordStreakActivity`; the results play the streak popup themselves, since the marker it reads
  would otherwise wait for the next quiz's results. No points on a concept, no XP, no gems: one
  step of arithmetic isn't evidence of a level. Today's week row is made from quizzes, so a day
  kept only by a sprint is not marked there.
- **Resetting progress** in Settings clears an exam's sprints too.

## Is it working?

`sprint_finished` (`exam`, `clock`, `right`, `answered`, `skills`, `automatic`). The measure is
whether time per question falls in quizzes on the same concepts, not whether sprint times fall:
those improve with any practice. If quiz time doesn't move, remove Sprints.

Tests: `lib/sprint.test.ts`, `data/sprintSkills.test.ts`, `e2e/sprint.spec.ts`.

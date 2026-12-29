# Sprints

Ninety seconds of one-step calculations, done in the reader's head, to build speed on the steps
that should be automatic: *v* from *d*, a coupon, a z-score, Var(X) from two moments. The third
card on Practice, for the exams that have skills. Free, signed in or not. Roadmap L15; the case
for fluency practice is `learning-review.md` §3.5.

Decided 2026-12-25: the calculations are done in the reader's head (no calculator), a sprint with
five right keeps the daily streak, and Today does not offer a sprint.

## What is built

Step 1: Exams P and FM, times kept in the browser. Since 2026-12-28 each exam's calculations are
divided into sprints, one card each: under **What you should know first** (Basic maths, Powers and
logs, and the calculus the exam uses), under each learning objective of its syllabus, and one
**Mixed** sprint on every objective. Not built:

- **Step 2:** Exam 5 and MAS-I skills, and an account table, so times follow a reader between devices.
- **Step 3:** sprints done on a calculator (TVM keys, the statistics worksheet).

## Where it is

| Piece | File |
|---|---|
| What a skill and a sprint are, and each exam's list | `quiz/src/data/sprintSkills.ts` |
| The skills and their draws | `quiz/src/data/sprints/`: `examP.ts`, `examFM.ts`, and `foundations.ts` for what to know first |
| The engine: draw, marking, times, automatic | `quiz/src/lib/sprint.ts` |
| What the browser keeps, and which exams have skills | `quiz/src/lib/sprintStore.ts` (read in first paint, so it imports neither of the above) |
| Practice's card | `SprintsCard` in `pages/PracticeHome.tsx` |
| Sprints, `/practice/sprints` | `pages/Sprints.tsx`, `components/sprint/SprintCard.tsx` |
| One sprint and its results, `/sprint?topic=…&set=…` | `pages/Sprint.tsx`, a session route (`isSessionRoute`) |

## Rules

- **A sprint is three or more skills on one learning objective**, headed as the syllabus page heads
  it, and every objective has one. Its id is in the address and keeps its best, so it is never
  changed or reused. An address with no `set`, or an unknown one, opens Mixed.
- **What you should know first** is chosen for the exam. Exam P has Derivatives, and Integrals and
  series, since its syllabus assumes calculus; Exam FM has one Calculus sprint, on what a varying
  force of interest, continuous payments and perpetuities use. A skill two exams share has one id,
  but its times are kept for each exam. These are left out of Mixed.
- **The Sprints screen has no subtitle.** What a sprint is, and what automatic means, are in the popup
  its info button opens (`components/sprint/SprintsInfoButton.tsx`; the maintainer's request, 2026-12-29).
- **The card** shows the sprint's name and how many of its formulas are automatic, and no formula
  (the maintainer's request, 2026-12-29), on a wash of its objective's
  own colour (`--sprint-1` to `--sprint-5`, `--sprint-0` for a sprint on no one objective). The
  colour is identity only, clear of the answers' green, red and amber, and is on nothing else. A
  card opens the sprint's popup: each skill's formula and time, the clock and Start sprint.
- **A skill is one formula of one concept page, used once.** The page must be under that objective
  on that exam's syllabus. Arithmetic, powers and logs have no page, so those skills name none. The answer is picked first and the givens worked back from
  it, so it always comes out clean. At least 30 different sets of figures. `sprintSkills.test.ts`
  holds each skill to all of this and works its formula again from the figures shown. An id is
  never changed or reused: a reader's times are kept by it.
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
- **The best** is the most right in one timed run, kept for each sprint. The one best an exam had
  before 2026-12-28 is read as Mixed's. A sprint with no clock leaves it alone.
- **What it pays.** Five or more right in a finished sprint keeps the day's streak, through
  `recordStreakActivity`; the results play the streak popup themselves, since the marker it reads
  would otherwise wait for the next quiz's results. No points on a concept, no XP, no gems: one
  step of arithmetic isn't evidence of a level. Today's week row is made from quizzes, so a day
  kept only by a sprint is not marked there.
- **Resetting progress** in Settings clears an exam's sprints too.

## Is it working?

`sprint_finished` (`exam`, `sprint`, `clock`, `right`, `answered`, `skills`, `automatic`). The measure is
whether time per question falls in quizzes on the same concepts, not whether sprint times fall:
those improve with any practice. If quiz time doesn't move, remove Sprints.

Tests: `lib/sprint.test.ts`, `data/sprintSkills.test.ts`, `e2e/sprint.spec.ts`.

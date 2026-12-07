# The Exam FM journey, simulated: a review of the study plan

_2026-12-03. A simulated learner taken from the day they add Exam FM to the morning of the sitting,
through the code the app runs. The simulation is `quiz/src/lib/examJourney.sim.test.ts` (it was
`fmJourney.sim.test.ts` until the Exam 5 run generalised it, `docs/study-plan-exam5-journey.md`);
re-run it with `cd quiz && EXAM_JOURNEY=fm npx vitest run src/lib/examJourney.sim.test.ts` (it writes
a JSON report to `EXAM_JOURNEY_OUT`, default the OS temp dir). A quiz now takes the exam's own pace
in simulated time rather than 4 minutes a question, which moves scenarios C, H and I slightly; the
rest reproduce exactly. Without `EXAM_JOURNEY` it is skipped, so CI doesn't
run it._

## 1. Verdict

The plan is **correct**: it never books a session the mastery ladder refuses, never books past its
deadlines, keeps vacation days free, and every learner who does the work is at Level 3 on all 91
FM concepts by the ready date. The existing suites (`studyPlan.test.ts`,
`studyPlanInvariants.test.ts`, `todaySession.test.ts`, `sessionIntro.test.ts`, 664 tests) pass, and
this simulation found no bug in what they cover.

The plan is **not doing the job it was designed for on Exam FM**. Three findings, in order of how
much they matter:

1. **The question bank, not the plan, decides the pace.** An FM question is tagged with five
   concepts on average, and a correct answer advances every one of them. A learner who answers one
   to five questions a day reaches Level 3 on 82 of 91 concepts *before* the day the plan meant to
   introduce them (median 30 days early) and is at **100% syllabus readiness after 216 answers**,
   on 6 Feb, seven weeks before the ready date. The plan then sits in review mode for the last 53
   days. (§4.1)
2. **"On track" until three days before the ready date.** A struggling learner was 15 points or
   more under the plan's own expected line on 17 days, and the plan said **On track** on every one
   of them. **Behind** first appeared on 22 March, three days before the ready date. (§4.2)
3. **"Today's plan" has no ceiling.** For the same learner the plan-length session grew to 75–105
   minutes in the last ten days (14 concepts and 7 misses in one day), from a median of 30. (§4.3)

Smaller findings are in §4.4.

## 2. What was simulated

Each simulated day runs the same steps, with the same functions, as the app:

| Step | In the app | In the simulation |
|---|---|---|
| Morning plan | `useStudyPlan` → `generateStudyPlan` | `generateStudyPlan`, real FM syllabus, current records |
| Today's session | `useTodaySession`: supply, `planBudget`, `buildSession` | The hook's supply logic, copied, then `planBudget` / `buildSession` |
| Misses | `useRecentMistakes` → `buildRecentMistakes` | `buildRecentMistakes` over the simulated responses |
| Start | `planSessionQuiz` over the exam's bank | `planSessionQuiz` over the real FM bank (460 questions) |
| Answers → levels | `quizStore`: one event per tagged concept (`slugForLink`), `applyAnswer` at the quiz's end | Same |
| The card | `readSession`, `sessionRemaining` | Same; Start pressed again while the card isn't done |
| Readiness | `computeExamReadiness` | Same, each evening |

**Learner models.** The chance of a right answer depends on the weakest syllabus concept the
question tests, at its level before the quiz:

| Learner | New | Forgotten | Level 1 | Level 2 | Level 3 | Skips a day | Starts a day |
|---|---|---|---|---|---|---|---|
| Perfect | 100% | 100% | 100% | 100% | 100% | never | up to 3 |
| Realistic | 55% | 60% | 70% | 80% | 88% | 8% | up to 2 |
| Struggling | 40% | 45% | 55% | 65% | 75% | 15% | 1 |

**The journey.** Starts today, 2026-12-03. FM's current window opens today, so a candidate starting
now sits **1 April 2027** (CBT window 1–12 April, `data/examSittings.ts`), with *1 week before* as
the ready date (25 March): a 112-day runway. Scenario F takes the **4 February** sitting instead.

| | Scenario |
|---|---|
| A | Perfect, Pro, April, Today's plan length |
| B | Realistic, Pro, April, Today's plan length |
| C | Realistic, Pro, April, fixed 25 minutes |
| D | Realistic, Pro, April, weekends off and 26 Dec–1 Jan away |
| E | Realistic, Pro, April, heaviest topics first |
| F | Realistic, Pro, February sitting (9 weeks), ready the day before |
| G | Struggling, Pro, April, Today's plan length |
| H | Realistic, free (no plan), 25 minutes |
| I | Perfect, free, 25 minutes |

**What it does not model.** Reading (the Read step, the concept pages) and the learner getting
better from it; the Tutor, flashcards, other exams; a plan regenerated mid-day (config changes,
Refresh plan); the server cache. A learner answers every question in a quiz. All three learner
models are invented figures, chosen to span the range, not measured from readers.

## 3. Results

### 3.1 The inputs

- **Syllabus**: 91 concepts in five topics (Time Value of Money 26, Annuities 24, Loans 15, Bonds 18,
  General Cash Flows 22).
- **Bank**: 460 questions on the syllabus after off-syllabus and critically flagged ones are left
  out. **Every one of the 91 concepts has at least one question**, so nothing the plan books is
  unaskable, and no syllabus link is aliased in a way the session's name matching misses. Six
  concepts have fewer than three questions: Current Value (1), Arithmetic Progression (1), Call
  Premium (1), Inflation (2), Number of Periods (2), Amortization Schedule (2).
- **Tags per question**: 2 (8 questions), 3 (85), 4 (107), 5 (76), 6 (71), 7 (38), 8 (58), 9 (16),
  10 (1). Median five.
- **Tags that aren't on the syllabus**: 11 concept pages the bank tags but FM's exam page doesn't
  link as a concept, on 188 question tags in all: Loan Amortization (68), Increasing Annuity (38),
  Bond Amortization (19), Spot Rates and Forward Rates (15), Geometric Increasing Perpetuity (13),
  Deferred Annuity (10), Time Value of Money (10), Nominal Discount Rate (6), Simple vs Compound
  Interest (4), Premium (4), Discount (1). Answers on them write mastery records that no FM plan,
  session or readiness score reads.

### 3.2 Outcomes

| | Answers | Days studied | Minutes (budgeted) | All Level 3 on | Answers by then | Readiness on ready date | Not Level 3 on ready date |
|---|---|---|---|---|---|---|---|
| A Perfect, Pro | 481 | 119 | 2,405 | 6 Feb | 216 | 100% | 0 |
| B Realistic, Pro | 584 | 108 | 2,505 | 13 Feb | 363 | 100% | 0 |
| C Realistic, 25 min | 636 | 109 | 2,725 | 14 Feb | 402 | 100% | 0 |
| D Weekends off + away | 472 | 73 | 2,005 | 15 Mar | 405 | 100% | 0 |
| E Heaviest first | 573 | 105 | 2,505 | 13 Feb | 352 | 100% | 0 |
| F February sitting | 422 | 59 | 1,720 | 31 Jan | 407 | 100% | 0 |
| G Struggling, Pro | 706 | 100 | 3,535 | never | | 98% | 3 |
| H Realistic, free | 636 | 113 | 2,825 | 6 Feb | 363 | 100% | 0 |
| I Perfect, free | 595 | 119 | 2,975 | 29 Jan | 290 | 100% | 0 |

G's three: Current Value (Level 2), Bonds (Forgotten), 1st-Order Macaulay Approximation (Level 2).

### 3.3 Pacing and status

| | On track | Ahead | Behind | Review mode | Target passed | Session minutes, median / 90th pct / max | Days not finished |
|---|---|---|---|---|---|---|---|
| A | 12 | 54 | 0 | 53 | 0 | 20 / 25 / 25 | 0 of 119 |
| B | 15 | 65 | 0 | 39 | 0 | 25 / 30 / 35 | 21 of 108 |
| C | 16 | 60 | 0 | 39 | 4 | 25 / 25 / 25 | 25 of 109 |
| D | 92 | 11 | 0 | 16 | 0 | 30 / 40 / 50 | 16 of 73 |
| E | 11 | 65 | 0 | 41 | 2 | 25 / 30 / 35 | 17 of 105 |
| F | 33 | 27 | 0 | 3 | 0 | 30 / 45 / 50 | 21 of 59 |
| G | 109 | 0 | 3 | 0 | 7 | 30 / 60 / 105 | 84 of 100 |

A day "not finished" is one where the card wasn't Done after the learner's last Start: a concept was
answered wrong, or a miss wasn't fixed.

### 3.4 What held

- **No refused session.** The perfect learner met every plan target on every day (0 missed
  targets in A). What the plan books, the ladder allows.
- **Every runway finished.** All Pro learners but the struggling one were at Level 3 everywhere
  by the ready date, including the 9-week runway (F) and the learner with weekends off and a week
  away (D). The plan carried D's lost days by raising the load (sessions to 50 minutes on the days
  after a break) rather than giving up.
- **Vacation days stayed free**, and the free reader (H, I) and the Pro reader reached the same
  place.
- **Misses come back.** For the realistic learners Fix mistakes never had more than 4 to 7 misses
  waiting (B, C, E: 4; D: 5; F: 7), so misses were being cleared as they came.
- **Introductions were never over the cap**: at most 5 New concepts booked on a day in every
  scenario.

## 4. Findings

### 4.1 The bank decides the pace, and Level 3 comes too easily

**What happens.** `stores/quizStore.ts` (`upsertMasteryFromResponses`) records an answer against
every concept the question is tagged with. FM's questions carry five tags on average, so one
question answered right moves about five concepts up a rung, and three right answers on three days
put each of them at Level 3. The plan paces introductions at about one a day (91 concepts over 108
introduction days) and is regenerated each morning from the records, so it never disagrees with
what happened; it just finds, each morning, that most of what it meant to teach next is already
learned.

In scenario A:

- 85 of 91 concepts reached Level 1, and **82 reached Level 3, before their planned introduction
  date** (the day-one plan's), a median of 30 days early. Redington Immunization was planned for
  17 March and was at Level 3 on 29 January.
- 10 concepts were never on a plan's list at all; they were learned entirely as a question's
  second-to-fifth tag.
- 28 concepts were at Level 3 two weeks in, from 1–3 questions a day.
- All 91 were at Level 3 after **216 answers** and about 15 minutes a day, on 6 February.
- From 7 February the plan was in review mode for **53 days**: five of the oldest concepts a
  day, 25 minutes, and readiness pinned at 100%.

The free reader (H, I) ends in the same place on the same dates, so for FM the Pro plan's pacing
adds little a reader can see.

**Why it matters.** Readiness 100% after 216 questions is not a claim a candidate should be shown
seven weeks before the exam; the SOA's own pace is 30 questions in 2.5 hours. A concept that
reached Level 3 because it was the third tag on three calculations has not been practised in the
sense the ladder's documentation means. The plan's careful pacing, spacing and decay windows are
real, but on this bank they schedule very little: the bank's tags schedule the rest.

**This is a mastery and bank issue more than a scheduler one**, and the scheduler is right to
follow the records. The options, from smallest to largest:

1. **Advance only the concepts a quiz was drawn for.** A question's other tags still count as an
   attempt (and still refresh `last_attempted_at`), but only a concept that was on the quiz's
   list (Today's Learn and Review, a concept's Practice, a chosen topic) climbs. This keeps the
   plan the one that introduces concepts and stops a New concept reaching Level 1 off-plan, which
   `planSessionQuiz`'s held-back rule already tries to do for the draw.
2. **Count a concept's primary tag only.** Treat `wiki_link[0]` as the question's subject and the
   rest as related. Simple, but it relies on tag order, which the bank doesn't promise today
   (`scripts/update_wiki_links.py` would have to).
3. **Weight by tags.** A question with *k* tags gives each 1/*k* of a correct answer, with Level 2
   and 3 needing a whole number. More faithful, and a larger change to `lib/mastery.ts`, its
   docs and every surface that explains the ladder.
4. **Re-tag the bank** to fewer, primary concepts. A content campaign, and it only helps FM.

Option 1 is the recommendation: one change in `quizStore`, no change to the ladder's rules, and the
plan's own design (introduce on day D, review on D+1 and D+3) becomes what actually happens. It
needs the maintainer's decision, since it changes what every quiz outside the plan does to levels.
After it, re-run this simulation: the perfect learner should reach Level 3 everywhere close to the
ready date, not seven weeks early.

### 4.2 "On track" is measured on the wrong thing

**What happens.** `generateStudyPlan` reports **Behind** only when the remaining concepts can't be
fitted at five introductions a day, or a session lands after the last study day. Because the plan
is rebuilt each morning over the days left, a learner who falls behind is simply given a heavier
plan, and that always fits until the last few days.

In scenario G the plan's own line (`planTickPct`, the straight line from 0% on the first day to
100% on the ready date, the same one the syllabus bar ticks) was 15 points or more above the
learner's readiness on 17 days from 15 February (66% expected, 49% actual). The status on every one
of those days was **On track**. **Behind** first showed on 22 March, three days before the ready
date, when nothing could be done about it.

The reverse also holds: the **Ahead** status compares mastered concepts with the same line, so it
does say something, but Behind and Ahead are measured against different things.

**Recommendation.** Report Behind on the same measure as Ahead: mastered fraction (or readiness)
more than 15 points under the line, once a week into the plan, as well as the current "can't fit"
rule. The scheduler doesn't change; only the status does. `studyPlanInvariants.test.ts`'s rule "a
plan booked on or after its ready date says Behind" keeps holding.

### 4.3 Today's plan length has no ceiling

**What happens.** With **Today's plan** as the length (the default for Pro), the session is as long
as the plan's concepts for the day plus Fix's share (`planBudget`). For the struggling learner:

| Day | Status | Plan concepts (Learn / Review) | Fix (of waiting) | Minutes |
|---|---|---|---|---|
| 17 Mar | On track | 10 (3 / 7) | 5 of 7 | 75 |
| 21 Mar | On track | 14 (3 / 11) | 7 of 8 | 105 |
| 22 Mar | Behind | 12 (1 / 11) | 6 of 15 | 90 |
| 23 Mar | Behind | 12 (2 / 10) | 6 of 13 | 90 |
| 24 Mar | Behind | 11 (0 / 11) | 5 of 12 | 80 |

The struggling learner, who started Today once a day, finished the card on 16 of 100 days.

**Recommendation.** This follows from 4.2: by the time the plan needs 105 minutes it is already
behind, and saying so a month earlier is the fix that helps. Beyond that, two smaller options for
the maintainer: show the plan's minutes beside the reader's usual length when it is more than
double it, or cap the plan length and let the rest wait for tomorrow, as a fixed length already
does (scenario C never ran over 25 minutes and finished in the same place as B).

### 4.4 Smaller findings

1. **Tags the syllabus doesn't name (content).** The 11 concept pages in §3.1, on 188 question
   tags, are read by no FM plan or score. Loan Amortization (68 questions) and Increasing Annuity
   (38) are the large ones; the exam page links Amortization Schedule and Amortization, not Loan
   Amortization. Either the exam page should name them (if they are syllabus concepts) or the
   tags should use the syllabus's names (`scripts/update_wiki_links.py`). Content-plan item.
2. **Thin concepts.** Current Value, Arithmetic Progression and Call Premium have one question
   each, Inflation, Number of Periods and Amortization Schedule two. A Level 3 on them is the same
   question answered on three days. Current Value was one of the three concepts the struggling
   learner never got to Level 3. Candidates for the question-writer skill.
3. **A day with nothing planned still gets 25 minutes.** On a study day with no booking (the even
   pace leaves some; B on 17 and 21 March), Today's plan has nothing to size the session by, so it
   falls back to 25 minutes drawn from the plan's next concepts (`unsized`). Reasonable, but the
   length sheet's row is labelled Today's plan while it holds none of it.
4. **Right answers the ladder can't use.** A concept already advanced today stays put on a second
   right answer (the one-level-a-day rule). Because each question carries five tags, this happened to
   84 concept-answers in A and 420 in G. Not wrong, but it is one more effect of 4.1: much of a quiz's
   evidence is spent on concepts that can't move.
5. **The week after the ready date** reads *Target passed* (C, E, G) or review mode (A, B). For
   the learner who is ready, review mode with five concepts a day is right; for the one who isn't,
   Target passed falls back to the exam date, as documented.

## 5. Recommendations, in order

| # | Change | Where | Decision |
|---|---|---|---|
| 1 | Advance only the concepts a quiz was drawn for; other tags count as attempts | `stores/quizStore.ts`, `docs/concept-learning-progression.md` | Maintainer: it changes what every quiz does to levels |
| 2 | Behind when progress is 15+ points under the plan's line | `lib/studyPlan.ts` (status only), `docs/study-plan-generation.md` | Can be built with that default |
| 3 | Bring the 11 off-syllabus tags onto FM's syllabus names | `questions/exam-fm`, `Exam FM-2 (SOA).md` | Content plan |
| 4 | Write questions for the six thin concepts | `questions/exam-fm` (question-writer skill) | Content plan |
| 5 | Warn when Today's plan runs far over the reader's usual length, or cap it | `lib/todaySession.ts`, `components/today/` | Maintainer |

After 1 or 2, re-run the simulation. The useful checks are: the perfect learner's first all-Level 3
day (now 6 Feb; it should be near 25 Mar), the share of concepts at Level 3 before their planned
introduction (now 82 of 91; it should be near zero), and the struggling learner's first Behind
(now 22 Mar; it should be mid-February).

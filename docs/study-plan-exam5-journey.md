# The Exam 5 journey, simulated: a second review of the study plan

_2026-12-07. The Exam FM review (`docs/study-plan-fm-journey.md`, roadmap L32) run again for CAS
Exam 5, to find what the FM run could not show. The simulation is
`quiz/src/lib/examJourney.sim.test.ts`, the FM one made to take either exam; re-run it with
`cd quiz && EXAM_JOURNEY=5 npx vitest run src/lib/examJourney.sim.test.ts` (JSON report to
`EXAM_JOURNEY_OUT`, default the OS temp dir). It is skipped without `EXAM_JOURNEY`. Run one exam at a
time: two at once ran out of memory in a cloud session._

## 1. Verdict

FM's three findings hold on Exam 5: the bank's tags outpace the plan, **On track** is shown long
after the learner has fallen behind, and **Today's plan** has no ceiling. Exam 5 adds three
findings that FM could not show, because every FM question is multiple choice and every FM
syllabus concept has a question. The first two are the most serious findings of either run.

1. **A written question counts only with full credit on every part.** A part graded Partial makes
   the whole question wrong for every concept it is tagged with. A realistic learner, right on 55%
   to 88% of parts, got full credit on 28% of questions. Their readiness on the ready date was
   **29%**, against 100% on FM with the same learner model. Counting half credit or more as right
   (a counterfactual, scenario J) took the same learner to 99%. (§4.1)
2. **A syllabus concept no question tests stalls the plan and blocks the card.** Exam 5's page
   links *Insurer* and *Risk* in the prose above objective B's numbered lines. The app's syllabus
   parser counts them as concepts; the publication gate (G6) counts only numbered lines, so it
   passes. The plan books *Insurer* as the day's one new concept on 23 January and, because it can
   never be answered, books it again every day for 80 days. Nothing else is introduced while it
   holds the slot, so the reserving half of the syllabus (chain ladder, Bornhuetter-Ferguson,
   Cape Cod, Benktander) is pushed into the last two weeks. The card can never read **Done** on
   those days, even for a learner who gets everything right. (§4.2)
3. **Today's plan runs to hours.** Exam 5 is paced by the point (240 minutes for 55 points), so a
   question is about 10 minutes. The realistic learner's plan-length session had a median of 130
   minutes and reached 530; the perfect learner's median was 40. (§4.3)

## 2. What was simulated

The same day as the FM run (plan, session supply, `planBudget` / `buildSession`, misses,
`planSessionQuiz`, mastery written per tag, `readSession`, readiness each evening), with three
changes to the simulation, none to the app:

- **Written parts are graded.** A question's credit is worked out as `questionCredit` does: each
  part is Full with the learner's chance (by the weakest syllabus concept the question tests, as
  before), otherwise Partial or None at even odds, weighted by points. The question is right when
  credit is 1 (`effectiveIsCorrect`), or, in the counterfactual scenarios, when it is at least 0.5.
- **Questions are sized at the exam's pace**: Exam 5's per-point pace at the bank's average of
  2.25 points, about 9.8 minutes a question, as `useTodaySession` does. Simulated quizzes take that
  long.
- **The scenarios** use Exam 5's next window, 13–20 April 2027 (`data/examSittings.ts`), from
  7 December 2026, ready one week before (6 April): 127 days.

| | Scenario |
|---|---|
| A | Perfect, Pro, April, Today's plan length |
| B | Realistic, Pro, April, Today's plan length |
| C | Realistic, Pro, April, fixed 45 minutes |
| D | Realistic, Pro, April, weekends off and 26 Dec–1 Jan away |
| E | Realistic, Pro, April, heaviest topics first |
| F | Realistic, Pro, October 2027 sitting (10 months) |
| G | Struggling, Pro, April, Today's plan length |
| H | Realistic, free, 25 minutes |
| I | Perfect, free, 25 minutes |
| J | As B, half credit counts (counterfactual) |
| K | As G, half credit counts (counterfactual) |

The learner models are FM's (§2 of the FM review), applied per part. Not modelled: reading,
the Tutor (which covers Exam 5), the essay checklist and suggested grades, a reader who grades
generously.

## 3. Results

### 3.1 The inputs

- **Syllabus**: 138 concepts as the app reads them, two sections of equal weight (A. Ratemaking
  80, B. Reserving 76; 18 in both). The gate reads 136.
- **Bank**: 357 questions, all served. 351 are written (`multi-part`); 6 are multiple choice.
  Parts per question: 1 (97), 2 (111), 3 (104), 4 (39), 5 (6). Average 2.25 points.
- **Tags per question**: mean 4.7, median 5, as dense as FM's.
- **Concepts with no question**: *Insurer* and *Risk*, both linked only in objective B's lead
  sentence ("…for both [[Insurer|insurance entities]] and … that retain [[Risk|risk]]").
- **Thin concepts** (one or two questions): 24, among them Close Year, Data Quality, Linear Trend,
  Underwriting Year, Types of Insurance, Claims Coding Changes, Tort Litigation, Reinsurance
  Recovery, Roll Forward Analysis, Reserve Communication and Regulatory Reporting (one each).
- **Tags the syllabus doesn't name**: 38 concept pages on 125 question tags, led by Development
  Factor (31), Trend (16), Adverse Selection (9), Full Credibility Standard (7), Workers
  Compensation Insurance (6), Deductible (6) and Coinsurance (5).

### 3.2 Outcomes

| | Answers | Right | Partial credit | Days | Minutes | Readiness on ready date | Not Level 3 |
|---|---|---|---|---|---|---|---|
| A Perfect, Pro | 514 | 100% | 0 | 127 | 5,440 | 99% | 2 (Insurer, Risk) |
| B Realistic, Pro | 3,182 | 28% | 2,178 | 117 | 21,520 | 29% | 120 |
| C Realistic, 45 min | 892 | 26% | 624 | 113 | 5,085 | 24% | 111 |
| D Weekends off + away | 2,676 | 29% | 1,794 | 80 | 18,100 | 25% | 120 |
| E Heaviest first | identical to B | | | | | | |
| F October sitting | 4,581 | 28% | 3,131 | 286 | 30,065 | 34% | 105 |
| G Struggling, Pro | 1,704 | 21% | 1,185 | 103 | 16,935 | 6% | 135 |
| H Realistic, free | 605 | 21% | 463 | 114 | 2,850 | 22% | 129 |
| I Perfect, free | 381 | 100% | 0 | 127 | 3,175 | 55% | 82 |
| J As B, half credit counts | 630 | 85% | 252 | 115 | 5,960 | 99% | 2 |
| K As G, half credit counts | 716 | 79% | 389 | 112 | 7,270 | 99% | 2 |

"Right" is the share of questions the quiz store records as correct.

### 3.3 Pacing and status

| | On track | Ahead | Behind | First Behind | Days 15+ points under the line, shown On track | Session minutes, median / 90th / max | Days not finished |
|---|---|---|---|---|---|---|---|
| A | 56 | 60 | 4 | 2 Apr | 0 | 40 / 70 / 130 | 80 of 127 |
| B | 97 | 0 | 23 | 14 Mar | 57 (from 8 Jan) | 130 / 365 / 530 | 116 of 117 |
| C | 96 | 0 | 24 | 13 Mar | 60 | 45 / 45 / 45 | 104 of 113 |
| D | 89 | 0 | 31 | 6 Mar | 53 | 190 / 395 / 510 | 79 of 80 |
| F | 286 | 0 | 22 | 19 Sep | 178 (from 17 Mar) | 70 / 265 / 485 | 263 of 286 |
| G | 92 | 0 | 28 | 9 Mar | 59 (from 5 Jan) | 150 / 305 / 485 | 103 of 103 |
| J | 53 | 62 | 5 | 1 Apr | 0 | 50 / 100 / 150 | 68 of 115 |

## 4. Findings

### 4.1 Partial credit is recorded as a wrong answer

**Fixed 2026-12-24** (roadmap L34): a partly right answer now earns its share of a concept's points,
to the nearest half (`pointsEarned`). What follows is the app as it was.

**What happens.** `questionCredit` (`lib/parser.ts`) weights each written part by its points, and
`effectiveIsCorrect` (`stores/quizStore.ts`) calls a question right only at credit 1. Everything
downstream reads that one boolean: `upsertMasteryFromResponses` writes a wrong answer to every
tagged concept (three in a row send a learned concept to Forgotten, `FORGET_FAIL_STREAK`), the
response row is `is_correct: false`, so the question is a miss in Fix mistakes, and the session's
step isn't achieved.

On a 2.25-point question with two or three parts, full credit on every part is rare until the
material is known well. In scenario B:

- 2,178 of 3,182 answers (68%) earned some credit but not full credit, and each was recorded wrong
  against about five concepts.
- Readiness was 22% on 1 February and **12% on 1 March**, lower than a month before: wrong answers
  knocked learned concepts back to Forgotten faster than the plan could bring them up.
- Fix mistakes held 16 misses on a median day and 43 at most, and the plan-length session grew to
  meet them (§4.3).
- 78 of 138 concepts were still New on the ready date. The plan never got to them.

With half credit counted as right (J), the same learner on the same days was at 76% on 1 February
and 99% on the ready date, in 630 answers rather than 3,182. The struggling learner (K) also
finished. That is FM's result again, including FM's first finding: in J, 93 concepts reached
Level 3 before the plan meant to introduce them.

**Why it matters.** Exam 5 is a written exam marked in partial points; candidates rarely earn every
point of a question. A rule written for multiple choice treats an answer worth 1.5 of 2 points as
no better than a blank, and on a bank where each question is tagged five times it does so five
times over. Every Exam 6 to 9 bank and the written parts of ASTAM and ALTAM are the same shape.

**Options.** The ladder needs a yes or no per concept, so the choice is where to draw the line:

1. **Right at half credit or more** (scenario J). One line in `effectiveIsCorrect`; a part graded
   Partial counts as partly right, as the grade buttons say. It changes what Fix mistakes holds
   (a question earning 1.5 of 2 points is no longer a miss).
2. **Partial is neither**: credit 1 advances, 0 is wrong, anything between is an attempt that moves
   nothing (no step up, no step towards Forgotten). Closer to the ladder's meaning; a learner who
   always earns partial credit never climbs.
3. **Per part**: record each part against the concepts it tests (the Tutor already splits parts
   and their concepts, `lib/tutor/items.ts`). The most faithful, and the largest change.

Option 1 is the smallest and the simulation shows it works; option 2 or 3 is a better rule. Either
way it is the maintainer's decision, since it changes what a quiz does to levels, and it should be
decided with L32's first item (which concepts a quiz advances), because together they decide the
pace on every written exam.

### 4.2 A concept no question tests stalls the plan

**What happens.** `parseExamSyllabus` (`lib/wikiParser.ts`) counts every concept link in an
objective's callout, including the lead sentence above the numbered lines. `objective_lines` in
`scripts/publication_readiness.py` counts numbered lines only, so G6 ("every syllabus concept has a
served question") reads 136 concepts and passes, while the app plans 138.

The free reader is safe: `useTodaySession` draws a free session only from concepts the bank can
ask (`quizzable`). The paid plan is not: `generateStudyPlan` doesn't know which concepts are
quizzable, and the hook puts the plan's concepts in the session unfiltered. So:

- On 23 January the plan reached *Insurer* in syllabus order and booked it as the day's one new
  concept. No question can ask it, so it stays New, and each morning's plan books it again. From
  2 March it booked *Risk* as well. It held the slot for **80 days**.
- With one new concept a day in the plan's pace, nothing else was introduced while *Insurer* held
  it. The perfect learner had 36 New concepts on 1 February and 34 on 15 March, and their
  readiness sat at 76–78% for six weeks. The reserving triangles and methods, planned for
  19 February to 7 March on day one, reached Level 1 between 20 and 29 March, crammed into the
  last two weeks.
- The card can't read Done: a step is done when every item is achieved, or attempted and wrapped
  up, and an item no question can test is neither. The perfect learner's card was unfinished on
  80 of 127 days.
- *Insurer* and *Risk* stay New, so readiness tops out at 99% and the plan reads **Behind** from
  2 April for a learner with everything else at Level 3.

**Elsewhere.** A rough scan of the exam pages (prose-only links checked against each bank's tags)
suggests the same gap on other exams with a bank, among them MAS-I (*Gambler's Ruin Problem*,
*Interest*, *Student's t-Distribution*), MAS-II (*Expected Value*, *Variance*, …), Exam 7 (*Risk
Transfer*, …), Exam 9, FAM, ASTAM and ALTAM. The scan is approximate (it doesn't apply the app's
alias resolution); running this simulation per exam is the way to confirm each.

**Recommendation.** Two fixes, both needed:

1. **Code**: the plan should book only concepts the exam's bank can ask, as the free session
   already does: pass the quizzable set to `generateStudyPlan` (or filter the syllabus before it),
   and filter the plan's concepts in `useTodaySession` the same way. An exam with no bank keeps
   every concept. This can be built with that default.
2. **Gate**: make G6 count what the app counts, or make `parseExamSyllabus` count what the gate
   counts (numbered lines only). Whichever is chosen, the two must agree, with a test that reads
   both. The content fix for Exam 5 alone (unlinking two words in the lead sentence) goes stale
   with the page's fact check (P4), so it is better done in code.

### 4.3 Today's plan length on a per-point exam

At about 10 minutes a question, a plan day of 8 concepts is 80 minutes before any misses. The
perfect learner (A) had a median of 40 minutes and a maximum of 130. For the realistic learner,
the misses of §4.1 sent it to a median of 130 minutes, 365 at the 90th percentile and **530** on
29 March (36 plan concepts and 18 misses). Scenario D, with weekends off, had a median of 190.
The learner who chose a fixed 45 minutes (C) did no worse on readiness than B (24% and 29%) in a
quarter of the time.

This is FM's §4.3, sharper, and it partly follows from §4.1. FM's options stand: show the plan's
minutes against the reader's usual length, or cap it and carry the rest to tomorrow.

### 4.4 Smaller findings

1. **Heaviest topics first does nothing on Exam 5.** Both sections weigh 45–55%, and
   `studyPlanOrder.ts` sorts by section weight with ties in syllabus order, so scenario E is
   identical to B, day for day. The setup still offers the choice. Ordering by the weight of the
   numbered line, or hiding the option where the weights tie, would fix it.
2. **Behind is still measured on the wrong thing** (FM §4.2, roadmap L32). The realistic learner
   was 15 points or more under the plan's line on 57 days shown as On track, from 8 January; the
   first Behind was 14 March. On the ten-month runway (F), 178 such days.
3. **Thin concepts**: 24 concepts have one or two questions (§3.1), against six on FM. Level 3 on
   them is the same question answered on three days. Candidates for the question-writer skill.
4. **Tags off the syllabus**: 125 tags on 38 pages no Exam 5 plan reads. Development Factor (31)
   and Trend (16) are the large ones; the syllabus names Age to Age Factor, Cumulative Development
   Factor, Loss Trend, Premium Trend and Exposure Trend. Content-plan item, as on FM.
5. **The free reader**: the perfect free reader (I) ended at 55% readiness with 39 concepts
   Forgotten. A 25-minute session is two or three Exam 5 questions, too few to keep 138 concepts
   inside their decay windows. Not a bug: it is what the free session's size means on this exam,
   and worth knowing when its default length is set per exam.

## 5. Recommendations, in order

| # | Change | Where | Decision |
|---|---|---|---|
| 1 | Book only concepts the bank can ask, in the plan and the session | `lib/studyPlan.ts`, `hooks/useTodaySession.ts` | Can be built with that default |
| 2 | Make the app's syllabus concepts and G6 agree, with a test | `lib/wikiParser.ts` or `scripts/publication_readiness.py` | Can be built; which side moves is a small choice |
| 3 | Decide what partial credit does to levels and to Fix mistakes | `stores/quizStore.ts`, `docs/concept-learning-progression.md` | Maintainer, with L32's first item |
| 4 | L32's items (advance only drawn concepts, Behind on the line, a ceiling on Today's plan) | as in L32 | Unchanged; Exam 5 adds weight to each |
| 5 | Heaviest topics first where section weights tie | `lib/studyPlanOrder.ts`, the plan setup | Can be built |
| 6 | Content: 24 thin concepts, 38 off-syllabus tag pages | `questions/exam-5` | Content plan |

After 1 and 3, re-run this simulation. The checks: the perfect learner's card finished every day
and all 136 askable concepts at Level 3 by the ready date with no stall in February; the realistic
learner's readiness on the ready date (29% now; J's 99% is the target); the plan-length session's
median (130 minutes now).

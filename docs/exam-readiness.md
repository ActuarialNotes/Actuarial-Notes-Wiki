# Exam Readiness Score

> **2026-11-23, the redesign's Phase B (`docs/redesign-spec.md` §4.4).** The score and how it is
> computed are unchanged. What changed is how it is shown: on Today it is labelled **Syllabus**
> (it is coverage, and "ready" read as a forecast of passing) and drawn as one bar with its
> percentage, today's gain as a raised end, and for a paced plan a tick where the plan expects
> the reader to be (`planTickPct` in `lib/todaySession.ts`). The readiness ring, the wheel on
> Today's session and the Exam Readiness popup were removed with the old Dashboard
> (`ReadinessCard`, `SessionWheel`, `lib/readinessRing.ts`); each concept's level is a square
> (`components/LevelSquare.tsx`) on Today's desktop syllabus panel. The sections below that
> describe those surfaces are kept as the record of how the old Dashboard worked.

The one number that answers *how ready am I to sit this exam?* It is computed in one place
and read by every surface that prints a readiness percentage.

- Scoring: `quiz/src/lib/readiness.ts` (`computeExamReadiness`), tested in `readiness.test.ts`
- Ring geometry: `quiz/src/lib/readinessRing.ts`, drawn by the Dashboard's **Study Guide**
  card (`StudyGuideRadial` in `components/ReadinessCard.tsx`)

**The exam study guide no longer shows a readiness card.** The card, its assessment popup and
the 48px `ReadinessRing` badge were removed along with the exam page's orientation row; the
score itself and the surfaces below are unchanged. Since 2026-11-23 the exam page's header
prints the score as its syllabus bar, and each learning objective's card prints its own
(`docs/redesign-spec.md` §7.1); the exam's title is text and opens no menu.

## One score, everywhere

`computeExamReadiness(...).overallPct` is **the** readiness number. Every surface that prints
a readiness percentage calls it, so they can never disagree:

| Surface | Where |
|---|---|
| Dashboard **exam card** (`NN% Ready` inside a mini ring, beside the days left and the exam date) | `components/ReadinessCard.tsx` |
| Dashboard **Study Guide** popup, opened by that square (the ring and the criterion bars — the breakdown of that one score) | `components/ReadinessCard.tsx` |
| Study Guides exam list, an exam in progress ("NN% ready", text only — no bar) | `pages/wiki/WikiHome.tsx` → `components/ExamRow.tsx` |
| The exam page's header (the syllabus bar) and each objective's card | `pages/wiki/WikiExam.tsx` → `lib/syllabusObjectives.ts`, the figures Today's Syllabus panel prints |
| The Help guide's **Syllabus** slide (the reader's own figure and the credit per level) | `components/DashboardGuideSlides.tsx` |

`computeReadiness` (the weighted section score) is an *input* to it, not a second opinion.
Nothing user-facing should print that function's `overallPct` on its own — it is what the
syllabus-coverage criterion is made of, and the ranked-sections helpers reuse its per-section
output. Adding a new readiness readout means calling `computeExamReadiness`.

## The criterion

The score has one criterion, a 0–100 dial:

| Criterion | Weight | What it measures |
|---|---|---|
| **Syllabus coverage** | 100% | The weighted section score (`computeReadiness`): how far up the mastery ladder the syllabus as a whole has been carried, each section counted at its exam weighting (the `{23-30%}` tag on the learning-objective callout, taken at its midpoint). |

It is still returned as a list (`criteria`, one entry) so the Study Guide card has a shape to
draw beside the ring.

Concept credit is the same ladder used everywhere else: 0 for New/Forgotten, 1/3 at Level 1,
2/3 at Level 2, 1 at Level 3. Every state is read through `resolveConceptState`, so decay is
applied at read time — a Level 3 left alone for two months scores as what it has decayed to,
not as what the row says.

**Why there is no retention criterion.** Decay is already in the number: a concept left
unreviewed steps back down the ladder, so it stops paying into syllabus coverage. A separate
retention dial measured over *studied* concepts only would double-count the same decay and
read high for a learner three concepts in.

## Bands

`readinessBand(pct)` maps the score onto a verdict: **Not started** (0), **Getting started** (<15),
**Building foundations** (<40), **Making progress** (<65), **Nearly exam ready** (<85), **Exam ready** (85+).
A band is a label and nothing else.

It bands on the **rounded** score, so the verdict always agrees with the number printed beside
it (the same rule `readinessDelta` follows), and **`not-started` means zero, not "low"**: it
used to run all the way to 15, so a card could read *Not started* over a 5% score — the verdict
contradicting work the learner had just done. *Getting started* is the band between them.
The optional second argument, `readinessBand(pct, started)`, is what lifts a record with real
progress out of *Not started* when its score still rounds to 0% (one concept on a 300-concept
syllabus); `computeExamReadiness` passes `counts.studied > 0`.

It used to carry a one-sentence `blurb` as well, printed under the label on the Dashboard
card. That field is gone. One sentence shared by everyone inside a forty-point range cannot
be an insight about any of them, and at the bottom band it was the label paraphrased —
*Not started* over *"Answer questions on this exam and the score fills in."*
(`docs/visual-noise-review.md`, test 1). The line under the label is now `insight`.

## The insight line

`readinessInsight(assessment)` — already called for you, so read `assessment.insight` — is the
one sentence under the band label, derived from **this** learner's records. It returns
`ReadinessInsight | null`.

**Null is a normal outcome, not a fallback.** There is no insight to be had from an empty
record, so an exam nobody has started gets no line at all; the empty ring and the *Not
started* label are the whole story. A record where no rule below finds anything gets no line
either. Nothing generic stands in for it.

**No surface renders it today.** The Dashboard card used to print it under the band label;
that card is now the logo, `NN% Ready` and today's concept count, and nothing else
(see below). `assessment.insight` and `assessment.band` are still computed and tested, so
a surface that wants either again just reads them.

Three rules govern what may be said:

1. **It must name something the card does not already draw** — a section, a tally.
   "Syllabus coverage is low" is the criterion bar said twice.
2. **It must be true of this learner specifically.** Anything that would read identically for
   every account in the band belongs in the band label, not here.
3. **Say it the way a tutor would**: at most two short sentences, the fact and then what to do
   about it. No em-dash asides, no "recovering those moves the score further than new material
   does", nothing that has to be read twice on a phone.

The rules are ordered by what costs a candidate the most, and the first hit wins:

| # | `id` | Fires when | Says |
|---|---|---|---|
| 1 | `broad-decay` | ≥3 concepts Forgotten **and** ≥25% of everything studied | the tally, and that recovery outruns new material |
| 2 | `second-pass` | ≥5 concepts at Level 1 **and** ≥60% of everything studied | the record is wide and shallow; a second pass beats breadth |
| 3 | `costliest-section` | some section is under 80% covered (and there is more than one section) | the section with the largest **weight × shortfall** — the points actually on the table — with its share of the exam and its coverage |

Rule 3 deliberately does **not** reuse `weakestSections`, which ranks by coverage alone: a
40%-of-the-exam section half-done is leaving more score on the table than a 3% section
untouched, and the line is about where the missing score is. It drops the "% of the exam"
clause for a syllabus whose sections carry no weight tags, since every share would be the
same number.

Adding a rule means a new `id` on `ReadinessInsightId`, a block in `readinessInsight` at the
position its urgency earns, and a pair of tests in `readiness.test.ts`: one that it fires with
the right text, and one that it stays quiet when it should.

## The Dashboard cards

**The Dashboard leads with the week, then Today's session** — what `ReadinessCard` portals
into the slot the Dashboard puts at the top of the page (`readinessSlot`), so its state and
logic stay with the study plan while it renders first:

1. **The week** — one line saying when the exam is (*68 days to Exam P · Thu, Jan 14*, or
   *Set your exam date*; tapping it opens the Study Plan modal at the exam-date step), the
   Week / Overview toggle beside it, the **next published sitting window**
   (`data/examSittings.ts`) only when it adds something — no date chosen yet, or one outside
   every known window — and then the **schedule strip**: a *linear* heatmap
   (`<ExamHeatmap layout="linear">`), one cell per day from a week before the first session
   to a week past the exam's sitting window (`scheduleStripRange` in `lib/heatmapGrid.ts`),
   shaded by how much of that day's plan was completed, with today ringed, the exam day
   solid, the target-ready day amber and the **sitting window** (`examWindowFor` — transcribed,
   so a date in no known window shades nothing but exam day) a faint wash of the exam's
   accent. Tapping a day opens that day's panel below it (its sessions, gems, level-ups and
   what the plan schedules for it); the *schedule-forming* sweep plays out on it when a plan
   is locked in. Nothing there is inferred: the countdown is the chosen date and the window
   is transcribed.
2. **Today's session** (`components/dashboard/TodaySessionCard.tsx`, `lib/todaySession.ts`),
   in the exam's accent. It opens on the **readiness wheel** (`SessionWheel`): the ring's
   arcs with **`NN%` ready** in the middle (and the movement arrow when it moved today), and
   a **numbered pin** on each concept the session asks for — the number is its step below
   (`ringPins` in `lib/readinessRing.ts` places them, stepping a crowded pin out). The wheel
   is one button: it opens the **Study Guide** popup. Under it, *Today's session* — its size
   in **questions and minutes** (the plan quiz's own count, `questionsNeededForPlan`, plus
   the missed questions still to fix, at the exam's pace from `lib/quizTiming.ts`; an exam
   paced by the point gets no minutes rather than invented ones), a **time bar** cut by step,
   and the **steps**, each a checklist of its concepts: *Fix N mistakes* (the reviewer that
   was the Dashboard's Fix mistakes button), *Learn N new concepts* and *Review N concepts*
   (today's plan, split by the state each concept was scheduled in). **Start** always does
   the next step, and the pinned exam row carries a copy of it (*▶ 30 min*), so the day's
   work is one tap from anywhere on the page.
3. For an account without Pro, the **locked plan** card.

It is one call — `computeExamReadiness` — read two ways on the Dashboard:

- **The ring** (`StudyGuideRadial`, the surface the docs elsewhere call the Study Guide
  radial): one arc per syllabus concept, each section sized by its exam weight, each arc
  filled by that concept's mastery state on the green ladder (`lib/masteryFill.ts`). Its arcs come from `lib/readinessRing.ts`, so geometry lives in one
  place. The number in the middle is `overallPct`, printed while nothing is hovered or
  selected and replaced by the hovered concept's readout while one is. It carries no caption:
  the criterion beside it and the *NN% Ready* line two cards up already name what it
  measures (`docs/visual-noise-review.md`, test 1). It is printed here as well as in the KPI
  because by the time a reader has scrolled to the ring the KPI is off screen — a ring that
  measures something unnamed is worse than the number said twice.
- **The criteria**, as one bar each — today the one *Syllabus coverage* bar. A bar's
  *thickness* is the weight that criterion carries in the score (`4px + 6px × weight`), so
  nothing has to print "60% of score" — the worked example in
  `docs/visual-noise-review.md` §3.1, reused here.

There is no concept tally card beside it. A `Topics Learned` bar (`N/M at Level 3`) used to
sit under the ring; it restated what the ring already draws, so it and the topic list it
expanded onto were removed.

## Today's movement

Beside the KPI, the readiness card prints **how far the score has moved today** — a green
`↑ 3` when the day has added three points, a red `↓ 2` when it has lost two, and nothing at
all when the number hasn't budged. It is the only thing on the card that reports *change*
rather than state, which is what keeps it a signal; a zero is not worth an arrow.

It needs a memory, because the data cannot reconstruct it. A `ConceptMasteryRecord` carries
`state` and `correct_count` as they stand *now* — not a log — so yesterday's score cannot be
recomputed from what the app already holds. `lib/readinessDelta.ts` is that memory: per account
and exam (`readinessMarkKey` — two accounts on one browser never share a starting line),
the local day of the last sighting, the score then, and the score the day is being measured
against. `hooks/useReadinessDelta.ts` persists it (localStorage, like the daily gem and
level-up buckets in `lib/dailyProgressStore.ts`) and the card observes its own score on every
render that has one.

Three rules decide the baseline, and the middle one is the point of the feature:

- **Same day** — the baseline set this morning stands, so the delta grows as the learner works.
- **The day after** — today opens at *yesterday's last seen score*, not at this morning's
  first. Mastery decays overnight (`docs/concept-learning-progression.md`), and a score that
  slipped while the learner slept is exactly what a red arrow is for; baselining on the first
  sight of today would swallow it silently.
- **A longer gap** — today opens at the current score. Four days of decay is not "today", and
  attributing it to today would be a lie told in red. The day starts flat and the arrow
  appears as soon as the learner earns it.

Two details worth keeping:

- The delta is measured between the **rounded** scores, because those are the numbers on
  screen. An arrow reading `↑ 1` beside a percentage that hasn't visibly changed reads as a bug.
- The card holds its sighting back (a `null` score) while the mastery records are still
  loading — `masteryLoading`, passed down from the Dashboard. An empty record set scores near
  zero, and baselining the day on that would turn the records arriving into a double-digit
  jump the learner never earned.

Device-local is a deliberate limit, not an oversight: the arrow is a nudge about the session
in front of the learner, and a second device starting its own day's arrow costs nothing,
while a table and a round-trip to carry one integer across devices would cost plenty. The
score itself is derived from mastery, which *does* sync — nothing about the printed number
depends on this store.

## Colour

The dials and bars are green at every value (`LEVEL3_TEXT` from `lib/masteryFill.ts`) — the
arc length carries the score, so the hue doesn't have to. A readiness dial that turned red at
low scores would collide with the mastery ladder's use of red for decay, where red means
*something you had has slipped*, not *you haven't started*.

The **movement arrow** is the deliberate exception on the other side: green up, red down.
Red is consistent with the mastery ladder rather than in tension with it — a score that fell
today means *something you had has slipped*, which is precisely what red means everywhere else
in the app. It is a text-only state signal, so it uses the mid shades
(`text-green-600 dark:text-green-400` / `text-red-600 dark:text-red-400`, `docs/style-guide.md`
§4.1) rather than a tinted pill.

The readiness projection (`projectReadiness` / `projectReadinessWithPlan` in
`lib/masteryAnalytics.ts`) is drawn nowhere since its Help slide was removed on 2026-12-14:
Today shows no projection. The functions and their tests are kept.

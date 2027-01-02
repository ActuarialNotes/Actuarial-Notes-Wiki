# Study Plan Generation

> **2026-11-23, the redesign's Phase B (`docs/redesign-spec.md` §4.3).** The plan is generated as
> described here. What changed is what it feeds: Today's session is sized by the time the reader
> picks, so on a given day it takes as many of the plan's concepts as fit (`lib/todaySession.ts`)
> and the rest are offered again tomorrow. The plan is Pro's; a free reader
> has a daily session with no plan behind it. The schedule strip, the day panel and the
> schedule-forming sweep described below were on the old Dashboard's `ReadinessCard` and are no
> longer drawn.

The study plan is a personalised daily schedule that tells you which concepts to practice each day. It works backwards from your target ready date, spaces revisits according to how well you know each concept, and adjusts its pacing status so you always know whether you're on track.

## What the plan books

The plan books a concept for a quiz, so it books only the concepts the exam's own bank can ask:
those some served question (on the syllabus, with no open critical finding) is tagged with. The
rest of the syllabus is left out of the plan (`askableSyllabus` in `lib/bankConcepts.ts`, over the
build-time table `virtual:unaskable-concepts`; `useStudyPlan` and Add an exam apply it, and
Today's session holds a cached plan to it too). A concept no question tests would stay New and be
booked again every morning: Exam 5's plan held *Insurer*, linked in an objective's lead sentence,
as its one new concept for 80 days, and nothing else was introduced
(`docs/study-plan-exam5-journey.md` §4.2). An exam with no bank keeps every concept. The free
session has always drawn this way. Readiness still counts the whole syllabus, and the publication
gate's G6 counts the same concepts the app does (`syllabusAgreement.test.ts`), so such a concept is
a content item there.

## Setting Up Your Plan

Open the study plan configuration panel and set two things:

| Setting | What it does |
|---|---|
| **Target ready date** | The date by which you want to have mastered all concepts. The plan uses this as its deadline. If the date passes, the plan falls back to your exam date; if that has also passed, it uses 30 days from today. A ready date after the exam date (an exam date moved earlier than a saved ready date) is never used: the plan is built to the exam date. |
| **Study strategy** | **All concepts equally** works through the syllabus in the order it teaches it. **Heaviest topics first** starts with the topics that carry the most weight on the exam, so the parts worth the most marks are learned first. **Recommended path** follows the knowledge graph's learning order: what is quick to learn and many pages rely on, never before a linked concept the syllabus lists earlier. |

Quick-set presets (1 day, 1 week, 1 month, … 8 months before the exam) let you pick a target relative to the exam date without calculating it yourself.

Once you save a target date, the plan records today as the **plan start date**. Day numbering and pacing calculations use this start date for the lifetime of the plan.

## Changing the plan

A paid plan is changed from Today's **Edit plan** button, beside the exam date. It opens
**Your plan** (`components/today/PlanSheet.tsx`), one row per setting the plan is built from:

| Row | What it opens |
|---|---|
| **Exam date** | *When is your exam?*, Add an exam's date step (`ExamDateStep`) |
| **Ready by** | *When do you want to be ready?* (`ReadyDateStep`; the date step first when no date is set) |
| **Order** | *How do you want to study?* (`StrategyStep`) |
| **Study vacation** | The Study vacation sheet (below) |

Each is drawn by `PlanStepSheet` (`components/today/PlanSheet.tsx`), the steps of
`components/switcher/AddExamFlow.tsx` with a Save button; Back returns to Your plan. Today's
exam-date button opens the same date step. Below the rows, **Refresh plan** builds the plan
again with the same settings, from the reader's levels as they are now (`regenerate` in
`hooks/useStudyPlan.ts`: every cache skipped), then plays the rebuilt plan forming
(`PlanRefreshSheet`, the `PlanForming` screen Add an exam ends on).
Concepts already levelled up today stay at the top of today's list, as on any rebuild.

### Asked before it is saved

Changing a setting a paid plan is built from opens **Regenerate your study plan?**
(`components/switcher/PlanChangeSheet.tsx`), which lists each setting that would change, the old
value and the new one. **Regenerate study plan** saves the change, builds the plan and plays it
forming; **Undo change** saves nothing, and so does closing the popup. Nothing is written before the
answer, so undoing leaves the plan, its line and today's concepts exactly as they were. Saving the
same answer again asks nothing.

Every screen that changes one goes through `hooks/useChangePlan.ts`: Your plan's four rows and the
exam-date button on Today, **Change date** in the exam switcher, the exam's sheet in Settings, and the
sitting menu in an exam page's *Dates and fees*. A new screen that changes one must use it too. The
rules are `lib/planChange.ts` (pure, tested); the popups are mounted once, by `PlanChangeHost`. A new
exam date that overtakes the ready date clears it, and the popup lists that as well. Not asked: a
reader without Pro, who has no plan to regenerate; a first date given to Today's *When is your
exam?* card; and Add an exam, which builds its plan at the end of its own steps.

### The plan calendar

The sweep is `hooks/usePlanSweep.ts` and the grid `components/switcher/PlanHeatmap.tsx`. A reader without
Pro sees the same one in the study plan's offer (`StudyPlanOffer.tsx`): a plan built on the two
questions' default answers, never saved, and a picture only.

Once the plan has formed, its grid can be used (`components/switcher/PlanForming.tsx`): pressing
a day, or stepping with the arrows beside its date, lists that day's concepts under the grid,
each marked **Learn** or **Review** by the rule Today's week row uses (`planDayKinds` in
`lib/planForming.ts`). A concept opens in the concept reader, which walks that day's concepts,
and only the days holding the concept being read stay lit. A day off, or one with nothing booked,
says so. The sheet sits above the reader (`Popup`'s `aboveReader`), and its buttons step aside
while a concept is open.

**Plan calendar**, the first row of Your plan, opens the same screen again at any time, already
drawn (`PlanCalendarSheet`, `settled`), from today to the exam date; Back returns to Your plan.

When the next 14 days hold no day off (`REST_NUDGE_DAYS`), the sheet says so under the rows.

### Study vacation

Days the plan keeps free. Two kinds, both on the plan's config (`StudyPlanConfig.restWeekdays`,
0 = Sunday, and `StudyPlanConfig.vacationDays`, local day keys), so they sync with it through
`exam_progress.study_plan_config` with no migration:

- **Every week**: a weekday off, every week (at most six; all seven would leave no plan).
- **Dates**: any days between today and the exam, tapped on a calendar. A past date is dropped
  when the sheet is saved.

The rules are `lib/studyVacation.ts` (pure, tested). In the generator, nothing is booked on a
vacation day: not an introduction, a review or a Level 3 refresher. The intro pace and the daily
load target are worked out over **study days** rather than calendar days, the last study day is
the last one before the ready date that isn't a vacation day, and the three-day reserve at the
end is three study days. A review whose window falls entirely on vacation days goes on the first
study day after it, which may make the plan **Behind**. If the vacation leaves no day to study
before the ready date at all, it is set aside for that plan rather than leaving the plan empty.

Levels still decay over a break. When the longest run of days off (weekly ones included) is
at least Level 1's decay window, the sheet says so (`longestBreak`, `breakOutlastsLevel1`).

On Today, a vacation day is a dashed ring in the week row, a vacation day picked there reads
"A study vacation day", and today, if it is one, shows **Study vacation** in place of the
session (`components/today/VacationTodayCard.tsx`) with **Study anyway**, which opens the
session as on any day. The daily email sends nothing for an exam on one of its vacation days
(`isVacationDay`, mirrored in the edge function and held to it by
`duplicationContracts.test.ts`).

Both sheets end in **Why plan days off** (`components/today/RestAdvice.tsx`): what the research
on spacing, retrieval practice and sleep says about rest, and what a break does to levels here.

## How the Plan Is Generated

### Step 1 — Classify every concept

Each concept is resolved to its current mastery state (New, Level 1, Level 2, Level 3, or Forgotten) after applying any time-based decay that may have accumulated since you last practiced it. Concepts at Level 3 are **mastered**; everything else is **unmastered**.

A concept linked from more than one learning objective (Exam 7's "Reinsurance" appears under
both *Data Preparation* and *Reinsurance*, for example) is still one concept: it's scheduled
once, and the heaviest topic it belongs to owns it so *Heaviest topics first* prioritises it by
its biggest stake in the exam. Without that, the concept would get one independent pipeline
per topic and the two would interleave on the calendar — the plan would say "→ Level 2" on
one day, "→ Level 1" the next and "→ Level 3" the day after.

If every concept is already at Level 3, the plan enters **review mode** (see below).

### Step 2 — Sort unmastered concepts by priority

Unmastered concepts are sorted so the most at-risk ones come first:

```
Forgotten → Level 1 → Level 2 → New
```

Within a state, concepts are ordered by the **study strategy** — never alphabetically. That
tiebreak matters more than it sounds: on a fresh account every concept is New, so *every*
comparison lands on it, and the plan's first weeks are whatever the tiebreak says they are.

`lib/studyPlanOrder.ts` owns that ordering and nothing else:

**All concepts equally → syllabus order.** The exam page lists its concepts in the order the
syllabus teaches them ("Ratemaking, Exposure Base, Line of Business, …"), so walking it top to
bottom means never meeting a concept before the one it is defined in terms of. This is the
identity ordering — the plan's concept list is already built by walking the syllabus.

**Heaviest topics first → topic weight, heaviest first.** Each concept is ranked by the weight
of the topic that owns it (the `{23-30%}` tag on its learning objective, taken at its midpoint),
so the topics worth the most on the exam are introduced first. Concepts of equal weight keep
syllabus order — the sort is stable — so within a topic the teaching order still holds.

**Recommended path → the knowledge graph's learning order** (`strong_path`; `docs/knowledge-graph.md`
§2b). The plan runs the map's own `learningOrder` on the concepts still to learn, so it introduces
new concepts in the order the map numbers them. The build writes what that needs per exam, the concepts,
their torque ranks and the links between them (`virtual:learning-paths`, `lib/learningPathBuild.ts`,
`lib/learningPath.ts`), as a chunk fetched only for a plan on this order or on the step that asks
(`hooks/useLearningPath.ts`). Forgotten concepts still come before new ones, and a concept no
question asks is on the map but never booked. Exam 6's regions share one map and have a path each.
If the chunk can't be fetched, the plan shown is in syllabus order and isn't kept as today's.
`learningPath.test.ts` holds every exam's path to its map. While it is chosen, the picture over
*How do you want to study?* is the first six concepts as a numbered route in place of the bars.

### Step 3 — Schedule each concept

The plan enforces spacing gaps that mirror the mastery state machine:

| Concept state | Earliest eligible session |
|---|---|
| New / Forgotten | Spread evenly across available days (up to 5 new introductions per day) |
| Level 1 | 1 day after the last correct answer |
| Level 2 | 2 days after the last correct answer |

"The last correct answer" is read as the learner's **local** day, like every other day key
(see *Which day is "today"* below) — and mastery's one-advance-per-day rule counts local days
too, so the plan never schedules an advance the mastery ladder would refuse.

For every brand-new or forgotten concept, the plan pre-schedules all three mastery stages so the full workload is visible from day one:

- **Day D** — Introduce the concept (New → Level 1)
- **Day D+1** — Reinforce (Level 1 → Level 2)
- **Day D+3** — Lock in mastery (Level 2 → Level 3)

The plan reserves 3 days at the end of the runway so the last-introduced concept has room to complete this three-stage pipeline before the target date.

#### An even pace for new concepts

New and forgotten concepts are introduced at an even pace across the *intro days* — every
day but the last three before the ready date. Concept *i* of *N* is due on day
`⌊i × introDays / N⌋`, so 10 concepts on a 93-day runway are introduced about every nine
days, and 100 concepts on 81 days run one or two a day. The pace, not the daily load target
below, sets an introduction's day: the load target is the average of what the pace
produces, so holding introductions to it pushed each one into the next one's day and the
whole run weeks past the ready date.

#### Every session has a deadline

No session is booked on or after the ready date — that is the day the learner means to *be*
ready, so the last study day is the day before it. Each stage's deadline leaves room for the
stages after it (an introduction by 3 days before the last study day, its Level 2 review by 2
days before), and a review is also due before the concept would **decay** out of the level it
builds on: Level 1 lasts 7 days and Level 2 lasts 14 (`DECAY_DAYS_*` in `lib/mastery.ts`). A
review booked after that decay would ask for "→ Level 3" on a concept back at Level 1.

Only when a deadline can't be met at all — the pace would need more than 5 new concepts a
day, or a pipeline is longer than the days left — does a session run past it, and the plan
then reports **Behind**.

#### Even daily load distribution

Each session (introduction or review) is counted toward a target daily load, computed as:

```
targetDailyLoad = ceil(totalRemainingSessions / daysRemaining)
```

Reviews are spread so that days stay at this target. A review is assigned to the **earliest day on or after its eligible date** that still has capacity — and the target is the softer limit: when every day before the review's deadline is full, it goes on the least-loaded of those days rather than past the deadline.

**Example — convergence pile-up avoided**

You answered 20 Level 2 concepts correctly on the same day. Without spreading, all 20 would become eligible two days later and all pile onto a single study session.

With even distribution (61 days remaining):
```
totalRemainingSessions = 20    (one L2 → L3 stage each)
targetDailyLoad = ceil(20 / 61) = 1
```
Instead of 20 concepts on one day, the plan spreads them across the days the concepts are
still at Level 2 — from two days after they were earned to the 13th day, before they decay —
one or two a day: the same total work, at a steady pace, and all of it while it can still
reach Level 3.

#### Proactive Level 3 maintenance reviews

Mastered (Level 3) concepts decay if left unreviewed for 30 days. The plan detects any Level 3 concept that will cross this threshold **before the target ready date** and pre-schedules a refresher review in advance.

The review is placed in a 7-day window ending the day before the concept would decay:

```
windowStart = daysUntilDecay - 7   (or today, whichever is later)
deadline    = daysUntilDecay - 1
```

**Example — single concept nearing decay**

You mastered "Duration" 27 days ago. It will decay in 3 days (on day 30).

```
daysUntilDecay = 3
windowStart    = max(0, 3 - 7) = today
deadline       = today + 2
```
A maintenance review is scheduled within the next two days. Answering it correctly resets the 30-day clock, so Duration stays Level 3 without any manual intervention.

**Example — concept with time to spare**

You mastered "Immunization" 20 days ago (decays in 10 days) and your target ready date is 61 days away.

```
daysUntilDecay = 10
windowStart    = today + 3    (10 - 7)
deadline       = today + 9
```
The plan schedules the refresher somewhere between days 3 and 9. You won't see it in today's list — it appears as a future assignment and surfaces naturally when its window opens.

**Example — concept safe until after the target date**

You mastered "Bond Price" today. It won't decay for 30 days, and your target ready date is also 30 days away. Because the decay date is on or after the target, no maintenance review is scheduled — the concept will still be Level 3 on the day that matters.

### Step 4 — Determine today's concepts

Today's concepts are the deduplicated list of everything scheduled for the current date. If you have already levelled up some concepts earlier in the day (in a prior quiz session), those levelled-up concepts are preserved at the top of the list. Fresh unlearned concepts fill remaining slots. This keeps the plan grounded in what you actually practiced rather than replacing it with concepts you haven't touched yet.

## The "questions left today" badge (removed)

The orange count of questions left in today's plan rode the old sidebar, the Quiz tab's
exam cards and the old Dashboard. Those surfaces went with the redesign (Phases B, E and F),
and on 2026-12-09 the badge's last pieces — `lib/todayPlanCount.ts`,
`hooks/useTodayQuizCount.ts` and `components/TodayQuizBadge.tsx` — were deleted unused.
Today's session card now says how many questions the plan's quiz holds
(`lib/todaySession.ts`).

## What a question covers

Since 2026-12-16 a question covers only the concepts an answer on it would move a level of:
its main concept and the tagged concepts fewer than five questions in its bank mainly test
(`Question.credited`, `lib/masteryCredit.ts`), never every concept it is tagged with. The cover
therefore takes more questions than it did, and a plan session sized to cover its concepts is
longer by the same amount. Today's session also counts a question as covering a concept only if
it is fresh for the concept's level (`isFreshFor`: a day at New, 3 days at Level 1, 7 at Level 2,
14 at Level 3), and offers as Learn and Review only the concepts some question would move today
(`movableConcepts` in `lib/sessionDraw.ts`). Without that, a concept whose few questions were all
answered recently stayed first in Learn and held up every concept after it. See
[Concept Learning Progression](concept-learning-progression.md), "What an answer counts for".

Since 2026-12-19 the session covers a concept with a question that **mainly tests it** whenever one
would move it today, a miss included; a question that only tags the concept (a side credit) covers
it only when none does (`coverLinks` in `drawSessionQuiz`). Present Value is tagged on 106 FM
questions and the topic of one: before this, a Learn step on Present Value was often "covered" by a
duration or annuity question, or by an old miss on one, which a reader learning Present Value had
no way to answer, so the concept never moved.

## Fresh questions on a re-launch

The greedy cover is deterministic, so on its own a second launch of the same plan would hand
back the same questions. Two rules stop that:

1. Concepts already finished today (`planDoneConceptSlugs`, above) are dropped from the
   selection, so a re-launch after some wrong answers only re-tests what's left. Once the
   whole plan is done, the selection falls back to the full plan so **Continue Studying**
   still has something to practice.
2. Every question today's quizzes have already served is held back from the draw
   (`CoverageOptions.seenIds` on `selectQuestionsForCoverage` /
   `minQuestionsToCoverConcepts`). Both the covering phase and the fill phase run over the
   unseen questions first, and only fall back to a repeat for a concept whose bank is
   exhausted for the day — better a repeat than dropping the concept.

The seen set is written by `quizStore` on quiz completion into the day-keyed
`actuarial_daily_answered_*` entry (`lib/dailyProgressStore.ts`) and read through
`hooks/useTodayAnsweredQuestions.ts`. It's device-local, like the rest of that module: a
second device starts from a clean slate, which at worst costs a repeat.

Because holding questions back can make the cover slightly larger (a seen question covering
three concepts may be replaced by two fresh ones), whatever sizes the plan's quiz must pass
the same seen set, so the count shown and the quiz launched are computed the same way.

## Readings

Today's card lists what to read for the day's new concepts, as a **Read** step above Fix
mistakes, Learn and Review. The plan still schedules concepts only: the readings are derived
from the day's Learn concepts, so the scheduler, the plan cache, the daily email and the podcast
are unchanged. It is shown to every reader, for a paced plan and for the free session alike, and
for a day ahead picked in the week row.

**Where a concept's reading comes from** (`buildReadingRoutes` in `lib/readingRoutes.ts`, run at
build time as `virtual:reading-routes` and fetched lazily by Today). For each exam page, each
reading on its Source Material that has a resource page, less any reading the newest syllabus
edition dropped (`data/syllabusVintages.ts`), is cut at its own `##` divisions. A syllabus concept
is tied to a division when:

1. the resource page links the concept under that heading, or
2. the concept page was fact checked against that reading and the citation names a chapter
   ("Werner & Modlin, Basic Ratemaking, Ch. 6 p. 94") whose heading the resource page carries.

A concept neither names has no reading. Task codes are not used: they tie a concept to a whole
book.

**Which readings a day shows** (`dayReadings`). The fewest readings that cover the day's Learn
concepts, by a greedy cover. Ties go to a reading the reader has ticked part of before (the
textbook they are using, where a syllabus offers several), then to the one covering more of the
syllabus, then to Source Material order. A row names the divisions to read and the concepts they
are for, and opens the reading's page in the reader at the first division.

**Ticks.** A row's tick marks its divisions read, in the browser only
(`actuarial_readings_read_v1:<account>:<exam>`, a division's key to the day it was ticked). A
division ticked on an earlier day covers its concepts from then on, so a chapter is asked for
once. A tick made today leaves the row in place. Reading adds no minutes to the session, pays no
XP and is no part of the card's Done state.

**What it gets wrong, and what is open.**

- A link on a resource page is a mention, not always where the concept is taught, so the cover
  can pick a reading that only names a concept. Exam 6C shows it most: 117 of its concepts are
  routed, most of them linked from two or more readings.
- Coverage is thin where resource pages link few concepts under their chapters (FAM, Exam 8,
  the FSA exams). `READING_ROUTES_MEASURE=1 npx vitest run src/lib/readingRoutes.test.ts` prints
  each exam's count; the test holds floors for Exams P, FM, 5 and 6C.
- Not built: a marked "taught here" link on resource pages (content plan), a count of readings
  read out of the syllabus's, a choice of textbook for an exam that offers alternatives, the
  ticks on the account, and a line in the daily email.

## Pacing Status

The plan tells you how your pace compares to what's needed:

| Status | Meaning |
|---|---|
| **On track** | You're progressing at a rate that will get you to mastery by the target date |
| **Ahead** | You've mastered more than 15% beyond the expected fraction at this point in the plan |
| **Behind** | You've mastered more than 15% *less* than the expected fraction, from the plan's seventh day on, or the remaining unmastered concepts can't all fit within the remaining days (at the maximum rate of 5 new concepts per day, or because some session could only be booked on or after the ready date) |

The expected fraction is the plan's line: the share of the syllabus at Level 3 it expects by
today, rising evenly from nothing on the plan start date to all of it on the ready date (the
syllabus bar's tick, `planTickPct`). Ahead and Behind are measured against the same line
(`PACE_MARGIN`). Behind used to mean only that what is left can't fit; because the plan is rebuilt
each morning over the days left, that fits until the last few days, and a simulated learner a
month under the line read On track until three days before the ready date
(`docs/study-plan-fm-journey.md` §4.2). The first week is exempt (`BEHIND_AFTER_DAYS`): a concept
takes three study days from its introduction to Level 3, so a plan's first days are always a
little under its line.

**The line starts again whenever the plan is changed** (`restartPlanLine` in `lib/studyPlan.ts`):
a new ready date, exam date, strategy, study vacation or region moves the plan start date to that
day. The config records what the line was started for (`planLine`, `planLineKey`), so the change
is noticed wherever it was made (Your plan, the exam switcher's Edit, Add an exam) the next time
the plan is built. A line kept from before the change measured the reader against a plan they no
longer had: a plan set months ago for an earlier sitting put the tick most of the way along the
bar on the first day of the new one. A config saved before `planLine` existed adopts its key
without moving its start. On screen the tick is labelled under the bar, "Plan 79%", on the exam
page and Today's Syllabus panel and overlay (`labelTick` on `SyllabusBar`).
| **Target passed** | Your target ready date has passed; the plan has fallen back to your exam date |
| **Review mode** | Every concept is at Level 3 — only spaced review remains |

## Review Mode

When all concepts are mastered, the plan switches to review mode. Any concept that will decay before the target ready date is flagged and scheduled for a maintenance review (using the same decay-window logic described above). Concepts expiring within 7 days appear in today's list immediately; those with more time appear as future assignments.

If no concepts are close to decaying, the plan falls back to surfacing the 5 concepts whose last correct answer is oldest, keeping fading memories refreshed without any manual configuration.

When not in review mode, the plan also surfaces a short list of up to 3 mastered concepts that are getting stale, in case you want to review them proactively before they decay.

## Which day is "today"

Every day key in the app — `todayISO()`, an assignment's `scheduledDate`, the
`daily_completions.day` column, the per-day localStorage buckets in
`lib/dailyProgressStore.ts`, and the squares of the Study Schedule strip — is the
user's **local** calendar day, formatted through `localDayKey` (`lib/streak.ts`).

That is load-bearing rather than cosmetic. These keys are compared as strings, so
mixing a UTC-derived key (`new Date().toISOString().slice(0, 10)`) into the set
moves the app's day boundary to 5–7pm for a North American user: an evening's
level-ups get filed under tomorrow, the Today card rolls over early, and the
heatmap — which draws its grid from local dates — has nowhere to put the work,
because tomorrow is a *future* square. Format day keys with `todayISO()` /
`localDayKey`, never with `toISOString()`.

## Caching and Cross-Device Sync

Once generated, the plan is frozen for the rest of the calendar day. This means your today's concepts list won't change mid-day just because you answer more questions — the plan stays stable so you know exactly what you're working toward.

The plan is stored in two places:

1. **Supabase** (cloud) — the authoritative copy, synced across all your devices in real time.
2. **localStorage** (browser) — an offline fallback so the plan loads instantly even without a network connection.

When you open the app on a different device, the cloud copy is used. When the cloud copy is missing or stale, the local copy is used and then pushed up so other devices converge on the same plan.

The plan is automatically rebuilt when:
- A new calendar day begins.
- You change the target ready date or study strategy.
- You change the exam date (a plan records the date it was built against, `StudyPlan.examDate`, and a cached plan for another date is not reused).
- You change your study vacation days.
- You tap **Refresh plan** on Your plan to force a fresh rebuild.

For a reader who gets the daily email, the email's function builds the new day's plan at the send hour
and stores the cloud copy, so the app opens on the plan that was mailed ([daily-plan-email.md](daily-plan-email.md)).

Whether a stored plan (the server's or the local one) stands in for a fresh one is one pure
check, `cachedPlanFits` in `lib/studyPlan.ts`: the current plan version, built today, from the
same ready date, strategy and study vacation, for the same exam date.

A change made on this device is applied to the local exam rows at once, before
its write reaches Supabase (`ExamProgressContext`'s `writeColumn`), so the study
plan modal's Save — config and exam date together — rebuilds the plan once. Each
write also fires a realtime event that refetches the rows; a refetch that could
predate a local write (one still in flight, or one made since the fetch began) is
dropped, and a single fresh fetch follows the last write. Applying such a stale
response used to put the old config back for a moment, which regenerated and
pushed the old plan, fired another event, and flashed the schedule between the
two versions.

## Plan Version

The plan carries an internal version number. When the generation logic changes in a way that would produce materially different results, the version is bumped and all cached plans (local and server) are invalidated, forcing a clean rebuild on next load. You won't see stale plans after algorithm improvements.

## Testing

Two test files hold the generator, and both run in CI with `npm test`:

- `lib/studyPlan.test.ts` — worked examples: one behaviour at a time (an aliased concept, the
  pipeline's days, a converging review pile-up, the vacation rules, local days).
- `lib/studyPlanInvariants.test.ts` — what every plan must satisfy, at a pinned clock:
  - **Invariants** (`planViolations`, written from this document and the mastery ladder, not
    from the scheduler's code): each unmastered concept is booked exactly the stages its level
    needs (New: introduce, → Level 2, → Level 3; Level 1: two; Level 2: one), one level a day,
    with the ladder's gaps; each review lands while the level it builds on still holds to the
    end of that day, unless the whole window is a vacation or the plan says **Behind**; nothing
    is booked in the past, on a vacation day or twice on one day; at most five introductions a
    day; a Level 3 refresher only for a concept that decays before the ready date, and before
    it does; today's list is today's bookings; a plan booked on or after its ready date says
    Behind; and the same input always gives the same plan. Checked over 400 seeded random
    syllabi (weighted topics, aliases, concepts on two topics), mastery snapshots, runways,
    ready dates (none, passed, up to 240 days), exam dates and vacations; over daylight-saving
    changes in three time zones; and over every exam page in the vault.
  - **A simulated learner**: the plan regenerated each morning with the clock moved a day, the
    learner answering today's concepts through `applyAnswer`. A learner who does every day's
    plan is at Level 3 on every concept on the morning of the ready date (synthetic runways from
    1 concept in 5 days to 150 in 90, Exams P, FM, 5 and MAS-I from their own pages, with
    weekdays off and a week's vacation, part learned, and late at night west of Greenwich), and
    no session the plan books is one the ladder refuses. Learners who miss answers, skip days
    or take a fortnight off get a valid plan every day.
  - **The cache rule**, `cachedPlanFits`.

A change to the scheduler that breaks a promise above fails one of them; a change to the
promise itself means changing `planViolations` and this document together.

Beside them, `lib/examJourney.sim.test.ts` is a measurement rather than a gate (skipped unless
`EXAM_JOURNEY=fm` or `EXAM_JOURNEY=5`): a whole exam's journey through Today's session, the real
bank and the quiz store's mastery writes. Its findings are `docs/study-plan-fm-journey.md` and
`docs/study-plan-exam5-journey.md`.

## Relationship to Mastery

The study plan reads mastery state but does not write it. Mastery advances only when you answer questions correctly in a quiz session. The plan's job is to decide **when** to schedule each concept; the [concept learning progression](concept-learning-progression.md) decides **how far along** you are.


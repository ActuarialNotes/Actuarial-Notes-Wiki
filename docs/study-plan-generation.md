# Study Plan Generation

> **2026-11-23, the redesign's Phase B (`docs/redesign-spec.md` §4.3).** The plan is generated as
> described here. What changed is what it feeds: Today's session is sized by the time the reader
> picks, so on a given day it takes as many of the plan's concepts as fit (`lib/todaySession.ts`)
> and the rest are offered again by "Keep going" or tomorrow. The plan is Pro's; a free reader
> has a daily session with no plan behind it. The schedule strip, the day panel and the
> schedule-forming sweep described below were on the old Dashboard's `ReadinessCard` and are no
> longer drawn.

The study plan is a personalised daily schedule that tells you which concepts to practice each day. It works backwards from your target ready date, spaces revisits according to how well you know each concept, and adjusts its pacing status so you always know whether you're on track.

## Setting Up Your Plan

Open the study plan configuration panel and set two things:

| Setting | What it does |
|---|---|
| **Target ready date** | The date by which you want to have mastered all concepts. The plan uses this as its deadline. If the date passes, the plan falls back to your exam date; if that has also passed, it uses 30 days from today. |
| **Study strategy** | **All concepts equally** works through the syllabus in the order it teaches it. **Heaviest topics first** starts with the topics that carry the most weight on the exam, so the parts worth the most marks are learned first. |

Quick-set presets (1 day, 1 week, 1 month, … 8 months before the exam) let you pick a target relative to the exam date without calculating it yourself.

Once you save a target date, the plan records today as the **plan start date**. Day numbering and pacing calculations use this start date for the lifetime of the plan.

## Changing the plan

A paid plan is changed from Today's **Edit plan** button, beside the exam date. It opens
**Your plan** (`components/today/PlanSheet.tsx`), one row per setting the plan is built from:

| Row | What it opens |
|---|---|
| **Exam date** | The plan's setup (`StudyPlanConfigModal`) at its exam date step |
| **Ready by** | The setup at its ready date step |
| **Order** | The setup at its strategy step |
| **Study vacation** | The Study vacation sheet (below) |

Below the rows, **Refresh plan** builds the plan again with the same settings, from the
reader's levels as they are now (`regenerate` in `hooks/useStudyPlan.ts`: every cache skipped).
Concepts already levelled up today stay at the top of today's list, as on any rebuild.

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

## The "questions left today" badge

Once today's concepts are settled, the app answers one more question everywhere it can:
**how many questions until today's plan is done?** That number is the size of the quiz a
"Today's Plan" launch will actually contain — the fewest questions that cover every concept
still outstanding (`minQuestionsToCoverConcepts`, the same greedy cover the launch itself
uses), with concepts already finished today dropped so a re-launch after some wrong
answers only re-tests what's left.

**"Finished today" means exactly what the checklist means by it** — `planDoneConceptSlugs`
in `lib/planCompletion.ts`, the same `isConceptDoneToday` rule that strikes a row through in
the Today card and the study-guide plan list: the concept was advanced today *on any device*
(device-local level-ups merged with `daily_completions`), **or** its mastery already sits at
today's target. Both clauses matter to the count:

- Level-ups alone miss a concept that needs no work today. A Level 3 maintenance refresher
  (Step 3, "Zero") is already at its target — `targetStateFor('level3') === 'level3'` — so it
  can never produce a level-up, and a badge counting level-ups would go on asking for a
  question against a row the user sees ticked off, all day.
- Local level-ups alone miss a quiz finished on another device.

So the badge, the quiz the button launches, and the ticks in the checklist are three views of
one set. If you add a fourth, build it from `planDoneConceptSlugs` too.

The rule is that the badge appears on **every surface a quiz that would accomplish today's
plan can be started from** — a learner should never have to guess whether the button in
front of them is the one that finishes the day. Today that's:

| Surface | Scope |
|---|---|
| Quiz row in the sidebar | all active exams, summed |
| Sidebar exam pill + its **Start Quiz** menu item | that exam |
| Quiz tab exam cards (`Landing`) | that exam |
| Quiz tab **Start Quiz** button | that exam, and only when the picked count is sized to finish the plan |
| Dashboard **Start Today's Quiz** | the active exam |

Concept-scoped launches (a flashcard, a concept popup, the Search selection) deliberately
have no badge — they don't complete the plan.

- `lib/todayPlanCount.ts` is the pure, tested core: `todayPlanCountForExam` returns the
  count plus a `complete` flag, and `badgeCountFor` collapses that to what the badge should
  show (0 once the plan is done — a finished plan still has a re-launchable question count,
  but nothing left to nag about).
- `hooks/useTodayQuizCount.ts` assembles the per-exam study plans and exposes
  `useTodayQuizCounts()` → `{ byExam, total }`. Pro-only, same as Today's Plan itself.
- `components/TodayQuizBadge.tsx` is the shared look (orange, corner or inline variant).

**When you add a new way to start a plan-completing quiz, badge it** — pull the count from
the hook rather than recomputing it, so every surface keeps showing the same number.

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
three concepts may be replaced by two fresh ones), the badge passes the same seen set to
`todayPlanCountForExam` — the count and the quiz it launches are computed the same way.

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
| **Behind** | The remaining unmastered concepts can't all fit within the remaining days — at the maximum rate of 5 new concepts per day, or because some session could only be booked on or after the ready date |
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

## Relationship to Mastery

The study plan reads mastery state but does not write it. Mastery advances only when you answer questions correctly in a quiz session. The plan's job is to decide **when** to schedule each concept; the [concept learning progression](concept-learning-progression.md) decides **how far along** you are.

## Locking In a Plan: the Schedule-Forming Playback

Saving the study-plan configuration ("Lock in plan" in `StudyPlanConfigModal`) doesn't just
close the modal — the Dashboard's **Study Schedule card** then rewinds through the new
schedule. A highlight sweeps across the timeline from exam day back to today while the day
panel underneath shows each day it passes and the concepts that day's plan schedules, landing
on today with a line reporting what was built ("Schedule locked in — *N* concepts across *M*
study days"). The animation is the real card doing real work: the same timeline, the same day
panel, the same "Planned for this day" list a user gets by tapping a future day.

**How the pieces fit**

- `StudyPlanConfigModal` emits `PLAN_LOCKED_EVENT` (`lib/planForming.ts`) on save and closes.
  The modal is opened from four places and none of them own the Study Schedule card, so the
  two are joined by an event rather than by threading a callback through every caller.
- `ReadinessCard` (which owns the card) listens for it, scrolls the card into view, waits a
  beat for the plan to regenerate, and starts the sweep. It renders the day the sweep is on
  rather than mirroring it into `selectedDay`, so the timeline and the panel can never
  disagree by a frame and the sweep doesn't fire a level-up query for every day it passes.
- `hooks/useSchedulePlayback.ts` owns only the day cursor: which day the card is showing,
  whether the sweep has landed, and the summary to report. Under `prefers-reduced-motion` it
  skips the rewind and lands on today immediately.
- `ExamHeatmap` takes `playbackDay` and lights that day's cell in place. Every day between
  today and the exam is already on screen — the timeline is the card's only view — so nothing
  has to scroll for the sweep to be visible: the lit cell is ringed, glowing and slightly
  enlarged, and the day the sweep just left fades out behind it, which is what makes the
  highlight read as moving along the schedule. `playbackStepMs` is published to the cells as
  the `--playback-step` CSS variable so the flare finishes inside the day it belongs to.

**The view-model** is `lib/planForming.ts` (pure, tested):

- `buildPlanFormingDays` inverts `plan.assignments` into one entry per calendar day — including
  the empty days and the tail of buffer days between the ready date and exam day, because the
  gaps are part of what the schedule looks like. Today's row comes from `plan.todaysConcepts`
  rather than the raw assignments, so it matches what the Dashboard shows. The sweep is capped
  at `MAX_FORMING_DAYS` so an exam years out can't sweep forever.
- `buildFormingTimeline` decides when the sweep reaches each day. The whole rewind is held
  inside a fixed budget (`TOTAL_REVEAL_MS`) so a 3-week plan and a 6-month plan finish in
  roughly the same time, and days with nothing scheduled get a slightly shorter beat — plans
  usually *end* in a run of empty buffer days, which is where the sweep starts. The
  discount is deliberately mild: each day still has to register as its own beat, so a sharp
  speed-up over the buffer turns the run into a flicker. The beat is floored at
  `MIN_STEP_MS` (~2 frames) and capped at `MAX_STEP_MS`; on a long plan the floor wins over
  the budget, so a 200-day plan takes somewhat longer than the budget rather than blurring.
- `formingIndexAt` maps elapsed time back to a day index — the day the sweep is *due* on.
  **Every day in the strip is shown.** The hook samples the due day each frame but only ever
  steps its cursor one day toward it, so no day is skipped even when the beat is shorter than
  a frame; a plan whose beats outrun the display just plays at the display's pace. The beat
  itself is published as `SchedulePlayback.stepMs` → `ExamHeatmap`'s `playbackStepMs` →
  `--playback-step`, floored again there so the lit cell's swell can't strobe: at speed a cell
  is released mid-swell and the release transition carries it out, which is the trail that ties
  the days into one travelling highlight.
- Because a day passes in well under the time an entry animation takes, the day panel's
  concept rows just swap while the sweep runs (it reads as scrubbing through the schedule) and
  only flash in on the day it lands on.

# Community strategy: leagues, classes and the Community tab

A review written 2026-11-30, when leagues were set to *Coming soon* and classes were named as
the thing a league will be for (roadmap X14). Nothing here is built beyond that screen. The
decisions it raises are D38 to D41 in `roadmap.md` §6.1.

## 1. What exists today

The app has three social pieces, built separately and pointing in different directions.

| Piece | What it is | Who sees it | Points |
|---|---|---|---|
| **Leagues** (`leagues.md`) | A weekly table of up to 30 students per exam, ranked by quiz XP, tiers Bronze to Diamond | Everyone, as *Coming soon* since 2026-11-30 (`LEAGUES_OPEN`) | Inward: other readers |
| **Community** (`community.md`, X9) | r/actuary's newest posts, meetings, clubs and affiliates, by topic and distance | One approved account (D26) | Outward: where actuaries already gather |
| **Quiz Battle** (`quiz-battle.md`) | Two players racing the same questions; saves nothing | Hidden behind `GAMES_ENABLED` | Inward: one opponent |

Two more facts frame them. Study Mode's job since 2026-11-29 is to build the audience for
Workflows (A14). And the roadmap's own risk table says it plainly: a cohort feature can't be
tested by one person.

## 2. What is wrong with the league as built

1. **It splits a small audience into rooms too small to fill.** One league per exam, then a
   cohort per tier, then 30 to a table. At today's scale the usual table is one person, which
   is what "Nobody else is in your Bronze league yet" means. A table of one teaches a reader
   the feature is empty. Measure it before reopening: members per exam per week, from
   `league_members` (roadmap §7's "League retention by final rank" is still unbuilt).
2. **It borrows a model built for a game with no end.** Duolingo's tiers suit study that goes
   on for years. An actuarial exam has a date. Two candidates sitting Exam 5 in May share far
   more with each other than with a Silver-tier candidate sitting in November.
3. **XP rewards volume.** The table ranks questions answered, weighted a little toward hard
   ones. It says nothing about whether the syllabus is being covered, which is what the rest
   of the app measures (levels, Syllabus %).
4. **It has nothing to do together.** A league is a number beside a name. The design kept it
   that way on purpose (no chat, no profiles), which is right for privacy and wrong for
   a reason to come back.

## 3. Classes give the league its point

The maintainer's direction: classes are taken by joining a league. That turns the league from a
leaderboard into a **cohort**: a group of candidates moving through one exam together, with a
schedule. The leaderboard becomes the small thing inside it rather than the thing itself.

What that suggests for the shape:

- **Group by sitting, not by tier.** A league is "Exam 5, Spring 2027": everyone whose exam
  date is that sitting (the app already knows it, `offeredSittings` in `examFocus.ts`). Classes
  follow the syllabus in the order Today's Study Plan teaches it, so a class on an objective
  lands in the week the plan reaches it. Tiers can stay as a light layer or go (D40).
- **Keep the table, change what it counts.** Inside a cohort, rank by something that predicts
  passing: concepts levelled this week, or plan days kept. One leaderboard per cohort, and no
  second one from Quiz Battle (D36) unless it is the same table.
- **A class runs only when it has a room.** Open a cohort for sign-ups first and hold the class
  when it reaches a minimum. Until then the cohort is a waiting list, which is also the demand
  measure.
- **Start with one exam.** Exam 5 is the natural pilot: it is `ready`, it has the deepest bank,
  the Tutor, the written-answer feedback and Analytics, so a class there has the most to lean
  on.

## 4. Who teaches is the decision that decides everything else

Every other question (price, privacy, platform) follows from this one (D38).

| Option | What it gets right | What it costs |
|---|---|---|
| **Credentialed instructors, paid** | Real teaching; the clearest Pro or paid feature | Recruiting, scheduling and paying people; a solo developer becomes an operator |
| **Partners who already teach** (the Store's sellers, university actuarial clubs listed in Community) | Teaching exists already; the app brings the cohort and the schedule | The class is someone else's product; the app's rule against selling inside it (`store.md`) needs a look |
| **Peer-led study halls** | Cheap; scales with the audience | Quality varies; moderation still needed |
| **Structured sessions with live Q&A** (a set walk through an objective, a host who answers) | Repeatable; closest to the vault's "nothing invented" rule | Still needs a host for every session |

The recommendation is to pilot with a partner or a single credentialed instructor on Exam 5,
and decide paid versus peer once a cohort has run.

## 5. How it fits the Community tab and Workflows

- **Community stays outward.** It answers "where do actuaries already gather". Leagues and
  classes answer "who am I studying this exam with". They should link to each other (a class's
  cohort can see the meetings near them; a CAS affiliate's meeting can be suggested to a
  cohort), but they are two different needs and shouldn't merge into one tab.
- **Where it lives.** League and Community are both rows of You today. If classes ship, the
  league belongs nearer the work: a row on Today for a reader in a cohort ("Class Thursday,
  Objective B"), with You keeping the settings.
- **The bridge to Workflows.** Classes for the upper exams (5 to 9) taught by practising
  actuaries put candidates in a room with the people Workflows is for. A second use is
  continuing education for credentialed actuaries; whether a live class counts toward the
  SOA's or CAS's CE requirements has to be read off their rules before it is said anywhere.

## 6. Privacy and safety

Today a league shares a name, a character and a week's XP, and leaving deletes all three. A
live class shares a face, a voice and what a person types. That is a much larger step and needs
its own design (D41): what is recorded and who keeps it, a code of conduct and who enforces it,
reporting, and what a reader shares by joining. The league's rule should carry over: nothing is
shared until the reader joins, and leaving deletes what they shared.

## 7. Order of work

1. **Coming soon** (built 2026-11-30): the League screen describes leagues and classes; no join.
2. **Sign-up for a cohort**: "Tell me when it's ready" for an exam and sitting, built with
   A15's sign-up for Workflows so both share one table and one email. Sign-ups by exam and
   sitting are the demand measure.
3. **One pilot class**, Exam 5, one sitting, once D38 and D39 are decided.
4. **Leagues reopen as sitting cohorts**, with the table counting what D40 decides.
5. **Community leaves Preview** (D26) once there is a cohort to link it to.

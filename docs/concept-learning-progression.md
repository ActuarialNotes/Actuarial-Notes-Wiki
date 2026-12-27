# Concept Learning Progression

Every concept in the quiz system moves through a five-state mastery ladder. The ladder is designed around the Ebbinghaus forgetting curve: the more you've successfully recalled something, the longer it stays in memory before you need to revisit it.

## The Five States

| State | Meaning |
|---|---|
| **New** | You haven't answered a question on this concept yet |
| **Level 1** | 1 point — concept is on your radar |
| **Level 2** | Reinforced — 2 points, on two different days at least |
| **Level 3** | Mastered — 3 points, on three different days at least |
| **Forgotten** | Mastery was lost due to inactivity or a run of failures |

## Points

Since 2026-12-19 a concept's level is counted in **points** (`quiz/src/lib/mastery.ts`, `points` on `concept_mastery`): **1 point** reaches Level 1, **2** reach Level 2, **3** reach Level 3, and a concept holds at most 3. A record from before then reads its points off its level and its right answers (`pointsOf`); `20261221_mastery_points.sql` wrote them down.

## What an answer counts for

A right answer adds a point, or half of one, to each concept its question is tagged with (`conceptCredits` in `quiz/src/lib/masteryCredit.ts`):

- **A full point** to the question's **main concept** (its `topic`, else its first link), to any tagged concept that fewer than five questions in its bank mainly test (`MIN_MAIN_QUESTIONS`; both worked out when the bank is parsed, `withCreditedLinks`, carried as `credited`), and to **the concept the reader chose to practise**. A concept's Practice and the one search's Practice these N write it into the quiz's address (`practise=`, `practiseQuery`); the store reads it back (`practisedConcepts`, which also reads `concept=`).
- **Half a point** to every other tagged concept.

**A question with lettered parts mainly tests a concept per part** (`quiz/src/lib/partCredit.ts`, 2026-12-27). A CAS paper's parts often test different concepts: (a) the loss ratio method, (b) the pure premium method. Each part gets a main concept of its own, read off its instruction alone (a sample answer names everything in passing): the question's main concept when the instruction names it; else the most specific of the question's tags the instruction names (the one the fewest questions in the bank are tagged with); else the question's main concept. A tag more general than the question's own main concept (tagged on more questions) is never a part's, which keeps "for accident year 2014" from making Accident Year what a part tests, and a hyphen joins words, so "frequency-severity technique" names neither Frequency nor Severity. These count as main concepts everywhere: a full point, `MIN_MAIN_QUESTIONS`, and Today's draw (`mainConceptLinks`). They are worked out with the credited links whenever a bank is parsed (`withCredit`, carried as `Question.partMains`); nothing is written into a question file. `partCredit.test.ts` holds every part's concept to being one of its question's tags, credited and mainly tested.

**Every answer counts**, a question answered again included. From 2026-12-16 to 2026-12-18 only a *fresh* answer did (a waiting time per level, `FRESH_AFTER_DAYS`), and only the main concept moved. Together they left readers practising a concept, fixing a miss and seeing nothing move: the waiting times were invisible, and Practice on a concept served questions that credited it only as a side tag. Half a point keeps the side tag from moving as fast as the concept being tested, and one level a day still keeps a single sitting from climbing the ladder.

**A partly right answer earns its share** (2026-12-24, roadmap L34; `pointsEarned`): the points above times the share of the question's marks earned (`questionCredit`: a multi-part question's parts by their points, a self-graded Partial as half), to the nearest half point. A concept that lettered parts mainly test is marked on **those parts alone** (`conceptAnswers`): with (a) right and (b) wrong, (a)'s concept earns its whole point and (b)'s is a miss. A written part not yet graded says nothing, and any other concept, or one whose parts are all ungraded, takes the whole question's share.

| Marks earned | Main or practised concept | Other tagged concepts |
|---|---|---|
| 75% or more (7 of 8) | 1 | ½ |
| 50% to 74% (4 of 8) | ½ | ½ |
| 25% to 49% | ½ | 0 |
| Under 25% | 0, a miss | 0 |

An answer that earns points is treated as a right answer by the ladder: it ends a run of misses and restarts the decay clock. A question that earns a full point as a whole also ticks its concepts on Today (`rightToday`, which reads the whole question's marks, not each part's). Everything that asks whether the *question* was right still asks for full marks: the correct count, Fix mistakes, the green and red dots, accuracy, XP and the streak. Until then a 7 of 8 counted as a miss for every concept on the question.

A miss counts only at full credit: a missed side tag changes nothing.

## Advancing Through the Levels

- **New or Forgotten → Level 1**: the first whole point, the same day or not.
- **Level 1 → Level 2, Level 2 → Level 3**: when the concept's points reach the next level.
- **One level a day**: a concept moves up at most one level a calendar day — your *local* day, the same one the study plan schedules in. Points earned past the day's level **carry over** (`level_up_at` is when it last moved), so the next right answer on a later day moves it, half a point included. The info button on the concept's row, before a quiz and on the results, says so (`levelWhy`).
- Difficulty does not matter. An earlier version of the ladder required one hard right answer for Level 3, which many concepts couldn't get. It is still recorded (`hard_correct_count`) and still weights XP.

## What the screens show

A concept's level is the **best of its ladders across exams** (`bestMasteryRecord`, `bestMasteryStates`), on the concept's level button (`hooks/useConceptStanding.ts`), its cards, the knowledge graph and the Learning Progress graph alike. Before 2026-12-19 three screens read three rules (the first record found, the latest attempted, the best), so one concept could show two levels.

A level square can show how far a concept is toward the next level, as a fill in the next level's shade from the bottom (`toward`, capped at three quarters so it never passes for the next level). The results screen lists **Your concepts**: each concept the quiz touched, its points gained ("+½") and its level square, moves up first (`conceptRows` in `lib/sessionResults.ts`). Every concept that gained anything, half a point included, is always shown; only concepts that gained nothing fold behind "Show N more" (`conceptRowsShown`). A row carries no explanation: one that didn't move up, there and in the list before the quiz, ends in an info button that says why (`levelWhy`, `components/session/LevelWhyButton.tsx`) and links to How it works' section on levels (`LEVELS_HELP_PATH`).

## Falling Back: A Miss

A second wrong answer in a row at full credit drops a concept **one level** — Level 3 to Level 2, Level 2 to Level 1 — when all of these hold:

- the concept was learned on an earlier day (a level reached today is not taken back on the same day),
- it is the second miss of a run, so one slip drops nothing, a run of misses drops it once, and the rule below takes it from there (in the simulation, dropping on one miss took a learner who already knew Exam P down 34 to 52 times in 60 days, mostly on slips),
- and the lower level's decay window since the last right answer is still open (under 14 days for Level 3, under 7 for Level 2). Past it, decay would take the concept down a second level the moment it is next read, so the miss drops nothing and decay does the work.

Level 1 never drops this way. A drop takes the points to the new level's floor, and the next right answer earns the level back.

## Falling Back: Failures

Three consecutive incorrect answers at full credit on a concept that you previously learned (Level 1 or above) drop it to **Forgotten**. This only triggers if the concept was learned on a prior day; a concept you first encountered today cannot be forgotten in the same session.

A forgotten concept has no points and re-enters the ladder on its next whole point, just like a new one.

## Falling Back: Decay

Even without failures, mastery fades if you don't revisit a concept. The gaps grow longer at higher levels, reflecting that well-recalled material is genuinely more durable:

| Level | Drops to | After |
|---|---|---|
| Level 3 | Level 2 | 30 days without a correct answer |
| Level 2 | Level 1 | 14 more days (44 days total from Level 3) |
| Level 1 | Forgotten | 7 more days (51 days total from Level 3) |

Decay takes the points down with the level, to its floor. It is computed at the moment you open a concept, not on a schedule, so there are no background jobs silently changing your progress.

## The Learning Progress Graph

The concept detail view shows a step-function chart of your mastery over time:

- **Y-axis**: The five levels, from Forgotten (bottom) to Level 3 (top).
- **X-axis**: Calendar dates.
- **Green dots**: Correct answers.
- **Red dots**: Incorrect answers.
- **Step line**: When the state changed and in which direction.

The graph also draws **projected decay steps** — forward-looking dashes that show when your current level will start to slide if you don't revisit the concept. This makes it easy to spot concepts that are about to need attention before they actually decay.

### One concept, several exams

Mastery is stored per exam (see "Which exams are tracked" below), so a concept on more than one syllabus — Probability is on Exam P, MAS-I, MAS-II, Exam 5 and Exam 9 — climbs a separate ladder on each, and each writes its own level-ups. The graph shows the *concept*, so its line is the **best level any of those ladders holds at each moment**, the same rule the level pill beside it uses (`conceptLevelHistory` in `quiz/src/lib/learningHistory.ts`). Each ladder's recorded climbs are first extended to where its mastery row stands now — decay steps where the clock explains the fall, a drop just after the failing answers where three failures in a row do — and a ladder has no say before its first event.

Where the line comes from: every level change a quiz makes — falls to Forgotten included, each step in the order the answers caused it, filed under the exam whose row changed — is appended to `concept_level_events` (`lib/levelEvents.ts`, written by `persistSessionToCloud`). Before that table existed only `daily_completions` was kept, which is the study plan's "done today" checkmark: climbs only, one row per exam, concept and day. History from then is read from it, and `fillLevelGaps` puts back the steps it skipped — wherever an event starts from a level the one before didn't end at (a relearn *from Forgotten* after Level 3), the fall is drawn where decay would have stepped down, or else just before that event. Decay itself is never written; it is always derived from the clock.

Signed out, the same graph is drawn from the browser: levels from `lib/localMasteryStore.ts`, and answers and level changes from `lib/localHistory.ts` (the last 2,000 of each, written since 2026-12-23). A level reached before then shows with no answers under it. Signed in, a record this browser holds that is newer than the account's is read too (`preferNewer`), as the level button does, so the button and the graph agree.

Drawing the ladders' events end to end instead reads as one ladder going down: a concept at Level 2 on Exam P, answered correctly on MAS-I for the first time, logs MAS-I's New → Level 1, and the line stepped from 2 to 1 on a correct answer.

## Concept Aliases

Some concepts are displayed under a short name (e.g. "Price") but stored under their full canonical name (e.g. "Bond Price"). The system resolves aliases automatically so your mastery record follows the concept regardless of which name appears in a question or on the wiki page.

## What "Mastered" Means for the Study Plan

Only Level 3 concepts count as mastered for pacing purposes. Level 1 and Level 2 concepts are still in-progress and will appear in upcoming study plan sessions until they reach Level 3. See [Study Plan Generation](study-plan-generation.md) for how mastery state drives scheduling.

## Which exams are tracked

A mastery row is keyed by `(user, exam id, concept slug)`, and the exam id comes
from the question's `exam:` label through `EXAM_LABEL_TO_ID`
(`quiz/src/lib/examIds.ts` — `"Exam 5"` → `CAS-5`, `"Probability"` → `P`, and so
on). Both mastery write paths in `quizStore` (`upsertMasteryFromResponses` for
signed-in users, `computeMasteryTransitions` for the level-up preview and guests)
**skip a question whose label has no id**, so an exam missing from that map
records question attempts as usual while its concepts sit at New forever. Exam 5
and MAS-II were in exactly that state until the map was completed.

The map is therefore the one place a new exam gets switched on, and
`examIds.test.ts` reads every `exam:` value in `questions/` and fails if one has
no id. Note the id is the **exam-progress key** (`CAS-5`), not the wiki exam id
(`5-1`) — `wikiExamIdToProgressKey` converts between them.

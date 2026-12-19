# Concept Learning Progression

Every concept in the quiz system moves through a five-state mastery ladder. The ladder is designed around the Ebbinghaus forgetting curve: the more you've successfully recalled something, the longer it stays in memory before you need to revisit it.

## The Five States

| State | Meaning |
|---|---|
| **New** | You haven't answered a question on this concept yet |
| **Level 1** | First correct answer — concept is on your radar |
| **Level 2** | Reinforced — you've answered it correctly across two sessions |
| **Level 3** | Mastered — answered correctly three or more times |
| **Forgotten** | Mastery was lost due to inactivity or a run of failures |

## What an answer counts for

Two rules decide whether an answer moves a level at all (`quiz/src/lib/masteryCredit.ts`, 2026-12-16):

- **A question moves its main concept, not everything it is tagged with.** A question is tagged with two to six concepts as often as not, but it mainly tests one: the concept its `topic` names, else its first link (in 4,339 of the bank's 4,426 questions those are the same). An answer moves that concept, and with it any tagged concept that fewer than five questions in the same bank mainly test (`MIN_MAIN_QUESTIONS`): more than half of the tagged concepts (1,144 of 2,203) are never a question's main one, and crediting main concepts alone would have left them at New for good, or unable to reach Level 3 with so few questions to answer. The other tagged concepts are not touched. Nothing is written into a question file, which would put its fact check out of date; the bank's parser works the credited links out (`withCreditedLinks`) and carries them on the question as `credited`. A question made outside the parsed bank — a Tutor part, which already carries only its own concepts — credits everything it is tagged with. `masteryCredit.test.ts` holds the bank to one rule: every concept a bank tags is credited by some question in it.
- **A question with lettered parts mainly tests a concept per part** (`quiz/src/lib/partCredit.ts`, 2026-12-19). A CAS paper's parts often test different concepts: (a) the loss ratio method, (b) the pure premium method. Each part gets a main concept of its own, read off its instruction alone (a sample answer names everything in passing): the question's main concept when the instruction names it; else the most specific of the question's tags the instruction names (the one the fewest questions in the bank are tagged with); else the question's main concept. A tag more general than the question's own main concept (tagged on more questions) is never a part's, which keeps "for accident year 2014" from making Accident Year what a part tests, and a hyphen joins words, so "frequency-severity technique" names neither Frequency nor Severity. Parsing works these out (`withPartMains`, carried as `Question.partMains`), so they count as main concepts for `MIN_MAIN_QUESTIONS` and for Today's draw (`mainConceptLinks`). An answer moves each part's concept by **that part's own result** (`creditedAnswers`): right when every graded part that mainly tests it got full credit, wrong when one didn't, and a written part not yet graded says nothing; any other concept, or one whose parts are all ungraded, takes the whole question's result (full credit or not). On the bank as of this change, 367 of the 1,330 questions with lettered parts have a part on a concept other than the question's own. `partCredit.test.ts` holds every part's concept to being one of its question's tags, credited and mainly tested.
- **Only a fresh answer moves a level.** A question answered again too soon is remembered, not worked out: a right answer on it ends a run of misses and does nothing else — no count, no level, no reset of the decay clock. How soon is too soon depends on the concept's level (`FRESH_AFTER_DAYS`, `isFreshFor`): the same day at New or Forgotten, under **3 days** at Level 1, **7** at Level 2 and **14** at Level 3. Each is shorter than the time the level takes to fade (7, 14 and 30 days), so one question answered at growing gaps (days 1, 4 and 11) can carry a concept to Level 3, while the same quiz taken every day earns nothing past the first. A single window of 21 days, the first version of this rule (2026-12-16 to 2026-12-18), came back after the level it gave had faded, so a concept needed three different questions to reach Level 3 and a quarter of Exam P's concepts never could; a simulation of six kinds of learner showed the syllabus bar topping out near 78%. When each question was last answered comes from the account's `question_responses` (signed in) and this browser's own record (`actuarial_question_answered_v1`, kept for the window only), the later of the two; a quiz finished signed out keeps it on the stored session (`answeredBefore`), so the sync at sign-in judges freshness as the quiz did. This covers Fix mistakes, *Try a similar one* and any question asked again.

## Advancing Through the Levels

Correct answers move a concept up the ladder. A few rules keep the progression meaningful:

- **New → Level 1**: Any correct answer, no matter the difficulty.
- **Level 1 → Level 2**: At least 2 total correct answers on the concept.
- **Level 2 → Level 3**: At least 3 total correct answers. Difficulty does not matter — an earlier version of the ladder also required one hard-difficulty correct answer, but many concepts have no hard question in the bank, which made Level 3 unreachable for them. Question difficulty is still recorded (`hard_correct_count`) as a statistic and still weights XP; it just doesn't gate promotion.
- **One advance per day**: A concept can only move up one level per calendar day — your *local* day, the same one the study plan schedules in — regardless of how many questions you answer. If you answer a concept correctly multiple times in a session, the later answers still count toward your totals — they just don't trigger another level jump until tomorrow.

## Falling Back: A Miss

A second wrong answer in a row, on a fresh question, drops a concept **one level** — Level 3 to Level 2, Level 2 to Level 1 — when all of these hold:

- the concept was learned on an earlier day (a level reached today is not taken back on the same day),
- it is the second miss of a run, so one slip drops nothing, a run of misses drops it once, and the rule below takes it from there (in the simulation, dropping on one miss took a learner who already knew Exam P down 34 to 52 times in 60 days, mostly on slips),
- and the lower level's decay window since the last right answer is still open (under 14 days for Level 3, under 7 for Level 2). Past it, decay would take the concept down a second level the moment it is next read, so the miss drops nothing and decay does the work.

Level 1 never drops this way. The next fresh right answer earns the level back (the count still stands).

## Falling Back: Failures

Three consecutive incorrect answers (fresh or not) on a concept that you previously learned (Level 1 or above) drop it to **Forgotten**. This only triggers if the concept was learned on a prior day; a concept you first encountered today cannot be forgotten in the same session.

A forgotten concept re-enters the ladder on your next correct answer, just like a new one — you earn Level 3 back from scratch.

## Falling Back: Decay

Even without failures, mastery fades if you don't revisit a concept. The gaps grow longer at higher levels, reflecting that well-recalled material is genuinely more durable:

| Level | Drops to | After |
|---|---|---|
| Level 3 | Level 2 | 30 days without a correct answer |
| Level 2 | Level 1 | 14 more days (44 days total from Level 3) |
| Level 1 | Forgotten | 7 more days (51 days total from Level 3) |

Decay is computed at the moment you open a concept, not on a schedule, so there are no background jobs silently changing your progress.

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

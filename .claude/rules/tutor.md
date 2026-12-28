---
paths:
  - "quiz/src/components/tutor/**"
  - "quiz/src/lib/tutor/**"
  - "quiz/src/stores/tutorStore.ts"
  - "quiz/src/hooks/useTutorEngine.ts"
  - "quiz/e2e/tutor.spec.ts"
---

# The Tutor

- `docs/tutor.md` — **the Tutor**, the plan and the build spec: the learning science it is
  built on (retrieval, spacing, successive relearning, interleaving, calibration, worked
  examples), the walk through the exam (phases from the exam date and the syllabus met), the
  *moments* a part is served and the quiet rules that keep it unobtrusive, the item (one
  lettered part of a past paper, its kind read off the command word), the memory model
  (FSRS-4.5, gaps capped by the days left), the diagnosis of what is confusing, and who can
  use it (`TUTOR_STAGE`: preview → beta for Pro → open). Read before touching anything under
  `lib/tutor/`, `components/tutor/` or `tutorStore`.

The reader's own Gem Shop character — the animal and colourway on their account, drawn by the same
`AvatarDisplay` the shop draws (`lib/tutor/character.ts`; the fox until they pick one) — in the
bottom-right corner of every page (`components/tutor/`), for the accounts its
rollout stage admits — **Preview**: `TUTOR_APPROVED_EMAILS` in `lib/tutor/access.ts`, one
account; **Beta** (one line, `TUTOR_STAGE = 'beta'`) adds every Pro subscriber. To anyone else
it doesn't exist and its lazy chunk is never fetched. **Tapped, it says one thing**: one sentence
about what is on screen and at most one button (`tutorSays` in `lib/tutor/says.ts`), the button
opening one past-paper part or a page to read. It has no tabs, no sessions and no plan of its own
(Today owns the day's session). It covers **Exam 5** and is **purely algorithmic**: no model, no generated text — every word of feedback is
the vault's (concept page, sample answer, examiners' report) or a templated sentence about the
candidate's own record (`lib/tutor/says.ts`, `lib/tutor/copy.ts`). `docs/tutor.md` is the full account; four things
to know before changing it:

1. **The engine is `lib/tutor/`, all pure and tested.** `items.ts` (a question's lettered parts
   as items, each part's concepts and kind), `examinerNotes.ts` (the report's lost-credit
   sentences, verbatim), `memory.ts` (FSRS-4.5 + the exam-horizon cap), `log.ts` (the
   append-only event log and its fold — relearning, flags, calibration), `scheduler.ts` (the
   next step: relearn → due → new, page first), `journey.ts` (phases, the exam date),
   `diagnosis.ts` (what is confusing), `moments.ts` (the one time it speaks unasked, after a page is
   read), `context.ts` (what is on screen), `says.ts` (the one line and its button), `bank.ts` (answers into the rest of the app). `tutorVault.test.ts` runs it over the
   real Exam 5 bank.
2. **It keeps a scheduler, never a score.** Levels are the mastery ladder's and readiness is
   `computeExamReadiness`'s; the Tutor prints neither of its own and pays no reward of its own.
   Its answers are banked through `recordReviewAnswers`, one part as a one-part question under
   its question's id with only its own concepts, so they count everywhere a quiz answer does.
3. **Its record is an event log** in localStorage (`actuarial_tutor_v1:<user id>`); everything
   it knows is `foldLog(events, ladderSeeds, now)`. Don't store derived state.
4. **The quiet rules are the feature.** It isn't drawn during a quiz or a battle; no bubble over
   the PDF reader, a focused field or focus mode; bubbles 3 minutes apart; two declines and it
   stops for the day (`moments.ts`). Don't add a second line, a list or a tab to what it says.

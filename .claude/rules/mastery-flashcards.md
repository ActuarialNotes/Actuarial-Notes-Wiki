---
paths:
  - "quiz/src/lib/{mastery,masteryCredit,partCredit,localMasteryStore,dailyProgressStore,flashcardSync,levelUpCeremony,levelEvents}*"
  - "quiz/src/components/{ConceptLevelUpCeremony,FlashcardSync,PreQuizConcepts}*"
  - "quiz/src/hooks/{useConceptMastery,useConceptStanding,useCollectedCards,useFlashcard}*"
  - "quiz/src/stores/quizStore.ts"
  - "quiz/e2e/{collect,partial-points}.spec.ts"
---

# Levels, points and collected cards

- `docs/concept-learning-progression.md` — the 5-state mastery ladder (New → L1 → L2 → L3,
  with Forgotten/decay), implemented in `quiz/src/lib/mastery.ts`

- `docs/flashcard-collection.md` — collecting a card: a concept's card is collected the first
  time it reaches **Level 1** (its first correct answer) — no check, no modal, no lock.
  `collectLevelledConcepts` in `stores/quizStore.ts` collects and decks it and marks the
  transition `collected`, which is what makes `ConceptLevelUpCeremony` play the collect
  animation on /review — each concept an outlined card whose edge is traced, one on its own
  or several in one grid, then Continue; the pace is `lib/levelUpCeremony.ts`. The ceremony plays for every
  concept the quiz levelled up (`ceremonyMoves` in `lib/sessionResults.ts`, since 2026-12-19); every
  move up is also a row under the results' **Levelled up**. Before a quiz, `components/PreQuizConcepts.tsx` lists every concept the quiz
  tests, with the points a perfect score would give it and the level it would reach where it moves
  (`perfectScoreOutcomes` read through `conceptRows(…, { all: true })`), as plain text (no row opens anything; the quiz's concept popup has no Practice, `noPractice`).

- `masteryCredit.ts` — **what an answer counts for** (`docs/concept-learning-progression.md`, "Points"
  and "What an answer counts for"): a concept's level is **points** (1 reaches Level 1, 2 Level 2, 3
  Level 3; `points` and `level_up_at` on `concept_mastery`, `pointsOf` in `mastery.ts`), and a right
  answer gives a **full point** (`FULL_CREDIT`) to a question's **main concept** (its `topic`, else
  its first link), to any tagged concept fewer than `MIN_MAIN_QUESTIONS` (5) questions in its bank
  mainly test (both worked out when the bank is parsed, `withCreditedLinks`, carried as
  `Question.credited`; nothing is written to a question file) and to the concept the reader chose
  to practise (`practise=` in the quiz's address, `practiseQuery` / `practisedConcepts`), and to **each lettered
  part's main concept** (`lib/partCredit.ts`: the most specific tag the part's instruction names, never one
  more general than the question's own; carried as `Question.partMains`, and marked on its own parts alone,
  `conceptAnswers`; every parse of a bank goes through `withCredit`), and
  **half a point** (`HALF_CREDIT`) to every other tag (`conceptCredits`). A partly right answer earns that share, to the nearest half (`pointsEarned`: 7 of 8 marks earn 1), and is a miss only when it earns none. Every answer counts, one
  answered again included (the waiting times of 2026-12-16 to 12-18 are gone); one level a day still
  holds, the points past it carried to the next day. A miss counts only at full credit; a second in
  a row drops Level 2 or 3 one level (`dropsOnMiss` in `mastery.ts`). A concept's level on screen is
  the best of its ladders across exams (`bestMasteryRecord`, `hooks/useConceptStanding.ts`), and the
  results list **Your concepts** with the points each gained (`conceptRows` in `sessionResults.ts`).
  `masteryCredit.test.ts` holds the bank to leaving no tagged concept without a full point somewhere.

- `flashcardSync.ts` — cross-device persistence for the flashcard state: the collected
  set (`hooks/useCollectedCards`) and the deck / custom order
  (`hooks/useFlashcards`). Both stores stay synchronous and localStorage-first; this
  module holds the pure merge functions and the Supabase reads/writes against
  `user_collected_cards` / `user_flashcards` (row per card, so
  two devices converge instead of clobbering). `hooks/useFlashcardSync.ts` orchestrates
  it, mounted at the app root as `components/FlashcardSync.tsx`. The rule to keep in mind:
  local state is unioned into the server **once per device per user** (so guest work
  survives sign-in), and after that the server wins — see `docs/flashcard-collection.md`.

- `localMasteryStore.ts` / `dailyProgressStore.ts` — localStorage-backed offline fallbacks that sync with Supabase

// Daily-quest catalogue (roadmap P1.4), authored as data.
//
// Quests are what turn the flat gem economy (earn on quiz completion, spend in
// the Store) into a daily loop: each day a small board of goals is generated,
// advances as quizzes complete, and pays gems + XP when the student collects a
// cleared quest. The *mechanics* (board generation, tallies, claiming) are pure
// and live in lib/quests.ts — this file only declares the quests themselves, so
// tuning the economy or adding a quest is a data edit, not a logic change.
//
// Design constraints (see the roadmap's risk register):
//   • Targets assume a normal day is a handful of questions: the highest core
//     target is 5 correct answers, not a grind.
//   • Rewards must reinforce the learning model, not fight it: the special
//     quests reward hard questions, reviving decayed concepts, climbing the
//     mastery ladder, and focusing on today's study plan — never raw volume
//     alone. Revive/focus quests only appear when the student's actual mastery
//     state / plan makes them achievable (see QuestContext in lib/quests.ts).
//   • Economy sizing (docs/gem-economy.md): an answer pays 10 gems a point of
//     credit, so a default 25-minute session pays about 30 from answers and a
//     day's quests about 200 more. The Gem Shop's 28,000 or so gems of
//     characters, skins, items and the custom banner then take three to four
//     months of daily study, about one exam's, to collect.
//   • The database pays these rewards, from its own copy
//     (quest_gem_rewards in supabase/migrations/20261130_gem_economy.sql);
//     gemEconomy.test.ts holds the two to each other. A focus quest pays
//     FOCUS_QUEST_GEMS, which the migration's claim_quest_gems also names.

/** What a quest counts. Evaluated from a completed quiz in lib/quests.ts. */
export type QuestKind =
  | 'correct' // correct answers, any difficulty
  | 'hard_correct' // correct answers on hard questions
  | 'revive' // correct answers on concepts that had decayed to Forgotten
  | 'level_up' // concepts advanced up the mastery ladder
  | 'perfect_quiz' // quizzes of ≥ PERFECT_QUIZ_MIN questions, all answered correctly
  | 'concept_correct' // correct answers on one specific concept (from today's plan)

export interface QuestDef {
  /** Stable id — persisted in user_quests progress, so never reuse or rename. */
  id: string
  title: string
  /** One-line goal shown under the title. */
  description: string
  kind: QuestKind
  /** How many `kind` events clear the quest. */
  target: number
  /** Gem payout on collection. */
  gems: number
  /** XP payout on collection. */
  xp: number
  /** For kind 'concept_correct': the concept name the quest counts answers on. */
  concept?: string
}

/** Minimum quiz length for a perfect run to count (blocks 1-question freebies). */
export const PERFECT_QUIZ_MIN = 3

/** Quests on a day's board: one core + two personalized/special slots. */
export const DAILY_QUEST_COUNT = 3

/**
 * Core pool — always-achievable volume quests. Exactly one is picked per day so
 * every day has a quest any student can clear regardless of their mastery state:
 * only targets today's session can reach are drawn (coreTargetCap in
 * lib/gemEconomy.ts), so a 2-question Exam 5 session gets First Steps.
 */
export const CORE_QUESTS: readonly QuestDef[] = [
  {
    id: 'core-correct-2',
    title: 'First Steps',
    description: 'Answer 2 questions correctly',
    kind: 'correct',
    target: 2,
    gems: 80,
    xp: 25,
  },
  {
    id: 'core-correct-3',
    title: 'Warm-Up',
    description: 'Answer 3 questions correctly',
    kind: 'correct',
    target: 3,
    gems: 100,
    xp: 30,
  },
  {
    id: 'core-correct-4',
    title: 'On a Roll',
    description: 'Answer 4 questions correctly',
    kind: 'correct',
    target: 4,
    gems: 120,
    xp: 35,
  },
  {
    id: 'core-correct-5',
    title: 'Question Crusher',
    description: 'Answer 5 questions correctly',
    kind: 'correct',
    target: 5,
    gems: 150,
    xp: 40,
  },
]

/**
 * Revive ladder — only on the board when the student actually has concepts
 * decayed to Forgotten. The board generator picks the largest target covered by
 * the number of forgotten concepts due (3 forgotten → Memory Medic), so the
 * quest is always genuinely achievable.
 */
export const REVIVE_QUESTS: readonly QuestDef[] = [
  {
    id: 'revive-1',
    title: 'Back From the Brink',
    description: 'Answer a question on a Forgotten concept correctly',
    kind: 'revive',
    target: 1,
    gems: 120,
    xp: 35,
  },
  {
    id: 'revive-2',
    title: 'Second Wind',
    description: 'Answer 2 questions on Forgotten concepts correctly',
    kind: 'revive',
    target: 2,
    gems: 180,
    xp: 50,
  },
  {
    id: 'revive-3',
    title: 'Memory Medic',
    description: 'Answer 3 questions on Forgotten concepts correctly',
    kind: 'revive',
    target: 3,
    gems: 240,
    xp: 65,
  },
]

/**
 * Generic special pool — always-eligible retention quests that fill whatever
 * board slots the personalized revive/focus quests don't take. Ordered with
 * kinds interleaved on purpose: the rotation scans this list from a hashed
 * start index, so adjacent entries sharing a kind would otherwise never appear
 * together.
 */
export const SPECIAL_QUESTS: readonly QuestDef[] = [
  {
    id: 'hard-2',
    title: 'Heavy Lifting',
    description: 'Answer 2 hard questions correctly',
    kind: 'hard_correct',
    target: 2,
    gems: 150,
    xp: 40,
  },
  {
    id: 'levelup-2',
    title: 'Ladder Climber',
    description: 'Level up 2 concepts',
    kind: 'level_up',
    target: 2,
    gems: 140,
    xp: 40,
  },
  {
    id: 'perfect-1',
    title: 'Flawless',
    description: `Finish a quiz of ${PERFECT_QUIZ_MIN}+ questions with a perfect score`,
    kind: 'perfect_quiz',
    target: 1,
    gems: 180,
    xp: 50,
  },
  {
    id: 'hard-3',
    title: 'Boss Fight',
    description: 'Answer 3 hard questions correctly',
    kind: 'hard_correct',
    target: 3,
    gems: 200,
    xp: 55,
  },
  {
    id: 'levelup-3',
    title: 'Momentum',
    description: 'Level up 3 concepts',
    kind: 'level_up',
    target: 3,
    gems: 180,
    xp: 50,
  },
]

/** What a study-plan focus quest pays. */
export const FOCUS_QUEST_GEMS = 140

/**
 * A study-plan focus quest, generated (not authored) for one of today's planned
 * concepts — e.g. "Answer 2 questions on Sample Space correctly". The id embeds
 * the concept so progress keys stay unambiguous within the day.
 */
export function makeConceptQuest(concept: string): QuestDef {
  const slug = concept.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  return {
    id: `concept-${slug}`,
    title: 'Topic Focus',
    description: `Answer 2 questions on ${concept} correctly`,
    kind: 'concept_correct',
    target: 2,
    gems: FOCUS_QUEST_GEMS,
    xp: 40,
    concept,
  }
}

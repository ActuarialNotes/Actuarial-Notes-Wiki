// The gem economy's rules (docs/gem-economy.md). The database pays and charges
// (supabase/migrations/20261130_gem_economy.sql); this module is the same
// rules on the reader's side, so a screen can say what a quiz earned or how
// far away a goal is before the server answers. gemEconomy.test.ts holds the
// numbers here, the shop's prices and the quests' rewards to the migration.

import { questionCredit, type Question, type SelfGrade } from '@/lib/parser'
import { questionPoints } from '@/lib/quizScore'

/** Gems for one point of credit: a right answer on a 1-point question. */
export const GEMS_PER_POINT = 10
/** A question is worth at most this many points of gems. */
export const MAX_POINTS_PER_QUESTION = 10
/** The most one quiz can pay. */
export const MAX_SESSION_GEMS = 1000

/** A streak freeze's price, and how many can be held. */
export const STREAK_FREEZE_PRICE = 500
export const MAX_STREAK_FREEZES = 2

/** What one answer is worth: its credit (0 to 1) and its question's points. */
export interface AnswerWorth {
  credit: number
  points: number
}

export function answerWorth(
  q: Question,
  chosen: string | null | undefined,
  manualGrades: Record<string, SelfGrade>,
): AnswerWorth {
  return { credit: questionCredit(q, chosen, manualGrades), points: questionPoints(q) }
}

/** A quiz's gems from its answers' worth: award_session_gems's rule. */
export function gemsForAnswers(answers: readonly AnswerWorth[]): number {
  const points = answers.reduce((sum, a) => {
    const credit = Math.min(Math.max(a.credit, 0), 1)
    const pts = Math.min(Math.max(a.points, 0), MAX_POINTS_PER_QUESTION)
    return sum + credit * pts
  }, 0)
  return Math.min(MAX_SESSION_GEMS, Math.round(GEMS_PER_POINT * points))
}

/** A quiz's gems from its questions and responses. */
export function sessionGems(
  questions: readonly Question[],
  responses: Record<string, { chosen: string | null } | undefined>,
  manualGrades: Record<string, SelfGrade>,
): number {
  return gemsForAnswers(questions.map(q => answerWorth(q, responses[q.id]?.chosen, manualGrades)))
}

/** A payment from the ledger, as the pace reads it. */
export interface GemAward {
  amount: number
  created_at: string
}

/** How many recent days the pace looks back over. */
export const PACE_WINDOW_DAYS = 14

/**
 * Gems earned per day studied, over the last two weeks: the total paid,
 * over the days that paid anything. Null with no history to go on.
 */
export function gemPace(
  awards: readonly GemAward[],
  now: Date = new Date(),
  dayOf: (d: Date) => string = d => d.toISOString().slice(0, 10),
): number | null {
  const since = now.getTime() - PACE_WINDOW_DAYS * 86_400_000
  const days = new Set<string>()
  let total = 0
  for (const a of awards) {
    const at = new Date(a.created_at)
    if (!(at.getTime() >= since) || !(a.amount > 0)) continue
    total += a.amount
    days.add(dayOf(at))
  }
  return days.size > 0 ? total / days.size : null
}

/** Days of study a gap of gems is at a pace: at least 1, null with no pace. */
export function daysAway(gap: number, pace: number | null): number | null {
  if (gap <= 0) return 0
  if (pace == null || !(pace > 0)) return null
  return Math.max(1, Math.ceil(gap / pace))
}

/**
 * The largest "answer N correctly" target today's session can clear: about
 * three in four of its questions, never below 2. Null when the session's size
 * isn't known, which leaves every core quest in the draw.
 */
export function coreTargetCap(sessionQuestions: number | null | undefined): number | null {
  if (sessionQuestions == null || !(sessionQuestions > 0)) return null
  return Math.max(2, Math.round(sessionQuestions * 0.75))
}

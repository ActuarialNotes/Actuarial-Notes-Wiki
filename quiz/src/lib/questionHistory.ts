/**
 * **One question's attempts** (docs/quiz-history.md, "One question's
 * attempts"): every answer the reader has given to a question, for the
 * Attempts row of Question info. Pure: `hooks/useQuestionHistory.ts` reads the
 * rows, `components/QuestionHistoryRow.tsx` draws them.
 */

import type { AnswerState } from './answerState'
import { responseState, type ResponseRow } from './quizHistory'
import { formatClock } from './quizTiming'
import { formatCheckedDate } from './verification'

export type QuestionHistoryRow =
  Pick<ResponseRow, 'chosen_answer' | 'is_correct' | 'credit' | 'time_spent_seconds'> & { answered_at: string }

export interface QuestionAttempt {
  /** When it was answered, ISO. */
  at: string
  state: AnswerState
  /** How long the answer took; null when no time was kept. */
  seconds: number | null
}

/** The attempts newest first, led by the one just made in a quiz that isn't saved yet. */
export function questionAttempts(
  rows: readonly QuestionHistoryRow[],
  current?: QuestionAttempt | null,
): QuestionAttempt[] {
  const saved = rows
    .map(row => ({
      at: row.answered_at,
      state: responseState(row),
      seconds: row.time_spent_seconds && row.time_spent_seconds > 0 ? row.time_spent_seconds : null,
    }))
    .sort((a, b) => Date.parse(b.at) - Date.parse(a.at))
  return current ? [current, ...saved] : saved
}

/** The reader's own day: "Today", "Yesterday", else "18 Oct 2026" as the sheet's other dates read. */
export function attemptDay(at: string, now: Date): string {
  const key = (d: Date) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
  const day = key(new Date(at))
  if (day === key(now)) return 'Today'
  if (day === key(new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1))) return 'Yesterday'
  return formatCheckedDate(day) ?? ''
}

/** "3:24"; null when no time was kept. */
export function attemptTime(attempt: Pick<QuestionAttempt, 'seconds'>): string | null {
  return attempt.seconds === null ? null : formatClock(attempt.seconds)
}

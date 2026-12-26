// Daily level-up completions — stored per calendar day in localStorage.
// Written by quizStore on quiz completion; read by TodayCard for real-time display.

import type { MasteryState } from '@/lib/mastery'
import { localDayKey } from '@/lib/streak'

/**
 * The day every key in this module is bucketed by — the user's *local* calendar
 * day, the same string `todayISO()` (lib/studyPlan) produces and the same one
 * `daily_completions.day` is written with. Keying off UTC instead would roll
 * today's bucket over in the early evening for anyone west of Greenwich, so the
 * Today card would tick itself off with yesterday's work while the Study
 * Schedule — which is drawn from local dates — showed nothing on today's square.
 */
function dayKey(): string {
  return localDayKey(new Date())
}

export interface DailyLevelUp {
  conceptSlug: string
  from: MasteryState
  to: MasteryState
  at: string  // ISO timestamp
  /** exam_progress key the advance was credited to. Set on rows read back from
   *  `daily_completions`; absent on the device-local records written here, which
   *  aren't exam-scoped and so apply to whichever plan asks. */
  examId?: string
}

export const LEVELUP_EVENT = 'actuarial_levelup'

function todayKey(): string {
  return 'actuarial_daily_levelups_' + dayKey()
}

export function readTodayLevelUps(): DailyLevelUp[] {
  try {
    const raw = localStorage.getItem(todayKey())
    return raw ? (JSON.parse(raw) as DailyLevelUp[]) : []
  } catch {
    return []
  }
}

function todayGemsKey(): string {
  return 'actuarial_daily_gems_' + dayKey()
}

export function getDailyGems(): number {
  try {
    return parseInt(localStorage.getItem(todayGemsKey()) ?? '0', 10) || 0
  } catch { return 0 }
}

export function addDailyGems(amount: number): void {
  if (amount <= 0) return
  try {
    localStorage.setItem(todayGemsKey(), String(getDailyGems() + amount))
  } catch { /* quota exceeded */ }
}

// Daily quiz stats (correct / total) — device-local, reset per calendar day.
const DAILY_QUIZ_EVENT = 'actuarial_daily_quiz_stats'

interface DailyQuizStats {
  correct: number
  total: number
  /** Correct answers by the quiz's exam label. */
  byExam?: Record<string, number>
}

/**
 * Today's correct answers on one exam. Stats kept before they were split by
 * exam say nothing about which, so they count for none.
 */
export function dailyCorrectFor(stats: DailyQuizStats, exam: string | null): number {
  if (exam === null) return stats.correct
  return stats.byExam?.[exam] ?? 0
}

function todayQuizStatsKey(): string {
  return 'actuarial_daily_quiz_stats_' + dayKey()
}

export function getDailyQuizStats(): DailyQuizStats {
  try {
    const raw = localStorage.getItem(todayQuizStatsKey())
    return raw ? (JSON.parse(raw) as DailyQuizStats) : { correct: 0, total: 0 }
  } catch {
    return { correct: 0, total: 0 }
  }
}

export function addDailyQuizStats(correct: number, total: number, exam: string | null = null): void {
  if (total <= 0) return
  try {
    const prev = getDailyQuizStats()
    const byExam = { ...prev.byExam }
    if (exam) byExam[exam] = (byExam[exam] ?? 0) + correct
    const next: DailyQuizStats = { correct: prev.correct + correct, total: prev.total + total, byExam }
    localStorage.setItem(todayQuizStatsKey(), JSON.stringify(next))
    window.dispatchEvent(new CustomEvent(DAILY_QUIZ_EVENT, { detail: next }))
  } catch { /* quota exceeded */ }
}

export { DAILY_QUIZ_EVENT }

// Questions served today (correct, wrong or skipped) — device-local, reset per
// calendar day. Written by quizStore on quiz completion; read when a Today's
// Plan quiz is built so a re-launch ("Continue Studying") draws questions the
// user hasn't already seen today instead of replaying the same set. Device-local
// like the rest of this module: a second device just starts from a clean slate,
// which only costs a possible repeat.
const ANSWERED_EVENT = 'actuarial_daily_answered'

// Plenty for a day of study, and keeps the entry small enough not to threaten
// the localStorage quota. Oldest IDs fall off first.
const ANSWERED_LIMIT = 1000

function todayAnsweredKey(): string {
  return 'actuarial_daily_answered_' + dayKey()
}

export function readTodayAnsweredIds(): string[] {
  try {
    const raw = localStorage.getItem(todayAnsweredKey())
    return raw ? (JSON.parse(raw) as string[]) : []
  } catch {
    return []
  }
}

export function appendTodayAnsweredIds(ids: string[]): void {
  if (ids.length === 0) return
  try {
    const merged = [...new Set([...readTodayAnsweredIds(), ...ids])]
    const trimmed = merged.length > ANSWERED_LIMIT ? merged.slice(-ANSWERED_LIMIT) : merged
    localStorage.setItem(todayAnsweredKey(), JSON.stringify(trimmed))
    window.dispatchEvent(new CustomEvent(ANSWERED_EVENT, { detail: trimmed }))
  } catch { /* quota exceeded */ }
}

// Each answer today on this device, right or wrong, in the order it was given:
// what Today reads to tick a concept whose latest answer today was right, even
// when the answer moved no level (an answer on a question answered earlier the
// same day never does — lib/masteryCredit.ts). Read by `rightToday` in
// lib/sessionDraw.ts. Fires ANSWERED_EVENT, as the answered ids do.

/** One answer: the question's id and whether it was right. */
export type TodayResult = readonly [questionId: string, correct: boolean]

function todayResultsKey(): string {
  return 'actuarial_daily_results_' + dayKey()
}

export function readTodayResults(): TodayResult[] {
  try {
    const raw = localStorage.getItem(todayResultsKey())
    const parsed: unknown = raw ? JSON.parse(raw) : []
    if (!Array.isArray(parsed)) return []
    return parsed.filter((r): r is [string, boolean] =>
      Array.isArray(r) && typeof r[0] === 'string' && typeof r[1] === 'boolean')
  } catch {
    return []
  }
}

export function appendTodayResults(results: readonly TodayResult[]): void {
  if (results.length === 0) return
  try {
    const merged = [...readTodayResults(), ...results]
    const trimmed = merged.length > ANSWERED_LIMIT ? merged.slice(-ANSWERED_LIMIT) : merged
    localStorage.setItem(todayResultsKey(), JSON.stringify(trimmed))
    window.dispatchEvent(new CustomEvent(ANSWERED_EVENT))
  } catch { /* quota exceeded */ }
}

/**
 * A quiz's results as today's record keeps them. A question got wrong and then
 * put right on the one **Try a similar one** queued after it (`similarOf`: the
 * queued question's id to the missed one's) is right for today, straight after
 * that answer: the app offered the second question as the way to correct the
 * first. A chain of them corrects every miss in it. Only today's record says
 * so: the miss itself stays on the mistakes list until it is answered right.
 */
export function withCorrections(
  results: readonly TodayResult[],
  similarOf: Readonly<Record<string, string>>,
): TodayResult[] {
  const right = new Map(results)
  const out: TodayResult[] = []
  for (const result of results) {
    out.push(result)
    if (!result[1]) continue
    const walked = new Set([result[0]])
    let missed = similarOf[result[0]]
    while (missed !== undefined && !walked.has(missed)) {
      walked.add(missed)
      if (right.get(missed) === false) out.push([missed, true])
      missed = similarOf[missed]
    }
  }
  return out
}

export { ANSWERED_EVENT }

export function appendTodayLevelUps(levelUps: DailyLevelUp[]): void {
  if (levelUps.length === 0) return
  try {
    const existing = readTodayLevelUps()
    // De-duplicate: skip if same conceptSlug+to already present
    const seen = new Set(existing.map(e => `${e.conceptSlug}::${e.to}`))
    const fresh = levelUps.filter(lu => !seen.has(`${lu.conceptSlug}::${lu.to}`))
    if (fresh.length === 0) return
    const updated = [...existing, ...fresh]
    localStorage.setItem(todayKey(), JSON.stringify(updated))
    window.dispatchEvent(new CustomEvent(LEVELUP_EVENT, { detail: updated }))
  } catch { /* quota exceeded */ }
}

// **How did the exam go?** (roadmap L18, decision D34; docs/learning-review.md §3.8)
//
// The app had no record of whether anyone passed, so nothing it claims about
// readiness could be checked. Once an exam date the reader set has gone by,
// Today asks once: Passed, Didn't pass, Didn't sit or Rather not say, with
// "Still waiting for results" putting the question off. No score is asked
// for. The answer is private to the account and used only in aggregate.
//
// This module is the rule, pure: which of the reader's exams to ask about,
// from when, and what an answer is stored as. `hooks/useExamOutcomes.ts` keeps
// the answers (the browser, and `exam_outcomes` for an account) and
// `components/today/ExamOutcomeNotice.tsx` asks.

import type { ExamSitting } from '../data/examSittings'
import { sittingContains } from '../data/examSittings'
import type { SittingDetails } from '../data/examSittingDetails'

/** The answers the question offers. */
export const EXAM_OUTCOMES = ['passed', 'not-passed', 'did-not-sit', 'rather-not-say'] as const
export type ExamOutcome = typeof EXAM_OUTCOMES[number]

/**
 * What is kept for one exam date: an answer, or `waiting` (results not out)
 * with the day to ask again. Keyed by the exam and the date it was set for,
 * so a reader who resits is asked again about the next date.
 */
export interface OutcomeRecord {
  exam_id: string
  exam_date: string
  outcome: ExamOutcome | 'waiting'
  /** For `waiting`: the first day to ask again (ISO). */
  ask_after?: string | null
  /** ISO timestamp. */
  answered_at: string
}

/** The exam a reader has on their list: its key, status and date. */
export interface OutcomeExamRow {
  exam_id: string
  status: string
  target_date: string | null
}

/** "Still waiting for results" asks again this many days later, unless results are due later still. */
export const WAITING_DAYS = 14
/** The ✕ puts the question away for this many days, on this device. */
export const LATER_DAYS = 7
/** An exam date further back than this is too old to ask about. */
export const MAX_AGE_DAYS = 365

function addDays(dateISO: string, days: number): string {
  const d = new Date(`${dateISO}T00:00:00Z`)
  d.setUTCDate(d.getUTCDate() + days)
  return d.toISOString().slice(0, 10)
}

function daysBetween(from: string, to: string): number {
  return Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86_400_000)
}

/**
 * The first results date the publisher printed for the sitting the exam date
 * falls in, or null. Read from the transcribed details only: a results date
 * that isn't published is never guessed.
 */
export function resultsDateFor(
  examId: string,
  examDate: string,
  sittings: readonly ExamSitting[],
  detailsFor: (examId: string, sitting: ExamSitting) => SittingDetails | null,
): string | null {
  let best: string | null = null
  for (const s of sittings) {
    if (s.examId !== examId || !sittingContains(s, examDate)) continue
    const details = detailsFor(examId, s)
    for (const m of details?.milestones ?? []) {
      if (m.kind !== 'results' || m.date < examDate) continue
      if (!best || m.date < best) best = m.date
    }
  }
  return best
}

/**
 * The first day to ask about an exam date: the day after it, or the
 * published results date when there is one and it is later.
 */
export function askFrom(examDate: string, resultsDate: string | null): string {
  const next = addDays(examDate, 1)
  return resultsDate && resultsDate > next ? resultsDate : next
}

/** The record for one exam date, the newest kept. */
export function recordFor(records: readonly OutcomeRecord[], examId: string, examDate: string): OutcomeRecord | null {
  let found: OutcomeRecord | null = null
  for (const r of records) {
    if (r.exam_id !== examId || r.exam_date !== examDate) continue
    if (!found || r.answered_at > found.answered_at) found = r
  }
  return found
}

export interface OutcomeQuestion {
  examId: string
  examDate: string
}

/**
 * Which exam to ask about today, or null. An exam still being studied whose
 * date has gone by, from `askFrom`, not answered, not waiting, not put away
 * on this device, and less than a year back. The oldest such date first.
 */
export function outcomeToAsk(
  rows: readonly OutcomeExamRow[],
  records: readonly OutcomeRecord[],
  today: string,
  resultsDate: (examId: string, examDate: string) => string | null,
  laterUntil: Readonly<Record<string, string>> = {},
): OutcomeQuestion | null {
  let pick: OutcomeQuestion | null = null
  for (const row of rows) {
    const date = row.target_date
    if (row.status !== 'in_progress' || !date || date >= today) continue
    if (daysBetween(date, today) > MAX_AGE_DAYS) continue
    if (askFrom(date, resultsDate(row.exam_id, date)) > today) continue
    const later = laterUntil[outcomeKey(row.exam_id, date)]
    if (later && later > today) continue
    const kept = recordFor(records, row.exam_id, date)
    if (kept && (kept.outcome !== 'waiting' || (kept.ask_after ?? '') > today)) continue
    if (!pick || date < pick.examDate) pick = { examId: row.exam_id, examDate: date }
  }
  return pick
}

/** The key one exam date is kept under in the browser. */
export function outcomeKey(examId: string, examDate: string): string {
  return `${examId}|${examDate}`
}

/** The record an answer is kept as. */
export function outcomeRecord(
  question: OutcomeQuestion,
  outcome: ExamOutcome | 'waiting',
  now: Date,
  resultsDate: string | null,
): OutcomeRecord {
  const today = now.toISOString().slice(0, 10)
  let askAfter: string | null = null
  if (outcome === 'waiting') {
    const again = addDays(today, WAITING_DAYS)
    askAfter = resultsDate && resultsDate > again ? resultsDate : again
  }
  return {
    exam_id: question.examId,
    exam_date: question.examDate,
    outcome,
    ask_after: askAfter,
    answered_at: now.toISOString(),
  }
}

/** The day the ✕ puts the question away until. */
export function laterDate(today: string): string {
  return addDays(today, LATER_DAYS)
}

/** Records read back from the browser, the malformed ones dropped. */
export function parseOutcomeRecords(raw: string | null): OutcomeRecord[] {
  if (!raw) return []
  let data: unknown
  try { data = JSON.parse(raw) } catch { return [] }
  if (!Array.isArray(data)) return []
  const out: OutcomeRecord[] = []
  for (const r of data) {
    if (!r || typeof r !== 'object') continue
    const o = r as Record<string, unknown>
    const outcome = o.outcome
    if (typeof o.exam_id !== 'string' || typeof o.exam_date !== 'string' || typeof o.answered_at !== 'string') continue
    if (outcome !== 'waiting' && !(EXAM_OUTCOMES as readonly unknown[]).includes(outcome)) continue
    out.push({
      exam_id: o.exam_id,
      exam_date: o.exam_date,
      outcome: outcome as OutcomeRecord['outcome'],
      ask_after: typeof o.ask_after === 'string' ? o.ask_after : null,
      answered_at: o.answered_at,
    })
  }
  return out
}

/** The browser's records and the account's, one per exam date, the newest winning. */
export function mergeOutcomeRecords(a: readonly OutcomeRecord[], b: readonly OutcomeRecord[]): OutcomeRecord[] {
  const byKey = new Map<string, OutcomeRecord>()
  for (const r of [...a, ...b]) {
    const key = outcomeKey(r.exam_id, r.exam_date)
    const kept = byKey.get(key)
    if (!kept || r.answered_at > kept.answered_at) byKey.set(key, r)
  }
  return [...byKey.values()]
}

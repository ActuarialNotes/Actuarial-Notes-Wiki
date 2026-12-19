/**
 * Pro extended by hand (docs/pro-extensions.md): the maintainer gives an
 * account Pro through its next exam sitting, the reader is emailed and sees a
 * notice on Today, and Settings says how long Pro runs.
 *
 * Pure, and with no runtime imports: `quiz/scripts/extend-pro.mjs` loads this
 * file and `data/examSittings.ts` straight into Node (which strips the types),
 * so the plan a grant is made from is the one tested here, read off the app's
 * own sittings table.
 */

import type { ExamSitting } from '../data/examSittings'

/** An `exam_progress` row, as the grant reads it. */
export interface ExtensionExamRow {
  exam_id: string
  status: string
  target_date: string | null
}

export interface SittingExtensionPlan {
  /** The exam_progress key. */
  examId: string
  /** The date the reader set. */
  examDate: string
  /** The sitting holding that date, when the sittings table has one. */
  sittingStart: string | null
  sittingEnd: string | null
  /** The last day of Pro: the sitting's last day, else the exam date. */
  through: string
  /** The end of `through` anywhere on earth, as stored in current_period_end. */
  until: string
}

/** The end of an ISO date anywhere on earth (UTC-12), as an ISO timestamp. */
export function endOfDayAnywhere(date: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error(`Not a date: ${date}`)
  return new Date(`${date}T23:59:59-12:00`).toISOString()
}

function holds(s: ExamSitting, date: string): boolean {
  return s.endDate ? date >= s.startDate && date <= s.endDate : date === s.startDate
}

/**
 * Pro through the reader's next sitting: the nearest exam still being studied
 * whose date is today or later, and the sitting window that date falls in, so a
 * reader who moves their day inside the window keeps Pro. With no window on
 * file for the date, Pro runs through the date itself. Null when the reader has
 * no upcoming exam date.
 */
export function planSittingExtension(
  rows: readonly ExtensionExamRow[],
  sittings: readonly ExamSitting[],
  today: string,
): SittingExtensionPlan | null {
  const next = rows
    .filter(r => r.status === 'in_progress' && r.target_date && r.target_date >= today)
    .sort((a, b) => (a.target_date as string).localeCompare(b.target_date as string))[0]
  if (!next) return null
  const examDate = next.target_date as string
  const windows = sittings
    .filter(s => s.examId === next.exam_id && holds(s, examDate))
    // The widest window holding the date: a CBT window over its paper day.
    .sort((a, b) => (b.endDate ?? b.startDate).localeCompare(a.endDate ?? a.startDate))
  const sitting = windows[0] ?? null
  const through = sitting ? (sitting.endDate ?? sitting.startDate) : examDate
  return {
    examId: next.exam_id,
    examDate,
    sittingStart: sitting?.startDate ?? null,
    sittingEnd: sitting ? (sitting.endDate ?? sitting.startDate) : null,
    through,
    until: endOfDayAnywhere(through),
  }
}

/** Whether `until` gives the account more time than it has. */
export function extendsPro(currentEnd: string | null, until: string, now = Date.now()): boolean {
  const from = currentEnd ? Math.max(new Date(currentEnd).getTime(), now) : now
  return new Date(until).getTime() > from
}

// ── What the reader sees ─────────────────────────────────────────────────────

/** A `pro_extensions` row, as the app reads it. */
export interface ProExtension {
  id: string
  new_end: string
  through_date: string
  exam_id: string | null
  sitting_start: string | null
  sitting_end: string | null
  note: string | null
  created_at: string
  seen_at: string | null
}

/** "February 15, 2027", for a calendar date, the same in every time zone. */
export function longDate(date: string): string {
  return new Date(`${date}T00:00:00`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}

/** "Feb 15, 2027". */
export function shortDate(date: string): string {
  return new Date(`${date}T00:00:00`).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
}

/** "February 4 to 15, 2027", or two full dates when the months differ. */
export function sittingSpan(start: string, end: string): string {
  if (start === end) return longDate(start)
  const [sy, sm] = start.split('-')
  const [ey, em] = end.split('-')
  if (sy === ey && sm === em) {
    const month = new Date(`${start}T00:00:00`).toLocaleDateString('en-US', { month: 'long' })
    return `${month} ${Number(start.slice(8))} to ${Number(end.slice(8))}, ${ey}`
  }
  return `${longDate(start)} to ${longDate(end)}`
}

/**
 * The extension in force: the newest one whose end is the account's current
 * end. One given before a later code or subscription changed the end no longer
 * says how long Pro runs.
 */
export function extensionInForce(rows: readonly ProExtension[], currentPeriodEnd: string | null): ProExtension | null {
  if (!currentPeriodEnd) return null
  const end = new Date(currentPeriodEnd).getTime()
  const newest = [...rows].sort((a, b) => b.created_at.localeCompare(a.created_at))[0]
  return newest && new Date(newest.new_end).getTime() === end ? newest : null
}

/** The notice on Today, for an extension the reader hasn't dismissed. */
const EXAM_NAME_EXCEPTIONS: Record<string, string> = {
  'CAS-PCPA': 'PCPA',
  'CAS-DA': 'Exam DISC-DA',
  'CAS-RM': 'Exam DISC-RM',
  'CAS-IA': 'Exam DISC-IA',
  'CAS-APC': 'Course on Professionalism',
}

/**
 * "Exam FM", for an exam_progress key: the name the email prints (mirrored as
 * `examLabel` in supabase/functions/extend-pro), so every screen agrees with it.
 */
export function extensionExamName(key: string): string {
  const named = EXAM_NAME_EXCEPTIONS[key]
  if (named) return named
  const code = key.replace(/^(CAS|CIA|FSA)-/, '')
  if (/-M\d$/.test(code) || code.startsWith('VEE-')) return code
  return `Exam ${code}`
}

/** "We’ve extended your Actuarial Notes Pro to cover your Exam FM sitting, February 4 to 15, 2027." */
export function extensionCovers(ext: Pick<ProExtension, 'exam_id' | 'sitting_start' | 'sitting_end'>): string {
  const exam = ext.exam_id ? extensionExamName(ext.exam_id) : null
  if (!exam) return 'We’ve extended your Actuarial Notes Pro.'
  const span = ext.sitting_start && ext.sitting_end ? `, ${sittingSpan(ext.sitting_start, ext.sitting_end)}` : ''
  return `We’ve extended your Actuarial Notes Pro to cover your ${exam} sitting${span}.`
}

/** The notice on Today: the email's words. */
export function extensionNotice(ext: ProExtension): { title: string; lines: string[] } {
  return {
    title: `Congratulations! Your Pro subscription has been extended to ${longDate(ext.through_date)}.`,
    lines: [
      `${extensionCovers(ext)} You can see the expiry date any time in Settings.`,
      'Thank you for your support.',
    ],
  }
}

/** The Pro popup's line in Settings, under "Expires <date>." */
export function extensionSheetLine(ext: ProExtension): string {
  return `${extensionCovers(ext)} It doesn’t renew, and you won’t be charged.`
}

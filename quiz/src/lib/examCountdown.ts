// The exam countdown email (docs/exam-countdown-email.md): one email, sent once
// per exam date, to an account that set its exam date long before the exam and
// hasn't practiced since the day it signed up. It goes out when the exam comes
// within COUNTDOWN_DAYS, the point at which early planners who did come back
// came back, and links to Today on that exam.
//
// This module is the rule. The exam-countdown-email edge function can't import
// from quiz/src, so countdownExams, countdownSubject and countdownDaysBetween are
// mirrored there verbatim and held to these by duplicationContracts.test.ts.

/** The email goes out once the exam is this many days away or fewer. */
export const COUNTDOWN_DAYS = 60

/** An account counts as an early planner when its exam was more than this many days off at sign-up. */
export const EARLY_LEAD_DAYS = 60

/**
 * Nothing is sent inside the last week: a reader who hasn't practiced since
 * signing up gets little from a plan with days left, and the email would read
 * as nagging.
 */
export const LAST_SEND_DAYS = 7

export interface CountdownAccount {
  /** The account's sign-up date, YYYY-MM-DD (UTC). */
  signupDate: string
  /** Has the account answered a question on any day after its sign-up date? */
  practicedSince: boolean
  /** Has the reader turned these emails off? */
  optedOut: boolean
}

export interface CountdownExamRow {
  /** exam_progress key: `FM`, `CAS-5`, … */
  examId: string
  status: string
  /** exam_progress.target_date, YYYY-MM-DD, or null. */
  targetDate: string | null
}

export interface CountdownExam {
  examId: string
  targetDate: string
  daysLeft: number
}

/** Whole days from one YYYY-MM-DD date to another; 0 for a date that doesn't parse. */
export function countdownDaysBetween(fromISO: string, toISO: string): number {
  const from = Date.parse(`${fromISO}T00:00:00Z`)
  const to = Date.parse(`${toISO}T00:00:00Z`)
  if (Number.isNaN(from) || Number.isNaN(to)) return 0
  return Math.round((to - from) / 86_400_000)
}

/** The send log's key for one exam date: a new date is a new email. */
export function countdownKey(examId: string, targetDate: string): string {
  return `${examId}|${targetDate}`
}

/**
 * The exams one account's email names today, nearest first; empty when it gets
 * none. An exam is named when the reader is studying it, its date was more than
 * EARLY_LEAD_DAYS past the sign-up date, it is now between LAST_SEND_DAYS and
 * COUNTDOWN_DAYS away, and no email has been sent for that exam and date.
 * An account that has practiced since its sign-up day, or turned the email
 * off, gets none.
 */
export function countdownExams(
  account: CountdownAccount,
  exams: readonly CountdownExamRow[],
  sentKeys: ReadonlySet<string>,
  today: string,
): CountdownExam[] {
  if (account.optedOut || account.practicedSince) return []
  const out: CountdownExam[] = []
  for (const e of exams) {
    if (e.status !== 'in_progress' || !e.targetDate) continue
    if (countdownDaysBetween(account.signupDate, e.targetDate) <= EARLY_LEAD_DAYS) continue
    const daysLeft = countdownDaysBetween(today, e.targetDate)
    if (daysLeft < LAST_SEND_DAYS || daysLeft > COUNTDOWN_DAYS) continue
    if (sentKeys.has(countdownKey(e.examId, e.targetDate))) continue
    out.push({ examId: e.examId, targetDate: e.targetDate, daysLeft })
  }
  return out.sort((a, b) => a.daysLeft - b.daysLeft || a.examId.localeCompare(b.examId))
}

/**
 * The subject line. One exam: "Exam FM is 52 days away". Several on one day:
 * "Exam MAS-I and Exam MAS-II are 44 days away". Several on different days:
 * the nearest leads, "Exam FM is 52 days away, and 1 more exam".
 */
export function countdownSubject(exams: readonly { label: string; daysLeft: number }[]): string {
  if (exams.length === 0) return ''
  const days = (n: number) => (n === 1 ? '1 day' : `${n} days`)
  const first = exams[0]
  if (exams.every(e => e.daysLeft === first.daysLeft)) {
    const names = exams.map(e => e.label)
    const joined = names.length === 1
      ? names[0]
      : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`
    return `${joined} ${names.length === 1 ? 'is' : 'are'} ${days(first.daysLeft)} away`
  }
  const more = exams.length - 1
  return `${first.label} is ${days(first.daysLeft)} away, and ${more} more exam${more === 1 ? '' : 's'}`
}

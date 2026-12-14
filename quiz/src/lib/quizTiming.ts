// The timed-quiz budget: how long a set of questions would get on the real
// paper, and the clock that counts it down.
//
// Every figure below is transcribed from the exam's own "Format and pacing"
// guide in the vault (`Guides/<exam page>/Format and pacing.md`) — or, for
// an exam with no guide yet, its syllabus page's own statement — never
// estimated: the sitting's length over what it is budgeted by. A multiple-choice
// paper is budgeted per *question* — each is worth the same — and a written one
// per *point*, because its questions run from half a point to several and the
// guide says to pace by the marks, not the count. A question whose exam isn't
// in the table gives the quiz no budget at all rather than an invented one.

import type { QuizMode } from './parser'

export interface ExamPace {
  /** The sitting's length, in minutes. */
  minutes: number
  /** What the sitting is divided over. */
  per: 'question' | 'point'
  /** How many of them the sitting holds. */
  units: number
  /** For a paper paced by the point: how many questions it sets, when its source says. */
  questions?: number
}

/** Keyed by a question's `exam` field. */
export const EXAM_PACE: Record<string, ExamPace> = {
  // Guides/Exam P-1 (SOA): 3 hours, 30 multiple-choice questions.
  'Probability': { minutes: 180, per: 'question', units: 30 },
  // Guides/Exam FM-2 (SOA): 2.5 hours, 30 multiple-choice questions.
  'Financial Mathematics': { minutes: 150, per: 'question', units: 30 },
  // No format guide yet; the SOA's own syllabus (`Exam FAM (SOA).md`, its
  // opening line): three and one-half hours, 34 multiple-choice questions.
  'Exam FAM': { minutes: 210, per: 'question', units: 34 },
  // No format guide yet; the SOA's own syllabus (`Exam SRM (SOA).md`, its
  // opening line): three and one-half hours, 35 multiple-choice questions.
  'Exam SRM': { minutes: 210, per: 'question', units: 35 },
  // No format guide yet; the SOA's own syllabus (`Exam ASTAM (SOA).md`, its
  // opening line): a three-hour written exam of six questions, 60 points.
  'Exam ASTAM': { minutes: 180, per: 'point', units: 60, questions: 6 },
  // ALTAM's syllabus (`Exam ALTAM (SOA).md`) says the same: three hours, six
  // questions, 60 points.
  'Exam ALTAM': { minutes: 180, per: 'point', units: 60, questions: 6 },
  // Guides/Exam MAS-I (CAS): 4 hours, 45 multiple-choice questions.
  'Exam MAS-I': { minutes: 240, per: 'question', units: 45 },
  // Guides/Exam MAS-II (CAS): 4 hours, 45 multiple-choice questions.
  'Exam MAS-II': { minutes: 240, per: 'question', units: 45 },
  // Guides/Exam 5 (CAS): a 4-hour written paper worth roughly 55 points.
  'Exam 5': { minutes: 240, per: 'point', units: 55 },
  // No format guide yet. The CAS's Fall 2026 content outline gives the exam
  // 4 hours and no point total; the fourteen released papers (Fall 2012–Fall
  // 2019, each a 4-hour paper) ran 67 to 87 points and 24 to 31 questions,
  // 1,076.5 points and 376 questions in all (their covers, transcribed in
  // docs/question-sources.md, Appendix A §1) — about 77 points in 27 questions.
  'Exam 6U': { minutes: 240, per: 'point', units: 77, questions: 27 },
  // Exams 6C, 7, 8 and 9 have no format guide. Each exam page gives the sitting
  // 4 hours and no point total; the total is the latest released paper's, from
  // the CAS's pass-mark tables (`data/casPassMarks.json`), and its question
  // count that paper's in the bank (Exam 7's and 8's counting the questions
  // since moved to Exam 9).
  // Exam 6-Canada, Fall 2019: 70.25 points, 31 questions.
  'Exam 6C': { minutes: 240, per: 'point', units: 70.25, questions: 31 },
  // Exam 7, Spring 2019: 54.75 points, 21 questions.
  'Exam 7': { minutes: 240, per: 'point', units: 54.75, questions: 21 },
  // Exam 8, Fall 2019: 52.5 points, 19 questions.
  'Exam 8': { minutes: 240, per: 'point', units: 52.5, questions: 19 },
  // Exam 9, Spring 2019: 52.5 points, 19 questions.
  'Exam 9': { minutes: 240, per: 'point', units: 52.5, questions: 19 },
  // The DISCs have no format guide; CAS's DISC page (transcribed in
  // `data/examSittingDetails.ts`): "100 minutes to complete 75
  // application-based multiple-choice questions" — each of the three alike.
  'Exam DISC-DA': { minutes: 100, per: 'question', units: 75 },
  'Exam DISC-RM': { minutes: 100, per: 'question', units: 75 },
  'Exam DISC-IA': { minutes: 100, per: 'question', units: 75 },
  // The CIA's syllabus (`Exam F1PC (CIA).md`): "an open-book, four-hour exam".
  // It gives no point total; the one released paper with sample solutions,
  // June 2025, is 10 questions and 80 points (its question headings).
  'Exam F1PC': { minutes: 240, per: 'point', units: 80, questions: 10 },
}

/** Seconds a pace allows per question (or per point). */
export function secondsPerUnit(pace: ExamPace): number {
  return (pace.minutes * 60) / pace.units
}

/**
 * The points a question counts for on a paper paced by the point. A sample set
 * that prints no point value is filed `points: 0` rather than given an invented
 * one, and counts as the paper's average question — its points over its question
 * count (ASTAM's 60 over 6), or 1 where the source gives no count.
 */
export function pointsForPace(points: number, pace: Pick<ExamPace, 'units' | 'questions'>): number {
  if (points > 0) return points
  return pace.questions ? pace.units / pace.questions : 1
}

export function paceForExam(exam: string | null | undefined): ExamPace | null {
  if (!exam) return null
  return EXAM_PACE[exam] ?? null
}

/**
 * The time a set of questions gets, in whole seconds — each question at its own
 * exam's pace, so a mixed set is still budgeted fairly. Null when any question's
 * exam has no pace, or the set is empty: no timer is better than a wrong one.
 */
export function timeAllowanceSeconds(
  questions: readonly { exam: string; points: number }[],
): number | null {
  if (questions.length === 0) return null
  let total = 0
  for (const q of questions) {
    const pace = paceForExam(q.exam)
    if (!pace) return null
    const units = pace.per === 'point' ? pointsForPace(q.points, pace) : 1
    total += units * secondsPerUnit(pace)
  }
  return Math.round(total)
}

/** "6:00 per question", "4:22 per point" — the pace as the settings menu says it. */
export function formatPace(pace: ExamPace): string {
  return `${formatClock(Math.round(secondsPerUnit(pace)))} per ${pace.per}`
}

/**
 * The pace as said under the Timed switch: per question, and for a paper paced
 * by the point, the point's clock and what an average question gets over
 * `questions` — the draw's count where the caller knows it, else the paper's
 * ("4:34 per point · about 9 min a question").
 */
export function formatPaceDetail(pace: ExamPace, questions: number | undefined = pace.questions): string {
  const line = formatPace(pace)
  if (pace.per !== 'point' || !questions) return line
  const perQuestion = Math.round(pace.minutes / questions)
  return `${line} · about ${perQuestion} min a question`
}

/** A duration as a clock: "4:05", "1:02:09". Negative input is read as its size. */
export function formatClock(totalSeconds: number): string {
  const s = Math.floor(Math.abs(totalSeconds))
  const hours = Math.floor(s / 3600)
  const minutes = Math.floor((s % 3600) / 60)
  const seconds = s % 60
  const ss = String(seconds).padStart(2, '0')
  if (hours > 0) return `${hours}:${String(minutes).padStart(2, '0')}:${ss}`
  return `${minutes}:${ss}`
}

export type TimerTone = 'normal' | 'low' | 'over'

/**
 * How the clock should read: `low` for the last tenth of the budget (never less
 * than the last minute), `over` once it has run out — the quiz carries on, and
 * the clock counts the overrun rather than snatching the paper away.
 */
export function timerTone(remainingSeconds: number, allowanceSeconds: number): TimerTone {
  if (remainingSeconds <= 0) return 'over'
  if (remainingSeconds <= Math.max(60, allowanceSeconds * 0.1)) return 'low'
  return 'normal'
}

// ── The reader's choice ─────────────────────────────────────────────────────
// Per mode, like the reveal choice: a practice exam is the natural thing to sit
// against the clock, a quiz is not, and turning one on shouldn't turn on both.

export const TIMED_STORAGE_KEY = 'actuarial_quiz_timed_v1'

type StoredTimed = Partial<Record<QuizMode, boolean>>

function parseStored(raw: string | null): StoredTimed {
  if (!raw) return {}
  try {
    const parsed = JSON.parse(raw) as unknown
    if (!parsed || typeof parsed !== 'object') return {}
    const out: StoredTimed = {}
    for (const mode of ['quiz', 'mock-exam'] as const) {
      const value = (parsed as Record<string, unknown>)[mode]
      if (typeof value === 'boolean') out[mode] = value
    }
    return out
  } catch {
    return {}
  }
}

/** The stored choice for `mode`; untimed unless the reader said otherwise. */
export function timedFromStored(raw: string | null, mode: QuizMode): boolean {
  return parseStored(raw)[mode] ?? false
}

export function storedWithTimed(raw: string | null, mode: QuizMode, timed: boolean): string {
  return JSON.stringify({ ...parseStored(raw), [mode]: timed })
}

export function loadTimed(mode: QuizMode): boolean {
  try {
    return timedFromStored(localStorage.getItem(TIMED_STORAGE_KEY), mode)
  } catch {
    return false
  }
}

export function saveTimed(mode: QuizMode, timed: boolean): void {
  try {
    localStorage.setItem(TIMED_STORAGE_KEY, storedWithTimed(localStorage.getItem(TIMED_STORAGE_KEY), mode, timed))
  } catch {
    /* ignore quota/private-mode errors */
  }
}

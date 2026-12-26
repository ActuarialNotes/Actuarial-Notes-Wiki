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
  // The CAS has released no 6I paper. Its 4 hours are the content outline's,
  // and the points and questions are the CAS's own 6I Sample Exam's.
  'Exam 6I': { minutes: 240, per: 'point', units: 58, questions: 26 },
  // PCPA's exam, the first of its two parts: 2 hours, 40 questions (its outline,
  // transcribed in `data/examSittingDetails.ts`).
  'Exam PCPA': { minutes: 120, per: 'question', units: 40 },
  // The DISCs have no format guide; CAS's DISC page (transcribed in
  // `data/examSittingDetails.ts`): "100 minutes to complete 75
  // application-based multiple-choice questions" — each of the three alike.
  'Exam DISC-DA': { minutes: 100, per: 'question', units: 75 },
  'Exam DISC-RM': { minutes: 100, per: 'question', units: 75 },
  'Exam DISC-IA': { minutes: 100, per: 'question', units: 75 },
  // The CIA's syllabi (`Exam F1PC (CIA).md`, …): "an open-book, four-hour exam".
  // They give no point total; each exam's one released paper with sample solutions,
  // from 2025, is 80 points (its question headings, as are the question counts).
  'Exam F1PC': { minutes: 240, per: 'point', units: 80, questions: 10 },
  'Exam F2PC': { minutes: 240, per: 'point', units: 80, questions: 10 },
  'Exam F3PC': { minutes: 240, per: 'point', units: 80, questions: 11 },
  'Exam F1FIE': { minutes: 240, per: 'point', units: 80, questions: 12 },
  'Exam F2FIE': { minutes: 240, per: 'point', units: 80, questions: 11 },
  'Exam F3FIE': { minutes: 240, per: 'point', units: 80, questions: 10 },
  'Exam F1GB': { minutes: 240, per: 'point', units: 80, questions: 12 },
  'Exam F2GB': { minutes: 240, per: 'point', units: 80, questions: 10 },
  'Exam F3GB': { minutes: 240, per: 'point', units: 80, questions: 10 },
  'Exam F1ILA': { minutes: 240, per: 'point', units: 80, questions: 11 },
  'Exam F2ILA': { minutes: 240, per: 'point', units: 80, questions: 10 },
  'Exam F3ILA': { minutes: 240, per: 'point', units: 80, questions: 10 },
  'Exam F1RET': { minutes: 240, per: 'point', units: 80, questions: 10 },
  'Exam F2RET': { minutes: 240, per: 'point', units: 80, questions: 10 },
  'Exam F3RET': { minutes: 240, per: 'point', units: 80, questions: 10 },
  // "An open-book, six-hour exam": four hours on the common section and two on the
  // specialized one. May 2025 set 25 points a question, four common and two specialized.
  'Exam ACIA-CAPSTONE': { minutes: 360, per: 'point', units: 150, questions: 6 },
  // The FSA courses. Each one's introductory study note (2026–27): "three hours of
  // written-answer questions worth 50 points". The question counts are the averages
  // of the papers sat since November 2025, off their covers.
  'Exam CFE-101': { minutes: 180, per: 'point', units: 50, questions: 4 },
  'Exam CFE-201': { minutes: 180, per: 'point', units: 50, questions: 5 },
  'Exam CP-311': { minutes: 180, per: 'point', units: 50, questions: 6 },
  'Exam CP-312': { minutes: 180, per: 'point', units: 50, questions: 6 },
  'Exam CP-321': { minutes: 180, per: 'point', units: 50, questions: 8 },
  'Exam CP-341': { minutes: 180, per: 'point', units: 50, questions: 8 },
  'Exam CP-351': { minutes: 180, per: 'point', units: 50, questions: 8 },
  'Exam GH-101': { minutes: 180, per: 'point', units: 50, questions: 7 },
  'Exam GH-201C': { minutes: 180, per: 'point', units: 50, questions: 6 },
  'Exam GH-201U': { minutes: 180, per: 'point', units: 50, questions: 6 },
  'Exam GH-301': { minutes: 180, per: 'point', units: 50, questions: 7 },
  'Exam GI-101': { minutes: 180, per: 'point', units: 50, questions: 11 },
  'Exam GI-201': { minutes: 180, per: 'point', units: 50, questions: 12 },
  'Exam GI-301': { minutes: 180, per: 'point', units: 50, questions: 11 },
  'Exam GI-302': { minutes: 180, per: 'point', units: 50, questions: 10 },
  'Exam ILA-101': { minutes: 180, per: 'point', units: 50, questions: 7 },
  'Exam ILA-201I': { minutes: 180, per: 'point', units: 50, questions: 6 },
  'Exam ILA-201U': { minutes: 180, per: 'point', units: 50, questions: 6 },
  'Exam INV-101': { minutes: 180, per: 'point', units: 50, questions: 9 },
  'Exam INV-201': { minutes: 180, per: 'point', units: 50, questions: 7 },
  'Exam RET-101': { minutes: 180, per: 'point', units: 50, questions: 7 },
  'Exam RET-201': { minutes: 180, per: 'point', units: 50, questions: 7 },
  'Exam RET-301': { minutes: 180, per: 'point', units: 50, questions: 7 },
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

/**
 * The time a **drawn Practice Exam** gets, the same figure on the Quiz
 * screen's row, its popup and the clock. A paper paced by the point (Exam 5,
 * ALTAM, ASTAM, F1PC) is drawn toward its point total and lands near it, not on
 * it, so its time is the sitting's own (Exam 5: four hours) rather than the
 * draw's points; a paper paced by the question gets its pace for each of
 * `count` questions. Null with no pace on file. A past paper sat whole is not
 * a draw: its clock is `timeAllowanceSeconds` of its own questions.
 */
export function practiceExamSeconds(exam: string | null | undefined, count: number): number | null {
  const pace = paceForExam(exam)
  if (!pace || count <= 0) return null
  if (pace.per === 'point') return pace.minutes * 60
  return Math.round(count * secondsPerUnit(pace))
}

/** "6:00 per question", "4:22 per point" — the pace as the settings menu says it. */
export function formatPace(pace: ExamPace): string {
  return `${formatClock(Math.round(secondsPerUnit(pace)))} per ${pace.per}`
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

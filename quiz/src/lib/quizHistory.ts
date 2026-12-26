/**
 * **Quiz history** (Pro, docs/quiz-history.md): every quiz the reader has
 * finished, as rows of `quiz_sessions` and `question_responses`, and one quiz
 * read back into the shape the results screen draws.
 *
 * Pure: `hooks/useQuizHistory.ts` reads the tables, `pages/QuizHistory.tsx`
 * draws the list and `pages/QuizHistoryResult.tsx` hands a rebuilt quiz to the
 * results screen (`pages/Review.tsx`).
 */

import { answerStateFromCredit, type AnswerState } from './answerState'
import type { MasteryState } from './mastery'
import type { Question, QuizMode, SelfGrade } from './parser'

// ── What was sat ─────────────────────────────────────────────────────────────

/**
 * `quiz_sessions.kind`. `review` is answers banked one at a time (the Tutor, a
 * class, a question's own page): they are not a quiz and the history leaves
 * them out.
 */
export type SessionKind = 'session' | 'quiz' | 'practice-exam' | 'review'

export type HistoryKind = Exclude<SessionKind, 'review'>

export const KIND_LABEL: Record<HistoryKind, string> = {
  session: "Today's session",
  quiz: 'Quiz',
  'practice-exam': 'Practice Exam',
}

/** What a finished quiz was: Today's session (it has steps), a Practice Exam, or a quiz. */
export function sessionKind(mode: QuizMode, steps: readonly unknown[] | null | undefined): HistoryKind {
  if (steps && steps.length > 0) return 'session'
  return mode === 'mock-exam' ? 'practice-exam' : 'quiz'
}

/** A row's kind; one written before kinds were kept reads by its mode. */
export function kindOf(row: { kind: string | null; mode: string }): HistoryKind | null {
  if (row.kind === 'review') return null
  if (row.kind === 'session' || row.kind === 'quiz' || row.kind === 'practice-exam') return row.kind
  return row.mode === 'mock-exam' ? 'practice-exam' : 'quiz'
}

/** `quiz_sessions.sitting` for a whole paper: '2019' or '2019 Spring'. */
export function sittingValue(sitting: { year: number; session?: string } | null): string | null {
  if (!sitting) return null
  return sitting.session ? `${sitting.year} ${sitting.session}` : String(sitting.year)
}

/** The paper's name on a row: "Spring 2019 paper", "2019 paper". */
export function sittingTitle(sitting: string): string {
  const [year, ...rest] = sitting.trim().split(/\s+/)
  const season = rest.join(' ')
  return season ? `${season} ${year} paper` : `${year} paper`
}

// ── The rows read ────────────────────────────────────────────────────────────

export interface SessionRow {
  id: string
  mode: string
  kind: string | null
  sitting: string | null
  exam: string | null
  topic: string | null
  total_questions: number
  correct_count: number
  time_taken_seconds: number | null
  completed_at: string
  points_earned: number | null
  points_possible: number | null
}

export interface ResponseRow {
  session_id: string
  question_id: string
  chosen_answer: string | null
  is_correct: boolean
  credit: number | null
  points: number | null
  position: number | null
  time_spent_seconds: number | null
}

/** One answer's state: its credit where kept, else right or wrong; no answer is unanswered. */
export function responseState(row: Pick<ResponseRow, 'chosen_answer' | 'is_correct' | 'credit'>): AnswerState {
  if (row.chosen_answer === null) return 'unanswered'
  if (row.credit !== null && row.credit !== undefined) return answerStateFromCredit(row.credit)
  return row.is_correct ? 'correct' : 'incorrect'
}

export type StateCounts = Record<AnswerState, number>

export function countStates(rows: readonly Pick<ResponseRow, 'chosen_answer' | 'is_correct' | 'credit'>[]): StateCounts {
  const counts: StateCounts = { correct: 0, incorrect: 0, partial: 0, unanswered: 0, ungraded: 0 }
  for (const row of rows) counts[responseState(row)] += 1
  return counts
}

// ── A row of the list ────────────────────────────────────────────────────────

export interface HistoryEntry {
  id: string
  at: string
  kind: HistoryKind
  exam: string | null
  /** The row's name: its kind. */
  title: string
  /** What it covered: a paper, a topic, or nothing. */
  detail: string | null
  questions: number
  earned: number
  possible: number
  /** Every question was worth one point, so the score is "7 of 10" with no unit. */
  unitPoints: boolean
  seconds: number | null
}

/**
 * A session as a row of the list. The score is the one the results screen
 * printed (`points_earned`); a row written before it was kept is scored by
 * its whole-question count.
 */
export function historyEntry(row: SessionRow): HistoryEntry | null {
  const kind = kindOf(row)
  if (!kind) return null
  const kept = row.points_earned !== null && row.points_possible !== null && row.points_possible > 0
  const earned = kept ? Number(row.points_earned) : row.correct_count
  const possible = kept ? Number(row.points_possible) : row.total_questions
  const detail = kind === 'practice-exam' && row.sitting
    ? sittingTitle(row.sitting)
    : kind === 'quiz' ? row.topic : null
  return {
    id: row.id,
    at: row.completed_at,
    kind,
    exam: row.exam,
    title: KIND_LABEL[kind],
    detail: detail || null,
    questions: row.total_questions,
    earned,
    possible,
    unitPoints: !kept || possible === row.total_questions,
    seconds: row.time_taken_seconds,
  }
}

/** "7 of 10", "38.25 of 55.5 points". */
export function scoreLabel(entry: Pick<HistoryEntry, 'earned' | 'possible' | 'unitPoints'>): string {
  const round = (n: number) => String(Math.round(n * 100) / 100)
  return `${round(entry.earned)} of ${round(entry.possible)}${entry.unitPoints ? '' : ' points'}`
}

// ── The filters ──────────────────────────────────────────────────────────────

export type KindFilter = 'all' | HistoryKind
export type SpanFilter = 7 | 30 | 90 | 'all'

export const KIND_FILTERS: readonly { value: KindFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'session', label: KIND_LABEL.session },
  { value: 'quiz', label: KIND_LABEL.quiz },
  { value: 'practice-exam', label: KIND_LABEL['practice-exam'] },
]

export const SPAN_FILTERS: readonly { value: SpanFilter; label: string }[] = [
  { value: 7, label: '7 days' },
  { value: 30, label: '30 days' },
  { value: 90, label: '90 days' },
  { value: 'all', label: 'All time' },
]

export interface HistoryFilters {
  kind: KindFilter
  span: SpanFilter
  /** Every exam rather than the exam in focus. */
  allExams: boolean
}

export const DEFAULT_FILTERS: HistoryFilters = { kind: 'all', span: 30, allExams: false }

/** The filters an address carries: `?kind=quiz&span=90&exams=all`. */
export function filtersFrom(params: URLSearchParams): HistoryFilters {
  const kind = params.get('kind')
  const span = params.get('span')
  return {
    kind: KIND_FILTERS.some(k => k.value === kind) ? kind as KindFilter : DEFAULT_FILTERS.kind,
    span: span === 'all' ? 'all' : span === '7' ? 7 : span === '90' ? 90 : DEFAULT_FILTERS.span,
    allExams: params.get('exams') === 'all',
  }
}

/** The filters written onto an address, leaving out what is the default. */
export function filtersInto(params: URLSearchParams, filters: HistoryFilters): URLSearchParams {
  const next = new URLSearchParams(params)
  const put = (key: string, value: string | null) => (value === null ? next.delete(key) : next.set(key, value))
  put('kind', filters.kind === DEFAULT_FILTERS.kind ? null : filters.kind)
  put('span', filters.span === DEFAULT_FILTERS.span ? null : String(filters.span))
  put('exams', filters.allExams ? 'all' : null)
  return next
}

/** The earliest time a span reaches back to, ISO; null for all time. */
export function spanStart(span: SpanFilter, now: Date): string | null {
  if (span === 'all') return null
  return new Date(now.getTime() - span * 86_400_000).toISOString()
}

export function matchesKind(entry: Pick<HistoryEntry, 'kind'>, kind: KindFilter): boolean {
  return kind === 'all' || entry.kind === kind
}

// ── The summary ──────────────────────────────────────────────────────────────

export interface HistorySummary {
  quizzes: number
  questions: number
  /** Points kept over points possible, 0–100; null with nothing scored. */
  pointsPct: number | null
  seconds: number
}

export function summarize(entries: readonly HistoryEntry[]): HistorySummary {
  let questions = 0
  let earned = 0
  let possible = 0
  let seconds = 0
  for (const e of entries) {
    questions += e.questions
    earned += e.earned
    possible += e.possible
    seconds += e.seconds ?? 0
  }
  return {
    quizzes: entries.length,
    questions,
    pointsPct: possible > 0 ? Math.round((earned / possible) * 100) : null,
    seconds,
  }
}

/** Each quiz's score as a share, oldest first, for the summary's columns. */
export function scoreColumns(entries: readonly HistoryEntry[], max = 30): number[] {
  return entries
    .filter(e => e.possible > 0)
    .slice(0, max)
    .map(e => e.earned / e.possible)
    .reverse()
}

// ── Words ────────────────────────────────────────────────────────────────────

const WEEKDAY = new Intl.DateTimeFormat('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
const WITH_YEAR = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
const CLOCK = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit' })

function dayKey(d: Date): string {
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`
}

/** The day a quiz was finished on, as a reader says it: Today, Yesterday, Mon, Dec 7, Dec 7, 2025. */
export function dayLabel(at: string, now: Date): string {
  const d = new Date(at)
  if (dayKey(d) === dayKey(now)) return 'Today'
  const yesterday = new Date(now)
  yesterday.setDate(now.getDate() - 1)
  if (dayKey(d) === dayKey(yesterday)) return 'Yesterday'
  return d.getFullYear() === now.getFullYear() ? WEEKDAY.format(d) : WITH_YEAR.format(d)
}

export function clockLabel(at: string): string {
  return CLOCK.format(new Date(at))
}

/** "14 min", "3 hr 52 min"; "18 hr" for a total. */
export function hoursMinutes(seconds: number): string {
  const minutes = Math.round(seconds / 60)
  if (minutes < 60) return `${minutes} min`
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  return rest === 0 ? `${hours} hr` : `${hours} hr ${rest} min`
}

/** The list's entries grouped under the day each was finished, newest first. */
export function byDay<T extends { at: string }>(entries: readonly T[], now: Date): { day: string; entries: T[] }[] {
  const groups: { day: string; entries: T[] }[] = []
  for (const entry of entries) {
    const day = dayLabel(entry.at, now)
    const last = groups[groups.length - 1]
    if (last && last.day === day) last.entries.push(entry)
    else groups.push({ day, entries: [entry] })
  }
  return groups
}

// ── One quiz, read back ──────────────────────────────────────────────────────

export interface GradeRow {
  question_id: string
  part_label: string | null
  grade: SelfGrade
}

export interface LevelEventRow {
  exam_id: string
  concept_slug: string
  from_state: string
  to_state: string
  at: string
}

export interface PastMove {
  conceptSlug: string
  examId: string
  from: MasteryState
  to: MasteryState
  path: MasteryState[]
}

const STATES: readonly MasteryState[] = ['new', 'forgotten', 'level1', 'level2', 'level3']
const isState = (s: string): s is MasteryState => (STATES as readonly string[]).includes(s)

/**
 * The quiz's level changes, one a concept: where it started, where it ended
 * and every state between (`concept_level_events` keeps each step).
 */
export function netMoves(events: readonly LevelEventRow[]): PastMove[] {
  const byConcept = new Map<string, PastMove>()
  const sorted = [...events].sort((a, b) => a.at.localeCompare(b.at))
  for (const e of sorted) {
    if (!isState(e.from_state) || !isState(e.to_state)) continue
    const key = `${e.exam_id}::${e.concept_slug.toLowerCase()}`
    const move = byConcept.get(key)
    if (move) {
      move.to = e.to_state
      move.path.push(e.to_state)
    } else {
      byConcept.set(key, { conceptSlug: e.concept_slug, examId: e.exam_id, from: e.from_state, to: e.to_state, path: [e.to_state] })
    }
  }
  return [...byConcept.values()].filter(m => m.from !== m.to)
}

/** The answers in the order they were served: by position, else as read. */
export function inServedOrder<T extends Pick<ResponseRow, 'position'>>(rows: readonly T[]): T[] {
  return rows
    .map((row, i) => ({ row, i }))
    .sort((a, b) => (a.row.position ?? a.i) - (b.row.position ?? b.i) || a.i - b.i)
    .map(({ row }) => row)
}

/**
 * The self-grades a quiz's written parts were given, keyed as the quiz keyed
 * them (`lib/writtenGrades.ts`): `<id>__<part>` for a lettered part, the id
 * for a free-entry question. An unlettered written question was kept with no
 * part label and is graded as its one part.
 */
export function gradesFrom(rows: readonly GradeRow[], questions: ReadonlyMap<string, Question>): Record<string, SelfGrade> {
  const grades: Record<string, SelfGrade> = {}
  for (const row of rows) {
    const q = questions.get(row.question_id)
    if (!q) continue
    if (q.type === 'free-entry') {
      grades[q.id] = row.grade
      continue
    }
    const label = row.part_label ?? q.parts?.[0]?.label
    if (label) grades[`${q.id}__${label}`] = row.grade
  }
  return grades
}

export interface PastQuiz {
  questions: Question[]
  responses: Record<string, { chosen: string; timeSpent: number }>
  manualGrades: Record<string, SelfGrade>
  moves: PastMove[]
  /** Answers whose question is no longer in the bank. */
  missing: number
}

/**
 * A finished quiz as the results screen needs it: its questions from today's
 * bank in the order served, the answers given, the grades the written parts
 * were given and what levelled up. A question since removed from the bank is
 * counted in `missing` and left out.
 */
export function rebuildQuiz(
  responses: readonly ResponseRow[],
  bank: ReadonlyMap<string, Question>,
  grades: readonly GradeRow[],
  events: readonly LevelEventRow[],
): PastQuiz {
  const questions: Question[] = []
  const answers: PastQuiz['responses'] = {}
  let missing = 0
  for (const row of inServedOrder(responses)) {
    const q = bank.get(row.question_id)
    if (!q) { missing += 1; continue }
    if (answers[q.id] || questions.includes(q)) continue
    questions.push(q)
    if (row.chosen_answer !== null) answers[q.id] = { chosen: row.chosen_answer, timeSpent: row.time_spent_seconds ?? 0 }
  }
  return { questions, responses: answers, manualGrades: gradesFrom(grades, bank), moves: netMoves(events), missing }
}

// ── Addresses ────────────────────────────────────────────────────────────────

/** The list, a sheet over Practice. */
export const QUIZ_HISTORY_PATH = '/practice/history'

/** One quiz's results, read back. */
export function historyResultPath(sessionId: string): string {
  return `${QUIZ_HISTORY_PATH}/${encodeURIComponent(sessionId)}`
}

// ── Today's card ─────────────────────────────────────────────────────────────

/** The span Today's Quiz history card covers, in days. */
export const TODAY_HISTORY_SPAN = 30

/**
 * What Today's Quiz history card says about the quizzes in its span: how many,
 * the share of points kept over them (null with none), and the last few, newest
 * first, for its rows.
 */
export function todayHistory(entries: readonly HistoryEntry[], rows = 3): {
  count: number
  keptPct: number | null
  recent: HistoryEntry[]
} {
  return { count: entries.length, keptPct: summarize(entries).pointsPct, recent: entries.slice(0, rows) }
}

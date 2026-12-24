// A quiz outlives its page.
//
// The quiz session lives in `stores/quizStore.ts`, not in the Quiz page, so a
// reader can leave `/quiz` mid-way — to look a formula up in a study guide, to
// check a flashcard — and come back to the question they left, with the answers
// they had given and the clock still running. These are the rules that make
// that true, kept pure so they can be tested without a store or a router:
//
//  - what counts as a quiz *in progress* (drawn, started, not finished);
//  - when opening `/quiz` resumes that session rather than drawing a new one:
//    when the URL is the one it was started under. A URL is a quiz — its
//    filters, count, mode, reveal and timer — so opening the same one while it
//    is underway returns to it (which is also what makes the browser's Back
//    button a way back in), and any other URL starts afresh;
//  - where the way back leads, and where the "Return to quiz" pill is drawn.

export type QuizSessionStatus = 'idle' | 'loading' | 'active' | 'reviewing' | 'complete'

export interface QuizSessionSnapshot {
  status: QuizSessionStatus
  questions: readonly unknown[]
  /** The `location.search` the session was started under, `?` included. */
  search: string
}

/** Questions drawn, the quiz started, and not yet finished. */
export function isQuizInProgress(state: Pick<QuizSessionSnapshot, 'status' | 'questions'>): boolean {
  return (state.status === 'active' || state.status === 'reviewing') && state.questions.length > 0
}

/**
 * Whether opening `/quiz` with `search` picks the session in `state` back up.
 * Anything else — no session, a finished one, another URL — starts a new quiz.
 */
export function resumesQuiz(state: QuizSessionSnapshot, search: string): boolean {
  return isQuizInProgress(state) && state.search === normalizeSearch(search)
}

/** `location.search` as the store keeps it: `?` first, or empty. */
export function normalizeSearch(search: string): string {
  if (!search || search === '?') return ''
  return search.startsWith('?') ? search : `?${search}`
}

/** The way back into a session started under `search`. */
export function quizResumePath(search: string): string {
  return `/quiz${normalizeSearch(search)}`
}

/**
 * Whether the "Return to quiz" pill is drawn on `pathname`: whenever a quiz is
 * in progress and the reader is anywhere but the quiz itself.
 */
export function showsQuizResume(pathname: string, inProgress: boolean): boolean {
  return inProgress && pathname !== '/quiz'
}

/**
 * What the pill calls the session — "quiz" or, for a practice exam, "exam",
 * the word the quiz page's own Quit button already uses for one.
 */
export function sessionNoun(mode: 'quiz' | 'mock-exam'): 'quiz' | 'exam' {
  return mode === 'mock-exam' ? 'exam' : 'quiz'
}

/**
 * What leaving costs, said beside the Leave button: the answers given so far,
 * which are discarded rather than saved. Nothing to say before the first one —
 * leaving then loses only the draw.
 */
export function leaveConsequence(answered: number): string | null {
  if (answered <= 0) return null
  return `Leaving discards ${answered} answer${answered === 1 ? '' : 's'}.`
}

// ── Surviving a reload ─────────────────────────────────────────────────────
//
// The store is memory, and a reload (the browser's refresh button, a phone
// dropping the tab in the background) empties it. So a quiz in progress is
// also written to localStorage as it goes and read back when the app starts:
// the reader lands on the same question, with the answers, grades, flags, an
// unconfirmed answer and the clock as they were. The questions are written
// under a key of their own, only when the draw changes, so answering a
// question rewrites a few hundred bytes rather than the whole paper.

export const SAVED_QUESTIONS_KEY = 'actuarial_quiz_questions_v1'
export const SAVED_SESSION_KEY = 'actuarial_quiz_session_v1'

/** The part of a session that changes as it is answered, as written to storage. */
export interface SavedSession<R = unknown, G = unknown, P = unknown, T = unknown, S = unknown> {
  v: 1
  /** The draw's question ids, in order: ties this record to the stored questions. */
  ids: string[]
  currentIndex: number
  responses: Record<string, R>
  flaggedIds: string[]
  mode: string
  /** Epoch milliseconds. */
  startedAt: number | null
  questionStartedAt: number | null
  status: 'active' | 'reviewing'
  manualGrades: Record<string, G>
  search: string
  timer: T | null
  pending: P | null
  conceptListDismissed: boolean
  sheets: Record<string, string>
  sheetOpen: boolean
  steps: S[] | null
  /** Absent from a session saved before it was kept. */
  similarOf?: Record<string, string>
}

interface SessionLike {
  questions: readonly { id: string }[]
  currentIndex: number
  responses: Record<string, unknown>
  flaggedIds: string[]
  mode: string
  startedAt: Date | null
  questionStartedAt: Date | null
  status: QuizSessionStatus
  manualGrades: Record<string, unknown>
  search: string
  timer: unknown
  pending: unknown
  conceptListDismissed: boolean
  sheets: Record<string, string>
  sheetOpen: boolean
  steps: readonly unknown[] | null
  similarOf?: Record<string, string>
}

/** The record to write for `state`, or null when there is no quiz in progress to keep. */
export function savedSession(state: SessionLike): SavedSession | null {
  if (!isQuizInProgress(state)) return null
  return {
    v: 1,
    ids: state.questions.map(q => q.id),
    currentIndex: state.currentIndex,
    responses: state.responses,
    flaggedIds: state.flaggedIds,
    mode: state.mode,
    startedAt: state.startedAt ? state.startedAt.getTime() : null,
    questionStartedAt: state.questionStartedAt ? state.questionStartedAt.getTime() : null,
    status: state.status as 'active' | 'reviewing',
    manualGrades: state.manualGrades,
    search: state.search,
    timer: state.timer ?? null,
    pending: state.pending ?? null,
    conceptListDismissed: state.conceptListDismissed,
    sheets: state.sheets,
    sheetOpen: state.sheetOpen,
    steps: state.steps ? [...state.steps] : null,
    similarOf: state.similarOf ?? {},
  }
}

const isRecord = (x: unknown): x is Record<string, unknown> =>
  typeof x === 'object' && x !== null && !Array.isArray(x)

/**
 * Read a stored session back: the questions and the record, or null when
 * either is missing, unreadable, or they don't belong to each other. Anything
 * doubtful is dropped rather than half-restored.
 */
export function restoreSession<Q extends { id: string }>(
  questionsRaw: string | null,
  sessionRaw: string | null,
): { questions: Q[]; session: SavedSession } | null {
  if (!questionsRaw || !sessionRaw) return null
  let questions: unknown
  let session: unknown
  try {
    questions = JSON.parse(questionsRaw)
    session = JSON.parse(sessionRaw)
  } catch {
    return null
  }
  if (!Array.isArray(questions) || questions.length === 0) return null
  if (!questions.every(q => isRecord(q) && typeof q.id === 'string')) return null
  if (!isRecord(session) || session.v !== 1) return null
  const s = session as unknown as SavedSession
  if (!Array.isArray(s.ids) || s.ids.length !== questions.length) return null
  if (s.ids.some((id, i) => (questions as { id: string }[])[i].id !== id)) return null
  if (s.status !== 'active' && s.status !== 'reviewing') return null
  if (!Number.isInteger(s.currentIndex) || s.currentIndex < 0 || s.currentIndex >= questions.length) return null
  if (!isRecord(s.responses) || !isRecord(s.manualGrades) || !Array.isArray(s.flaggedIds)) return null
  if (typeof s.search !== 'string' || typeof s.mode !== 'string') return null
  if (s.steps !== null && (!Array.isArray(s.steps) || s.steps.length !== questions.length)) return null
  return {
    questions: questions as Q[],
    session: {
      ...s,
      sheets: isRecord(s.sheets) ? (s.sheets as Record<string, string>) : {},
      sheetOpen: s.sheetOpen === true,
      similarOf: isRecord(s.similarOf) ? (s.similarOf as Record<string, string>) : {},
      conceptListDismissed: s.conceptListDismissed === true,
      timer: isRecord(s.timer) ? s.timer : null,
      pending: isRecord(s.pending) ? s.pending : null,
      startedAt: typeof s.startedAt === 'number' ? s.startedAt : null,
      questionStartedAt: typeof s.questionStartedAt === 'number' ? s.questionStartedAt : null,
    },
  }
}

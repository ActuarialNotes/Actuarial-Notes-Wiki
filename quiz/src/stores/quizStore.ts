import { create } from 'zustand'
import { questionCredit } from '@/lib/parser'
import type { Question, QuizMode, SelfGrade } from '@/lib/parser'
import { supabase } from '@/lib/supabase'
import { conceptAnswers, conceptCredits, FULL_CREDIT, noteLocalAnswered, pointsEarned, practisedConcepts } from '@/lib/masteryCredit'
import { applyAnswer, decayIfStale, emptyRecord, pointsOf, sanitizeMasteryState, type ConceptMasteryRecord, type MasteryState } from '@/lib/mastery'
import { GUEST_MASTERY_ID, mergeLocalMastery } from '@/lib/localMasteryStore'
import { appendLocalHistory } from '@/lib/localHistory'
import { slugForLink } from '@/lib/conceptMatch'
import { appendTodayLevelUps, addDailyGems, addDailyQuizStats, appendTodayAnsweredIds, appendTodayResults, withCorrections } from '@/lib/dailyProgressStore'
import { recordStreakActivity } from '@/lib/streakStore'
import { todayISO } from '@/lib/studyPlan'
import { dailyCompletionRows, levelEventRows, type LevelChange, type LevelEventRow } from '@/lib/levelEvents'
import { xpForAnswers } from '@/lib/xp'
import { recordXp } from '@/lib/xpStore'
import { noteStickers } from '@/lib/stickerStore'
import { recordLeagueXp } from '@/lib/leagueStore'
import type { XpAnswer } from '@/lib/xp'
import { LEAGUES_ENABLED, STICKERS_ENABLED, XP_ENABLED } from '@/lib/featureFlags'
import { EXAM_LABEL_TO_ID } from '@/lib/examIds'
import { variantForBankLabel } from '@/lib/examFocus'
import { useCollectedCards } from '@/hooks/useCollectedCards'
import { useFlashcards } from '@/hooks/useFlashcards'
import { trackConceptCollected, trackConceptRetention, trackMistakeReviewed } from '@/lib/analytics'
import type { RetentionAnswer } from '@/lib/learningSignals'
import type { PendingAnswer } from '@/lib/pendingAnswer'
import {
  normalizeSearch,
  restoreSession,
  savedSession,
  SAVED_QUESTIONS_KEY,
  SAVED_SESSION_KEY,
  type QuizSessionStatus,
} from '@/lib/quizResume'
import { quizPoints, scoredQuestions } from '@/lib/quizScore'
import { sessionKind, sittingValue, type SessionKind } from '@/lib/quizHistory'
import { answerWorth } from '@/lib/gemEconomy'
import { finalSegments, type StepKind } from '@/lib/sessionProgress'
import { writtenGradeDrafts, writtenGradeRows, type WrittenSource } from '@/lib/writtenGrades'
import { useChecklistStore } from '@/stores/checklistStore'
import { paperKey, savePaperResult, sittingOf, tallyStates } from '@/lib/paperResults'

// A concept's flashcard is collected the moment it first reaches Level 1 —
// there is no separate comprehension check (docs/flashcard-collection.md).
// Collecting also puts the card in the deck, as the old collect modal did, and
// the returned transitions mark each card collected *now* (`collected: true`)
// so the level-up ceremony on /review plays the collect animation for exactly
// those. Any other upward move of a concept the store doesn't hold — learned
// before collection existed, or on a device whose collected store never synced
// — is back-filled silently: that card isn't being won now. Best-effort: a
// storage failure must not break the quiz write.
function collectLevelledConcepts(transitions: MasteryTransition[]): MasteryTransition[] {
  try {
    const { isCollected, collect } = useCollectedCards.getState()
    const { cards, addCard } = useFlashcards.getState()
    return transitions.map(t => {
      if (t.to !== 'level1' && t.to !== 'level2' && t.to !== 'level3') return t
      const name = t.conceptSlug
      if (isCollected(name)) return t
      if (t.from !== 'new') {
        collect(name, { silent: true })
        return t
      }
      collect(name)
      trackConceptCollected({ concept: name })
      const lower = name.toLowerCase()
      if (!cards.some(c => c.kind === 'concept' && c.name.toLowerCase() === lower)) {
        addCard({ kind: 'concept', name })
      }
      return { ...t, collected: true }
    })
  } catch (err) {
    console.warn('collecting levelled-up concepts failed:', err)
    return transitions
  }
}

// Resolve a Question's wiki_link[] entries to canonical concept names so that
// mastery upserts use the same key (concept_slug) regardless of whether the
// frontmatter spelled the link as "Concepts/X", "/probability/x", or "[[X]]".
function conceptsForQuestion(q: Question): string[] {
  const names = new Set<string>()
  for (const link of q.wiki_link) {
    const slug = slugForLink(link)
    if (slug) names.add(slug)
  }
  return [...names]
}

// What an answer on `q` gives a concept: what a right answer is worth to it (a
// full point to the concepts the question or one of its parts mainly tests and
// to the ones being practised, half to the rest), and the share of the marks
// earned there, 0 to 1 (lib/masteryCredit.ts).
interface ConceptAnswer {
  slug: string
  credit: number
  score: number
}

// Each concept once, by its canonical name. Two links to one concept give the
// larger credit, on the lower of their marks.
function oncePerConcept(answers: readonly { link: string; credit: number; score: number }[]): ConceptAnswer[] {
  const out = new Map<string, ConceptAnswer>()
  for (const { link, credit, score } of answers) {
    const slug = slugForLink(link)
    if (!slug) continue
    const seen = out.get(slug)
    out.set(slug, seen
      ? { slug, credit: Math.max(seen.credit, credit), score: Math.min(seen.score, score) }
      : { slug, credit, score })
  }
  return [...out.values()]
}

function answeredConcepts(
  q: Question,
  chosen: string,
  manualGrades: Record<string, SelfGrade>,
  practised: ReadonlySet<string>,
): ConceptAnswer[] {
  // Nothing to mark an answer against, so it moves no level either way.
  return q.no_solution ? [] : oncePerConcept(conceptAnswers(q, chosen, manualGrades, practised))
}

/** What `q` gives each concept answered with full marks. */
function perfectConcepts(q: Question, practised: ReadonlySet<string>): ConceptAnswer[] {
  return q.no_solution ? [] : oncePerConcept(conceptCredits(q, practised).map(c => ({ ...c, score: 1 })))
}

/**
 * Where a concept stands after a quiz, for the results' Your concepts
 * (lib/sessionResults.ts): its level and points before and after, on one
 * exam's ladder. Every concept an answer touched has one, moved or not.
 */
export interface ConceptOutcome {
  conceptSlug: string
  examId?: string
  from: MasteryState
  to: MasteryState
  pointsBefore: number
  pointsAfter: number
  /** An answer that could have given it a full point gave it none. */
  missed: boolean
}

function outcomeFor(
  before: ConceptMasteryRecord | undefined,
  after: ConceptMasteryRecord,
  now: Date,
  missed: boolean,
): ConceptOutcome {
  const was = before ? decayIfStale(before, now) : null
  return {
    conceptSlug: after.concept_slug,
    examId: after.exam_id || undefined,
    from: was?.state ?? 'new',
    to: after.state,
    pointsBefore: was ? pointsOf(was) : 0,
    pointsAfter: pointsOf(after),
    missed,
  }
}

// The answered questions, in order, as the retention signal reads them
// (lib/learningSignals.ts): which concepts each touched and whether it was right.
function retentionAnswers(
  questions: Question[],
  responses: Record<string, { chosen: string }>,
  manualGrades: Record<string, SelfGrade>,
): RetentionAnswer[] {
  const answers: RetentionAnswer[] = []
  for (const q of questions) {
    const chosen = responses[q.id]?.chosen
    if (chosen === undefined || q.no_solution) continue
    answers.push({ exam: q.exam, concepts: conceptsForQuestion(q), isCorrect: effectiveIsCorrect(q, chosen, manualGrades) })
  }
  return answers
}

// The answered questions of today's session that were its Fix mistakes step
// (lib/sessionSteps.ts): each is a missed question tried again, which is what
// `mistake_reviewed` reports and the Second Look sticker counts. The store
// doesn't know when the miss was, so `days_since_miss` is left out.
export function mistakeReviews(
  questions: Question[],
  responses: Record<string, { chosen: string }>,
  manualGrades: Record<string, SelfGrade>,
  steps: readonly StepKind[] | null,
): { question_id: string; exam: string; is_correct: boolean }[] {
  if (!steps) return []
  const reviews: { question_id: string; exam: string; is_correct: boolean }[] = []
  questions.forEach((q, i) => {
    if (steps[i] !== 'fix') return
    const chosen = responses[q.id]?.chosen
    if (chosen === undefined) return
    reviews.push({ question_id: q.id, exam: q.exam, is_correct: effectiveIsCorrect(q, chosen, manualGrades) })
  })
  return reviews
}

// The answered questions of a completed quiz, reduced to the shape the XP
// engine (roadmap P1.2) and the stickers consume: difficulty-weighted
// correctness, and whether the answer correctly revived a concept that had
// decayed to Forgotten — the `from: 'forgotten'` transitions tell us which
// concepts were revisited.
function quizAnswers(
  questions: Question[],
  responses: Record<string, Response>,
  manualGrades: Record<string, SelfGrade>,
  transitions: MasteryTransition[],
): XpAnswer[] {
  const decayed = new Set(
    transitions.filter(t => t.from === 'forgotten').map(t => t.conceptSlug),
  )
  const answers: XpAnswer[] = []
  for (const q of questions) {
    const chosen = responses[q.id]?.chosen
    if (chosen === undefined || q.no_solution) continue
    answers.push({
      isCorrect: effectiveIsCorrect(q, chosen, manualGrades),
      difficulty: q.difficulty,
      reviving: conceptsForQuestion(q).some(slug => decayed.has(slug)),
    })
  }
  return answers
}

// Award quiz XP toward the daily goal and the weekly league, and add the quiz
// to the reader's sticker counts. XP and league XP are sequenced in one
// fire-and-forget chain — never awaited by callers — because both stores
// swallow their own failures and must never break quiz completion. A guest
// session carried onto an account on sign-in passes `stickers: false`: the
// browser counted it when it was played.
function awardXpAndStickers(
  userId: string | null,
  questions: Question[],
  responses: Record<string, Response>,
  manualGrades: Record<string, SelfGrade>,
  transitions: MasteryTransition[],
  stickers = true,
): void {
  const answers = quizAnswers(questions, responses, manualGrades, transitions)
  if (STICKERS_ENABLED && stickers) {
    noteStickers([
      { counter: 'correct', amount: answers.filter(a => a.isCorrect).length },
      { counter: 'hard', amount: answers.filter(a => a.isCorrect && a.difficulty === 'hard').length },
      { counter: 'level3', amount: transitions.filter(t => t.to === 'level3' && t.from !== 'level3').length },
      { counter: 'collected', amount: transitions.filter(t => t.collected).length },
    ])
  }
  if (!XP_ENABLED && !LEAGUES_ENABLED) return
  const xp = xpForAnswers(answers)
  // League XP is per-exam: credit it to this quiz's exam (undefined for untracked
  // exams, in which case recordLeagueXp no-ops).
  const leagueExam = EXAM_LABEL_TO_ID[questions[0]?.exam ?? ''] ?? null
  void (async () => {
    if (XP_ENABLED) await recordXp(userId, xp)
    if (LEAGUES_ENABLED) await recordLeagueXp(userId, leagueExam, xp)
  })()
}

async function upsertMasteryFromResponses(
  userId: string,
  questions: Question[],
  responses: Record<string, { chosen: string }>,
  fallbackRecords: ConceptMasteryRecord[] = [],
  manualGrades: Record<string, SelfGrade> = {},
  practised: ReadonlySet<string> = new Set(),
): Promise<MasteryResult> {
  // Group answer events by (exam_id, concept_slug). Within a single quiz a
  // concept may be touched multiple times — fold them in question order so
  // streak/state arithmetic is deterministic.
  const events: Array<{ examId: string; conceptSlug: string; score: number; isHard: boolean; credit: number }> = []
  for (const q of questions) {
    const examId = EXAM_LABEL_TO_ID[q.exam]
    if (!examId) continue
    const chosen = responses[q.id]?.chosen
    if (chosen === undefined) continue
    const isHard = q.difficulty === 'hard'
    for (const { slug: conceptSlug, credit, score } of answeredConcepts(q, chosen, manualGrades, practised)) {
      events.push({ examId, conceptSlug, score, isHard, credit })
    }
  }
  if (events.length === 0) return { transitions: [], outcomes: [] }

  const keys = [...new Set(events.map(e => `${e.examId}::${e.conceptSlug}`))]

  const { data: existing, error: selectError } = await supabase
    .from('concept_mastery')
    .select('*')
    .eq('user_id', userId)
    .in('exam_id', [...new Set(events.map(e => e.examId))])
    .in('concept_slug', [...new Set(events.map(e => e.conceptSlug))])

  if (selectError) {
    // Log but do not throw — falling back to fallbackRecords (the hook's cached
    // records) lets the upsert still run with the best available starting state.
    // Throwing here would skip the DB write entirely; using empty records here
    // would reset correct_count to 0 and overwrite real progress, preventing
    // concepts from ever advancing past Level 1.
    console.warn('concept_mastery select failed, using cached records:', selectError.message)
  }

  // Index fallback records for O(1) lookup. These are the hook's last-known
  // records — potentially stale if a prior quiz in the same session already
  // advanced the concept — but far better than starting from zero when the
  // DB SELECT returns nothing.
  const fallbackByKey = new Map<string, ConceptMasteryRecord>()
  for (const r of fallbackRecords) {
    fallbackByKey.set(`${r.exam_id}::${r.concept_slug}`, { ...r, state: sanitizeMasteryState(r.state) })
  }

  const byKey = new Map<string, ConceptMasteryRecord>()
  for (const r of (!selectError && existing ? existing : []) as ConceptMasteryRecord[]) {
    byKey.set(`${r.exam_id}::${r.concept_slug}`, r)
  }
  for (const key of keys) {
    if (byKey.has(key)) continue
    // Prefer the hook's cached record over a blank emptyRecord. A cached record
    // preserves the real correct_count from the last session; emptyRecord resets
    // it to 0, causing the upsert to write count=1 (new→level1) and permanently
    // prevent the concept from accumulating the count=2 needed for Level 2.
    const [examId, ...rest] = key.split('::')
    const conceptSlug = rest.join('::')
    byKey.set(key, fallbackByKey.get(key) ?? emptyRecord(userId, examId, conceptSlug))
  }

  const now = new Date()
  const touchedKeys = new Set(events.map(e => `${e.examId}::${e.conceptSlug}`))

  // Capture the decay-adjusted pre-answer state for each touched concept so
  // transitions reflect what the user actually experienced (e.g. a level1
  // concept that decayed to forgotten before this quiz produces from:'forgotten',
  // not from:'level1'). This must use the fresh DB fetch, NOT caller-provided
  // priorMasteryRecords which may be stale if the React hook hasn't re-fetched
  // since a previous quiz in the same session.
  const preStates = new Map<string, MasteryState>()
  for (const key of touchedKeys) {
    preStates.set(key, decayIfStale(byKey.get(key)!, now).state)
  }

  // Every state each row passes through, so a quiz that forgets a concept and
  // relearns it logs both steps rather than a net Level 3 → Level 1.
  const paths = new Map<string, MasteryState[]>()
  const before = new Map([...touchedKeys].map(key => [key, byKey.get(key)!]))
  const missed = new Set<string>()
  for (const ev of events) {
    const key = `${ev.examId}::${ev.conceptSlug}`
    const prev = byKey.get(key)!
    const next = applyAnswer(prev, { isCorrect: ev.score >= 1, isHard: ev.isHard, at: now, credit: ev.credit, score: ev.score })
    if (ev.credit >= FULL_CREDIT && pointsEarned(ev.credit, ev.score) === 0) missed.add(key)
    byKey.set(key, next)
    appendStep(paths, key, preStates.get(key)!, next.state)
  }

  const rows = [...byKey.entries()]
    .filter(([key]) => touchedKeys.has(key))
    .map(([, r]) => ({ ...r, updated_at: now.toISOString() }))

  // Always persist to localStorage first so mastery state survives even if
  // the Supabase write fails (e.g. table not yet migrated in production).
  mergeLocalMastery(rows)

  let { error: upsertError } = await supabase
    .from('concept_mastery')
    .upsert(rows, { onConflict: 'user_id,exam_id,concept_slug' })
  if (upsertError && /points|level_up_at/.test(upsertError.message)) {
    // A database without the points columns (20261219_mastery_points.sql not
    // yet applied): write the rest, and the browser's copy keeps the points.
    const bare = rows.map(({ points: _p, level_up_at: _l, ...rest }) => rest)
    ;({ error: upsertError } = await supabase
      .from('concept_mastery')
      .upsert(bare, { onConflict: 'user_id,exam_id,concept_slug' }))
  }
  if (upsertError) throw new Error(`concept_mastery upsert: ${upsertError.message}`)

  // Return DB-accurate transitions for daily_completions and session summary.
  const transitions: MasteryTransition[] = []
  for (const key of touchedKeys) {
    const fromState = preStates.get(key)!
    const afterRecord = byKey.get(key)!
    if (fromState !== afterRecord.state) {
      transitions.push({
        conceptSlug: afterRecord.concept_slug,
        examId: afterRecord.exam_id,
        from: fromState,
        to: afterRecord.state,
        path: paths.get(key),
      })
    }
  }
  const outcomes = [...touchedKeys].map(key => outcomeFor(before.get(key), byKey.get(key)!, now, missed.has(key)))
  return { transitions, outcomes }
}

/** What a quiz did to the reader's levels: the moves, and where every concept answered stands. */
export interface MasteryResult {
  transitions: MasteryTransition[]
  outcomes: ConceptOutcome[]
}

function appendStep(paths: Map<string, MasteryState[]>, key: string, start: MasteryState, state: MasteryState): void {
  const path = paths.get(key) ?? []
  if ((path[path.length - 1] ?? start) !== state) path.push(state)
  paths.set(key, path)
}

export interface MasteryTransition extends LevelChange {
  /**
   * This level-up is what collected the concept's flashcard (its first
   * new → level1). Set by `collectLevelledConcepts`; the level-up ceremony
   * plays the collect animation for these.
   */
  collected?: boolean
}

// Returns the effective correctness of a question, taking manual grade overrides
// into account — full credit only. For multi-part questions each part may be
// individually overridden, including the written parts only a self-grade marks.
function effectiveIsCorrect(q: Question, chosen: string, manualGrades: Record<string, SelfGrade>): boolean {
  return questionCredit(q, chosen, manualGrades) >= 1
}

/** Whether an answer earned enough of its marks to give a full point: right, or nearly (7 of 8). */
function earnsFullPoint(q: Question, chosen: string, manualGrades: Record<string, SelfGrade>): boolean {
  return pointsEarned(FULL_CREDIT, questionCredit(q, chosen, manualGrades)) >= FULL_CREDIT
}

type QuizStatus = QuizSessionStatus

/** A timed quiz's clock: when it started, and the budget it counts down. */
export interface QuizTimerState {
  startedAt: number
  allowanceSeconds: number
}

/** One answered question: what was chosen and how long it took. */
export interface QuizResponse {
  chosen: string
  timeSpent: number  // seconds
}

type Response = QuizResponse

export interface CompletedSession {
  questions: Question[]
  responses: Record<string, Response>
  mode: QuizMode
  correctCount: number
  totalQuestions: number
  timeTakenSeconds: number | null
  completedAt: string
  masteryTransitions?: MasteryTransition[]
  manualGrades?: Record<string, SelfGrade>
  /** Today's session: each question's step, in question order (lib/sessionSteps.ts). */
  steps?: StepKind[]
  /** A whole past paper sat as a Practice Exam (`quiz_sessions.sitting`). */
  sitting?: string
  // True when this session was completed while signed out, meaning it was
  // only written to localStorage and still needs to be persisted to Supabase
  // once the user signs in (see syncPendingSessionToCloud).
  needsCloudSync?: boolean
  /** Where each concept answered stands after the quiz: the results' Your concepts. */
  conceptOutcomes?: ConceptOutcome[]
  /**
   * The concepts the quiz practised, lower-cased (lib/masteryCredit.ts), so a
   * quiz finished signed out is credited on sign-in as it was in the browser.
   */
  practised?: string[]
  /**
   * The account the quiz was finished on, while its save to that account is
   * still pending. Absent for a quiz finished signed out. The results are kept
   * in the browser first and saved in the background, so finishing never waits
   * on the network and a reload mid-save loses nothing (`syncPendingSessionToCloud`).
   */
  savedBy?: string
  /** The concept levels have been written to the account; a retry must not count the answers again. */
  masterySynced?: boolean
  /** The account's own level moves, from the database, for daily_completions and the level history. */
  syncTransitions?: MasteryTransition[]
}

export interface QuizStore {
  // State
  questions: Question[]
  currentIndex: number
  responses: Record<string, Response>  // keyed by question.id
  flaggedIds: string[]
  mode: QuizMode
  startedAt: Date | null
  questionStartedAt: Date | null
  status: QuizStatus
  error: string | null
  manualGrades: Record<string, SelfGrade>
  // What the Quiz page needs to pick a session back up after the reader has
  // been elsewhere in the app (lib/quizResume.ts). All of it lives here rather
  // than in the page, because the page unmounts when the reader leaves it.
  /** The `location.search` the session was started under — its way back in. */
  search: string
  /** The timed quiz's clock, once it has started; null when untimed. */
  timer: QuizTimerState | null
  /** A selected or typed answer not yet confirmed, tagged with its question. */
  pending: PendingAnswer | null
  /** The pre-quiz concept list has been read past. */
  conceptListDismissed: boolean
  /**
   * Each question's spreadsheet (Open in Spreadsheet), as the workbook JSON of
   * `lib/project/sheetFile.ts`, keyed by question id — kept with the session so
   * leaving /quiz to look something up doesn't lose the working.
   */
  sheets: Record<string, string>
  /** Whether the spreadsheet pane is open; it follows the reader from question to question. */
  sheetOpen: boolean
  /**
   * Today's session: the step each question belongs to, in question order, so
   * the progress bar can group them (lib/sessionSteps.ts). Null for any other quiz.
   */
  steps: StepKind[] | null
  /**
   * Each question **Try a similar one** queued, by id, with the missed question
   * it was queued after: getting it right corrects that miss on Today.
   */
  similarOf: Record<string, string>

  // Actions
  startQuiz: (questions: Question[], mode: QuizMode, search?: string, steps?: StepKind[] | null) => void
  /**
   * Try a similar one: put `question` straight after the one on screen, in the
   * same step. Nothing happens if it is already in the quiz.
   */
  queueQuestion: (question: Question) => void
  answerQuestion: (questionId: string, chosen: string) => void
  clearAnswer: (questionId: string) => void
  nextQuestion: () => void
  goToPreviousQuestion: () => void
  goToQuestion: (index: number) => void
  toggleFlag: (questionId: string) => void
  setManualGrade: (key: string, grade: SelfGrade) => void
  completeQuiz: (userId: string | null, priorMasteryRecords?: ConceptMasteryRecord[]) => Promise<void>
  resetQuiz: () => void
  /** Abandon the quiz in progress: its answers are discarded, nothing is saved. */
  leaveQuiz: () => void
  /** Start the clock — once per session, and only while the quiz is underway. */
  startTimer: (allowanceSeconds: number) => void
  setPending: (pending: PendingAnswer | null) => void
  dismissConceptList: () => void
  setSheet: (questionId: string, workbook: string | null) => void
  setSheetOpen: (open: boolean) => void
}

function computeMastery(
  questions: Question[],
  responses: Record<string, { chosen: string }>,
  priorRecords: ConceptMasteryRecord[],
  manualGrades: Record<string, SelfGrade> = {},
  /** Handed the records as they stand after the answers (a visitor's are kept in the browser). */
  keep?: (records: ConceptMasteryRecord[]) => void,
  practised: ReadonlySet<string> = new Set(),
): MasteryResult {
  return simulateMastery(questions, priorRecords, q => {
    const chosen = responses[q.id]?.chosen
    return chosen === undefined ? null : answeredConcepts(q, chosen, manualGrades, practised)
  }, keep)
}

/**
 * What a quiz would level up if every question in it were answered right: the
 * pre-quiz list (`PreQuizConcepts`). The same simulation the results screen's
 * Your concepts comes from, so the list promises nothing the results won't give.
 */
export function perfectScoreTransitions(
  questions: Question[],
  priorRecords: ConceptMasteryRecord[],
  /** The concepts the quiz practises (`practisedConcepts`): a full point from every question. */
  practised: ReadonlySet<string> = new Set(),
): MasteryTransition[] {
  return simulateMastery(questions, priorRecords, q => perfectConcepts(q, practised)).transitions
}

/**
 * Where every concept a quiz tests would stand if every question in it were
 * answered right, with the points each would gain: the pre-quiz list
 * (`PreQuizConcepts`), read through `conceptRows(…, { all: true })`.
 */
export function perfectScoreOutcomes(
  questions: Question[],
  priorRecords: ConceptMasteryRecord[],
  practised: ReadonlySet<string> = new Set(),
): ConceptOutcome[] {
  return simulateMastery(questions, priorRecords, q => perfectConcepts(q, practised)).outcomes
}

function simulateMastery(
  questions: Question[],
  priorRecords: ConceptMasteryRecord[],
  /** What the answer on a question gave each concept; null when it wasn't answered. */
  answersOf: (q: Question) => ConceptAnswer[] | null,
  keep?: (records: ConceptMasteryRecord[]) => void,
): MasteryResult {
  // Keyed by exam and concept: a concept on two exams has a record on each.
  const bySlug = new Map<string, ConceptMasteryRecord>()
  for (const r of priorRecords) {
    bySlug.set(`${r.exam_id}::${r.concept_slug.toLowerCase()}`, r)
  }

  // Simulate answers in question order, accumulating state per concept
  const simulated = new Map<string, ConceptMasteryRecord>()
  const paths = new Map<string, MasteryState[]>()
  const missed = new Set<string>()
  const now = new Date()

  for (const q of questions) {
    const answers = answersOf(q)
    if (answers === null) continue
    const examId = EXAM_LABEL_TO_ID[q.exam]
    if (!examId) continue
    const isHard = q.difficulty === 'hard'

    for (const { slug: conceptSlug, credit, score } of answers) {
      const key = `${examId}::${conceptSlug.toLowerCase()}`
      const current = simulated.get(key) ?? bySlug.get(key) ?? emptyRecord('', examId, conceptSlug)
      const next = applyAnswer(current, { isCorrect: score >= 1, isHard, at: now, credit, score })
      if (credit >= FULL_CREDIT && pointsEarned(credit, score) === 0) missed.add(key)
      simulated.set(key, next)
      const raw = bySlug.get(key)
      appendStep(paths, key, raw ? decayIfStale(raw, now).state : 'new', next.state)
    }
  }

  const transitions: MasteryTransition[] = []
  const outcomes: ConceptOutcome[] = []
  for (const [key, after] of simulated) {
    // Apply decay so that a concept stored as e.g. level1 but displayed as
    // forgotten (due to elapsed time) produces fromState='forgotten', not
    // 'level1'. Without this, a stale concept answered correctly would compute
    // level1→level1 (no change) and the transition would be silently dropped,
    // causing daily_completions and TodayCard to miss the re-earning event.
    const rawRecord = bySlug.get(key)
    const fromState: MasteryState = rawRecord ? decayIfStale(rawRecord, now).state : 'new'
    if (fromState !== after.state) {
      transitions.push({
        conceptSlug: after.concept_slug,
        examId: after.exam_id || undefined,
        from: fromState,
        to: after.state,
        path: paths.get(key),
      })
    }
    outcomes.push(outcomeFor(rawRecord, after, now, missed.has(key)))
  }
  keep?.([...simulated.values()])
  return { transitions, outcomes }
}

// A visitor has no database: their mastery lives in this browser, under
// GUEST_MASTERY_ID, where useConceptMastery reads it while signed out.
function keepGuestMastery(records: ConceptMasteryRecord[]): void {
  mergeLocalMastery(records.map(r => ({ ...r, user_id: GUEST_MASTERY_ID })))
}

// Beside it, the answers and level changes an account's database would hold,
// for Learning Progress to draw while signed out.
function keepGuestHistory(
  answered: Question[],
  responses: Record<string, { chosen: string }>,
  manualGrades: Record<string, SelfGrade>,
  transitions: MasteryTransition[],
): void {
  const at = new Date()
  // The answers land just after the level steps they caused (a millisecond
  // apart each), as they do in the database, so each sits on the level it reached.
  const answeredAt = new Date(at.getTime() + 20).toISOString()
  appendLocalHistory(
    answered.map(q => ({
      question_id: q.id,
      exam_id: EXAM_LABEL_TO_ID[q.exam] ?? null,
      is_correct: effectiveIsCorrect(q, responses[q.id]!.chosen, manualGrades),
      answered_at: answeredAt,
    })),
    levelEventRows(GUEST_MASTERY_ID, transitions, EXAM_LABEL_TO_ID[answered[0]?.exam ?? ''] ?? null, at)
      .map(({ user_id: _user, ...row }) => row),
  )
}

export const LAST_SESSION_KEY = 'actuarial_last_session'

/**
 * A whole past paper finished as a Practice Exam leaves its result for the
 * Past papers screen's bar (lib/paperResults.ts). Only a quiz launched as a
 * sitting counts (`year=` in its address): "Fix these N" on a paper's misses
 * is the same paper's questions, and must not stand in for the paper.
 */
/**
 * The paper a quiz sat whole, as `quiz_sessions.sitting` keeps it: only a quiz
 * launched as a sitting (`year=` in its address), as for `keepPaperResult`.
 */
function paperSitting(mode: QuizMode, questions: readonly Question[]): string | undefined {
  try {
    if (!new URLSearchParams(window.location.search).has('year')) return undefined
    return sittingValue(sittingOf(mode, questions)) ?? undefined
  } catch {
    return undefined
  }
}

function keepPaperResult(session: Pick<CompletedSession, 'questions' | 'responses' | 'mode' | 'manualGrades' | 'completedAt'>): void {
  try {
    if (!new URLSearchParams(window.location.search).has('year')) return
    const sitting = sittingOf(session.mode, session.questions)
    if (!sitting) return
    const states = finalSegments(session.questions, session.responses, session.manualGrades ?? {})
    if (states.every(s => s === 'ungraded')) return
    savePaperResult(paperKey(sitting.exam, sitting.year, sitting.session), tallyStates(states, session.completedAt))
  } catch { /* the bar is simply absent */ }
}

interface PersistableSession {
  questions: Question[]
  responses: Record<string, Response>
  mode: QuizMode
  correctCount: number
  totalSeconds: number | null
  masteryTransitions: MasteryTransition[]
  manualGrades?: Record<string, SelfGrade>
  /** Where the written parts were marked (`written_part_grades.source`); a quiz by default. */
  writtenSource?: WrittenSource
  /** A free-entry question standing for one part of a real one (the Tutor's): its part, by id. */
  partLabels?: Record<string, string | null>
  /** What was sat (`quiz_sessions.kind`, lib/quizHistory.ts); `review` for answers banked one at a time. */
  kind: SessionKind
  /** A whole past paper sat as a Practice Exam: '2019 Spring' (`sittingValue`). */
  sitting?: string | null
}

/**
 * Each self-graded written part as a `written_part_grades` row
 * (lib/writtenGrades.ts), with the grade the answer checks suggested. The
 * checks are their own chunk, fetched only when a lettered part was graded.
 * Never throws: a failure here must not cost the quiz its save.
 */
async function persistWrittenGrades(
  userId: string,
  sessionId: string | null,
  questions: readonly Question[],
  responses: Record<string, Response>,
  manualGrades: Record<string, SelfGrade>,
  source: WrittenSource,
  partLabels: Record<string, string | null> | undefined,
  at: string,
): Promise<void> {
  try {
    if (Object.keys(manualGrades).length === 0) return
    const needsChecks = Object.keys(manualGrades).some(k => k.includes('__'))
    const checks = needsChecks ? await import('@/lib/answerChecks').catch(() => null) : null
    const drafts = writtenGradeDrafts(questions, responses, manualGrades, {
      checks,
      ticks: useChecklistStore.getState().ticks,
      partLabels,
    })
    if (drafts.length === 0) return
    const rows = writtenGradeRows(drafts, { userId, sessionId, source, at })
    const { error } = await supabase.from('written_part_grades').insert(rows)
    // Before the migration is applied the table is missing; the quiz is saved all the same.
    if (error) console.warn('written_part_grades insert failed:', error.message)
  } catch (err) {
    console.warn('written_part_grades insert threw:', err)
  }
}

/**
 * Inserts a quiz's answers. `credit` and `points` (what the answer is worth,
 * which `award_session_gems` pays from) come with the gem economy migration;
 * on a database without them the insert is refused whole, and every answer
 * of every quiz was lost — Analytics, Fix mistakes and the attempt dots all
 * read these rows. So a refusal that names one of those columns is retried
 * without them: the answers are kept and only the gems wait for the migration.
 */
async function insertResponses(rows: Record<string, unknown>[]): Promise<{ message: string } | null> {
  if (rows.length === 0) return null
  const { error } = await supabase.from('question_responses').insert(rows)
  if (!error) return null
  if (/\b(credit|points|position)\b/.test(error.message)) {
    console.warn('question_responses insert without credit/points/position:', error.message)
    const plain = rows.map(({ credit: _c, points: _p, position: _n, ...rest }) => rest)
    const { error: retryError } = await supabase.from('question_responses').insert(plain)
    if (!retryError) return null
    console.warn('question_responses insert failed:', retryError.message)
    return retryError
  }
  console.warn('question_responses insert failed:', error.message)
  return error
}

/** The score the results screen prints, kept on the session for Quiz history. */
function historyPoints(
  questions: Question[],
  responses: Record<string, Response>,
  manualGrades: Record<string, SelfGrade>,
): { points_earned: number; points_possible: number } {
  const points = quizPoints(questions, responses, manualGrades)
  return { points_earned: Math.round(points.earned * 100) / 100, points_possible: points.possible }
}

/**
 * Inserts a quiz's session row. The history's columns (`kind`, `sitting`,
 * the points) come with the quiz history migration; on a database without
 * them the insert is refused whole, so a refusal that names one is retried
 * without them, as `insertResponses` does for `credit`.
 */
async function insertSession(
  base: Record<string, unknown>,
  history: Record<string, unknown>,
): Promise<{ session: { id: string } | null; error: string | null }> {
  const first = await supabase.from('quiz_sessions').insert({ ...base, ...history }).select('id').single()
  if (!first.error && first.data) return { session: first.data as { id: string }, error: null }
  if (first.error && /\b(kind|sitting|points_earned|points_possible|quiz_sessions_kind)\b/.test(first.error.message)) {
    console.warn('quiz_sessions insert without the history columns:', first.error.message)
    const retry = await supabase.from('quiz_sessions').insert(base).select('id').single()
    if (!retry.error && retry.data) return { session: retry.data as { id: string }, error: null }
    return { session: null, error: retry.error?.message ?? 'Failed to save session' }
  }
  return { session: null, error: first.error?.message ?? 'Failed to save session' }
}

/** A quiz's level changes, tagged with the quiz; retried untagged before the migration. Never throws. */
async function insertLevelEvents(rows: LevelEventRow[], sessionId: string): Promise<void> {
  if (rows.length === 0) return
  try {
    const { error } = await supabase.from('concept_level_events').insert(rows.map(r => ({ ...r, session_id: sessionId })))
    if (!error) return
    if (/\bsession_id\b/.test(error.message)) {
      const { error: retryError } = await supabase.from('concept_level_events').insert(rows)
      if (retryError) console.warn('concept_level_events insert failed:', retryError.message)
      return
    }
    console.warn('concept_level_events insert failed:', error.message)
  } catch (err) {
    console.warn('concept_level_events insert threw:', err)
  }
}

// Writes a completed quiz to Supabase: quiz_sessions, question_responses,
// daily_completions, gem rewards and exam_progress. Shared by completeQuiz
// (for users who were already signed in) and syncPendingSessionToCloud (for
// sessions completed while signed out and persisted retroactively after the
// user signs in).
async function persistSessionToCloud(userId: string, params: PersistableSession): Promise<{ error: string | null; sessionId: string | null }> {
  const { questions: served, responses, mode, correctCount, totalSeconds, masteryTransitions, manualGrades = {}, writtenSource = 'quiz', partLabels, kind, sitting = null } = params
  // A quiz's unanswered questions were never tried, so they are recorded
  // nowhere — not in the session's total, not as a wrong response. A practice
  // exam's blanks are part of its score and are kept.
  const questions = scoredQuestions(served, responses, mode, manualGrades)
  // A transition saved before transitions carried their exam (a pending guest
  // session) falls back to the quiz's first question's exam.
  const fallbackExamId = EXAM_LABEL_TO_ID[questions[0]?.exam ?? ''] ?? null
  const changedAt = new Date()

  // Persist the level-ups to daily_completions so the "completed today"
  // checkmark syncs across devices (localStorage above is device-local only).
  // Wrapped in try-catch so any failure here cannot abort the quiz_sessions insert below.
  try {
    const completionRows = dailyCompletionRows(userId, masteryTransitions, fallbackExamId, todayISO(), changedAt)
    if (completionRows.length > 0) {
      const { error: completionError } = await supabase
        .from('daily_completions')
        .upsert(completionRows, { onConflict: 'user_id,exam_id,concept_slug,day' })
      if (completionError) {
        // Table may not be migrated yet — the local signal still works.
        console.warn('daily_completions upsert failed:', completionError.message)
      }
    }
  } catch (err) {
    console.warn('daily_completions upsert threw:', err)
  }

  const { session, error: sessionError } = await insertSession({
    user_id: userId,
    mode,
    total_questions: questions.length,
    correct_count: correctCount,
    time_taken_seconds: totalSeconds,
    exam: questions[0]?.exam ?? null,
    topic: questions[0]?.topic ?? null,
  }, {
    // What Quiz history lists (lib/quizHistory.ts): the kind, the paper, and
    // the score as the results screen printed it.
    kind,
    sitting,
    ...historyPoints(questions, responses, manualGrades),
  })

  if (sessionError || !session) {
    return { error: sessionError ?? 'Failed to save session', sessionId: null }
  }

  // Every level change, falls included, to the append-only history the
  // Learning Progress graph draws, under the quiz it came from (Quiz
  // history's Levelled up). Never throws: the quiz is saved all the same.
  await insertLevelEvents(levelEventRows(userId, masteryTransitions, fallbackExamId, changedAt), session.id)

  // Use a JS timestamp for answered_at rather than the DB DEFAULT now().
  // daily_completions.at is also a JS timestamp set earlier in this function,
  // so using JS time here guarantees answered_at > daily_completions.at even
  // when the Supabase server clock lags the client clock. Without this, clock
  // skew can place dots before their level-up events, making levelAtTime()
  // return the pre-correction level and rendering dots below the graph line.
  const answeredAt = new Date().toISOString()

  // Build all response rows and bulk-insert in a single call
  const responseRows = questions.map((q, position) => ({
    session_id: session.id,
    // The question's place in the quiz, for the results screen read back.
    position,
    user_id: userId,
    question_id: q.id,
    chosen_answer: responses[q.id]?.chosen ?? null,
    correct_answer: q.answer,
    is_correct: (() => { const c = responses[q.id]?.chosen; return c !== undefined && effectiveIsCorrect(q, c, manualGrades) })(),
    // What the answer is worth, which award_session_gems pays from.
    ...answerWorth(q, responses[q.id]?.chosen, manualGrades),
    time_spent_seconds: responses[q.id]?.timeSpent ?? null,
    answered_at: answeredAt,
  }))

  const respError = await insertResponses(responseRows)

  await persistWrittenGrades(userId, session.id, questions, responses, manualGrades, writtenSource, partLabels, answeredAt)

  // Signal same-tab listeners to refetch immediately — Supabase Realtime doesn't
  // fire for quiz_sessions because it's not in the realtime publication.
  //
  // Dispatched *after* the question_responses insert, not right after the
  // quiz_sessions one: listeners read responses too (useRecentMistakes for the
  // fix-mistakes count, useQuestionAttempts for the attempt badges), and firing
  // before the rows land raced them into re-reading the pre-answer history — so
  // a question just fixed stayed on the mistakes list until a reload.
  window.dispatchEvent(new CustomEvent('quiz-session-saved'))

  // The quiz's gems: the database works them out from the responses just
  // written (10 a point of credit, lib/gemEconomy.ts) and pays them once.
  // Failure here is non-fatal: gems shouldn't block saving the session.
  if (!respError) {
    try {
      const { data: paid, error: gemError } = await supabase.rpc('award_session_gems', {
        p_session_id: session.id,
      })
      const amount = typeof paid === 'number' ? paid : 0
      if (gemError) {
        console.warn('award_session_gems failed:', gemError.message)
      } else if (amount > 0) {
        // Notify useGems subscribers to re-fetch immediately (Supabase realtime
        // may lag or be blocked by RLS on RPC-triggered writes).
        window.dispatchEvent(new CustomEvent('gems-awarded', { detail: { amount } }))
        addDailyGems(amount)
      }
    } catch (err) {
      console.warn('award_session_gems threw:', err)
    }
  }

  // Upsert exam_progress: transition not_started → in_progress on first quiz
  const examLabel = questions[0]?.exam ?? null
  const examId = examLabel ? EXAM_LABEL_TO_ID[examLabel] : null
  if (examId) {
    const { data: existing } = await supabase
      .from('exam_progress')
      .select('status, study_plan_config')
      .eq('user_id', userId)
      .eq('exam_id', examId)
      .maybeSingle()

    if (!existing || existing.status === 'not_started') {
      // A regional exam (Exam 6) records the region the quiz was on, or the
      // record would stand for every region's syllabus at once.
      const config = (existing?.study_plan_config ?? {}) as { examVariant?: string | null }
      const variant = config.examVariant ? null : variantForBankLabel(examId, examLabel!)
      await supabase
        .from('exam_progress')
        .upsert(
          {
            user_id: userId, exam_id: examId, status: 'in_progress', updated_at: new Date().toISOString(),
            ...(variant ? { study_plan_config: { ...config, examVariant: variant } } : {}),
          },
          { onConflict: 'user_id,exam_id' }
        )
      // Mirror to quiz-journey localStorage so ExamProgressBar reflects on next render
      try {
        const raw = localStorage.getItem('quiz-journey')
        const journey = raw ? JSON.parse(raw) : { selectedTrack: 'DEFAULT', progress: {} }
        if (!journey.progress) journey.progress = {}
        journey.progress[examId] = 'in_progress'
        localStorage.setItem('quiz-journey', JSON.stringify(journey))
      } catch { /* ignore */ }
    }
  }

  return { error: respError ? respError.message : null, sessionId: session.id }
}

const initialState = {
  questions: [] as Question[],
  currentIndex: 0,
  responses: {} as Record<string, Response>,
  flaggedIds: [] as string[],
  mode: 'quiz' as QuizMode,
  startedAt: null as Date | null,
  questionStartedAt: null as Date | null,
  status: 'idle' as QuizStatus,
  error: null,
  manualGrades: {} as Record<string, SelfGrade>,
  search: '',
  timer: null as QuizTimerState | null,
  pending: null as PendingAnswer | null,
  conceptListDismissed: false,
  sheets: {} as Record<string, string>,
  sheetOpen: false,
  steps: null as StepKind[] | null,
  similarOf: {} as Record<string, string>,
}

// A quiz in progress survives a reload (lib/quizResume.ts, "Surviving a
// reload"): read back here when the app starts, written below on every change.
function loadSavedSession(): Partial<typeof initialState> {
  try {
    const restored = restoreSession<Question>(
      localStorage.getItem(SAVED_QUESTIONS_KEY),
      localStorage.getItem(SAVED_SESSION_KEY),
    )
    if (!restored) return {}
    const s = restored.session
    return {
      questions: restored.questions,
      currentIndex: s.currentIndex,
      responses: s.responses as Record<string, Response>,
      flaggedIds: s.flaggedIds,
      mode: s.mode as QuizMode,
      startedAt: s.startedAt !== null ? new Date(s.startedAt) : null,
      questionStartedAt: s.questionStartedAt !== null ? new Date(s.questionStartedAt) : null,
      status: s.status,
      manualGrades: s.manualGrades as Record<string, SelfGrade>,
      search: s.search,
      timer: s.timer as QuizTimerState | null,
      pending: s.pending as PendingAnswer | null,
      conceptListDismissed: s.conceptListDismissed,
      sheets: s.sheets,
      sheetOpen: s.sheetOpen,
      steps: s.steps as StepKind[] | null,
      similarOf: s.similarOf ?? {},
    }
  } catch {
    return {}
  }
}

export const useQuizStore = create<QuizStore>((set, get) => ({
  ...initialState,
  ...loadSavedSession(),

  startQuiz(questions, mode, search = '', steps = null) {
    set({
      ...initialState,
      questions,
      steps: steps && steps.length === questions.length ? steps : null,
      mode,
      search: normalizeSearch(search),
      status: 'active',
      startedAt: new Date(),
      questionStartedAt: new Date(),
    })
  },

  queueQuestion(question) {
    set(state => {
      if (state.questions.some(q => q.id === question.id)) return state
      const at = state.currentIndex + 1
      const questions = [...state.questions.slice(0, at), question, ...state.questions.slice(at)]
      const steps = state.steps
        ? [...state.steps.slice(0, at), state.steps[state.currentIndex] ?? 'review', ...state.steps.slice(at)]
        : null
      const missed = state.questions[state.currentIndex]
      const similarOf = missed ? { ...state.similarOf, [question.id]: missed.id } : state.similarOf
      return { questions, steps, similarOf }
    })
  },

  answerQuestion(questionId, chosen) {
    const { questionStartedAt } = get()
    const timeSpent = questionStartedAt
      ? Math.round((Date.now() - questionStartedAt.getTime()) / 1000)
      : 0
    set(state => ({
      responses: { ...state.responses, [questionId]: { chosen, timeSpent } },
      status: 'reviewing',
      pending: null,
    }))
  },

  clearAnswer(questionId) {
    set(state => {
      const { [questionId]: _removed, ...rest } = state.responses
      return { responses: rest as Record<string, Response>, status: 'active' }
    })
  },

  nextQuestion() {
    const { currentIndex, questions, responses } = get()
    if (currentIndex + 1 >= questions.length) {
      set({ status: 'complete' })
    } else {
      const newIndex = currentIndex + 1
      const nextQ = questions[newIndex]
      const hasResponse = nextQ !== undefined && responses[nextQ.id] !== undefined
      set({ currentIndex: newIndex, status: hasResponse ? 'reviewing' : 'active', questionStartedAt: new Date() })
    }
  },

  goToPreviousQuestion() {
    const { currentIndex, questions, responses } = get()
    if (currentIndex <= 0) return
    const newIndex = currentIndex - 1
    const prevQ = questions[newIndex]
    const hasResponse = prevQ !== undefined && responses[prevQ.id] !== undefined
    set({ currentIndex: newIndex, status: hasResponse ? 'reviewing' : 'active', questionStartedAt: new Date() })
  },

  goToQuestion(index) {
    const { questions, responses } = get()
    if (index < 0 || index >= questions.length) return
    const q = questions[index]
    const hasResponse = q !== undefined && responses[q.id] !== undefined
    set({ currentIndex: index, status: hasResponse ? 'reviewing' : 'active', questionStartedAt: new Date() })
  },

  toggleFlag(questionId) {
    set(state => ({
      flaggedIds: state.flaggedIds.includes(questionId)
        ? state.flaggedIds.filter(id => id !== questionId)
        : [...state.flaggedIds, questionId],
    }))
  },

  setManualGrade(key, grade) {
    set(state => ({ manualGrades: { ...state.manualGrades, [key]: grade } }))
  },

  async completeQuiz(userId, priorMasteryRecords = []) {
    const { questions, responses, mode, startedAt, manualGrades, steps, search, similarOf } = get()
    // The quiz in progress is cleared from the browser once the status is
    // complete, so that waits until the results are kept in its place: a
    // failure on the way leaves the quiz to finish again, never lost.
    const keep = (session: CompletedSession) => {
      try {
        localStorage.setItem(LAST_SESSION_KEY, JSON.stringify(session))
      } catch {
        // quota exceeded — continue
      }
      set({ status: 'complete' })
    }

    const totalSeconds = startedAt
      ? Math.round((Date.now() - startedAt.getTime()) / 1000)
      : null

    const correctIds = questions.filter(q => {
      const chosen = responses[q.id]?.chosen
      return chosen !== undefined && effectiveIsCorrect(q, chosen, manualGrades)
    }).map(q => q.id)
    const correctCount = correctIds.length
    // A quiz finished early scores only what was answered; a practice exam
    // scores every question (lib/quizScore.ts, "Unanswered questions").
    const scoredCount = scoredQuestions(questions, responses, mode, manualGrades).length

    // Before any mastery write: which decayed concepts did this quiz revisit,
    // and were they still known? (roadmap L1)
    trackConceptRetention(retentionAnswers(questions, responses, manualGrades), priorMasteryRecords)
    for (const review of mistakeReviews(questions, responses, manualGrades, steps)) trackMistakeReviewed(review)

    // The concepts the quiz was started to practise: a full point from every
    // question tagged with them (lib/masteryCredit.ts).
    const practised = practisedConcepts(search)
    // A question with no answer yet leaves no record: it was neither right nor wrong.
    const answered = questions.filter(q => responses[q.id]?.chosen !== undefined && !q.no_solution)
    // Today's draw reaches for the questions answered longest ago first.
    noteLocalAnswered(userId ?? '', answered.map(q => q.id), new Date())
    // Today ticks a concept whose latest answer today earned it a full point (lib/sessionDraw.ts, `rightToday`),
    // and a miss got right on the similar question tried after it.
    appendTodayResults(withCorrections(
      answered.map(q => [q.id, earnsFullPoint(q, responses[q.id]!.chosen, manualGrades)] as const),
      similarOf,
    ))

    if (!userId) {
      // Unauthenticated: no DB to fetch from, so compute transitions from the
      // caller-provided priorMasteryRecords (localStorage). Fire the level-up
      // event so TodayCard reflects progress, then return early.
      const mastery = computeMastery(questions, responses, priorMasteryRecords, manualGrades, keepGuestMastery, practised)
      keepGuestHistory(answered, responses, manualGrades, mastery.transitions)
      const masteryTransitions = collectLevelledConcepts(mastery.transitions)
      const upward = masteryTransitions.filter(
        t => t.to === 'level1' || t.to === 'level2' || t.to === 'level3',
      )
      const completedSession: CompletedSession = {
        questions,
        responses,
        mode,
        correctCount,
        totalQuestions: scoredCount,
        timeTakenSeconds: totalSeconds,
        completedAt: new Date().toISOString(),
        masteryTransitions,
        manualGrades: Object.keys(manualGrades).length > 0 ? manualGrades : undefined,
        steps: steps ?? undefined,
        sitting: paperSitting(mode, questions),
        conceptOutcomes: mastery.outcomes,
        needsCloudSync: true,
        practised: [...practised],
      }
      keep(completedSession)
      keepPaperResult(completedSession)
      appendTodayLevelUps(upward.map(t => ({
        conceptSlug: t.conceptSlug,
        from: t.from,
        to: t.to,
        at: new Date().toISOString(),
      })))
      addDailyQuizStats(correctCount, scoredCount, questions[0]?.exam ?? null)
      // Remember what today's quizzes have already served so the next Today's
      // Plan launch draws fresh questions rather than repeating these.
      appendTodayAnsweredIds(questions.map(q => q.id))
      // A correct answer counts as a day of study — extend the streak (guest:
      // localStorage). Gated on at least one correct answer so an all-wrong quiz
      // doesn't bank the day. Idempotent per local day; fire-and-forget.
      if (correctCount > 0) void recordStreakActivity(null)
      // Award XP and count the quiz for stickers (guest: localStorage). Fire-and-forget.
      awardXpAndStickers(null, questions, responses, manualGrades, masteryTransitions)
      return
    }

    // Signed in: the results are worked out and kept in the browser first,
    // before anything touches the network, so the results screen opens at
    // once and a reload while the account is being written loses nothing.
    // The save to the account runs in the background and is retried, from the
    // browser's copy, until it lands (`syncPendingSessionToCloud`).
    const mastery = computeMastery(questions, responses, priorMasteryRecords, manualGrades, undefined, practised)
    const masteryTransitions = collectLevelledConcepts(mastery.transitions)

    const upward = masteryTransitions.filter(
      t => t.to === 'level1' || t.to === 'level2' || t.to === 'level3',
    )

    const completedSession: CompletedSession = {
      questions,
      responses,
      mode,
      correctCount,
      totalQuestions: scoredCount,
      timeTakenSeconds: totalSeconds,
      completedAt: new Date().toISOString(),
      masteryTransitions,
      conceptOutcomes: mastery.outcomes,
      manualGrades: Object.keys(manualGrades).length > 0 ? manualGrades : undefined,
      steps: steps ?? undefined,
      sitting: paperSitting(mode, questions),
      needsCloudSync: true,
      savedBy: userId,
      practised: [...practised],
    }
    keep(completedSession)
    keepPaperResult(completedSession)

    addDailyQuizStats(correctCount, scoredCount, questions[0]?.exam ?? null)
    // Remember what today's quizzes have already served so the next Today's
    // Plan launch draws fresh questions rather than repeating these.
    appendTodayAnsweredIds(questions.map(q => q.id))

    // A correct answer counts as a day of study — extend the streak (signed-in:
    // Supabase). Gated on at least one correct answer so an all-wrong quiz
    // doesn't bank the day. Idempotent per local day; fire-and-forget so a
    // streak write never blocks or fails the session save.
    if (correctCount > 0) void recordStreakActivity(userId)
    // Award XP (signed-in: Supabase) and count the quiz for stickers. Fire-and-forget.
    awardXpAndStickers(userId, questions, responses, manualGrades, masteryTransitions)

    appendTodayLevelUps(upward.map(t => ({
      conceptSlug: t.conceptSlug,
      from: t.from,
      to: t.to,
      at: new Date().toISOString(),
    })))

    // Never awaited: the results screen doesn't wait on the account.
    void syncPendingSessionToCloud(userId, priorMasteryRecords)
      .catch(err => console.error('quiz: saving the finished quiz failed; it will be retried:', err))
  },

  resetQuiz() {
    localStorage.removeItem(LAST_SESSION_KEY)
    set(initialState)
  },

  leaveQuiz() {
    // The id list a Search launch handed over in sessionStorage belongs to this
    // quiz alone; leaving it would seed the next `selection=stored` launch.
    try { sessionStorage.removeItem('actuarial_selected_ids') } catch { /* ignore */ }
    get().resetQuiz()
  },

  setSheet(questionId, workbook) {
    set(state => {
      const { [questionId]: _old, ...rest } = state.sheets
      return { sheets: workbook === null ? rest : { ...rest, [questionId]: workbook } }
    })
  },

  setSheetOpen(open) {
    set({ sheetOpen: open })
  },

  startTimer(allowanceSeconds) {
    const { status, questions, timer } = get()
    if (timer !== null) return
    if ((status !== 'active' && status !== 'reviewing') || questions.length === 0) return
    set({ timer: { startedAt: Date.now(), allowanceSeconds } })
  },

  setPending(pending) {
    set({ pending })
  },

  dismissConceptList() {
    set({ conceptListDismissed: true })
  },
}))

// Write the session as it changes; clear it once the quiz is over or left.
// Best-effort: a full or blocked storage must never break the quiz.
useQuizStore.subscribe((state, prev) => {
  try {
    const saved = savedSession(state)
    if (!saved) {
      if (savedSession(prev)) {
        localStorage.removeItem(SAVED_SESSION_KEY)
        localStorage.removeItem(SAVED_QUESTIONS_KEY)
      }
      return
    }
    if (state.questions !== prev.questions || !savedSession(prev)) {
      localStorage.setItem(SAVED_QUESTIONS_KEY, JSON.stringify(state.questions))
    }
    localStorage.setItem(SAVED_SESSION_KEY, JSON.stringify(saved))
  } catch { /* ignore */ }
})

export function readLastSession(): CompletedSession | null {
  try {
    const raw = localStorage.getItem(LAST_SESSION_KEY)
    if (!raw) return null
    return JSON.parse(raw) as CompletedSession
  } catch {
    return null
  }
}

// Saves the finished quiz kept in the browser to the account: one finished
// signed in (completeQuiz starts it in the background; QuizSessionSync retries
// it after a reload or a lost connection), or one finished signed out, once
// the reader signs in from the results screen. Reads the session straight from
// localStorage — rather than the live store, which may have already been
// reset — and makes the account's writes (mastery, quiz_sessions, responses,
// gems, exam progress). Returns true once the session is saved.
export function syncPendingSessionToCloud(
  userId: string,
  priorMasteryRecords: ConceptMasteryRecord[] = [],
): Promise<boolean> {
  const session = readLastSession()
  if (!session?.needsCloudSync) return Promise.resolve(false)
  // A quiz finished on another account is that account's to save.
  if (session.savedBy && session.savedBy !== userId) return Promise.resolve(false)
  // One save at a time per quiz: the background save, the results screen and
  // the app's retry all ask for it, and two would write the quiz twice.
  const key = `${userId}::${session.completedAt}`
  const running = pendingSyncs.get(key)
  if (running) return running
  const run = runPendingSync(userId, session, priorMasteryRecords)
    .finally(() => pendingSyncs.delete(key))
  pendingSyncs.set(key, run)
  return run
}

const pendingSyncs = new Map<string, Promise<boolean>>()

/** Rewrites the kept results, if they are still this quiz's. */
function updateLastSession(completedAt: string, patch: Partial<CompletedSession>): void {
  const current = readLastSession()
  if (!current || current.completedAt !== completedAt) return
  try {
    localStorage.setItem(LAST_SESSION_KEY, JSON.stringify({ ...current, ...patch }))
  } catch {
    // quota exceeded — continue
  }
}

async function runPendingSync(
  userId: string,
  session: CompletedSession,
  priorMasteryRecords: ConceptMasteryRecord[],
): Promise<boolean> {
  const { questions, responses, mode, correctCount, timeTakenSeconds, manualGrades = {}, completedAt } = session
  // A paper published without solutions: nothing in it was marked, so there is nothing to save.
  if (questions.length > 0 && questions.every(q => q.no_solution)) {
    updateLastSession(completedAt, { needsCloudSync: false, savedBy: undefined })
    return true
  }
  const practised = new Set(session.practised ?? [])
  // Finished signed out and saved now, on sign-in.
  const fromGuest = !session.savedBy

  let masteryTransitions: MasteryTransition[]
  if (session.masterySynced) {
    masteryTransitions = session.syncTransitions ?? session.masteryTransitions ?? []
  } else {
    try {
      masteryTransitions = (await upsertMasteryFromResponses(userId, questions, responses, priorMasteryRecords, manualGrades, practised)).transitions
      updateLastSession(completedAt, { masterySynced: true, syncTransitions: masteryTransitions })
    } catch (masteryErr) {
      console.error('concept_mastery upsert failed during quiz save:', masteryErr)
      masteryTransitions = computeMastery(questions, responses, priorMasteryRecords, manualGrades, undefined, practised).transitions
    }
  }

  const { error, sessionId } = await persistSessionToCloud(userId, {
    questions,
    responses,
    mode,
    correctCount,
    totalSeconds: timeTakenSeconds,
    masteryTransitions,
    manualGrades: Object.keys(manualGrades).length > 0 ? manualGrades : undefined,
    kind: sessionKind(mode, session.steps),
    sitting: session.sitting ?? null,
  })
  // No quiz row written: nothing landed, so it is tried again later. Once the
  // row is in, a later failure (its answers) is not retried, or the quiz
  // would be listed twice.
  if (!sessionId) {
    console.error('Failed to save the finished quiz; it will be retried:', error)
    return false
  }
  if (error) console.error('Saved the quiz, but not all of its answers:', error)

  if (fromGuest) {
    // Seed the signed-in streak for today from this just-synced guest session —
    // only when it had a correct answer (matches the live completeQuiz gate).
    if (correctCount > 0) void recordStreakActivity(userId)
    // Award XP for the just-synced guest session on the account. Its stickers
    // were counted in the browser when it was played.
    awardXpAndStickers(userId, questions, responses, manualGrades, masteryTransitions, false)
  }

  // Mark as synced so a later visit to /review (or a re-render of this one)
  // doesn't insert a duplicate quiz_sessions row. Keep the rest of the session
  // intact — it's still what /review renders.
  updateLastSession(completedAt, { needsCloudSync: false, savedBy: undefined })
  return true
}

/**
 * Persist answers given outside a quiz run — the Tutor's parts, a class's
 * checks, and any other surface that answers questions one at a time instead
 * of launching a quiz. Runs the same writes
 * completeQuiz performs for an authenticated user (mastery, quiz_sessions +
 * question_responses, gems, exam progress, daily stats, streak, XP/quests/
 * leagues) so a question fixed in the panel counts exactly as much as one fixed
 * inside a quiz — and, because it lands in question_responses, drops off the
 * mistakes list.
 *
 * Deliberately does *not* touch LAST_SESSION_KEY: /review belongs to the last
 * real quiz, and a handful of corrected questions shouldn't replace it.
 *
 * @param responses answered questions only, keyed by question id
 */
export async function recordReviewAnswers(
  userId: string | null,
  questions: Question[],
  responses: Record<string, QuizResponse>,
  priorMasteryRecords: ConceptMasteryRecord[] = [],
  manualGrades: Record<string, SelfGrade> = {},
  written: { source: WrittenSource; partLabels?: Record<string, string | null> } = { source: 'review' },
): Promise<void> {
  const answered = questions.filter(q => responses[q.id] !== undefined && !q.no_solution)
  if (answered.length === 0) return

  const correctCount = answered.filter(q =>
    effectiveIsCorrect(q, responses[q.id]!.chosen, manualGrades),
  ).length

  // A missed question's concepts can be past their decay window too.
  trackConceptRetention(retentionAnswers(answered, responses, manualGrades), priorMasteryRecords)

  noteLocalAnswered(userId ?? '', answered.map(q => q.id), new Date())
  appendTodayResults(answered.map(q => [q.id, earnsFullPoint(q, responses[q.id]!.chosen, manualGrades)] as const))

  let masteryTransitions: MasteryTransition[]
  if (userId) {
    try {
      masteryTransitions = (await upsertMasteryFromResponses(userId, answered, responses, priorMasteryRecords, manualGrades)).transitions
    } catch (masteryErr) {
      console.error('concept_mastery upsert failed during mistake review:', masteryErr)
      masteryTransitions = computeMastery(answered, responses, priorMasteryRecords, manualGrades).transitions
    }
  } else {
    masteryTransitions = computeMastery(answered, responses, priorMasteryRecords, manualGrades, keepGuestMastery).transitions
    keepGuestHistory(answered, responses, manualGrades, masteryTransitions)
  }
  masteryTransitions = collectLevelledConcepts(masteryTransitions)

  const upward = masteryTransitions.filter(
    t => t.to === 'level1' || t.to === 'level2' || t.to === 'level3',
  )

  addDailyQuizStats(correctCount, answered.length, answered[0]?.exam ?? null)
  appendTodayAnsweredIds(answered.map(q => q.id))
  appendTodayLevelUps(upward.map(t => ({
    conceptSlug: t.conceptSlug,
    from: t.from,
    to: t.to,
    at: new Date().toISOString(),
  })))
  if (correctCount > 0) void recordStreakActivity(userId)
  awardXpAndStickers(userId, answered, responses, manualGrades, masteryTransitions)

  if (!userId) return

  const { error } = await persistSessionToCloud(userId, {
    questions: answered,
    responses,
    mode: 'quiz',
    correctCount,
    totalSeconds: answered.reduce((sum, q) => sum + (responses[q.id]?.timeSpent ?? 0), 0),
    masteryTransitions,
    manualGrades: Object.keys(manualGrades).length > 0 ? manualGrades : undefined,
    writtenSource: written.source,
    partLabels: written.partLabels,
    // Answers banked one at a time are not a quiz: Quiz history leaves them out.
    kind: 'review',
  })
  if (error) console.error('Failed to save reviewed answers:', error)
}

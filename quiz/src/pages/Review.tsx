import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { ChevronDown, ChevronLeft, ChevronRight, Loader2, X } from 'lucide-react'
import { useBack } from '@/hooks/useBack'
import { isQuizAt, isStudyGuidePath } from '@/lib/navTrail'
import { useQuizStore, readLastSession, syncPendingSessionToCloud } from '@/stores/quizStore'
import type { CompletedSession } from '@/stores/quizStore'
import { useAuth } from '@/hooks/useAuth'
import { useConceptMastery } from '@/hooks/useConceptMastery'
import { useConceptPopup } from '@/hooks/useConceptPopup'
import { useWikiSyllabus } from '@/hooks/useWikiSyllabus'
import { loadCachedStudyPlan } from '@/lib/studyPlan'
import { QuestionCard } from '@/components/QuestionCard'
import { AnswerDot } from '@/components/AnswerDot'
import { LevelSquare } from '@/components/LevelSquare'
import { LEVEL_SQUARE_LOOK, LEVEL_SQUARE_NEXT_FILL, levelSquareLabel } from '@/lib/levelSquare'
import { CheckMark } from '@/components/CheckMark'
import { useSoundEffects } from '@/hooks/useSoundEffects'
import { motionAllowed } from '@/lib/viewTransition'
import { ResultsBar, SessionProgress } from '@/components/session/SessionProgress'
import { LevelWhyButton } from '@/components/session/LevelWhyButton'
import { SyllabusGain } from '@/components/session/SyllabusGain'
import { GROUND } from '@/components/ui/OutlineCard'
import { formatScore, questionPoints, quizPoints, scoredQuestions } from '@/lib/quizScore'
import { questionCredit } from '@/lib/parser'
import { inkChip } from '@/components/ui/ink'
import { Button } from '@/components/ui/button'
import type { MasteryState } from '@/lib/mastery'
import { buildMasteryLookup, resolveConceptState, slugForLink } from '@/lib/conceptMatch'
import { ConceptPopup } from '@/components/wiki/ConceptPopup'
import { RewardsOverlay, type PlanBonus } from '@/components/RewardsOverlay'
import { StreakCompleteOverlay } from '@/components/StreakCompleteOverlay'
import { ConceptLevelUpCeremony } from '@/components/ConceptLevelUpCeremony'
import { STREAK_ENABLED } from '@/lib/featureFlags'
import { EXAM_LABEL_TO_ID } from '@/lib/examIds'
import { getDailyGems } from '@/lib/dailyProgressStore'
import { sessionGems } from '@/lib/gemEconomy'
import { planBonusClaimed } from '@/lib/planBonus'
import { useSubscription } from '@/hooks/useSubscription'
import { PracticeExamDebrief } from '@/components/session/PracticeExamDebrief'
import { GuestSavePrompt } from '@/components/GuestSavePrompt'
import { PLACEMENT_PARAM } from '@/lib/placement'
import { markGuestSavePromptAsked, readGuestSavePromptAsked, shouldAskGuestToSave } from '@/lib/guestSavePrompt'
import { ANSWER_LABEL, type AnswerState } from '@/lib/answerState'
import { MASTERY_LABEL } from '@/lib/masteryBadge'
import { syllabusForBank } from '@/lib/practiceExam'
import { computeExamReadiness } from '@/lib/readiness'
import { answerCounts, countsLabel, finalSegments, partGradesOf, segmentGroups } from '@/lib/sessionProgress'
import {
  ceremonyMoves,
  conceptName,
  conceptRows,
  conceptRowsShown,
  isLevelUp,
  levelledUp,
  recordsAfter,
  recordsBefore,
  resultRows,
  syllabusCountMs,
  syllabusGain,
  timeTaken,
  toFix,
  type ConceptRow,
  conceptFillPlan,
  CONCEPT_FILL_EASE,
  CONCEPT_FILL_MS,
  CONCEPT_TICK_AFTER_MS,
  type FixRow,
  defaultQuestionsFilter,
  pointsLabel,
  questionsChips,
  questionsShown,
  stepReview,
  type QuestionsFilter,
  type ReviewWalk,
} from '@/lib/sessionResults'
import { playSound } from '@/lib/soundEngine'
import { readStickers } from '@/lib/stickerStore'
import type { Question } from '@/lib/parser'
import { wikiRoute } from '@/lib/wikiRoutes'
import { cn } from '@/lib/utils'
import { StickyFoot } from '@/components/ui/StickyFoot'
import { Popup, PopupFoot } from '@/components/ui/Popup'
import { QUIZ_SCREEN } from '@/lib/practiceHome'
import { QUIZ_HISTORY_PATH } from '@/lib/quizHistory'
import { FIX_PARAM } from '@/lib/sessionSteps'
import { markConceptReturn, practisedConceptOn, sessionStore } from '@/lib/conceptReturn'
import { PRACTISE_PARAM } from '@/lib/masteryCredit'

// Lazy, so the add-exam code stays out of the results' chunk.
const ExamDateAsk = lazy(() => import('@/components/question/ExamDateAsk'))

// Shared "quiz these exact questions" seam (same key RecentMistakesCard and
// MasteryAnalyticsCard write) — keeps the retry URL small for a long miss list.
const SELECTED_IDS_KEY = 'actuarial_selected_ids'

// Mirrors the target-state progression used by TodayCard/ReadinessCard to
// decide whether a concept has reached today's assigned goal.
const NEXT_STATE: Partial<Record<MasteryState, MasteryState>> = {
  new: 'level1', forgotten: 'level1', level1: 'level2', level2: 'level3',
}
const STATE_ORDER: Record<MasteryState, number> = {
  new: 0, forgotten: 0, level1: 1, level2: 2, level3: 3,
}

// ─── After the quiz ───────────────────────────────────────────────────────────

const FIRST_QUIZ_CUE_KEY = 'actuarial_first_quiz_cue'

// A reader's first finished quiz: a new notebook's spine cracked open, once,
// after the results' own ceremonies and the syllabus count-up. "First" is the
// sticker record's quiz count (bumped as the quiz finished), and the browser
// keeps a note so a reload never plays it twice.
function playFirstQuizCue(syllabusPoints: number) {
  try {
    if (localStorage.getItem(FIRST_QUIZ_CUE_KEY)) return
    if ((readStickers().counts.quizzes ?? 0) !== 1) return
    localStorage.setItem(FIRST_QUIZ_CUE_KEY, '1')
  } catch {
    return
  }
  window.setTimeout(() => playSound('spineCrack'), syllabusCountMs(syllabusPoints) + 250)
}

// The popups after the level-up ceremony, one at a time: the streak (when
// today's first right answer grew it), then Rewards (quests the quiz cleared,
// today's Study Plan bonus, the quiz's gems). Each resolves as soon as it is
// closed, or at once when it has nothing to show, handing on to the next.
// `onDone` fires once both have had their turn, for the save prompt.
function AfterQuizPopups({
  streakEligible, quizGems, quizDetail, planBonus, onDone,
}: {
  streakEligible: boolean
  quizGems: number
  quizDetail: string
  planBonus: PlanBonus | null
  onDone: () => void
}) {
  const [streakDone, setStreakDone] = useState(!streakEligible)
  const onDoneRef = useRef(onDone)
  onDoneRef.current = onDone
  return (
    <>
      {streakEligible && !streakDone && (
        <StreakCompleteOverlay onResolved={() => setStreakDone(true)} />
      )}
      {streakDone && (
        <RewardsOverlay
          quizGems={quizGems}
          quizDetail={quizDetail}
          planBonus={planBonus}
          onResolved={() => onDoneRef.current()}
        />
      )}
    </>
  )
}

// ─── Main page ────────────────────────────────────────────────────────────────

// The results (docs/redesign-spec.md §5.3, canvas `Results`), top to bottom:
// the score as one figure and the time, the bar in its final colours with its
// counts, what to fix with the one filled button, what levelled up with the
// syllabus gain, the right answers folded, and the way back to Today.
/**
 * A quiz read back from Quiz history (pages/QuizHistoryResult.tsx): the same
 * screen, with nothing of the moment replayed — no ceremony, streak, rewards,
 * plan bonus, save prompt or syllabus gain — and the way back to the history.
 */
export interface PastResultsView {
  session: CompletedSession
  /** What was sat: "Quiz · Reserving for Reinsurance". */
  heading: string
  /** The exam and when: "Exam 5 · Today, 7:40 AM". */
  detail: string
  /** Answers whose question is no longer in the bank. */
  missing: number
  /**
   * Drawn inside a popup on Today (Quiz history's overlay) rather than as a
   * page: no reader of its own, the foot is the popup's, and the way back is
   * this call rather than the browser's Back.
   */
  onLeave?: () => void
}

const isQuizPath = (path: string) => path.split(/[?#]/)[0] === '/quiz'
const isTodayPath = (path: string) => path.split(/[?#]/)[0] === '/dashboard'

/** At most this many rows of To fix get their underline heard. */
const UNDERLINES = 4
const UNDERLINE_GAP_MS = 110

/**
 * Each row of To fix underlined in pencil (`fixUnderline`), once the
 * after-quiz popups have played: a stroke a row, a few at most. Draws nothing.
 */
function FixUnderlines({ rows, ready }: { rows: number; ready: boolean }) {
  const played = useRef(false)
  useEffect(() => {
    if (!ready || played.current || rows === 0) return
    played.current = true
    for (let i = 0; i < Math.min(rows, UNDERLINES); i++) {
      window.setTimeout(() => playSound('fixUnderline'), i * UNDERLINE_GAP_MS)
    }
  }, [ready, rows])
  return null
}

export default function Review({ past }: { past?: PastResultsView } = {}) {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { search } = useLocation()
  // Where the quiz was started, even if the reader left it for another page
  // and came back to it.
  const origin = { skip: isQuizPath, behind: isQuizAt(search) }
  const back = useBack({ to: QUIZ_SCREEN, label: 'Quiz' }, origin)
  const historyBack = useBack({ to: QUIZ_HISTORY_PATH, label: 'Quiz history' })
  // Back to Today: the browser's Back when Today is the page behind the quiz,
  // else up to it in the review's place. Never a new entry on top, which left
  // the results behind Today for the phone's Back to open again.
  const today = useBack({ to: '/dashboard', label: 'Today' }, { ...origin, only: isTodayPath })
  const { user, loading: authLoading } = useAuth()
  const { records: masteryRecords, loading: masteryLoading } = useConceptMastery()
  const { resetQuiz } = useQuizStore()
  const { isPro, loading: subscriptionLoading } = useSubscription()
  const { syllabi } = useWikiSyllabus()
  const openConceptAt = useConceptPopup(s => s.openAt)
  const [session, setSession] = useState<CompletedSession | null>(past?.session ?? null)
  const isPast = !!past
  const embedded = !!past?.onLeave
  // Holds the streak and Rewards until the level-up ceremony (if any) has been
  // closed, so they play one after another rather than stacking.
  const [levelUpsDone, setLevelUpsDone] = useState(false)
  // The Questions list's chip, once the reader picks one (else its default).
  const [pickedFilter, setPickedFilter] = useState<QuestionsFilter | null>(null)
  // The question open in the review popup, and the list it steps through.
  const [walk, setWalk] = useState<ReviewWalk | null>(null)
  const syncingRef = useRef(false)
  // The guest save prompt — asked once, after the celebrations have played.
  const [celebrationsDone, setCelebrationsDone] = useState(false)
  // Your concepts has played (or has nothing to play): the syllabus counts next.
  const [conceptsPlayed, setConceptsPlayed] = useState(false)
  // After a placement test's question: the exam date first, then the account.
  const placed = !past && searchParams.get(PLACEMENT_PARAM) === '1'
  const [dateAsked, setDateAsked] = useState(false)
  const onDateAsked = useCallback(() => setDateAsked(true), [])
  const [guestSaveAsked, setGuestSaveAsked] = useState(() => readGuestSavePromptAsked())

  useEffect(() => {
    if (isPast) return
    const last = readLastSession()
    if (last) {
      setSession(last)
    } else {
      console.warn('Review: no completed session in localStorage; redirecting to /')
      navigate(QUIZ_SCREEN, { replace: true })
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // If this quiz was completed while signed out (session.needsCloudSync), and
  // the user has since signed in or created an account from this screen's
  // "Sign In" prompt, persist it to their account now — same DB writes as if
  // they'd been logged in when they finished the quiz.
  // A quiz finished signed in is still being saved in the background; this
  // joins that save rather than starting a second one.
  useEffect(() => {
    if (isPast || !user || !session?.needsCloudSync || masteryLoading || syncingRef.current) return
    syncingRef.current = true
    syncPendingSessionToCloud(user.id, masteryRecords)
      .then(synced => {
        // A quiz finished signed in is saved behind the screen (completeQuiz):
        // what is on screen doesn't change, so nothing is drawn again.
        if (synced && !session.savedBy) setSession(readLastSession())
      })
      .catch(err => console.error('Failed to sync pending quiz session:', err))
      .finally(() => { syncingRef.current = false })
  }, [isPast, user, session, masteryLoading, masteryRecords])

  const progressKey = useMemo(() => {
    if (!session) return null
    return EXAM_LABEL_TO_ID[session.questions[0]?.exam ?? ''] ?? null
  }, [session])

  const studyPlan = useMemo(() => {
    return progressKey ? loadCachedStudyPlan(progressKey) : null
  }, [progressKey])

  const newlyCompletedSlugs = useMemo(() => {
    const slugs = new Set<string>()
    for (const t of session?.masteryTransitions ?? []) {
      if (t.to === 'level1' || t.to === 'level2' || t.to === 'level3') {
        slugs.add(t.conceptSlug.toLowerCase())
      }
    }
    return slugs
  }, [session])

  // Today's Study Plan completion — mirrors ReadinessCard's "all concepts on
  // target" check, but scoped to what's needed here so we can surface the 2×
  // bonus unlock right after the quiz that finished it, instead of waiting for
  // the user to return to the Dashboard.
  const planJustCompleted = useMemo(() => {
    if (!progressKey || !studyPlan || masteryLoading) return false
    if (studyPlan.status === 'review_mode') return false
    const concepts = studyPlan.todaysConcepts
    if (concepts.length === 0) return false
    const lookup = buildMasteryLookup(masteryRecords.filter(r => r.exam_id === progressKey))
    const now = new Date()
    return concepts.every(name => {
      const current = resolveConceptState(lookup, { name }, now)
      const target: MasteryState = current === 'level3' ? 'level3' : (NEXT_STATE[current] ?? 'level1')
      const advancedToday = newlyCompletedSlugs.has(name.toLowerCase())
      return STATE_ORDER[current] >= STATE_ORDER[target] || advancedToday
    })
  }, [progressKey, studyPlan, masteryLoading, masteryRecords, newlyCompletedSlugs])

  // Today's Study Plan bonus, a row of Rewards: the day's gems so far, paid
  // again. Fixed when first seen, so it doesn't move as gems are collected.
  const [planBonus, setPlanBonus] = useState<PlanBonus | null>(null)
  const planBonusHandledRef = useRef(false)

  useEffect(() => {
    if (isPast || planBonusHandledRef.current || !planJustCompleted || !progressKey || !user) return
    planBonusHandledRef.current = true
    const amount = getDailyGems()
    const examLabel = session?.questions[0]?.exam
    if (amount > 0 && examLabel && !planBonusClaimed(progressKey)) setPlanBonus({ examKey: progressKey, examLabel, amount })
  }, [isPast, planJustCompleted, progressKey, user, session])

  // ── The syllabus, and how far this quiz moved it ──────────────────────────
  const syllabus = useMemo(() => {
    const exam = session?.questions[0]?.exam
    return exam ? syllabusForBank(syllabi, exam) : null
  }, [syllabi, session])
  // Kept while the levels are read again (the quiz's save landing does that),
  // so the card doesn't leave the page and count a second time.
  const lastFigures = useRef<ReturnType<typeof syllabusGain> | null>(null)
  const syllabusFigures = useMemo(() => {
    if (isPast || !syllabus || !progressKey || !session) return null
    if (masteryLoading) return lastFigures.current
    const now = new Date()
    const records = recordsAfter(
      masteryRecords.filter(r => r.exam_id === progressKey),
      session.masteryTransitions, progressKey, session.completedAt,
    )
    const after = computeExamReadiness(syllabus, records, now)
    if (after.counts.total === 0) return null
    const before = computeExamReadiness(
      syllabus,
      recordsBefore(records, session.masteryTransitions, now.toISOString()),
      now,
    )
    lastFigures.current = syllabusGain(before.overallPct, after.overallPct)
    return lastFigures.current
  }, [isPast, syllabus, progressKey, masteryLoading, masteryRecords, session])

  if (!session) {
    return (
      <div className={cn(GROUND, 'flex min-h-dvh items-center justify-center')}>
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    )
  }

  const { correctCount, timeTakenSeconds } = session
  const manualGrades = session.manualGrades ?? {}
  // Score by points with partial credit: each question earns its fraction of
  // what it is worth (a 2.5-point question counts five times a 0.5-point one).
  // correctCount stays the whole-question count that drives gems and the
  // streak; points is what the results screen prints.
  // A quiz finished early is scored on what was answered; its untried questions
  // are Unanswered, not wrong. A practice exam scores every question.
  const points = quizPoints(
    scoredQuestions(session.questions, session.responses, session.mode, manualGrades),
    session.responses,
    manualGrades,
  )
  // The quiz's gems, worked out as the database works them out (it pays them).
  const quizGems = sessionGems(
    scoredQuestions(session.questions, session.responses, session.mode, manualGrades),
    session.responses,
    manualGrades,
  )
  const quizDetail = points.unitPoints && points.earned === correctCount
    ? `${correctCount} right ${correctCount === 1 ? 'answer' : 'answers'}`
    : `${formatScore(points.earned)} ${points.earned === 1 ? 'point' : 'points'}`

  // Every question's final colour, and the bar cut by step in today's session.
  const states = finalSegments(session.questions, session.responses, manualGrades)
  const counts = answerCounts(states)
  // Every question here has no answer yet, so there is no score to print.
  const unscored = states.length > 0 && counts.ungraded === states.length
  const groups = segmentGroups(session.questions.length, session.steps)
  const fixRows = resultRows(session.questions, states, toFix)
  // Every question, in the order asked, and the ones the chip shows.
  const allRows = resultRows(session.questions, states, () => true)
  const chips = questionsChips(states)
  const filter = pickedFilter ?? defaultQuestionsFilter(states)
  const shownRows = questionsShown(allRows, filter)
  const rowPoints = (q: Question) =>
    pointsLabel(questionPoints(q) * questionCredit(q, session.responses[q.id]?.chosen, manualGrades), questionPoints(q))

  // Level-ups the quiz produced. Every one is a row under "Levelled up" and a
  // card in the full-screen ceremony (lib/sessionResults.ts).
  const moves = levelledUp(session.masteryTransitions)
  // Where every concept answered stands (a session saved before points has
  // only its moves, and keeps the Levelled up list).
  const standingRows = session.conceptOutcomes ? conceptRows(session.conceptOutcomes) : null
  const ceremony = ceremonyMoves(session.masteryTransitions)

  // What "Fix these N" re-quizzes: the questions this session didn't get full
  // credit on, a partial and an unanswered one included.
  const retryIds = fixRows.map(row => row.question.id)
  const retryMode = session.mode

  function handleTryAgain(ids: string[] = retryIds, mode: string = retryMode) {
    if (ids.length === 0) return
    try {
      sessionStorage.setItem(SELECTED_IDS_KEY, JSON.stringify(ids))
    } catch {
      /* ignore quota/private-mode errors */
    }
    // Build the params from scratch rather than reusing this page's: the original
    // topic/concept/count filters would be dead weight (an ids selection wins in
    // filterQuestions) and a stale `count` could truncate the retry set.
    const params = new URLSearchParams({
      selection: 'stored',
      mode,
      count: String(ids.length),
      [FIX_PARAM]: '1',
    })
    // Carry the reveal the finished session ran under; with none in the URL the
    // quiz falls back to the reader's saved choice for this mode, which is a
    // better guess than pinning the retry to 'during'.
    // A section practiced from a Practice Exam's debrief is a quiz, under the quiz's own choice.
    const reveal = mode === retryMode ? searchParams.get('reveal') : null
    if (reveal) params.set('reveal', reveal)
    const from = searchParams.get('from')
    if (from) params.set('from', from)
    // Fixing a practice's misses still practises its concepts.
    for (const concept of searchParams.getAll(PRACTISE_PARAM)) params.append(PRACTISE_PARAM, concept)
    resetQuiz()
    navigate(`/quiz?${params.toString()}`)
  }

  // The ceremony plays first, then hands off to the streak and Rewards, and
  // the save prompt comes last. With no ceremony the others start at once.
  const hasCeremony = !past && ceremony.length > 0
  const showLevelUpCeremony = hasCeremony && !levelUpsDone
  const celebrationsReady = !hasCeremony || levelUpsDone
  const showGuestSavePrompt = !past && !unscored && celebrationsReady && celebrationsDone
    && (!placed || !syllabus || dateAsked)
    && shouldAskGuestToSave({
      authLoading,
      signedIn: !!user,
      finishedAsGuest: !!session.needsCloudSync && !session.savedBy,
      alreadyAsked: guestSaveAsked,
    })
  const closeGuestSavePrompt = () => {
    markGuestSavePromptAsked()
    setGuestSaveAsked(true)
  }

  // A concept row under a solution opens it in the reader, over the question's tags.
  function openConcept(question: Question, links: string[], index: number) {
    const refs = links.map(link => ({ kind: 'concept' as const, name: slugForLink(link) ?? link }))
    openConceptAt(refs, index, `review:${question.id}`, null, null, { walk: 'question' })
  }

  // Back to the study guide page the quiz was started from; from anywhere else,
  // back to Today for an account. A visitor has no Today yet, so always back to
  // where the quiz was started.
  const toOrigin = !user || (back.fromTrail && isStudyGuidePath(back.to))
  // Started from a concept in the reader over an exam page: that concept opens
  // there again (lib/conceptReturn.ts).
  const originConcept = toOrigin && back.fromTrail
    ? practisedConceptOn(back.to, searchParams.getAll(PRACTISE_PARAM), syllabi)
    : null
  function leave() {
    // A past quiz leaves the last one's results where they are.
    if (past) { if (past.onLeave) past.onLeave(); else historyBack.go(); return }
    resetQuiz()
    if (originConcept) markConceptReturn(sessionStore(), back.to, originConcept)
    if (toOrigin) back.go()
    else today.go()
  }
  const leaveLabel = past ? 'Back to Quiz history' : toOrigin ? `Back to ${originConcept ?? back.label}` : 'Back to Today'

  // The foot: the page's held foot, or the popup's when drawn on Today.
  const foot = (children: ReactNode) => embedded ? (
    <PopupFoot className={cn(fixRows.length > 0 && 'mt-0')}><div data-testid="results-foot" className="contents">{children}</div></PopupFoot>
  ) : (
    <StickyFoot className={cn('-mx-5 -mb-6 px-5', fixRows.length > 0 && 'mt-0')} innerClassName="max-w-none" testId="results-foot">
      {children}
    </StickyFoot>
  )

  const time = timeTaken(timeTakenSeconds)
  const scoreUnit = points.unitPoints ? '' : ' points'

  const solution = (row: FixRow<Question>) => (
    <div>
      <QuestionCard
        question={row.question}
        selectedAnswer={session.responses[row.question.id]?.chosen ?? null}
        onAnswer={() => {/* read-only on the results */}}
        showExplanation={true}
        isLocked={true}
        feedback
        onOpenConcept={(links, index) => openConcept(row.question, links, index)}
        selfGrade={row.question.type === 'free-entry' ? manualGrades[row.question.id] : undefined}
        partManualGrades={row.question.type === 'multi-part' ? partGradesOf(row.question.id, manualGrades) : undefined}
        essaySelfGrades={row.question.type === 'multi-part' ? partGradesOf(row.question.id, manualGrades) : undefined}
      />
    </div>
  )

  const questionsList = (
    <section
      aria-labelledby="results-questions"
      data-testid="results-questions"
      className={cn('flex flex-col', fixRows.length === 0 && 'border-t border-border pt-5')}
    >
      <h2 id="results-questions" className="mb-2 text-lg font-bold">Questions</h2>
      {fixRows.length > 0 && <FixUnderlines rows={fixRows.length} ready={!isPast && celebrationsReady && celebrationsDone} />}
      {chips.length > 0 && (
        <div role="radiogroup" aria-label="Show" className="mb-2 flex flex-wrap gap-2">
          {chips.map(chip => (
            <button
              key={chip.filter}
              type="button"
              role="radio"
              aria-checked={filter === chip.filter}
              onClick={() => setPickedFilter(chip.filter)}
              className={inkChip(filter === chip.filter)}
            >
              {chip.label} <span className="tabular-nums">{chip.count}</span>
            </button>
          ))}
        </div>
      )}
      <ul>
        {shownRows.map(row => (
          <QuestionRow
            key={row.question.id}
            row={row}
            points={rowPoints(row.question)}
            onOpen={() => setWalk({ list: shownRows.map(r => r.index), current: row.index })}
          />
        ))}
      </ul>
    </section>
  )

  const walkRow = walk ? allRows.find(row => row.index === walk.current) ?? null : null

  return (
    <>
    {/* The ceremony: a card collected for the first time, or a Level 3. */}
    {showLevelUpCeremony && (
      <ConceptLevelUpCeremony transitions={ceremony} onResolved={() => setLevelUpsDone(true)} />
    )}
    {/* The streak (if today's grew), then Rewards, after the ceremony and
        over the results below. */}
    {celebrationsReady && !past && (
      <AfterQuizPopups
        streakEligible={STREAK_ENABLED && correctCount > 0}
        quizGems={user ? quizGems : 0}
        quizDetail={quizDetail}
        planBonus={planBonus}
        onDone={() => { setCelebrationsDone(true); playFirstQuizCue(syllabusFigures?.gain ?? 0) }}
      />
    )}
    {/* A guest's first finished quiz: ask them to save it, once, last. */}
    {showGuestSavePrompt && (
      <GuestSavePrompt
        score={{ earned: formatScore(points.earned), possible: formatScore(points.possible), unit: scoreUnit }}
        levelledUp={moves.length}
        onCreateAccount={() => { closeGuestSavePrompt(); navigate('/auth', { state: { from: '/review', mode: 'signup' } }) }}
        onSignIn={() => { closeGuestSavePrompt(); navigate('/auth', { state: { from: '/review' } }) }}
        onClose={closeGuestSavePrompt}
      />
    )}
    {!embedded && <ConceptPopup />}

    <div className={cn(!embedded && cn(GROUND, 'min-h-dvh'), embedded && 'contents')}>
    <div className={cn('flex w-full flex-col gap-6', embedded ? 'flex-1' : 'mx-auto min-h-dvh max-w-[680px] px-5 pb-6 pt-3')}>

      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={leave}
          aria-label={leaveLabel}
          className="-ml-3 flex h-11 w-11 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {past
            ? <ChevronLeft aria-hidden="true" strokeWidth={2.5} className="h-6 w-6" />
            : <X aria-hidden="true" strokeWidth={2.5} className="h-[22px] w-[22px]" />}
        </button>
        {time && <span className="text-[15px] tabular-nums">{time}</span>}
      </div>

      {past && (
        <div className="-mt-3 flex flex-col gap-1" data-testid="past-results-heading">
          <p className="text-[15px] font-bold">{past.heading}</p>
          <p className="text-[13px]">{past.detail}</p>
          {past.missing > 0 && (
            <p className="text-[13px]">
              {past.missing === 1 ? '1 question' : `${past.missing} questions`} from this quiz
              {past.missing === 1 ? ' is' : ' are'} no longer in the question bank and {past.missing === 1 ? "isn't" : "aren't"} shown.
            </p>
          )}
        </div>
      )}

      {/* 1 and 2: the score as one figure, the bar, its counts. */}
      <section aria-label="Score" className="flex flex-col gap-4">
        {unscored ? (
          <h1 className="text-[32px] font-bold leading-tight tracking-[-0.02em]">Not scored</h1>
        ) : (
        <h1 className="flex items-baseline gap-2.5" aria-label={`${formatScore(points.earned)} of ${formatScore(points.possible)}${scoreUnit}`}>
          <span className="text-hero font-bold leading-none tracking-[-0.03em] tabular-nums">{formatScore(points.earned)}</span>
          <span className="text-title font-medium">of {formatScore(points.possible)}{scoreUnit}</span>
        </h1>
        )}
        <ResultsBar
          states={states}
          groups={groups}
          label={countsLabel(counts)}
          onOpen={index => setWalk({ list: allRows.map(row => row.index), current: index })}
        />
        <ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-[15px]">
          {(['correct', 'incorrect', 'partial', 'unanswered', 'ungraded'] as const)
            .filter(state => counts[state] > 0 || (state === 'correct' && !unscored))
            .map(state => (
              <li key={state} className="flex items-center gap-[7px]">
                <AnswerDot state={state} decorative />
                <span><strong className="tabular-nums">{counts[state]}</strong> {state === 'ungraded' ? 'with no answer yet' : ANSWER_LABEL[state].toLowerCase()}</span>
              </li>
            ))}
        </ul>
      </section>

      {placed && syllabus && (
        <Suspense fallback={null}>
          <ExamDateAsk page={syllabus} surface="placement" onDone={onDateAsked} />
        </Suspense>
      )}

      {/* A Practice Exam's debrief: the estimated grade, and each section's points and time. */}
      {session.mode === 'mock-exam' && !subscriptionLoading && (
        <PracticeExamDebrief
          questions={session.questions}
          responses={session.responses}
          manualGrades={manualGrades}
          syllabus={syllabus}
          isPro={isPro}
          onPractice={ids => handleTryAgain(ids, 'quiz')}
          quiet={isPast}
        />
      )}

      {/* 3: every question, numbered, each opening in the review popup. With
          something to fix it leads, on To fix; a quiz with nothing to fix
          lists them after the concepts. */}
      {fixRows.length > 0 && questionsList}

      {/* 4: where each concept stands (or, for an older session, what levelled
          up), and the syllabus with the gain. */}
      {((standingRows ? standingRows.length > 0 : moves.length > 0) || (syllabusFigures && fixRows.length === 0)) && (
        <section
          aria-labelledby="results-levelled-up"
          className={cn('flex flex-col', fixRows.length > 0 && 'border-t border-border pt-5')}
        >
          {standingRows ? (
            standingRows.length > 0 && (
              <YourConcepts rows={standingRows} ready={!isPast && celebrationsReady && celebrationsDone} still={isPast} onPlayed={() => setConceptsPlayed(true)} />
            )
          ) : (
            <>
              {moves.length > 0 && <h2 id="results-levelled-up" className="mb-1 text-lg font-bold">Levelled up</h2>}
              <ul>
                {moves.map(move => (
                  <li key={`${move.examId ?? ''}:${move.conceptSlug}`} className="flex min-h-[42px] items-center gap-2.5">
                    <span className="min-w-0 flex-1 text-base">{conceptName(move.conceptSlug)}</span>
                    <LevelUp from={move.from} to={move.to} />
                  </li>
                ))}
              </ul>
            </>
          )}
          {syllabusFigures && progressKey && (
            <SyllabusGain
              pct={syllabusFigures.pct}
              gain={syllabusFigures.gain}
              ready={celebrationsReady && celebrationsDone && (conceptsPlayed || !standingRows?.length)}
              onOpen={() => navigate(syllabus?.fileName ? wikiRoute({ kind: 'exam', name: syllabus.fileName }) : '/wiki')}
            />
          )}
        </section>
      )}

      {fixRows.length === 0 && questionsList}

      {/* 6: the foot, held at the bottom while the solutions above it open:
          Fix these N when there is something to fix, with the way back after
          the results; else the way back alone. */}
      {fixRows.length > 0 && (
        <Button variant="edge" className="mt-auto h-[52px] w-full text-base" onClick={leave}>
          <span className="min-w-0 truncate">{leaveLabel}</span>
        </Button>
      )}
      {foot(fixRows.length > 0 ? (
          <Button size="main" className="w-full" onClick={() => handleTryAgain()}>
            Fix {retryIds.length === 1 ? 'this 1' : `these ${retryIds.length}`}
          </Button>
        ) : (
          <Button variant="edge" className="h-[52px] w-full text-base" onClick={leave}>
            <span className="min-w-0 truncate">{leaveLabel}</span>
          </Button>
        ))}
    </div>
    </div>
    {walk && walkRow && (
      <ReviewPopup
        walk={walk}
        row={walkRow}
        states={states}
        total={session.questions.length}
        points={rowPoints(walkRow.question)}
        onWalk={setWalk}
        onClose={() => setWalk(null)}
      >
        {solution(walkRow)}
      </ReviewPopup>
    )}
    </>
  )
}

/** One question on the results: its number, dot, concept, one line of it and its points; a tap opens it in the review popup. */
function QuestionRow({ row, points, onOpen }: {
  row: FixRow<Question>
  points: string
  onOpen: () => void
}) {
  return (
    <li className="border-b border-border last:border-b-0">
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Question ${row.index + 1}, ${ANSWER_LABEL[row.state].toLowerCase()}: ${row.concept}`}
        className="flex min-h-[64px] w-full items-center gap-3 py-1.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md"
      >
        <span className="w-6 shrink-0 text-right text-[15px] font-semibold tabular-nums">{row.index + 1}</span>
        <AnswerDot state={row.state} decorative />
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="text-base font-semibold">{row.concept}</span>
          <span className="truncate text-[15px]">{row.line}</span>
        </span>
        <span className="shrink-0 text-[14px] tabular-nums">{points}</span>
        <ChevronRight aria-hidden="true" strokeWidth={2.5} className="h-4 w-4 shrink-0" />
      </button>
    </li>
  )
}

/**
 * One question of the quiz, over the results: the reader's answer, the right
 * one and the explanation, with Previous and Next through the list it was
 * opened from, and a bar of that list to jump along.
 */
function ReviewPopup({ walk, row, states, total, points, onWalk, onClose, children }: {
  walk: ReviewWalk
  row: FixRow<Question>
  states: readonly AnswerState[]
  total: number
  points: string
  onWalk: (walk: ReviewWalk) => void
  onClose: () => void
  children: ReactNode
}) {
  const previous = stepReview(walk, -1)
  const next = stepReview(walk, 1)
  const scrollRef = useRef<HTMLDivElement>(null)
  // A new question starts at its top.
  const current = walk.current
  useEffect(() => {
    scrollRef.current?.closest('[role="dialog"]')?.scrollTo({ top: 0 })
  }, [current])
  // ← and → step, as through a quiz.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return
      const target = e.target as HTMLElement | null
      if (target?.closest('input, textarea, select, [contenteditable="true"], [role="slider"]')) return
      if (document.documentElement.dataset.conceptSplitOpen) return
      const to = e.key === 'ArrowLeft' ? previous : e.key === 'ArrowRight' ? next : null
      if (to) { e.preventDefault(); onWalk(to) }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [previous, next, onWalk])

  const at = walk.list.indexOf(walk.current)
  return (
    <Popup onClose={onClose} label="Question review" aboveReader className="sm:max-w-2xl">
      <div ref={scrollRef} className="flex flex-col gap-2" data-testid="results-review">
        <div className="flex items-center gap-2">
          <h2 className="flex-1 text-[17px] font-bold">Question {row.index + 1} of {total}</h2>
          <span className={cn('text-[14px] tabular-nums', row.state === 'ungraded' && 'hidden')}>{points} {points.endsWith('/1') ? 'point' : 'points'}</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="-mr-2 flex h-11 w-11 items-center justify-center rounded-full hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" />
          </button>
        </div>
        {walk.list.length > 1 && (
          <SessionProgress
            segments={walk.list.map(i => ({ state: states[i], current: i === walk.current }))}
            groups={[{ step: null, start: 0, length: walk.list.length }]}
            label={`Question ${at + 1} of ${walk.list.length}`}
            markCurrent
            onJump={i => onWalk({ list: walk.list, current: walk.list[i] })}
          />
        )}
        <p className="flex items-center gap-2 text-[15px] font-semibold">
          <AnswerDot state={row.state} decorative />
          {ANSWER_LABEL[row.state]} · {row.concept}
        </p>
      </div>
      {children}
      <PopupFoot>
        <div className="flex gap-2.5">
          <Button variant="edge" className="h-[52px] flex-1 text-base" disabled={!previous} onClick={() => previous && onWalk(previous)}>
            <ChevronLeft className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" /> Previous
          </Button>
          {next ? (
            <Button size="main" className="flex-1" onClick={() => onWalk(next)}>
              Next <ChevronRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
            </Button>
          ) : (
            <Button size="main" className="flex-1" onClick={onClose}>Done</Button>
          )}
        </div>
      </PopupFoot>
    </Popup>
  )
}

/** A concept's move up: its level before, an arrow, its level after. */
/**
 * Your concepts: every concept the quiz's answers touched, its level (a move
 * drawn as the new level's square with a tick; a move down as two), the points gained and, for one that
 * didn't move up, an info button saying why
 * (lib/sessionResults.ts, `conceptRows`). Every concept that gained anything is
 * always shown; only ones that gained nothing fold (`conceptRowsShown`).
 *
 * Once nothing is drawn over the results (`ready`) and the list is on screen,
 * the rows shown play in turn (`conceptFillPlan`): each square fills from
 * where the concept stood to where it stands, its gain popping in, a crank's
 * tooth clicking each twelfth it climbs; a level up fills to the top, then
 * the new level's square pops in over it on a hard click (`levelClick`) and the level-up chime (`levelUpStep`, climbing a rung per level up) and its
 * check after on the pencil `tick`. Each sound is timed to its animation.
 * `onPlayed` says when the last has settled, so the syllabus counts after.
 * A reader who asked for less motion sees the end at once, in silence.
 */
function YourConcepts({ rows, ready, still = false, onPlayed }: {
  rows: ConceptRow[]
  /** Nothing is drawn over the results. */
  ready: boolean
  /** A past quiz's results: nothing plays. */
  still?: boolean
  onPlayed: () => void
}) {
  const [all, setAll] = useState(false)
  const always = conceptRowsShown(rows)
  const shown = all ? rows : rows.slice(0, always)
  const [plan] = useState(() => conceptFillPlan(rows, always))
  const [animate] = useState(() => !still && plan.steps.length > 0 && motionAllowed())
  const [inView, setInView] = useState(false)
  const [playing, setPlaying] = useState(false)
  const listRef = useRef<HTMLUListElement>(null)
  const { play, resetCombo } = useSoundEffects()
  const played = useRef(false)

  useEffect(() => {
    if (!animate) { if (!played.current) { played.current = true; onPlayed() } return }
    if (inView) return
    // The second row, not a share of the list: a long list may never have much of itself on a phone.
    const items = listRef.current?.children
    const el = items?.[Math.min(1, items.length - 1)]
    if (!el || typeof IntersectionObserver !== 'function') { setInView(true); return }
    const observer = new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting)) setInView(true)
    }, { threshold: 0.4 })
    observer.observe(el)
    return () => observer.disconnect()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [animate, inView])

  useEffect(() => {
    if (!animate || !ready || !inView) return
    setPlaying(true)
  }, [animate, ready, inView])

  // The sounds start with the animations: once the class that plays them is
  // on the page, on the frame its styles are drawn, so every cue lands on the
  // moment it goes with (`conceptFillPlan` places them on the fill's curve).
  useEffect(() => {
    if (!playing || played.current) return
    played.current = true
    const timers: number[] = []
    resetCombo('levelUpStep')
    const frame = window.requestAnimationFrame(() => {
      for (const step of plan.steps) {
        for (const sound of step.sounds) timers.push(window.setTimeout(() => play(sound.cue), sound.atMs))
      }
      timers.push(window.setTimeout(onPlayed, plan.totalMs))
    })
    return () => {
      window.cancelAnimationFrame(frame)
      timers.forEach(t => window.clearTimeout(t))
      // Interrupted (a remount): the next run plays it again.
      played.current = false
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing])

  const hasWhy = shown.some(row => row.why)
  const stepOf = new Map(animate ? plan.steps.map(step => [step.row, step]) : [])
  return (
    <>
      <h2 id="results-levelled-up" className="mb-1 text-lg font-bold">Your concepts</h2>
      <ul
        ref={listRef}
        data-testid="your-concepts"
        className={cn(animate && (playing ? 'concept-fill-play' : 'concept-fill-wait'))}
        style={{ '--fill-ease': CONCEPT_FILL_EASE, '--fill-ms': `${CONCEPT_FILL_MS}ms`, '--tick-after': `${CONCEPT_TICK_AFTER_MS}ms` } as CSSProperties}
      >
        {shown.map((row, i) => {
          const step = stepOf.get(i)
          const timing = step ? ({ '--fill-delay': `${step.startMs}ms`, '--land-delay': `${step.landMs}ms` } as CSSProperties) : undefined
          const up = isLevelUp(row)
          return (
            <li key={row.conceptSlug} style={timing} className="flex min-h-[52px] items-center gap-2.5 py-1">
              <span className="min-w-0 flex-1 text-base">{conceptName(row.conceptSlug)}</span>
              {row.gain && <span className={cn('shrink-0 text-sm font-semibold tabular-nums', step && 'concept-fill-gain')}>{row.gain}</span>}
              {up
                ? <LevelUp from={row.from} to={row.to} toward={row.toward} fromToward={step?.from} />
                : row.to !== row.from
                ? <LevelMove from={row.from} to={row.to} toward={row.toward} />
                : (
                  <span role="img" aria-label={levelSquareLabel(row.to, false, row.toward)} className="flex shrink-0">
                    {step
                      ? <FillingSquare state={row.to} from={step.from} to={step.to} />
                      : <LevelSquare state={row.to} size="md" toward={row.toward} decorative className={RESULT_SQUARE} />}
                  </span>
                )}
              {/* A row that levelled up keeps the button's room, so the squares line up. */}
              {row.why
                ? <LevelWhyButton concept={conceptName(row.conceptSlug)} why={row.why} className="-ml-2.5 -mr-3" />
                : hasWhy && <span aria-hidden="true" className="-ml-2.5 -mr-3 w-11 shrink-0" />}
            </li>
          )
        })}
      </ul>
      {rows.length > always && (
        <button
          type="button"
          aria-expanded={all}
          onClick={() => setAll(v => !v)}
          className="mt-1 flex h-11 items-center gap-2 self-start rounded-md text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {all ? 'Show fewer' : `Show ${rows.length - always} more`}
          <ChevronDown aria-hidden="true" strokeWidth={2.5} className={cn('h-4 w-4 transition-transform', all && 'rotate-180')} />
        </button>
      )}
    </>
  )
}

/** A level square as the results draw it, a little smaller than the grid's. */
const RESULT_SQUARE = '!h-[18px] !w-[18px] !rounded-[4px]'

/**
 * A level square whose next level's shade fills from `from` to `to` (0 to 1)
 * as its row plays (`.concept-fill` in index.css); drawn at `to` once played.
 */
function FillingSquare({ state, from, to }: { state: MasteryState; from: number; to: number }) {
  const next = LEVEL_SQUARE_NEXT_FILL[state]
  return (
    <span aria-hidden="true" data-level={state} className={cn('relative inline-block shrink-0 overflow-hidden box-border', LEVEL_SQUARE_LOOK[state], RESULT_SQUARE)}>
      {next && (
        <span
          className={cn('concept-fill absolute inset-x-0 bottom-0', next)}
          style={{ '--fill-from': `${from * 100}%`, '--fill-to': `${to * 100}%` } as CSSProperties}
        />
      )}
    </span>
  )
}

/**
 * A concept's move down (or sideways): its level before, an arrow, its level after.
 */
function LevelMove({ from, to, toward = 0 }: { from: MasteryState; to: MasteryState; toward?: number }) {
  return (
    <span role="img" aria-label={`${MASTERY_LABEL[from]} to ${MASTERY_LABEL[to]}`} className="flex shrink-0 items-center gap-1.5">
      <LevelSquare state={from} size="md" decorative className={RESULT_SQUARE} />
      <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
      <LevelSquare state={to} size="md" toward={toward} decorative className={RESULT_SQUARE} />
    </span>
  )
}

/**
 * A concept's move up, as one square: the new level, with a tick on its
 * corner. With `fromToward` it plays: the old level's square fills to the
 * top, then the new one pops in over it and the tick after.
 */
function LevelUp({ from, to, toward = 0, fromToward }: {
  from: MasteryState
  to: MasteryState
  toward?: number
  fromToward?: number
}) {
  const plays = fromToward !== undefined
  return (
    <span role="img" aria-label={`${MASTERY_LABEL[from]} to ${MASTERY_LABEL[to]}`} className="relative flex shrink-0">
      {plays && <FillingSquare state={from} from={fromToward} to={1} />}
      <span className={cn('flex', plays && 'concept-fill-land absolute inset-0')}>
        <LevelSquare state={to} size="md" toward={toward} decorative className={RESULT_SQUARE} />
      </span>
      <span className={cn('absolute -right-1.5 -top-1.5 flex rounded-full bg-background', plays && 'concept-fill-tick')}>
        <CheckMark className="h-3 w-3" />
      </span>
    </span>
  )
}

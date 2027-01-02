import { lazy, Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { useBack } from '@/hooks/useBack'
import { useSearchParams, useNavigate, useLocation } from 'react-router-dom'
import { Loader2, X, AlertCircle } from 'lucide-react'
import { Notice } from '@/components/ui/Notice'
import { StickyFoot } from '@/components/ui/StickyFoot'
import { useQuestions } from '@/hooks/useQuestions'
import { useAuth } from '@/hooks/useAuth'
import { useQuizStore, perfectScoreOutcomes } from '@/stores/quizStore'
import { conceptRows } from '@/lib/sessionResults'
import { practisedConcepts } from '@/lib/masteryCredit'
import { useConceptMastery } from '@/hooks/useConceptMastery'
import { QuestionCard } from '@/components/QuestionCard'
import type { SelfGrade } from '@/components/QuestionCard'
import { SessionProgress } from '@/components/session/SessionProgress'
import { SessionMoreMenu } from '@/components/session/SessionMoreMenu'
import { GROUND } from '@/components/ui/OutlineCard'
import { EXAM_LABEL_TO_ID } from '@/lib/examIds'
import { QuitQuizDialog } from '@/components/QuitQuizDialog'
import { QuizSignInPrompt } from '@/components/QuizSignInPrompt'
import { IncompletePartsDialog } from '@/components/IncompletePartsDialog'
import { GradePartsDialog } from '@/components/GradePartsDialog'
import { SelfGradeScreen } from '@/components/SelfGradeScreen'
import { KeyboardShortcutsHelp } from '@/components/KeyboardShortcutsHelp'
import { PreQuizConcepts } from '@/components/PreQuizConcepts'
import { ConceptPopup } from '@/components/wiki/ConceptPopup'
import { useConceptPopup } from '@/hooks/useConceptPopup'
import { useConceptHighlight } from '@/hooks/useConceptHighlight'
import { mentionWalk } from '@/lib/conceptMentions'
import { loadConceptLinks, parseConceptLinksParam } from '@/lib/quizConceptLinks'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { anyBlankFilled, isAnswerCorrect, isMultiPartAnswerComplete, questionOutcome, toggleSelection } from '@/lib/parser'
import { partResponses, ungradedWrittenParts, writtenParts } from '@/lib/writtenAnswer'
import { pendingAnswerFor, tagPendingAnswer } from '@/lib/pendingAnswer'
import { resumesQuiz } from '@/lib/quizResume'
import { loadRevealMode, parseRevealMode } from '@/lib/revealMode'
import { DIFFICULTY_LEVELS, difficultyFromParam, difficultyLevelsFromParam } from '@/lib/quizDifficulty'
import { practiceExamSeconds, timeAllowanceSeconds } from '@/lib/quizTiming'
import { QuizTimer } from '@/components/QuizTimer'
import { ExamLogo } from '@/components/ExamLogo'
import { QuizSettingsDialog, type QuizSettings } from '@/components/QuizSettingsButton'
import { moveScreen, REPLACE_AS_PUSH } from '@/lib/viewTransition'
import { SWIPE_EVENT, type SwipeDirection } from '@/lib/swipeNav'
import type { Question, QuestionFilter, Difficulty, QuizMode } from '@/lib/parser'
import { decayIfStale } from '@/lib/mastery'
import { useTodayPlanConcepts } from '@/hooks/useTodayPlanConcepts'
import { TOPIC_TO_EXAM_ID } from '@/hooks/useExamProgress'
import { slugForLink } from '@/lib/conceptMatch'
import { useSoundEffects } from '@/hooks/useSoundEffects'
import { usePageKeyboard } from '@/hooks/useKeyboard'
import { trackQuizStarted, trackQuestionAnswered, trackQuizCompleted, trackFirstQuiz, trackFirstCorrect, trackReminderSession } from '@/lib/analytics'
import { LoadingMark } from '@/components/LoadingMark'
import { spreadsheetProfileFor } from '@/data/examSpreadsheets'
import SpreadsheetProPopup from '@/components/quiz/SpreadsheetProPopup'
import { useQuestionSheetStore } from '@/stores/questionSheetStore'
import { QUIZ_CALCULATOR, calculatorShelf, useCalculator } from '@/stores/calculator'
import { useSubscription } from '@/hooks/useSubscription'
import { examAccentStyle } from '@/lib/examColors'
import { lazyRoute } from '@/lib/lazyRoute'
import { PRACTICE_EXAM_LABEL } from '@/lib/pastExams'
import { progressLabel, segmentGroups, sessionSegments } from '@/lib/sessionProgress'
import { FIX_PARAM, fixCue, isFixAttempt, isFixQuiz, leavesFixStep, orderBySteps, readQuizSteps } from '@/lib/sessionSteps'
import { useQuestionAttempts } from '@/hooks/useQuestionAttempts'
import { holdFollowUps, playPress } from '@/lib/soundEngine'
import { useSimilarQuestion } from '@/hooks/useSimilarQuestion'
import { cn } from '@/lib/utils'
import { PLACEMENT_PARAM } from '@/lib/placement'
import { QUIZ_SCREEN } from '@/lib/practiceHome'

/** How long the desk bell covers the page moves and arrivals a finish causes. */
const FINISH_HOLD_MS = 830

// Open in Spreadsheet (docs/question-spreadsheet.md): Fortune-sheet is the
// heaviest thing the quiz can show, so the pane is its own chunk.
const { Component: QuestionSheet } = lazyRoute(() => import('@/components/quiz/QuestionSheet'))
// The calculator (docs/calculator.md), fetched when More opens it.
const { Component: QuizCalculator } = lazyRoute(() => import('@/components/calculator/QuizCalculator'))

// Question info opens from More, and with the Fact Check sheet behind it, it
// is too much to send every reader before the first question.
const QuestionInfoDialog = lazy(() =>
  import('@/components/QuestionInfoDialog').then(m => ({ default: m.QuestionInfoDialog })),
)

// The words on the session's two foot buttons.
const FOOT_BUTTON = 'min-w-0 flex-1 px-4 text-[17px]'

export default function Quiz() {
  const [searchParams] = useSearchParams()
  const { search } = useLocation()
  const navigate = useNavigate()
  // Out of the quiz the way the reader came in — the exam's builder, a study
  // guide, the search they were on, Concept Craft — back where it was left.
  // `from` only says where to go for a quiz opened straight from its address.
  const quizFrom = searchParams.get('from')
  const back = useBack({
    to: quizFrom === 'search' ? '/search' : quizFrom === 'dashboard' ? '/dashboard' : QUIZ_SCREEN,
    label: quizFrom === 'search' ? 'Search' : quizFrom === 'dashboard' ? 'Dashboard' : 'Quiz',
  })
  const { user } = useAuth()
  const { records: masteryRecords, loading: masteryLoading } = useConceptMastery()

  const mode = (searchParams.get('mode') as QuizMode | null) ?? 'quiz'
  // reveal='during' shows the explanation after each answer; 'end' defers the
  // whole lot to /review. The launching surface says so in the URL; a surface
  // that doesn't (a quiz started from Search, say) falls back to the reader's
  // saved choice rather than to a fixed 'during'.
  const reveal = parseRevealMode(searchParams.get('reveal')) ?? loadRevealMode(mode)
  const countParam = searchParams.get('count')
  // Timed: a countdown sized to what these questions would get on the real
  // paper (lib/quizTiming.ts). Set by the quiz builder's settings menu.
  const timed = searchParams.get('timed') === '1'
  // Whether the concepts a question names are underlined to tap and read
  // (lib/quizConceptLinks.ts) — the builder says so in the URL, anything else
  // falls back to the reader's saved choice for this mode.
  const linkConcepts = parseConceptLinksParam(searchParams.get('links')) ?? loadConceptLinks(mode)

  const filters: QuestionFilter = useMemo(() => {
    const topicsParam = searchParams.get('topics')
    const idsParam = searchParams.get('ids')
    const selection = searchParams.get('selection')

    let ids: string[] | undefined
    if (idsParam) {
      ids = idsParam.split(',').filter(Boolean)
    } else if (selection === 'stored') {
      try {
        const raw = sessionStorage.getItem('actuarial_selected_ids')
        if (raw) ids = JSON.parse(raw) as string[]
      } catch { /* ignore */ }
    }

    const conceptsParam = searchParams.get('concepts')
    const yearParam = searchParams.get('year')
    const sessionParam = searchParams.get('session')
    return {
      exam: searchParams.get('exam') ?? undefined,
      topics: topicsParam ? topicsParam.split(',') : undefined,
      concepts: conceptsParam ? conceptsParam.split(',') : undefined,
      cover: searchParams.get('plan') === '1',
      difficulty: (searchParams.get('difficulty') as Difficulty | null) ?? undefined,
      difficulties: difficultyLevelsFromParam(searchParams.get('levels')) ?? undefined,
      difficultyTarget: difficultyFromParam(searchParams.get('level')) ?? undefined,
      mode,
      count: countParam ? Number(countParam) : undefined,
      ids,
      concept: searchParams.get('concept') ?? undefined,
      year: yearParam ? Number(yearParam) : undefined,
      session: sessionParam ?? undefined,
      syllabusOnly: searchParams.get('syllabus') === 'current' || undefined,
    }
  }, [searchParams])  // eslint-disable-line react-hooks/exhaustive-deps

  const { questions, loading, error } = useQuestions(filters)

  // What the setup card's icons showed, kept in the header while the quiz runs.
  // A link with no `levels` draws from every level (an old `level` lean only
  // weights the draw, so it is every level too).
  const quizSettings: QuizSettings = useMemo(() => ({
    levels: filters.difficulties ?? (filters.difficulty ? [filters.difficulty] : [...DIFFICULTY_LEVELS]),
    timed,
    revealDuring: reveal === 'during',
    conceptLinks: linkConcepts,
  }), [filters, timed, reveal, linkConcepts])

  const {
    questions: storeQuestions,
    currentIndex,
    responses,
    flaggedIds,
    status,
    manualGrades,
    startQuiz,
    answerQuestion,
    clearAnswer,
    nextQuestion: advanceQuestion,
    goToPreviousQuestion: stepBackQuestion,
    goToQuestion,
    toggleFlag,
    setManualGrade,
    completeQuiz,
    resetQuiz,
    leaveQuiz,
    queueQuestion,
    steps,
    timer,
    startTimer,
    pending,
    setPending,
    conceptListDismissed,
    dismissConceptList,
    sheets,
    sheetOpen,
    setSheet,
    setSheetOpen,
  } = useQuizStore()
  const { isPro, loading: subscriptionLoading } = useSubscription()
  const sheetProPrompt = useQuestionSheetStore(s => s.proPrompt)
  const setSheetProPrompt = useQuestionSheetStore(s => s.setProPrompt)
  const calculatorOpen = useCalculator(s => s.openFor === QUIZ_CALCULATOR)
  // One of the calculator and the spreadsheet is open at a time.
  useEffect(() => {
    if (sheetOpen) useCalculator.getState().close(QUIZ_CALCULATOR)
  }, [sheetOpen])
  useEffect(() => () => useCalculator.getState().close(QUIZ_CALCULATOR), [])
  // A quiz of past mistakes reads the answer history, so a fix on a question
  // missed more than once before is crossed out twice (`fixCue`).
  const { byQuestionId: attempts } = useQuestionAttempts(isFixQuiz(steps, searchParams))

  // A quiz outlives this page: the reader can go anywhere in the app mid-quiz
  // and the "Return to quiz" pill (components/QuizResumeButton.tsx) brings them
  // back here. Coming back at the URL the session was started under — by the
  // pill, or by the browser's Back — picks it up where it was left; any other
  // URL is a new quiz (lib/quizResume.ts). Decided once, on arrival, from the
  // store as it stood then.
  const [resumed] = useState(() => resumesQuiz(useQuizStore.getState(), search))
  // Set on Quit. The page change it asks for lands a frame or two later (it is
  // a view transition — components/PaperRouter.tsx), and in between this page
  // is still mounted over a store that has just gone back to idle: without the
  // flag it would draw a fresh quiz from the questions it has loaded, and the
  // reader would arrive wherever they were going to a "Return to quiz" pill
  // for a quiz they never started.
  const leavingRef = useRef(false)

  // Next and Back turn the question like a sheet on a pile — the answered one
  // is flicked off and the next lifts into place — rather than swapping it in
  // place (see "Paper on a desk" in index.css). Past the last question Next
  // finishes the quiz, which isn't a sheet to turn. A jump from the progress
  // bar stays a jump: it can be dragged through a dozen questions a second.
  // A turn sounds like one too, `page`, however it was asked for: Next, the
  // arrow keys or a swipe (docs/sound-design.md, "Moving between pages").
  function nextQuestion() {
    if (currentIndex + 1 >= storeQuestions.length) {
      advanceQuestion()
      return
    }
    // Past the last of the Fix mistakes step, the corrected page is stamped
    // (`fixStepDone`) in place of the turn.
    playSound(leavesFixStep(steps, currentIndex) ? 'fixStepDone' : 'page')
    moveScreen('turn', advanceQuestion)
  }

  function goToPreviousQuestion() {
    if (currentIndex <= 0) return
    playSound('page')
    moveScreen('return', stepBackQuestion)
  }

  // Reset store on every new quiz navigation so filters always take effect —
  // unless this is the session in progress being picked back up.
  useEffect(() => {
    if (!resumed) resetQuiz()
  }, [])  // eslint-disable-line react-hooks/exhaustive-deps

  // Start the quiz once questions load — guard prevents re-triggering on re-renders
  useEffect(() => {
    if (!loading && questions.length > 0 && status === 'idle' && !leavingRef.current) {
      // Today's session asks its questions step by step (Fix mistakes, Learn,
      // Review); the steps were left by the launch (lib/sessionSteps.ts) and
      // apply only when they name exactly these questions.
      const stepped = orderBySteps(questions, readQuizSteps())
      startQuiz(stepped?.questions ?? questions, mode, search, stepped?.steps ?? null)
      const exam = questions[0]?.exam ?? 'Unknown'
      trackQuizStarted({ mode, exam, question_count: questions.length })
      trackFirstQuiz({ mode, exam })
    }
  }, [loading, questions, status, mode, search, startQuiz])

  const { enabled: soundEnabled, toggle: toggleSound, play: playSound, resetCombo: resetSoundCombo } = useSoundEffects()


  const [showQuitDialog, setShowQuitDialog] = useState(false)
  // Today's quiz opened from the daily email by a reader who isn't signed in:
  // once they start it, offer a sign-in (back to this same quiz) before the
  // first question. They can carry on as a guest; the quiz works either way.
  const [signInPromptDismissed, setSignInPromptDismissed] = useState(false)
  const [showIncompletePartsDialog, setShowIncompletePartsDialog] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  // The pre-confirmation selection (`pending`, from the store) is not an
  // answer until "Confirm Answer". It is tagged with the question it was
  // entered for so it is never read back on another one (see
  // lib/pendingAnswer.ts), and kept in the store so a half-typed multi-part
  // answer is still there when the reader comes back from a lookup.

  // Self-grading screen for reveal='end' (mock exam) with written questions
  const [showSelfGradeScreen, setShowSelfGradeScreen] = useState(false)
  // keyed by `${questionId}__${partLabel}`
  const [essaySelfGrades, setEssaySelfGrades] = useState<Record<string, SelfGrade>>({})
  const [showShortcutsHelp, setShowShortcutsHelp] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  // "More": flag, question info, sound and the quiz's settings.
  const [showMore, setShowMore] = useState(false)
  // Where the current question came from — its sitting and its vault file.
  const [showQuestionInfo, setShowQuestionInfo] = useState(false)

  const essayQuestions = useMemo(
    () => storeQuestions.filter(q => !q.no_solution && writtenParts(q).length > 0),
    [storeQuestions],
  )
  // Leaving a question whose written parts aren't all graded asks for the
  // grades first (components/GradePartsDialog.tsx). The labels are the parts
  // that were ungraded when Next was pressed — kept fixed while the dialog is
  // up, so a part doesn't vanish from it the moment it is graded.
  const [gradePrompt, setGradePrompt] = useState<string[] | null>(null)

  // Tracks whether the user clicked "Change Answer" on the current question
  const [isChangingAnswer, setIsChangingAnswer] = useState(false)

  // ── Pre-quiz concept list ────────────────────────────────────────────────
  // Every concept this quiz tests and what a perfect score would give it: the
  // points it would gain, and the level it would reach where it moves (a New
  // one to Level 1, which collects its card — docs/flashcard-collection.md).
  // Read off the store's own simulation (`perfectScoreOutcomes`) through the
  // results' `conceptRows`, so the list agrees with the results' Your concepts. Only applies to ordinary quizzes (never mock exams).
  // Whether it has been read past is the store's `conceptListDismissed`, so a
  // resumed quiz doesn't show it twice.

  // The concepts the quiz practises take a full point from every question
  // tagged with them (lib/masteryCredit.ts), so the list counts them that way.
  const practisedKey = searchParams.toString()
  const practised = useMemo(() => practisedConcepts(practisedKey), [practisedKey])

  const levelUpConcepts = useMemo(() => {
    if (mode !== 'quiz') return []
    return conceptRows(perfectScoreOutcomes(storeQuestions, masteryRecords, practised), { all: true })
  }, [storeQuestions, masteryRecords, mode, practised])

  // The quiz's concepts that had decayed to Forgotten when it began: the first
  // right answer on one blows the dust off its card (`dustOff`) in place of
  // the arpeggio. Each is revived once a quiz.
  const forgottenConcepts = useMemo(() => {
    const now = new Date()
    const out = new Set<string>()
    for (const r of masteryRecords) {
      if (decayIfStale(r, now).state === 'forgotten') out.add(r.concept_slug.toLowerCase())
    }
    return out
  }, [masteryRecords])
  const revivedConcepts = useRef(new Set<string>())
  function revives(question: Question): boolean {
    const keys = question.wiki_link.map(link => slugForLink(link)?.toLowerCase()).filter((k): k is string => !!k)
    const fresh = keys.filter(k => forgottenConcepts.has(k) && !revivedConcepts.current.has(k))
    for (const k of fresh) revivedConcepts.current.add(k)
    return fresh.length > 0
  }

  // Today's study plan for the exam this quiz is drawn from, so the list can
  // mark the concepts that would move the plan forward. The quiz's
  // filters may not name the exam (an ids/concepts launch doesn't), so read it
  // off the questions themselves.
  const quizExamKey = useMemo(() => {
    const label = storeQuestions[0]?.exam ?? filters.exam
    return label ? (TOPIC_TO_EXAM_ID[label] ?? null) : null
  }, [storeQuestions, filters.exam])
  const planConcepts = useTodayPlanConcepts(quizExamKey)

  // Show the list only at the very start of the session (before any answer) so
  // it never interrupts a quiz already in progress, and only once mastery has
  // loaded so the New classification is accurate.
  // The question a placement test leads to has no list: the reader has just
  // pressed First question, and gets it.
  const placed = searchParams.get(PLACEMENT_PARAM) === '1'
  const showConceptList =
    mode === 'quiz' &&
    !placed &&
    !conceptListDismissed &&
    !masteryLoading &&
    status === 'active' &&
    Object.keys(responses).length === 0 &&
    levelUpConcepts.length > 0

  // Whether the list decision is still pending: at the very start of a quiz
  // session, `showConceptList` depends on mastery, so if mastery is still
  // loading we can't yet tell whether the list should appear. Hold the loading
  // state (below) rather than render the first question and then swap it out
  // for the list — that swap is a jarring "flash the first question".
  const awaitingConceptListDecision =
    mode === 'quiz' &&
    !placed &&
    !conceptListDismissed &&
    masteryLoading &&
    status === 'active' &&
    Object.keys(responses).length === 0

  // ── Timed ────────────────────────────────────────────────────────────────
  // The budget is the set's, fixed once the questions are in; the clock starts
  // on the first question, not under the pre-quiz concept list — reading that
  // list is preparation, not the paper. It lives in the store and keeps
  // running while the reader is elsewhere in the app: time spent looking
  // something up is time spent on the paper.
  // A Practice Exam drawn to the paper's shape (no sitting, no picked ids)
  // gets the time the Quiz screen showed for it: on a paper paced by the point
  // the sitting's own length, since the draw lands near the point total rather
  // than on it (lib/quizTiming.ts, `practiceExamSeconds`).
  const drawnPracticeExam =
    mode === 'mock-exam' && !filters.year && !filters.session && !filters.ids?.length && !!filters.exam
  const timeAllowance = useMemo(
    () => {
      if (!timed) return null
      if (drawnPracticeExam && storeQuestions.length > 0) {
        const exam = storeQuestions[0].exam
        if (storeQuestions.every(q => q.exam === exam)) {
          const sitting = practiceExamSeconds(exam, storeQuestions.length)
          if (sitting !== null) return sitting
        }
      }
      return timeAllowanceSeconds(storeQuestions)
    },
    [timed, drawnPracticeExam, storeQuestions],
  )
  const questionOnScreen =
    status !== 'idle' && status !== 'complete' && !showConceptList && !awaitingConceptListDecision
  const showSignInPrompt =
    quizFrom === 'email' && !user && !signInPromptDismissed &&
    questionOnScreen && Object.keys(responses).length === 0
  useEffect(() => {
    if (timeAllowance !== null && questionOnScreen && timer === null) startTimer(timeAllowance)
  }, [timeAllowance, questionOnScreen, timer, startTimer])

  // Scroll to top whenever the question changes. The pending selection needs no
  // clearing here — it is tagged with its question and read back through
  // `pendingAnswer` below, so it simply stops applying.
  useEffect(() => {
    setIsChangingAnswer(false)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [currentIndex])

  const currentQuestion = storeQuestions[currentIndex]

  // ── Concepts named in the question ───────────────────────────────────────
  // A concept the question writes out is underlined (lib/conceptMentions.ts);
  // a tap opens it in the popup, the split pane the study guide reads one in,
  // and the popup walks every mention on the card the way the study guide walks
  // its links — the one it shows highlighted and scrolled to, the rest faded
  // (hooks/useConceptHighlight.ts). Only the question's own tags are looked
  // for, and only words already on screen are marked.
  const cardRef = useRef<HTMLDivElement>(null)
  const openConceptAt = useConceptPopup(s => s.openAt)
  const conceptPopupOpen = useConceptPopup(s => s.open)
  const conceptSource = currentQuestion ? `quiz:${currentQuestion.id}` : undefined
  useConceptHighlight(cardRef, conceptSource)
  // A concept opened from the rows under the answer is highlighted there, on
  // the row tapped, not on its mention in the question far above it.
  const rowsSource = conceptSource ? `${conceptSource}:rows` : undefined
  useConceptHighlight(cardRef, rowsSource, '[data-concept-rows]')
  const conceptNames = useMemo(() => {
    if (!linkConcepts || !currentQuestion) return undefined
    const names = currentQuestion.wiki_link.map(slugForLink).filter((n): n is string => !!n)
    return names.length > 0 ? [...new Set(names)] : undefined
  }, [linkConcepts, currentQuestion])

  // A popup opened on one question is about that question: turning the page,
  // or leaving the quiz, closes it.
  useEffect(() => {
    const { open, sourcePath, close } = useConceptPopup.getState()
    if (open && sourcePath?.startsWith('quiz:')) close()
  }, [currentIndex])
  useEffect(() => () => {
    const { open, sourcePath, close } = useConceptPopup.getState()
    if (open && sourcePath?.startsWith('quiz:')) close()
  }, [])

  function handleMentionClick(e: React.MouseEvent) {
    const target = (e.target as HTMLElement).closest<HTMLElement>('[data-concept-mention]')
    const root = cardRef.current
    if (!target || !root || !root.contains(target) || !conceptSource) return
    e.preventDefault()
    const mentions = Array.from(root.querySelectorAll<HTMLElement>('[data-concept-mention]'))
    const { list, occurrences } = mentionWalk(mentions.map(el => el.dataset.conceptMention ?? ''))
    const name = (target.dataset.conceptMention ?? '').toLowerCase()
    openConceptAt(
      list,
      Math.max(0, list.findIndex(r => r.name.toLowerCase() === name)),
      conceptSource,
      null,
      null,
      { occurrences, occurrenceIndex: Math.max(0, mentions.indexOf(target)), walk: 'question' },
    )
  }

  // The Info panel's concept rows open the same popup, over every concept the
  // question is tagged with — whether the text names it or not.
  function openTaggedConcept(links: string[], index: number, source = conceptSource) {
    if (!source) return
    const refs = links.map(link => ({ kind: 'concept' as const, name: slugForLink(link) ?? link }))
    openConceptAt(refs, index, source, null, null, { walk: 'question' })
  }
  const openRowConcept = (links: string[], index: number) => openTaggedConcept(links, index, rowsSource)

  const pendingAnswer = pendingAnswerFor(pending, currentQuestion)
  const committedAnswer = currentQuestion ? (responses[currentQuestion.id]?.chosen ?? null) : null
  const isLocked = status === 'reviewing'
  // What to visually highlight: committed answer (locked) or pending selection
  const displayAnswer = isLocked ? committedAnswer : pendingAnswer
  const isLastQuestion = currentIndex + 1 >= storeQuestions.length
  // Multi-part questions show the Confirm button immediately (no need to wait
  // for a pending selection) — incomplete submissions are caught with a confirm dialog
  const showConfirmButton = !isLocked && (pendingAnswer !== null || currentQuestion?.type === 'multi-part')

  const anyDialogOpen = showMore || showSignInPrompt || showQuitDialog || showIncompletePartsDialog || showSelfGradeScreen || showShortcutsHelp || showSettings || showQuestionInfo || gradePrompt !== null || sheetProPrompt

  // Per-part grades for a multi-part question, read back from the store keyed
  // by part label (the store keys them as `${id}__${label}`).
  function partGradesFor(questionId: string): Record<string, SelfGrade> {
    return Object.fromEntries(
      Object.entries(manualGrades)
        .filter(([k]) => k.startsWith(`${questionId}__`))
        .map(([k, v]) => [k.slice(questionId.length + 2), v]),
    )
  }

  // Select an MC answer by its 0-based index in the options array
  function selectAnswerByIndex(i: number) {
    if (!currentQuestion || isLocked) return
    // A matching's letters are picked item by item, on the card.
    if (currentQuestion.type === 'multi-part' || currentQuestion.type === 'matching' || !currentQuestion.options?.length) return
    const option = currentQuestion.options[i]
    if (option) {
      // Picking with the number keys should sound like picking with the mouse;
      // the delegated listener only sees pointer/Enter activations.
      playPress('select')
      // A multiple selection's number keys tick and untick, as a tap does.
      handleSelectAnswer(currentQuestion.type === 'multiple-select' ? toggleSelection(pendingAnswer, option.key) : option.key)
    }
  }

  usePageKeyboard({
    '1': () => selectAnswerByIndex(0),
    '2': () => selectAnswerByIndex(1),
    '3': () => selectAnswerByIndex(2),
    '4': () => selectAnswerByIndex(3),
    '5': () => selectAnswerByIndex(4),
    'Enter': () => {
      if (isLocked) {
        playPress(isLastQuestion ? 'press' : undefined)
        handleNextFromAnswer()
      } else if (pendingAnswer !== null) {
        // A page shortcut, not a press the delegated listener sees.
        playPress('check')
        handleConfirmAnswer()
      }
    },
    'ArrowRight': () => { if (isLocked) handleNextFromAnswer() },
    'ArrowLeft': () => { if (currentIndex > 0) goToPreviousQuestion() },
    'f': () => { playPress(); flagCurrent() },
    // The confirmation is only audible when the toggle just turned sound *on*,
    // which is exactly when the user needs to hear that it worked.
    'm': () => { toggleSound(); playPress('toggleOn') },
    '?': () => setShowShortcutsHelp(v => !v),
    'i': () => { if (currentQuestion) setShowQuestionInfo(v => !v) },
  }, !anyDialogOpen && !conceptPopupOpen && !showConceptList && status !== 'idle' && status !== 'complete')

  // A swipe turns the question the way the arrow keys do (components/SwipeNav.tsx):
  // forward to the next once this one is answered, back to the one before. It
  // never finishes the quiz, which is a button's job.
  const swipeRef = useRef<(direction: SwipeDirection) => void>(() => {})
  swipeRef.current = direction => {
    if (anyDialogOpen || conceptPopupOpen || showConceptList || status === 'idle' || status === 'complete') return
    if (direction === 'back') { if (currentIndex > 0) goToPreviousQuestion() }
    else if (isLocked && !isLastQuestion) handleNextFromAnswer()
  }
  useEffect(() => {
    const onSwipe = (e: Event) => swipeRef.current((e as CustomEvent<SwipeDirection>).detail)
    window.addEventListener(SWIPE_EVENT, onSwipe)
    return () => window.removeEventListener(SWIPE_EVENT, onSwipe)
  }, [])

  function handleQuit() {
    leavingRef.current = true
    leaveQuiz()
    back.go()
  }

  // Out of the quiz with it kept open: the Return to quiz pill brings the
  // reader back to this question (lib/quizResume.ts).
  function handleComeBackLater() {
    setShowQuitDialog(false)
    back.go()
  }

  function handleSelectAnswer(key: string) {
    // A multiple selection arrives as the whole set ticked ("AC"); nothing
    // ticked is no answer yet, so Check isn't offered.
    // A matching arrives the same way, every item's letter ("1C 2A").
    if (currentQuestion?.type === 'multiple-select' || currentQuestion?.type === 'matching') {
      setPending(tagPendingAnswer(currentQuestion, key || null))
      return
    }
    // Fill in the blank arrives as every blank's entry; it waits for Check,
    // and with every blank empty there is no answer yet.
    if (currentQuestion?.type === 'fill-in') {
      setPending(tagPendingAnswer(currentQuestion, anyBlankFilled(key) ? key : null))
      return
    }
    if (key === pendingAnswer) {
      // Second tap on already-selected answer confirms it
      handleConfirmAnswer()
    } else {
      setPending(tagPendingAnswer(currentQuestion, key))
    }
  }

  // Next (or Finish) on an answered question — the button, Enter, →, or a tap
  // on a locked answer. With the answers shown as the quiz goes, written parts
  // still waiting for a self-grade are asked about first.
  function handleNextFromAnswer() {
    if (showExplanation && currentQuestion) {
      const ungraded = ungradedWrittenParts(currentQuestion, partGradesFor(currentQuestion.id))
      if (ungraded.length > 0) {
        setGradePrompt(ungraded.map(p => p.label))
        return
      }
    }
    moveOn()
  }

  function moveOn() {
    if (isLastQuestion) {
      handleFinish()
    } else {
      nextQuestion()
    }
  }

  function handleConfirmAnswer() {
    if (!currentQuestion) return

    if (currentQuestion.type === 'multi-part') {
      const answer = pendingAnswer ?? '{}'
      if (!isMultiPartAnswerComplete(currentQuestion, answer)) {
        setShowIncompletePartsDialog(true)
        return
      }
      commitAnswer(answer)
      return
    }

    if (pendingAnswer) commitAnswer(pendingAnswer)
  }

  function commitAnswer(answer: string) {
    if (!currentQuestion) return
    const correct = isAnswerCorrect(currentQuestion, answer)
    // Right answers get the arpeggio; wrong ones stay silent on purpose — the
    // reveal already says it, and a buzzer is punishment, not feedback. What a
    // miss does instead is end the run: the arpeggio climbs a step for each
    // right answer in a row, and this drops it back to where it started.
    // With the answers held back for the review screen the arpeggio would give
    // the verdict away, so it only plays when the answer is revealed anyway.
    // A past mistake put right is struck out under the same note, still
    // climbing the same run.
    if (correct && !isChangingAnswer && reveal === 'during') {
      if (isFixAttempt(steps, currentIndex, searchParams)) {
        // Missed more than once before: crossed out twice (`fixAgain`).
        playSound(fixCue(attempts.get(currentQuestion.id)))
        playSound('correct')
      } else {
        playSound(revives(currentQuestion) ? 'dustOff' : 'correct')
      }
    } else if (!correct) {
      resetSoundCombo('correct')
    }
    answerQuestion(currentQuestion.id, answer)
    setIsChangingAnswer(false)
    trackQuestionAnswered({ question_id: currentQuestion.id, is_correct: correct, exam: currentQuestion.exam, mode })
    if (correct) trackFirstCorrect({ mode, exam: currentQuestion.exam })
  }

  function handleChangeAnswer() {
    if (!currentQuestion) return
    // The old mark rubbed out (`eraseAnswer`); the button itself is silent.
    playSound('eraseAnswer')
    const previous = committedAnswer
    clearAnswer(currentQuestion.id)
    setPending(tagPendingAnswer(currentQuestion, previous))
    setIsChangingAnswer(true)
  }

  // A flag pressed on the page's edge, or peeled off — from More or the `f` key.
  function flagCurrent() {
    if (!currentQuestion) return
    playSound(flaggedIds.includes(currentQuestion.id) ? 'flagOff' : 'flagOn')
    toggleFlag(currentQuestion.id)
  }

  // Show the explanation inline whenever the reader asked to see answers as they
  // go. That is a choice, not a property of the mode: a practice exam run for
  // feedback reveals too, and a quiz run as a dry run holds everything back.
  const showExplanation = isLocked && reveal === 'during'

  // Checked, the question folds to one line and the verdict leads the page, so
  // the reader is taken back to the top: left where they pressed Check, they
  // would land halfway down the solution. Before paint, so nothing jumps.
  useLayoutEffect(() => {
    if (showExplanation) window.scrollTo({ top: 0, behavior: 'instant' })
  }, [showExplanation])

  // The progress bar: one segment per question, in its answer's colour while
  // answers show as the quiz goes (lib/sessionProgress.ts).
  const segments = useMemo(
    () => sessionSegments({ questions: storeQuestions, responses, manualGrades, currentIndex, revealed: reveal === 'during' }),
    [storeQuestions, responses, manualGrades, currentIndex, reveal],
  )
  const groups = useMemo(() => segmentGroups(storeQuestions.length, steps), [storeQuestions.length, steps])
  const flaggedIndexes = useMemo(
    () => new Set(storeQuestions.flatMap((q, i) => (flaggedIds.includes(q.id) ? [i] : []))),
    [storeQuestions, flaggedIds],
  )

  // After a miss, another question on the same concept to queue next
  // (lib/similarQuestion.ts). None to offer: no button.
  const currentState = segments[currentIndex]?.state
  // The answer just given, for Question info's Attempts: it is saved only when
  // the quiz ends. None while its result is held back or a part is ungraded.
  const currentResponse = currentQuestion ? responses[currentQuestion.id] : undefined
  const currentAttempt = showExplanation && currentResponse && currentState && currentState !== 'answered' && currentState !== 'pending'
    ? { at: new Date().toISOString(), state: currentState, seconds: currentResponse.timeSpent || null }
    : null
  const missed = showExplanation && (currentState === 'incorrect' || currentState === 'partial')
  const quizIds = useMemo(() => storeQuestions.map(q => q.id), [storeQuestions])
  const similar = useSimilarQuestion(missed ? (currentQuestion ?? null) : null, quizIds)

  function handleTrySimilar() {
    if (!similar) return
    // A fresh card slid off the pile, in place of the turn's `page`.
    playSound('similarCard')
    queueQuestion(similar)
    moveScreen('turn', advanceQuestion)
  }

  async function submitQuiz() {
    if (isSubmitting) return
    setIsSubmitting(true)
    setSubmitError(null)
    try {
      const correctCount = storeQuestions.filter(q => {
        const r = responses[q.id]
        return r && isAnswerCorrect(q, r.chosen)
      }).length
      trackQuizCompleted({ mode, exam: storeQuestions[0]?.exam ?? 'Unknown', question_count: storeQuestions.length, correct_count: correctCount })
      trackReminderSession({ exam: storeQuestions[0]?.exam ?? 'Unknown', question_count: storeQuestions.length, correct_count: correctCount })
      // A Practice Exam is handed in sealed in its envelope (`examSealed`), and
      // a Fix these N quiz with nothing left to fix has the crumbs brushed off
      // the page (`fixesCleared`); then the desk bell, as for every finish.
      const grades = { ...manualGrades, ...essaySelfGrades }
      const lead = mode === 'mock-exam'
        ? 'examSealed'
        : searchParams.get(FIX_PARAM) === '1' &&
            storeQuestions.every(q => questionOutcome(q, responses[q.id]?.chosen, grades) === 'correct')
          ? 'fixesCleared'
          : null
      if (lead) playSound(lead)
      // Persist essay self-grades collected on the reveal='end' self-grade screen
      // into the store (keyed `${id}__${label}`) so they're saved with the session
      // and shown on the /review end screen — otherwise they'd be lost.
      for (const [key, grade] of Object.entries(essaySelfGrades)) {
        setManualGrade(key, grade)
      }
      await completeQuiz(user?.id ?? null, masteryRecords)
      // The bell once the quiz is really finished, never over a save that
      // failed, and once: the move to the results it causes is covered.
      playSound('complete')
      holdFollowUps(FINISH_HOLD_MS)
      // In the quiz's place, not after it: Back from the review goes to where
      // the quiz was started, never onto a quiz that is over.
      navigate(`/review?${searchParams.toString()}`, { replace: true, state: REPLACE_AS_PUSH })
    } catch (err) {
      console.error('quiz: completing the quiz failed:', err)
      setSubmitError('The quiz couldn’t be finished just now. Your answers are kept: press Finish again.')
      setIsSubmitting(false)
    }
  }

  function handleFinish() {
    if (reveal === 'end' && essayQuestions.length > 0) {
      setShowSelfGradeScreen(true)
    } else {
      submitQuiz()
    }
  }

  // ── Loading state ────────────────────────────────────────────────────
  // A resumed session already has its questions; the fresh draw `useQuestions`
  // makes underneath it is never used, so neither its loading nor its errors
  // hold the quiz up.
  if ((!resumed && (loading || (status === 'idle' && !error))) || awaitingConceptListDecision) {
    return (
      <LoadingMark className="flex items-center justify-center min-h-[60vh]" />
    )
  }

  // ── Error state ──────────────────────────────────────────────────────
  if (error && !resumed) {
    return (
      <div className="container max-w-md mx-auto px-4 py-12">
        <Card>
          <CardHeader>
            <CardTitle className="text-destructive">The questions didn’t load</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">Check your connection and try again.</p>
            <Button onClick={() => window.location.reload()} variant="outline" className="w-full">
              Try again
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  // ── Empty state ──────────────────────────────────────────────────────
  if (!resumed && !loading && questions.length === 0) {
    return (
      <div className="container max-w-md mx-auto px-4 py-12">
        <Card>
          <CardHeader>
            <CardTitle>No questions found</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              No questions match the topics and difficulty you picked. Pick more of either and start again.
            </p>
            <Button onClick={back.go} variant="outline" className="w-full">
              Back to {back.label}
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (!currentQuestion) return null

  // ── Pre-quiz concept list ────────────────────────────────────────────────
  if (showConceptList) {
    // In the exam's scope, so today's plan's outlines wear its colour.
    const examKey = EXAM_LABEL_TO_ID[currentQuestion.exam]
    return (
      <div className="contents" style={examKey ? examAccentStyle(examKey) : undefined}>
        <PreQuizConcepts
          concepts={levelUpConcepts}
          planConcepts={planConcepts}
          questionCount={storeQuestions.length}
          onStart={dismissConceptList}
          onQuit={handleQuit}
        />
      </div>
    )
  }

  const isFlagged = flaggedIds.includes(currentQuestion.id)
  const finishLabel = `Finish ${mode === 'mock-exam' ? PRACTICE_EXAM_LABEL : 'Quiz'}`

  // ── Self-grading screen (reveal='end' with written questions) ────────────
  if (showSelfGradeScreen) {
    return (
      <SelfGradeScreen
        questions={essayQuestions}
        numbers={Object.fromEntries(storeQuestions.map((q, i) => [q.id, i + 1]))}
        responses={responses}
        grades={essaySelfGrades}
        onGrade={(questionId, partLabel, grade) =>
          setEssaySelfGrades(prev => ({ ...prev, [`${questionId}__${partLabel}`]: grade }))
        }
        onBack={() => setShowSelfGradeScreen(false)}
        onSubmit={submitQuiz}
        submitLabel={mode === 'mock-exam' ? 'Submit Exam' : 'Finish Quiz'}
        isSubmitting={isSubmitting}
        submitError={submitError}
      />
    )
  }

  // Per-part self-grades for the current multi-part question.
  const partGradeMap = partGradesFor(currentQuestion.id)
  const setPartGrade = (partLabel: string, grade: SelfGrade) =>
    setManualGrade(`${currentQuestion.id}__${partLabel}`, grade)

  // The exam this question is from, as its logo in the header's right corner.
  const examLogoKey = EXAM_LABEL_TO_ID[currentQuestion.exam]
  // The spreadsheet the exam is sat with, if any — what Open in Spreadsheet
  // offers. Using it is Pro's: a free reader still has the More row and the
  // parts' Use spreadsheet buttons, and each opens the Pro popup over the
  // question rather than leaving it.
  const sheetProfile = spreadsheetProfileFor(examLogoKey)
  const sheetAllowed = !!sheetProfile && isPro
  const sheetLocked = !!sheetProfile && !subscriptionLoading && !isPro
  const sheetRow = !sheetProfile || subscriptionLoading
    ? undefined
    : isPro
      ? { open: sheetOpen, onToggle: () => setSheetOpen(!sheetOpen) }
      : { locked: true as const, onOpen: () => setSheetProPrompt(true) }

  // The DISCs, The Institutes' exams, name no calculator a candidate may bring.
  const calculatorRow = /^CAS-(DA|RM|IA)$/.test(examLogoKey ?? '')
    ? undefined
    : {
        open: calculatorOpen,
        onToggle: () => {
          if (calculatorOpen) { useCalculator.getState().close(QUIZ_CALCULATOR); return }
          setSheetOpen(false)
          useCalculator.getState().open(QUIZ_CALCULATOR)
        },
      }

  const examWord = mode === 'mock-exam' ? 'exam' : 'quiz'
  // The exam's name for the header's logo: the bank's label where it names the
  // exam ("Exam 6C"), else the key ("Probability" → "Exam P", CAS-5 → "Exam 5").
  const examName = currentQuestion.exam.startsWith('Exam ')
    ? currentQuestion.exam
    : examLogoKey ? `Exam ${examLogoKey.replace(/^CAS-/, '')}` : currentQuestion.exam

  return (
    <>
    <div className={cn(GROUND, 'on-paper question-sheet-host min-h-dvh')}>
    <div
      className="mx-auto flex min-h-dvh w-full max-w-[680px] flex-col px-5 pb-6 pt-3"
      // Below lg the concept popup docks as a bottom sheet; keep the question
      // and its buttons scrollable out from under it, as the study guide does.
      style={conceptPopupOpen ? { paddingBottom: 'calc(var(--concept-split-height, 50vh) + 1.5rem)' } : undefined}
    >
      {/* One row above the question: leave, the progress bar, more
          (docs/redesign-spec.md §5.1). */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          data-tour="quit-quiz"
          onClick={() => setShowQuitDialog(true)}
          aria-label={`Leave the ${examWord}`}
          className="-ml-3 flex h-11 w-11 shrink-0 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <X aria-hidden="true" strokeWidth={2.5} className="h-[22px] w-[22px]" />
        </button>
        {/* The exam this quiz or Practice Exam is on, as its logo. */}
        {examLogoKey && (
          <span
            role="img"
            aria-label={examName}
            title={examName}
            data-testid="session-exam"
            className="-ml-1 flex shrink-0"
          >
            <ExamLogo examKey={examLogoKey} size="sm" />
          </span>
        )}
        <SessionProgress
          segments={segments}
          groups={groups}
          label={progressLabel(currentIndex, storeQuestions.length, steps)}
          markCurrent={reveal === 'end'}
          flagged={flaggedIndexes}
          onJump={goToQuestion}
        />
        {timer !== null && (
          <QuizTimer startedAt={timer.startedAt} allowanceSeconds={timer.allowanceSeconds} plain warn={mode === 'mock-exam'} />
        )}
        <button
          type="button"
          onClick={() => setShowMore(true)}
          aria-label="More"
          aria-haspopup="dialog"
          aria-expanded={showMore}
          className="-mr-3 flex h-11 w-11 shrink-0 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="2" /><circle cx="12" cy="12" r="2" /><circle cx="19" cy="12" r="2" /></svg>
        </button>
      </div>

      {showMore && (
        <SessionMoreMenu
          onClose={() => setShowMore(false)}
          flagged={isFlagged}
          onFlag={flagCurrent}
          onInfo={() => setShowQuestionInfo(true)}
          spreadsheet={sheetRow}
          calculator={calculatorRow}
          soundOn={soundEnabled}
          onSound={() => { toggleSound(); playPress('toggleOn') }}
          onSettings={() => setShowSettings(true)}
          onShortcuts={() => setShowShortcutsHelp(true)}
          onPrevious={currentIndex > 0 ? goToPreviousQuestion : undefined}
        />
      )}

      {showQuestionInfo && (
        <Suspense fallback={null}>
          <QuestionInfoDialog
            question={currentQuestion}
            // Topic and difficulty are a hint while the question is live, so
            // they only join the panel once the answer is committed.
            showStudyMeta={isLocked}
            onOpenConcept={openTaggedConcept}
            practised={practised}
            currentAttempt={currentAttempt}
            onClose={() => setShowQuestionInfo(false)}
          />
        </Suspense>
      )}

      {showSignInPrompt && (
        <QuizSignInPrompt
          onSignIn={() => navigate('/auth', { state: { from: `/quiz${search}` } })}
          onContinue={() => setSignInPromptDismissed(true)}
        />
      )}

      {showSettings && (
        <QuizSettingsDialog
          settings={quizSettings}
          examKey={examLogoKey}
          practiceExam={mode === 'mock-exam'}
          onClose={() => setShowSettings(false)}
        />
      )}

      {showQuitDialog && (
        <QuitQuizDialog
          mode={mode}
          onCancel={() => setShowQuitDialog(false)}
          onConfirm={handleQuit}
          onLater={handleComeBackLater}
          onFinish={Object.keys(responses).length > 0 ? submitQuiz : undefined}
        />
      )}

      {showIncompletePartsDialog && (
        <IncompletePartsDialog
          onCancel={() => setShowIncompletePartsDialog(false)}
          onConfirm={() => {
            setShowIncompletePartsDialog(false)
            commitAnswer(pendingAnswer ?? '{}')
          }}
        />
      )}

      {gradePrompt && (
        <GradePartsDialog
          parts={(currentQuestion.parts ?? []).filter(p => gradePrompt.includes(p.label))}
          grades={partGradeMap}
          onGrade={setPartGrade}
          responses={partResponses(displayAnswer)}
          questionId={currentQuestion.id}
          questionStem={currentQuestion.stem}
          isOnlyPart={(currentQuestion.parts ?? []).length === 1}
          continueLabel={isLastQuestion ? finishLabel : 'Next'}
          onContinue={() => {
            setGradePrompt(null)
            moveOn()
          }}
          onCancel={() => setGradePrompt(null)}
        />
      )}

      {showShortcutsHelp && (
        <KeyboardShortcutsHelp
          context="quiz"
          onClose={() => setShowShortcutsHelp(false)}
        />
      )}

      {/* The sheet Next and Back turn. A tap on a concept it names opens that
          concept (handleMentionClick); everything else passes through. */}
      {/* The question has no card of its own — it lies on the page — but the
          sheet still carries the page's colour, so while Next flicks it off the
          pile the outgoing question covers the one rising beneath it. */}
      <div ref={cardRef} className="paper-sheet mt-6 bg-ground" onClick={handleMentionClick}>
        <QuestionCard
          // Keyed by question so nothing the card holds locally — a typed
          // free-entry answer, a self-grade — can outlive the question it
          // was entered for.
          key={currentQuestion.id}
          question={currentQuestion}
          selectedAnswer={displayAnswer}
          onAnswer={handleSelectAnswer}
          showExplanation={showExplanation}
          isLocked={isLocked}
          feedback
          onOpenConcept={openRowConcept}
          selfGrade={currentQuestion.type === 'free-entry' ? manualGrades[currentQuestion.id] : undefined}
          onSelfGrade={currentQuestion.type === 'free-entry' ? (grade) => setManualGrade(currentQuestion.id, grade) : undefined}
          // Multi-part grades (both graded free-entry parts and answerless essay
          // parts) are persisted to the store under `${id}__${label}` so they
          // survive navigation and show identically on the /review end screen.
          // Essay parts route through essaySelfGrades in the card, so wire both.
          partManualGrades={currentQuestion.type === 'multi-part' ? partGradeMap : undefined}
          onPartManualGrade={currentQuestion.type === 'multi-part' ? setPartGrade : undefined}
          essaySelfGrades={currentQuestion.type === 'multi-part' ? partGradeMap : undefined}
          onEssaySelfGrade={currentQuestion.type === 'multi-part' ? setPartGrade : undefined}
          conceptNames={conceptNames}
          spreadsheet={sheetAllowed || sheetLocked}
          spreadsheetLocked={sheetLocked}
        />
      </div>

      {submitError && (
        <Notice tone="alert" icon={AlertCircle} className="mt-5" title={submitError} />
      )}

      {/* The foot: one filled button. Check before the answer is in; after it,
          Next, beside Try a similar one after a miss, or Change Answer while
          answers are held to the end (design review D-DR4). Held at the bottom
          while the question and its explanation scroll under it. */}
      <div aria-hidden className="h-8 shrink-0" />
      <StickyFoot
        // Below lg a concept read from the question docks as a bottom sheet;
        // the foot rides above it rather than under it.
        className={cn('-mx-5 -mb-6 px-5', conceptPopupOpen && 'max-lg:bottom-[var(--concept-split-height,50vh)]')}
        innerClassName="max-w-none flex-row" testId="quiz-foot">
        {!isLocked && (
          <Button
            onClick={handleConfirmAnswer}
            size="main"
            disabled={!showConfirmButton}
            data-tour="confirm-answer"
            data-sound="check"
            className="w-full"
          >
            Check
          </Button>
        )}
        {isLocked && showExplanation && missed && similar && (
          <Button variant="edge" size="main" onClick={handleTrySimilar} data-sound="click" className={cn(FOOT_BUTTON, 'rise-in')}>
            Try a similar one
          </Button>
        )}
        {isLocked && !showExplanation && (
          <Button variant="edge" size="main" onClick={handleChangeAnswer} data-sound="click" className={FOOT_BUTTON}>
            Change Answer
          </Button>
        )}
        {isLocked && (
          <Button
            onClick={handleNextFromAnswer}
            size="main"
            // Next is the click, and the turn itself plays `page` over it;
            // only Finish, which commits, takes the stamp.
            {...(isLastQuestion ? {} : { 'data-sound': 'click' })}
            disabled={isLastQuestion && isSubmitting}
            className={cn(FOOT_BUTTON, 'rise-in')}
          >
            {isLastQuestion && isSubmitting ? <Loader2 className="h-5 w-5 animate-spin" /> : null}
            {isLastQuestion ? finishLabel : 'Next'}
          </Button>
        )}
      </StickyFoot>
    </div>
    </div>
    {sheetOpen && sheetProfile && sheetAllowed && (
      <div style={examLogoKey ? examAccentStyle(examLogoKey) : undefined}>
        <Suspense fallback={null}>
          <QuestionSheet
            question={currentQuestion}
            mode={mode}
            profile={sheetProfile}
            workbook={sheets[currentQuestion.id]}
            onWorkbookChange={setSheet}
            onClose={() => setSheetOpen(false)}
          />
        </Suspense>
      </div>
    )}
    {calculatorOpen && (
      <Suspense fallback={null}>
        <QuizCalculator shelf={calculatorShelf(examLogoKey)} onClose={() => useCalculator.getState().close(QUIZ_CALCULATOR)} />
      </Suspense>
    )}
    {sheetProPrompt && sheetProfile && sheetLocked && (
      <SpreadsheetProPopup profile={sheetProfile} onClose={() => setSheetProPrompt(false)} />
    )}
    {/* No Practice in the reader: it would take the reader out of the quiz. */}
    <ConceptPopup noPractice />
    </>
  )
}

// **Today** (docs/redesign-spec.md §4): the exam, the days to it, the weeks,
// today's session with its one Start, the Syllabus and Analytics, each of
// which opens as an overlay on this page, and Quiz history. A day picked in the week row takes
// the session card's place with that day's plan.
// Today is the first of the four places (lib/places.ts); its route is still
// /dashboard.
//
// Everything on the screen is for the exam showing (`useExamInFocus`), except
// the week, which is the account's.

import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { ChevronRight, Loader2 } from 'lucide-react'
import { ActiveExamCardEmpty, ActiveExamCardLoading } from '@/components/ActiveExamCard'
import { PlaceTopRow, TOP_ROW_EDGES } from '@/components/nav/Places'
import { ScrollUpBar } from '@/components/wiki/ScrollUpBar'
import { DayNoteCard, SessionCard } from '@/components/today/SessionCard'
import { SessionLengthSheet } from '@/components/today/SessionLengthSheet'
import { PlanCalendarSheet, PlanRefreshSheet, PlanSheet, PlanStepSheet, type PlanStep } from '@/components/today/PlanSheet'
import { VacationSheet } from '@/components/today/VacationSheet'
import { VacationTodayCard } from '@/components/today/VacationTodayCard'
import { SyllabusOverlay, SyllabusPanel, type SyllabusObjective } from '@/components/today/SyllabusPanel'
import {
  AnalyticsLockedPanel,
  AnalyticsLockedTile,
  AnalyticsTile,
  QuizHistoryLockedRow,
  DaysLeft,
  SyllabusTile,
  WeekRow,
} from '@/components/today/TodayTiles'
import { Cover, PLACE_COVER } from '@/components/ui/Cover'
import { TODAY_CARD, TODAY_COVER, TODAY_GROUND, TODAY_NOTICE } from '@/components/today/todayLook'
import { FAMILY, familyStyle } from '@/lib/familyColor'
import { examCoverHue, examCoverMotif } from '@/lib/examCover'
import { useExamProgress } from '@/contexts/examProgress'
import { EXAM_ID_TO_TRACK_NAME } from '@/data/tracks'
import { useAccuracyTrend } from '@/hooks/useAccuracyTrend'
import { winConcept } from '@/lib/analyticsInsights'
import { ANALYTICS_SPAN_KEY, spanFromStored } from '@/lib/todayAnalytics'
import { useWrittenGrades } from '@/hooks/useWrittenGrades'
import { hasWrittenFeedback } from '@/lib/writtenGrades'
import { useExamQuestions } from '@/hooks/useAllQuestions'
import { useAuth } from '@/hooks/useAuth'
import { canUseClasses } from '@/lib/classAccess'
import { useConceptMastery } from '@/hooks/useConceptMastery'
import { useConceptPopup } from '@/hooks/useConceptPopup'
import { useDailyPlanBonus } from '@/hooks/useDailyPlanBonus'
import { useIsMobile } from '@/hooks/useIsMobile'
import { useProgress } from '@/hooks/useProgress'
import { useReadinessDelta } from '@/hooks/useReadinessDelta'
import { useChangePlan } from '@/hooks/useChangePlan'
import { usePlanChange } from '@/stores/planChange'
import type { PlanEdit } from '@/lib/planChange'
import { useStudyPlan } from '@/hooks/useStudyPlan'
import { useSubscription } from '@/hooks/useSubscription'
import { useTodayAnsweredQuestions } from '@/hooks/useTodayAnsweredQuestions'
import { useTodayCompletions } from '@/hooks/useTodayCompletions'
import { useExamInFocus } from '@/hooks/useExamInFocus'
import { useTodaySession } from '@/hooks/useTodaySession'
import { openReading, useDayReadings } from '@/hooks/useDayReadings'
import { learnConcepts } from '@/lib/readingRoutes'
import { accuracyPercent } from '@/lib/accuracyTrend'
import { dailyCorrectFor, getDailyQuizStats, LEVELUP_EVENT } from '@/lib/dailyProgressStore'
import { useDoneReveal } from '@/hooks/useDoneReveal'
import { revealDelay, REVEAL_LAND_MS } from '@/lib/doneReveal'
import { SessionCelebration } from '@/components/today/SessionCelebration'
import { questionExamLabel } from '@/lib/examIds'
import { CLASSES_ENABLED, CLASSES_OPEN_TO_ALL, COMMUNITY_TODAY_CARD, DAILY_PLAN_EMAIL_ENABLED, PODCAST_ENABLED } from '@/lib/featureFlags'
import { planConceptsToday, planDoneConceptSlugs } from '@/lib/planCompletion'
import { requestProCelebration } from '@/lib/proCelebration'
import { computeExamReadiness } from '@/lib/readiness'
import { examName, isFullyDeveloped } from '@/lib/awards'
import { grantAward } from '@/lib/awardGrant'
import { localDayKey } from '@/lib/streak'
import { addDays, daysBetween, todayISO, type StudyPlan } from '@/lib/studyPlan'
import { vacationTester } from '@/lib/studyVacation'
import { supabase } from '@/lib/supabase'
import { conceptsMovedToday, planShare, syllabusObjectives } from '@/lib/syllabusObjectives'
import { dayNote, dayPractice, dayTitle, planDayView, sessionConceptKeys, sessionPlanItems, sessionWalk, weeksAround } from '@/lib/todaySession'
import { cn } from '@/lib/utils'
import { examAccentStyle } from '@/lib/examColors'
import { wikiExamIdToProgressKey } from '@/lib/wikiParser'
import { wikiRoute, type WikiEntryRef } from '@/lib/wikiRoutes'
import { AddExamPanel } from '@/components/switcher/ExamScope'
import { ExamOutcomeNotice } from '@/components/today/ExamOutcomeNotice'
import { NotificationNotice } from '@/components/today/NotificationNotice'
import { examRowName } from '@/components/switcher/AddExamFlow'
import { useExamAdded } from '@/stores/examAdded'
import { useExamSwitcher } from '@/stores/examSwitcher'
import { usePodcast } from '@/stores/podcastStore'
import { upgradePath } from '@/lib/upgradeBenefits'
import { planPreview, showsPlanPreview } from '@/lib/planPreview'
import { PlanPreviewCard } from '@/components/today/PlanPreviewCard'

// The concept reader (the wiki's article renderer, math, Listen, the PDF reader
// behind it) is its own chunk: Today draws without it, and it arrives just
// after. A concept opened before it has is shown by the app's own reader
// (`ConceptPopupHost`).
const ConceptPopup = lazy(() => import('@/components/wiki/ConceptPopup').then(m => ({ default: m.ConceptPopup })))

// Lazy: none of these is on Today's first paint.
const AnalyticsTilePeek = lazy(() => import('@/components/today/AnalyticsPeek').then(m => ({ default: m.AnalyticsTilePeek })))
const AnalyticsPanel = lazy(() => import('@/components/today/AnalyticsPeek').then(m => ({ default: m.AnalyticsPanel })))
const QuizHistoryTile = lazy(() => import('@/components/today/QuizHistoryCard').then(m => ({ default: m.QuizHistoryTile })))
const QuizHistoryOverlay = lazy(() => import('@/components/today/QuizHistoryOverlay').then(m => ({ default: m.QuizHistoryOverlay })))
const DaysOverlay = lazy(() => import('@/components/today/DaysOverlay').then(m => ({ default: m.DaysOverlay })))
const AnalyticsOverlay = lazy(() => import('@/components/today/AnalyticsScreen').then(m => ({ default: m.AnalyticsOverlay })))
const PodcastButton = lazy(() => import('@/components/podcast/PodcastButton').then(m => ({ default: m.PodcastButton })))
const ClassTodayRow = lazy(() => import('@/components/today/ClassTodayRow').then(m => ({ default: m.ClassTodayRow })))
const CommunityTodayRow = lazy(() => import('@/components/today/CommunityTodayRow').then(m => ({ default: m.CommunityTodayRow })))
const SessionIntro = lazy(() => import('@/components/today/SessionIntro'))
const ExamDateAsk = lazy(() => import('@/components/question/ExamDateAsk'))
const DailyEmailSheet = lazy(() => import('@/components/you/DailyEmailSheet').then(m => ({ default: m.DailyEmailSheet })))

/** The span the Analytics tile's figure covers, in days. */
const TILE_SPAN = 30
/** The span the phone's Analytics tile covers: the past week. */
const WEEK_SPAN = 7

export default function Dashboard() {
  const navigate = useNavigate()
  const location = useLocation()
  const { user, loading: authLoading } = useAuth()
  const { sessions } = useProgress()
  const { targetDates, progress: examProgress, examRows, saveExamRows } = useExamProgress()
  const changePlan = useChangePlan()
  const askingPlan = usePlanChange(st => st.ask !== null)
  const { records: masteryRecords, loading: masteryLoading, refresh: refreshMastery } = useConceptMastery()
  const { isPro, loading: subscriptionLoading, refresh: refreshSubscription } = useSubscription()
  const exam = useExamInFocus()
  const wide = !useIsMobile(1023)
  const openAddExam = useExamSwitcher(st => st.openAdd)
  // An exam being added, or its cover holding the screen: a finished session's popup waits for it.
  const switcherOpen = useExamSwitcher(st => st.screen !== null)
  const coverUp = useExamAdded(st => st.exam !== null)
  const addingExam = switcherOpen || coverUp

  const popupOpen = useConceptPopup(s => s.open)
  const closePopup = useConceptPopup(s => s.close)
  const openDashboard = useConceptPopup(s => s.openDashboard)
  const popupConcept = useConceptPopup(s =>
    s.open && s.dashboardContext?.filter === 'study-plan' ? (s.list[s.index]?.name ?? null) : null)
  /** The concept the reader is open on, however it was opened: its square is marked. */
  const readingConcept = useConceptPopup(s => (s.open ? (s.list[s.index]?.name.toLowerCase() ?? null) : null))

  const [lengthOpen, setLengthOpen] = useState(false)
  const [overlay, setOverlay] = useState<'syllabus' | 'analytics' | 'days' | 'history' | null>(null)
  // Quiz history over Today: the quiz it opens on, when a recent row was tapped.
  const [historyEntry, setHistoryEntry] = useState<string | null>(null)
  const openHistory = (id: string | null = null) => { setHistoryEntry(id); setOverlay('history') }
  /** The day the session card shows: today, until a day in the week row is picked. */
  const [pickedDay, setPickedDay] = useState<string | null>(null)
  // /dashboard/analytics, the address Analytics had as a screen, lands here as
  // ?show=analytics: open the overlay, or send a free account to Upgrade.
  const [analyticsAsked, setAnalyticsAsked] = useState(
    () => new URLSearchParams(location.search).get('show') === 'analytics',
  )
  // A plan setting being changed, and whether Your plan opened it (Back returns there).
  const [planStep, setPlanStep] = useState<{ step: PlanStep; fromSheet: boolean } | null>(null)
  const [planStepError, setPlanStepError] = useState<string | null>(null)
  /** The plan sheet, or the plan calendar or Study vacation sheet opened from it. */
  const [planPanel, setPlanPanel] = useState<'plan' | 'calendar' | 'vacation' | 'refresh' | null>(null)
  // The plan on screen when Refresh was pressed: the forming plays once a newer one arrives.
  const [refreshedFrom, setRefreshedFrom] = useState<StudyPlan | null>(null)
  /** Today is a study vacation day and the reader chose to study anyway. */
  const [studyAnyway, setStudyAnyway] = useState(false)
  // The daily email's footer links to /dashboard?reminders=1. The email's
  // settings live in Settings now; the link still opens them here.
  const [remindersOpen, setRemindersOpen] = useState(
    () => new URLSearchParams(location.search).get('reminders') === '1',
  )

  useEffect(() => {
    sessionStorage.removeItem('show_welcome')
    const params = new URLSearchParams(location.search)
    if (params.get('reminders') === '1' || params.get('show')) navigate('/dashboard', { replace: true })
    if (params.get('upgraded') === '1') {
      const sessionId = params.get('session_id')
      navigate('/dashboard', { replace: true })
      // Back from Stripe: welcome them once the subscription reads Pro.
      requestProCelebration({ confirmed: false })
      if (sessionId) {
        supabase.functions
          .invoke('stripe-sync-session', { body: { sessionId } })
          .then(({ error }) => {
            if (error) console.error('stripe-sync-session failed:', error)
            refreshSubscription()
          })
      }
    }
    return () => closePopup()
  // Only run once on mount.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (!analyticsAsked || authLoading || subscriptionLoading) return
    setAnalyticsAsked(false)
    if (!user) return
    if (isPro) setOverlay('analytics')
    else navigate(upgradePath('analytics'), { replace: true })
  }, [analyticsAsked, authLoading, subscriptionLoading, user, isPro, navigate])

  // A level-up re-reads mastery, so the session and the syllabus move at once.
  useEffect(() => {
    window.addEventListener(LEVELUP_EVENT, refreshMastery)
    return () => window.removeEventListener(LEVELUP_EVENT, refreshMastery)
  }, [refreshMastery])

  const activeSyllabus = exam.active
  const activeKey = exam.activeKey
  const examLabel = activeSyllabus ? questionExamLabel(activeSyllabus) : null
  const { questions: examBank, loading: questionsLoading } = useExamQuestions(examLabel)
  const targetDate = activeKey ? (targetDates[activeKey] ?? null) : null

  // A different exam closes the reader: its walk was the other exam's session.
  useEffect(() => {
    setPickedDay(null)
    if (useConceptPopup.getState().open) closePopup()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeKey])

  // Keep the row the reader is open on in view, above the reader's pane. The
  // pane mounts and slides up after the store opens, so look again once it
  // has settled.
  useEffect(() => {
    if (!popupConcept) return
    const place = () => {
      const pane = document.querySelector<HTMLElement>('.concept-popup-aside')
      const row = document.querySelector<HTMLElement>('[data-study-concept][aria-current="true"]')
      if (!pane || !row) return
      const visible = pane.getBoundingClientRect().top
      const rect = row.getBoundingClientRect()
      if (rect.top < 72 || rect.bottom > visible - 24) {
        window.scrollBy({ top: rect.top - visible / 2 + rect.height / 2, behavior: 'smooth' })
      }
    }
    const ids = [120, 600].map(ms => window.setTimeout(place, ms))
    return () => ids.forEach(id => window.clearTimeout(id))
  }, [popupConcept])

  // The daily email's Listen button links to /dashboard?episode=<exam key>:
  // show that exam and ask for its episode (stores/podcastStore.ts). The exam
  // countdown email links to /dashboard?exam=<exam key>: show that exam.
  const episodeParamRef = useRef(new URLSearchParams(location.search).get('episode'))
  const examParamRef = useRef(new URLSearchParams(location.search).get('exam'))
  const { exams, selectByKey } = exam
  useEffect(() => {
    const episode = episodeParamRef.current
    const key = episode ?? examParamRef.current
    if (!key || exams.length === 0) return
    episodeParamRef.current = null
    examParamRef.current = null
    selectByKey(key)
    if (episode) usePodcast.getState().request(episode)
    navigate('/dashboard', { replace: true })
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [exams])

  // ── The plan, the record, the session ─────────────────────────────────────
  const { plan: computedPlan, config: planConfig, loading: planLoading, regenerate: regeneratePlan } =
    useStudyPlan(activeSyllabus, masteryRecords, targetDate, masteryLoading)
  // Pacing to the exam date is what Pro buys (R1). A free reader has a session
  // every day and no plan behind it.
  const plan = isPro ? computedPlan : null

  const examRecords = useMemo(
    () => (activeKey ? masteryRecords.filter(r => r.exam_id === activeKey) : []),
    [masteryRecords, activeKey],
  )
  const completedToday = useTodayCompletions(activeKey)
  const planDone = useMemo(
    () => planDoneConceptSlugs({
      plan, syllabus: activeSyllabus, masteryRecords, examProgressKey: activeKey, levelUps: completedToday, today: todayISO(),
    }),
    [plan, activeSyllabus, masteryRecords, activeKey, completedToday],
  )
  const todayAnsweredIds = useTodayAnsweredQuestions()

  // Analytics (Pro): no one else's answers are read for it. Its Biggest win
  // goes first in the session's Fix mistakes, over the span last chosen there.
  const { trends, rows: answerRows, loading: answersLoading } = useAccuracyTrend(isPro ? examLabel : null, examBank)
  const focusConcept = useMemo(() => {
    if (!answerRows || !activeSyllabus || !examLabel) return null
    let stored: string | null = null
    try { stored = localStorage.getItem(ANALYTICS_SPAN_KEY) } catch { /* ignore */ }
    const bank = examBank.filter(q => q.exam === examLabel)
    return winConcept(answerRows, bank, activeSyllabus, todayISO(), spanFromStored(stored))
  }, [answerRows, activeSyllabus, examLabel, examBank])

  const startOrigin = useRef<DOMRect | null>(null)
  const session = useTodaySession({
    userId: user?.id ?? null,
    accountMinutes: user?.user_metadata?.session_minutes,
    syllabus: activeSyllabus,
    examKey: activeKey,
    examLabel,
    examRecords,
    plan,
    planDone,
    levelUps: completedToday,
    questions: examBank,
    todayAnsweredIds,
    loading: masteryLoading || questionsLoading || subscriptionLoading || (isPro && (planLoading || answersLoading)),
    focusConcept,
  })

  // A link that asks the Dashboard for an exam's plan ("Today's Study Plan" on
  // an exam's menu) shows that exam; the session card is the plan now.
  // The podcast's "Take today's quiz" (`startSession`) starts it as well.
  const [startFor, setStartFor] = useState<string | null>(null)
  useEffect(() => {
    const st = location.state as Record<string, unknown> | null
    const start = st?.startSession as string | undefined
    const key = start ?? ((st?.openConceptsFor ?? st?.autoStartQuiz) as string | undefined)
    if (!key) return
    if (start) {
      setStartFor(start)
      setOverlay(null)
      setPickedDay(null)
    }
    selectByKey(key)
    navigate(location.pathname, { state: null, replace: true })
  }, [location.state, location.pathname, navigate, selectByKey])

  // ── The syllabus ──────────────────────────────────────────────────────────
  const now = useMemo(() => new Date(), [])
  const readiness = useMemo(
    () => (activeSyllabus ? computeExamReadiness(activeSyllabus, examRecords, now) : null),
    [activeSyllabus, examRecords, now],
  )
  const syllabusPct = readiness && readiness.counts.total > 0 ? Math.round(readiness.overallPct) : 0
  // Every concept on the syllabus at Level 3: the Fully Developed award (lib/awards.ts).
  const fullyDeveloped = !!readiness && !masteryLoading && isFullyDeveloped(readiness.counts)
  useEffect(() => {
    if (user?.id && fullyDeveloped && activeKey) void grantAward(user.id, 'fully_developed', examName(activeKey))
  }, [user?.id, fullyDeveloped, activeKey])
  const gain = Math.max(0, useReadinessDelta(
    user?.id ?? null,
    activeKey,
    readiness && !masteryLoading && readiness.counts.total > 0 ? readiness.overallPct : null,
  ))
  const todayKeys = useMemo(() => sessionConceptKeys(session.view), [session.view])
  const objectives = useMemo<SyllabusObjective[]>(
    () => (activeSyllabus && readiness
      ? syllabusObjectives(activeSyllabus, readiness, examRecords, todayKeys, now).filter(o => o.states.length > 0)
      : []),
    [activeSyllabus, readiness, examRecords, todayKeys, now],
  )
  // Today's study plan's share of the syllabus bar: its one part in the exam's colour.
  const planPart = useMemo(
    () => (activeSyllabus && readiness
      ? planShare(activeSyllabus, readiness, examRecords, sessionPlanItems(session.view), now)
      : null),
    [activeSyllabus, readiness, examRecords, session.view, now],
  )
  const syllabusRoute = activeSyllabus?.fileName ? wikiRoute({ kind: 'exam', name: activeSyllabus.fileName }) : '/wiki'

  // A square opens its concept in the reader, walking the whole syllabus (the
  // syllabus overlay, when that is where the square was, stays up above it); the
  // reader's own filter still narrows the walk to today's session.
  const openSyllabusConcept = useCallback((name: string) => {
    const refs = session.conceptRefs
    const idx = refs.findIndex(r => r.name.toLowerCase() === name.toLowerCase())
    if (idx === -1) return
    const walk: WikiEntryRef[] | null = session.view
      ? sessionWalk(session.view).map(n => ({ kind: 'concept' as const, name: n }))
      : null
    openDashboard(refs, walk && walk.length > 0 ? walk : null, 'entire-syllabus', idx, { studyPlanLabel: "Today's session" })
  }, [session.conceptRefs, session.view, openDashboard])

  // ── The weeks: this exam's days studied ─────────────────────────────────
  const today = todayISO()
  // What today's answers moved: a square each on the session card.
  const movedToday = useMemo(
    () => (activeSyllabus ? conceptsMovedToday(activeSyllabus, examRecords, today) : []),
    [activeSyllabus, examRecords, today],
  )
  const sessionDone = session.view?.finished ?? false
  const sessionEmpty = session.empty
  const { weeks, current: currentWeek } = useMemo(() => {
    const studied = new Set<string>()
    for (const s of sessions) {
      if (examLabel !== null && s.exam !== examLabel) continue
      if (s.correct_count > 0) studied.add(localDayKey(new Date(s.completed_at)))
    }
    // A quiz finished on this device today counts before the sessions are read
    // back, so today's circle is ticked the moment Today opens after a quiz.
    if (dailyCorrectFor(getDailyQuizStats(), examLabel) > 0) studied.add(today)
    // Today's circle waits for today's session to be done (or built with
    // nothing in it): a quiz that leaves some of it open doesn't tick the day.
    if (!(sessionDone || sessionEmpty)) studied.delete(today)
    return weeksAround(today, studied, targetDate)
  }, [sessions, today, targetDate, examLabel, sessionDone, sessionEmpty])
  const studiedToday = weeks[currentWeek]?.some(d => d.isToday && d.state === 'studied') ?? false

  // Ticks earned since Today was last on screen are drawn as they land: the
  // session's concepts one by one, then the card's check, then today's circle.
  const doneNow = useMemo(() => {
    const keys: string[] = []
    const view = session.view
    if (view) {
      for (const step of view.steps) {
        for (const item of step.items) if (item.achieved) keys.push(`${step.kind}:${item.key}`)
      }
      if (view.finished) keys.push('session')
    }
    if (studiedToday) keys.push('week')
    return keys
  }, [session.view, studiedToday])
  const reveal = useDoneReveal(activeKey ? `${user?.id ?? 'guest'}:${activeKey}` : null, today, doneNow)

  // Today's session newly done: once the concepts' ticks have landed, the
  // celebration (confetti, the desk bell and a popup). Once a day and exam,
  // because the `session` key is only new once.
  const [celebrate, setCelebrate] = useState(false)
  const sessionReveal = reveal.get('session')
  useEffect(() => {
    if (sessionReveal === undefined) return
    const id = window.setTimeout(() => setCelebrate(true), revealDelay(sessionReveal) + REVEAL_LAND_MS + 250)
    return () => window.clearTimeout(id)
  }, [sessionReveal])

  // ── Another day in the card ───────────────────────────────────────────────
  const shownDay = pickedDay ?? today
  const otherDay = shownDay !== today
  const dayView = useMemo(() => (otherDay && shownDay > today ? planDayView(plan, shownDay) : null), [otherDay, shownDay, today, plan])
  const selectDay = useCallback((day: string) => {
    if (useConceptPopup.getState().open) closePopup()
    setPickedDay(day === todayISO() ? null : day)
  }, [closePopup])
  const backToToday = useCallback(() => selectDay(todayISO()), [selectDay])
  const openDayConcept = useCallback((name: string) => {
    if (!dayView) return
    const walk: WikiEntryRef[] = sessionWalk(dayView).map(n => ({ kind: 'concept' as const, name: n }))
    const idx = walk.findIndex(r => r.name.toLowerCase() === name.toLowerCase())
    openDashboard(session.conceptRefs, walk, 'study-plan', Math.max(0, idx), { studyPlanLabel: dayTitle(shownDay) })
  }, [dayView, shownDay, session.conceptRefs, openDashboard])

  // ── Read: the readings for the shown day's new concepts ───────────────────
  const dayReadings = useDayReadings(user?.id ?? null, activeKey, activeSyllabus?.fileName ?? null)
  const todayReading = useMemo(() => ({
    rows: dayReadings.rowsFor(learnConcepts(session.view), today),
    onOpen: openReading,
    onRead: (row: Parameters<typeof dayReadings.setRead>[0], read: boolean) => dayReadings.setRead(row, today, read),
  }), [dayReadings, session.view, today])
  const otherDayReading = useMemo(() => ({
    rows: dayReadings.rowsFor(learnConcepts(dayView), shownDay),
    onOpen: openReading,
  }), [dayReadings, dayView, shownDay])

  // ── Days left ─────────────────────────────────────────────────────────────
  const daysLeft = targetDate ? daysBetween(today, targetDate) : null
  const [dateAskFor, setDateAskFor] = useState<string | null>(null)
  useEffect(() => {
    if (exam.loading || !activeKey || targetDate || examProgress[activeKey] === 'completed') return
    setDateAskFor(activeKey)
  }, [exam.loading, activeKey, targetDate, examProgress])
  const examDay = targetDate ? new Date(`${targetDate}T00:00:00`) : null
  const dateLabel = examDay ? examDay.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' }) : null
  const shortDate = examDay ? examDay.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) : null
  // The plan sheet's rows open their step, the sheet closing behind it. Ready by
  // with no exam date asks the date first.
  const openPlanStep = (step: PlanStep, fromSheet = true) => {
    setPlanPanel(null)
    setPlanStepError(null)
    setPlanStep({ step: step === 'ready' && !targetDate ? 'date' : step, fromSheet })
  }
  // A setting chosen: a reader with a plan is asked first (useChangePlan), and
  // the plan step or sheet underneath waits for the answer. Undone, it goes back
  // to where the setting was opened from.
  const changeSetting = async (edit: PlanEdit, fromSheet: boolean) => {
    if (!activeKey) return
    setPlanStepError(null)
    const outcome = await changePlan(activeKey, edit)
    if (outcome === 'failed') {
      setPlanStepError("The date wasn't saved. Check your connection and try again.")
      return
    }
    setPlanStep(null)
    setPlanPanel(outcome === 'kept' && fromSheet ? 'plan' : null)
  }

  // ── Study vacation: the days a paid plan keeps free ───────────────────────
  // Only days before the exam: a day off after it means nothing to the plan.
  const isVacation = useMemo(() => {
    if (!isPro) return () => false
    const test = vacationTester(planConfig)
    return (day: string) => (!targetDate || day < targetDate) && test(day)
  }, [isPro, planConfig, targetDate])
  const vacationToday = isPro && !!plan && isVacation(today) && !studyAnyway

  // ── Analytics (Pro): read above, with the session ─────────────────────────
  const accuracyPct = trends ? accuracyPercent(trends[TILE_SPAN].total) : null
  const weekPct = trends ? accuracyPercent(trends[WEEK_SPAN].total) : null
  // Written answers (Pro, the CAS's written papers): read once Analytics is open.
  const writtenRows = useWrittenGrades(
    isPro && overlay === 'analytics' && hasWrittenFeedback(examLabel) ? examLabel : null,
  )

  // ── What used to ride the plan card ───────────────────────────────────────
  const planConcepts = useMemo(() => planConceptsToday(plan), [plan])
  const quizzesToday = useMemo(
    () => sessions
      .filter(s => s.exam === examLabel && localDayKey(new Date(s.completed_at)) === today)
      .length,
    [sessions, examLabel, today],
  )
  useDailyPlanBonus({
    userId: user?.id ?? null,
    examKey: activeKey,
    examLabel: examLabel ?? null,
    planDone: planConcepts.length > 0 && (session.planCredited || planConcepts.every(c => planDone.has(c.toLowerCase()))),
    quizzesToday,
  })


  const unsupportedActiveExams = useMemo(() => {
    if (exam.syllabi.length === 0) return []
    const covered = new Set(exam.syllabi.map(s => wikiExamIdToProgressKey(s.examId)))
    return Object.entries(examProgress)
      .filter(([key, status]) => status === 'in_progress' && !covered.has(key))
      .map(([key]) => EXAM_ID_TO_TRACK_NAME[key] ?? key)
  }, [exam.syllabi, examProgress])

  // Start: the intro grows out of the card, so note where the card is.
  const startSession = () => {
    startOrigin.current = document.querySelector('[data-testid="today-start"]')?.closest('section')?.getBoundingClientRect() ?? null
    session.start()
  }

  // Started from the podcast: once this exam's session is on the card. The
  // timer lets a switch of exam settle, as each render on the way clears it. A
  // session already finished is left on its card.
  useEffect(() => {
    if (!startFor || activeKey !== startFor || !session.ready || !(session.view || session.empty)) return
    const id = window.setTimeout(() => {
      setStartFor(null)
      if (session.view && !session.view.finished) startSession()
    }, 0)
    return () => window.clearTimeout(id)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [startFor, activeKey, session.ready, session.view, session.empty])

  if (authLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  const isGuest = !user
  const hasExams = exam.exams.length > 0
  // The reader is open on one of the session's concepts: the rest of Today steps back.
  const reading = popupConcept !== null
  const dim = cn('transition-opacity', reading && 'opacity-30')

  // A reader without Pro whose exam is close sees the plan they would follow,
  // in place of the "Pace my plan" row (lib/planPreview.ts).
  const preview = !subscriptionLoading && showsPlanPreview(isPro, daysLeft) && !otherDay
    ? planPreview(computedPlan, today)
    : null
  const previewShown = preview !== null && session.view !== null
  const planPreviewCard = previewShown && preview && examLabel && daysLeft !== null ? (
    <PlanPreviewCard
      preview={preview}
      exam={examLabel}
      daysLeft={daysLeft}
      to={upgradePath('plan')}
      className={cn('mt-2.5', dim)}
    />
  ) : null

  // The daily podcast (Pro), the session card's secondary button: it reads the
  // concepts the card lists, so the two never name different ones.
  const listenConcepts = sessionPlanItems(session.view).map(item => item.key)
  const podcast = PODCAST_ENABLED && isPro && activeSyllabus && activeKey && listenConcepts.length > 0 ? (
    <Suspense fallback={null}>
      <PodcastButton plan={plan} concepts={listenConcepts} examKey={activeKey} examLabel={activeSyllabus.examLabel} />
    </Suspense>
  ) : null

  // The week row lives in the day's card, under its title (the days to pick
  // a plan from); only the empty and loading cards leave it under them.
  const weekRow = (
    <WeekRow weeks={weeks} current={currentWeek} selected={shownDay} onSelect={selectDay} isVacation={isVacation} examDate={targetDate} readyDate={plan?.effectiveReadyDate ?? null} reveal={reveal.get('week')} inside={TODAY_COVER} className={cn('-mx-2.5 -my-1.5', dim)} />
  )
  const weekInCard = !TODAY_COVER && !!(otherDay || vacationToday || session.view)
  // The cover look gives the week a card of its own under the day's card (style guide §14.6).
  const weekOutside = weekInCard
    ? null
    : TODAY_COVER
      ? <div className={cn(TODAY_CARD, 'mt-2.5 px-4 py-3', dim)} data-testid="today-week-card">{weekRow}</div>
      : <div className={cn('pt-4', dim)}>{weekRow}</div>
  const weekForCard = weekInCard ? weekRow : undefined

  const sessionCard = otherDay && dayView ? (
    <SessionCard
      view={dayView}
      onLength={() => {}}
      onStart={() => {}}
      launching={false}
      onConcept={openDayConcept}
      currentConcept={popupConcept ? popupConcept.toLowerCase() : null}
      missedToday={0}
      onFixMissed={() => {}}
      otherDay={{ title: dayTitle(shownDay), onToday: backToToday }}
      reading={otherDayReading}
      week={weekForCard}
    />
  ) : otherDay ? (
    <DayNoteCard
      title={dayTitle(shownDay)}
      note={dayNote(
        shownDay,
        today,
        dayPractice(sessions, examLabel, shownDay, iso => localDayKey(new Date(iso))),
        activeSyllabus?.examLabel ?? 'this exam',
        isPro,
        isVacation(shownDay),
      )}
      onToday={backToToday}
      week={weekForCard}
      upgradeTo={!isPro && !subscriptionLoading && shownDay > today ? upgradePath('plan') : undefined}
    />
  ) : vacationToday ? (
    <VacationTodayCard week={weekForCard} onStudyAnyway={() => setStudyAnyway(true)} onEditPlan={() => setPlanPanel('plan')} />
  ) : session.view ? (
    <SessionCard
      view={session.view}
      onLength={() => setLengthOpen(true)}
      onStart={startSession}
      onWrapUp={session.wrapUp}
      launching={session.launching}
      onConcept={session.openConcept}
      currentConcept={popupConcept ? popupConcept.toLowerCase() : null}
      missedToday={session.missedToday.length}
      onFixMissed={session.fixMissed}
      reading={todayReading}
      reveal={reveal}
      moved={{ concepts: movedToday, planned: todayKeys, onConcept: openSyllabusConcept, current: readingConcept }}
      listen={podcast}
      week={weekForCard}
      pace={!isPro && !subscriptionLoading && !previewShown ? { to: upgradePath('plan'), dateLabel: shortDate } : undefined}
    />
  ) : session.empty ? (
    <section aria-label="Today's session" className={cn(TODAY_CARD, 'flex flex-col gap-3 p-5 lg:rounded-3xl lg:p-7')}>
      <h1 className="text-xl font-bold lg:text-[26px]">Today</h1>
      <p className="text-[17px] leading-normal">You’re done for now. You have no mistakes to fix and nothing to learn or review.</p>
    </section>
  ) : (
    <section aria-label="Today's session" aria-busy="true" className={cn(TODAY_CARD, 'flex min-h-[260px] items-center justify-center p-5 lg:rounded-3xl')}>
      <Loader2 className="h-6 w-6 animate-spin" aria-hidden="true" />
    </section>
  )

  const analyticsTile = !isPro ? (
    <AnalyticsLockedTile to={upgradePath('analytics')} />
  ) : (
    <AnalyticsTile
      onOpen={() => setOverlay('analytics')}
      accuracyPct={weekPct}
      days={WEEK_SPAN}
      peek={trends && answerRows && examLabel ? (
        <Suspense fallback={<span className="h-10" />}>
          <AnalyticsTilePeek trends={trends} rows={answerRows} examLabel={examLabel} questions={examBank} />
        </Suspense>
      ) : undefined}
    />
  )


  // Quiz history (Pro, docs/quiz-history.md): the exam in focus's last 30 days,
  // read only for Pro; a free reader gets one row to Upgrade.
  const historyCard = () => {
    if (subscriptionLoading) return null
    if (!isPro || !user) return <QuizHistoryLockedRow to={upgradePath('history')} />
    if (!examLabel) return null
    return (
      <Suspense fallback={<div className="h-[92px]" />}>
        <QuizHistoryTile userId={user.id} examLabel={examLabel} onOpen={() => openHistory()} />
      </Suspense>
    )
  }

  // When is your exam (lib/examDateAsk.ts): asked above the session while the
  // exam in focus has no date, each day until it has one. Remembered by exam
  // once asked, so saving the date doesn't take the card away before it says
  // what it saved.
  const dateAsk = dateAskFor && dateAskFor === activeKey && activeSyllabus ? (
    <Suspense fallback={null}>
      <ExamDateAsk key={activeKey} page={activeSyllabus} surface="today" className={cn('mb-2.5', dim)} />
    </Suspense>
  ) : null

  // The exam's class with Ami (docs/classes.md): one per exam, on demand, under the podcast.
  // How did the exam go (roadmap L18): asked once an exam date has gone by.
  const examPageFor = (key: string) => exam.exams.find(e => wikiExamIdToProgressKey(e.examId) === key)
  const examNameOf = (key: string) => { const page = examPageFor(key); return page ? examRowName(page) : (EXAM_ID_TO_TRACK_NAME[key] ?? key) }
  // The newest notification not yet read (docs/notifications.md): a change to
  // the app, or Pro extended by hand. Shown until put away or read.
  const notificationNotice = <NotificationNotice className={cn('mb-2.5', TODAY_NOTICE, dim)} />
  const outcomeNotice = (
    <ExamOutcomeNotice
      userId={user?.id ?? null}
      rows={examRows}
      today={today}
      nameOf={examNameOf}
      onMarkPassed={key => saveExamRows([{ exam_id: key, status: 'completed', target_date: null }])}
      onNewDate={key => {
        const page = examPageFor(key)
        if (key !== activeKey && page) exam.select(page.examId)
        openPlanStep('date', false)
      }}
      className={cn('mb-2.5', TODAY_NOTICE, dim)}
    />
  )
  const classRow = CLASSES_ENABLED && canUseClasses({ signedIn: !!user, email: user?.email }, CLASSES_OPEN_TO_ALL) && !subscriptionLoading && activeSyllabus && activeKey ? (
    <Suspense fallback={null}>
      <ClassTodayRow syllabus={activeSyllabus} examKey={activeKey} pro={isPro} className={cn('mt-2.5', dim)} />
    </Suspense>
  ) : null
  // Community's card: only once Community is out of Preview (COMMUNITY_TODAY_CARD).
  const communityRow = COMMUNITY_TODAY_CARD ? (
    <Suspense fallback={null}>
      <CommunityTodayRow className={cn('mt-2.5', dim)} />
    </Suspense>
  ) : null

  return (
    <>
    <div
      className={cn(TODAY_GROUND, TODAY_COVER && FAMILY, 'relative min-h-dvh')}
      style={{ ...(activeKey ? examAccentStyle(activeKey) : undefined), ...(TODAY_COVER ? familyStyle(examCoverHue(activeKey)) : undefined) }}
    >
      {daysLeft !== null && daysLeft >= 0 && (
        <ScrollUpBar title={`${daysLeft} ${daysLeft === 1 ? 'day' : 'days'}`} />
      )}
      <div>
        <div
          className="mx-auto w-full max-w-[460px] px-3 pb-6 pt-3 lg:max-w-[1104px] lg:px-8 lg:pb-14 lg:pt-8"
          style={popupOpen ? { paddingBottom: 'calc(var(--concept-split-height, 50vh) + 1.5rem)' } : undefined}
          data-testid="today"
          data-arrive="cascade"
        >
          {/* The exam showing, and the reader. On a wide screen the rail
              carries both, so this row is the phone's alone. In the cover
              look the row and the days left sit on the exam's cover, which on
              a wide screen is a card over both columns. */}
          {TODAY_COVER && (!wide || exam.loading || (activeSyllabus && activeKey)) ? (
            <Cover
              seed={activeKey ?? 'Today'}
              motif={activeKey ? examCoverMotif(activeKey) : undefined}
              hue={examCoverHue(activeKey)}
              size="short"
              data-testid="today-cover"
              className={cn(PLACE_COVER, 'mb-3.5 gap-[18px] pb-[18px] pt-3 max-lg:-mt-3 lg:mb-8', dim)}
            >
              <PlaceTopRow
                examKey={hasExams && activeSyllabus ? activeKey : null}
                label={activeSyllabus?.examLabel}
                testId="today-exam"
              />
              {!exam.loading && activeSyllabus && activeKey && (
                <DaysLeft cover days={daysLeft} dateLabel={dateLabel} onChangeDate={() => openPlanStep('date', false)} onPlan={plan ? () => setPlanPanel('plan') : undefined} />
              )}
            </Cover>
          ) : (
          <PlaceTopRow
            examKey={hasExams && activeSyllabus ? activeKey : null}
            label={activeSyllabus?.examLabel}
            testId="today-exam"
            className={cn(TOP_ROW_EDGES, 'lg:hidden', dim)}
          />
          )}

          {exam.loading ? (
            <ActiveExamCardLoading />
          ) : !activeSyllabus || !activeKey ? (
            exam.syllabi.length === 0 || unsupportedActiveExams.length > 0 ? (
              <ActiveExamCardEmpty
                onChooseExam={openAddExam}
                unsupportedExams={unsupportedActiveExams}
                loadError={exam.syllabi.length === 0 ? exam.syllabusError : null}
              />
            ) : (
              // No exams yet: the one way on is Add an exam (R11), as on Study Guides.
              <div className="mx-auto w-full max-w-[460px] px-2 pt-2 lg:px-0">
                <AddExamPanel testId="today-add-exam" />
              </div>
            )
          ) : wide ? (
            // Desktop: the session on the left with its concepts listed, where
            // the reader stands on the right.
            <div className="flex items-start gap-10">
              <div className="w-full max-w-[460px] flex-1 basis-[380px]" data-arrive="cascade">
                {notificationNotice}{outcomeNotice}{dateAsk}{sessionCard}{planPreviewCard}
                {weekOutside}
                {classRow}
                {communityRow}
              </div>
              <section aria-label="Where you stand" className={cn('flex min-w-0 flex-[999] basis-[420px] flex-col gap-8 pt-2', dim)} data-arrive="cascade">
                {!TODAY_COVER && <DaysLeft days={daysLeft} dateLabel={dateLabel} onChangeDate={() => openPlanStep('date', false)} onPlan={plan ? () => setPlanPanel('plan') : undefined} />}
                <div className={TODAY_COVER ? undefined : 'border-t border-border pt-7'} data-arrive="cascade">
                  <SyllabusPanel
                    pct={syllabusPct}
                    gain={gain}
                    plan={planPart}
                    objectives={objectives}
                    onConcept={openSyllabusConcept}
                    current={readingConcept}
                    guideTo={syllabusRoute}
                    examLabel={activeSyllabus?.examLabel ?? 'Exam'}
                  />
                </div>
                <div className="border-t border-border pt-7" data-arrive="cascade">
                  {subscriptionLoading ? null : !isPro ? (
                    <AnalyticsLockedPanel to={upgradePath('analytics')} />
                  ) : trends && answerRows && accuracyPct !== null && examLabel ? (
                    <div className="flex flex-col gap-3" data-testid="today-analytics-panel">
                      <div className="flex items-center justify-between gap-4">
                        <h2 className="text-xl font-bold">Your next question</h2>
                        <button
                          type="button"
                          onClick={() => setOverlay('analytics')}
                          aria-haspopup="dialog"
                          aria-label={`Analytics: ${accuracyPct}% accuracy over ${TILE_SPAN} days`}
                          data-testid="today-analytics"
                          className="flex min-h-11 items-center gap-1.5 rounded-lg text-[15px] font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <span className="tabular-nums">{accuracyPct}% right, past {TILE_SPAN} days</span>
                          <span aria-hidden="true">·</span>
                          Analytics
                          <ChevronRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                        </button>
                      </div>
                      <Suspense fallback={<div className="h-[96px]" />}>
                        <AnalyticsPanel
                          rows={answerRows}
                          examLabel={examLabel}
                          syllabus={activeSyllabus}
                          questions={examBank}
                          onConcept={openSyllabusConcept}
                        />
                      </Suspense>
                    </div>
                  ) : (
                    <div className="max-w-[240px]">{analyticsTile}</div>
                  )}
                </div>
                <div className="border-t border-border pt-7" data-arrive="cascade">{historyCard()}</div>
              </section>
            </div>
          ) : (
            // Phone: everything down to Start on the first screen.
            <>
              {!TODAY_COVER && <DaysLeft days={daysLeft} dateLabel={dateLabel} onChangeDate={() => openPlanStep('date', false)} onPlan={plan ? () => setPlanPanel('plan') : undefined} className={cn('px-2 pt-5', dim)} />}
              <div className={TODAY_COVER ? undefined : 'pt-4'} data-arrive="cascade">{notificationNotice}{outcomeNotice}{dateAsk}{sessionCard}{planPreviewCard}</div>
              {weekOutside}
              {classRow}
              {communityRow}
              <div className={cn('mt-2.5 grid grid-cols-2 gap-2.5', dim)} data-arrive="cascade">
                <SyllabusTile onOpen={() => setOverlay('syllabus')} pct={syllabusPct} gain={gain} plan={planPart} />
                {subscriptionLoading ? <span /> : analyticsTile}
              </div>
              <div className={cn('mt-2.5', dim)} data-arrive="cascade">{historyCard()}</div>
            </>
          )}

        </div>
      </div>
    </div>

    <Suspense fallback={null}>
      <ConceptPopup />
    </Suspense>

    {overlay === 'syllabus' && !wide && activeSyllabus && (
      <SyllabusOverlay
        accent={activeKey ? examAccentStyle(activeKey) : undefined}
        pct={syllabusPct}
        gain={gain}
        plan={planPart}
        objectives={objectives}
        onConcept={openSyllabusConcept}
        current={readingConcept}
        examLabel={activeSyllabus.examLabel}
        guideTo={syllabusRoute}
        onClose={() => setOverlay(null)}
      />
    )}
    {overlay === 'days' && isPro && activeKey && examLabel && (
      <Suspense fallback={null}>
        <DaysOverlay
          accent={examAccentStyle(activeKey)}
          trends={trends}
          rows={answerRows}
          examLabel={examLabel}
          examKey={activeKey}
          questions={examBank}
          onClose={() => setOverlay(null)}
        />
      </Suspense>
    )}
    {overlay === 'analytics' && isPro && activeSyllabus && activeKey && examLabel && (
      <Suspense fallback={null}>
        <AnalyticsOverlay
          accent={examAccentStyle(activeKey)}
          trends={trends}
          rows={answerRows}
          examLabel={examLabel}
          examKey={activeKey}
          syllabus={activeSyllabus}
          questions={examBank}
          examRecords={examRecords}
          writtenRows={writtenRows}
          onConcept={openSyllabusConcept}
          onClose={() => setOverlay(null)}
        />
      </Suspense>
    )}
    {overlay === 'history' && isPro && user && (
      <Suspense fallback={null}>
        <QuizHistoryOverlay
          entryId={historyEntry}
          accent={activeKey ? examAccentStyle(activeKey) : undefined}
          onClose={() => { setOverlay(null); setHistoryEntry(null) }}
        />
      </Suspense>
    )}
    {celebrate && !addingExam && session.view?.finished && (
      <SessionCelebration
        view={session.view}
        missed={session.missedToday.length}
        onClose={() => setCelebrate(false)}
        onFixMissed={session.fixMissed}
      />
    )}
    {lengthOpen && (
      <SessionLengthSheet
        choice={session.choice}
        options={session.options}
        onPick={session.setMinutes}
        onClose={() => setLengthOpen(false)}
      />
    )}
    {!askingPlan && planStep && activeSyllabus && activeKey && (
      <PlanStepSheet
        step={planStep.step}
        exam={{ examId: activeSyllabus.examId, key: activeKey, name: activeSyllabus.examLabel }}
        examDate={targetDate}
        config={planConfig}
        error={planStepError}
        onBack={planStep.fromSheet ? () => { setPlanStep(null); setPlanPanel('plan') } : undefined}
        onClose={() => setPlanStep(null)}
        onExamDate={examDate => changeSetting({ examDate }, planStep.fromSheet)}
        onReadyDate={date => void changeSetting({ config: { targetReadyDate: date } }, planStep.fromSheet)}
        onOrder={order => void changeSetting({ config: { targetStrengthLevel: order } }, planStep.fromSheet)}
      />
    )}
    {!askingPlan && planPanel === 'plan' && activeSyllabus && (
      <PlanSheet
        examLabel={activeSyllabus.examLabel}
        config={planConfig}
        examDate={targetDate}
        readyDate={computedPlan?.effectiveReadyDate ?? null}
        today={today}
        onCalendar={plan ? () => setPlanPanel('calendar') : undefined}
        onExamDate={() => openPlanStep('date')}
        onReadyDate={() => openPlanStep('ready')}
        onOrder={() => openPlanStep('order')}
        onVacation={() => setPlanPanel('vacation')}
        onRefresh={() => { setRefreshedFrom(computedPlan); regeneratePlan(); setPlanPanel('refresh') }}
        onClose={() => setPlanPanel(null)}
      />
    )}
    {planPanel === 'calendar' && plan && activeSyllabus && activeKey && (
      <PlanCalendarSheet
        plan={plan}
        examDate={targetDate}
        examKey={activeKey}
        examName={activeSyllabus.examLabel}
        conceptRefs={session.conceptRefs}
        onBack={() => { closePopup(); setPlanPanel('plan') }}
        onClose={() => { closePopup(); setPlanPanel(null) }}
      />
    )}
    {planPanel === 'refresh' && activeSyllabus && activeKey && (
      <PlanRefreshSheet
        plan={!planLoading && computedPlan && computedPlan !== refreshedFrom ? computedPlan : null}
        examDate={targetDate}
        examKey={activeKey}
        examName={activeSyllabus.examLabel}
        conceptRefs={session.conceptRefs}
        onDone={() => { closePopup(); setPlanPanel(null) }}
      />
    )}
    {!askingPlan && planPanel === 'vacation' && (
      <VacationSheet
        config={planConfig}
        today={today}
        lastDay={targetDate ?? addDays(today, 365)}
        onSave={next => void changeSetting({ config: next }, true)}
        onClose={() => setPlanPanel('plan')}
      />
    )}
    {session.intro && (
      <Suspense fallback={null}>
        <SessionIntro
          plan={session.intro}
          minutes={session.introMinutes}
          origin={startOrigin.current}
          onDone={session.finishIntro}
        />
      </Suspense>
    )}
    {!isGuest && DAILY_PLAN_EMAIL_ENABLED && remindersOpen && (
      <Suspense fallback={null}>
        <DailyEmailSheet
          email={user?.email ?? ''}
          isPro={isPro}
          subscriptionLoading={subscriptionLoading}
          onClose={() => setRemindersOpen(false)}
        />
      </Suspense>
    )}
    </>
  )
}

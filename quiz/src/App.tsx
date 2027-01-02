import { Suspense, Component, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode, type ErrorInfo } from 'react'
import { Routes, Route, Link, Navigate, useNavigate, useLocation, useParams } from 'react-router-dom'
import { usePageTracking } from '@/hooks/usePageTracking'
import { useConceptPopup } from '@/hooks/useConceptPopup'
import { usePageHead } from '@/hooks/usePageHead'
import { NOT_FOUND_HEAD } from '@/lib/seoHead'
import { PageLoading } from '@/components/LoadingMark'
import type { Session } from '@supabase/supabase-js'
import PracticeHome from '@/pages/PracticeHome'
import Auth from '@/pages/Auth'
import AuthCallback from '@/pages/AuthCallback'
import { PlaceBar, PlaceHeader, PlaceRail } from '@/components/nav/Places'
import SoundEffects from '@/components/SoundEffects'
import MathFocus from '@/components/MathFocus'
import OverlayExit from '@/components/OverlayExit'
import OverlaySound from '@/components/OverlaySound'
import LoadingSound from '@/components/LoadingSound'
import { Soundtrack } from '@/components/Soundtrack'
import { GuideVoice } from '@/components/GuideVoice'
import NewDaySound from '@/components/NewDaySound'
import PickSlide from '@/components/PickSlide'
import ArriveIn from '@/components/ArriveIn'
import SwipeNav from '@/components/SwipeNav'
import PaperRouter from '@/components/PaperRouter'
import ImageFocus from '@/components/ImageFocus'
import PdfReaderHost from '@/components/PdfReaderHost'
import { ConceptPopupHost } from '@/components/ConceptPopupHost'
import { ExamSwitcherHost } from '@/components/switcher/ExamSwitcherHost'
import { PlanChangeHost } from '@/components/switcher/PlanChangeHost'
import { CreditCheckerHost } from '@/components/credits/CreditCheckerHost'
import { YourPathHost } from '@/components/credits/YourPathHost'
import { FeedbackHost } from '@/components/feedback/FeedbackHost'
import { ClipHost } from '@/components/clip/ClipHost'
import { PracticeOverlayHost } from '@/components/practice/PracticeOverlayHost'
import FlashcardSync from '@/components/FlashcardSync'
import { StickerSync } from '@/components/stickers/StickerSync'
import { NotificationSync } from '@/components/NotificationSync'
import { QuizSessionSync } from '@/components/QuizSessionSync'
import { StickerToast } from '@/components/stickers/StickerToast'
import AnalyticsTracker from '@/components/AnalyticsTracker'
import Toast from '@/components/Toast'
import { ResumeDock } from '@/components/ResumeDock'
import { TutorHost } from '@/components/tutor/TutorHost'
import { AuthProvider } from '@/contexts/AuthContext'
import { ExamProgressProvider } from '@/contexts/ExamProgressContext'
import { PlanTint } from '@/components/PlanTint'
import { useAuth } from '@/hooks/useAuth'
import { ProCelebration } from '@/components/ProCelebration'
import { BannerUnlockHost } from '@/components/BannerUnlock'
import { AwardWatcher } from '@/components/AwardWatcher'
import { useProjectsAccess } from '@/hooks/useProjectsAccess'
import { useToolsAccess } from '@/hooks/useToolsAccess'
import { useWorkflowsAccess } from '@/hooks/useWorkflowsAccess'
import { useCommunityAccess } from '@/hooks/useCommunityAccess'
import { COMMUNITY_ENABLED, JOBS_ENABLED, RESEARCH_TAB_ENABLED, RESUME_ENABLED, TEAM_PROJECTS_ENABLED, TOOLS_ENABLED, TOUR_ENABLED } from '@/lib/featureFlags'
import { drawsOwnTopRow } from '@/lib/places'
import { SEARCH_PATH, searchUnder } from '@/lib/searchContext'
import { growFrom, searchButtonBox } from '@/lib/searchGrow'
import { upgradeUnder } from '@/lib/upgradeOver'
import { usePageLocation } from '@/hooks/usePageLocation'
import { UpgradeOverlay } from '@/components/UpgradeOverlay'
import { openPageSearch } from '@/stores/pageSearch'
import { useHeaderSearch } from '@/components/nav/HeaderSearch'
import { useBodyScrollLock } from '@/hooks/useBodyScrollLock'
import { captureError } from '@/lib/errorMonitoring'
import { lazyRoute, retryFailedChunks } from '@/lib/lazyRoute'
import { buttonVariants } from '@/components/ui/buttonVariants'
import { RotateCw } from 'lucide-react'
import { msSinceSound, playSound } from '@/lib/soundEngine'

// Each lazy page is a `lazyRoute`, which hands back its preloader beside the
// component. `React.lazy` alone suspends on a page's first render even when
// its chunk is already here, and a page change drawn as a view transition
// would capture that frame's spinner (see lib/lazyRoute.ts).
const { Component: Research, preload: loadResearch } = lazyRoute(() => import('@/pages/Research'))
// Data Sources (`pages/DataSources`) — the published tables, the Assumptions
// Bank, and (Preview) the publishers and their documents. Lazy: its catalogue
// and the tools engine are for the readers who open it.
const { Component: DataSources, preload: loadDataSources } = lazyRoute(() => import('@/pages/DataSources'))
// The Projects tab — the PCPA project simulator (docs/pcpa-project.md). Lazy:
// its editor, its spreadsheet and its data generator are for the candidates
// who open it.
const { Component: Project, preload: loadProject } = lazyRoute(() => import('@/pages/Project'))
// Apply's home (docs/redesign-spec.md §7c): the way into Projects, Tools and
// Workflows. Lazy: it reads the tools' registry and the briefs.
const { Component: Apply, preload: loadApply } = lazyRoute(() => import('@/pages/Apply'))
// Jobs, a card of Apply (lib/jobs.ts): the places actuaries find work.
const { Component: Jobs, preload: loadJobs } = lazyRoute(() => import('@/pages/Jobs'))
// The resume builder, a row of Jobs (lib/resume.ts).
const { Component: Resume, preload: loadResume } = lazyRoute(() => import('@/pages/Resume'))
// Team projects (docs/team-projects.md): a cohort's page and its projects, one chunk.
const { Component: Team, preload: loadTeam } = lazyRoute(() => import('@/pages/Team'))
// The Quiz screen, opened from Practice's Quiz card: out of first paint since Practice's home is `/`.
const { Component: Landing, preload: loadQuizScreen } = lazyRoute(() => import('@/pages/Landing'))
// Quiz Battle (docs/quiz-battle.md) — a game two players open on purpose, so
// its engine, its sessions and its screens wait for the click.
const { Component: Battle, preload: loadBattle } = lazyRoute(() => import('@/pages/Battle'))
// The Store (docs/store.md) — real products, bought from their sellers. Lazy:
// its catalogue, its textbook shelf and its drawings are for the readers who
// open it.
const { Component: Store, preload: loadStore } = lazyRoute(() => import('@/pages/Store'))
// Actuarial Tools (docs/actuarial-tools.md) — calculators, each one card. Lazy:
// the engine and its grids are for the readers who open a tool.
const { Component: Tools, preload: loadTools } = lazyRoute(() => import('@/pages/Tools'))
// Analytics, the screen Today's tile opens (docs/redesign-spec.md §4.5). Lazy:
// the answer history and its charts are for the readers who open it.
// The redesign's visual base on one page (style guide §13). Development only:
// `import.meta.env.DEV` is a build-time constant, so a production build drops
// the import and the chunk with it.
const DesignBase = import.meta.env.DEV ? lazyRoute(() => import('@/pages/DesignBase')).Component : null
// Community (docs/community.md) — forums, events and places, by topic. Lazy,
// and approved accounts only (lib/community/access.ts).
const { Component: Community, preload: loadCommunity } = lazyRoute(() => import('@/pages/Community'))
// Community's moderator screen (docs/community-content-policy.md §2): its own chunk.
const { Component: CommunityModerate } = lazyRoute(() => import('@/pages/CommunityModerate'))
// Workflows (docs/workflows.md) — sources, data, tools and concepts as a
// list of steps, opened from a library of the reader's workflows. Its own chunk.
const { Component: WorkflowBuilder, preload: loadWorkflowBuilder } = lazyRoute(() => import('@/pages/WorkflowBuilder'))
// Concept Craft (docs/concept-craft.md) — a topic's concepts on a board, and
// how they connect. Lazy: its graph, its physics and the wiki bundle it reads
// the graph from are for the readers who open it.
const { Component: Craft, preload: loadCraft } = lazyRoute(() => import('@/pages/Craft'))
// A class, taught by Ami (docs/classes.md) — opened from an objective on an
// exam page, Pro only, and a session screen of its own: lazy.
const { Component: ClassPage, preload: loadClass } = lazyRoute(() => import('@/pages/Class'))
// Settings, Search, the Gem Shop and the Upgrade page — opened on purpose,
// never the first screen, so they wait for the click (first-paint budget, E3).
const { Component: GemShop, preload: loadGemShop } = lazyRoute(() => import('@/pages/GemShop'))
const { Component: Settings, preload: loadSettings } = lazyRoute(() => import('@/pages/Settings'))
// You (docs/redesign-spec.md §7b): the profile and the league. Settings is its third screen.
const { Component: You, preload: loadYou } = lazyRoute(() => import('@/pages/You'))
const { Component: League, preload: loadLeague } = lazyRoute(() => import('@/pages/League'))
const { Component: Stickers, preload: loadStickers } = lazyRoute(() => import('@/pages/Stickers'))
const { Component: Notifications, preload: loadNotifications } = lazyRoute(() => import('@/pages/Notifications'))
const { Component: Updates, preload: loadUpdates } = lazyRoute(() => import('@/pages/Updates'))
const { Component: About, preload: loadAbout } = lazyRoute(() => import('@/pages/About'))
// Reader reports (docs/verification.md): the reader's own, and an admin's inbox.
const { Component: YourReports, preload: loadYourReports } = lazyRoute(() => import('@/pages/YourReports'))
const { Component: ReportInbox, preload: loadReportInbox } = lazyRoute(() => import('@/pages/ReportInbox'))
const { Component: Search, preload: loadSearch } = lazyRoute(() => import('@/pages/Search'))
const { Component: Flashcards, preload: loadFlashcards } = lazyRoute(() => import('@/pages/Flashcards'))
const { Component: Games, preload: loadGames } = lazyRoute(() => import('@/pages/Games'))
const { Component: PastPapers, preload: loadPastPapers } = lazyRoute(() => import('@/pages/PastPapers'))
// Sprints (docs/sprints.md): the skills and their times, and one sprint with its results.
const { Component: Sprints, preload: loadSprintsScreen } = lazyRoute(() => import('@/pages/Sprints'))
const { Component: Sprint, preload: loadSprint } = lazyRoute(() => import('@/pages/Sprint'))
// Quiz history (Pro, docs/quiz-history.md): the list, and one quiz's results read back.
const { Component: QuizHistory, preload: loadQuizHistory } = lazyRoute(() => import('@/pages/QuizHistory'))
const { Component: QuizHistoryResult } = lazyRoute(() => import('@/pages/QuizHistoryResult'))
const { Component: Upgrade, preload: loadUpgrade } = lazyRoute(() => import('@/pages/Upgrade'))
// The onboarding tour is parked (TOUR_ENABLED is off): lazy, so a parked
// feature costs first paint nothing.
const { Component: OnboardingTour } = lazyRoute(() => import('@/components/OnboardingTour'))

const { Component: WikiLayout, preload: loadWikiLayout } = lazyRoute(() => import('@/components/wiki/WikiLayout'))
const { Component: WikiHome, preload: loadWikiHome } = lazyRoute(() => import('@/pages/wiki/WikiHome'))
const { Component: WikiExam, preload: loadWikiExam } = lazyRoute(() => import('@/pages/wiki/WikiExam'))
const { Component: WikiConcept, preload: loadWikiConcept } = lazyRoute(() => import('@/pages/wiki/WikiConcept'))
const { Component: WikiResource, preload: loadWikiResource } = lazyRoute(() => import('@/pages/wiki/WikiResource'))
const { Component: WikiResources, preload: loadWikiResources } = lazyRoute(() => import('@/pages/wiki/WikiResources'))
const { Component: KnowledgeGraph, preload: loadKnowledgeGraph } = lazyRoute(() => import('@/pages/wiki/KnowledgeGraph'))
const { Component: FormulaSheet, preload: loadFormulaSheet } = lazyRoute(() => import('@/pages/wiki/FormulaSheet'))
const { Component: WikiQuestion, preload: loadWikiQuestion } = lazyRoute(() => import('@/pages/wiki/WikiQuestion'))
// Today, the question screen and the results: each carries the markdown and
// math renderer (react-markdown, KaTeX) and the concept reader, which together
// were most of the first-paint bundle. Lazy, so every other page starts without
// them; the page a reader lands on is fetched beside the session (`main.tsx`),
// and the rest are warmed once the app is idle (`WarmCoreRoutes`).
const { Component: Dashboard, preload: loadDashboard } = lazyRoute(() => import('@/pages/Dashboard'))
const { Component: Quiz, preload: loadQuiz } = lazyRoute(() => import('@/pages/Quiz'))
const { Component: Review, preload: loadReview } = lazyRoute(() => import('@/pages/Review'))

/**
 * Warm the chunks a path needs before navigating to it, or null when it needs
 * none. `PaperRouter` waits on this: a view transition snapshots the page as
 * soon as the route has rendered, so flushing straight into a lazy route would
 * slide its Suspense spinner in instead of the page. Returning null is the
 * common case — every eagerly imported page.
 */
export function preloadRoute(path: string): Promise<unknown> | null {
  const route = path.split('?')[0].split('#')[0]
  if (route === '/dashboard' || route.startsWith('/dashboard/')) return loadDashboard()
  if (route === '/quiz') return loadQuiz()
  if (route === '/review') return loadReview()
  if (route === '/research' || route.startsWith('/research/')) return loadResearch()
  if (TOOLS_ENABLED && (route === '/workflows' || route.startsWith('/workflows/'))) return loadWorkflowBuilder()
  if (TOOLS_ENABLED && (route === '/data-sources' || route.startsWith('/data-sources/'))) return loadDataSources()
  if (route === '/apply') return loadApply()
  if (JOBS_ENABLED && route === '/apply/jobs') return loadJobs()
  if (RESUME_ENABLED && route === '/apply/jobs/resume') return loadResume()
  if (TEAM_PROJECTS_ENABLED && route.startsWith('/apply/team')) return loadTeam()
  if (route === '/practice/quiz') return loadQuizScreen()
  if (route === '/project' || route.startsWith('/project/')) return loadProject()
  if (route === '/battle') return loadBattle()
  if (route === '/craft' || route.startsWith('/craft/')) return loadCraft()
  if (route.startsWith('/class/')) return loadClass()
  if (route === '/store') return loadStore()
  if (route === '/store/gems') return loadGemShop()
  if (route === '/upgrade') return loadUpgrade()
  if (route === '/settings') return loadSettings()
  if (route === '/you') return loadYou()
  if (route === '/you/league') return loadLeague()
  if (route === '/you/stickers') return loadStickers()
  if (route === '/you/notifications') return loadNotifications()
  if (route === '/updates' || route.startsWith('/updates/')) return loadUpdates()
  if (route === '/you/about' || route.startsWith('/you/about/')) return loadAbout()
  if (route === '/you/reports') return loadYourReports()
  if (route.startsWith('/you/reports/inbox')) return loadReportInbox()
  if (route === '/search') return loadSearch()
  if (route === '/papers') return loadPastPapers()
  if (route === '/practice/history') return loadQuizHistory()
  if (route === '/practice/sprints') return loadSprintsScreen()
  if (route === '/sprint') return loadSprint()
  if (route === '/flashcards') return loadFlashcards()
  if (route === '/games') return loadGames()
  if (COMMUNITY_ENABLED && (route === '/community' || route.startsWith('/community/'))) return loadCommunity()
  if (TOOLS_ENABLED && (route === '/tools' || route.startsWith('/tools/'))) return loadTools()
  if (route === '/wiki') return Promise.all([loadWikiLayout(), loadWikiHome()])
  if (route === '/wiki/resources') return Promise.all([loadWikiLayout(), loadWikiResources()])
  if (route === '/wiki/graph') return loadKnowledgeGraph()
  if (route.startsWith('/wiki/exam/')) return Promise.all([loadWikiLayout(), loadWikiExam()])
  if (route.startsWith('/wiki/formulas/')) return loadFormulaSheet()
  if (route.startsWith('/wiki/concept/')) return Promise.all([loadWikiLayout(), loadWikiConcept()])
  if (route.startsWith('/wiki/resource/')) return Promise.all([loadWikiLayout(), loadWikiResource()])
  if (route.startsWith('/wiki/question/')) return Promise.all([loadWikiLayout(), loadWikiQuestion()])
  return null
}

/**
 * Fetch the chunks most readers open next once the app is idle, so the first
 * move to them is drawn at once instead of holding the old page on screen
 * while one downloads: Today, the question screen and its results, and Study
 * Guides (whose chunk carries the whole wiki bundle, the slowest route to open
 * cold). One at a time, so they never compete with what the page itself is
 * fetching. Skipped for a reader who has asked the browser to save data, or on
 * a 2G connection.
 */
const WARM_PATHS = ['/dashboard', '/quiz', '/review', '/wiki']

function WarmCoreRoutes() {
  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection
    // On a very slow line the downloads would compete with the reader's next tap.
    if (connection?.saveData || /2g/.test(connection?.effectiveType ?? '')) return
    let cancelled = false
    const warm = async () => {
      for (const path of WARM_PATHS) {
        if (cancelled) return
        // A failed fetch is tried again on the click.
        await preloadRoute(path)?.catch(() => undefined)
      }
    }
    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(() => { void warm() }, { timeout: 5000 })
      return () => { cancelled = true; window.cancelIdleCallback(id) }
    }
    const timer = window.setTimeout(() => { void warm() }, 3000)
    return () => { cancelled = true; window.clearTimeout(timer) }
  }, [])
  return null
}

function WikiFallback() {
  return <PageLoading />
}

interface ErrorBoundaryState { error: Error | null }

interface ErrorBoundaryProps {
  children: ReactNode
  // When provided, this is rendered instead of the full-page crash screen. Used
  // for app-level portals that live outside a route
  // boundary — a crash there would otherwise unmount the whole tree and leave a
  // blank screen. `null` degrades gracefully by simply removing the failed UI.
  fallback?: ReactNode
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    captureError(error, { source: 'error-boundary', fatal: true, componentStack: info.componentStack ?? undefined })
  }

  render() {
    if (this.state.error) {
      if (this.props.fallback !== undefined) return this.props.fallback
      return <CrashScreen error={this.state.error} onRetry={() => { retryFailedChunks(); this.setState({ error: null }) }} />
    }
    return this.props.children
  }
}

/**
 * The page an ErrorBoundary draws when what it wraps crashes. Nearly every crash
 * a reader meets is cured by reloading (most often a page chunk from a build
 * that has since been replaced), so Refresh is the one solid button. The error
 * itself is folded away for anyone reporting it.
 */
function CrashScreen({ error, onRetry }: { error: Error; onRetry: () => void }) {
  return (
    <div className="container max-w-md mx-auto px-4 py-20 text-center">
      <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-muted">
        <RotateCw className="h-6 w-6 text-muted-foreground" aria-hidden="true" />
      </div>
      <h1 className="text-xl font-semibold">This page didn't load</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Something went wrong on our end. Refreshing the page usually fixes it.
      </p>
      <div className="mt-6 flex flex-col items-center gap-2 sm:flex-row sm:justify-center">
        <button
          type="button"
          onClick={() => window.location.reload()}
          className={buttonVariants({ variant: 'default' })}
        >
          <RotateCw className="mr-2 h-4 w-4" aria-hidden="true" />
          Refresh
        </button>
        <button type="button" onClick={onRetry} className={buttonVariants({ variant: 'ghost' })}>
          Try again
        </button>
        <a href="/" className={buttonVariants({ variant: 'ghost' })}>
          Go home
        </a>
      </div>
      <details className="mt-10 text-left">
        <summary className="cursor-pointer text-center text-xs text-muted-foreground">Error details</summary>
        <pre className="mt-3 max-h-64 overflow-auto whitespace-pre-wrap break-all rounded-lg bg-muted p-4 text-xs">
          {error.message}
          {'\n\n'}
          {error.stack}
        </pre>
      </details>
    </div>
  )
}

function NotFound() {
  usePageHead(NOT_FOUND_HEAD)
  return (
    <div className="container max-w-md mx-auto px-4 py-16 text-center space-y-4">
      <h1 className="text-hero font-bold leading-none">404</h1>
      <p className="text-body">Page not found</p>
      <Link to="/" className="inline-flex h-11 items-center rounded-full border-[1.5px] border-foreground px-5 text-subhead font-semibold hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        ← Back to Home
      </Link>
    </div>
  )
}

// The quiz page is keyed by its address: a launch made while a quiz is open
// (a concept's Practice in the reader over a question) lands on /quiz again,
// and without the key the page would stay mounted over the old session and
// start nothing. The page never rewrites its own query, so the key changes
// only when another quiz is asked for.
function QuizRoute() {
  const { search } = useLocation()
  return <Quiz key={search} />
}

function PageTracker() {
  usePageTracking()
  // A concept opened over one page doesn't follow the reader to the next.
  // The search laid over a page hasn't left it.
  const { pathname } = useShownLocation()
  useEffect(() => { useConceptPopup.getState().closeIfLeft(pathname) }, [pathname])
  return null
}

/**
 * The location the page is drawn from: the address, or, while the search
 * (lib/searchContext.ts) or Upgrade (lib/upgradeOver.ts) is laid over a page,
 * the page under it. The search can be opened over Upgrade, so both are looked
 * under.
 */
function useShownLocation() {
  const location = usePageLocation()
  return useMemo(() => {
    const searched = searchUnder(location)
    if (!searched) return location
    return { ...location, ...searched, ...upgradeUnder(searched) }
  }, [location])
}

/** The routes, drawn from the page shown, with the search or Upgrade laid over it when it is open there. */
function ShownRoutes({ children }: { children: ReactNode }) {
  const location = useLocation()
  const shown = useShownLocation()
  return (
    <>
      <Routes location={shown}>{children}</Routes>
      {searchUnder(location) && <SearchOverlay />}
      {upgradeUnder(location) && (
        // A chunk that fails to load leaves nothing over the page, so the
        // reader is sent to Upgrade as a page, which can say so and try again.
        <ErrorBoundary fallback={<Navigate to={`${location.pathname}${location.search}`} replace />}>
          <Suspense fallback={null}><UpgradeOverlay Upgrade={Upgrade} /></Suspense>
        </ErrorBoundary>
      )}
    </>
  )
}

/**
 * The search, over the page it was opened on. Back, or its own back arrow, lifts
 * it off. On a phone it grows out of the magnifier in that page's top row
 * (lib/searchGrow.ts), and goes back into it.
 */
function SearchOverlay() {
  const [button] = useState(searchButtonBox)
  useBodyScrollLock(true)
  // A card catalogue's drawer: slid out as the search opens, pushed home as it
  // is lifted off. In place of the overlay observer's open and close.
  useEffect(() => {
    playSound('searchDrawer')
    // A result opened from it has its own cue (`resultPull`) and the page move's.
    return () => { if (msSinceSound('resultPull') > 600) playSound('loaded') }
  }, [])
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search"
      data-overlay-sound="none"
      data-testid="search-overlay"
      // Landed: a row that turns up later (another tab's) doesn't rise by itself.
      onAnimationEnd={e => { if (e.target === e.currentTarget) e.currentTarget.removeAttribute('data-grow') }}
      className={`${button ? 'search-over' : 'paper-scrim'} fixed inset-0 z-[60] overflow-y-auto overscroll-contain bg-ground lg:left-[var(--sidebar-width)]`}
    >
      <Suspense fallback={null}>
        <Search />
        {button && <SearchSheet button={button} />}
      </Suspense>
    </div>
  )
}

/**
 * The sheet the results rise on. It starts the search growing once the field is
 * there to be measured, before either is first painted, and finds the overlay
 * from its own node: the overlay's ref isn't set yet when its children mount.
 */
function SearchSheet({ button }: { button: DOMRect }) {
  const ref = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const overlay = ref.current?.closest<HTMLElement>('.search-over')
    const field = overlay?.querySelector('.search-field')
    if (!overlay || !field) return
    for (const [name, value] of Object.entries(growFrom(button, field.getBoundingClientRect()))) {
      overlay.style.setProperty(name, value)
    }
    overlay.dataset.grow = ''
  }, [button])
  return <div ref={ref} className="search-sheet" aria-hidden="true" />
}

function GlobalKeyHandler() {
  const navigate = useNavigate()
  const header = useHeaderSearch()
  const headerRef = useRef(header)
  headerRef.current = header
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        const target = e.target as HTMLElement | null
        // An answer being written, or a grid with keys of its own, keeps the key.
        if (target && (target.tagName === 'TEXTAREA' || target.isContentEditable || target.closest('[data-own-keys]'))) return
        // The search answers it itself, by going to its field (pages/Search.tsx).
        if (window.location.pathname === SEARCH_PATH) return
        e.preventDefault()
        // A page that searches its own list (the Resources shelf) opens its field.
        if (openPageSearch()) return
        // Opened over the page it was pressed on, which orders what it finds.
        navigate(headerRef.current.to, { state: headerRef.current.state })
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [navigate])
  return null
}

// Below lg every page opens on one top row. A page that draws its own (Today,
// Practice, a search bar, a back arrow) is left to it; every other page gets
// the app's, the exam in focus and the profile button. Which is which is
// `lib/places.ts`. The padding at the foot keeps the page clear of the phone's
// place bar (`--place-bar-height`, 0 where the bar isn't drawn).
function Main({ children }: { children: ReactNode }) {
  const { pathname } = useShownLocation()
  return (
    <main id="main-content" tabIndex={-1} className="flex-1 min-w-0 max-lg:overflow-x-clip pb-[var(--place-bar-height,0px)] focus:outline-none">
      {!drawsOwnTopRow(pathname) && <PlaceHeader />}
      {children}
    </main>
  )
}

function RequireAuth({ children }: { children: ReactNode }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/auth" replace />
  return <>{children}</>
}


/**
 * Data Sources: in Preview with Tools, for the accounts `lib/toolsAccess.ts` approves
 * (the hook folds in the Tools flag); anyone else lands on Apply.
 */
function DataSourcesRoute() {
  const allowed = useToolsAccess()
  if (!allowed) return <Navigate to="/apply" replace />
  return (
    <ErrorBoundary>
      <Suspense fallback={<WikiFallback />}>
        <DataSources />
      </Suspense>
    </ErrorBoundary>
  )
}

/**
 * The old Cowork addresses, kept so a saved link still lands: the publishers
 * and documents moved to Data Sources, a publisher's page with them, and the
 * workflows to `/workflows`.
 */
function CoworkRedirect() {
  const { tab, id } = useParams()
  const to =
    tab === 'sources' && id ? `/data-sources/${id}`
    : tab === 'resources' ? '/data-sources?type=document'
    : tab === 'workflows' || tab === 'deliverables' ? '/workflows'
    : '/data-sources'
  return <Navigate to={to} replace />
}

function BattleRoute() {
  return (
    <ErrorBoundary>
      <Suspense fallback={<WikiFallback />}>
        <Battle />
      </Suspense>
    </ErrorBoundary>
  )
}

function CraftRoute() {
  return (
    <ErrorBoundary>
      <Suspense fallback={<WikiFallback />}>
        <Craft />
      </Suspense>
    </ErrorBoundary>
  )
}

function ClassRoute() {
  return (
    <ErrorBoundary>
      <Suspense fallback={<WikiFallback />}>
        <ClassPage />
      </Suspense>
    </ErrorBoundary>
  )
}

function StoreRoute() {
  return (
    <ErrorBoundary>
      <Suspense fallback={<WikiFallback />}>
        <Store />
      </Suspense>
    </ErrorBoundary>
  )
}

function CommunityRoute({ moderate = false }: { moderate?: boolean }) {
  const allowed = useCommunityAccess()
  if (!allowed) return <Navigate to="/dashboard" replace />
  return (
    <ErrorBoundary>
      <Suspense fallback={<WikiFallback />}>
        {moderate ? <CommunityModerate /> : <Community />}
      </Suspense>
    </ErrorBoundary>
  )
}

function ToolsRoute() {
  const allowed = useToolsAccess()
  if (!allowed) return <Navigate to="/apply" replace />
  return (
    <ErrorBoundary>
      <Suspense fallback={<WikiFallback />}>
        <Tools />
      </Suspense>
    </ErrorBoundary>
  )
}

/**
 * Workflows — in Preview, for the accounts `lib/workflowsAccess.ts` approves
 * (the hook also folds in the Cowork and Tools flags); anyone else lands on
 * the dashboard, as if the route didn't exist.
 */
function WorkflowRoute() {
  const allowed = useWorkflowsAccess()
  if (!allowed) return <Navigate to="/dashboard" replace />
  return (
    <ErrorBoundary>
      <Suspense fallback={<WikiFallback />}>
        <WorkflowBuilder />
      </Suspense>
    </ErrorBoundary>
  )
}

// Community Projects share the Projects rule (lib/projectsAccess.ts): anyone
// else, cohort member or not, is sent back to Apply.
function TeamRoute() {
  const allowed = useProjectsAccess()
  if (!allowed) return <Navigate to="/apply" replace />
  return <ErrorBoundary><Suspense fallback={<WikiFallback />}><Team /></Suspense></ErrorBoundary>
}

function ProjectRoute() {
  const allowed = useProjectsAccess()
  if (!allowed) return <Navigate to="/apply" replace />
  return (
    <ErrorBoundary>
      <Suspense fallback={<WikiFallback />}>
        <Project />
      </Suspense>
    </ErrorBoundary>
  )
}

export default function App({ initialSession }: { initialSession: Session | null }) {
  return (
    // Every change of page slides like paper on a desk rather than cutting —
    // see components/PaperRouter.tsx and lib/viewTransition.ts.
    <PaperRouter preload={preloadRoute}>
      <PageTracker />
      <WarmCoreRoutes />
      <SoundEffects />
      <OverlaySound />
      <LoadingSound />
      <Soundtrack />
      <GuideVoice />
      <NewDaySound />
      <OverlayExit />
      <PickSlide />
      <ArriveIn />
      <AuthProvider initialSession={initialSession}>
        <FlashcardSync />
        <StickerSync />
        <NotificationSync />
        <QuizSessionSync />
        <ExamProgressProvider>
          <AnalyticsTracker />
          <GlobalKeyHandler />
          {/* The first tab stop: past the navigation to the page. */}
          <a
            href="#main-content"
            onClick={e => {
              // Move focus without writing a hash into the address.
              e.preventDefault()
              document.getElementById('main-content')?.focus()
            }}
            className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[1000] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
          >
            Skip to content
          </a>
          <div className="min-h-[100dvh] bg-ground text-foreground flex">
            <PlaceRail />
            <Main>
              <ShownRoutes>
                <Route path="/" element={<PracticeHome />} />
                <Route path="/practice/quiz" element={<ErrorBoundary><Suspense fallback={<WikiFallback />}><Landing /></Suspense></ErrorBoundary>} />
                <Route path="/auth" element={<Auth />} />
                <Route path="/auth/callback" element={<AuthCallback />} />
                <Route path="/quiz" element={<ErrorBoundary><Suspense fallback={<WikiFallback />}><QuizRoute /></Suspense></ErrorBoundary>} />
                <Route path="/games" element={<Games />} />
                <Route path="/battle" element={<BattleRoute />} />
                {/* Concept Craft: the board, and a link adding one topic's pack to it. */}
                <Route path="/craft" element={<CraftRoute />} />
                <Route path="/craft/:topicId" element={<CraftRoute />} />
                {/* One class per exam; an objective's old address opens the exam's class. */}
                <Route path="/class/:exam" element={<ClassRoute />} />
                <Route path="/class/:exam/*" element={<ClassRoute />} />
                <Route path="/review" element={<ErrorBoundary><Suspense fallback={<WikiFallback />}><Review /></Suspense></ErrorBoundary>} />
                <Route path="/dashboard" element={<ErrorBoundary><Suspense fallback={<WikiFallback />}><Dashboard /></Suspense></ErrorBoundary>} />
                {/* Analytics was a screen of its own; it is an overlay on Today now. */}
                <Route path="/dashboard/analytics" element={<Navigate to="/dashboard?show=analytics" replace />} />
                <Route path="/search" element={<Suspense fallback={<WikiFallback />}><Search /></Suspense>} />
                <Route path="/practice/history" element={<ErrorBoundary><Suspense fallback={<WikiFallback />}><QuizHistory /></Suspense></ErrorBoundary>} />
                <Route path="/practice/history/:id" element={<ErrorBoundary><Suspense fallback={<WikiFallback />}><QuizHistoryResult /></Suspense></ErrorBoundary>} />
                <Route path="/practice/sprints" element={<ErrorBoundary><Suspense fallback={<WikiFallback />}><Sprints /></Suspense></ErrorBoundary>} />
                <Route path="/sprint" element={<ErrorBoundary><Suspense fallback={<WikiFallback />}><Sprint /></Suspense></ErrorBoundary>} />
                <Route path="/papers" element={<ErrorBoundary><Suspense fallback={<WikiFallback />}><PastPapers /></Suspense></ErrorBoundary>} />
                <Route path="/flashcards" element={<ErrorBoundary><Flashcards /></ErrorBoundary>} />
                <Route path="/browse" element={<Navigate to="/search" replace />} />
                <Route path="/settings" element={<Suspense fallback={<WikiFallback />}><Settings /></Suspense>} />
                <Route path="/you" element={<ErrorBoundary><Suspense fallback={<WikiFallback />}><You /></Suspense></ErrorBoundary>} />
                <Route path="/you/league" element={<ErrorBoundary><Suspense fallback={<WikiFallback />}><League /></Suspense></ErrorBoundary>} />
                <Route path="/you/stickers" element={<ErrorBoundary><Suspense fallback={<WikiFallback />}><Stickers /></Suspense></ErrorBoundary>} />
                <Route path="/you/notifications" element={<ErrorBoundary><Suspense fallback={<WikiFallback />}><Notifications /></Suspense></ErrorBoundary>} />
                <Route path="/updates" element={<ErrorBoundary><Suspense fallback={<WikiFallback />}><Updates /></Suspense></ErrorBoundary>} />
                <Route path="/updates/:week" element={<ErrorBoundary><Suspense fallback={<WikiFallback />}><Updates /></Suspense></ErrorBoundary>} />
                <Route path="/you/about" element={<ErrorBoundary><Suspense fallback={<WikiFallback />}><About /></Suspense></ErrorBoundary>} />
                <Route path="/you/about/:section" element={<ErrorBoundary><Suspense fallback={<WikiFallback />}><About /></Suspense></ErrorBoundary>} />
                <Route path="/you/reports" element={<ErrorBoundary><Suspense fallback={<WikiFallback />}><YourReports /></Suspense></ErrorBoundary>} />
                <Route path="/you/reports/inbox" element={<ErrorBoundary><Suspense fallback={<WikiFallback />}><ReportInbox /></Suspense></ErrorBoundary>} />
                <Route path="/you/reports/inbox/:id" element={<ErrorBoundary><Suspense fallback={<WikiFallback />}><ReportInbox /></Suspense></ErrorBoundary>} />
                <Route path="/upgrade" element={<ErrorBoundary><Suspense fallback={<WikiFallback />}><Upgrade /></Suspense></ErrorBoundary>} />
                {/* The Store: real products, each bought on its seller's own
                    page. The gem shop is a corner of it. */}
                <Route path="/store" element={<StoreRoute />} />
                <Route path="/tools" element={<ToolsRoute />} />
                {/* Workflows left the Tools tab; an old link lands there. */}
                <Route path="/tools/workflow" element={<Navigate to="/workflows" replace />} />
                <Route path="/tools/:slug" element={<ToolsRoute />} />
                <Route path="/community" element={<CommunityRoute />} />
                <Route path="/community/topic/:topicId" element={<CommunityRoute />} />
                {/* An event's or a group's own address: the screen with its popup up. */}
                <Route path="/community/:itemKind/:itemId" element={<CommunityRoute />} />
                <Route path="/community/moderate" element={<CommunityRoute moderate />} />
                <Route path="/store/gems" element={<ErrorBoundary><Suspense fallback={<WikiFallback />}><GemShop /></Suspense></ErrorBoundary>} />
                <Route path="/research" element={
                  RESEARCH_TAB_ENABLED ? (
                    <RequireAuth>
                      <ErrorBoundary>
                        <Suspense fallback={<WikiFallback />}>
                          <Research />
                        </Suspense>
                      </ErrorBoundary>
                    </RequireAuth>
                  ) : (
                    <Navigate to="/wiki" replace />
                  )
                } />
                {/* Data Sources: tables and the Assumptions Bank for everyone,
                    publishers and documents for approved accounts. */}
                <Route path="/data-sources" element={<DataSourcesRoute />} />
                <Route path="/data-sources/:id" element={<DataSourcesRoute />} />
                {/* Workflows — a library, then one workflow's steps. */}
                <Route path="/workflows" element={<WorkflowRoute />} />
                <Route path="/workflows/:workflowId" element={<WorkflowRoute />} />
                {/* Cowork was a mode of its own; its old addresses redirect. */}
                <Route path="/cowork" element={<CoworkRedirect />} />
                <Route path="/cowork/:tab" element={<CoworkRedirect />} />
                <Route path="/cowork/:tab/:id" element={<CoworkRedirect />} />
                {/* The Projects tab: the briefs, and one attempt. `/project/pcpa`
                    was the PCPA portal before projects were a tab of their own. */}
                <Route path="/apply" element={<ErrorBoundary><Suspense fallback={<WikiFallback />}><Apply /></Suspense></ErrorBoundary>} />
                <Route path="/apply/jobs/resume" element={RESUME_ENABLED ? <ErrorBoundary><Suspense fallback={<WikiFallback />}><Resume /></Suspense></ErrorBoundary> : <Navigate to={JOBS_ENABLED ? '/apply/jobs' : '/apply'} replace />} />
                <Route path="/apply/jobs" element={JOBS_ENABLED ? <ErrorBoundary><Suspense fallback={<WikiFallback />}><Jobs /></Suspense></ErrorBoundary> : <Navigate to="/apply" replace />} />
                {TEAM_PROJECTS_ENABLED && ['/apply/team', '/apply/team/join', '/apply/team/:cohortId', '/apply/team/:cohortId/:projectId'].map(path => (
                  <Route key={path} path={path} element={<TeamRoute />} />
                ))}
                <Route path="/project" element={<ProjectRoute />} />
                <Route path="/project/brief/:caseId" element={<ProjectRoute />} />
                <Route path="/project/pcpa" element={<Navigate to="/project" replace />} />
                <Route path="/project/pcpa/:attemptId" element={<ProjectRoute />} />
                <Route path="/wiki" element={
                  <Suspense fallback={<WikiFallback />}>
                    <WikiLayout><WikiHome /></WikiLayout>
                  </Suspense>
                } />
                {/* The Study Guides tab's second page: every resource, filtered
                    by exam, publisher and year. */}
                <Route path="/wiki/resources" element={
                  <Suspense fallback={<WikiFallback />}>
                    <WikiLayout><WikiResources /></WikiLayout>
                  </Suspense>
                } />
                {/* Study Guides' knowledge graph (docs/knowledge-graph.md): its own
                    top row and panel, so no WikiLayout and its search bar. */}
                <Route path="/wiki/graph" element={<ErrorBoundary><Suspense fallback={<WikiFallback />}><KnowledgeGraph /></Suspense></ErrorBoundary>} />
                {/* An exam's formula sheet (docs/formula-sheet.md): its own top row and foot. */}
                <Route path="/wiki/formulas/:slug" element={<ErrorBoundary><Suspense fallback={<WikiFallback />}><FormulaSheet /></Suspense></ErrorBoundary>} />
                <Route path="/wiki/exam/:slug" element={
                  <Suspense fallback={<WikiFallback />}>
                    <WikiLayout><WikiExam /></WikiLayout>
                  </Suspense>
                } />
                <Route path="/wiki/concept/:slug" element={
                  <Suspense fallback={<WikiFallback />}>
                    <WikiLayout><WikiConcept /></WikiLayout>
                  </Suspense>
                } />
                <Route path="/wiki/resource/:slug" element={
                  <Suspense fallback={<WikiFallback />}>
                    <WikiLayout><WikiResource /></WikiLayout>
                  </Suspense>
                } />
                {/* One practice question, for the search that lands on it —
                    its answer is behind a click into the quiz. */}
                <Route path="/wiki/question/:id" element={
                  <Suspense fallback={<WikiFallback />}>
                    <WikiLayout><WikiQuestion /></WikiLayout>
                  </Suspense>
                } />
                {DesignBase && (
                  <Route path="/design/base" element={<Suspense fallback={<WikiFallback />}><DesignBase /></Suspense>} />
                )}
                <Route path="*" element={<NotFound />} />
              </ShownRoutes>
            </Main>
            <PlaceBar />
            <SwipeNav />
            {TOUR_ENABLED && <Suspense fallback={null}><OnboardingTour /></Suspense>}
            {/* Their overlays are lazy: a chunk that fails to load removes the
                overlay, never the page. */}
            <ErrorBoundary fallback={null}><MathFocus /></ErrorBoundary>
            <ErrorBoundary fallback={null}><ImageFocus /></ErrorBoundary>
            {/* The welcome to Pro, whichever way it was got (lib/proCelebration.ts). */}
            <ProCelebration />
            <BannerUnlockHost />
            <AwardWatcher />
            {/* The app's one PDF reader. Root-level so a document opened from a
                dialog, a sheet or a card clears it and outlives it. */}
            <PdfReaderHost />
            {/* The concept reader, for a page that mounts none of its own. */}
            <ConceptPopupHost />
            <ErrorBoundary fallback={null}><ExamSwitcherHost /></ErrorBoundary>
            {/* "Regenerate your study plan?", asked wherever a plan setting is changed. */}
            <ErrorBoundary fallback={null}><PlanChangeHost /></ErrorBoundary>
            {/* The credit checker (roadmap L36), opened from wherever credit comes up. */}
            <ErrorBoundary fallback={null}><CreditCheckerHost /></ErrorBoundary>
            {/* Completed: what the reader has passed or holds by credit. */}
            <ErrorBoundary fallback={null}><YourPathHost /></ErrorBoundary>
            {/* Send feedback, from the profile menu, the rail and Help. */}
            <ErrorBoundary fallback={null}><FeedbackHost /></ErrorBoundary>
            {/* The clipping tool: a box drawn over any page, read for a tool (docs/actuarial-tools.md §20). */}
            <ErrorBoundary fallback={null}><ClipHost /></ErrorBoundary>
            {/* Today's plan in the exam in focus's colour, on every screen. */}
            <PlanTint />
            <PracticeOverlayHost />
            {/* A quiz in progress, or a place in the battle queue, from anywhere else in the app. */}
            <ResumeDock />
            {/* A sticker unlocked, wherever it was earned (docs/stickers.md). */}
            <StickerToast />
            {/* The Tutor (docs/tutor.md) — the reader's own character, for the
                accounts its rollout admits; a crash in it removes the Tutor,
                never the page. */}
            <ErrorBoundary fallback={null}>
              <TutorHost />
            </ErrorBoundary>
            <Toast />
          </div>
        </ExamProgressProvider>
      </AuthProvider>
    </PaperRouter>
  )
}

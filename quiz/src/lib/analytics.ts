// Typed product-analytics layer.
//
// Every analytics event flows through the single typed `track()` sink below.
// `AnalyticsEventMap` is the one source of truth for the event catalogue and
// the exact param shape of each event, so a wrong or missing param is a compile
// error rather than a silently-malformed `gtag` call. Events land in GA4.
//
// Google Analytics is not in index.html: `initAnalytics()` (main.tsx, before
// the first render) decides whether this visit is measured at all — production
// host, a person rather than automation, not opted out (lib/analyticsPolicy.ts)
// — and only then defines `gtag` and loads the tag. Everywhere else `gtag` is
// undefined and every call here is a no-op, which is what keeps the dev server,
// previews, the e2e suite and crawlers out of the numbers.
//
// The app sends its own page views (`trackPageView`, from usePageTracking): the
// tag is configured with `send_page_view: false`, so GA4's history-change page
// views must be off in the stream's enhanced-measurement settings or every
// navigation counts twice. docs/analytics-and-monitoring.md has the property
// checklist.
//
// Event families:
//   • Engagement (quiz_started, question_answered, …) — fire every time.
//   • Activation funnel (sign_up → first_quiz → first_correct →
//     concept_collected → day2_return) — at most once per device, gated in
//     lib/funnel.ts. The instrument panel the roadmap is judged against.
//   • Reading (content_view, search) — what is read and looked for, including
//     the concept popup and the PDF reader, which never change the URL.
//   • first_interaction — the first real pointer, key, touch or wheel input of
//     a page load: the line between a person and a page that was merely loaded.

import { reachMilestone, recordVisitAndCheckDay2 } from './funnel'
import { STICKERS_ENABLED } from './featureFlags'
import { noteStickerEvent } from './stickerStore'
import {
  conceptRetentionEvents,
  minutesAfterOpen,
  parseReminderVisit,
  parseRetentionKeys,
  reminderChannelFromSearch,
  reminderSessionDue,
  withRetentionKeys,
  type ReminderVisit,
  type RetentionAnswer,
} from './learningSignals'
import type { ConceptMasteryRecord } from './mastery'
import {
  ANALYTICS_STORAGE,
  CONTROL_PARAMS,
  GA_MEASUREMENT_ID,
  contentGroup,
  decideMeasurement,
  fitParams,
  isInternalAccount,
  pageLocation,
  readControlParam,
  redactPii,
} from './analyticsPolicy'

/** The full event catalogue: event name → its params. Add events here first. */
export interface AnalyticsEventMap {
  // ── Pages & people ────────────────────────────────────────────────────────
  page_view: { page_location: string; page_title: string; content_group: string; page_referrer?: string }
  first_interaction: { input_type: string; seconds_to_interaction: number }

  // ── Reading (no URL of their own) ─────────────────────────────────────────
  /** A page opened in the concept popup, or a document in the PDF reader. */
  content_view: { content_type: string; content_name: string; surface: string }
  /** GA4's recommended site-search event, fired once the reader stops typing. */
  search: { search_term: string; search_scope: string }

  // ── Engagement (fire every time) ──────────────────────────────────────────
  quiz_started: { mode: string; exam: string; question_count: number }
  question_answered: { question_id: string; is_correct: boolean; exam: string; mode: string }
  quiz_completed: { mode: string; exam: string; question_count: number; correct_count: number }
  /**
   * A question answered on its own page (`/wiki/question/<id>`), with no quiz
   * started — what a reader from a search does first. Its own name, not
   * `question_answered`, so the quiz funnel (quiz opened → answered) keeps its
   * meaning and the usage report can count this by event name alone.
   * `first` is this device's first answer on a question page.
   */
  question_page_answered: { question_id: string; exam: string; is_correct: boolean; first: boolean }
  /**
   * "When is your exam?" asked, answered or put off. `surface` is where it was
   * asked (`question_page`). `choice` is `sitting` (a published sitting) or
   * `other` (a date typed in); `days_away` the days from today to the date.
   */
  exam_date_asked: { exam: string; surface: string }
  exam_date_set: { exam: string; surface: string; choice: string; days_away: number }
  exam_date_skipped: { exam: string; surface: string }
  /**
   * The placement test (lib/placement.ts): its first question drawn, each
   * answer, and where it ended. `number` counts from 1, `unsure` is "I don't
   * know", `start` the learning objective found, or `mix`.
   */
  placement_shown: { exam: string }
  placement_answered: { exam: string; question_id: string; number: number; is_correct: boolean; unsure: boolean }
  placement_finished: { exam: string; start: string; questions: number }
  /**
   * A sprint played to its end (docs/sprints.md), by its id: right of answered, how many
   * skills it drew from and how many of those are automatic after it.
   */
  sprint_finished: { exam: string; sprint: string; clock: boolean; right: number; answered: number; skills: number; automatic: number }
  flashcard_reviewed: { concept: string; kind: string }
  streak_extended: { length: number; longest: number }
  xp_earned: { amount: number; total: number }
  daily_goal_met: { goal: string; xp: number }
  /** A sticker unlocked (docs/stickers.md). */
  sticker_unlocked: { sticker: string }
  league_joined: { tier: number }
  league_left: Record<string, never>
  /** A quiz built on the Search page — the query and filters it was built from. */
  search_query: { query: string; exam: string; difficulty: string }
  battle_started: { format: string; matched: boolean; exam?: string; rounds?: number }
  project_started: { project: string; mode: string; language: string }
  /** An exam's formula sheet opened as a PDF (docs/formula-sheet.md). */
  formula_sheet_pdf_opened: { exam: string; show: string; length: string; formulas: number }
  /**
   * Two concepts dropped together on a Concept Craft board (docs/concept-craft.md).
   * `outcome` is what the drop did — `new` (a connection found), `known` (one
   * found before) or `none` (nothing connects them); `strength` is the
   * connection's, 0–100, when there is one, and `made` how many new concepts a
   * new one brought.
   */
  craft_combined: { exam: string; topic: string; outcome: string; strength?: number; made?: number }
  /** Every connection in a Concept Craft topic found. */
  craft_topic_completed: { exam: string; topic: string }
  /** A Concept Craft medal won — its share of the board's score in its share of the pairs. */
  craft_medal_won: { medal: string; connections: number; concepts: number }
  /** Get Pro pressed, signed in: which plan (`lib/proPlans.ts`), whether it renews itself, and whether invoice details were added. */
  upgrade_clicked: { plan: string; renew: boolean; invoice: boolean }
  /**
   * The preview of Today's Study Plan drawn on Today for a reader without Pro
   * whose exam is close (lib/planPreview.ts), once per exam per page load;
   * `plan_preview_clicked` is its way to Upgrade. `days_left` is to the exam.
   */
  plan_preview_shown: { exam: string; days_left: number }
  plan_preview_clicked: { exam: string; days_left: number }
  /** A Store product's link to its seller — the Store sells nothing itself (docs/store.md). */
  store_outbound_clicked: { product: string; seller: string; aisle: string }
  login: { method: string }

  // ── Learning (roadmap L1, lib/learningSignals.ts) ─────────────────────────
  /**
   * A concept answered for the first time after its decay window — its last
   * correct answer older than its level's interval. `retained` is that answer.
   * Once per decay episode; the retention rate is retained ÷ all.
   */
  concept_retention: { concept: string; exam: string; retained: boolean; level: string; days_since_correct: number }
  /** The app opened from a reminder's link (the daily study-plan email). */
  reminder_opened: { channel: string }
  /** The first quiz finished within a few hours of opening a reminder. */
  reminder_session: { channel: string; exam: string; question_count: number; correct_count: number; minutes_after_open: number }
  /** A missed question answered again: the Fix mistakes step of Today's session. */
  mistake_reviewed: { question_id: string; exam: string; is_correct: boolean; days_since_miss?: number }

  // ── The Tutor (docs/tutor.md §12) ─────────────────────────────────────────
  /** A bubble shown, accepted or declined — which moments are worth an interruption. */
  tutor_offer: { kind: string; exam: string; response: string }
  /** A part answered in the Tutor; `days_since_last` is −1 for a concept's first. */
  tutor_answer: { exam: string; kind: string; grade: string; confidence: string; relearn: boolean; days_since_last: number }
  /** "I'm confused", and what about. */
  tutor_confused: { exam: string; reason: string }
  /** A practice session ended. */
  tutor_session: { exam: string; items: number; minutes: number; phase: string }

  // ── The daily podcast (docs/daily-podcast.md) ─────────────────────────────
  /** Today's episode started playing (once per episode per page load). `source` is where it was opened from. */
  podcast_play: { exam: string; minutes: number; concepts: number; source: string }
  /** Played to the end. */
  podcast_complete: { exam: string; minutes: number; concepts: number }

  // ── Classes, taught by Ami (docs/classes.md) ──────────────────────────────
  /** A class started playing; `room` is how many were in the sitting when it did. */
  class_start: { exam: string; minutes: number; concepts: number; room: number }
  /** A check was answered. */
  class_check: { exam: string; correct: boolean }
  /** A class played to its end. */
  class_complete: { exam: string; minutes: number; concepts: number }
  /** A chat message was sent (its words are never sent to analytics). */
  class_chat: { exam: string }
  /** A reader voted on what a class does next (once per vote; a changed vote isn't counted again). */
  class_vote: { exam: string; round: number; finish: boolean }

  // ── Reliability (from lib/errorMonitoring.ts) ─────────────────────────────
  exception: { description: string; fatal: boolean }

  // ── Activation funnel ─────────────────────────────────────────────────────
  // `sign_up` fires at the point of account creation (naturally once); the
  // rest are gated to fire at most once per device via lib/funnel.ts.
  sign_up: { method: string }
  first_quiz: { mode: string; exam: string }
  first_correct: { mode: string; exam: string }
  concept_collected: { concept: string }
  day2_return: Record<string, never>
}

export type AnalyticsEvent = keyof AnalyticsEventMap

/**
 * User-scoped properties: who the reader is, in a handful of low-cardinality
 * values, so any report can be split by them. Each must be registered as a
 * user-scoped custom dimension in the GA4 property before it shows in reports.
 */
export interface AnalyticsUserProperties {
  /** `guest` (signed out), `free` or `pro`. */
  account_type: 'guest' | 'free' | 'pro'
  /** The credential path the reader follows — `DEFAULT`, `ASA`, `ACAS`, `FSA`, `FCAS`. */
  credential_track: string
  theme: 'dark' | 'light'
}

// ── Runtime state ────────────────────────────────────────────────────────────

/** Stopped at run time by the Settings switch; `gtag` stays defined but silent. */
let stopped = false
/** The config the tag was given, re-sent whole when identity changes. */
let tagConfig: Record<string, unknown> = {}
/** The last page view's URL — the next page view's referrer. */
let lastPageLocation: string | null = null
let sentUserProperties: Partial<AnalyticsUserProperties> = {}
let removeInteractionListeners: (() => void) | null = null

function gtagFn(): ((...args: unknown[]) => void) | null {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return null
  return window.gtag
}

/**
 * The single typed analytics sink. Events with no params (`Record<string,
 * never>`) are called as `track('day2_return')`; all others require their typed
 * params. No-ops when `gtag` isn't defined — an unmeasured visit, SSR, tests —
 * and after the reader switches analytics off.
 */
export function track<E extends AnalyticsEvent>(
  event: E,
  ...params: AnalyticsEventMap[E] extends Record<string, never> ? [] : [AnalyticsEventMap[E]]
): void {
  // Stickers count the same moments, measured visit or not (lib/stickerStore.ts).
  if (STICKERS_ENABLED) noteStickerEvent(event, params[0] as Record<string, unknown> | undefined)
  const gtag = gtagFn()
  if (!gtag || stopped) return
  gtag('event', event, params[0] && fitParams(params[0]))
}

// ── Boot ─────────────────────────────────────────────────────────────────────

function safe<T>(fn: () => T, fallback: T): T {
  try {
    return fn()
  } catch {
    return fallback
  }
}

function readFlag(storage: Storage | undefined, key: string): boolean {
  return safe(() => storage?.getItem(key) === '1', false)
}

function writeFlag(storage: Storage | undefined, key: string, on: boolean): void {
  safe(() => (on ? storage?.setItem(key, '1') : storage?.removeItem(key)), undefined)
}

function local(): Storage | undefined {
  return safe(() => (typeof localStorage === 'undefined' ? undefined : localStorage), undefined)
}

function session(): Storage | undefined {
  return safe(() => (typeof sessionStorage === 'undefined' ? undefined : sessionStorage), undefined)
}

/** Has the reader switched usage analytics off on this device (Settings)? */
export function isAnalyticsOptedOut(): boolean {
  return readFlag(local(), ANALYTICS_STORAGE.optOut)
}

/** Is this device marked as the team's own (`?internal=1`, or an internal account)? */
export function isInternalDevice(): boolean {
  return readFlag(local(), ANALYTICS_STORAGE.internal)
}

/**
 * Decide whether this visit is measured and, if it is, define `gtag`, state
 * consent, configure the tag and load it. Idempotent; call once at boot,
 * before the first render, so the first page view carries the full config.
 */
export function initAnalytics(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined' || gtagFn()) return

  // The URL's switches first, so `?ga_debug=1` can measure a preview host and
  // `?internal=1` labels the very visit that set it.
  const search = window.location.search
  const internalParam = readControlParam(search, CONTROL_PARAMS.internal)
  if (internalParam !== null) writeFlag(local(), ANALYTICS_STORAGE.internal, internalParam)
  const debugParam = readControlParam(search, CONTROL_PARAMS.debug)
  if (debugParam !== null) writeFlag(session(), ANALYTICS_STORAGE.debug, debugParam)
  const debug = readFlag(session(), ANALYTICS_STORAGE.debug)

  const decision = decideMeasurement({
    hostname: window.location.hostname,
    userAgent: safe(() => navigator.userAgent, ''),
    webdriver: safe(() => navigator.webdriver === true, false),
    optedOut: isAnalyticsOptedOut(),
    debug,
  })
  if (!decision.measure) return
  startTag(debug)
}

function startTag(debug: boolean): void {
  stopped = false
  window[`ga-disable-${GA_MEASUREMENT_ID}`] = false
  window.dataLayer = window.dataLayer || []
  // gtag.js reads `arguments` objects off the data layer — not arrays — so
  // this must be a `function`, exactly as Google's snippet writes it.
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments)
  }
  const gtag = window.gtag

  // Consent before anything else. The app shows no ads and sells no data, so
  // the advertising signals are denied everywhere; analytics storage is on
  // until the reader turns it off in Settings.
  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'granted',
  })
  gtag('js', new Date())
  // The landing URL without its auth codes, fragment or control switches —
  // what session_start and first_visit report until the first page view.
  gtag('set', { page_location: currentPageLocation() })
  tagConfig = {
    // usePageTracking sends every page view, the first included, once the
    // route has settled — see trackPageView.
    send_page_view: false,
    // Google signals add demographics only by thresholding (hiding) rows in a
    // property this size; ads personalisation has nothing to personalise.
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    ...(isInternalDevice() ? { traffic_type: 'internal' } : {}),
    ...(debug ? { debug_mode: true } : {}),
  }
  gtag('config', GA_MEASUREMENT_ID, tagConfig)

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`
  document.head.appendChild(script)

  installInteractionSignal()
}

function currentPageLocation(): string {
  const { origin, pathname, search } = window.location
  return pageLocation(origin, pathname, search)
}

/** Re-send the tag's config after identity changes. Never sends a page view. */
function reconfigure(patch: Record<string, unknown>): void {
  const gtag = gtagFn()
  if (!gtag) return
  if (Object.entries(patch).every(([k, v]) => (tagConfig[k] ?? null) === (v ?? null))) return
  tagConfig = { ...tagConfig, ...patch }
  gtag('config', GA_MEASUREMENT_ID, tagConfig)
}

/**
 * Who is signed in: the account's id becomes GA4's `user_id` (an opaque UUID —
 * never the email, which Google's terms forbid), so one person on a phone and
 * a laptop is one user. An internal account marks the device internal for
 * good. Call at boot with the restored session and again on every change.
 */
export function identifyUser(user: { id: string; email?: string | null } | null): void {
  if (user && isInternalAccount(user.email) && !isInternalDevice()) {
    writeFlag(local(), ANALYTICS_STORAGE.internal, true)
  }
  reconfigure({
    user_id: user ? user.id : null,
    ...(isInternalDevice() ? { traffic_type: 'internal' } : {}),
  })
}

/** Set user-scoped properties; only values that changed are sent. */
export function setUserProperties(props: Partial<AnalyticsUserProperties>): void {
  const gtag = gtagFn()
  if (!gtag || stopped) return
  const changed: Partial<AnalyticsUserProperties> = {}
  for (const [key, value] of Object.entries(props) as [keyof AnalyticsUserProperties, string][]) {
    if (sentUserProperties[key] !== value) Object.assign(changed, { [key]: value })
  }
  if (Object.keys(changed).length === 0) return
  sentUserProperties = { ...sentUserProperties, ...changed }
  gtag('set', 'user_properties', changed)
}

// ── Pages ────────────────────────────────────────────────────────────────────

/**
 * One page view, for the address the reader settled on. The URL is cleaned
 * (lib/analyticsPolicy.ts → `pageLocation`), the section rides along as GA4's
 * content group, and the previous page is the referrer — the first page view
 * leaves it to GA4, which reads `document.referrer` for the visit's source.
 */
export function trackPageView(page: { pathname: string; search: string; title: string }): void {
  const gtag = gtagFn()
  if (!gtag || stopped) return
  const location = pageLocation(window.location.origin, page.pathname, page.search)
  // Events sent before the next page view (first_interaction, quiz events…)
  // report this page, not whatever the address bar held when they fired.
  gtag('set', { page_location: location, page_title: page.title })
  track('page_view', {
    page_location: location,
    page_title: page.title,
    content_group: contentGroup(page.pathname),
    ...(lastPageLocation ? { page_referrer: lastPageLocation } : {}),
  })
  lastPageLocation = location
}

// ── Human signal ─────────────────────────────────────────────────────────────

const INTERACTION_EVENTS = ['pointerdown', 'keydown', 'touchstart', 'wheel'] as const

function inputType(event: Event): string {
  if (event.type === 'keydown') return 'keyboard'
  if (event.type === 'wheel') return 'wheel'
  if (event.type === 'touchstart') return 'touch'
  const pointer = (event as PointerEvent).pointerType
  return pointer || 'mouse'
}

/**
 * `first_interaction`, once per page load, on the first *trusted* pointer,
 * key, touch or wheel event — input a script can't fake with dispatchEvent.
 * A session with one had a person in it; segment on it in GA4 to separate
 * readers from pages that were only ever loaded.
 */
function installInteractionSignal(): void {
  if (removeInteractionListeners || typeof window.addEventListener !== 'function') return
  const startedAt = safe(() => performance.now(), 0)
  const options: AddEventListenerOptions = { capture: true, passive: true }
  const onInput = (event: Event) => {
    if (!event.isTrusted) return
    removeInteractionListeners?.()
    const elapsed = safe(() => performance.now(), startedAt) - startedAt
    track('first_interaction', {
      input_type: inputType(event),
      seconds_to_interaction: Math.max(0, Math.round(elapsed / 1000)),
    })
  }
  const target = window
  for (const type of INTERACTION_EVENTS) target.addEventListener(type, onInput, options)
  removeInteractionListeners = () => {
    for (const type of INTERACTION_EVENTS) target.removeEventListener(type, onInput, options)
    removeInteractionListeners = null
  }
}

// ── Opt-out ──────────────────────────────────────────────────────────────────

function clearAnalyticsCookies(): void {
  safe(() => {
    const host = window.location.hostname
    const parts = host.split('.')
    const domains = ['', host, ...parts.slice(1).map((_, i) => `.${parts.slice(i + 1).join('.')}`)]
    for (const raw of document.cookie.split(';')) {
      const name = raw.split('=')[0]!.trim()
      if (!name.startsWith('_ga')) continue
      for (const domain of domains) {
        document.cookie = `${name}=; Max-Age=0; Path=/${domain ? `; Domain=${domain}` : ''}`
      }
    }
  }, undefined)
}

/**
 * The Settings switch. Off: nothing more is sent from this device, analytics
 * storage is withdrawn and the `_ga` cookies are deleted. On again: the tag
 * starts (or resumes) as if the visit had begun measured.
 */
export function setAnalyticsOptOut(optOut: boolean): void {
  writeFlag(local(), ANALYTICS_STORAGE.optOut, optOut)
  const gtag = gtagFn()
  if (optOut) {
    if (gtag) gtag('consent', 'update', { analytics_storage: 'denied' })
    stopped = true
    if (typeof window !== 'undefined') window[`ga-disable-${GA_MEASUREMENT_ID}`] = true
    removeInteractionListeners?.()
    clearAnalyticsCookies()
    return
  }
  if (gtag) {
    stopped = false
    window[`ga-disable-${GA_MEASUREMENT_ID}`] = false
    gtag('consent', 'update', { analytics_storage: 'granted' })
    return
  }
  initAnalytics()
}

// ── Engagement wrappers ──────────────────────────────────────────────────────
// Thin, named wrappers kept so existing call sites read clearly and the event
// name lives in exactly one place.

export function trackQuizStarted(params: AnalyticsEventMap['quiz_started']) {
  track('quiz_started', params)
}

export function trackQuestionAnswered(params: AnalyticsEventMap['question_answered']) {
  track('question_answered', params)
}

/** A question answered on its own page; `first` comes from `reachMilestone('first_question_page_answer')`. */
export function trackQuestionPageAnswered(params: Omit<AnalyticsEventMap['question_page_answered'], 'first'>) {
  track('question_page_answered', { ...params, first: reachMilestone('first_question_page_answer') })
}

export function trackExamDateAsked(params: AnalyticsEventMap['exam_date_asked']) {
  track('exam_date_asked', params)
}

export function trackExamDateSet(params: AnalyticsEventMap['exam_date_set']) {
  track('exam_date_set', params)
}

export function trackExamDateSkipped(params: AnalyticsEventMap['exam_date_skipped']) {
  track('exam_date_skipped', params)
}

export function trackPlacementShown(params: AnalyticsEventMap['placement_shown']) {
  track('placement_shown', params)
}

export function trackPlacementAnswered(params: AnalyticsEventMap['placement_answered']) {
  track('placement_answered', params)
}

export function trackPlacementFinished(params: AnalyticsEventMap['placement_finished']) {
  track('placement_finished', params)
}

export function trackQuizCompleted(params: AnalyticsEventMap['quiz_completed']) {
  track('quiz_completed', params)
}

export function trackFlashcardReviewed(params: AnalyticsEventMap['flashcard_reviewed']) {
  track('flashcard_reviewed', params)
}

export function trackSearchQuery(params: AnalyticsEventMap['search_query']) {
  track('search_query', { ...params, query: redactPii(params.query) })
}

/** What a reader typed into a search box, once they stopped typing (`hooks/useSearchTracking.ts`). */
export function trackSearch(params: AnalyticsEventMap['search']) {
  track('search', { ...params, search_term: redactPii(params.search_term) })
}

/** A page opened in the concept popup or a document in the PDF reader (`components/AnalyticsTracker.tsx`). */
export function trackContentView(params: AnalyticsEventMap['content_view']) {
  track('content_view', params)
}

/** Fires when a day of study lengthens the streak (not on same-day repeats). */
export function trackStreakExtended(params: AnalyticsEventMap['streak_extended']) {
  track('streak_extended', params)
}

/** Fires each time a quiz awards XP (roadmap P1.2). */
export function trackXpEarned(params: AnalyticsEventMap['xp_earned']) {
  track('xp_earned', params)
}

/** Fires the first time the daily XP goal is reached on a given day. */
export function trackDailyGoalMet(params: AnalyticsEventMap['daily_goal_met']) {
  track('daily_goal_met', params)
}

/** Fires when a sticker is unlocked. */
export function trackStickerUnlocked(params: AnalyticsEventMap['sticker_unlocked']) {
  track('sticker_unlocked', params)
}

/** A Quiz Battle begins — on one screen, or online as host or guest. */
export function trackBattleStarted(params: AnalyticsEventMap['battle_started']) {
  track('battle_started', params)
}

/** A pair of concepts dropped together on a Concept Craft board. */
export function trackCraftCombined(params: AnalyticsEventMap['craft_combined']) {
  track('craft_combined', params)
}

/** Every connection in a Concept Craft topic found. */
export function trackCraftTopicCompleted(params: AnalyticsEventMap['craft_topic_completed']) {
  track('craft_topic_completed', params)
}

/** A Concept Craft medal won (lib/craftMedals.ts). */
export function trackCraftMedalWon(params: AnalyticsEventMap['craft_medal_won']) {
  track('craft_medal_won', params)
}

/** An exam's formula sheet is opened as a PDF. */
export function trackFormulaSheetPdfOpened(params: AnalyticsEventMap['formula_sheet_pdf_opened']) {
  track('formula_sheet_pdf_opened', params)
}

/** A project attempt is created on the Projects tab (the PCPA simulator). */
export function trackProjectStarted(params: AnalyticsEventMap['project_started']) {
  track('project_started', params)
}

export function trackUpgradeClicked(params: AnalyticsEventMap['upgrade_clicked']) {
  track('upgrade_clicked', params)
}

/** Fires when a reader follows a Store product out to its seller. */
export function trackStoreOutbound(params: AnalyticsEventMap['store_outbound_clicked']) {
  track('store_outbound_clicked', params)
}

/** Fires when the student opts in to the weekly XP league (roadmap P4.1). */
export function trackLeagueJoined(params: AnalyticsEventMap['league_joined']) {
  track('league_joined', params)
}

/** Fires when the student opts out of the weekly XP league. */
export function trackLeagueLeft() {
  track('league_left')
}

/** A returning reader signed in (GA4's recommended `login`). */
export function trackLogin(method: string = 'password') {
  track('login', { method })
}

// ── Activation-funnel helpers ────────────────────────────────────────────────

/** Account created (GA4's recommended `sign_up`). Fires at the signup action — once per account. */
export function trackSignup(method: string = 'password') {
  track('sign_up', { method })
}

/** First quiz ever started on this device. */
export function trackFirstQuiz(params: AnalyticsEventMap['first_quiz']) {
  if (reachMilestone('first_quiz')) track('first_quiz', params)
}

/** First correct answer ever on this device. */
export function trackFirstCorrect(params: AnalyticsEventMap['first_correct']) {
  if (reachMilestone('first_correct')) track('first_correct', params)
}

/** First flashcard/concept ever collected on this device. */
export function trackConceptCollected(params: AnalyticsEventMap['concept_collected']) {
  if (reachMilestone('concept_collected')) track('concept_collected', params)
}

// ── Learning (roadmap L1) ────────────────────────────────────────────────────
// What each event means is lib/learningSignals.ts; these keep the little state
// that makes each fire once — which decay episodes were reported (this device),
// and whether this browser session came from a reminder.

const RETENTION_KEYS = 'actuarial_retention_reported'
const REMINDER_VISIT = 'actuarial_reminder_visit'

/**
 * Report the decayed concepts these answers revisit. Call with the mastery
 * records as they stood *before* the answers were applied.
 */
export function trackConceptRetention(
  answers: readonly RetentionAnswer[],
  priorRecords: readonly ConceptMasteryRecord[],
  now: Date = new Date(),
): void {
  const store = local()
  const stored = parseRetentionKeys(safe(() => store?.getItem(RETENTION_KEYS) ?? null, null))
  const { events, keys } = conceptRetentionEvents(answers, priorRecords, new Set(stored), now)
  if (keys.length === 0) return
  safe(() => store?.setItem(RETENTION_KEYS, JSON.stringify(withRetentionKeys(stored, keys))), undefined)
  for (const event of events) track('concept_retention', event)
}

/**
 * Call once on app boot, before anything rewrites the URL: a landing that
 * carries a reminder's `utm_source` fires `reminder_opened` and marks the
 * browser session as the reminder's.
 */
export function trackReminderOpenedOnBoot(search: string = typeof window === 'undefined' ? '' : window.location.search): void {
  const channel = reminderChannelFromSearch(search)
  if (!channel) return
  const visit: ReminderVisit = { channel, openedAt: new Date().toISOString(), sessionReported: false }
  safe(() => session()?.setItem(REMINDER_VISIT, JSON.stringify(visit)), undefined)
  track('reminder_opened', { channel })
}

/** A quiz finished: if this session came from a reminder, its first quiz is the reminder's session. */
export function trackReminderSession(
  params: { exam: string; question_count: number; correct_count: number },
  now: Date = new Date(),
): void {
  const store = session()
  const visit = parseReminderVisit(safe(() => store?.getItem(REMINDER_VISIT) ?? null, null))
  if (!visit || !reminderSessionDue(visit, now)) return
  safe(() => store?.setItem(REMINDER_VISIT, JSON.stringify({ ...visit, sessionReported: true })), undefined)
  track('reminder_session', { channel: visit.channel, ...params, minutes_after_open: minutesAfterOpen(visit, now) })
}

/** A missed question answered again: the Fix mistakes step of Today's session. */
export function trackMistakeReviewed(params: AnalyticsEventMap['mistake_reviewed']) {
  track('mistake_reviewed', params)
}

/** The Tutor's events (docs/tutor.md §12). */
export function trackTutorOffer(params: AnalyticsEventMap['tutor_offer']) {
  track('tutor_offer', params)
}

export function trackTutorAnswer(params: AnalyticsEventMap['tutor_answer']) {
  track('tutor_answer', params)
}

export function trackTutorConfused(params: AnalyticsEventMap['tutor_confused']) {
  track('tutor_confused', params)
}

export function trackTutorSession(params: AnalyticsEventMap['tutor_session']) {
  track('tutor_session', params)
}

/** The daily podcast's events (docs/daily-podcast.md). */
export function trackPodcastPlay(params: AnalyticsEventMap['podcast_play']) {
  track('podcast_play', params)
}

export function trackPodcastComplete(params: AnalyticsEventMap['podcast_complete']) {
  track('podcast_complete', params)
}

export function trackClassStart(params: AnalyticsEventMap['class_start']) {
  track('class_start', params)
}

export function trackClassCheck(params: AnalyticsEventMap['class_check']) {
  track('class_check', params)
}

export function trackClassComplete(params: AnalyticsEventMap['class_complete']) {
  track('class_complete', params)
}

export function trackClassChat(params: AnalyticsEventMap['class_chat']) {
  track('class_chat', params)
}

export function trackClassVote(params: AnalyticsEventMap['class_vote']) {
  track('class_vote', params)
}

/**
 * Call once on app boot. Records the visit and, if the user is returning on a
 * later calendar day than their first-ever visit, fires `day2_return` once.
 */
export function trackDay2ReturnOnBoot() {
  if (recordVisitAndCheckDay2()) track('day2_return')
}

/** Test seam: forget the module's run-time state. */
export function resetAnalyticsForTests(): void {
  stopped = false
  tagConfig = {}
  lastPageLocation = null
  sentUserProperties = {}
  removeInteractionListeners?.()
  removeInteractionListeners = null
}

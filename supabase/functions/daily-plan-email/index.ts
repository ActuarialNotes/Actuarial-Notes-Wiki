// daily-plan-email: sends each opted-in user a daily email listing what
// their study plan has scheduled for today.
//
// Invoked hourly by pg_cron (supabase/migrations/20260721_daily_plan_email.sql)
// with an x-cron-secret header. Each run picks the users whose local clock —
// per the timezone stored on their user_email_prefs row — currently reads
// their chosen send_hour_local, builds today's plan as the app would and caches
// it in exam_progress.study_plan_cache (so the app opens on the plan that was
// mailed), and sends via Resend. last_sent_date
// (the user's local calendar date) makes retried or duplicate runs idempotent.
//
// Required secrets (supabase secrets set):
//   DAILY_PLAN_EMAIL_CRON_SECRET — must match the vault secret used by the cron job
//   RESEND_API_KEY               — Resend API key
//   DAILY_PLAN_EMAIL_FROM        — optional From header override
//
// The plan-derivation helpers below (deriveTodaysConcepts, emailConceptLists, localDateHour) are mirrored verbatim from the tested source of truth in
// quiz/src/lib/dailyEmail.ts — this function cannot import from quiz/src.
// If you change them there, update them here (same contract as the league
// math mirrored into SQL — docs/leagues.md).

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'
import { dailyPlanEmail, type ExamSection, type Pacing } from './email.ts'
// The app's own planner, bundled: `npm run plan:bundle` in quiz/ (lib/planForDay.ts).
import { planForDay } from './planEngine.js'

const APP_URL = 'https://quiz.actuarialnotes.com'
// Where the preference lives: Settings' Daily email popup. `?reminders=1` opens it over Today.
const PREFS_URL = `${APP_URL}/dashboard?reminders=1`
// The session link opens the Dashboard, where Today's session and its Start
// button are. It carries UTM parameters: GA4 credits the visit to this email,
// and the app reads `utm_source` on boot to fire `reminder_opened` (roadmap L1).
// The source must be a key of REMINDER_SOURCES in quiz/src/lib/learningSignals.ts
// — learningSignals.test.ts reads this file to hold the two together.
const UTM = 'utm_source=daily-plan-email&utm_medium=email&utm_campaign=study-plan'
// With no exam to quiz on (no bank behind it), the one button opens the
// Dashboard, where Start runs today's session.
const SESSION_URL = `${APP_URL}/dashboard?${UTM}`

// Each exam's Start button opens that exam's quiz on today's concepts
// (planQuizPath, mirrored below). utm_content tells it from the Listen button.
function quizUrl(examId: string, concepts: string[]): string | null {
  const path = planQuizPath(examId, concepts)
  return path ? `${APP_URL}${path}&${UTM}&utm_content=quiz` : null
}
const DEFAULT_FROM = 'Actuarial Notes <notifications@actuarialnotes.com>'

// An exam_progress key → the exam's name. Derived from the key rather than
// listed, so an exam added to the app never reaches the email as a bare key:
// `P` → "Exam P", `CAS-5` → "Exam 5", `CAS-DA` → "Exam DISC-DA". Only the keys
// that don't read that way are named here (keys: wikiExamIdToProgressKey in
// quiz/src/lib/wikiParser.ts).
const EXAM_LABEL_EXCEPTIONS: Record<string, string> = {
  'CAS-PCPA': 'PCPA',
  'CAS-DA': 'Exam DISC-DA',
  'CAS-RM': 'Exam DISC-RM',
  'CAS-IA': 'Exam DISC-IA',
  'CAS-APC': 'Course on Professionalism',
  'CIA-ACIA-CAPSTONE': 'ACIA Capstone Exam',
}

function examLabel(key: string): string {
  const named = EXAM_LABEL_EXCEPTIONS[key]
  if (named) return named
  return `Exam ${key.replace(/^(CAS|CIA|FSA)-/, '')}`
}

// ── Mirrored from quiz/src/lib/dailyEmail.ts (tested there) ──────────────────

interface EmailPlanSnapshot {
  generatedDate?: string
  todaysConcepts?: string[]
  assignments?: Array<{ conceptName?: string; scheduledDate?: string; initialState?: string }>
  reviewConcepts?: string[]
  status?: string
  dayNumber?: number
  totalDays?: number
  daysRemaining?: number
  effectiveReadyDate?: string
  config?: { targetReadyDate?: string | null; planStartDate?: string | null; vacationDays?: string[]; restWeekdays?: number[] } | null
}

function deriveTodaysConcepts(plan: EmailPlanSnapshot, today: string): string[] {
  const generated = plan.generatedDate
  if (!generated) return []
  if (generated === today) return (plan.todaysConcepts ?? []).filter(c => typeof c === 'string')
  if (generated > today) return []
  const seen = new Set<string>()
  const out: string[] = []
  for (const a of plan.assignments ?? []) {
    const name = a?.conceptName
    const date = a?.scheduledDate
    if (!name || !date) continue
    if (date <= generated || date > today) continue
    const key = name.toLowerCase()
    if (seen.has(key)) continue
    seen.add(key)
    out.push(name)
  }
  return out
}

/**
 * The day's concepts as Today's card divides them: what is New under *Learn*,
 * the rest under *Review* (hooks/useTodaySession.ts). A Level 3 refresher is
 * already at its target, so Today doesn't ask for it and it isn't listed. On a
 * day with nothing else, the plan's review suggestions are listed instead. In
 * review mode the day's list is all review and stays whole, under `learn`: the
 * email heads it *You'll review*.
 */
function emailConceptLists(plan: EmailPlanSnapshot, today: string): { learn: string[]; review: string[] } {
  const concepts = deriveTodaysConcepts(plan, today)
  const suggestions = (plan.reviewConcepts ?? []).filter(c => typeof c === 'string')
  if (plan.status === 'review_mode') {
    const listed = new Set(concepts.map(c => c.toLowerCase()))
    return { learn: concepts, review: suggestions.filter(c => !listed.has(c.toLowerCase())) }
  }
  const stateOf = new Map<string, string | undefined>()
  const from = plan.generatedDate ?? today
  for (const a of plan.assignments ?? []) {
    if (!a?.conceptName || !a.scheduledDate || a.scheduledDate > today) continue
    if (from === today ? a.scheduledDate !== today : a.scheduledDate <= from) continue
    const key = a.conceptName.toLowerCase()
    if (!stateOf.has(key)) stateOf.set(key, a.initialState)
  }
  const learn: string[] = []
  const review: string[] = []
  for (const c of concepts) {
    const state = stateOf.get(c.toLowerCase())
    if (state === 'level3') continue
    ;(state === 'new' ? learn : review).push(c)
  }
  return learn.length + review.length > 0 ? { learn, review } : { learn: [], review: suggestions }
}

/**
 * Whether `today` is a study vacation day on the plan (lib/studyVacation.ts):
 * one of its dates, or a weekday it keeps free every week. The email sends
 * nothing for an exam on such a day. All seven weekdays kept free counts as
 * none, as in the app. A date key's weekday is read at UTC noon, so no time
 * zone moves it.
 */
function isVacationDay(plan: EmailPlanSnapshot, today: string): boolean {
  const days = plan.config?.vacationDays
  if (Array.isArray(days) && days.includes(today)) return true
  const weekdays = plan.config?.restWeekdays
  if (!Array.isArray(weekdays)) return false
  const kept = new Set(weekdays.filter(n => Number.isInteger(n) && n >= 0 && n <= 6))
  if (kept.size === 0 || kept.size >= 7) return false
  const d = new Date(`${today}T12:00:00Z`)
  if (Number.isNaN(d.getTime())) return false
  return kept.has(d.getUTCDay())
}

// ── The quiz link ─────────────────────────────────────────────────────────────

/**
 * The question bank's `exam:` label for each exam_progress key — the inverse of
 * EXAM_LABEL_TO_ID in lib/examIds.ts (duplicationContracts.test.ts holds the
 * two equal). An exam with no bank (PCPA) has no quiz to link to.
 */
const EMAIL_BANK_LABELS: Record<string, string> = {
  'P': 'Probability',
  'FM': 'Financial Mathematics',
  'SRM': 'Exam SRM',
  'PA': 'Exam PA',
  'ATPA': 'Exam ATPA',
  'FAM': 'Exam FAM',
  'ASTAM': 'Exam ASTAM',
  'ALTAM': 'Exam ALTAM',
  'MAS-I': 'Exam MAS-I',
  'MAS-II': 'Exam MAS-II',
  'CAS-DA': 'Exam DISC-DA',
  'CAS-RM': 'Exam DISC-RM',
  'CAS-IA': 'Exam DISC-IA',
  'CAS-5': 'Exam 5',
  'CAS-PCPA': 'Exam PCPA',
  'CAS-6': 'Exam 6C',
  'CAS-7': 'Exam 7',
  'CAS-8': 'Exam 8',
  'CAS-9': 'Exam 9',
  'CIA-F1PC': 'Exam F1PC',
  'CIA-F2PC': 'Exam F2PC',
  'CIA-F3PC': 'Exam F3PC',
  'CIA-F1FIE': 'Exam F1FIE',
  'CIA-F2FIE': 'Exam F2FIE',
  'CIA-F3FIE': 'Exam F3FIE',
  'CIA-F1GB': 'Exam F1GB',
  'CIA-F2GB': 'Exam F2GB',
  'CIA-F3GB': 'Exam F3GB',
  'CIA-F1ILA': 'Exam F1ILA',
  'CIA-F2ILA': 'Exam F2ILA',
  'CIA-F3ILA': 'Exam F3ILA',
  'CIA-F1RET': 'Exam F1RET',
  'CIA-F2RET': 'Exam F2RET',
  'CIA-F3RET': 'Exam F3RET',
  'CIA-ACIA-CAPSTONE': 'Exam ACIA-CAPSTONE',
  'FSA-CFE101': 'Exam CFE-101',
  'FSA-CFE201': 'Exam CFE-201',
  'FSA-CP311': 'Exam CP-311',
  'FSA-CP312': 'Exam CP-312',
  'FSA-CP321': 'Exam CP-321',
  'FSA-CP341': 'Exam CP-341',
  'FSA-CP351': 'Exam CP-351',
  'FSA-GH101': 'Exam GH-101',
  'FSA-GH201': 'Exam GH-201U',
  'FSA-GH301': 'Exam GH-301',
  'FSA-GI101': 'Exam GI-101',
  'FSA-GI201': 'Exam GI-201',
  'FSA-GI301': 'Exam GI-301',
  'FSA-GI302': 'Exam GI-302',
  'FSA-ILA101': 'Exam ILA-101',
  'FSA-ILA201': 'Exam ILA-201U',
  'FSA-INV101': 'Exam INV-101',
  'FSA-INV201': 'Exam INV-201',
  'FSA-RET101': 'Exam RET-101',
  'FSA-RET201': 'Exam RET-201',
  'FSA-RET301': 'Exam RET-301',
}

/** Most concepts a quiz link carries, so the address stays a sensible length. */
const MAX_QUIZ_LINK_CONCEPTS = 40

/**
 * The `/quiz` path (with its query) of today's quiz for one exam: the bank,
 * the day's concepts and `plan=1`, which has the quiz page draw the fewest
 * questions that cover them (as the app's own Today's Plan quiz does) rather
 * than every question on them. The concepts ride the URL, so the link works
 * for a reader who isn't signed in; `from=email` is what has the quiz offer
 * them a sign-in first. Null when there is no bank or nothing to quiz.
 * A name with a comma can't ride the comma-separated list and is left out.
 */
function planQuizPath(examId: string, concepts: string[]): string | null {
  const exam = EMAIL_BANK_LABELS[examId]
  if (!exam) return null
  const seen = new Set<string>()
  const names: string[] = []
  for (const c of concepts) {
    if (typeof c !== 'string' || !c.trim() || c.includes(',')) continue
    const key = c.toLowerCase()
    if (seen.has(key)) continue
    seen.add(key)
    names.push(c.trim())
    if (names.length >= MAX_QUIZ_LINK_CONCEPTS) break
  }
  if (names.length === 0) return null
  const params = new URLSearchParams({
    exam, concepts: names.join(','), plan: '1', mode: 'quiz', from: 'email',
  })
  return `/quiz?${params.toString()}`
}

function localDateHour(timeZone: string, now: Date = new Date()): { date: string; hour: number } {
  let fmt: Intl.DateTimeFormat
  const options: Intl.DateTimeFormatOptions = {
    year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hourCycle: 'h23',
  }
  try {
    fmt = new Intl.DateTimeFormat('en-CA', { ...options, timeZone })
  } catch {
    fmt = new Intl.DateTimeFormat('en-CA', { ...options, timeZone: 'UTC' })
  }
  const parts = fmt.formatToParts(now)
  const get = (type: Intl.DateTimeFormatPartTypes) => parts.find(p => p.type === type)?.value ?? ''
  return {
    date: `${get('year')}-${get('month')}-${get('day')}`,
    hour: Number(get('hour')) % 24,
  }
}

// ── The daily podcast's episode (mirrored from quiz/src/lib/podcast.ts) ─────
//
// podcastSlug, podcastClipKey, planEpisode and episodeMinutesLabel are copied
// verbatim from lib/podcast.ts, which can't be imported here;
// lib/duplicationContracts.test.ts runs this copy against the same vectors.
// The email puts the episode's length on its Listen button, from the index of
// recorded clips in the public `podcast` bucket (docs/daily-podcast.md). The
// index lists only clips current with the vault, so no script hash is checked
// here — the app checks it again before it plays.

function podcastSlug(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
}
function podcastClipKey(kind: string, name: string): string {
  return `${kind}/${podcastSlug(name)}`
}
interface EpisodeEntry {
  kind: 'brief' | 'refresher' | 'bridge'
  /** The concept's name, or the bridge's id. */
  name: string
  key: string
  seconds: number
}

export interface EpisodePlan {
  entries: EpisodeEntry[]
  seconds: number
  /** Concepts on the plan that the episode doesn't read: not recorded yet, or past the caps. */
  unread: string[]
  /** How many concepts the episode reads. */
  concepts: number
}
function planEpisode(
  todaysConcepts: string[],
  reviewConcepts: string[],
  status: string | undefined,
  clips: Record<string, { d: number; h: string }>,
  isCurrent?: (key: string, hash: string) => boolean,
): EpisodePlan {
  // At most 12 concepts from today's plan (the email lists 12), 5 refreshers,
  // and no more concepts once the episode runs 15 minutes.
  const maxBriefs = 12
  const maxRefreshers = 5
  const target = 15 * 60
  const ok = (key: string) => {
    const clip = clips[key]
    return !!clip && clip.d > 0 && (!isCurrent || isCurrent(key, clip.h))
  }
  const entries: EpisodeEntry[] = []
  const unread: string[] = []
  let seconds = 0
  let concepts = 0
  const seen = new Set<string>()
  const add = (kind: EpisodeEntry['kind'], name: string, key: string) => {
    entries.push({ kind, name, key, seconds: clips[key].d })
    seconds += clips[key].d
  }
  const briefs = status === 'review_mode' ? [] : todaysConcepts
  const briefPicks: string[] = []
  for (const name of briefs) {
    const slug = podcastSlug(name)
    if (seen.has(slug)) continue
    seen.add(slug)
    const key = podcastClipKey('brief', name)
    if (!ok(key) || briefPicks.length >= maxBriefs) { unread.push(name); continue }
    briefPicks.push(name)
  }
  const refresherPicks: string[] = []
  for (const name of reviewConcepts) {
    const slug = podcastSlug(name)
    if (seen.has(slug)) continue
    seen.add(slug)
    const key = podcastClipKey('refresher', name)
    if (!ok(key) || refresherPicks.length >= maxRefreshers) { unread.push(name); continue }
    refresherPicks.push(name)
  }
  if (briefPicks.length + refresherPicks.length === 0) return { entries: [], seconds: 0, unread, concepts: 0 }

  const intro = podcastClipKey('bridge', 'intro')
  const outro = podcastClipKey('bridge', 'outro')
  const bridge = podcastClipKey('bridge', 'refreshers')
  if (ok(intro)) add('bridge', 'intro', intro)
  const budget = target - (ok(outro) ? clips[outro].d : 0)
  for (const name of briefPicks) {
    const key = podcastClipKey('brief', name)
    // Always read at least one concept, however long.
    if (concepts > 0 && seconds + clips[key].d > budget) { unread.push(name); continue }
    add('brief', name, key)
    concepts++
  }
  const bridgeSeconds = concepts > 0 && ok(bridge) ? clips[bridge].d : 0
  const fit: string[] = []
  let running = seconds
  for (const name of refresherPicks) {
    const extra = clips[podcastClipKey('refresher', name)].d + (fit.length === 0 ? bridgeSeconds : 0)
    if (concepts + fit.length > 0 && running + extra > budget) { unread.push(name); continue }
    fit.push(name)
    running += extra
  }
  if (fit.length > 0 && bridgeSeconds > 0) add('bridge', 'refreshers', bridge)
  for (const name of fit) {
    add('refresher', name, podcastClipKey('refresher', name))
    concepts++
  }
  if (ok(outro)) add('bridge', 'outro', outro)
  return { entries, seconds, unread, concepts }
}
function episodeMinutesLabel(seconds: number): string {
  return `${Math.max(1, Math.ceil(seconds / 60))} min`
}

type PodcastClips = Record<string, { d: number; h: string }>

/** The recordings' index → its clips, or {} when there is none (no button then). */
async function loadPodcastClips(supabaseUrl: string): Promise<PodcastClips> {
  try {
    const res = await fetch(`${supabaseUrl.replace(/\/+$/, '')}/storage/v1/object/public/podcast/index.json`)
    if (!res.ok) return {}
    const raw = await res.json()
    const out: PodcastClips = {}
    for (const [key, v] of Object.entries((raw?.clips ?? {}) as Record<string, unknown>)) {
      if (!Array.isArray(v) || typeof v[0] !== 'string' || typeof v[1] !== 'number' || !(v[1] > 0)) continue
      out[key] = { h: v[0], d: v[1] }
    }
    return out
  } catch {
    return {}
  }
}

// ── Today's plan ──────────────────────────────────────────────────────────────

/** What the planner reads of the vault, by exam key, fetched once per run. */
type PlanDataCache = Map<string, Promise<unknown>>

/** The build's plan data for an exam, or null (an unknown path answers with the app's HTML). */
function loadPlanData(examId: string, cache: PlanDataCache): Promise<unknown> {
  let data = cache.get(examId)
  if (!data) {
    data = fetch(`${APP_URL}/study-plan/${encodeURIComponent(examId)}.json`)
      .then(res => (res.ok ? res.json() : null))
      .catch(() => null)
    cache.set(examId, data)
  }
  return data
}

interface ExamRow {
  exam_id: string
  target_date: string | null
  study_plan_config: Record<string, unknown> | null
  study_plan_cache: EmailPlanSnapshot
}

/**
 * The plan to mail for one exam: the one Today will open on. A plan cached
 * today still stands; an earlier day's is built again from where the reader's
 * concepts are now, and cached, so the app takes it as the day's plan. When it
 * can't be built, the cached plan is mailed as it is.
 */
// deno-lint-ignore no-explicit-any
async function planToMail(admin: any, userId: string, row: ExamRow, today: string, timeZone: string, now: Date, dataCache: PlanDataCache): Promise<EmailPlanSnapshot> {
  const cached = row.study_plan_cache
  const config = row.study_plan_config ?? cached.config
  if (!config) return cached
  try {
    const data = await loadPlanData(row.exam_id, dataCache)
    if (!data) return cached
    const [mastery, levelUps] = await Promise.all([
      // Over 1,000 concepts on one exam doesn't happen; PostgREST would cut there.
      admin.from('concept_mastery').select('*').eq('user_id', userId).eq('exam_id', row.exam_id),
      admin.from('daily_completions').select('concept_slug').eq('user_id', userId).eq('exam_id', row.exam_id).eq('day', today),
    ])
    // Never plan from a failed read: every concept would look New.
    if (mastery.error) throw new Error(mastery.error.message)
    if (levelUps.error) throw new Error(levelUps.error.message)
    // A concept still New may have its level in the completions alone; the app looks there too.
    const stillNew = (mastery.data ?? [])
      .filter((r: { state: string }) => r.state === 'new')
      .map((r: { concept_slug: string }) => r.concept_slug)
    const completions = stillNew.length > 0
      ? await admin.from('daily_completions').select('concept_slug, to_state, at')
        .eq('user_id', userId).in('concept_slug', stillNew).order('at', { ascending: false })
      : { data: [], error: null }
    if (completions.error) throw new Error(completions.error.message)
    const built = planForDay({
      examId: row.exam_id,
      data,
      config,
      examDate: row.target_date,
      masteryRecords: mastery.data ?? [],
      completions: completions.data ?? [],
      todaysLevelUps: (levelUps.data ?? []).map((l: { concept_slug: string }) => l.concept_slug),
      timeZone,
      now,
      cached,
    })
    if (!built) return cached
    if (!built.fresh) return built.plan
    // Only over the plan that was read: the app may have built today's meanwhile,
    // and then that one is the day's plan.
    let write = admin.from('exam_progress')
      .update({ study_plan_cache: built.plan })
      .eq('user_id', userId).eq('exam_id', row.exam_id)
    write = cached.generatedDate
      ? write.eq('study_plan_cache->>generatedDate', cached.generatedDate)
      : write.is('study_plan_cache->>generatedDate', null)
    const { data: written, error } = await write.select('exam_id')
    if (error) throw new Error(error.message)
    if (written?.length) return built.plan
    const { data: current } = await admin.from('exam_progress')
      .select('study_plan_cache').eq('user_id', userId).eq('exam_id', row.exam_id).maybeSingle()
    return current?.study_plan_cache ?? built.plan
  } catch (err) {
    console.error(`plan for ${row.exam_id} not built: ${err instanceof Error ? err.message : String(err)}`)
    return cached
  }
}

// ── Email composition ─────────────────────────────────────────────────────────

function daysBetweenISO(fromISO: string, toISO: string): number {
  const from = Date.parse(`${fromISO}T00:00:00Z`)
  const to = Date.parse(`${toISO}T00:00:00Z`)
  if (Number.isNaN(from) || Number.isNaN(to)) return 0
  return Math.round((to - from) / 86_400_000)
}

function buildSection(examId: string, plan: EmailPlanSnapshot, today: string, clips: PodcastClips): ExamSection | null {
  // A study vacation day: the plan asks for nothing, so neither does the email.
  if (isVacationDay(plan, today)) return null
  const { learn: concepts, review: reviewConcepts } = emailConceptLists(plan, today)
  if (concepts.length === 0 && reviewConcepts.length === 0) return null

  // The plan's own day count, as the app shows it. Review mode has no
  // schedule (its totalDays is 1), so it has no day line.
  const scheduled = plan.status !== 'review_mode'
  const readyDate = plan.effectiveReadyDate
  const pacing: Pacing = {
    status: plan.status,
    day: scheduled && plan.dayNumber ? plan.dayNumber : null,
    total: scheduled && plan.totalDays ? plan.totalDays : null,
    daysToReady: scheduled && readyDate && readyDate >= today ? daysBetweenISO(today, readyDate) : null,
  }

  // The app's episode reads the concepts Today lists and no others (planSessionEpisode in quiz/src/lib/podcast.ts).
  const episode = plan.status === 'review_mode'
    ? planEpisode(concepts, reviewConcepts, plan.status, clips)
    : planEpisode([...concepts, ...reviewConcepts], [], plan.status, clips)

  return {
    examId,
    label: examLabel(examId),
    concepts,
    reviewConcepts,
    pacing,
    catchUp: !!plan.generatedDate && plan.generatedDate < today,
    episode: episode.concepts > 0 ? { minutes: episodeMinutesLabel(episode.seconds), concepts: episode.concepts } : null,
    // The app's own Today's Plan quiz: every concept listed, or in review mode
    // the plan's review list (planConceptsToday in quiz/src/lib/planCompletion.ts).
    quizUrl: quizUrl(examId, plan.status === 'review_mode' ? plan.reviewConcepts ?? [] : [...concepts, ...reviewConcepts]),
  }
}

// The Listen button opens the Dashboard on this exam with its episode up
// (`?episode=`). Same utm_source as the session link, so reminder_opened counts
// it; utm_content tells the two buttons apart.
function episodeUrl(examId: string): string {
  return `${APP_URL}/dashboard?episode=${encodeURIComponent(examId)}&${UTM}&utm_content=podcast`
}

// The email is today's study plan, and the study plan is a Pro feature, so the
// email is Pro too. Mirror of the client-side isActivePro check
// (useSubscription.ts); the stored tier value is still `premium` — see the note
// on SubscriptionTier there. An opt-in kept from a lapsed subscription stays in
// user_email_prefs and simply isn't sent until the account is Pro again.
// A renewal being retried (`past_due`) keeps Pro, as in the app.
function isActivePro(tier: string, status: string, periodEnd: string | null): boolean {
  if (tier !== 'premium') return false
  if (status !== 'active' && status !== 'past_due') return false
  if (!periodEnd) return true
  return new Date(periodEnd).getTime() > Date.now()
}

// ── Handler ───────────────────────────────────────────────────────────────────

interface PrefsRow {
  user_id: string
  daily_plan_email: boolean
  send_hour_local: number
  timezone: string
  last_sent_date: string | null
}

Deno.serve(async (req: Request) => {
  if (req.method !== 'POST') return new Response('Method not allowed', { status: 405 })

  const cronSecret = Deno.env.get('DAILY_PLAN_EMAIL_CRON_SECRET')
  if (!cronSecret || req.headers.get('x-cron-secret') !== cronSecret) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const resendKey = Deno.env.get('RESEND_API_KEY')
  if (!resendKey) return Response.json({ error: 'RESEND_API_KEY not configured' }, { status: 500 })
  const from = Deno.env.get('DAILY_PLAN_EMAIL_FROM') ?? DEFAULT_FROM

  // Manual-test escape hatch (still behind the cron secret): { "force": true }
  // sends to matching users regardless of the current hour / last_sent_date.
  // Add "user_id" to limit the run to one account, so a smoke test doesn't
  // email every opted-in user.
  let force = false
  let onlyUserId: string | null = null
  try {
    const body = await req.json()
    force = body?.force === true
    if (typeof body?.user_id === 'string' && body.user_id) onlyUserId = body.user_id
  } catch { /* empty body from cron */ }

  const admin = createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
  )

  let prefsQuery = admin
    .from('user_email_prefs')
    .select('user_id, daily_plan_email, send_hour_local, timezone, last_sent_date')
    .eq('daily_plan_email', true)
  if (onlyUserId) prefsQuery = prefsQuery.eq('user_id', onlyUserId)
  const { data: prefs, error: prefsErr } = await prefsQuery
  if (prefsErr) return Response.json({ error: prefsErr.message }, { status: 500 })

  // The podcast's recordings, read once per run (empty → no Listen buttons).
  const podcastClips = await loadPodcastClips(Deno.env.get('SUPABASE_URL')!)

  const planData: PlanDataCache = new Map()
  const now = new Date()
  let sent = 0
  let skipped = 0
  const errors: string[] = []

  for (const row of (prefs ?? []) as PrefsRow[]) {
    try {
      const { date: localDate, hour: localHour } = localDateHour(row.timezone || 'UTC', now)
      if (!force && localHour !== row.send_hour_local) { skipped++; continue }
      if (!force && row.last_sent_date === localDate) { skipped++; continue }

      const { data: sub, error: subErr } = await admin
        .from('user_subscriptions')
        .select('tier, status, current_period_end')
        .eq('user_id', row.user_id)
        .maybeSingle()
      if (subErr) throw new Error(subErr.message)
      if (!sub || !isActivePro(sub.tier, sub.status, sub.current_period_end)) { skipped++; continue }

      // Only the exams the reader is studying — the ones the Dashboard shows.
      // A plan stays cached on the row after an exam is removed or passed, so
      // a cached plan alone would mail every exam the account ever had.
      const { data: examRows, error: examErr } = await admin
        .from('exam_progress')
        .select('exam_id, target_date, study_plan_config, study_plan_cache')
        .eq('user_id', row.user_id)
        .eq('status', 'in_progress')
        .not('study_plan_cache', 'is', null)
      if (examErr) throw new Error(examErr.message)

      const plans = await Promise.all(((examRows ?? []) as ExamRow[]).map(async r =>
        [r.exam_id, await planToMail(admin, row.user_id, r, localDate, row.timezone || 'UTC', now, planData)] as const))
      const sections = plans
        .map(([examId, plan]) => buildSection(examId, plan, localDate, podcastClips))
        .filter((s): s is ExamSection => s !== null)
      if (sections.length === 0) { skipped++; continue }

      const { data: userData, error: userErr } = await admin.auth.admin.getUserById(row.user_id)
      const email = userData?.user?.email
      if (userErr || !email) throw new Error(userErr?.message ?? 'no email on account')

      const message = dailyPlanEmail(sections, localDate, { session: SESSION_URL, settings: PREFS_URL, episode: episodeUrl })
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${resendKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from,
          to: [email],
          ...message,
        }),
      })
      if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`)

      const { error: markErr } = await admin
        .from('user_email_prefs')
        .update({ last_sent_date: localDate, updated_at: new Date().toISOString() })
        .eq('user_id', row.user_id)
      if (markErr) throw new Error(markErr.message)

      sent++
    } catch (err) {
      errors.push(`${row.user_id}: ${err instanceof Error ? err.message : String(err)}`)
    }
  }

  return Response.json({ checked: prefs?.length ?? 0, sent, skipped, errors })
})

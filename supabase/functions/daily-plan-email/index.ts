// daily-plan-email: sends each opted-in reader, every morning, Today's session
// for each exam they are studying. Free for every account; a Pro reader's
// session is their study plan, with its pacing line and the Listen button.
//
// Invoked hourly by pg_cron (supabase/migrations/20260721_daily_plan_email.sql)
// with an x-cron-secret header. Each run picks the readers whose local clock —
// per the timezone stored on their user_email_prefs row — reads their chosen
// send_hour_local, reads each exam's session as the app saved it on
// exam_progress.next_session (docs/daily-plan-email.md), and sends via Resend.
// last_sent_date (the reader's local calendar date) makes retried or duplicate
// runs idempotent.
//
// The same function answers the email's unsubscribe link: a POST carrying
// `u` and `t` (the account and its signed token), from the mail client's
// one-click unsubscribe (RFC 8058) or the app's Turn it off page.
//
// Required secrets (supabase secrets set):
//   DAILY_PLAN_EMAIL_CRON_SECRET — must match the vault secret used by the cron job
//   RESEND_API_KEY               — Resend API key
//   DAILY_PLAN_EMAIL_FROM        — optional From header override
//   DAILY_PLAN_EMAIL_UNSUBSCRIBE_SECRET — optional key for unsubscribe tokens
//                                  (the cron secret when unset)
//
// The helpers marked "Mirrored" below are verbatim copies of the tested source
// of truth in quiz/src/lib/dailyEmail.ts and quiz/src/lib/podcast.ts — this
// function cannot import from quiz/src. quiz/src/lib/duplicationContracts.test.ts
// runs each copy against the originals' vectors.

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const APP_URL = 'https://quiz.actuarialnotes.com'
// Every link into the app carries UTM parameters: GA4 credits the visit to this
// email, and the app reads `utm_source` on boot to fire `reminder_opened`
// (roadmap L1). The source must be a key of REMINDER_SOURCES in
// quiz/src/lib/learningSignals.ts — learningSignals.test.ts reads this file to
// hold the two together. utm_content tells the links apart.
const UTM = 'utm_source=daily-plan-email&utm_medium=email&utm_campaign=study-plan'
// The email's settings: `?reminders=1` opens the Daily email popup over Today.
// No UTM: a visit to change the time isn't a study session.
const PREFS_URL = `${APP_URL}/dashboard?reminders=1`
const DEFAULT_FROM = 'Actuarial Notes <notifications@actuarialnotes.com>'

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

/** Start: Today on this exam, pressing Start once its session is built. */
function startUrl(examId: string): string {
  return `${APP_URL}/dashboard?start=${encodeURIComponent(examId)}&${UTM}&utm_content=start`
}

/** A concept's own page. */
function conceptUrl(name: string): string {
  const slug = encodeURIComponent(name.trim()).replace(/%20/g, '+')
  return `${APP_URL}/wiki/concept/${slug}?${UTM}&utm_content=concept`
}

/** The Listen button opens Today on this exam with its episode up (`?episode=`). */
function episodeUrl(examId: string): string {
  return `${APP_URL}/dashboard?episode=${encodeURIComponent(examId)}&${UTM}&utm_content=podcast`
}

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
}

function examLabel(key: string): string {
  const named = EXAM_LABEL_EXCEPTIONS[key]
  if (named) return named
  return `Exam ${key.replace(/^(CAS|CIA|FSA)-/, '')}`
}

// ── Mirrored from quiz/src/lib/dailyEmail.ts (tested there) ──────────────────
//
// deriveTodaysConcepts and describePacing: a Pro reader whose exam has no
// saved session yet (an exam not opened on Today since the email changed) is
// sent the cached study plan's concepts instead.

interface EmailPlanSnapshot {
  generatedDate?: string
  todaysConcepts?: string[]
  assignments?: Array<{ conceptName?: string; scheduledDate?: string }>
  reviewConcepts?: string[]
  status?: string
  dayNumber?: number
  totalDays?: number
  daysRemaining?: number
  effectiveReadyDate?: string
  config?: { targetReadyDate?: string | null; planStartDate?: string | null } | null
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

function describePacing(status: string | undefined): string {
  switch (status) {
    case 'on_track': return 'On track'
    case 'ahead': return 'Ahead of schedule'
    case 'behind': return 'Behind schedule'
    case 'review_mode': return 'Every concept is at Level 3'
    case 'target_passed': return 'Past your ready date, paced to your exam date'
    default: return ''
  }
}

const MAX_EMAIL_CONCEPTS = 12

// ── The session (mirrored from quiz/src/lib/dailyEmail.ts) ───────────────────

/** A Pro reader's pacing line: the plan's day and status on that day. */
interface EmailPacing {
  dayNumber: number
  totalDays: number
  status: string
}

/** One day's session for one exam, as the email shows it. */
interface EmailSessionDay {
  /** How long the session is, in minutes. */
  minutes: number
  /** Missed questions to fix. */
  fix: number
  /** The concepts behind those questions, at most a few. */
  fixConcepts: string[]
  learn: string[]
  review: string[]
  /** Everything in it has been tried (only ever true of today's). */
  finished?: boolean
  /** A paid plan's pacing; absent for a free reader. */
  pacing?: EmailPacing | null
}

interface EmailSessionSnapshot {
  v: 1
  /** When it was written (ISO): the exam last shown on Today leads the email. */
  writtenAt: string
  /** By local day (YYYY-MM-DD): today's session and tomorrow's. */
  days: Record<string, EmailSessionDay>
}

/** Most concepts behind the Fix row the email names. */
const MAX_FIX_CONCEPTS = 3

/** A stored snapshot, read field by field; null when it isn't one. */
function parseEmailSession(raw: unknown): EmailSessionSnapshot | null {
  if (!raw || typeof raw !== 'object') return null
  const v = raw as Record<string, unknown>
  if (v.v !== 1 || typeof v.writtenAt !== 'string' || !v.days || typeof v.days !== 'object') return null
  const names = (x: unknown): string[] => (Array.isArray(x) ? x.filter((s): s is string => typeof s === 'string' && s.trim() !== '') : [])
  const days: Record<string, EmailSessionDay> = {}
  for (const [day, entry] of Object.entries(v.days as Record<string, unknown>)) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || !entry || typeof entry !== 'object') continue
    const e = entry as Record<string, unknown>
    if (typeof e.minutes !== 'number' || !(e.minutes > 0)) continue
    const p = e.pacing as Record<string, unknown> | null | undefined
    const pacing = p && typeof p.dayNumber === 'number' && typeof p.totalDays === 'number' && typeof p.status === 'string'
      ? { dayNumber: p.dayNumber, totalDays: p.totalDays, status: p.status }
      : null
    days[day] = {
      minutes: Math.round(e.minutes),
      fix: typeof e.fix === 'number' && e.fix > 0 ? Math.floor(e.fix) : 0,
      fixConcepts: names(e.fixConcepts).slice(0, MAX_FIX_CONCEPTS),
      learn: names(e.learn),
      review: names(e.review),
      finished: e.finished === true,
      pacing,
    }
  }
  return Object.keys(days).length > 0 ? { v: 1, writtenAt: v.writtenAt, days } : null
}

/** The session picked for a day, and whether it was saved on an earlier one. */
interface PickedSession {
  day: EmailSessionDay
  carried: boolean
}

/**
 * The session to send on `today`: the one saved for today, or else the latest
 * saved for a day before it (a reader away for a few days still has their next
 * concepts waiting; `carried` says so). Null when there is none, when today's is
 * already finished, or when it holds nothing.
 */
function emailSessionFor(snapshot: EmailSessionSnapshot, today: string): PickedSession | null {
  const own = snapshot.days[today]
  let pick: EmailSessionDay | null = null
  let carried = false
  if (own) {
    if (own.finished) return null
    pick = own
  } else {
    const earlier = Object.keys(snapshot.days).filter(d => d < today).sort()
    const last = earlier[earlier.length - 1]
    if (last) {
      pick = snapshot.days[last]
      carried = true
    }
  }
  if (!pick || pick.fix + pick.learn.length + pick.review.length === 0) return null
  return { day: pick, carried }
}

/** One exam's line of the subject, as `emailSubject` reads it. */
interface EmailSubjectPart {
  label: string
  minutes: number | null
  learn: number
  review: number
  fix: number
}

/**
 * The email's subject: what the first exam's session holds, so each day's
 * email reads differently in the inbox. "Exam P today: 25 minutes, 4 new
 * concepts"; with more exams, "… and Exam 5".
 */
function emailSubject(parts: EmailSubjectPart[]): string {
  const first = parts[0]
  if (!first) return 'Your session today'
  const what: string[] = []
  if (first.minutes) what.push(`${first.minutes} minutes`)
  if (first.learn > 0) what.push(`${first.learn} new ${first.learn === 1 ? 'concept' : 'concepts'}`)
  else if (first.review > 0) what.push(`${first.review} to review`)
  else if (first.fix > 0) what.push(`${first.fix} ${first.fix === 1 ? 'mistake' : 'mistakes'} to fix`)
  const head = what.length > 0 ? `${first.label} today: ${what.join(', ')}` : `${first.label} today`
  const rest = parts.slice(1).map(p => p.label)
  if (rest.length === 0) return head
  if (rest.length === 1) return `${head}, and ${rest[0]}`
  return `${head}, and ${rest.length} more exams`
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

// ── Email composition ─────────────────────────────────────────────────────────

interface ExamSection {
  examId: string
  label: string
  /** The session's length; null for a plan sent without a saved session. */
  minutes: number | null
  fix: number
  fixConcepts: string[]
  learn: string[]
  review: string[]
  /** "51 days to your exam", or empty. */
  examLine: string
  /** A Pro reader's pacing, or empty. */
  pacingLine: string
  /** Saved on an earlier day than today: the reader hasn't opened Today since. */
  carried: boolean
  /** Today's episode, for a Pro reader when any of the concepts is recorded. */
  episode: { minutes: string } | null
  /** When the session was saved: the exam last shown on Today leads. */
  writtenAt: string
}

function daysBetweenISO(fromISO: string, toISO: string): number {
  const from = Date.parse(`${fromISO}T00:00:00Z`)
  const to = Date.parse(`${toISO}T00:00:00Z`)
  if (Number.isNaN(from) || Number.isNaN(to)) return 0
  return Math.round((to - from) / 86_400_000)
}

function examLine(targetDate: string | null, today: string): string {
  if (!targetDate || targetDate < today) return ''
  const days = daysBetweenISO(today, targetDate)
  return days === 0 ? 'Your exam is today' : days === 1 ? 'Your exam is tomorrow' : `${days} days to your exam`
}

function pacingLine(p: EmailPacing | null | undefined): string {
  if (!p) return ''
  const pieces: string[] = []
  if (p.status !== 'review_mode' && p.dayNumber > 0 && p.totalDays > 0) pieces.push(`Day ${p.dayNumber} of ${p.totalDays}`)
  const pacing = describePacing(p.status)
  if (pacing) pieces.push(pacing)
  return pieces.join(' · ')
}

interface ExamRow {
  exam_id: string
  target_date: string | null
  next_session: unknown
  study_plan_cache: EmailPlanSnapshot | null
}

function buildSection(row: ExamRow, today: string, isPro: boolean, clips: PodcastClips): ExamSection | null {
  const examId = row.exam_id
  const snapshot = parseEmailSession(row.next_session)
  let section: Omit<ExamSection, 'episode' | 'examLine' | 'examId' | 'label'> | null = null
  let status: string | undefined
  if (snapshot) {
    // The session as Today built it. A session already finished today, or
    // holding nothing, sends nothing for this exam.
    const picked = emailSessionFor(snapshot, today)
    if (!picked) return null
    const { day, carried } = picked
    status = day.pacing?.status
    section = {
      minutes: day.minutes,
      fix: day.fix,
      fixConcepts: day.fixConcepts,
      learn: day.learn,
      review: day.review,
      pacingLine: isPro ? pacingLine(day.pacing) : '',
      carried,
      writtenAt: snapshot.writtenAt,
    }
  } else if (isPro && row.study_plan_cache) {
    // No saved session yet: a Pro reader's cached plan, as the email sent before.
    const plan = row.study_plan_cache
    const concepts = deriveTodaysConcepts(plan, today)
    const listed = new Set(concepts.map(c => c.toLowerCase()))
    const review = (plan.reviewConcepts ?? []).filter(c => typeof c === 'string' && !listed.has(c.toLowerCase()))
    if (concepts.length + review.length === 0) return null
    status = plan.status
    section = {
      minutes: null,
      fix: 0,
      fixConcepts: [],
      learn: plan.status === 'review_mode' ? [] : concepts,
      review: plan.status === 'review_mode' ? [...concepts, ...review] : review,
      pacingLine: plan.status && plan.dayNumber && plan.totalDays
        ? pacingLine({ status: plan.status, dayNumber: plan.dayNumber, totalDays: plan.totalDays })
        : '',
      carried: false,
      writtenAt: '',
    }
  }
  if (!section) return null
  const episode = isPro ? planEpisode([...section.learn, ...section.review], [], status, clips) : null
  return {
    ...section,
    examId,
    label: examLabel(examId),
    examLine: examLine(row.target_date, today),
    episode: episode && episode.concepts > 0 ? { minutes: episodeMinutesLabel(episode.seconds) } : null,
  }
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

/** "A", "A and B", "A, B and C". */
function andList(items: string[]): string {
  if (items.length <= 1) return items.join('')
  return `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`
}

function plural(n: number, one: string, many: string): string {
  return `${n} ${n === 1 ? one : many}`
}

/** The preview line under the subject: what the first exam's session asks. */
function preheader(s: ExamSection): string {
  const parts: string[] = []
  if (s.fix > 0) parts.push(`fix ${plural(s.fix, 'mistake', 'mistakes')}`)
  if (s.learn.length > 0) parts.push(`learn ${s.learn[0]}${s.learn.length > 1 ? ` and ${s.learn.length - 1} more` : ''}`)
  if (s.review.length > 0) parts.push(`review ${s.review.length}`)
  const line = andList(parts)
  return line ? `${line.charAt(0).toUpperCase()}${line.slice(1)}.` : ''
}

function fixText(s: ExamSection): string {
  return s.fixConcepts.length > 0
    ? `Questions you missed, on ${andList(s.fixConcepts)}.`
    : "Questions you missed and haven't answered right since."
}

// Black and white (docs/redesign-spec.md): one filled button an exam, the rest
// outlined or text. Colours are inline, as email clients need; the meta tags
// tell a client in dark mode the email has no dark scheme of its own, so it
// inverts it whole rather than piece by piece.
const INK = '#111111'
const MUTED = '#6b6b6b'
const LINE = '#d9d9d9'
const FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif"

function conceptLinks(names: string[]): string {
  const shown = names.slice(0, MAX_EMAIL_CONCEPTS)
  const extra = names.length - shown.length
  const links = shown.map(n =>
    `<a href="${escapeHtml(conceptUrl(n))}" style="color:${INK};text-decoration:underline;text-decoration-color:${LINE};">${escapeHtml(n)}</a>`)
  return links.join(', ') + (extra > 0 ? `<span style="color:${MUTED};">, and ${extra} more</span>` : '')
}

function renderRow(label: string, count: string, body: string): string {
  return `
      <tr><td style="padding:14px 0;border-top:1px solid ${LINE};">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
          <td style="font-size:15px;font-weight:700;color:${INK};">${label}</td>
          <td align="right" style="font-size:15px;font-weight:600;color:${MUTED};">${count}</td>
        </tr></table>
        <div style="margin-top:4px;font-size:16px;line-height:1.5;color:${INK};">${body}</div>
      </td></tr>`
}

function renderSection(s: ExamSection, first: boolean): string {
  const heading = s.minutes ? `${escapeHtml(s.label)} &middot; ${s.minutes} minutes` : escapeHtml(s.label)
  const facts = [s.examLine, s.carried ? 'Saved on your last visit' : ''].filter(Boolean).join(' · ')
  const rows = [
    s.fix > 0 ? renderRow('Fix mistakes', plural(s.fix, 'question', 'questions'), escapeHtml(fixText(s))) : '',
    s.learn.length > 0 ? renderRow('Learn', `${s.learn.length} new`, conceptLinks(s.learn)) : '',
    s.review.length > 0 ? renderRow('Review', plural(s.review.length, 'concept', 'concepts'), conceptLinks(s.review)) : '',
  ].join('')
  return `
    <div style="margin-top:${first ? 6 : 40}px;">
      <div style="font-size:${first ? 28 : 24}px;font-weight:800;line-height:1.15;color:${INK};">${heading}</div>
      ${facts ? `<div style="margin-top:6px;font-size:15px;color:${MUTED};">${escapeHtml(facts)}</div>` : ''}
      ${s.pacingLine ? `<div style="margin-top:4px;font-size:15px;color:${MUTED};">${escapeHtml(s.pacingLine)}</div>` : ''}
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:16px;border-bottom:1px solid ${LINE};">${rows}
      </table>
      <a href="${escapeHtml(startUrl(s.examId))}" style="display:block;margin-top:18px;padding:15px;background:${INK};color:#ffffff;border-radius:14px;text-align:center;font-weight:700;font-size:17px;text-decoration:none;">Start ${escapeHtml(s.label)}</a>
      ${s.episode ? `<a href="${escapeHtml(episodeUrl(s.examId))}" style="display:block;margin-top:10px;padding:13px;border:1.5px solid ${INK};border-radius:14px;text-align:center;font-weight:700;font-size:16px;color:${INK};text-decoration:none;">Listen to today&rsquo;s plan &middot; ${escapeHtml(s.episode.minutes)}</a>` : ''}
    </div>`
}

function renderHtml(sections: ExamSection[], friendlyDate: string, hour: string, offUrl: string): string {
  return `<!doctype html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light only"><meta name="supported-color-schemes" content="light only"></head>
<body style="margin:0;background:#ffffff;">
  <div style="display:none;max-height:0;overflow:hidden;">${escapeHtml(preheader(sections[0]))}</div>
  <div style="font-family:${FONT};max-width:520px;margin:0 auto;padding:28px 20px 32px;background:#ffffff;color:${INK};">
    <div style="font-size:13px;font-weight:700;">Actuarial Notes</div>
    <div style="margin-top:22px;font-size:14px;color:${MUTED};">${escapeHtml(friendlyDate)}</div>
    ${sections.map((s, i) => renderSection(s, i === 0)).join('')}
    <p style="margin-top:36px;font-size:13px;line-height:1.5;color:${MUTED};">
      You get this at ${escapeHtml(hour)} because you turned on the daily email.<br>
      <a href="${PREFS_URL}" style="color:${MUTED};">Change the time</a> &middot;
      <a href="${escapeHtml(offUrl)}" style="color:${MUTED};">Turn it off</a>
    </p>
  </div>
</body></html>`
}

function renderText(sections: ExamSection[], friendlyDate: string, hour: string, offUrl: string): string {
  const lines: string[] = [friendlyDate, '']
  for (const s of sections) {
    lines.push(s.minutes ? `${s.label} · ${s.minutes} minutes` : s.label)
    const facts = [s.examLine, s.carried ? 'Saved on your last visit' : ''].filter(Boolean).join(' · ')
    if (facts) lines.push(facts)
    if (s.pacingLine) lines.push(s.pacingLine)
    if (s.fix > 0) lines.push(`Fix mistakes (${plural(s.fix, 'question', 'questions')}): ${fixText(s)}`)
    const list = (names: string[]) => {
      const shown = names.slice(0, MAX_EMAIL_CONCEPTS).join(', ')
      return names.length > MAX_EMAIL_CONCEPTS ? `${shown}, and ${names.length - MAX_EMAIL_CONCEPTS} more` : shown
    }
    if (s.learn.length > 0) lines.push(`Learn (${s.learn.length} new): ${list(s.learn)}`)
    if (s.review.length > 0) lines.push(`Review (${plural(s.review.length, 'concept', 'concepts')}): ${list(s.review)}`)
    lines.push(`Start ${s.label}: ${startUrl(s.examId)}`)
    if (s.episode) lines.push(`Listen to today's plan (${s.episode.minutes}): ${episodeUrl(s.examId)}`)
    lines.push('')
  }
  lines.push(`You get this at ${hour} because you turned on the daily email.`)
  lines.push(`Change the time: ${PREFS_URL}`)
  lines.push(`Turn it off: ${offUrl}`)
  return lines.join('\n')
}

/** "8:00 am", as Settings shows the hour (hourValue in quiz/src/lib/you.ts). */
function hourLabel(hour: number): string {
  const h = ((Math.floor(hour) % 24) + 24) % 24
  return `${h % 12 === 0 ? 12 : h % 12}:00 ${h < 12 ? 'am' : 'pm'}`
}

// ── Unsubscribe ───────────────────────────────────────────────────────────────

async function unsubscribeToken(userId: string, secret: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    'raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'],
  )
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(`daily-plan-email:${userId}`))
  return Array.from(new Uint8Array(sig)).map(b => b.toString(16).padStart(2, '0')).join('')
}

/** Constant-time comparison of two hex tokens. */
function sameToken(a: string, b: string): boolean {
  if (a.length !== b.length) return false
  let diff = 0
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i)
  return diff === 0
}

// Pro readers get their study plan's pacing and the Listen button. Mirror of
// the client-side isActivePro check (useSubscription.ts); the stored tier value
// is still `premium` — see the note on SubscriptionTier there.
function isActivePro(tier: string, status: string, periodEnd: string | null): boolean {
  if (tier !== 'premium') return false
  if (status !== 'active') return false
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
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS })
  if (req.method !== 'POST') return new Response('Method not allowed', { status: 405 })

  const cronSecret = Deno.env.get('DAILY_PLAN_EMAIL_CRON_SECRET')
  const unsubscribeSecret = Deno.env.get('DAILY_PLAN_EMAIL_UNSUBSCRIBE_SECRET') || cronSecret
  const supabaseUrl = Deno.env.get('SUPABASE_URL')!
  const admin = createClient(supabaseUrl, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!)

  // ── Unsubscribe: `u` and `t` in the query (the mail client's one-click POST)
  // or in a JSON body (the app's Turn it off page). Needs no cron secret: the
  // token is the proof, and all it can do is turn the email off.
  const url = new URL(req.url)
  let body: Record<string, unknown> = {}
  try { body = await req.json() } catch { /* a form body, or the cron's empty one */ }
  const unsubUser = url.searchParams.get('u') ?? (typeof body.u === 'string' ? body.u : null)
  const unsubToken = url.searchParams.get('t') ?? (typeof body.t === 'string' ? body.t : null)
  if (unsubUser || unsubToken) {
    if (!unsubscribeSecret || !unsubUser || !unsubToken ||
        !sameToken(unsubToken, await unsubscribeToken(unsubUser, unsubscribeSecret))) {
      return Response.json({ error: 'This link is not valid.' }, { status: 400, headers: CORS })
    }
    const { error } = await admin
      .from('user_email_prefs')
      .update({ daily_plan_email: false, offered: true, updated_at: new Date().toISOString() })
      .eq('user_id', unsubUser)
    if (error) return Response.json({ error: 'The email could not be turned off. Try again in a minute.' }, { status: 500, headers: CORS })
    return Response.json({ off: true }, { headers: CORS })
  }

  if (!cronSecret || req.headers.get('x-cron-secret') !== cronSecret) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const resendKey = Deno.env.get('RESEND_API_KEY')
  if (!resendKey) return Response.json({ error: 'RESEND_API_KEY not configured' }, { status: 500 })
  const from = Deno.env.get('DAILY_PLAN_EMAIL_FROM') ?? DEFAULT_FROM

  // Manual-test escape hatch (still behind the cron secret): { "force": true }
  // sends to matching readers regardless of the current hour / last_sent_date.
  // Add "user_id" to limit the run to one account, so a smoke test doesn't
  // email every opted-in reader.
  const force = body.force === true
  const onlyUserId = typeof body.user_id === 'string' && body.user_id ? body.user_id : null

  let prefsQuery = admin
    .from('user_email_prefs')
    .select('user_id, daily_plan_email, send_hour_local, timezone, last_sent_date')
    .eq('daily_plan_email', true)
  if (onlyUserId) prefsQuery = prefsQuery.eq('user_id', onlyUserId)
  const { data: prefs, error: prefsErr } = await prefsQuery
  if (prefsErr) return Response.json({ error: prefsErr.message }, { status: 500 })

  // The podcast's recordings, read once per run (empty → no Listen buttons).
  const podcastClips = await loadPodcastClips(supabaseUrl)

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
      const isPro = !!sub && isActivePro(sub.tier, sub.status, sub.current_period_end)

      // Only the exams the reader is studying — the ones the exam switcher
      // lists. A removed or passed exam keeps its saved session, so the status
      // is what keeps it out.
      const { data: examRows, error: examErr } = await admin
        .from('exam_progress')
        .select('exam_id, target_date, next_session, study_plan_cache')
        .eq('user_id', row.user_id)
        .eq('status', 'in_progress')
      if (examErr) throw new Error(examErr.message)

      const sections = ((examRows ?? []) as ExamRow[])
        .map(r => buildSection(r, localDate, isPro, podcastClips))
        .filter((s): s is ExamSection => s !== null)
        // The exam last shown on Today first: the exam in focus, as a rule.
        .sort((a, b) => b.writtenAt.localeCompare(a.writtenAt))
      if (sections.length === 0) { skipped++; continue }

      const { data: userData, error: userErr } = await admin.auth.admin.getUserById(row.user_id)
      const email = userData?.user?.email
      if (userErr || !email) throw new Error(userErr?.message ?? 'no email on account')

      const friendlyDate = new Intl.DateTimeFormat('en-US', {
        timeZone: row.timezone || 'UTC', weekday: 'long', month: 'long', day: 'numeric',
      }).format(now)
      const hour = hourLabel(row.send_hour_local)

      // One-click unsubscribe (RFC 8058), which Gmail and Yahoo ask of bulk
      // senders: the mail client POSTs to this function with the token.
      const token = unsubscribeSecret ? await unsubscribeToken(row.user_id, unsubscribeSecret) : null
      const qs = token ? `u=${encodeURIComponent(row.user_id)}&t=${token}` : ''
      const offUrl = token ? `${APP_URL}/dashboard?email-off=1&${qs}` : PREFS_URL
      const headers: Record<string, string> = token
        ? {
            'List-Unsubscribe': `<${supabaseUrl.replace(/\/+$/, '')}/functions/v1/daily-plan-email?${qs}>`,
            'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click',
          }
        : {}

      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${resendKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from,
          to: [email],
          subject: emailSubject(sections.map(s => ({
            label: s.label, minutes: s.minutes, learn: s.learn.length, review: s.review.length, fix: s.fix,
          }))),
          html: renderHtml(sections, friendlyDate, hour, offUrl),
          text: renderText(sections, friendlyDate, hour, offUrl),
          headers,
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

// Daily study-plan email — pure core.
//
// A daily email that lists what the study plan has scheduled for today is
// sent server-side by the `daily-plan-email` Supabase edge function
// (supabase/functions/daily-plan-email/index.ts), driven by an hourly pg_cron
// job (supabase/migrations/20260721_daily_plan_email.sql). The edge function
// runs in Deno and cannot import from quiz/src, so the derivation logic lives
// here as the pure, *tested* source of truth and is mirrored verbatim in the
// edge function — the same duplication contract as the league math mirrored
// into SQL (docs/leagues.md). If you change anything here, update the mirror.
//
// The core problem: the plan is generated client-side and cached to
// exam_progress.study_plan_cache when the user opens the app — but the email
// goes out *before* they open the app, so the cache is usually from an earlier
// day. `deriveTodaysConcepts` reconstructs today's list from that stale cache
// using the plan's forward schedule (`assignments` carries every upcoming
// session with its scheduledDate — see docs/study-plan-generation.md).

/** Structural subset of the StudyPlan JSONB cached in exam_progress.
 * Fields are optional because the cache may predate newer plan versions. */
export interface EmailPlanSnapshot {
  generatedDate?: string
  todaysConcepts?: string[]
  assignments?: Array<{ conceptName?: string; scheduledDate?: string }>
  reviewConcepts?: string[]
  status?: string
  dayNumber?: number
  totalDays?: number
  daysRemaining?: number
  effectiveReadyDate?: string
  config?: { targetReadyDate?: string | null } | null
}

/**
 * What the plan says to study on `today` (YYYY-MM-DD, in the user's timezone).
 *
 * - Cache generated today (another device already rebuilt it): use its
 *   todaysConcepts verbatim.
 * - Cache from an earlier day: collect every assignment scheduled after the
 *   generation day up to and including today (catch-up for skipped days),
 *   deduped, in schedule order. Assignments *on* the generation day are
 *   excluded — they were that day's list, shown in the app that day.
 * - Cache from the future (clock skew) or missing fields: empty.
 */
export function deriveTodaysConcepts(plan: EmailPlanSnapshot, today: string): string[] {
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

/** Human phrasing for the plan's pacing status, used as the email's status line. */
export function describePacing(status: string | undefined): string {
  switch (status) {
    case 'on_track': return 'On track'
    case 'ahead': return 'Ahead of schedule'
    case 'behind': return 'Behind schedule'
    case 'review_mode': return 'Every concept is at Level 3'
    case 'target_passed': return 'Past your ready date, paced to your exam date'
    default: return ''
  }
}

/** Cap for concepts listed in full in the email body; the rest collapse to "+N more". */
export const MAX_EMAIL_CONCEPTS = 12

// ── Send-time helpers ─────────────────────────────────────────────────────────

/** Default local hour (24h) at which the daily email is sent. */
export const DEFAULT_SEND_HOUR = 8

/** IANA timezone of this browser, for storing on the prefs row. */
export function detectTimezone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'
  } catch {
    return 'UTC'
  }
}

/**
 * Calendar date (YYYY-MM-DD) and hour (0–23) of `now` in `timeZone`.
 * Invalid/unknown timezones fall back to UTC rather than throwing — the edge
 * function mirror uses this so one bad row can't break the whole send run.
 */
export function localDateHour(timeZone: string, now: Date = new Date()): { date: string; hour: number } {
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

/** "8:00 AM" -style label for the Settings hour picker. */
export function formatHourLabel(hour: number): string {
  const h12 = hour % 12 === 0 ? 12 : hour % 12
  return `${h12}:00 ${hour < 12 ? 'AM' : 'PM'}`
}

// ── The session the email sends ───────────────────────────────────────────────
//
// Today's session is built in the browser (lib/todaySession.ts), from the
// syllabus order, the reader's mastery and their missed questions, none of
// which the server can rebuild alone. So whenever Today shows an exam, the app
// saves that exam's session for today and for tomorrow on
// `exam_progress.next_session`, and the email reads it as it is: what the email
// lists is what Start on Today opens. The same snapshot serves free and Pro
// readers; a Pro reader's is today's study plan, with its pacing.

/** A Pro reader's pacing line: the plan's day and status on that day. */
export interface EmailPacing {
  dayNumber: number
  totalDays: number
  status: string
}

/** One day's session for one exam, as the email shows it. */
export interface EmailSessionDay {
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

export interface EmailSessionSnapshot {
  v: 1
  /** When it was written (ISO): the exam last shown on Today leads the email. */
  writtenAt: string
  /** By local day (YYYY-MM-DD): today's session and tomorrow's. */
  days: Record<string, EmailSessionDay>
}

/** Most concepts behind the Fix row the email names. */
export const MAX_FIX_CONCEPTS = 3

/** A stored snapshot, read field by field; null when it isn't one. */
export function parseEmailSession(raw: unknown): EmailSessionSnapshot | null {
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
export interface PickedSession {
  day: EmailSessionDay
  carried: boolean
}

/**
 * The session to send on `today`: the one saved for today, or else the latest
 * saved for a day before it (a reader away for a few days still has their next
 * concepts waiting; `carried` says so). Null when there is none, when today's is
 * already finished, or when it holds nothing.
 */
export function emailSessionFor(snapshot: EmailSessionSnapshot, today: string): PickedSession | null {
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
export interface EmailSubjectPart {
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
export function emailSubject(parts: EmailSubjectPart[]): string {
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

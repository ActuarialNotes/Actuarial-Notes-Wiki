// exam-countdown-email: one email, once per exam date, to an early planner —
// an account that set its exam date more than 60 days before the exam and
// hasn't practiced since the day it signed up — when the exam comes within 60
// days. It links to Today on that exam. docs/exam-countdown-email.md.
//
// Invoked daily by pg_cron (supabase/migrations/20261214_exam_countdown_email.sql)
// with the same x-cron-secret as daily-plan-email. Each run:
//   1. reads the exams being studied whose date is 7 to 60 days away (UTC);
//   2. per account, applies countdownExams (mirrored below) to its sign-up date,
//      whether it has answered a question since that day, its opt-out and the
//      send log;
//   3. claims each exam date in exam_countdown_emails, sends one email naming
//      them, and gives the claims back if the send fails.
//
// It sends nothing unless EXAM_COUNTDOWN_EMAIL_LIVE is `on`: until then every
// run is a dry run that reports whom it would email (id prefixes, exams and
// days, never an address). A `{ "dry_run": true }` body forces one; add
// `"user_id"` to limit a run to one account.
//
// The unsubscribe link is this function too: GET or POST with `?unsubscribe=
// <user id>&sig=<HMAC of it>` sets user_email_prefs.exam_countdown_email to
// false. The HMAC key is the cron secret, so a link can't be made for another
// account.
//
// Secrets: DAILY_PLAN_EMAIL_CRON_SECRET, RESEND_API_KEY, DAILY_PLAN_EMAIL_FROM
// (optional), EXAM_COUNTDOWN_EMAIL_LIVE (`on` to send).
//
// countdownDaysBetween, countdownKey, countdownExams and countdownSubject are
// mirrored verbatim from quiz/src/lib/examCountdown.ts, which this function
// can't import; duplicationContracts.test.ts runs this copy against the same
// vectors.

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const APP_URL = 'https://quiz.actuarialnotes.com'
const DEFAULT_FROM = 'Actuarial Notes <notifications@actuarialnotes.com>'
// The source must be a key of REMINDER_SOURCES in quiz/src/lib/learningSignals.ts,
// which has the app fire reminder_opened and reminder_session for the visit;
// learningSignals.test.ts reads this file to hold the two together.
const UTM = 'utm_source=exam-countdown-email&utm_medium=email&utm_campaign=exam-countdown'

/** Today on one exam: `?exam=` puts it in view (pages/Dashboard.tsx). */
function todayUrl(examId: string): string {
  return `${APP_URL}/dashboard?exam=${encodeURIComponent(examId)}&${UTM}`
}

// ── Mirrored from quiz/src/lib/examCountdown.ts (tested there) ───────────────

const COUNTDOWN_DAYS = 60
const EARLY_LEAD_DAYS = 60
const LAST_SEND_DAYS = 7

interface CountdownAccount {
  signupDate: string
  practicedSince: boolean
  optedOut: boolean
}
interface CountdownExamRow {
  examId: string
  status: string
  targetDate: string | null
}
interface CountdownExam {
  examId: string
  targetDate: string
  daysLeft: number
}

function countdownDaysBetween(fromISO: string, toISO: string): number {
  const from = Date.parse(`${fromISO}T00:00:00Z`)
  const to = Date.parse(`${toISO}T00:00:00Z`)
  if (Number.isNaN(from) || Number.isNaN(to)) return 0
  return Math.round((to - from) / 86_400_000)
}

function countdownKey(examId: string, targetDate: string): string {
  return `${examId}|${targetDate}`
}

function countdownExams(
  account: CountdownAccount,
  exams: readonly CountdownExamRow[],
  sentKeys: ReadonlySet<string>,
  today: string,
): CountdownExam[] {
  if (account.optedOut || account.practicedSince) return []
  const out: CountdownExam[] = []
  for (const e of exams) {
    if (e.status !== 'in_progress' || !e.targetDate) continue
    if (countdownDaysBetween(account.signupDate, e.targetDate) <= EARLY_LEAD_DAYS) continue
    const daysLeft = countdownDaysBetween(today, e.targetDate)
    if (daysLeft < LAST_SEND_DAYS || daysLeft > COUNTDOWN_DAYS) continue
    if (sentKeys.has(countdownKey(e.examId, e.targetDate))) continue
    out.push({ examId: e.examId, targetDate: e.targetDate, daysLeft })
  }
  return out.sort((a, b) => a.daysLeft - b.daysLeft || a.examId.localeCompare(b.examId))
}

function countdownSubject(exams: readonly { label: string; daysLeft: number }[]): string {
  if (exams.length === 0) return ''
  const days = (n: number) => (n === 1 ? '1 day' : `${n} days`)
  const first = exams[0]
  if (exams.every(e => e.daysLeft === first.daysLeft)) {
    const names = exams.map(e => e.label)
    const joined = names.length === 1
      ? names[0]
      : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`
    return `${joined} ${names.length === 1 ? 'is' : 'are'} ${days(first.daysLeft)} away`
  }
  const more = exams.length - 1
  return `${first.label} is ${days(first.daysLeft)} away, and ${more} more exam${more === 1 ? '' : 's'}`
}

// ── Names, dates and Pro (as daily-plan-email has them) ──────────────────────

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
  const code = key.replace(/^(CAS|CIA|FSA)-/, '')
  // A CIA module (ACIA-M1, PC-M2) and a VEE aren't exams; their pages are
  // titled by the code alone (isSyllabusPage in quiz/src/lib/wikiParser.ts).
  if (/-M\d$/.test(code) || code.startsWith('VEE-')) return code
  return `Exam ${code}`
}

/** "Thursday, February 4", read at UTC noon so no zone moves the day. */
function friendlyDate(iso: string): string {
  return new Intl.DateTimeFormat('en-US', {
    timeZone: 'UTC', weekday: 'long', month: 'long', day: 'numeric',
  }).format(new Date(`${iso}T12:00:00Z`))
}

function isActivePro(tier: string, status: string, periodEnd: string | null): boolean {
  if (tier !== 'premium') return false
  if (status !== 'active' && status !== 'past_due') return false
  if (!periodEnd) return true
  return new Date(periodEnd).getTime() > Date.now()
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

// ── The unsubscribe link ─────────────────────────────────────────────────────

async function signature(secret: string, userId: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    'raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'],
  )
  const mac = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(`exam-countdown:${userId}`))
  return Array.from(new Uint8Array(mac), b => b.toString(16).padStart(2, '0')).join('')
}

function unsubscribeUrl(functionUrl: string, userId: string, sig: string): string {
  return `${functionUrl}?unsubscribe=${encodeURIComponent(userId)}&sig=${sig}`
}

// ── The email ────────────────────────────────────────────────────────────────

interface Named extends CountdownExam {
  label: string
}

function renderHtml(exams: Named[], pro: boolean, stopUrl: string): string {
  const button = pro ? "Open Today's Study Plan" : "Start today's session"
  const line = pro
    ? "Today's Study Plan is paced to that date. Each day's session is the next part of it."
    : "Today has a session ready for this exam, sized to the time you have."
  const sections = exams.map(e => `
    <div style="margin:20px 0;padding:16px 20px;border:1px solid #e5e7eb;border-radius:12px;">
      <h2 style="margin:0;font-size:16px;color:#111827;">${escapeHtml(e.label)}</h2>
      <p style="margin:6px 0 0;font-size:14px;color:#374151;">Your exam date is ${escapeHtml(friendlyDate(e.targetDate))}, ${e.daysLeft} days from today.</p>
      <p style="margin:6px 0 0;font-size:14px;color:#374151;">${escapeHtml(line)}</p>
      <a href="${escapeHtml(todayUrl(e.examId))}" style="display:inline-block;margin-top:14px;padding:8px 16px;background:#111827;color:#ffffff;border-radius:8px;text-decoration:none;font-size:14px;font-weight:600;">${escapeHtml(button)}</a>
    </div>`).join('')
  return `
  <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;max-width:560px;margin:0 auto;padding:24px 16px;">
    <h1 style="font-size:20px;color:#111827;margin:0;">${escapeHtml(countdownSubject(exams))}</h1>
    ${sections}
    <p style="margin-top:28px;font-size:12px;color:#9ca3af;">
      We send this once for each exam date you set, when the exam is 60 days away or less.
      <a href="${escapeHtml(stopUrl)}" style="color:#6b7280;">Stop these emails</a>.
    </p>
  </div>`
}

function renderText(exams: Named[], pro: boolean, stopUrl: string): string {
  const button = pro ? "Open Today's Study Plan" : "Start today's session"
  const lines = [
    countdownSubject(exams),
    '',
  ]
  for (const e of exams) {
    lines.push(e.label)
    lines.push(`Your exam date is ${friendlyDate(e.targetDate)}, ${e.daysLeft} days from today.`)
    lines.push(`${button}: ${todayUrl(e.examId)}`)
    lines.push('')
  }
  lines.push('We send this once for each exam date you set, when the exam is 60 days away or less.')
  lines.push(`Stop these emails: ${stopUrl}`)
  return lines.join('\n')
}

// ── Handler ──────────────────────────────────────────────────────────────────

interface ExamRow {
  user_id: string
  exam_id: string
  status: string
  target_date: string | null
}

function addDays(iso: string, n: number): string {
  const d = new Date(`${iso}T00:00:00Z`)
  d.setUTCDate(d.getUTCDate() + n)
  return d.toISOString().slice(0, 10)
}

Deno.serve(async (req: Request) => {
  const cronSecret = Deno.env.get('DAILY_PLAN_EMAIL_CRON_SECRET')
  if (!cronSecret) return Response.json({ error: 'Not configured' }, { status: 500 })
  const supabaseUrl = Deno.env.get('SUPABASE_URL')!
  const admin = createClient(supabaseUrl, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!)
  const url = new URL(req.url)

  // The unsubscribe link (a GET from the email, or the one-click POST a mail
  // client sends for List-Unsubscribe-Post).
  const unsubscribe = url.searchParams.get('unsubscribe')
  if (unsubscribe) {
    const sig = url.searchParams.get('sig') ?? ''
    if (sig !== await signature(cronSecret, unsubscribe)) {
      return new Response('This link is not valid.', { status: 400 })
    }
    const { error } = await admin
      .from('user_email_prefs')
      .upsert({ user_id: unsubscribe, exam_countdown_email: false, updated_at: new Date().toISOString() })
    if (error) return new Response('Something went wrong. Try the link again.', { status: 500 })
    return new Response("Done. You won't get exam date emails from Actuarial Notes again.", {
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    })
  }

  if (req.method !== 'POST') return new Response('Method not allowed', { status: 405 })
  if (req.headers.get('x-cron-secret') !== cronSecret) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }

  let dryRun = Deno.env.get('EXAM_COUNTDOWN_EMAIL_LIVE') !== 'on'
  let onlyUserId: string | null = null
  try {
    const body = await req.json()
    if (body?.dry_run === true) dryRun = true
    if (typeof body?.user_id === 'string' && body.user_id) onlyUserId = body.user_id
  } catch { /* empty body from cron */ }

  const resendKey = Deno.env.get('RESEND_API_KEY')
  if (!dryRun && !resendKey) return Response.json({ error: 'RESEND_API_KEY not configured' }, { status: 500 })
  const from = Deno.env.get('DAILY_PLAN_EMAIL_FROM') ?? DEFAULT_FROM
  const functionUrl = `${supabaseUrl.replace(/\/+$/, '')}/functions/v1/exam-countdown-email`

  const today = new Date().toISOString().slice(0, 10)
  let examQuery = admin
    .from('exam_progress')
    .select('user_id, exam_id, status, target_date')
    .eq('status', 'in_progress')
    .gte('target_date', addDays(today, LAST_SEND_DAYS))
    .lte('target_date', addDays(today, COUNTDOWN_DAYS))
  if (onlyUserId) examQuery = examQuery.eq('user_id', onlyUserId)
  const { data: examRows, error: examErr } = await examQuery
  if (examErr) return Response.json({ error: examErr.message }, { status: 500 })

  const byUser = new Map<string, ExamRow[]>()
  for (const r of (examRows ?? []) as ExamRow[]) {
    const list = byUser.get(r.user_id) ?? []
    list.push(r)
    byUser.set(r.user_id, list)
  }

  let sent = 0
  let skipped = 0
  const wouldSend: Array<{ user: string; exams: Array<{ exam: string; days: number }> }> = []
  const errors: string[] = []

  for (const [userId, rows] of byUser) {
    try {
      const { data: userData, error: userErr } = await admin.auth.admin.getUserById(userId)
      const user = userData?.user
      if (userErr || !user) throw new Error(userErr?.message ?? 'no such account')
      // Only a confirmed address: an unconfirmed one may not be the reader's.
      if (!user.email || !user.email_confirmed_at) { skipped++; continue }
      const signupDate = user.created_at.slice(0, 10)

      const [{ data: prefs }, { data: later, error: answersErr }, { data: sentRows, error: sentErr }] = await Promise.all([
        admin.from('user_email_prefs').select('exam_countdown_email').eq('user_id', userId).maybeSingle(),
        admin.from('question_responses').select('id')
          .eq('user_id', userId).gte('answered_at', `${addDays(signupDate, 1)}T00:00:00Z`).limit(1),
        admin.from('exam_countdown_emails').select('exam_id, target_date').eq('user_id', userId),
      ])
      if (answersErr) throw new Error(answersErr.message)
      if (sentErr) throw new Error(sentErr.message)

      const exams = countdownExams(
        {
          signupDate,
          practicedSince: (later ?? []).length > 0,
          optedOut: prefs?.exam_countdown_email === false,
        },
        rows.map(r => ({ examId: r.exam_id, status: r.status, targetDate: r.target_date })),
        new Set((sentRows ?? []).map(s => countdownKey(s.exam_id as string, s.target_date as string))),
        today,
      )
      if (exams.length === 0) { skipped++; continue }

      if (dryRun) {
        wouldSend.push({ user: userId.slice(0, 8), exams: exams.map(e => ({ exam: e.examId, days: e.daysLeft })) })
        continue
      }

      // Claim each exam date first, so a run that overlaps another sends once.
      const { data: claimed, error: claimErr } = await admin
        .from('exam_countdown_emails')
        .upsert(
          exams.map(e => ({ user_id: userId, exam_id: e.examId, target_date: e.targetDate })),
          { onConflict: 'user_id,exam_id,target_date', ignoreDuplicates: true },
        )
        .select('exam_id, target_date')
      if (claimErr) throw new Error(claimErr.message)
      const mine = new Set((claimed ?? []).map(c => countdownKey(c.exam_id as string, c.target_date as string)))
      const named: Named[] = exams
        .filter(e => mine.has(countdownKey(e.examId, e.targetDate)))
        .map(e => ({ ...e, label: examLabel(e.examId) }))
      if (named.length === 0) { skipped++; continue }

      const { data: sub } = await admin
        .from('user_subscriptions')
        .select('tier, status, current_period_end')
        .eq('user_id', userId)
        .maybeSingle()
      const pro = !!sub && isActivePro(sub.tier, sub.status, sub.current_period_end)
      const stopUrl = unsubscribeUrl(functionUrl, userId, await signature(cronSecret, userId))

      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${resendKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from,
          to: [user.email],
          subject: countdownSubject(named),
          html: renderHtml(named, pro, stopUrl),
          text: renderText(named, pro, stopUrl),
          headers: {
            'List-Unsubscribe': `<${stopUrl}>`,
            'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click',
          },
        }),
      })
      if (!res.ok) {
        // Give the claims back so tomorrow's run tries again.
        for (const e of named) {
          await admin.from('exam_countdown_emails').delete()
            .eq('user_id', userId).eq('exam_id', e.examId).eq('target_date', e.targetDate)
        }
        throw new Error(`Resend ${res.status}: ${await res.text()}`)
      }
      sent++
    } catch (err) {
      errors.push(`${userId.slice(0, 8)}: ${err instanceof Error ? err.message : String(err)}`)
    }
  }

  return Response.json({ dry_run: dryRun, checked: byUser.size, sent, skipped, would_send: wouldSend, errors })
})

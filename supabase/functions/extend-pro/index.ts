// extend-pro: the maintainer gives an account more Pro time, records it and
// tells the reader (docs/pro-extensions.md). Called by
// quiz/scripts/extend-pro.mjs, never by the app.
//
// Two actions, both POST with `x-admin-secret: <PRO_GRANT_SECRET>`:
//
//   { "action": "lookup", "email": "…" }
//     → the account's id, its Pro row and the exam dates it has set, which the
//       script turns into "through the next sitting" with lib/proExtension.ts
//       and the app's own sittings table.
//
//   { "action": "grant", "user_id": "…", "through": "2027-02-15",
//     "exam_id": "FM", "sitting_start": "2027-02-04", "sitting_end": "2027-02-15",
//     "note": "…", "notify": true, "dry_run": false }
//     → Pro to the end of `through` anywhere on earth (UTC-12), a
//       pro_extensions row (what the app's notice and Pro sheet read) and,
//       with `notify`, one email.
//
// It only ever adds time, and it refuses an account billed through Stripe: the
// webhook owns that row and would overwrite the extension on the next event.
//
// Secrets: PRO_GRANT_SECRET, RESEND_API_KEY, DAILY_PLAN_EMAIL_FROM (optional).
// Deployed with --no-verify-jwt: the caller carries the secret, not a session.

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const APP_URL = 'https://quiz.actuarialnotes.com'
const DEFAULT_FROM = 'Actuarial Notes <notifications@actuarialnotes.com>'

type Admin = ReturnType<typeof createClient>

function json(body: unknown, status = 200) {
  return Response.json(body, { status })
}

// ── Mirrored from quiz/src/lib/proExtension.ts and exam-countdown-email ─────

function endOfDayAnywhere(date: string): string {
  return new Date(`${date}T23:59:59-12:00`).toISOString()
}

function longDate(date: string): string {
  return new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', year: 'numeric', month: 'long', day: 'numeric' })
    .format(new Date(`${date}T12:00:00Z`))
}

function sittingSpan(start: string, end: string): string {
  if (start === end) return longDate(start)
  if (start.slice(0, 7) === end.slice(0, 7)) {
    const month = new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', month: 'long' }).format(new Date(`${start}T12:00:00Z`))
    return `${month} ${Number(start.slice(8))} to ${Number(end.slice(8))}, ${end.slice(0, 4)}`
  }
  return `${longDate(start)} to ${longDate(end)}`
}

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
  if (/-M\d$/.test(code) || code.startsWith('VEE-')) return code
  return `Exam ${code}`
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string))
}

// ── The email ────────────────────────────────────────────────────────────────

interface Grant {
  through: string
  examId: string | null
  sittingStart: string | null
  sittingEnd: string | null
  note: string | null
}

function subject(g: Grant): string {
  return `Your Pro subscription has been extended to ${longDate(g.through)}`
}

function heading(g: Grant): string {
  return `Congratulations! Your Pro subscription has been extended to ${longDate(g.through)}.`
}

// Mirrors extensionCovers in quiz/src/lib/proExtension.ts.
function bodyLines(g: Grant): string[] {
  const exam = g.examId ? examLabel(g.examId) : null
  const span = g.sittingStart && g.sittingEnd ? `, ${sittingSpan(g.sittingStart, g.sittingEnd)}` : ''
  const covers = exam
    ? `We’ve extended your Actuarial Notes Pro to cover your ${exam} sitting${span}.`
    : 'We’ve extended your Actuarial Notes Pro.'
  return [`${covers} You can see the expiry date any time in Settings.`]
}

function renderHtml(g: Grant): string {
  const p = (s: string) => `<p style="margin:12px 0 0;font-size:15px;line-height:1.5;color:#111827;">${escapeHtml(s)}</p>`
  const note = g.note
    ? `<p style="margin:20px 0 0;padding:12px 16px;border:1px solid #e5e7eb;border-radius:12px;font-size:15px;line-height:1.5;color:#111827;">${escapeHtml(g.note)}</p>`
    : ''
  return `
  <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;max-width:560px;margin:0 auto;padding:24px 16px;">
    <h1 style="font-size:20px;color:#111827;margin:0;">${escapeHtml(heading(g))}</h1>
    ${bodyLines(g).map(p).join('')}
    ${note}
    ${p('Thank you for your support.')}
    <a href="${APP_URL}/dashboard" style="display:inline-block;margin-top:20px;padding:10px 18px;background:#111827;color:#ffffff;border-radius:8px;text-decoration:none;font-size:15px;font-weight:600;">Open Today</a>
  </div>`
}

function renderText(g: Grant): string {
  return [heading(g), '', ...bodyLines(g), ...(g.note ? ['', g.note] : []), '', 'Thank you for your support.', '', `Open Today: ${APP_URL}/dashboard`].join('\n')
}

// ── Actions ──────────────────────────────────────────────────────────────────

async function findUserByEmail(admin: Admin, email: string) {
  const wanted = email.trim().toLowerCase()
  for (let page = 1; page <= 50; page++) {
    const { data, error } = await admin.auth.admin.listUsers({ page, perPage: 1000 })
    if (error) throw new Error(error.message)
    const hit = data.users.find(u => (u.email ?? '').toLowerCase() === wanted)
    if (hit) return hit
    if (data.users.length < 1000) return null
  }
  return null
}

async function lookup(admin: Admin, email: string) {
  const user = await findUserByEmail(admin, email)
  if (!user) return json({ error: 'No account with that email.' }, 404)
  const [{ data: sub }, { data: exams, error: examErr }] = await Promise.all([
    admin.from('user_subscriptions')
      .select('tier, status, current_period_end, stripe_subscription_id')
      .eq('user_id', user.id).maybeSingle(),
    admin.from('exam_progress').select('exam_id, status, target_date').eq('user_id', user.id),
  ])
  if (examErr) return json({ error: examErr.message }, 500)
  return json({
    user_id: user.id,
    email_confirmed: !!user.email_confirmed_at,
    subscription: sub
      ? { tier: sub.tier, status: sub.status, current_period_end: sub.current_period_end, billed: !!sub.stripe_subscription_id }
      : null,
    exams: exams ?? [],
  })
}

const DATE = /^\d{4}-\d{2}-\d{2}$/

async function grant(admin: Admin, body: Record<string, unknown>) {
  const userId = typeof body.user_id === 'string' ? body.user_id : ''
  const through = typeof body.through === 'string' ? body.through : ''
  if (!userId || !DATE.test(through)) return json({ error: 'Give user_id and through (YYYY-MM-DD).' }, 400)
  const opt = (k: string) => (typeof body[k] === 'string' && body[k] ? body[k] as string : null)
  const g: Grant = {
    through,
    examId: opt('exam_id'),
    sittingStart: opt('sitting_start'),
    sittingEnd: opt('sitting_end'),
    note: opt('note'),
  }
  if ((g.sittingStart && !DATE.test(g.sittingStart)) || (g.sittingEnd && !DATE.test(g.sittingEnd))) {
    return json({ error: 'sitting_start and sitting_end are dates (YYYY-MM-DD).' }, 400)
  }
  if (g.note && g.note.length > 280) return json({ error: 'The note is over 280 characters.' }, 400)
  const notify = body.notify !== false
  const dryRun = body.dry_run === true
  const until = endOfDayAnywhere(through)

  const { data: userData, error: userErr } = await admin.auth.admin.getUserById(userId)
  const user = userData?.user
  if (userErr || !user) return json({ error: 'No such account.' }, 404)

  const { data: sub, error: subErr } = await admin
    .from('user_subscriptions')
    .select('tier, status, current_period_end, stripe_subscription_id')
    .eq('user_id', userId)
    .maybeSingle()
  if (subErr) return json({ error: subErr.message }, 500)

  if (sub?.tier === 'premium' && sub.status !== 'canceled' && sub.stripe_subscription_id) {
    return json({ error: 'This account pays through Stripe; extend it there (a trial period or a coupon), not here.' }, 409)
  }
  const now = Date.now()
  const currentEnd = (sub?.current_period_end as string | null | undefined) ?? null
  const activeEnd = sub?.tier === 'premium' && (sub.status === 'active' || sub.status === 'past_due') && currentEnd
    ? new Date(currentEnd).getTime()
    : now
  if (new Date(until).getTime() <= Math.max(activeEnd, now)) {
    return json({ error: `Pro already runs to ${currentEnd}; ${until} adds no time.` }, 409)
  }

  const plan = {
    user: userId.slice(0, 8),
    previous_end: currentEnd,
    new_end: until,
    through,
    exam: g.examId,
    email: notify ? (user.email_confirmed_at ? 'will send' : 'address not confirmed, not sending') : 'not asked',
  }
  if (dryRun) return json({ dry_run: true, ...plan })

  const { error: upErr } = await admin.from('user_subscriptions').upsert(
    {
      user_id: userId,
      tier: 'premium',
      status: 'active',
      current_period_end: until,
      stripe_subscription_id: null,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'user_id' },
  )
  if (upErr) return json({ error: `Pro not extended: ${upErr.message}` }, 500)

  const { data: row, error: insErr } = await admin
    .from('pro_extensions')
    .insert({
      user_id: userId,
      previous_end: currentEnd,
      new_end: until,
      through_date: through,
      exam_id: g.examId,
      sitting_start: g.sittingStart,
      sitting_end: g.sittingEnd,
      note: g.note,
    })
    .select('id')
    .single()
  if (insErr || !row) {
    // Put the account back as it was, so a grant is never left unrecorded.
    if (sub) {
      await admin.from('user_subscriptions').update({
        tier: sub.tier, status: sub.status, current_period_end: currentEnd,
        stripe_subscription_id: sub.stripe_subscription_id, updated_at: new Date().toISOString(),
      }).eq('user_id', userId)
    } else {
      await admin.from('user_subscriptions').delete().eq('user_id', userId)
    }
    return json({ error: `Pro not extended (record failed): ${insErr?.message ?? 'no row'}` }, 500)
  }

  let emailed = false
  let emailError: string | null = null
  if (notify && user.email && user.email_confirmed_at) {
    const resendKey = Deno.env.get('RESEND_API_KEY')
    if (!resendKey) {
      emailError = 'RESEND_API_KEY not configured'
    } else {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${resendKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: Deno.env.get('DAILY_PLAN_EMAIL_FROM') ?? DEFAULT_FROM,
          to: [user.email],
          subject: subject(g),
          html: renderHtml(g),
          text: renderText(g),
        }),
      })
      if (res.ok) {
        emailed = true
        await admin.from('pro_extensions').update({ emailed_at: new Date().toISOString() }).eq('id', row.id)
      } else {
        emailError = `Resend ${res.status}: ${await res.text()}`
      }
    }
  }

  return json({ extended: true, id: row.id, ...plan, emailed, email_error: emailError })
}

Deno.serve(async (req: Request) => {
  if (req.method !== 'POST') return new Response('Method not allowed', { status: 405 })
  const secret = Deno.env.get('PRO_GRANT_SECRET')
  if (!secret) return json({ error: 'PRO_GRANT_SECRET not configured' }, 500)
  if (req.headers.get('x-admin-secret') !== secret) return json({ error: 'Unauthorized' }, 401)

  let body: Record<string, unknown> = {}
  try {
    body = await req.json()
  } catch {
    return json({ error: 'Send a JSON body.' }, 400)
  }

  const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!)
  try {
    if (body.action === 'lookup' && typeof body.email === 'string') return await lookup(admin, body.email)
    if (body.action === 'grant') return await grant(admin, body)
    return json({ error: 'action is "lookup" (with email) or "grant".' }, 400)
  } catch (err) {
    return json({ error: err instanceof Error ? err.message : String(err) }, 500)
  }
})

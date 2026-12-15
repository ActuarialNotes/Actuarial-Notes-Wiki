// report-reply — email a reader the reply to their report (docs/verification.md,
// "The reader's write path").
//
// Two ways in:
//
//   POST { report_id } with an admin's session (the app's Send reply, after
//   `admin_reply_report` has saved the reply): checks the caller with
//   `is_report_admin()`, reads the report, and emails the reader the reply,
//   with *Choose in the app* (a link to You › Your reports) and, when the reply
//   asks to publish, *Keep it private*. Marks `reply_emailed_at`.
//
//   GET ?report=<id>&choice=private&sig=<HMAC>: the email's *Keep it private*
//   link. A GET only shows a page with one button, because mail scanners open
//   links on their own; the button POSTs the same query, which records the
//   choice. The HMAC key is the cron secret, as for the countdown email's
//   unsubscribe link, so a link can't be made for another report.
//
// The account's email address is read with the service role and used only as
// the To address; it is never written anywhere.

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const APP_URL = 'https://quiz.actuarialnotes.com'
const DEFAULT_FROM = 'Actuarial Notes <notifications@actuarialnotes.com>'
const UTM = 'utm_source=report-reply-email&utm_medium=email&utm_campaign=report-reply'

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
}

// Mirrored from quiz/src/lib/reportReplies.ts (OUTCOMES), whose test reads this file.
const OUTCOME_LABELS: Record<string, string> = {
  'fixed': 'Fixed',
  'not a mistake': 'Not a mistake',
  'need detail': 'Need more detail',
  'looking into it': 'Looking into it',
}

/** "Exam PA question pa-an-001", "Ratemaking": what the report was about, in words. */
function pageName(contentPath: string): string {
  const path = contentPath.replace(/^\.?\//, '')
  const file = path.split('/').pop()?.replace(/\.md$/, '') ?? path
  const bank = path.match(/^questions\/exam-([^/]+)\//)
  if (bank) return `Exam ${bank[1].toUpperCase()} question ${file}`
  return file
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

function friendlyDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })
}

async function signature(secret: string, reportId: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    'raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'],
  )
  const mac = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(`report-private:${reportId}`))
  return Array.from(new Uint8Array(mac), b => b.toString(16).padStart(2, '0')).join('')
}

function page(message: string, form?: string): Response {
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>Actuarial Notes</title></head>
<body style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;max-width:480px;margin:48px auto;padding:0 20px;color:#111;">
<p style="font-size:17px;line-height:1.5;">${escapeHtml(message)}</p>${form ?? ''}
</body></html>`
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } })
}

interface ReportRow {
  id: string
  user_id: string | null
  content_path: string
  body: string
  created_at: string
  outcome: string | null
  reply: string | null
  replied_at: string | null
  ask_publish: boolean
  publish_choice: string | null
  synced_to_log: boolean
}

function renderHtml(r: ReportRow, appUrl: string, privateUrl: string | null): string {
  const outcome = r.outcome ? OUTCOME_LABELS[r.outcome] ?? '' : ''
  const ask = privateUrl
    ? `<p style="margin:20px 0 0;font-size:15px;color:#111;">Would you like your report and this reply added to the Fact Check record of ${escapeHtml(pageName(r.content_path))}? Nothing is published unless you choose to.</p>
    <a href="${escapeHtml(appUrl)}" style="display:block;margin-top:16px;padding:14px 16px;background:#111;color:#fff;border-radius:999px;text-decoration:none;text-align:center;font-size:15px;font-weight:600;">Choose in the app</a>
    <a href="${escapeHtml(privateUrl)}" style="display:block;margin-top:10px;padding:12px 16px;border:1px solid #d4d4d4;color:#111;border-radius:999px;text-decoration:none;text-align:center;font-size:15px;font-weight:600;">Keep it private</a>`
    : `<a href="${escapeHtml(appUrl)}" style="display:block;margin-top:20px;padding:14px 16px;background:#111;color:#fff;border-radius:999px;text-decoration:none;text-align:center;font-size:15px;font-weight:600;">Open your reports</a>`
  return `
  <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;max-width:560px;margin:0 auto;padding:24px 16px;color:#111;">
    <h1 style="font-size:20px;margin:0;">Your report on ${escapeHtml(pageName(r.content_path))} got a reply</h1>
    <p style="margin:16px 0 0;font-size:14px;color:#555;">You wrote on ${escapeHtml(friendlyDate(r.created_at))}: “${escapeHtml(r.body.slice(0, 300))}”</p>
    <div style="margin-top:16px;padding:14px 16px;border:1px solid #111;border-radius:12px;">
      ${outcome ? `<p style="margin:0 0 6px;font-size:13px;font-weight:600;">${escapeHtml(outcome)}</p>` : ''}
      <p style="margin:0;font-size:15px;line-height:1.5;white-space:pre-wrap;">${escapeHtml(r.reply ?? '')}</p>
    </div>
    ${ask}
    <p style="margin-top:28px;font-size:12px;color:#777;">You can change your answer later under You › Your reports.</p>
  </div>`
}

function renderText(r: ReportRow, appUrl: string, privateUrl: string | null): string {
  const outcome = r.outcome ? OUTCOME_LABELS[r.outcome] ?? '' : ''
  const lines = [
    `Your report on ${pageName(r.content_path)} got a reply`,
    '',
    `You wrote on ${friendlyDate(r.created_at)}: "${r.body.slice(0, 300)}"`,
    '',
    ...(outcome ? [outcome] : []),
    r.reply ?? '',
    '',
  ]
  if (privateUrl) {
    lines.push(`Would you like your report and this reply added to the page's Fact Check record? Nothing is published unless you choose to.`)
    lines.push(`Choose in the app: ${appUrl}`)
    lines.push(`Keep it private: ${privateUrl}`)
  } else {
    lines.push(`Open your reports: ${appUrl}`)
  }
  return lines.join('\n')
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS })
  const secret = Deno.env.get('DAILY_PLAN_EMAIL_CRON_SECRET')
  if (!secret) return Response.json({ error: 'Not configured' }, { status: 500, headers: CORS })
  const supabaseUrl = Deno.env.get('SUPABASE_URL')!
  const admin = createClient(supabaseUrl, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!)
  const url = new URL(req.url)

  // ── The email's Keep it private link ─────────────────────────────────────
  const linkReport = url.searchParams.get('report')
  if (linkReport) {
    const sig = url.searchParams.get('sig') ?? ''
    if (url.searchParams.get('choice') !== 'private' || sig !== await signature(secret, linkReport)) {
      return page('This link is not valid.')
    }
    if (req.method === 'GET') {
      return page('Keep your report private? Only you and Actuarial Notes will see it.',
        `<form method="post"><button type="submit" style="margin-top:8px;padding:14px 22px;background:#111;color:#fff;border:0;border-radius:999px;font-size:15px;font-weight:600;cursor:pointer;">Keep it private</button></form>`)
    }
    const { data, error } = await admin
      .from('content_reports')
      .update({ publish_choice: 'private', publish_chosen_at: new Date().toISOString() })
      .eq('id', linkReport)
      .eq('ask_publish', true)
      .eq('synced_to_log', false)
      .select('id')
    if (error) return page('Something went wrong. Try the link again.')
    if (!data || data.length === 0) return page('This report is already in the public record, so it can’t be made private here.')
    return page('Done. Your report is private. You can change this under You › Your reports.')
  }

  // ── Send a reply ─────────────────────────────────────────────────────────
  if (req.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: CORS })
  const auth = req.headers.get('Authorization') ?? ''
  const caller = createClient(supabaseUrl, Deno.env.get('SUPABASE_ANON_KEY')!, {
    global: { headers: { Authorization: auth } },
  })
  const { data: isAdmin, error: adminError } = await caller.rpc('is_report_admin')
  if (adminError || isAdmin !== true) {
    return Response.json({ error: 'Only an admin can send a reply.' }, { status: 403, headers: CORS })
  }

  let reportId = ''
  try {
    reportId = String((await req.json())?.report_id ?? '')
  } catch { /* handled below */ }
  if (!reportId) return Response.json({ error: 'Which report?' }, { status: 400, headers: CORS })

  const { data: report, error: readError } = await admin
    .from('content_reports')
    .select('id, user_id, content_path, body, created_at, outcome, reply, replied_at, ask_publish, publish_choice, synced_to_log')
    .eq('id', reportId)
    .maybeSingle<ReportRow>()
  if (readError || !report) return Response.json({ error: 'No such report.' }, { status: 404, headers: CORS })
  if (!report.replied_at || !report.reply) {
    return Response.json({ error: 'Save a reply first.' }, { status: 400, headers: CORS })
  }
  if (!report.user_id) return Response.json({ emailed: false, reason: 'no account' }, { headers: CORS })

  const { data: account } = await admin.auth.admin.getUserById(report.user_id)
  const to = account?.user?.email
  if (!to) return Response.json({ emailed: false, reason: 'no email' }, { headers: CORS })

  const resendKey = Deno.env.get('RESEND_API_KEY')
  if (!resendKey) return Response.json({ error: 'RESEND_API_KEY not configured' }, { status: 500, headers: CORS })
  const from = Deno.env.get('DAILY_PLAN_EMAIL_FROM') ?? DEFAULT_FROM

  const appUrl = `${APP_URL}/you/reports?report=${encodeURIComponent(report.id)}&${UTM}`
  const asks = report.ask_publish && !report.synced_to_log
  const privateUrl = asks
    ? `${supabaseUrl}/functions/v1/report-reply?report=${encodeURIComponent(report.id)}&choice=private&sig=${await signature(secret, report.id)}`
    : null

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${resendKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from,
      to: [to],
      subject: `Your report on ${pageName(report.content_path)} got a reply`,
      html: renderHtml(report, appUrl, privateUrl),
      text: renderText(report, appUrl, privateUrl),
    }),
  })
  if (!res.ok) {
    return Response.json({ error: `The email didn't send (${res.status}). The reply is saved.` }, { status: 502, headers: CORS })
  }
  await admin.from('content_reports').update({ reply_emailed_at: new Date().toISOString() }).eq('id', report.id)
  return Response.json({ emailed: true }, { headers: CORS })
})

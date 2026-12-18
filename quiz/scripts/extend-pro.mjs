#!/usr/bin/env node
// Extend an account's Pro through its next exam sitting, record it, and email
// the reader (docs/pro-extensions.md). The work is the `extend-pro` edge
// function's; this script finds the sitting, from the app's own sittings table
// and lib/proExtension.ts, loaded straight into Node (22.18 or later strips
// their types).
//
//   SUPABASE_URL=https://<ref>.supabase.co PRO_GRANT_SECRET=… \
//     node scripts/extend-pro.mjs --email reader@example.com [--note "Good luck!"] [--yes]
//
// Without --yes it only shows what it would do (the function's dry run).
// --through YYYY-MM-DD sets the last day yourself instead of the next sitting.
// --no-email records the extension and shows the notice in the app, but sends
// no email.

import { parseArgs } from 'node:util'
import { EXAM_SITTINGS } from '../src/data/examSittings.ts'
import { endOfDayAnywhere, extendsPro, planSittingExtension } from '../src/lib/proExtension.ts'

const { values: a } = parseArgs({
  options: {
    email: { type: 'string' },
    through: { type: 'string' },
    note: { type: 'string' },
    'no-email': { type: 'boolean', default: false },
    yes: { type: 'boolean', default: false },
  },
})

const base = process.env.SUPABASE_URL
const secret = process.env.PRO_GRANT_SECRET
if (!a.email || !base || !secret) {
  console.error('Usage: SUPABASE_URL=… PRO_GRANT_SECRET=… node scripts/extend-pro.mjs --email <address> [--through YYYY-MM-DD] [--note "…"] [--no-email] [--yes]')
  process.exit(2)
}

async function call(body) {
  const res = await fetch(`${base.replace(/\/+$/, '')}/functions/v1/extend-pro`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-admin-secret': secret },
    body: JSON.stringify(body),
  })
  const out = await res.json().catch(() => ({ error: `HTTP ${res.status}` }))
  if (!res.ok) {
    console.error(`extend-pro: ${out.error ?? `HTTP ${res.status}`}`)
    process.exit(1)
  }
  return out
}

const account = await call({ action: 'lookup', email: a.email })
const sub = account.subscription
console.log(`Account   ${account.user_id.slice(0, 8)}…  (${account.email_confirmed ? 'email confirmed' : 'email NOT confirmed'})`)
console.log(`Pro now   ${sub ? `${sub.tier}/${sub.status}, ends ${sub.current_period_end ?? 'never'}${sub.billed ? ', billed through Stripe' : ''}` : 'none'}`)
for (const e of account.exams) console.log(`Exam      ${e.exam_id}  ${e.status}  ${e.target_date ?? '(no date)'}`)

const today = new Date().toISOString().slice(0, 10)
let grant
if (a.through) {
  grant = { through: a.through }
} else {
  const plan = planSittingExtension(account.exams, EXAM_SITTINGS, today)
  if (!plan) {
    console.error('No upcoming exam date on this account. Pass --through YYYY-MM-DD to choose the last day.')
    process.exit(1)
  }
  console.log(`Sitting   ${plan.examId} on ${plan.examDate}${plan.sittingStart ? `, window ${plan.sittingStart} to ${plan.sittingEnd}` : ' (no window on file)'}`)
  grant = { through: plan.through, exam_id: plan.examId, sitting_start: plan.sittingStart, sitting_end: plan.sittingEnd }
}

const until = endOfDayAnywhere(grant.through)
console.log(`New end   through ${grant.through}  (${until})`)
if (!extendsPro(sub?.current_period_end ?? null, until)) {
  console.error('That adds no Pro time; nothing to do.')
  process.exit(1)
}

const request = { action: 'grant', user_id: account.user_id, ...grant, note: a.note ?? null, notify: !a['no-email'], dry_run: !a.yes }
const result = await call(request)
console.log(JSON.stringify(result, null, 2))
if (!a.yes) console.log('\nDry run. Run again with --yes to extend Pro and notify the reader.')

// A paid checkout for a one-time pass → time on the account. Shared by the
// webhook and stripe-sync-session, which both report the same payment: the
// database adds a session's time once (grant_pro_pass, 20270102_pro_passes.sql).
import type Stripe from 'https://esm.sh/stripe@14.21.0?target=deno'
import type { createClient } from 'https://esm.sh/@supabase/supabase-js@2'
import { PRO_PLANS, type ProPlan } from './proPlans.ts'

type Admin = ReturnType<typeof createClient>

/** The pass a checkout session paid for; null when it isn't one, or isn't paid. */
export function paidPass(session: Pick<Stripe.Checkout.Session, 'mode' | 'payment_status' | 'metadata'>): ProPlan | null {
  if (session.mode !== 'payment' || session.payment_status === 'unpaid') return null
  return PRO_PLANS.find(p => p.id === session.metadata?.pro_plan) ?? null
}

/** Add the pass to its buyer. Throws when the database fails, so the event is sent again. */
export async function addPass(admin: Admin, session: Stripe.Checkout.Session, plan: ProPlan): Promise<void> {
  const userId = session.metadata?.supabase_user_id
  if (!userId) {
    console.error('pro pass: no account on session', session.id)
    return
  }
  const customer = typeof session.customer === 'string' ? session.customer : session.customer?.id ?? null
  // deno-lint-ignore no-explicit-any
  const { data, error } = await (admin as any).rpc('grant_pro_pass', {
    p_session: session.id, p_user: userId, p_plan: plan.id, p_months: plan.months, p_customer: customer,
  })
  if (error?.code === '23503') {
    console.warn('pro pass: user', userId, 'no longer exists; session', session.id, 'not added')
    return
  }
  if (error) throw new Error(`grant_pro_pass failed: ${error.message}`)
  if (!data) console.error('pro pass: REFUND session', session.id, '; the account already had Pro that doesn’t end or renews itself')
}

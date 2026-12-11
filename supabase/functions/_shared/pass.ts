// Pro passes: Pro for 3 or 6 months, paid once (Stripe Checkout in `payment`
// mode). Shared by stripe-create-checkout (which sells them), the webhook and
// stripe-sync-session (which both apply a paid one, once, through the
// grant_pro_pass SQL function). See docs/pro-passes.md.
//
// The months and the price are mirrored in quiz/src/lib/proPlans.ts, which the
// Upgrade page draws; proPlans.test.ts reads this file to hold them together.
import type Stripe from 'https://esm.sh/stripe@14.21.0?target=deno'
import type { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

type Admin = ReturnType<typeof createClient>

export type PassId = '3m' | '6m'

export interface PassSpec {
  months: number
  /** The secret naming the Stripe Price that charges for it. */
  priceEnv: string
  /** What the invoice says the payment was for. */
  description: string
}

export const PASSES: Record<PassId, PassSpec> = {
  '3m': { months: 3, priceEnv: 'STRIPE_PASS_3M_PRICE_ID', description: 'Actuarial Notes Pro, 3-month pass (all exams)' },
  '6m': { months: 6, priceEnv: 'STRIPE_PASS_6M_PRICE_ID', description: 'Actuarial Notes Pro, 6-month pass (all exams)' },
}

export function isPassId(value: unknown): value is PassId {
  return value === '3m' || value === '6m'
}

/** The pass a checkout session sold, or null when it sold something else. */
export function passOf(session: Stripe.Checkout.Session): PassId | null {
  if (session.mode !== 'payment') return null
  const pass = session.metadata?.pass
  return isPassId(pass) ? pass : null
}

/**
 * Apply a paid pass to its account, once per checkout session. Returns
 * `applied` (the months were added, now or by an earlier call), `unpaid` (the
 * payment hasn't cleared: a bank debit still processing), or `held` (the
 * account had a live subscription, so the months weren't added and the payment
 * needs refunding). Throws when the database fails, so the webhook is retried.
 */
export async function grantPass(
  admin: Admin,
  session: Stripe.Checkout.Session,
  userId: string,
): Promise<{ result: 'applied' | 'unpaid' | 'held' | 'not_a_pass'; proUntil: string | null }> {
  const pass = passOf(session)
  if (!pass) return { result: 'not_a_pass', proUntil: null }
  if (session.payment_status !== 'paid') return { result: 'unpaid', proUntil: null }

  const { data, error } = await admin.rpc('grant_pro_pass', {
    p_session_id: session.id,
    p_user_id: userId,
    p_pass: pass,
    p_amount_total: session.amount_total ?? null,
    p_currency: session.currency ?? null,
  })
  if (error) throw new Error(`grant_pro_pass failed: ${error.message}`)
  const proUntil = (data as { pro_until?: string | null } | null)?.pro_until ?? null
  if (!proUntil) {
    console.error('pass: checkout', session.id, 'paid for user', userId, 'who has a live subscription; refund it')
    return { result: 'held', proUntil: null }
  }
  return { result: 'applied', proUntil }
}

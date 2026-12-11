/**
 * A `user_subscriptions` row, read. Pure, so the rules for who has Pro and who
 * has a bill to manage are tested in one place (`useSubscription` applies
 * them to the database's row and to every realtime change of it).
 *
 * The rows are written by the Stripe webhook and restore-purchase
 * (`supabase/functions/_shared/subscription.ts`), which maps Stripe's statuses:
 * active or trialing → `active`; a renewal being retried → `past_due`; retries
 * over but the subscription left open (`unpaid`) → tier `premium`, status
 * `inactive`; ended → tier `free`, `canceled`. A code's Pro (redeem-beta-code)
 * is `premium` / `active` with no subscription id.
 */

/**
 * The paid tier is called **Pro** everywhere a reader can see it. The stored
 * value is still `'premium'`: it is the `user_subscriptions.tier` CHECK
 * constraint, what the Stripe webhook and `redeem-beta-code` write, and what
 * every existing subscriber's row already holds — renaming it would be a data
 * migration, not a rename. Keep the literal, read it as "Pro".
 */
export type SubscriptionTier = 'free' | 'premium'
export type SubscriptionStatus = 'active' | 'canceled' | 'past_due' | 'inactive'

/** The columns read. The last two may be missing (an older row or database). */
export interface SubscriptionRow {
  tier: string
  status: string
  current_period_end: string | null
  stripe_subscription_id?: string | null
  cancel_at_period_end?: boolean | null
}

export interface SubscriptionFields {
  tier: SubscriptionTier
  status: SubscriptionStatus
  isPro: boolean
  /**
   * The account pays through Stripe and that subscription hasn't ended, so it
   * has a billing page to manage and cancel on, whatever else it holds.
   */
  hasBilling: boolean
  /** A payment failed: being retried (still Pro) or given up on (not Pro). */
  paymentDue: boolean
  /** Cancelled on the billing page; paid, and Pro, until the period ends. */
  endsAtPeriodEnd: boolean
  /**
   * Pro that isn't billed, on an account that has bought a pass (3 or 6
   * months, paid once — lib/proPlans.ts): it ends on its date, and the billing
   * page holds the pass's invoice.
   */
  fromPass: boolean
  currentPeriodEnd: string | null
}

export const NO_SUBSCRIPTION: SubscriptionFields = {
  tier: 'free',
  status: 'inactive',
  isPro: false,
  hasBilling: false,
  paymentDue: false,
  endsAtPeriodEnd: false,
  fromPass: false,
  currentPeriodEnd: null,
}

const STATUSES: readonly SubscriptionStatus[] = ['active', 'canceled', 'past_due', 'inactive']

/**
 * Pro: the paid tier, active or with a renewal being retried (the reader keeps
 * Pro while Stripe retries the card), until the period's end.
 */
export function isActivePro(tier: string, status: string, periodEnd: string | null, now = Date.now()): boolean {
  if (tier !== 'premium') return false
  if (status !== 'active' && status !== 'past_due') return false
  if (!periodEnd) return true
  return new Date(periodEnd).getTime() > now
}

/**
 * The row, read. `boughtPass`: the account has a pass on record
 * (`pro_pass_purchases`), which says where unbilled Pro came from.
 */
export function readSubscription(row: SubscriptionRow | null, now = Date.now(), boughtPass = false): SubscriptionFields {
  if (!row) return NO_SUBSCRIPTION
  const tier: SubscriptionTier = row.tier === 'premium' ? 'premium' : 'free'
  const status: SubscriptionStatus = (STATUSES as readonly string[]).includes(row.status)
    ? row.status as SubscriptionStatus
    : 'inactive'
  const hasBilling = !!row.stripe_subscription_id && tier === 'premium' && status !== 'canceled'
  const isPro = isActivePro(tier, status, row.current_period_end, now)
  return {
    tier,
    status,
    isPro,
    hasBilling,
    paymentDue: hasBilling && (status === 'past_due' || status === 'inactive'),
    endsAtPeriodEnd: hasBilling && row.cancel_at_period_end === true,
    fromPass: boughtPass && isPro && !hasBilling,
    currentPeriodEnd: row.current_period_end,
  }
}

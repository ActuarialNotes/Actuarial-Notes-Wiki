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

/** The columns read. The optional ones may be missing (an older row or database). */
export interface SubscriptionRow {
  tier: string
  status: string
  current_period_end: string | null
  stripe_subscription_id?: string | null
  cancel_at_period_end?: boolean | null
  stripe_customer_id?: string | null
  /** When the last one-time pass ends (20270102_pro_passes.sql). */
  pass_ends_at?: string | null
  /** When this run of Pro began (Stripe's start date, or the code's redemption). */
  pro_since?: string | null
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
  /** Pro is from a one-time pass, which ends at `currentPeriodEnd` and doesn't renew. */
  hasPass: boolean
  /** The account has been to checkout, so it can have invoices, even with Pro over. */
  hasInvoices: boolean
  /** A payment failed: being retried (still Pro) or given up on (not Pro). */
  paymentDue: boolean
  /** Cancelled on the billing page; paid, and Pro, until the period ends. */
  endsAtPeriodEnd: boolean
  currentPeriodEnd: string | null
  /** When this run of Pro began; null when the row doesn't say. */
  proSince: string | null
}

export const NO_SUBSCRIPTION: SubscriptionFields = {
  tier: 'free',
  status: 'inactive',
  isPro: false,
  hasBilling: false,
  hasPass: false,
  hasInvoices: false,
  paymentDue: false,
  endsAtPeriodEnd: false,
  currentPeriodEnd: null,
  proSince: null,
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

export function readSubscription(row: SubscriptionRow | null, now = Date.now()): SubscriptionFields {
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
    // A code or an extension since moves the end, and it is no longer the pass's.
    hasPass: isPro && !hasBilling && !!row.pass_ends_at && !!row.current_period_end
      && new Date(row.pass_ends_at).getTime() === new Date(row.current_period_end).getTime(),
    hasInvoices: !!row.stripe_customer_id,
    paymentDue: hasBilling && (status === 'past_due' || status === 'inactive'),
    endsAtPeriodEnd: hasBilling && row.cancel_at_period_end === true,
    currentPeriodEnd: row.current_period_end,
    proSince: tier === 'premium' ? row.pro_since ?? null : null,
  }
}

// One Stripe subscription → one `user_subscriptions` row. Shared by the
// webhook and stripe-sync-session (Help → Restore purchase), so the two can't
// disagree about what a Stripe status means for Pro.
import type Stripe from 'https://esm.sh/stripe@14.21.0?target=deno'
import type { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

type Admin = ReturnType<typeof createClient>

export type StoredTier = 'free' | 'premium'
export type StoredStatus = 'active' | 'canceled' | 'past_due' | 'inactive'

/**
 * The stored tier and status for a Stripe status.
 *
 * - `past_due`: a renewal failed and Stripe is retrying the card. The reader
 *   keeps Pro through the retries (useSubscription's isActivePro); the app asks
 *   them to update their card.
 * - `unpaid`: the retries are over but the subscription was left open (a
 *   Stripe setting). Pro stops, but there is still a subscription to pay or
 *   cancel, so the tier stays `premium` with status `inactive` — what the app
 *   reads as "payment failed", never as "Get Pro" (which would start a second
 *   subscription).
 */
export function storedState(status: Stripe.Subscription.Status): { tier: StoredTier; status: StoredStatus } {
  switch (status) {
    case 'active':
    case 'trialing':
      return { tier: 'premium', status: 'active' }
    case 'past_due':
      return { tier: 'premium', status: 'past_due' }
    case 'unpaid':
      return { tier: 'premium', status: 'inactive' }
    case 'canceled':
    case 'incomplete_expired':
      return { tier: 'free', status: 'canceled' }
    default:
      return { tier: 'free', status: 'inactive' }
  }
}

/** Every Stripe status that can still charge the card, or be paid to resume. */
export const LIVE_STATUSES: ReadonlySet<string> = new Set(['active', 'trialing', 'past_due', 'unpaid', 'incomplete', 'paused'])

export function customerIdOf(subscription: Stripe.Subscription): string {
  return typeof subscription.customer === 'string' ? subscription.customer : subscription.customer.id
}

/** The row for one user's subscription. */
export function subscriptionRow(userId: string, subscription: Stripe.Subscription) {
  const { tier, status } = storedState(subscription.status)
  return {
    user_id: userId,
    tier,
    status,
    stripe_customer_id: customerIdOf(subscription),
    stripe_subscription_id: subscription.id,
    current_period_end: new Date(subscription.current_period_end * 1000).toISOString(),
    // Cancelled on the billing page but paid to the end of the period: the app
    // says "Ends <date>" instead of "Renews <date>".
    cancel_at_period_end: subscription.cancel_at_period_end === true,
    // When the subscription began: the app's Pro tag thanks the reader for
    // that long (20261219_subscription_pro_since.sql).
    pro_since: new Date(subscription.start_date * 1000).toISOString(),
    updated_at: new Date().toISOString(),
  }
}

/**
 * Upsert the row. The `cancel_at_period_end` column comes from a migration
 * that is applied by hand while this function deploys on merge, so a database
 * without it yet still gets the rest of the row rather than nothing. Returns
 * the database's error, if any, for the caller to decide on.
 */
export async function writeSubscriptionRow(admin: Admin, row: ReturnType<typeof subscriptionRow>) {
  const { error } = await admin.from('user_subscriptions').upsert(row, { onConflict: 'user_id' })
  if (error && (error.code === 'PGRST204' || /cancel_at_period_end|pro_since/.test(error.message ?? ''))) {
    console.error('user_subscriptions is missing a column; apply 20261207_subscription_cancel_at_period_end.sql and 20261219_subscription_pro_since.sql')
    const { cancel_at_period_end: _dropped, pro_since: _since, ...rest } = row
    const retry = await admin.from('user_subscriptions').upsert(rest, { onConflict: 'user_id' })
    return retry.error
  }
  return error
}

// What Pro costs, by how long it is paid for (docs/pro-plans.md). Mirrored in
// quiz/src/lib/proPlans.ts, which prints these prices: change both, and
// proPlans.test.ts holds them together. No imports, so the test can read it.

export type ProPlanId = 'month' | 'three_months' | 'six_months' | 'year'

export interface ProPlan {
  id: ProPlanId
  months: number
  /** Paid once. */
  cents: number
  /** Each payment when the plan renews itself. */
  renewCents: number
}

export const PRO_PLANS: readonly ProPlan[] = [
  { id: 'month', months: 1, cents: 1500, renewCents: 1000 },
  { id: 'three_months', months: 3, cents: 3900, renewCents: 2500 },
  { id: 'six_months', months: 6, cents: 6900, renewCents: 4500 },
  { id: 'year', months: 12, cents: 12900, renewCents: 8500 },
]

/** What one payment is: the pass's price, or less when it renews itself. */
export function planCents(plan: ProPlan, renew: boolean): number {
  return renew ? plan.renewCents : plan.cents
}

/** What a pass is called on its invoice. */
export function passName(plan: ProPlan): string {
  return `Actuarial Notes Pro, ${plan.months === 12 ? '1 year' : `${plan.months} month`} pass`
}

/** The plan a checkout request asks for; null for a name that isn't one. */
export function requestedPlan(value: unknown): ProPlan | null {
  return PRO_PLANS.find(p => p.id === value) ?? null
}

/** The plan's billing period, as Stripe writes one. */
export function planRecurring(plan: ProPlan): { interval: 'month' | 'year'; interval_count: number } {
  return plan.months === 12 ? { interval: 'year', interval_count: 1 } : { interval: 'month', interval_count: plan.months }
}

/** The name Stripe keeps the renewing plan's current price under. */
export function planLookupKey(plan: ProPlan): string {
  return `pro_${plan.id}`
}

interface PriceLike {
  unit_amount: number | null
  currency: string
  product: string | { id: string }
  recurring: { interval: string; interval_count: number } | null
}

/** Whether a Stripe price charges exactly what the renewing plan does, on Pro's product. */
export function priceMatchesPlan(price: PriceLike, plan: ProPlan, product: string, currency: string): boolean {
  const recurring = planRecurring(plan)
  return price.unit_amount === planCents(plan, true)
    && price.currency === currency
    && (typeof price.product === 'string' ? price.product : price.product.id) === product
    && price.recurring?.interval === recurring.interval
    && price.recurring?.interval_count === recurring.interval_count
}

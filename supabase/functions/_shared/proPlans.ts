// What Pro costs, by how long it is paid for (docs/pro-plans.md). Mirrored in
// quiz/src/lib/proPlans.ts, which prints these prices: change both, and
// proPlans.test.ts holds them together. No imports, so the test can read it.

export type ProPlanId = 'month' | 'three_months' | 'six_months' | 'year'

export interface ProPlan {
  id: ProPlanId
  months: number
  cents: number
}

export const PRO_PLANS: readonly ProPlan[] = [
  { id: 'month', months: 1, cents: 1000 },
  { id: 'three_months', months: 3, cents: 2500 },
  { id: 'six_months', months: 6, cents: 4500 },
  { id: 'year', months: 12, cents: 8500 },
]

/**
 * The plan a checkout request asks for. A request that names none is from a
 * page loaded before there were plans, which sold the month. Null for a name
 * that isn't a plan.
 */
export function requestedPlan(value: unknown): ProPlan | null {
  if (value === undefined || value === null) return PRO_PLANS[0]
  return PRO_PLANS.find(p => p.id === value) ?? null
}

/** The plan's billing period, as Stripe writes one. */
export function planRecurring(plan: ProPlan): { interval: 'month' | 'year'; interval_count: number } {
  return plan.months === 12 ? { interval: 'year', interval_count: 1 } : { interval: 'month', interval_count: plan.months }
}

/** The name Stripe keeps the plan's current price under. */
export function planLookupKey(plan: ProPlan): string {
  return `pro_${plan.id}`
}

interface PriceLike {
  unit_amount: number | null
  currency: string
  product: string | { id: string }
  recurring: { interval: string; interval_count: number } | null
}

/** Whether a Stripe price charges exactly what the plan says, on the same product as the month. */
export function priceMatchesPlan(price: PriceLike, plan: ProPlan, product: string, currency: string): boolean {
  const recurring = planRecurring(plan)
  return price.unit_amount === plan.cents
    && price.currency === currency
    && (typeof price.product === 'string' ? price.product : price.product.id) === product
    && price.recurring?.interval === recurring.interval
    && price.recurring?.interval_count === recurring.interval_count
}

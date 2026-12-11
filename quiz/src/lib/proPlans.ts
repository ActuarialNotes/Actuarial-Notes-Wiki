/**
 * The ways to pay for Pro (docs/pro-passes.md): the monthly subscription, or a
 * pass that gives every exam's Pro for a fixed number of months, paid once, so
 * it can be expensed to an employer. Pure and tested.
 *
 * The passes' months are mirrored in `supabase/functions/_shared/pass.ts`
 * (which sells them) and the `grant_pro_pass` SQL function (which applies
 * them); `proPlans.test.ts` reads the first to hold them together. The prices
 * are the Stripe Prices' (`STRIPE_PASS_3M_PRICE_ID`, `STRIPE_PASS_6M_PRICE_ID`,
 * `STRIPE_PREMIUM_PRICE_ID`): change one there and here together.
 */

export type ProPlanId = 'monthly' | '3m' | '6m'
export type PassId = Exclude<ProPlanId, 'monthly'>

export interface ProPlan {
  id: ProPlanId
  /** US dollars. */
  price: number
  /** A pass's months; null for the subscription, which renews. */
  months: number | null
  /** The plan's name on its row. */
  name: string
  /** What the price buys, beside it: "a month", "for 3 months". */
  per: string
  /** The foot's button, signed in. */
  action: string
  /** The terms under the button. */
  terms: string
}

export const PRO_PLANS: readonly ProPlan[] = [
  {
    id: 'monthly',
    price: 10,
    months: null,
    name: 'Monthly',
    per: 'a month',
    action: 'Get Pro',
    terms: 'Secure checkout with Stripe. Cancel anytime.',
  },
  {
    id: '3m',
    price: 25,
    months: 3,
    name: '3-month pass',
    per: 'for 3 months',
    action: 'Buy the 3-month pass',
    terms: 'One payment through Stripe, and it doesn’t renew. Stripe emails you an invoice to expense.',
  },
  {
    id: '6m',
    price: 50,
    months: 6,
    name: '6-month pass',
    per: 'for 6 months',
    action: 'Buy the 6-month pass',
    terms: 'One payment through Stripe, and it doesn’t renew. Stripe emails you an invoice to expense.',
  },
]

export const PASS_PLANS: readonly ProPlan[] = PRO_PLANS.filter(p => p.months !== null)

export function isPassId(value: unknown): value is PassId {
  return value === '3m' || value === '6m'
}

export function planById(id: ProPlanId): ProPlan {
  return PRO_PLANS.find(p => p.id === id) ?? PRO_PLANS[0]
}

/** The plan `?plan=` names, among those offered; else the first offered. */
export function planFromParam(value: string | null, offered: readonly ProPlan[] = PRO_PLANS): ProPlan {
  return offered.find(p => p.id === value) ?? offered[0]
}

/** "$25", "$8.33": whole dollars without cents. */
export function formatDollars(amount: number): string {
  return Number.isInteger(amount) ? `$${amount}` : `$${amount.toFixed(2)}`
}

/** What a pass costs a month, said on its row: "$8.33 a month". */
export function monthlyEquivalent(plan: ProPlan): string | null {
  if (plan.months === null) return null
  return `${formatDollars(Math.round((plan.price / plan.months) * 100) / 100)} a month`
}

/**
 * The day a pass's Pro ends, as `grant_pro_pass` works it out: its months
 * added to the end of the Pro the account has left (a pass, a key), or to now.
 */
export function passEnd(months: number, proUntil: string | null, now: Date = new Date()): Date {
  const until = proUntil ? new Date(proUntil) : null
  const from = until && until.getTime() > now.getTime() ? until : now
  const end = new Date(from)
  end.setUTCMonth(end.getUTCMonth() + months)
  return end
}

/**
 * Which plans the Upgrade page offers. Without Pro, all three. With Pro that
 * isn't billed (a pass, an access key), the passes, whose months are added on;
 * a beta tester's Pro has no end, so nothing. A subscriber, or an account whose
 * subscription payment failed, none: their Pro is the subscription's.
 */
export function offeredPlans(plan: {
  isPro: boolean
  hasBilling: boolean
  paymentDue: boolean
  isBetaTester: boolean
}): readonly ProPlan[] {
  if (plan.hasBilling || plan.paymentDue) return []
  if (!plan.isPro) return PRO_PLANS
  if (plan.isBetaTester) return []
  return PASS_PLANS
}

/** A pass the account bought, as the app reads it from `pro_pass_purchases`. */
export interface PassPurchase {
  pass: string
  months: number
  amount_total: number | null
  currency: string | null
  pro_until: string | null
  created_at: string
}

/** "3-month pass, bought December 11, 2026, $25 USD". */
export function purchaseLine(p: PassPurchase, formatDate: (iso: string) => string): string {
  const paid = p.amount_total !== null && p.currency
    ? `, ${formatDollars(p.amount_total / 100)} ${p.currency.toUpperCase()}`
    : ''
  return `${p.months}-month pass, bought ${formatDate(p.created_at)}${paid}`
}

/**
 * What Pro costs, by how long it is paid for, and how the plans are printed
 * (docs/pro-plans.md). The prices are mirrored in
 * supabase/functions/_shared/proPlans.ts, which charges them: change both, and
 * proPlans.test.ts holds them together.
 */

export type ProPlanId = 'month' | 'three_months' | 'six_months' | 'year'

export interface ProPlan {
  id: ProPlanId
  months: number
  /** Paid once. */
  cents: number
  /** Each payment when the plan renews itself: $10 a month at first, and more dollars saved on each longer plan. */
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

/** What renewing takes off a plan. The percent is rounded down, so it is never more than is saved. */
export function planSaving(plan: ProPlan): { cents: number; percent: number } {
  const cents = plan.cents - plan.renewCents
  return { cents, percent: Math.floor(cents * 100 / plan.cents) }
}

/** "28–35%": the least and the most renewing saves, across the plans. */
export function savingRange(): string {
  const all = PRO_PLANS.map(p => planSaving(p).percent)
  const [low, high] = [Math.min(...all), Math.max(...all)]
  return low === high ? `${low}%` : `${low}–${high}%`
}

const DEFAULT_PLAN: ProPlanId = 'six_months'

export function proPlan(id: string | null | undefined): ProPlan | null {
  return PRO_PLANS.find(p => p.id === id) ?? null
}

/** "$45", or "$7.50" when there are cents. */
export function dollars(cents: number): string {
  return cents % 100 === 0 ? `$${cents / 100}` : `$${(cents / 100).toFixed(2)}`
}

/** What a plan is called: "1 month", "6 months", "1 year". */
export function planName(plan: ProPlan): string {
  if (plan.months === 12) return '1 year'
  return plan.months === 1 ? '1 month' : `${plan.months} months`
}

/** Before "pass": "6 month", "1 year". */
export function passLength(plan: ProPlan): string {
  return plan.months === 12 ? '1 year' : `${plan.months} month`
}

/** What a plan comes to a month, to the cent: "$11.50 a month". */
export function planMonthly(plan: ProPlan, renew: boolean): string {
  return `${dollars(Math.round(planCents(plan, renew) / plan.months))} a month`
}

/** What is charged and when, said beside the button. */
export function planTerms(plan: ProPlan, renew: boolean): string {
  const price = dollars(planCents(plan, renew))
  if (!renew) return `${price}, paid once. It won’t renew.`
  const every = plan.months === 1 ? 'month' : plan.months === 12 ? 'year' : `${plan.months} months`
  return `${price} today, then every ${every} until you cancel.`
}

/** The day a plan bought on `from` runs to: the same day of the month, or the month's last. */
export function planEnd(plan: ProPlan, from: Date): Date {
  const end = new Date(from.getFullYear(), from.getMonth() + plan.months, 1)
  const lastDay = new Date(end.getFullYear(), end.getMonth() + 1, 0).getDate()
  end.setDate(Math.min(from.getDate(), lastDay))
  return end
}

/** The shortest plan that runs past the exam's day; null with no date ahead, or one over a year off. */
export function planThroughExam(examDate: string | null | undefined, now: Date): ProPlan | null {
  const [y, m, d] = (examDate ?? '').split('-').map(Number)
  if (!y || !m || !d) return null
  const exam = new Date(y, m - 1, d)
  if (exam < new Date(now.getFullYear(), now.getMonth(), now.getDate())) return null
  // Strictly after: a plan ends at the hour it was bought, which can be before the exam's.
  return PRO_PLANS.find(p => planEnd(p, now) > exam) ?? null
}

/** "Jan 14", kept on one line: an exam date at most a year off, so it needs no year. */
export function dayText(date: string): string {
  return new Date(`${date}T00:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }).replace(' ', '\u00a0')
}

/** The plan chosen when the page opens: the one asked for, else the one that runs through the exam. */
export function openingPlan(asked: string | null, examDate: string | null | undefined, now: Date): ProPlanId {
  return (proPlan(asked) ?? planThroughExam(examDate, now))?.id ?? DEFAULT_PLAN
}

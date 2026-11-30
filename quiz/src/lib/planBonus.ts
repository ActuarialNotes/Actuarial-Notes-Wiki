// The daily plan bonus: once every concept on today's study plan is done, the
// gems that exam's quizzes paid today are paid a second time. Collected from
// Rewards after the quiz that finishes the plan (components/RewardsOverlay.tsx),
// or silently by Today (hooks/useDailyPlanBonus.ts) when it wasn't. The
// database works out the amount and pays it once per exam a day
// (`claim_plan_bonus`, supabase/migrations/20261130_gem_economy.sql); the flag
// below only saves asking twice.

import { supabase } from './supabase'
import { todayISO } from './studyPlan'

/** The flag marking today's bonus on an exam as paid. */
export function planBonusKey(examKey: string, day: string = todayISO()): string {
  return `actuarial_daily_bonus_${examKey}_${day}`
}

/** Whether today's bonus on an exam has been paid. */
export function planBonusClaimed(examKey: string): boolean {
  try {
    const raw = localStorage.getItem(planBonusKey(examKey))
    return raw ? !!(JSON.parse(raw) as { amount?: number }).amount : false
  } catch {
    return false
  }
}

/**
 * Ask for today's bonus on an exam: its progress key (for the flag) and its
 * bank's label (what the database files quiz gems under). True when the
 * question is settled, paid or with nothing to pay.
 */
export async function claimPlanBonus(examKey: string, examLabel: string): Promise<boolean> {
  let amount = 0
  try {
    const { data, error } = await supabase.rpc('claim_plan_bonus', { p_day: todayISO(), p_exam: examLabel })
    if (error) {
      console.warn('claim_plan_bonus failed:', error.message)
      return false
    }
    amount = typeof data === 'number' ? data : 0
  } catch (err) {
    console.warn('claim_plan_bonus threw:', err)
    return false
  }
  if (amount > 0) {
    try { localStorage.setItem(planBonusKey(examKey), JSON.stringify({ amount })) } catch { /* private window */ }
    window.dispatchEvent(new CustomEvent('gems-awarded', { detail: { amount } }))
  }
  return true
}

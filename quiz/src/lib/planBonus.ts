// The daily plan bonus: once every concept on today's study plan is done, the
// day's gems are paid a second time. Collected from Rewards after the quiz that
// finishes the plan (components/RewardsOverlay.tsx), or silently by Today
// (hooks/useDailyPlanBonus.ts) when it wasn't. Both read and write the one
// flag below, so the bonus is never paid twice.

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

/** Pay today's bonus: the gems, then the flag. True when it was paid. */
export async function claimPlanBonus(examKey: string, amount: number): Promise<boolean> {
  if (amount <= 0) return false
  try {
    const { error } = await supabase.rpc('award_gems', { p_amount: amount })
    if (error) {
      console.warn('plan bonus award_gems failed:', error.message)
      return false
    }
  } catch (err) {
    console.warn('plan bonus award_gems threw:', err)
    return false
  }
  try { localStorage.setItem(planBonusKey(examKey), JSON.stringify({ amount })) } catch { /* private window */ }
  window.dispatchEvent(new CustomEvent('gems-awarded', { detail: { amount } }))
  return true
}

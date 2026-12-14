// Gems for listening to the daily podcast (docs/gem-economy.md). An episode
// heard to the end pays PODCAST_GEMS, once a day per exam. "Heard" means the
// seconds of the track that played, each counted once: a jump (a skip, a drag
// of the scrubber) hears nothing, and playing the first minute twice still
// counts one minute. The database pays (`claim_podcast_gems`,
// supabase/migrations/20261214_podcast_gems.sql); the flag below only saves
// asking twice and lets Today say the day's gems are in.

import { supabase } from './supabase'
import { todayISO } from './studyPlan'
import { addDailyGems } from './dailyProgressStore'
import { PODCAST_GEMS } from './gemEconomy'

/** The share of an episode that must be heard for it to pay. */
export const HEARD_SHARE = 0.9

/**
 * The longest step between two readings of the clock that still counts as
 * playing (`timeupdate` fires a few times a second, even at 2×). A longer one
 * is a jump.
 */
const MAX_STEP_SECONDS = 3

/** Marks the whole seconds of the track played between two clock readings. */
export function markHeard(heard: Set<number>, from: number, to: number): void {
  const step = to - from
  if (!(step > 0) || step > MAX_STEP_SECONDS) return
  for (let s = Math.floor(from); s < Math.ceil(to); s++) heard.add(s)
}

/** Whether enough of an episode `seconds` long was heard to pay. */
export function heardEnough(heard: ReadonlySet<number>, seconds: number): boolean {
  if (!(seconds > 0)) return false
  return heard.size >= Math.floor(Math.ceil(seconds) * HEARD_SHARE)
}

/** The flag marking today's podcast gems on an exam as paid. */
export function podcastGemsKey(examKey: string, day: string = todayISO()): string {
  return `actuarial_podcast_gems_${examKey}_${day}`
}

/** Whether the day's podcast gems on an exam have been paid. */
export function podcastGemsClaimed(examKey: string, day: string = todayISO()): boolean {
  try {
    return !!localStorage.getItem(podcastGemsKey(examKey, day))
  } catch {
    return false
  }
}

/** Fired when the podcast's gems are paid, with `{ examKey, amount }`. */
export const PODCAST_GEMS_EVENT = 'podcast-gems'

/**
 * Ask for the gems for the episode of `day` on an exam (its progress key).
 * Resolves to what was paid: 0 for a visitor, an exam already paid today, or
 * a failure.
 */
export async function claimPodcastGems(examKey: string, day: string): Promise<number> {
  if (podcastGemsClaimed(examKey, day)) return 0
  let amount = 0
  try {
    const { data: session } = await supabase.auth.getSession()
    if (!session.session) return 0
    const { data, error } = await supabase.rpc('claim_podcast_gems', { p_day: day, p_exam: examKey })
    if (error) {
      console.warn('claim_podcast_gems failed:', error.message)
      return 0
    }
    amount = typeof data === 'number' ? data : 0
  } catch (err) {
    console.warn('claim_podcast_gems threw:', err)
    return 0
  }
  // Paid now or already paid on another device: either way, the day is done.
  try { localStorage.setItem(podcastGemsKey(examKey, day), JSON.stringify({ amount })) } catch { /* private window */ }
  if (amount > 0) {
    window.dispatchEvent(new CustomEvent('gems-awarded', { detail: { amount } }))
    window.dispatchEvent(new CustomEvent(PODCAST_GEMS_EVENT, { detail: { examKey, amount } }))
    addDailyGems(amount)
  }
  return amount
}

export { PODCAST_GEMS }

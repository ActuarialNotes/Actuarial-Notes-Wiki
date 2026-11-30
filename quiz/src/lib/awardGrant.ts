// Granting an award: the row in `user_banners` (the reader's own to write,
// like every free banner — no award is worth anything), then the unlock, if
// this grant is what created the row. An award the account already holds was
// celebrated when it was earned, so a new device, another browser or cleared
// storage never plays it again on load. What earns each award is lib/awards.ts.

import { supabase } from './supabase'
import type { AwardId } from './awards'
import { hasSeenUnlock, markUnlockSeen, requestBannerUnlock } from './bannerUnlock'

const granting = new Set<string>()

/** Grant an award and play its unlock once. Quiet when it fails: it is tried again next time. */
export async function grantAward(userId: string, award: AwardId, exam: string | null): Promise<void> {
  const key = `${userId}:${award}`
  if (granting.has(key) || hasSeenUnlock(userId, award)) return
  granting.add(key)
  try {
    // With ignoreDuplicates, only a row this call inserted comes back.
    const { data, error } = await supabase
      .from('user_banners')
      .upsert({ user_id: userId, banner_id: award }, { onConflict: 'user_id,banner_id', ignoreDuplicates: true })
      .select('banner_id')
    if (error) { console.warn('grantAward failed:', error.message); return }
    if (data && data.length > 0) requestBannerUnlock({ banner: award, exam })
    else markUnlockSeen(userId, award)
  } finally {
    granting.delete(key)
  }
}

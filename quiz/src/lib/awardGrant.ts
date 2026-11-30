// Granting an award: the row in `user_banners` (the reader's own to write,
// like every free banner — no award is worth anything), then the unlock, if
// this device hasn't played it. What earns each award is lib/awards.ts.

import { supabase } from './supabase'
import type { AwardId } from './awards'
import { hasSeenUnlock, requestBannerUnlock } from './bannerUnlock'

const granting = new Set<string>()

/** Grant an award and play its unlock once. Quiet when it fails: it is tried again next time. */
export async function grantAward(userId: string, award: AwardId, exam: string | null): Promise<void> {
  const key = `${userId}:${award}`
  if (granting.has(key) || hasSeenUnlock(userId, award)) return
  granting.add(key)
  try {
    const { error } = await supabase
      .from('user_banners')
      .upsert({ user_id: userId, banner_id: award }, { onConflict: 'user_id,banner_id', ignoreDuplicates: true })
    if (error) { console.warn('grantAward failed:', error.message); return }
    requestBannerUnlock({ banner: award, exam })
  } finally {
    granting.delete(key)
  }
}

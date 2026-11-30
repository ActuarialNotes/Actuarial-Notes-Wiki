// How many gems the reader earns on a day they study: the last two weeks of
// their gem_awards (every payment the database made them), per day that paid
// anything. The Gem Shop counts a goal in days of study with it. Null signed
// out or with no payments yet.

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { gemPace, PACE_WINDOW_DAYS, type GemAward } from '@/lib/gemEconomy'
import { localDayKey } from '@/lib/streak'

export function useGemPace(userId: string | null, refreshKey = 0): number | null {
  const [pace, setPace] = useState<number | null>(null)
  useEffect(() => {
    if (!userId) { setPace(null); return }
    let cancelled = false
    const since = new Date(Date.now() - PACE_WINDOW_DAYS * 86_400_000).toISOString()
    void (async () => {
      const { data, error } = await supabase
        .from('gem_awards')
        .select('amount, created_at')
        .eq('user_id', userId)
        .gte('created_at', since)
      if (cancelled) return
      if (error) { setPace(null); return }
      setPace(gemPace((data ?? []) as GemAward[], new Date(), d => localDayKey(d)))
    })()
    return () => { cancelled = true }
  }, [userId, refreshKey])
  return pace
}

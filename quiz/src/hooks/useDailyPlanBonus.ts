// The daily plan bonus: once every concept on today's study plan is done, the
// day's gems are paid a second time. The rule and its storage key are the ones
// the Dashboard's old plan card kept; only its home has moved. Nothing draws
// it on Today, and the Gem Shop's balance shows it. After the quiz that
// finishes the plan it is collected from Rewards instead (lib/planBonus.ts).

import { useEffect, useState } from 'react'
import { claimPlanBonus, planBonusKey } from '@/lib/planBonus'

export function useDailyPlanBonus({
  userId, examKey, planDone, gemsToday,
}: {
  userId: string | null
  examKey: string | null
  /** Today's plan has concepts and every one is done. */
  planDone: boolean
  /** Gems earned on this exam today: its correct answers. */
  gemsToday: number
}): void {
  const [claimed, setClaimed] = useState(false)
  useEffect(() => {
    if (!examKey) return
    try { setClaimed(!!localStorage.getItem(planBonusKey(examKey))) } catch { setClaimed(false) }
  }, [examKey])

  useEffect(() => {
    if (!userId || !examKey || !planDone || claimed || gemsToday <= 0) return
    setClaimed(true)
    void claimPlanBonus(examKey, gemsToday).then(paid => { if (!paid) setClaimed(false) })
  }, [userId, examKey, planDone, claimed, gemsToday])
}

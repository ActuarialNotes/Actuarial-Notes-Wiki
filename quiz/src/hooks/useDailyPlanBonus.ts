// The daily plan bonus: once every concept on today's study plan is done, the
// day's quiz gems on that exam are paid a second time. The rule and its storage key are the ones
// the Dashboard's old plan card kept; only its home has moved. Nothing draws
// it on Today, and the Gem Shop's balance shows it. After the quiz that
// finishes the plan it is collected from Rewards instead (lib/planBonus.ts).

import { useEffect, useState } from 'react'
import { claimPlanBonus, planBonusKey } from '@/lib/planBonus'

export function useDailyPlanBonus({
  userId, examKey, examLabel, planDone, quizzesToday,
}: {
  userId: string | null
  examKey: string | null
  /** The exam's bank label, which the database pays the bonus by. */
  examLabel: string | null
  /** Today's plan has concepts and every one is done. */
  planDone: boolean
  /** Quizzes finished on this exam today: none, and there is nothing to double. */
  quizzesToday: number
}): void {
  const [claimed, setClaimed] = useState(false)
  useEffect(() => {
    if (!examKey) return
    try { setClaimed(!!localStorage.getItem(planBonusKey(examKey))) } catch { setClaimed(false) }
  }, [examKey])

  useEffect(() => {
    if (!userId || !examKey || !examLabel || !planDone || claimed || quizzesToday <= 0) return
    setClaimed(true)
    void claimPlanBonus(examKey, examLabel).then(paid => { if (!paid) setClaimed(false) })
  }, [userId, examKey, examLabel, planDone, claimed, quizzesToday])
}

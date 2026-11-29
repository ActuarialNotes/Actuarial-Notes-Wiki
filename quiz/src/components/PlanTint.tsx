// The plan's colour for the whole app (style guide §13.2): `--tint` set on the
// root to the exam in focus's own hue, so a concept in today's study plan is
// outlined in that colour on every screen and in every popup, which portals
// to the body outside any page's exam scope. A page scoped to an exam
// (`examAccentStyle`) still sets its own. With no exam in focus, the tint
// stays the text colour (`index.css`).
//
// It also tells the plan marks whose plan to read (`stores/planFocus.ts`).

import { useEffect } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { useExamInFocus } from '@/hooks/useExamInFocus'
import { examAccentVivid } from '@/lib/examColors'
import { usePlanFocus } from '@/stores/planFocus'

export function PlanTint() {
  const { user } = useAuth()
  const { activeKey } = useExamInFocus()
  const setFocus = usePlanFocus(s => s.set)
  const userId = user?.id ?? null

  useEffect(() => { setFocus(userId, activeKey) }, [setFocus, userId, activeKey])

  useEffect(() => {
    const colour = activeKey ? examAccentVivid(activeKey) : undefined
    const root = document.documentElement.style
    if (colour) root.setProperty('--tint', colour)
    else root.removeProperty('--tint')
    return () => { root.removeProperty('--tint') }
  }, [activeKey])

  return null
}

// Whether a concept is in today's study plan for the exam in focus: what a
// level square passes as `today` on a screen that isn't one exam's own
// (Flashcards, the search, a concept's page, Tools). The exam page and the
// quiz setup read their own exam's plan through `storedSessionConcepts`.

import { useCallback } from 'react'
import { readTodayConcepts } from '@/lib/todayConcepts'
import { localDayKey } from '@/lib/streak'
import { usePlanFocus } from '@/stores/planFocus'

export function useInTodaysPlan(): (conceptName: string | null | undefined) => boolean {
  const userId = usePlanFocus(s => s.userId)
  const examKey = usePlanFocus(s => s.examKey)
  const set = examKey ? readTodayConcepts(userId, examKey, localDayKey(new Date())) : null
  return useCallback(
    (conceptName: string | null | undefined) => !!conceptName && !!set?.has(conceptName.toLowerCase()),
    [set],
  )
}

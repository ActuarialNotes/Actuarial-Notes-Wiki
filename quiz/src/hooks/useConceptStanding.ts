// A concept's level as every screen draws it: the best of its ladders.

import { useMemo } from 'react'
import { useConceptMastery } from '@/hooks/useConceptMastery'
import { bestMasteryRecord, towardNextLevel, type MasteryState } from '@/lib/mastery'

/**
 * The reader's level on a concept today, and how far toward the next: the
 * best of its ladders across exams (`bestMasteryRecord`), the rule every
 * screen draws a concept's level by. New with no record.
 */
export function useConceptStanding(conceptName: string): { level: MasteryState; toward: number } {
  const { records } = useConceptMastery()
  return useMemo(() => {
    const record = bestMasteryRecord(records, conceptName, new Date())
    return record ? { level: record.state, toward: towardNextLevel(record) } : { level: 'new', toward: 0 }
  }, [records, conceptName])
}

/** The reader's level on a concept today (`useConceptStanding`). */
export function useConceptLevel(conceptName: string): MasteryState {
  return useConceptStanding(conceptName).level
}

import { useMemo } from 'react'
import { useConceptMastery } from '@/hooks/useConceptMastery'
import { useCollectedCards } from '@/hooks/useCollectedCards'
import { latestMasteryStates, type MasteryState } from '@/lib/mastery'
import { localDayKey } from '@/lib/streak'

export interface ConceptLevels {
  /** The reader's level on a concept — what its card's foil edge says. */
  levelOf: (name: string) => MasteryState
  /** Whether they have collected its card (a card only wears foil once collected). */
  isCollected: (name: string) => boolean
  /**
   * Whether it was answered right today, on any exam: what Today's session
   * counts as done (`achievedToday` in `useTodaySession`).
   */
  doneToday: (name: string) => boolean
}

/**
 * What a concept's card looks like for this reader, wherever it is drawn: its
 * level (`latestMasteryStates`) and whether it is collected. Quiz Battle's
 * topic pick and Concept Craft's board both draw concepts as cards, and both
 * read them through this, so one concept wears the same edge on both.
 */
export function useConceptLevels(): ConceptLevels {
  const { records } = useConceptMastery()
  const cards = useCollectedCards(s => s.cards)
  return useMemo(() => {
    const states = latestMasteryStates(records, new Date())
    const collected = new Set(cards.map(c => c.name.toLowerCase()))
    const now = new Date()
    const today = localDayKey(now)
    const done = new Set<string>()
    for (const r of records) {
      if (r.last_correct_at && localDayKey(new Date(r.last_correct_at)) === today) done.add(r.concept_slug.toLowerCase())
    }
    return {
      levelOf: name => states.get(name.toLowerCase()) ?? 'new',
      isCollected: name => collected.has(name.toLowerCase()),
      doneToday: name => done.has(name.toLowerCase()),
    }
  }, [records, cards])
}

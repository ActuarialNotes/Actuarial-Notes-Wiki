import { useCallback, useMemo } from 'react'
import { create } from 'zustand'
import { useAuth } from '@/hooks/useAuth'
import { useExamProgress } from '@/contexts/examProgress'
import type { PlanChangeOutcome } from '@/hooks/useChangePlan'
import {
  getSittingsForExam,
  selectVersion,
  sittingContains,
  sittingKey,
  type ExamSitting,
} from '@/data/examSittings'

/**
 * The last sitting picked from each exam's version menu, for this visit.
 *
 * In memory only: for a reader who isn't sitting the exam, a pick is a way of
 * looking at another sitting, not a fact about them, and it changes no one's
 * record. For one who is, it still settles which of two overlapping sittings
 * the recorded date means (`selectVersion`).
 */
const useVersionPicks = create<{
  picks: Record<string, string>
  pick: (progressKey: string, key: string) => void
}>(set => ({
  picks: {},
  pick: (progressKey, key) => set(s => ({ picks: { ...s.picks, [progressKey]: key } })),
}))

/**
 * A study guide's **version** — which sitting of the exam the page is being
 * read for — shared by everything in the sticky header that depends on it: the
 * version menu that changes it and the info button that describes it. Both call
 * this hook, so they can't disagree about which sitting is selected.
 *
 * For a signed-in reader who is sitting the exam, choosing a version writes
 * their exam date (the last day of the window, the same date the study-plan
 * settings' sitting list sets), so the plan paces to the sitting the header
 * names. Anyone else's choice lasts for the visit. The menu passes what saves
 * the date (`hooks/useChangePlan.ts`), which asks first when a plan is built on
 * it: undone, the sitting isn't chosen either.
 */
export function useExamVersion(progressKey: string) {
  const { user } = useAuth()
  const { progress, targetDates } = useExamProgress()
  const sittings = useMemo(() => getSittingsForExam(progressKey), [progressKey])
  const tracked = !!user && progress[progressKey] === 'in_progress'
  const recordDate = tracked ? targetDates[progressKey] : null
  const pickedKey = useVersionPicks(s => s.picks[progressKey])
  const pick = useVersionPicks(s => s.pick)

  const selected = useMemo(
    () => selectVersion(sittings, recordDate, pickedKey),
    [sittings, recordDate, pickedKey],
  )

  const choose = useCallback(async (
    sitting: ExamSitting,
    saveDate: (date: string) => Promise<PlanChangeOutcome>,
  ): Promise<boolean> => {
    if (tracked && !sittingContains(sitting, recordDate)) {
      if (await saveDate(sitting.endDate ?? sitting.startDate) === 'kept') return false
    }
    pick(progressKey, sittingKey(sitting))
    return true
  }, [pick, progressKey, tracked, recordDate])

  return { sittings, selected, choose }
}

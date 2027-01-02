// The one way a reader's exam date, ready date, order or days off is changed
// (docs/study-plan-generation.md, "Changing the plan"). A reader with a study
// plan (Pro) is asked first: Regenerate study plan saves the change, builds the
// plan again and plays it forming; Undo change saves nothing. Everyone else's
// change is saved as it is made.

import { useCallback, useRef } from 'react'
import { useExamProgress } from '@/contexts/examProgress'
import { useExamInFocus } from '@/hooks/useExamInFocus'
import { useSubscription } from '@/hooks/useSubscription'
import { editPlan, planChangeRows, type PlanEdit } from '@/lib/planChange'
import { loadStudyPlanConfig, saveStudyPlanConfig, todayISO } from '@/lib/studyPlan'
import { wikiExamIdToProgressKey } from '@/lib/wikiParser'
import { usePlanChange } from '@/stores/planChange'

/**
 * - `kept`: nothing was saved, because the reader undid it or it changed nothing.
 * - `saved`: saved, with no plan to build again.
 * - `regenerated`: saved, and the new plan is forming over the page.
 * - `failed`: the exam date couldn't be saved.
 */
export type PlanChangeOutcome = 'kept' | 'saved' | 'regenerated' | 'failed'

export function useChangePlan() {
  const { examRows, updateTargetDate, updateStudyPlanConfig } = useExamProgress()
  const { exams } = useExamInFocus()
  const { isPro } = useSubscription()
  const latest = useRef({ examRows, exams, isPro })
  latest.current = { examRows, exams, isPro }

  return useCallback(async (examKey: string, edit: PlanEdit): Promise<PlanChangeOutcome> => {
    const settings = () => {
      const row = latest.current.examRows.find(r => r.exam_id === examKey)
      return { examDate: row?.target_date ?? null, config: row?.study_plan_config ?? loadStudyPlanConfig(examKey) }
    }
    const today = todayISO()
    const rows = planChangeRows(settings(), editPlan(settings(), edit, today), today)
    if (rows.length === 0) return 'kept'

    const page = latest.current.exams.find(e => wikiExamIdToProgressKey(e.examId) === examKey)
    const exam = latest.current.isPro && page ? { examId: page.examId, key: examKey, name: page.examLabel } : null
    if (exam && !await usePlanChange.getState().confirm(exam, rows)) return 'kept'

    // Read again: another device may have saved while the question was up.
    const before = settings()
    const after = editPlan(before, edit, today)
    if (after.examDate !== before.examDate && !await updateTargetDate(examKey, after.examDate)) return 'failed'
    if (edit.config || after.config.targetReadyDate !== before.config.targetReadyDate || after.config.planLine !== before.config.planLine) {
      saveStudyPlanConfig(examKey, after.config)
      void updateStudyPlanConfig(examKey, after.config)
    } else {
      // The plan is built from the browser's copy, which a new device may not have yet.
      saveStudyPlanConfig(examKey, before.config)
    }
    if (!exam) return 'saved'
    usePlanChange.getState().play(exam, after.examDate)
    return 'regenerated'
  }, [updateTargetDate, updateStudyPlanConfig])
}

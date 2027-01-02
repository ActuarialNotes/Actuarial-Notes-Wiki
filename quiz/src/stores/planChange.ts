// A change to a study plan's settings waiting for the reader's answer, and the
// plan built once they agree. Any screen that changes one asks through
// hooks/useChangePlan.ts; the popups are mounted once, at the app root
// (components/switcher/PlanChangeHost.tsx).

import { create } from 'zustand'
import type { PlanChangeRow } from '@/lib/planChange'

export interface PlanChangeExam {
  /** The exam page's id. */
  examId: string
  /** Its exam_progress key. */
  key: string
  name: string
}

interface PlanChangeState {
  ask: { exam: PlanChangeExam; rows: PlanChangeRow[]; answer: (regenerate: boolean) => void } | null
  /** The plan being built again and played forming. */
  forming: { exam: PlanChangeExam; examDate: string | null } | null
  /** Resolves true for Regenerate study plan, false for Undo change or closing the popup. */
  confirm: (exam: PlanChangeExam, rows: PlanChangeRow[]) => Promise<boolean>
  play: (exam: PlanChangeExam, examDate: string | null) => void
  endForming: () => void
}

export const usePlanChange = create<PlanChangeState>((set, get) => ({
  ask: null,
  forming: null,
  confirm: (exam, rows) => {
    get().ask?.answer(false)
    return new Promise(resolve => {
      set({ ask: { exam, rows, answer: ok => { set({ ask: null }); resolve(ok) } } })
    })
  },
  play: (exam, examDate) => set({ forming: { exam, examDate } }),
  endForming: () => set({ forming: null }),
}))

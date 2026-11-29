// The account and exam whose study plan the plan marks show: the exam in
// focus. Set once, at the app root, by `components/PlanTint.tsx`, so a level
// square deep in a list asks a store rather than the exam-in-focus hook.

import { create } from 'zustand'

interface PlanFocusState {
  userId: string | null
  /** The exam in focus's exam_progress key, or null for a reader with no exam. */
  examKey: string | null
  set: (userId: string | null, examKey: string | null) => void
}

export const usePlanFocus = create<PlanFocusState>(set => ({
  userId: null,
  examKey: null,
  set: (userId, examKey) => set({ userId, examKey }),
}))

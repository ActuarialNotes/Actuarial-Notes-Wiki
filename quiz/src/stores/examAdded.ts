// The moment an exam is added: its cover art fills the screen, then folds up
// into the cover of the page underneath (components/switcher/ExamAddedCover.tsx,
// style guide §14.6).
//
// The timing is kept here and not in the component, so the flow that added the
// exam always goes on, even if the picture never draws.

import { create } from 'zustand'
import { motionAllowed } from '@/lib/viewTransition'

/** How long the art has the screen: it draws in about 700ms, then the exam's name is read. */
export const EXAM_ADDED_MS = 1100
/** The longest it may take to leave. The component calls `done` as its way out ends, well before this. */
export const EXAM_ADDED_OUT_MS = 1600

/** What the art gives way to: the page, or a popup still open over it. */
export type ExamAddedOnto = 'page' | 'popup'

interface ExamAddedState {
  /** The exam being shown, or null while nothing is. */
  exam: { key: string; name: string } | null
  /** The art is on its way out, and the page under it is ready to be seen. */
  leaving: boolean
  onto: ExamAddedOnto
  /**
   * Show the exam's art. Resolves while it still covers the screen, so the
   * caller changes the page under it. A reader who asked for less motion sees
   * nothing, and the flow goes straight on.
   */
  play: (exam: { key: string; name: string }, onto?: ExamAddedOnto) => Promise<void>
  /** A tap or a key: leave now. */
  skip: () => void
  /** The way out has been drawn. */
  done: () => void
}

let leave: (() => void) | null = null

export const useExamAdded = create<ExamAddedState>((set, get) => ({
  exam: null,
  leaving: false,
  onto: 'page',
  play: (exam, onto = 'page') => {
    if (!motionAllowed()) return Promise.resolve()
    leave?.()
    return new Promise<void>(resolve => {
      const shown = { key: exam.key, name: exam.name }
      const timer = setTimeout(() => leave?.(), EXAM_ADDED_MS)
      leave = () => {
        leave = null
        clearTimeout(timer)
        set({ leaving: true })
        resolve()
        setTimeout(() => {
          if (get().exam === shown) set({ exam: null, leaving: false })
        }, EXAM_ADDED_OUT_MS)
      }
      set({ exam: shown, leaving: false, onto })
    })
  },
  skip: () => leave?.(),
  done: () => { if (get().leaving) set({ exam: null, leaving: false }) },
}))

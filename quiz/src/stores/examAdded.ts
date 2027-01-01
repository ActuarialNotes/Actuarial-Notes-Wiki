// The moment an exam is added: its cover art fills the screen and holds there,
// with the offer of a study plan (components/switcher/ExamAddedCover.tsx, style
// guide §14.6), until the reader picks one of its two buttons.
//
// The promise is kept here and not in the component, so the flow that added the
// exam always goes on, even if the picture never draws.

import { create } from 'zustand'

/** How long the art has to draw itself. Past this the flow goes on without it. */
export const EXAM_ADDED_WAIT_MS = 6000
/** The longest it may take to leave. The component calls `done` as its way out ends, well before this. */
export const EXAM_ADDED_OUT_MS = 1600

/** What the reader picked: a study plan for the exam, or no more for now. */
export type ExamAddedChoice = 'plan' | 'stay'

/**
 * What the art gives way to: the page that opens with the same cover (`page`),
 * the page it was added from (`here`), or the popup still open over it (`popup`).
 */
export type ExamAddedOnto = 'page' | 'here' | 'popup'

interface ExamAddedState {
  /** The exam being shown, or null while nothing is. */
  exam: { key: string; name: string } | null
  /** The art is on its way out, and the page under it is ready to be seen. */
  leaving: boolean
  onto: ExamAddedOnto
  /**
   * Show the exam's art and wait for the reader. Resolves with their choice
   * while the art still covers the screen, so the caller changes the page under
   * it. `stayOnto` is what it gives way to when they stay.
   */
  play: (exam: { key: string; name: string }, stayOnto?: 'page' | 'here') => Promise<ExamAddedChoice>
  /** The art is on the screen, and waits for the reader from here on. */
  shown: () => void
  /** One of the two buttons. */
  choose: (choice: ExamAddedChoice) => void
  /** The way out has been drawn. */
  done: () => void
}

let leave: ((choice: ExamAddedChoice) => void) | null = null
let waiting: ReturnType<typeof setTimeout> | undefined

export const useExamAdded = create<ExamAddedState>((set, get) => ({
  exam: null,
  leaving: false,
  onto: 'page',
  play: (exam, stayOnto = 'page') => {
    leave?.('stay')
    return new Promise<ExamAddedChoice>(resolve => {
      const current = { key: exam.key, name: exam.name }
      waiting = setTimeout(() => leave?.('stay'), EXAM_ADDED_WAIT_MS)
      leave = choice => {
        leave = null
        clearTimeout(waiting)
        set({ leaving: true, onto: choice === 'plan' ? 'popup' : stayOnto })
        resolve(choice)
        setTimeout(() => {
          if (get().exam === current) set({ exam: null, leaving: false })
        }, EXAM_ADDED_OUT_MS)
      }
      set({ exam: current, leaving: false, onto: stayOnto })
    })
  },
  shown: () => clearTimeout(waiting),
  choose: choice => leave?.(choice),
  done: () => { if (get().leaving) set({ exam: null, leaving: false }) },
}))

// The practice overlay (components/practice/PracticeOverlay.tsx): a Practice
// button opens its questions over the page the reader is on, rather than going
// to the one search or straight into a quiz. A concept's Practice opens its
// questions; an exam page's opens the exam's, or the open objective's; a past
// paper's Browse questions opens the paper's.
// Mounted once, at the app root (PracticeOverlayHost).

import { create } from 'zustand'
import { conceptLabel } from '@/lib/questionFilters'

/** What the overlay shows: its title and the filters it starts on. */
export interface PracticeTarget {
  title: string
  /** The bank label the Exam filter starts on, or none. */
  exam?: string
  /** The concepts the Concepts filter starts ticked on. */
  concepts: readonly string[]
  /**
   * Whether the concepts ticked are being practised, each taking a full point
   * from every question tagged with it (lib/masteryCredit.ts). A concept's
   * Practice; not an objective's, whose concepts are only its scope.
   */
  practise: boolean
  /**
   * The only questions listed, in the order they are listed: a past paper's,
   * in the paper's own order. None for the whole bank, narrowed by the filters.
   */
  questionIds?: readonly string[]
}

interface PracticeOverlayState {
  /** What is showing, or null while closed. */
  target: PracticeTarget | null
  /** One concept's questions, on one exam's bank. */
  open: (concept: string, exam?: string | null) => void
  /** An exam's, or a set of concepts', questions. */
  openTarget: (target: PracticeTarget) => void
  close: () => void
}

/** The target a concept's Practice opens, on the exam `useConceptPractice` found. */
export function conceptTarget(concept: string, exam?: string | null): PracticeTarget {
  return { title: conceptLabel(concept), concepts: [concept], practise: true, ...(exam ? { exam } : {}) }
}

export const usePracticeOverlay = create<PracticeOverlayState>(set => ({
  target: null,
  open: (concept, exam) => set({ target: conceptTarget(concept, exam) }),
  openTarget: target => set({ target }),
  close: () => set({ target: null }),
}))

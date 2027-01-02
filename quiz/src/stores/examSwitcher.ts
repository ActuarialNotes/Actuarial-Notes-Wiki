// The exam switcher's open state (docs/redesign-spec.md §6). The control that
// opens it sits at the top left of a place; the sheet itself is mounted once,
// at the app root (components/switcher/ExamSwitcherHost.tsx).

import { create } from 'zustand'

export type SwitcherScreen = 'list' | 'add'

/** An exam a page shows that isn't one of the reader's. */
export interface VisitedExam {
  /** The exam_progress key, for the logo. */
  examKey: string
  label: string
  /** What the sheet is opened with, so it can offer to add the exam. */
  visiting: string
}

interface ExamSwitcherState {
  /** The screen showing, or null while the switcher is closed. */
  screen: SwitcherScreen | null
  /**
   * The exam page the reader is visiting without having added it (an exam
   * page's id), so the sheet can offer to add it. Null anywhere else.
   */
  visiting: string | null
  /** Open on the reader's exams. */
  open: (visiting?: string | null) => void
  /** The exam page (its id) whose date question Add an exam opens on, when one was asked for. */
  adding: string | null
  /** Open straight on Add an exam, or on the date question for one exam page. */
  openAdd: (examId?: string | null) => void
  close: () => void
  /**
   * The exam the page is a visit to, which the rail names in place of the exam
   * in focus: on a wide screen the rail's is the only switcher drawn. Set by
   * the page's own control (`ExamSwitcherButton`) while it is mounted.
   */
  visit: VisitedExam | null
  /** Name a visit in the rail. Returns what takes it back, unless another page has named its own since. */
  showVisit: (visit: VisitedExam) => () => void
}

export const useExamSwitcher = create<ExamSwitcherState>((set, get) => ({
  screen: null,
  visiting: null,
  adding: null,
  open: (visiting = null) => set({ screen: 'list', visiting, adding: null }),
  openAdd: (examId = null) => set({ screen: 'add', visiting: null, adding: examId }),
  close: () => set({ screen: null, visiting: null, adding: null }),
  visit: null,
  showVisit: visit => {
    set({ visit })
    return () => { if (get().visit === visit) set({ visit: null }) }
  },
}))

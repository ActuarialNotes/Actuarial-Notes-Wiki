// Fact Check on the page (lib/factCheckMarks.ts): whether a page's text is
// marked checked, changed or under an open issue. One switch for every page —
// the more menu's Fact Check row turns it on, the strip over the article turns
// it off — kept in the browser so a reader checking pages keeps it on.

import { create } from 'zustand'

const KEY = 'actuarial_fact_check_marks'

function stored(): boolean {
  try { return localStorage.getItem(KEY) === '1' } catch { return false }
}

interface FactCheckMarksState {
  on: boolean
  setOn: (on: boolean) => void
}

export const useFactCheckMarksSwitch = create<FactCheckMarksState>(set => ({
  on: stored(),
  setOn: on => {
    try { localStorage.setItem(KEY, on ? '1' : '0') } catch { /* private mode */ }
    set({ on })
  },
}))

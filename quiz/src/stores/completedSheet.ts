// The Completed sheet's open state: the requirements the reader has passed or
// holds by credit, in one list. Opened from Settings and the exam switcher's
// Edit; mounted once, at the app root (components/credits/CompletedSheetHost.tsx).

import { create } from 'zustand'

interface CompletedSheetState {
  open: boolean
  show: () => void
  close: () => void
}

export const useCompletedSheet = create<CompletedSheetState>(set => ({
  open: false,
  show: () => set({ open: true }),
  close: () => set({ open: false }),
}))

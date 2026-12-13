// Help me choose's open state, the route finder (roadmap L36). Opened from
// Your path's credential view and a requirement's ways; mounted once, at the
// app root (components/credits/CreditCheckerHost.tsx).

import { create } from 'zustand'

interface CreditCheckerState {
  open: boolean
  show: () => void
  close: () => void
}

export const useCreditChecker = create<CreditCheckerState>(set => ({
  open: false,
  show: () => set({ open: true }),
  close: () => set({ open: false }),
}))

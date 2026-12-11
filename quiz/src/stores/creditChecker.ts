// The credit checker's open state (roadmap L36). Opened from the Credential
// Path page, a requirement's page, Your credits in Settings and Add an exam;
// mounted once, at the app root (components/credits/CreditCheckerHost.tsx).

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

// Send feedback's open state. The sheet is mounted once, at the app root
// (components/feedback/FeedbackHost.tsx), and opened from the profile menu,
// the rail, Help and Your reports' New report. `sent` counts the messages
// saved this visit, so Your reports can read its list again.

import { create } from 'zustand'

interface FeedbackState {
  open: boolean
  sent: number
  show: () => void
  close: () => void
  markSent: () => void
}

export const useFeedback = create<FeedbackState>(set => ({
  open: false,
  sent: 0,
  show: () => set({ open: true }),
  close: () => set({ open: false }),
  markSent: () => set(s => ({ sent: s.sent + 1 })),
}))

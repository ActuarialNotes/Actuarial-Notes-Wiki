// Send feedback's open state. The sheet is mounted once, at the app root
// (components/feedback/FeedbackHost.tsx), and opened from the profile menu,
// the rail and Help.

import { create } from 'zustand'

interface FeedbackState {
  open: boolean
  show: () => void
  close: () => void
}

export const useFeedback = create<FeedbackState>(set => ({
  open: false,
  show: () => set({ open: true }),
  close: () => set({ open: false }),
}))

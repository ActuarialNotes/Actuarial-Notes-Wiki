// Your path's open state (roadmap L36): the reader's credential, what they have
// completed (passed or by credit) and what is left, in one popup. Opened at a
// view: the path itself (Settings, You, the exam switcher's Edit), Add (Add an
// exam's "Already have credit"), the credential (the Credential Path page), the ACIA's pathway, or
// one requirement's ways (a VEE's or an ACIA module's page). Mounted once, at
// the app root (components/credits/YourPathHost.tsx).

import { create } from 'zustand'

export type YourPathView =
  | { kind: 'path' }
  | { kind: 'add' }
  | { kind: 'credential' }
  | { kind: 'pathway' }
  | { kind: 'ways'; id: string }

interface YourPathState {
  open: boolean
  view: YourPathView
  show: (view?: YourPathView) => void
  close: () => void
}

export const useYourPath = create<YourPathState>(set => ({
  open: false,
  view: { kind: 'path' },
  show: (view = { kind: 'path' }) => set({ open: true, view }),
  close: () => set({ open: false }),
}))

// The clipping tool's state (docs/actuarial-tools.md §20): whether the reader
// is drawing a box, the clip just taken (shown before it is saved), and the
// saved clips, kept in localStorage (`lib/clipStore.ts`). Mounted once by
// `components/clip/ClipHost.tsx`; started from the profile menu, the PDF
// reader's header, the Clips page, or Ctrl/⌘ Shift X.

import { create } from 'zustand'
import { CLIPS_KEY, parseClips, renamed, withClip, withoutClip, type Clip } from '@/lib/clipStore'

type Mode = 'idle' | 'drawing' | 'taken'

interface ClipsState {
  mode: Mode
  /** The clip just taken, until it is saved or let go. */
  draft: Clip | null
  clips: Clip[]
  start: () => void
  cancel: () => void
  take: (clip: Clip) => void
  save: (clip: Clip) => void
  remove: (id: string) => void
  rename: (id: string, name: string) => void
}

function load(): Clip[] {
  try {
    return parseClips(localStorage.getItem(CLIPS_KEY))
  } catch {
    return []
  }
}

function store(list: Clip[]): Clip[] {
  try {
    localStorage.setItem(CLIPS_KEY, JSON.stringify(list))
  } catch {
    // Storage full: keep the clip without its picture rather than not at all.
    try {
      localStorage.setItem(CLIPS_KEY, JSON.stringify(list.map(c => ({ ...c, image: null }))))
    } catch {
      // Nothing more to do: the clip is kept for this visit.
    }
  }
  return list
}

export const useClips = create<ClipsState>(set => ({
  mode: 'idle',
  draft: null,
  clips: typeof localStorage === 'undefined' ? [] : load(),
  start: () => set({ mode: 'drawing', draft: null }),
  cancel: () => set({ mode: 'idle', draft: null }),
  take: clip => set({ mode: 'taken', draft: clip }),
  save: clip => set(s => ({ mode: 'idle', draft: null, clips: store(withClip(s.clips, clip)) })),
  remove: id => set(s => ({ clips: store(withoutClip(s.clips, id)) })),
  rename: (id, name) => set(s => ({ clips: store(renamed(s.clips, id, name)) })),
}))

/** Start a clip from anywhere: the box is drawn over whatever is on screen. */
export const startClip = () => useClips.getState().start()

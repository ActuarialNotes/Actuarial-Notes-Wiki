// A page that searches its own list. While one is mounted, the header's search
// (components/nav/HeaderSearch.tsx: the phone's magnifier, the rail's row,
// Ctrl/⌘ K) opens the page's own field instead of the one search's overlay,
// so what is typed filters what is already on screen. The Resources shelf is
// the one page that does (pages/wiki/WikiResources.tsx).

import { useEffect, useRef } from 'react'
import { create } from 'zustand'

interface PageSearchState {
  /** Opens the page's own field, or null when the page has none. */
  open: (() => void) | null
}

export const usePageSearch = create<PageSearchState>(() => ({ open: null }))

/** Opens the page's own search, if it has one. True when it did. */
export function openPageSearch(): boolean {
  const open = usePageSearch.getState().open
  if (!open) return false
  open()
  return true
}

/** Makes the header's search open `open` while the calling page is mounted. */
export function useOwnPageSearch(open: () => void) {
  const ref = useRef(open)
  ref.current = open
  useEffect(() => {
    const handler = () => ref.current()
    usePageSearch.setState({ open: handler })
    return () => {
      if (usePageSearch.getState().open === handler) usePageSearch.setState({ open: null })
    }
  }, [])
}

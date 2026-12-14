import { useCallback, useEffect, useRef } from 'react'
import { playSound } from '@/lib/soundEngine'
import type { SoundEvent } from '@/lib/soundConfig'

/** How long a run of changes has to stop before its cue plays, in ms. */
export const SETTLE_MS = 450

/**
 * A cue for something that changes in bursts — a slider dragged, a figure
 * typed, a link recomputing: each call restarts the wait, and the cue plays
 * once, when the changes have stopped for `ms`. Nothing plays after unmount.
 */
export function useSettledSound(event: SoundEvent, ms = SETTLE_MS): () => void {
  const timer = useRef<number | null>(null)
  useEffect(() => () => { if (timer.current !== null) window.clearTimeout(timer.current) }, [])
  return useCallback(() => {
    if (timer.current !== null) window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => {
      timer.current = null
      playSound(event)
    }, ms)
  }, [event, ms])
}

// Which of Today's ticks to draw as they land (`lib/doneReveal.ts`). Hand it
// the keys done now, in the order they should tick; it hands back each new
// one's place in the run. A key keeps its place for the life of the page, so
// the class that plays its animation stays on and the tick plays once. Each
// mark is heard as it lands: the pencil `tick`, a concept's line the
// ruler's `strikeThrough` (docs/sound-design.md).

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { newlyDone, revealDelay, REVEAL_LAND_MS, seenFor, withSeen } from '@/lib/doneReveal'
import { playSound } from '@/lib/soundEngine'

const KEY = 'actuarial_today_seen_ticks_v1'

function load(day: string) {
  try {
    const raw = localStorage.getItem(KEY)
    return seenFor(raw ? JSON.parse(raw) : null, day)
  } catch {
    return seenFor(null, day)
  }
}

/**
 * @param scope account and exam, or null while there is nothing to show
 * @param day   today's local day key
 * @param done  the keys done now, in the order they tick
 */
export function useDoneReveal(scope: string | null, day: string, done: readonly string[]): ReadonlyMap<string, number> {
  const [reveal, setReveal] = useState<ReadonlyMap<string, number>>(() => new Map())
  const doneKey = done.join('\n')
  const timers = useRef<number[]>([])
  useEffect(() => () => timers.current.forEach(id => window.clearTimeout(id)), [])

  // A layout effect: the run is set before the page paints, so a new tick is
  // never shown still for a frame before its animation starts.
  useLayoutEffect(() => {
    if (!scope || done.length === 0) return
    const store = load(day)
    const fresh = newlyDone(done, store.seen[scope] ?? [])
    if (fresh.length === 0) return
    try { localStorage.setItem(KEY, JSON.stringify(withSeen(store, scope, fresh))) } catch { /* private window */ }
    const still = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!still) {
      fresh.forEach((key, i) => {
        // A concept's line is struck through as its mark pops in: the ruler
        // stroke under it, then the tick (`step:concept` keys; the card's
        // check and today's circle are ticks alone).
        if (key.includes(':')) timers.current.push(window.setTimeout(() => playSound('strikeThrough'), revealDelay(i)))
        // The session's own key draws no mark: the celebration's bell is its sound.
        if (key !== 'session') timers.current.push(window.setTimeout(() => playSound('checkOff'), revealDelay(i) + REVEAL_LAND_MS))
      })
    }
    setReveal(prev => {
      const next = new Map(prev)
      // Each run counts from its own start: a key's delay runs from when its
      // class goes on, and a key already in the map has played.
      let i = 0
      for (const key of fresh) if (!next.has(key)) next.set(key, i++)
      return next
    })
  // `doneKey` stands for `done`.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scope, day, doneKey])

  return reveal
}

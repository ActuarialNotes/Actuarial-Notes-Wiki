/**
 * Keeping what the reader tapped where they tapped it.
 *
 * Opening one card of a one-open-at-a-time list closes another, and when the
 * one closing is above, everything below it moves up: the card just tapped
 * slides out from under the finger, and the reader lands halfway down
 * something else. Browsers anchor the scroll for this themselves
 * (`overflow-anchor`), but Safari doesn't, and a fold that animates shut moves
 * the page over several frames anyway.
 *
 * `holdInPlace` follows an element for the length of the fold, scrolling the
 * window by however far it has moved, so it stays where it was on screen. The
 * fold's length is a floor, not the end: what the opened card draws can land
 * later on a slow phone, so the hold lasts until the page has been still for a
 * moment (`holdDone`). A touch, a wheel or a key from the reader ends it: their
 * scroll wins.
 */

/** How far the window should scroll so an element that moved from `before` to `after` is back. */
export function anchorShift(before: number, after: number): number {
  const shift = after - before
  return Math.abs(shift) < 0.5 ? 0 : shift
}

/** How long the page must stay still before a hold lets go, and the longest a hold lasts. */
export const HOLD_STILL_MS = 150
export const HOLD_MAX_MS = 1500

/** Whether a hold started at 0 may let go at `now`, the page having last moved at `lastMove`. */
export function holdDone(now: number, lastMove: number, minMs: number): boolean {
  if (now >= HOLD_MAX_MS) return true
  return now >= minMs && now - lastMove >= HOLD_STILL_MS
}

/** Holds `el` at its present place on screen for at least `ms` (a fold's length), and until the page is still. */
export function holdInPlace(el: Element | null | undefined, ms = 320): void {
  if (!el || typeof window === 'undefined') return
  const before = el.getBoundingClientRect().top
  const start = performance.now()
  let lastMove = 0
  let frame = 0
  const stop = () => {
    cancelAnimationFrame(frame)
    for (const type of STOP_EVENTS) window.removeEventListener(type, stop, true)
  }
  for (const type of STOP_EVENTS) window.addEventListener(type, stop, { capture: true, passive: true })
  const step = () => {
    if (!el.isConnected) return stop()
    const now = performance.now() - start
    const shift = anchorShift(before, el.getBoundingClientRect().top)
    if (shift !== 0) {
      window.scrollBy({ top: shift, behavior: 'instant' })
      lastMove = now
    }
    if (holdDone(now, lastMove, ms)) stop()
    else frame = requestAnimationFrame(step)
  }
  frame = requestAnimationFrame(step)
}

const STOP_EVENTS = ['touchstart', 'wheel', 'keydown'] as const

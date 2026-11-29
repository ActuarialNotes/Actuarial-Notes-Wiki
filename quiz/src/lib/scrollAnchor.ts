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
 * window by however far it has moved, so it stays where it was on screen. A
 * touch, a wheel or a key from the reader ends it: their scroll wins.
 */

/** How far the window should scroll so an element that moved from `before` to `after` is back. */
export function anchorShift(before: number, after: number): number {
  const shift = after - before
  return Math.abs(shift) < 0.5 ? 0 : shift
}

/** Holds `el` at its present place on screen for `ms` (a fold's length, with room to settle). */
export function holdInPlace(el: Element | null | undefined, ms = 320): void {
  if (!el || typeof window === 'undefined') return
  const before = el.getBoundingClientRect().top
  const until = performance.now() + ms
  let frame = 0
  const stop = () => {
    cancelAnimationFrame(frame)
    for (const type of STOP_EVENTS) window.removeEventListener(type, stop, true)
  }
  for (const type of STOP_EVENTS) window.addEventListener(type, stop, { capture: true, passive: true })
  const step = () => {
    if (!el.isConnected) return stop()
    const shift = anchorShift(before, el.getBoundingClientRect().top)
    if (shift !== 0) window.scrollBy({ top: shift, behavior: 'instant' })
    if (performance.now() < until) frame = requestAnimationFrame(step)
    else stop()
  }
  frame = requestAnimationFrame(step)
}

const STOP_EVENTS = ['touchstart', 'wheel', 'keydown'] as const

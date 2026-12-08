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
 *
 * The fold's length is counted from when the page starts to move, not from the
 * tap: on a slow phone the render that closes the card above can take longer
 * than the fold itself, and a hold timed from the tap had ended before
 * anything moved.
 */

/** How far the window should scroll so an element that moved from `before` to `after` is back. */
export function anchorShift(before: number, after: number): number {
  const shift = after - before
  return Math.abs(shift) < 0.5 ? 0 : shift
}

/** How long a hold waits for the page to start moving before it gives up. */
export const HOLD_WAIT_MS = 2000

/**
 * Whether a hold goes on following: until `settleMs` have passed with nothing
 * moving since the last movement, or, while nothing has moved yet, until
 * `waitMs` after the tap.
 */
export function holdContinues(
  { now, start, lastMove }: { now: number; start: number; lastMove: number | null },
  settleMs: number,
  waitMs = HOLD_WAIT_MS,
): boolean {
  return lastMove === null ? now - start < waitMs : now - lastMove < settleMs
}

/**
 * Holds `el` at its place on screen until the page has settled for `ms` (a
 * fold's length, with room to settle). Only a move of the page's layout is
 * answered: a scroll by anyone else (a link scrolled into view) is where the
 * element now belongs, and is left alone.
 */
export function holdInPlace(el: Element | null | undefined, ms = 320): void {
  if (!el || typeof window === 'undefined') return
  let onScreen = el.getBoundingClientRect().top
  let inPage = onScreen + window.scrollY
  const start = performance.now()
  let lastMove: number | null = null
  let frame = 0
  const stop = () => {
    cancelAnimationFrame(frame)
    for (const type of STOP_EVENTS) window.removeEventListener(type, stop, true)
  }
  for (const type of STOP_EVENTS) window.addEventListener(type, stop, { capture: true, passive: true })
  const step = () => {
    if (!el.isConnected) return stop()
    const top = el.getBoundingClientRect().top
    const now = performance.now()
    if (anchorShift(inPage, top + window.scrollY) !== 0) {
      // The layout moved it: scroll it back to where it was on screen.
      inPage = top + window.scrollY
      lastMove = now
      const shift = anchorShift(onScreen, top)
      if (shift !== 0) window.scrollBy({ top: shift, behavior: 'instant' })
    } else {
      onScreen = top
    }
    if (holdContinues({ now, start, lastMove }, ms)) frame = requestAnimationFrame(step)
    else stop()
  }
  frame = requestAnimationFrame(step)
}

const STOP_EVENTS = ['touchstart', 'wheel', 'keydown'] as const

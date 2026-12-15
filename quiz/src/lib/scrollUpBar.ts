// The exam page's compact bar on a phone (components/wiki/ScrollUpBar.tsx):
// the top row scrolls away with the page, and once the page's title has gone
// with it, scrolling back up brings a slim bar naming the page. Scrolling down
// puts it away again. Pure: the hook feeds it the window's scroll.

/** Below this many pixels from the top the page's own title is on screen, so no bar. */
export const SCROLL_UP_BAR_FROM = 160

/** A move shorter than this is a jitter of the finger, not a direction. */
export const SCROLL_UP_BAR_SLACK = 6

export interface ScrollUpBarState {
  shown: boolean
  /** Where the last move that counted ended. */
  anchor: number
}

export const SCROLL_UP_BAR_START: ScrollUpBarState = { shown: false, anchor: 0 }

/** The bar after the window has scrolled to `y`. Returns `state` itself when nothing changed. */
export function nextScrollUpBar(state: ScrollUpBarState, y: number): ScrollUpBarState {
  if (y < SCROLL_UP_BAR_FROM) {
    return state.shown || state.anchor !== y ? { shown: false, anchor: y } : state
  }
  const moved = y - state.anchor
  if (Math.abs(moved) < SCROLL_UP_BAR_SLACK) return state
  const shown = moved < 0
  return { shown, anchor: y }
}

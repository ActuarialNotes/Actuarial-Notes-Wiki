// The one search opening out of the magnifier it was pressed on (a phone's top
// row, components/nav/HeaderSearch.tsx): the button widens into the search's
// field while the results rise from the foot of the screen, and closing runs it
// backwards. index.css ("The search grows out of its button") draws it; this
// finds the button and measures how far the field has to come.

import { motionAllowed } from '@/lib/viewTransition'

type Box = Pick<DOMRect, 'left' | 'right' | 'top' | 'bottom' | 'width' | 'height'>

/** Is all of a box on the screen? A header scrolled out of sight is nothing to grow from. */
export function onScreen(box: Box, width: number, height: number): boolean {
  return box.width > 0 && box.height > 0 && box.left >= 0 && box.top >= 0 && box.right <= width && box.bottom <= height
}

/** What stands between the field at rest and the button: the custom properties index.css reads. */
export function growFrom(button: Box, field: Box): Record<string, string> {
  const centre = (b: Box) => (b.top + b.bottom) / 2
  const px = (n: number) => `${Math.round(n * 100) / 100}px`
  return {
    '--grow-left': px(button.left - field.left),
    '--grow-right': px(field.right - button.right),
    '--grow-y': px(centre(button) - centre(field)),
    '--grow-height': px(button.height),
  }
}

/**
 * The magnifier on the page under the search, or null where the search just
 * settles in: on a wide screen, for a reader who asked for less motion, with
 * the header scrolled away, and while a page move is drawing its own picture
 * (Back onto the search from a result).
 */
export function searchButtonBox(): DOMRect | null {
  if (!motionAllowed() || document.documentElement.dataset.paper) return null
  for (const button of document.querySelectorAll('[data-testid="header-search"]')) {
    const box = button.getBoundingClientRect()
    if (onScreen(box, window.innerWidth, window.innerHeight)) return box
  }
  return null
}

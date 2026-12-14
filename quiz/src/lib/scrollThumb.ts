/**
 * Where a scroll indicator's thumb sits under a strip that scrolls sideways:
 * its width is the share of the strip on screen, its left edge how far along
 * the strip the view is. Null when everything fits, so no bar is drawn.
 * Percentages of the track. Pure.
 */
export function scrollThumb(scrollLeft: number, scrollWidth: number, clientWidth: number): { left: number; width: number } | null {
  if (clientWidth <= 0 || scrollWidth <= clientWidth + 1) return null
  const width = Math.max(12, (clientWidth / scrollWidth) * 100)
  const room = scrollWidth - clientWidth
  const at = Math.min(1, Math.max(0, scrollLeft / room))
  return { left: at * (100 - width), width }
}

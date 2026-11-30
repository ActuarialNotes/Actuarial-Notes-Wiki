/**
 * The title an equation or a figure is shown under when it is magnified.
 *
 * Math focus and image focus cover the whole screen, which hid the header of
 * the page the reader tapped on: a magnified formula stood alone with nothing
 * saying which concept it belonged to. So the overlay keeps that title in its
 * own top bar. A surface marks its title element `data-focus-title={title}`; the
 * nearest one around the tapped element is the title, found by walking up from
 * the tap and asking each ancestor for a marked title inside it. A surface
 * with no marked title (a quiz question) gets none, and the top bar shows only
 * the position.
 */

export const FOCUS_TITLE_SELECTOR = '[data-focus-title]'

/** The parts of an element this module reads (an `Element` has them all). */
export interface TitleNode {
  parentElement: TitleNode | null
  matches(selector: string): boolean
  querySelector(selector: string): TitleNode | null
  getAttribute(name: string): string | null
  textContent: string | null
}

/** The title of the surface `target` sits on, or '' when it has none. */
export function focusTitle(target: TitleNode): string {
  for (let node: TitleNode | null = target; node; node = node.parentElement) {
    const marked = node.matches(FOCUS_TITLE_SELECTOR) ? node : node.querySelector(FOCUS_TITLE_SELECTOR)
    if (marked) {
      // A bare attribute rendered by React reads "true": fall back to the text.
      const value = marked.getAttribute('data-focus-title')
      const text = (value && value !== 'true' ? value : marked.textContent ?? '').trim()
      if (text) return text
    }
  }
  return ''
}

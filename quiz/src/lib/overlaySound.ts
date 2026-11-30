/**
 * Which cue an overlay arriving or leaving makes (`docs/sound-design.md`,
 * "Windows, menus and folds").
 *
 * Every dialog, sheet, menu and the reader's pane is drawn arriving and leaving
 * by a class (`paper-scrim`, `paper-fade`, `paper-drop`, `concept-popup-aside`),
 * and `components/OverlaySound.tsx` watches those elements come and go. This is
 * the decision it asks, pure so it can be tested without a DOM: given what came
 * and went in one batch of DOM changes, which one cue plays.
 *
 * The rules:
 *   • A sheet (a popup, an info sheet, the reader) opens with `open` and closes
 *     with `close`, or with `dismiss` when its handle pulled it off the screen.
 *   • A menu (a dropdown, a More menu) is smaller and far more frequent: `lift`
 *     and `lay`, no slide and no thud.
 *   • One batch, one cue. An arrival outranks a leaving (a menu row that opens a
 *     popup is heard as the popup opening), and a sheet outranks a menu.
 *   • Something of a kind arriving where the same kind left is the content
 *     changing in place (the exam switcher stepping to its next question, a
 *     menu to its next level): nothing plays.
 */

import type { SoundEvent } from '@/lib/soundConfig'

/**
 * What an overlay is, for sound: `none` opts it out (`data-overlay-sound="none"`).
 * A `lens` is a viewer that only looks closer at something already on the page
 * (an image or an equation up close): the loupe set down and lifted off, not a
 * sheet slid in.
 */
export type OverlayKind = 'sheet' | 'lens' | 'menu' | 'none'

/** The elements the observer watches. */
export const OVERLAY_SELECTOR =
  '.paper-scrim, .paper-fade, .paper-drop, .concept-popup-aside, [role="menu"], [role="listbox"], [data-overlay-sound]'

/** An element's kind: its `data-overlay-sound` if it names one, else by its role and class. */
export function overlayKind(explicit: string | null | undefined, classes: string, role?: string | null): OverlayKind {
  const named = explicit?.trim()
  if (named === 'sheet' || named === 'lens' || named === 'menu' || named === 'none') return named
  if (role === 'menu' || role === 'listbox') return 'menu'
  // `paper-drop` alone is a panel dropping from its control: a menu. A dialog
  // that pairs it with a `paper-fade` backdrop is heard by the backdrop.
  return /(^|\s)paper-drop(\s|$)/.test(classes) ? 'menu' : 'sheet'
}

export interface LeftOverlay {
  kind: OverlayKind
  /** Pulled off the screen by its handle, so it has already been drawn leaving. */
  dragged?: boolean
}

const ARRIVES = { sheet: 'open', lens: 'focusOpen', menu: 'lift' } as const satisfies Record<string, SoundEvent>

/** The one cue for a batch of overlays arriving and leaving, or `null` for none. */
export function overlayCue(arrived: OverlayKind[], left: LeftOverlay[]): SoundEvent | null {
  const came = new Set(arrived.filter(k => k !== 'none'))
  const went = left.filter(l => l.kind !== 'none')
  const wentKinds = new Set(went.map(l => l.kind))

  for (const kind of ['sheet', 'lens', 'menu'] as const) {
    if (!came.has(kind)) continue
    if (wentKinds.has(kind)) return null
    return ARRIVES[kind]
  }
  if (came.size > 0) return null

  const sheets = went.filter(l => l.kind === 'sheet')
  if (sheets.length > 0) return sheets.every(l => l.dragged) ? 'dismiss' : 'close'
  if (wentKinds.has('lens')) return 'focusClose'
  if (went.length > 0) return 'lay'
  return null
}

/**
 * How long after the page's address changes the observer stays quiet. A page
 * move takes its overlays with it (a menu on the page left, the reader that
 * `closeIfLeft` shuts a moment later), and the move has its own cue.
 */
export const PAGE_MOVE_QUIET_MS = 400

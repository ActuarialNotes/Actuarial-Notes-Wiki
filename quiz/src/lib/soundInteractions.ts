/**
 * Which cue does a given interaction make?
 *
 * The app has hundreds of buttons across ~90 components, so rather than wiring
 * a `play()` call into every `onClick`, one delegated listener
 * (`components/SoundEffects.tsx`) walks up from the event target, describes the
 * nearest interactive element, and asks this module what to play.
 *
 * The decision itself is a pure function over a plain description, so it can be
 * unit-tested without a DOM.
 *
 * Components override the default with `data-sound`:
 *   data-sound="none"   → stay silent (something else plays a better cue)
 *   data-sound="open"   → any SoundEvent name
 *
 * Two overrides carry most of the weight in practice: `press` for the solid,
 * primary-action buttons that should keep the low thump under the press (the
 * `Button` component applies it for its solid variants), and `tick` for a row
 * in a list of choices — a topic, a concept, a question.
 */

import { SOUND_RECIPES, type SoundEvent } from '@/lib/soundConfig'
import type { PaperMove } from '@/lib/viewTransition'

/** What the delegated listener managed to learn about the pressed element. */
export interface InteractionTarget {
  /** Tag name, e.g. `button` (case-insensitive). */
  tag: string
  /** Value of the nearest `data-sound` attribute, if any. */
  explicit?: string | null
  role?: string | null
  /** `type` attribute, for inputs. */
  type?: string | null
  disabled?: boolean
  /**
   * Checked state *before* the interaction, for checkboxes and switches (and
   * `aria-pressed`, or `data-checked` on a row that picks without a role).
   */
  checked?: boolean | null
  /**
   * Folded open *before* the interaction, for a control that folds something
   * (`aria-expanded`, or a `<summary>`'s `<details>`); `null` for one that
   * doesn't.
   */
  expanded?: boolean | null
  /** Opens a menu or a dialog (`aria-haspopup`): the overlay sounds itself. */
  popup?: boolean
  /**
   * A Close button inside an overlay: the overlay is heard leaving
   * (`components/OverlaySound.tsx`), so the press would be a second cue.
   */
  closesOverlay?: boolean
  /**
   * Drawn as something to press (the pointer cursor) though it is none of the
   * elements and roles above: a row with its own click handler. It gets the
   * plain `click`, so no press in the app goes unheard.
   */
  pointer?: boolean
}

const EVENT_NAMES = new Set<string>(Object.keys(SOUND_RECIPES))

/** Typing, dragging and scrubbing should never make noise. */
const SILENT_TAGS = new Set(['input', 'textarea', 'select', 'option'])

/** Inputs that behave like a switch rather than a field. */
const TOGGLE_INPUT_TYPES = new Set(['checkbox', 'radio'])

/** Roles that flip a setting on or off — those get the pitched toggle pair. */
const TOGGLE_ROLES = new Set(['switch'])

/**
 * Roles that tick an item in a list of choices — the topic/concept/question
 * pickers. A box is ticked, not flipped, so it gets the dry `tick` detent in
 * both directions rather than the up/down toggle pair.
 */
const CHECK_ROLES = new Set(['checkbox', 'menuitemcheckbox'])

/**
 * The cues that tick something, with the one that takes the tick back: a box
 * already ticked is rubbed out, not ticked again.
 */
const UNTICK: Partial<Record<SoundEvent, SoundEvent>> = { tick: 'untick', tickAll: 'untickAll' }

/** Roles that mean "you picked one of several", which gets the softer cue. */
const SELECT_ROLES = new Set(['tab', 'option', 'radio', 'menuitemradio'])

/** Roles that behave like a plain button. */
const BUTTON_ROLES = new Set(['button', 'link', 'menuitem'])

export function isSoundEvent(name: string): name is SoundEvent {
  return EVENT_NAMES.has(name)
}

/**
 * Resolve the cue for an interaction, or `null` for silence.
 *
 * Order matters: disabled controls are always silent, then an explicit
 * `data-sound` wins (including `data-sound="none"`), then the element's kind.
 */
export function resolveInteractionSound(target: InteractionTarget | null): SoundEvent | null {
  if (!target) return null

  if (target.disabled) return null

  const tag = target.tag.toLowerCase()
  const role = target.role?.toLowerCase() ?? null
  const inputType = target.type?.toLowerCase() ?? ''
  // One of several picked (a tab, a radio): pressing the chosen one again
  // takes nothing back, so it never rubs out.
  const picksOne = (role !== null && SELECT_ROLES.has(role)) || inputType === 'radio'

  const explicit = target.explicit?.trim()
  if (explicit) {
    if (explicit === 'none') return null
    if (!isSoundEvent(explicit)) return null
    const undo = UNTICK[explicit]
    return undo && target.checked === true && !picksOne ? undo : explicit
  }

  if (target.closesOverlay) return null

  // Switches report which way they just flipped. `checked` is read before the
  // browser applies the change, so the cue describes the state being entered,
  // not the one being left. A box is ticked in pencil and unticked with the
  // eraser, so a list of picks says which way each press went.
  if (role && TOGGLE_ROLES.has(role)) return target.checked ? 'toggleOff' : 'toggleOn'
  if (role && CHECK_ROLES.has(role)) return target.checked ? 'untick' : 'tick'
  if (tag === 'input' && TOGGLE_INPUT_TYPES.has(inputType)) {
    if (inputType === 'radio') return 'select'
    return target.checked ? 'untick' : 'tick'
  }

  if (SILENT_TAGS.has(tag)) return null

  // A control that folds something open or shut, the paper crease either
  // way. A menu's or a dialog's trigger reports `aria-expanded` too, but what
  // it opens is heard by the overlay observer (`lift`, `open`), so it keeps
  // the plain press.
  if (target.expanded != null && !target.popup) return target.expanded ? 'fold' : 'unfold'

  if (role && SELECT_ROLES.has(role)) return 'select'
  if (tag === 'a' || tag === 'button' || tag === 'summary') return 'click'
  if (role && BUTTON_ROLES.has(role)) return 'click'
  if (target.pointer) return 'click'

  return null
}

/**
 * What a press plays: the one click, and the layer that says what the press
 * did. Check is the click and the stamp; Flag is the click and the tab pressed
 * on; a plain button is the click by itself. A mouse passes `clickUp`: its
 * button has already been heard going down, and the layer lands as it comes up.
 */
export function pressCues(target: InteractionTarget | null, strike: 'click' | 'clickUp' = 'click'): SoundEvent[] {
  const cue = resolveInteractionSound(target)
  if (!cue) return []
  return cue === 'click' ? [strike] : [strike, cue]
}

/** The shortest a button is heard held: a trackpad's tap goes down and up in the same instant. */
export const MIN_HOLD_MS = 60

/** How long after a mouse button is let go its up beat plays, having been held for `heldMs`. */
export function releaseDelay(heldMs: number): number {
  return Math.max(0, MIN_HOLD_MS - heldMs)
}

/**
 * How far a finger may travel between press and release and still count as a
 * tap rather than a drag. Roughly the touch slop the platforms themselves use
 * (~8dp on Android); big enough that a still finger's jitter doesn't read as a
 * drag, small enough that the first moments of a scroll do.
 */
export const PRESS_SLOP_PX = 10

/** What became of a press, measured between `pointerdown` and `pointerup`. */
export interface PressRelease {
  /** Distance the pointer travelled between press and release, in CSS px. */
  movedPx: number
  /** Did the release land back on (or inside) the element that was pressed? */
  onTarget: boolean
}

/**
 * Did a press actually activate the thing under it?
 *
 * On a touch screen a `pointerdown` is not yet a press: the same finger starts
 * a scroll, and the control it happened to land on is never activated. So the
 * cue waits for the release and asks this — a tap is a release that lands back
 * on what it pressed, having barely moved.
 *
 * Both halves matter. The release lands on target but the finger travelled:
 * that's a scroll, where the content moves *with* the finger and leaves the
 * same element underneath it. The finger stayed put but the release is
 * elsewhere: the element moved or was covered, and the browser fires no click
 * either.
 */
export function pressActivates({ movedPx, onTarget }: PressRelease): boolean {
  return onTarget && movedPx <= PRESS_SLOP_PX
}

/**
 * The cue for a change of page, from the move the page draws (`paperMove` in
 * `lib/viewTransition.ts`): a sheet laid over the one being read is
 * `navigate`, Back lifting it off is `back`, and a move between the four
 * places is `slide`. No move (a redirect, a change of query) plays nothing.
 */
export function routeCue(move: PaperMove | null): SoundEvent | null {
  switch (move) {
    case 'push': return 'navigate'
    case 'pop': return 'back'
    case 'next':
    case 'prev': return 'slide'
    default: return null
  }
}

/** How far apart the zoom's sounded steps are, as a ratio: one every half-octave of magnification. */
export const ZOOM_STEP_RATIO = Math.SQRT2

/** Which half-octave step of zoom `zoom` sits on, counted from `base` (1×, or the page's fit). */
function zoomStep(zoom: number, base: number): number {
  return Math.floor(Math.log(zoom / base) / Math.log(ZOOM_STEP_RATIO) + 1e-6)
}

/**
 * The lens cue for a zoom moving from `from` to `to`, or `null`.
 *
 * A pinch or a wheel zooms continuously, sixty changes a second, so a cue per
 * change would be a buzz. Instead the range is cut into steps a half-octave
 * apart (1×, 1.41×, 2×, 2.83×, 4×), and only crossing one is heard: `lensIn`
 * going up, `lensOut` coming down. A key that zooms by a step crosses one, so
 * it is heard every press; a slow pinch is heard as a ratchet.
 */
export function zoomCue(from: number, to: number, base = 1): 'lensIn' | 'lensOut' | null {
  if (!(from > 0) || !(to > 0) || !(base > 0) || from === to) return null
  const a = zoomStep(from, base)
  const b = zoomStep(to, base)
  if (b > a) return 'lensIn'
  if (b < a) return 'lensOut'
  return null
}

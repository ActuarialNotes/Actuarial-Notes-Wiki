/**
 * When a wait is heard (`docs/sound-design.md`, "Waiting").
 *
 * The app shows a wait three ways: the loading mark (`components/LoadingMark.tsx`,
 * every page's chunk and data), a spinner beside a "Loading…" line, and an
 * element marked `data-loading-sound`. `components/LoadingSound.tsx` watches them
 * come and go and asks this module, pure so it can be tested without a DOM,
 * whether a cue plays.
 *
 * The rules:
 *   • A wait is heard only once it shows. The mark fades in after 300 ms, so a
 *     wait shorter than that makes no sound, the way it draws nothing.
 *   • It is heard twice, at most: `loading` as it shows, `loaded` when it ends.
 *     Nothing plays while it lasts; the rules forbid ambience.
 *   • `loaded` answers a `loading`. A wait that was never heard ends silently.
 *   • A wait the reader left (the page changed under it) ends silently: the
 *     move has its own cue.
 *   • A spinner inside a control is the control's own: Save showing it is
 *     heard by what the save does, not as a wait.
 */

import type { SoundEvent } from '@/lib/soundConfig'

/** The elements the observer watches. */
export const LOADING_SELECTOR = '.loading-mark, .animate-spin, [data-loading-sound]'

/** How long a wait must last before it is heard: the loading mark's fade-in delay (`.loading-mark` in index.css). */
export const LOADING_HEARD_MS = 300

/** What the observer learned about one element that matched `LOADING_SELECTOR`. */
export interface WaitElement {
  /** The nearest `data-loading-sound` on it or around it: `none` opts out, anything else opts in. */
  explicit?: string | null
  /** Its `class` attribute. */
  classes: string
  /** Inside a button, a link or a `role="button"`. */
  inControl: boolean
}

/** Is this element a wait the reader is shown? */
export function isWait({ explicit, classes, inControl }: WaitElement): boolean {
  const named = explicit?.trim()
  if (named === 'none') return false
  if (named) return true
  if (/(^|\s)loading-mark(\s|$)/.test(classes)) return true
  return /(^|\s)animate-spin(\s|$)/.test(classes) && !inControl
}

/** A wait in progress. */
export interface Wait {
  /** When it began, in ms. */
  since: number
  /** The page it began on. */
  path: string
  /** Whether `loading` played for it. */
  heard: boolean
}

export interface WaitStep {
  wait: Wait | null
  cue: Extract<SoundEvent, 'loading' | 'loaded'> | null
}

/**
 * One step of the wait: given the wait so far (or none), whether anything is
 * still loading, the time, the page, and whether a cue may play now (a gesture
 * has unlocked sound and nothing bigger is sounding), the wait after it and the
 * cue to play.
 */
export function waitStep(wait: Wait | null, busy: boolean, now: number, path: string, mayPlay: boolean): WaitStep {
  if (busy) {
    if (!wait || wait.path !== path) return { wait: { since: now, path, heard: false }, cue: null }
    if (!wait.heard && mayPlay && now - wait.since >= LOADING_HEARD_MS) {
      return { wait: { ...wait, heard: true }, cue: 'loading' }
    }
    return { wait, cue: null }
  }
  if (wait?.heard && wait.path === path && mayPlay) return { wait: null, cue: 'loaded' }
  return { wait: null, cue: null }
}

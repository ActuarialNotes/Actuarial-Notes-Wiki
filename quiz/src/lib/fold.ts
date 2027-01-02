/**
 * How far and how long a fold moves (components/ui/Fold.tsx, style guide §9.2).
 *
 * A fold moves everything under it, so it runs on an even curve, never the
 * smear cut: the cut skips most of the journey in one frame, which on a card
 * three screens tall threw the page 2,000 pixels at once.
 *
 * Only the part on screen is moved. A card three screens tall shows one screen
 * of itself, so the rest is laid down (or taken away) out of sight in one go,
 * and the part the reader sees travels at a pace the eye can follow.
 */

/** The even curve folds run on: the one the app's moves had before the smear cut. */
export { FALLBACK_EASE as FOLD_EASING } from '@/lib/motion'

export interface FoldTravel {
  /** The height the move starts at: the present one, less what is off screen. */
  from: number
  /** The height it ends at. An opened fold goes on from there to its full height, off screen. */
  to: number
  /**
   * Which edge of the content stays put. `end` when the fold's top is above the
   * screen: the reader sees its last lines, so those are the ones that stay.
   */
  hold: 'start' | 'end'
}

/**
 * The move between two heights, for a fold whose top edge is `top` pixels down
 * a screen `screen` pixels tall. `rise` is how far up the move itself will carry
 * the fold (`foldRise`): what is off screen now and won't be by the end.
 */
export function foldTravel(height: number, target: number, top: number, screen: number, rise = 0): FoldTravel {
  if (target >= height) {
    const room = Math.max(0, screen - top + rise)
    return { from: height, to: Math.min(target, Math.max(height, room)), hold: 'start' }
  }
  if (top < 0) {
    return { from: Math.max(target, Math.min(height, height + top, screen)), to: target, hold: 'end' }
  }
  return { from: Math.max(target, Math.min(height, screen - top)), to: target, hold: 'start' }
}

/**
 * How far a fold is carried up by the ones folding shut above it: their height,
 * less what the page can scroll back to hold the row in place (`holdInPlace`).
 * Near the top of a page it can't scroll that far.
 */
export function foldRise(closingAbove: number, scrolled: number): number {
  return Math.max(0, closingAbove - Math.max(0, scrolled))
}

const SHORTEST = 180
const LONGEST = 340

/** How long a fold that moves `distance` pixels takes: a line is quick, a screenful has time to be followed. */
export function foldMs(distance: number): number {
  const d = Math.abs(distance)
  if (d < 1) return 0
  return Math.round(Math.min(LONGEST, SHORTEST + d * 0.3))
}

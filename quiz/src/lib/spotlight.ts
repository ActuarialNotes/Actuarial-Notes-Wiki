/**
 * Spotlight: one block of a page at full contrast, the rest dimmed, so the
 * eye has one place to be (a concept's page and the reader; the row is in the
 * concept's More menu, `components/learn/SpotlightRows.tsx`).
 *
 * This module is the rule, pure and tested; `hooks/useSpotlight.ts` measures
 * the page and marks the blocks.
 *
 * - The block in focus is the **first one whose top is in view** under the
 *   page's top edge (the header, or a pinned section heading). A block whose
 *   top has slid under that edge by more than `TOP_GRACE` gives way to the next.
 *   No block's top on screen (one tall block fills it): the one covering the
 *   edge keeps the focus.
 * - With a mouse, the block **under the pointer** is in focus while the
 *   pointer is on it. A scroll hands the focus back to the rule above until the
 *   mouse moves again, so the wheel never leaves focus on a block that merely
 *   slid under a resting pointer.
 * - A block the reader **clicks or taps is pinned**: it keeps the focus while
 *   any of it is on screen, then the rule above takes over again.
 * - Headings and pictures are never in focus themselves (`candidate: false`).
 * - Scrolling, fast or slow, never lifts the dimming: one block stays in focus.
 * - While the page is read aloud (Listen), the voice leads: the block in focus
 *   is the one holding the spoken word, a heading included (`spokenBlock`).
 */

export type SpotlightStrength = 'gentle' | 'medium' | 'strong'

export const SPOTLIGHT_STRENGTHS: SpotlightStrength[] = ['gentle', 'medium', 'strong']

export const SPOTLIGHT_LABEL: Record<SpotlightStrength, string> = {
  gentle: 'Gentle',
  medium: 'Medium',
  strong: 'Strong',
}

/** The opacity of a block out of focus. */
export const SPOTLIGHT_DIM: Record<SpotlightStrength, number> = {
  gentle: 0.55,
  medium: 0.32,
  strong: 0.16,
}

export const DEFAULT_STRENGTH: SpotlightStrength = 'gentle'

/** How far (px) a block's top may slide under the edge and keep the focus. */
export const TOP_GRACE = 12

/** A block whose top is this close to the bottom of the view isn't "in view". */
export const BOTTOM_MARGIN = 40

/** A pinned block keeps the focus while more than this much of it shows. */
const PINNED_MIN = 8

export interface BlockBox {
  /** Top and bottom in the same coordinates as `edge` and `viewBottom`. */
  top: number
  bottom: number
  /** Can this block be the one in focus (not a heading or a picture)? */
  candidate: boolean
}

export interface FocusInput {
  /** Where the readable view starts: under the header and any pinned heading. */
  edge: number
  /** Where the readable view ends. */
  viewBottom: number
  /** The block the reader clicked or tapped, if any. */
  pinned: number | null
  /** The block under the mouse pointer, if any. */
  hovered?: number | null
}

export interface FocusPick {
  /** The block in focus, or -1 when there is none. */
  active: number
  /** The pin, kept while its block is on screen, else dropped. */
  pinned: number | null
}

export function pickFocus(blocks: BlockBox[], { edge, viewBottom, pinned, hovered = null }: FocusInput): FocusPick {
  if (hovered != null) {
    const h = blocks[hovered]
    if (h && h.candidate && h.bottom > edge && h.top < viewBottom) return { active: hovered, pinned: null }
  }
  if (pinned != null) {
    const b = blocks[pinned]
    if (b && b.candidate && b.bottom > edge + PINNED_MIN && b.top < viewBottom) return { active: pinned, pinned }
  }
  let cover = -1
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i]
    if (!b.candidate) continue
    if (cover < 0 && b.bottom > edge) cover = i
    if (b.top >= edge - TOP_GRACE) {
      if (b.top < viewBottom - BOTTOM_MARGIN) return { active: i, pinned: null }
      break
    }
  }
  return { active: cover, pinned: null }
}

/**
 * The blocks that sit with the one in focus at half strength: the heading of
 * its section (so the reader knows where they are) and a picture directly
 * before it (a figure belongs to the words under it).
 */
export function companions(
  kinds: ('block' | 'heading' | 'picture')[],
  active: number,
): number[] {
  if (active < 0) return []
  const out: number[] = []
  if (kinds[active - 1] === 'picture') out.push(active - 1)
  for (let i = active - 1; i >= 0; i--) {
    if (kinds[i] === 'heading') {
      out.push(i)
      break
    }
  }
  return out
}

/**
 * The block Listen's voice is on: `blocks` are the token indexes each one
 * holds, `token` the word being spoken. Before the first word it is the first
 * block with words; once the page has been read (`ended`) nothing is dimmed.
 */
export function spokenBlock(blocks: number[][], token: number | null, ended: boolean): number {
  if (token != null) return blocks.findIndex(tokens => tokens.includes(token))
  return ended ? -1 : blocks.findIndex(tokens => tokens.length > 0)
}

export function parseStrength(value: string | null): SpotlightStrength {
  return SPOTLIGHT_STRENGTHS.includes(value as SpotlightStrength) ? (value as SpotlightStrength) : DEFAULT_STRENGTH
}

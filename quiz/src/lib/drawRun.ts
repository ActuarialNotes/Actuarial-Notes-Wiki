// Shuffle's draw, heard and seen one question at a time (docs/sound-design.md,
// "Shuffle's draw"). The riffle plays on the press; then every question the
// draw holds is dealt onto the card with its own `draw` cue, so a draw of 12
// is twelve cards and a draw of 60 is sixty. The run is fitted to a budget so a
// big draw deals faster rather than longer, never faster than the cue can be
// heard apart, and the list on the card counts up with it.

/** The riffle's length: the first card lands as the deck is squared off. */
export const DRAW_LEAD_MS = 180
/** A whole draw aims to be dealt in this long. */
export const DRAW_BUDGET_MS = 1400
/** No slower than this between cards: a small draw is dealt, not counted out. */
export const DRAW_MAX_GAP_MS = 110
/** No faster than this: closer and two cards are heard as one. */
export const DRAW_MIN_GAP_MS = 28

/** The gap between cards for a draw of `count`. */
export function drawGap(count: number): number {
  if (count <= 1) return DRAW_MAX_GAP_MS
  return Math.min(DRAW_MAX_GAP_MS, Math.max(DRAW_MIN_GAP_MS, Math.floor(DRAW_BUDGET_MS / (count - 1))))
}

/**
 * When each card lands, in ms after the press: one entry per card. `lead` is
 * when the first lands (Shuffle's riffle by default). The pre-quiz New
 * concepts list deals its concepts on the same schedule, one card each.
 */
export function drawSchedule(count: number, lead = DRAW_LEAD_MS): number[] {
  const gap = drawGap(count)
  return Array.from({ length: Math.max(0, count) }, (_, i) => lead + i * gap)
}

/** How many cards have landed `elapsed` ms after the press. */
export function cardsDealt(schedule: readonly number[], elapsed: number): number {
  let n = 0
  while (n < schedule.length && schedule[n] <= elapsed) n++
  return n
}

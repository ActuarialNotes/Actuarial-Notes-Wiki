// The level-up ceremony's clock (components/ConceptLevelUpCeremony.tsx). Pure
// and tested, so the pace is decided in one place and the CSS it has to agree
// with is named beside each number.
//
// Each card is an outline in the line colour whose edge is traced in the text
// colour (`.ceremony-trace` in index.css, on the smear cut), and when the trace
// closes the card lands: its level square fills and its label shows. One card
// has the popup to itself and traces slowly; several arrive a beat apart in a
// grid, so a ten-concept quiz takes about as long as a two-concept one. When
// the last card has landed and held a moment, the title takes its final words
// and Continue appears under the cards. There is no summary after it: the
// results page behind lists every level-up under Levelled up.

/** How long a card in a grid takes to trace its edge — `.ceremony-trace` in index.css. */
export const TRACE_MS = 700

/** How long a lone card takes — `.ceremony-card--lone .ceremony-trace` in index.css. */
export const LONE_TRACE_MS = 1100

/** The grid's pacing. */
export const GRID = {
  /** The longest the cascade of cards arriving may take, whatever the count. */
  cascadeMs: 1200,
  /** The widest gap between two cards, so a short run still reads as one ripple. */
  maxStaggerMs: 240,
} as const

/** How long the last card holds after landing before Continue appears. */
export const HOLD_MS = 400

/** Most cards the grid draws at `md`; past this they shrink to `sm`. */
export const GRID_MD_MAX = 4

export type CeremonyCardSize = 'lg' | 'md' | 'sm'

export interface CeremonyTimeline {
  /** Gap between one card arriving and the next. */
  staggerMs: number
  /** How long each card's trace runs. */
  traceMs: number
  /** When each card arrives, from the ceremony's start. */
  appearAt: number[]
  /** When each card lands: its trace closed, its new level showing. */
  landAt: number[]
  /** When the title changes and Continue appears. */
  doneAt: number
}

/**
 * When each of `count` cards arrives and lands. One card traces for
 * `LONE_TRACE_MS`; several are spread across `GRID.cascadeMs`, never slower
 * than `GRID.maxStaggerMs` a card, each tracing for `TRACE_MS`.
 */
export function ceremonyTimeline(count: number): CeremonyTimeline {
  const n = Math.max(0, Math.floor(count))
  if (n === 0) return { staggerMs: 0, traceMs: 0, appearAt: [], landAt: [], doneAt: 0 }
  const traceMs = n === 1 ? LONE_TRACE_MS : TRACE_MS
  const staggerMs = n === 1 ? 0 : Math.min(GRID.maxStaggerMs, GRID.cascadeMs / (n - 1))
  const appearAt = Array.from({ length: n }, (_, i) => Math.round(i * staggerMs))
  const landAt = appearAt.map(t => t + traceMs)
  return { staggerMs, traceMs, appearAt, landAt, doneAt: landAt[n - 1] + HOLD_MS }
}

/** The size `count` cards are drawn at: one large, a short run `md`, a long one `sm`. */
export function ceremonyCardSize(count: number): CeremonyCardSize {
  if (count <= 1) return 'lg'
  return count <= GRID_MD_MAX ? 'md' : 'sm'
}

/** A card's box in px at each size; the traced outline's viewBox is the same. */
export const CARD_BOX: Record<CeremonyCardSize, { width: number; height: number; radius: number }> = {
  lg: { width: 200, height: 270, radius: 22 },
  md: { width: 112, height: 150, radius: 18 },
  sm: { width: 92, height: 124, radius: 14 },
}

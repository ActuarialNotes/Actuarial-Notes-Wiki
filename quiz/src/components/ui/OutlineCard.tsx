// The app's surfaces (style guide §13.1): a grey ground, and on it cards and
// tiles that are filled and lifted. On paper (`.on-paper`: a question, a
// concept's text) the same cards are 1px outlines on white, which is where
// the names here come from. `.surface-card` (index.css) draws whichever the
// screen is, so a component uses these and never asks.

import * as React from 'react'
import { cn } from '@/lib/utils'

/** A screen's page: the ground, the one text colour. */
export const GROUND = 'bg-ground text-foreground'

/** A card: filled and lifted on the ground, a 1px outline on paper. 22px corners drawn smooth where the browser can (`.corner-card`, index.css). */
export const OUTLINE_CARD = 'surface-card corner-card rounded-[22px] text-foreground'

/** A tile: the same at 18px corners. */
export const OUTLINE_TILE = 'surface-card corner-tile rounded-[18px] text-foreground'

/**
 * A card of rows (Settings' groups, the exam lists): a hairline over every row
 * but the first (`.row-lines`, index.css). A row that opens on a tile sets
 * `--row-inset`, so its line starts where its words do.
 */
export const ROW_CARD = `${OUTLINE_TILE} row-lines flex flex-col px-4`

/**
 * What a tile that is a link or a button adds: more lift under the pointer or
 * a press (on paper, the outline steps up to the text colour), and the focus
 * ring is the app's.
 */
export const OUTLINE_TILE_PRESSABLE =
  'surface-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-ground'

/**
 * What a Pro feature drawn for a reader without Pro adds to its outline: the
 * line is dashed, so a locked tile, row or button reads as not yet theirs at a
 * glance, beside the lock and the Pro tag. Every locked Pro surface with an
 * outline uses it (style guide §13.1).
 */
export const PRO_LOCKED_EDGE = 'border-dashed border-border'

/** A hairline between the rows inside a card: half a pixel on a sharp screen (`.hair-b`, index.css). */
export const OUTLINE_ROW_RULE = 'hair-b border-b border-border last:border-b-0'

export const OutlineCard = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn(OUTLINE_CARD, 'p-5', className)} {...props} />
  ),
)
OutlineCard.displayName = 'OutlineCard'

export const OutlineTile = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn(OUTLINE_TILE, 'px-4 py-3.5', className)} {...props} />
  ),
)
OutlineTile.displayName = 'OutlineTile'

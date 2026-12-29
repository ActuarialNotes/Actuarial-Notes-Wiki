// The cover look's surfaces (style guide §14.4): a grey ground, and on it
// cards that are filled, with a soft shadow in the light theme.
//
// `OutlineCard` is the redesign's outlined card on the one ground (§13.1).
// A screen is one or the other, never both.

import * as React from 'react'
import { cn } from '@/lib/utils'

/** The page of a screen in the cover look: a step off white in light, black in dark. */
export const SHELF_GROUND = 'bg-background text-foreground'

/** A card: filled, 22px corners (the same as `OUTLINE_CARD`) drawn smooth where the browser can, no outline. */
export const FILLED_CARD = 'corner-card overflow-hidden rounded-[22px] bg-card text-card-foreground shadow-[var(--shadow-card)]'

/** What a card that is a link or a button adds: it gives a little under a press, and the focus ring is the app's. */
export const FILLED_CARD_PRESSABLE =
  'transition-transform active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background'

/** A row in a filled card's list: 60px, parted from the row above by a hairline. */
export const FILLED_ROW = 'hair-b flex min-h-[60px] items-center gap-3 border-b border-border px-4 py-2.5 last:border-b-0'

/** A chip in its family's colour, for a thing's name beside its icon. */
export const FAMILY_CHIP = 'inline-flex items-center gap-1.5 rounded-full bg-family-tint px-2.5 py-1 text-[13px] font-medium text-family'

export const FilledCard = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => <div ref={ref} className={cn(FILLED_CARD, className)} {...props} />,
)
FilledCard.displayName = 'FilledCard'

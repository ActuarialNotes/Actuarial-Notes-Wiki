import { OUTLINE_TILE } from '@/components/ui/OutlineCard'
import { cn } from '@/lib/utils'

// What wears the resource card's outline (`ResourceCard.tsx`) and lays the cards out.

/** The two shelves' grid: one card across on a phone, two from md. */
export const RESOURCE_GRID = 'grid grid-cols-1 gap-3 md:grid-cols-2'

/** The card's outline. */
export const RESOURCE_CARD = cn(OUTLINE_TILE, 'flex w-full min-w-0 flex-col overflow-hidden text-left [overflow-wrap:anywhere]')

// The icon tile (style guide §14.3): a thing's icon on a rounded square in
// its family's colour. Solid for a destination (a card, a place), soft for a
// row in a list. It needs a `FAMILY` ancestor (`lib/familyColor.ts`) to have a
// colour; without one it is the text colour.
//
// A concept never gets one: its mark is its level square.

import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

const SIZE = {
  md: 'h-10 w-10 rounded-xl [&>svg]:h-5 [&>svg]:w-5',
  sm: 'h-8 w-8 rounded-[10px] [&>svg]:h-4 [&>svg]:w-4',
} as const

const TONE = {
  solid: 'bg-family-solid text-white shadow-[0_2px_8px_var(--family-shadow)]',
  soft: 'bg-family-tint text-family',
} as const

export interface IconTileProps {
  icon: LucideIcon
  tone?: keyof typeof TONE
  size?: keyof typeof SIZE
  className?: string
}

/** Decorative: the name beside it says what the thing is. */
export function IconTile({ icon: Icon, tone = 'solid', size = 'md', className }: IconTileProps) {
  return (
    <span aria-hidden="true" className={cn('grid shrink-0 place-items-center', SIZE[size], TONE[tone], className)}>
      <Icon strokeWidth={2} />
    </span>
  )
}

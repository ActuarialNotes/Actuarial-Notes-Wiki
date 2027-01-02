// What a screen that stands on the globe is made of (Jobs, Community): the
// round glass buttons over it, the city button under the title, the photo of a
// city over its point, and the list's own frame, a column on a wide screen and
// a sheet over the globe's foot on a phone (hooks/useStopSheet.ts). The map is
// `CommunityMap` with `glass`. docs/jobs.md, "On screen"; style guide §14.7.

import { ChevronDown, MapPin, X } from 'lucide-react'
import { COVER_GLASS } from '@/components/ui/Cover'
import { inkChip } from '@/components/ui/ink'
import { countryFlag } from '@/lib/copyPlaces'
import type { SheetStop } from '@/lib/sheetDrag'
import { cn } from '@/lib/utils'

/** The screen's frame: the whole window above the place bar, beside the rail on a wide screen. */
export const MAP_FRAME = 'fixed inset-x-0 top-0 flex bg-ground text-foreground lg:left-[var(--sidebar-width,0px)]'

/** The globe's part of it: all of it on a phone, under the sheet; what the list leaves on a wide screen. */
export const MAP_BEHIND = 'absolute inset-0 lg:relative lg:inset-auto lg:min-w-0 lg:flex-1'

/** The list's frame. */
export function mapPanel(wide: boolean): string {
  return wide
    ? 'flex h-full w-[420px] shrink-0 flex-col border-l border-border bg-ground'
    : 'absolute inset-x-0 bottom-0 z-10 flex flex-col overflow-hidden rounded-t-[22px] border-t border-border bg-ground shadow-[0_-8px_24px_rgba(0,0,0,0.08)]'
}

/** The soft fill of the head's controls at rest. */
const SOFT = 'bg-foreground/[0.07] dark:bg-foreground/[0.12]'

/** The list's tabs: one segmented control the width of the head. It scrolls sideways when its words don't fit. */
export const MAP_TABS = cn(SOFT, 'flex min-w-0 rounded-full p-0.5 overflow-x-auto [scrollbar-width:none]')

/** A segment of it: a word at rest, solid when it is the list shown. */
export const mapTab = (on: boolean) => inkChip(on, cn('h-10 flex-auto px-3.5 text-subhead font-semibold', !on && 'text-foreground'))

/** A chip of the list's head: a soft fill at rest, solid in the pick when on. */
export const mapChip = (on: boolean) => inkChip(on, cn('h-10 gap-1.5 whitespace-nowrap', !on && cn(SOFT, 'text-foreground')))

/** A search field on a list's sheet, filled as a card is; the glass is laid over its left end. */
export const MAP_SEARCH = 'h-11 w-full rounded-full border border-border bg-card pl-11 pr-4 text-base text-foreground shadow-[var(--shadow-card)] placeholder:text-foreground/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

/** The handle of a phone's sheet: a pull moves it, a press steps it between half and full. */
export function SheetHandleButton({ sheet, onPress, testId }: { sheet: SheetStop; onPress: () => void; testId: string }) {
  return (
    <button
      type="button"
      onClick={onPress}
      data-sheet-handle
      aria-label={sheet === 'full' ? 'Make the list shorter' : 'Make the list taller'}
      className="flex h-6 w-full shrink-0 touch-none items-center justify-center"
      data-testid={testId}
    >
      <span aria-hidden className="h-1.5 w-10 rounded-full bg-foreground/30" />
    </button>
  )
}

/** The reader's city in glass under the title, led by its country's flag; it opens the city popup. */
export function MapCityButton({ city, country, onClick, className, testId }: { city: string | null; country: string | null; onClick: () => void; className?: string; testId: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(COVER_GLASS, 'pointer-events-auto inline-flex h-10 max-w-[70vw] items-center gap-2 rounded-full pl-3 pr-2.5 text-subhead font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring', className)}
      data-testid={testId}
      aria-haspopup="dialog"
      aria-label={city ? `Your city: ${city}. Change it` : 'Choose your city'}
    >
      {city && country
        ? <span aria-hidden className="text-lg leading-none" data-testid={`${testId}-flag`}>{countryFlag(country)}</span>
        : <MapPin className="h-[18px] w-[18px] shrink-0" aria-hidden />}
      <span className="min-w-0 truncate">{city ?? 'Choose your city'}</span>
      <ChevronDown className="h-4 w-4 shrink-0" aria-hidden />
    </button>
  )
}

/**
 * A city's photo as a card over its point on the globe, edge to edge, the city
 * named on it and its credit linked to the file on Commons. The map is dragged
 * through it: only the credit and the close button take a touch.
 */
export function CityPhotoCard({ photo, credit, city, onClose, testId }: {
  photo: { src: string; width: number; height: number; file: string }
  credit: string
  city: string
  onClose: () => void
  testId: string
}) {
  return (
    <figure className="relative h-full w-full drop-shadow-[0_2px_10px_rgba(0,0,0,0.25)]" data-testid={testId}>
      <span aria-hidden className="absolute -bottom-[6px] left-[var(--card-tail,50%)] h-4 w-4 -translate-x-1/2 rotate-45 rounded-[3px] bg-black" />
      <div className="relative h-full w-full overflow-hidden rounded-[20px] bg-black">
        <img src={photo.src} width={photo.width} height={photo.height} alt="" loading="eager" decoding="async" className="h-full w-full object-cover" />
        <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-black via-black/60 to-transparent px-4 pb-3 pt-12 text-white">
          <span className="min-w-0 truncate text-[20px] font-bold leading-tight tracking-tight">{city}</span>
          <a href={photo.file} target="_blank" rel="noopener noreferrer" className="pointer-events-auto line-clamp-2 max-w-[55%] shrink-0 text-right text-[11px] leading-tight text-white/80 underline-offset-2 hover:underline">{credit}</a>
        </figcaption>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close the photo"
          className="pointer-events-auto absolute right-0 top-0 grid h-11 w-11 place-items-center text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
          data-testid={`${testId}-close`}
        >
          <span className="grid h-7 w-7 place-items-center rounded-full bg-black/60"><X className="h-4 w-4" strokeWidth={2.5} aria-hidden /></span>
        </button>
      </div>
    </figure>
  )
}

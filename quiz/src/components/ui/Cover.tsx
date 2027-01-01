// The cover (style guide §14.1): dark band art drawn from a name, with a
// place's title, one line and its search over it. Always dark, in both
// themes, so what sits on it is white.
//
// The art is `lib/coverArt.ts`'s. It is a picture and shows no data, so it is
// hidden from a screen reader.

import * as React from 'react'
import { coverArt, coverMotifFor, type CoverMotif } from '@/lib/coverArt'
import { cn } from '@/lib/utils'

export interface CoverArtProps {
  /** What the cover is of: the same name always draws the same picture. */
  seed: string
  /** The family's hue (`lib/familyColor.ts`). */
  hue: number
  /** Which design. Left out, the name picks one. */
  motif?: CoverMotif
  /** `top` pins the picture to the cover's top edge, so covers of different heights show the same picture, and a taller one more of it. */
  anchor?: 'centre' | 'top'
  /** The bands arrive one after another, once, as the art is first drawn (`.cover-draw`, index.css). */
  drawIn?: boolean
  className?: string
}

/** The art alone, filling its nearest positioned ancestor. */
export const CoverArt = React.memo(function CoverArt({ seed, hue, motif, anchor = 'centre', drawIn = false, className }: CoverArtProps) {
  const art = coverArt(seed, motif ?? coverMotifFor(seed), hue)
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox={`0 0 ${art.size} ${art.size}`}
      preserveAspectRatio="xMidYMid slice"
      className={cn(
        'pointer-events-none absolute',
        // Pinned: a square a little wider than the cover, hung a third above its top edge, so a cover of any height shows the same picture and a taller one shows more of it.
        anchor === 'top' ? 'left-1/2 top-0 aspect-square w-[130%] -translate-x-1/2 -translate-y-[34%]' : 'inset-0 h-full w-full',
        drawIn && 'cover-draw',
        className,
      )}
    >
      {art.bands.map((band, i) => (
        <path key={i} fill={band.fill} d={band.d} style={drawIn ? { animationDelay: `${i * 18}ms` } : undefined} />
      ))}
      <path d={art.lines} fill="none" stroke="#fff" strokeOpacity={0.28} strokeWidth={1.4} />
    </svg>
  )
})

/** Glass on a cover: a pale, blurred panel for the search row, a tag or a round button. */
export const COVER_GLASS = 'cover-glass'

/** The one filled button on a cover: white, whatever the theme, since the cover is always dark. */
export const COVER_ACTION =
  'inline-flex h-[50px] items-center justify-center gap-2 rounded-2xl bg-white px-[18px] text-[17px] font-semibold text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black'

/**
 * How a place's short cover sits on its page: on a phone it runs to the screen's
 * edges and stands in for the top row; on a wide screen it is a card the width
 * of the column, tall enough to show the picture, with what is on it at its foot.
 */
export const PLACE_COVER =
  'place-cover dark px-5 max-lg:mx-[calc(50%_-_50vw)] lg:min-h-[184px] lg:border lg:border-border lg:justify-end lg:rounded-[22px] lg:px-6 lg:pb-6 lg:pt-5 corner-cover'

export interface CoverProps extends Omit<CoverArtProps, 'anchor' | 'drawIn'>, Omit<React.HTMLAttributes<HTMLDivElement>, 'className'> {
  /** `tall` opens a place and holds its title. `short` is as tall as what is on it. */
  size?: 'tall' | 'short'
}

/** A cover with its art, the shade that keeps white text readable over any of it, and whatever is put on it. */
export function Cover({ seed, hue, motif, size = 'tall', className, children, ...props }: CoverProps) {
  return (
    <div
      className={cn(
        'relative isolate flex flex-col gap-3.5 overflow-hidden bg-black p-4 text-white',
        size === 'tall' && 'min-h-[270px] sm:min-h-[340px] sm:p-5',
        // A place's cover is chrome: it stays where it is while the page under it moves (`paper-cover`, index.css).
        size === 'short' && 'paper-chrome-cover',
        className,
      )}
      {...props}
    >
      <CoverArt seed={seed} hue={hue} motif={motif} anchor={size === 'short' ? 'top' : 'centre'} className="-z-20" />
      <div aria-hidden="true" className="cover-shade pointer-events-none absolute inset-0 -z-10" />
      {children}
    </div>
  )
}

/** A card's strip of art, 60px tall, for the card's icon tile to sit across the lower edge of. */
export function CoverStrip({ seed, hue, motif, className }: CoverArtProps) {
  return (
    <span className={cn('relative isolate block h-[60px] overflow-hidden bg-black', className)}>
      <CoverArt seed={seed} hue={hue} motif={motif} />
    </span>
  )
}

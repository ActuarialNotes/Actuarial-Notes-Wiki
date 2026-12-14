import { useState } from 'react'
import { LogoTile } from '@/components/LogoTile'
import { logoTileEdge, type LogoTileSize } from '@/lib/logoTile'
import type { SourceEntity } from '@/lib/coworkSources'
import { cn } from '@/lib/utils'

/**
 * A publisher's logo, on the same tile an exam logo is drawn on
 * (`components/LogoTile.tsx`) — so a source card, a source's header strip and
 * an exam card all lead with the same object at the same optical weight.
 *
 * The mark is the publisher's **own**, hotlinked from their site and authored
 * on the entity (`SourceEntity.logo`, transcribed from their markup). A
 * publisher is recognised by their logo long before their name is read, and an
 * approximation of one would be an invented brand — the same mistake as an
 * invented citation.
 *
 * Two things fall back to the **monogram**: an entity whose site publishes no
 * usable mark, and a mark that fails to load. The fallback is neutral: an
 * outlined tile with the letters in the text colour (style guide §13.1: no
 * hue outside an answer), and no per-publisher palette, which would turn
 * into a brand imitation.
 *
 * It is branding rather than information — every surface that shows one also
 * names the publisher beside it — so the tile is `aria-hidden` via `LogoTile`.
 */

/** The monogram's tile: an outline on the ground, the letters in the text colour. */
const MONOGRAM_TILE = 'border border-border bg-ground text-foreground'

export function EntityLogo({
  entity,
  size = 'lg',
  className,
}: {
  entity: SourceEntity
  size?: LogoTileSize
  className?: string
}) {
  const [failed, setFailed] = useState(false)
  const edge = logoTileEdge(size)
  const showLogo = Boolean(entity.logo) && !failed

  if (showLogo) {
    return (
      // A white plate under the mark, in both themes: a publisher's logo is
      // drawn for their own site's background — most of these are dark ink on
      // white — and letting a dark theme show through turns half of them into
      // a smudge. The tile is the plate, so the mark keeps its own colours.
      <LogoTile size={size} className={cn('overflow-hidden border border-border bg-white', className)}>
        <img
          src={entity.logo}
          alt=""
          loading="lazy"
          onError={() => setFailed(true)}
          style={{ width: Math.round(edge * 0.78), height: Math.round(edge * 0.78) }}
          className="object-contain"
        />
      </LogoTile>
    )
  }

  // A long acronym has to shrink or it overflows the tile; the scale is the
  // same idea as `lib/examLogo.ts` — a fraction of the tile's edge, stepped
  // down by length so PACICC and OSFI both sit inside the same square.
  const short = entity.short
  const fontSize = Math.round(
    edge * (short.length > 5 ? 0.19 : short.length > 4 ? 0.22 : short.length > 3 ? 0.27 : 0.32),
  )

  return (
    <LogoTile size={size} className={cn('font-extrabold tracking-tight', MONOGRAM_TILE, className)}>
      <span style={{ fontSize, lineHeight: 1 }}>{short}</span>
    </LogoTile>
  )
}

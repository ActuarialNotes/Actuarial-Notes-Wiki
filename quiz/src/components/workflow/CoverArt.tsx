import { memo, useMemo } from 'react'
import { COVER_SIZE, coverArt, type CoverMotif } from '@/lib/coverArt'
import { cn } from '@/lib/utils'

/**
 * The picture behind a cover on the Workflows library (`lib/coverArt.ts`):
 * bands of one colour drawn from `seed`, filling its box. Decoration only.
 */
export const CoverArt = memo(function CoverArt({ seed, motif, hue, className }: { seed: string; motif: CoverMotif; hue: number; className?: string }) {
  const art = useMemo(() => coverArt(seed, motif, hue), [seed, motif, hue])
  return (
    <svg className={cn('pointer-events-none absolute inset-0 h-full w-full', className)} viewBox={`0 0 ${COVER_SIZE} ${COVER_SIZE}`} preserveAspectRatio="xMidYMid slice" aria-hidden>
      {art.bands.map((b, i) => (
        <path key={i} d={b.d} fill={b.fill} />
      ))}
      <path d={art.lines} fill="none" stroke="#fff" strokeOpacity={0.28} strokeWidth={1.4} />
    </svg>
  )
})

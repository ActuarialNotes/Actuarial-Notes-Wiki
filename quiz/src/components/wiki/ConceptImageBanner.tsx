import { useEffect, useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight, SlidersHorizontal } from 'lucide-react'
import {
  defaultParams,
  distributionForImage,
  type DistributionSpec,
} from '@/lib/distributions'
import { buildContinuousCurve, buildMassPoints } from '@/lib/distributionPlot'
import { useFiguresCollapsed } from '@/hooks/useFiguresCollapsed'
import { useTheme } from '@/hooks/useTheme'
import { isThemedFigure, themedFigureSrc } from '@/lib/figureTheme'
import { figureLabel, pictureImages } from '@/lib/conceptFigures'
import { FigureFoldedRow, FigureHideButton } from '@/components/wiki/FigureFold'
import { OUTLINE_TILE, OUTLINE_TILE_PRESSABLE } from '@/components/ui/OutlineCard'
import { cn } from '@/lib/utils'

/**
 * A concept's figure, shown at the top of the concept popup.
 *
 * This replaces the rainbow "gallery" icon that used to sit in the popup
 * header: a picture a concept page ships with is content, not a tool, so it
 * leads the page instead of hiding behind chrome. Tapping it still opens
 * `ImageGalleryModal` — the full-screen pan/zoom view is unchanged, this is
 * only a new way in.
 *
 * Only the first figure is shown; a concept with several gets Previous/Next
 * beneath it rather than a stack that pushes the definition off-screen.
 *
 * A figure the vault draws as a distribution illustration is not shown as a
 * picture at all. Those embeds are static snapshots that the app renders as a
 * live simulator (see `docs/distribution-simulators.md`), so the banner shows
 * a **card** — a preview of the shape plus the distribution's name — that opens
 * the simulator in the same full-screen modal. The card is an outlined row,
 * like every other row on the ground.
 *
 * The card leads the banner but does not replace the concept's figure: the
 * distribution pages carry a generated figure of their own (Media/Figures, see
 * `docs/concept-figures.md`) and it renders as a picture beneath the card, so a
 * distribution concept reads like every other one — a card to play with, and a
 * picture to look at. The two are counted separately: the Previous/Next pager
 * and the Hide control belong to the pictures alone.
 *
 * A picture is shown by default, at most 200 px tall so the definition is
 * still above the fold on a phone, with **Hide** on its corner. Hidden, it is
 * one row with a thumbnail and **Show** (`FigureFold.tsx`). The state is global
 * and persisted (`hooks/useFiguresCollapsed`), and the concept page shares it.
 * The simulator card is not collapsible: it is already a single row.
 */

export interface BannerImage {
  src: string
  alt: string
  caption: string
}

interface ConceptImageBannerProps {
  images: BannerImage[]
  /** Open the gallery at this index into the *original* `images` array. */
  onOpen: (index: number) => void
  className?: string
}

// The preview sparkline's viewBox. Wide and short — it is a hint at the
// distribution's shape, not a readable plot (the simulator behind the card
// draws the real one, axes and all).
const VB_W = 120
const VB_H = 44
const PAD = 3

/** Map a curve/stem series into the preview's viewBox. */
function scaler(xs: number[], ys: number[]) {
  const xLo = Math.min(...xs)
  const xHi = Math.max(...xs)
  const yHi = Math.max(...ys, Number.MIN_VALUE)
  const xSpan = xHi - xLo || 1
  return {
    sx: (x: number) => PAD + ((x - xLo) / xSpan) * (VB_W - 2 * PAD),
    sy: (y: number) => VB_H - PAD - (y / yHi) * (VB_H - 2 * PAD),
  }
}

function DistributionPreview({ spec }: { spec: DistributionSpec }) {
  const shape = useMemo(() => {
    const params = defaultParams(spec)
    if (spec.kind === 'discrete') {
      const points = buildMassPoints(spec, params)
      const { sx, sy } = scaler(points.map(p => p.k), points.map(p => p.mass))
      return {
        kind: 'stems' as const,
        stems: points.map(p => ({ x: sx(p.k), y: sy(p.mass) })),
      }
    }
    const points = buildContinuousCurve(spec, params, 'pdf', 72)
    const { sx, sy } = scaler(points.map(p => p.x), points.map(p => p.y))
    const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${sx(p.x).toFixed(2)},${sy(p.y).toFixed(2)}`).join(' ')
    const base = VB_H - PAD
    return {
      kind: 'curve' as const,
      line,
      area: `${line} L${sx(points[points.length - 1].x).toFixed(2)},${base} L${sx(points[0].x).toFixed(2)},${base} Z`,
    }
  }, [spec])

  return (
    <svg
      viewBox={`0 0 ${VB_W} ${VB_H}`}
      className="h-11 w-24 shrink-0 text-foreground"
      role="presentation"
      aria-hidden
    >
      {shape.kind === 'curve' ? (
        <>
          <path d={shape.area} fill="currentColor" opacity={0.16} />
          <path d={shape.line} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinejoin="round" />
        </>
      ) : (
        shape.stems.map((s, i) => (
          <line
            key={i}
            x1={s.x}
            x2={s.x}
            y1={s.y}
            y2={VB_H - PAD}
            stroke="currentColor"
            strokeWidth={Math.max(1.2, (VB_W - 2 * PAD) / (shape.stems.length * 2.2))}
            strokeLinecap="round"
            opacity={0.75}
          />
        ))
      )}
    </svg>
  )
}

export function ConceptImageBanner({ images, onOpen, className }: ConceptImageBannerProps) {
  const [index, setIndex] = useState(0)
  const [collapsed, setCollapsed] = useFiguresCollapsed()
  const { theme } = useTheme()
  // A figure whose file 404s is dropped rather than left as a broken frame the
  // Previous/Next counter still counts.
  const [failed, setFailed] = useState<ReadonlySet<string>>(() => new Set())

  // New concept — back to its first figure, and give every one another chance
  // to load. `images` is fresh state per fetch in ConceptPopup, so identity is
  // a fine signal here.
  useEffect(() => {
    setIndex(0)
    setFailed(new Set())
  }, [images])

  const usable = images.filter(img => !failed.has(img.src))
  if (usable.length === 0) return null

  // A distribution illustration is never drawn as a picture — it becomes the
  // card that opens the simulator — but it does not *stand in* for the
  // concept's figure either: the card leads, and the page's own figure renders
  // underneath it, as on every other concept.
  const entries = usable.map(img => ({ img, spec: distributionForImage(img.src) }))
  const simulators = entries.filter(
    (entry): entry is { img: BannerImage; spec: DistributionSpec } => entry.spec !== null,
  )
  const pictures = pictureImages(usable)

  const safe = Math.min(index, Math.max(pictures.length - 1, 0))
  const current: BannerImage | undefined = pictures[safe]

  // A generated figure draws its own outlined card; a photograph or a
  // screenshot the vault embeds instead has no edge of its own and takes one.
  const cardClass =
    'group block w-full rounded-lg text-left transition-colors hover:bg-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

  return (
    <div className={`not-prose mb-4${className ? ` ${className}` : ''}`}>
      {simulators.map(({ img, spec }) => (
        <button
          key={img.src}
          type="button"
          onClick={() => onOpen(images.indexOf(img))}
          data-sound="open"
          className={cn(
            'group flex w-full items-center gap-3 p-3 text-left',
            OUTLINE_TILE,
            OUTLINE_TILE_PRESSABLE,
            pictures.length > 0 && 'mb-3',
          )}
          aria-label={`Open the ${spec.title} simulator`}
        >
          <DistributionPreview spec={spec} />
          {/* The distribution's name is the whole label — the preview shape and
              the sliders icon already say "live simulator", so naming the knobs
              in a sub-line only crowded the card. */}
          <span className="flex min-w-0 flex-1 items-center gap-1.5 text-[17px] font-semibold leading-snug">
            <SlidersHorizontal className="h-5 w-5 shrink-0" aria-hidden />
            <span className="min-w-0 truncate">{spec.title}</span>
          </span>
          <ChevronRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden />
        </button>
      ))}

      {current && collapsed && (
        <FigureFoldedRow
          src={themedFigureSrc(current.src, theme)}
          label={figureLabel(pictures.length)}
          onShow={() => setCollapsed(false)}
        />
      )}

      {current && !collapsed && (
        // A generated figure is near-square, so 200 px tall is about 200 px
        // wide; the wrapper is that wide so Hide sits on the figure's corner.
        <div className={`relative ${isThemedFigure(current.src) ? 'mx-auto max-w-[200px]' : ''}`}>
          <button
            type="button"
            onClick={() => onOpen(images.indexOf(current))}
            data-sound="open"
            className={`${cardClass} overflow-hidden${
              isThemedFigure(current.src) ? '' : ' border border-border p-2'
            }`}
            aria-label={`View ${current.alt || 'figure'} full screen`}
          >
            <img
              key={current.src}
              // The figure carries both palettes; the URL says which one this
              // reader is in (`lib/figureTheme.ts`).
              src={themedFigureSrc(current.src, theme)}
              alt={current.alt}
              // Capped so a phone still shows the definition below it.
              className="mx-auto max-h-[200px] w-full object-contain"
              onError={() => setFailed(prev => new Set(prev).add(current.src))}
            />
          </button>
          <FigureHideButton label={figureLabel(pictures.length)} onHide={() => setCollapsed(true)} />
        </div>
      )}

      {!collapsed && pictures.length > 1 && (
        <div className="mt-2 flex items-center justify-center gap-3">
          <button
            type="button"
            data-sound="page"
            onClick={() => setIndex(safe - 1)}
            disabled={safe === 0}
            className="rounded-full border border-border p-1.5 text-foreground transition-colors hover:bg-foreground/5 disabled:opacity-30 disabled:hover:bg-transparent"
            aria-label="Previous figure"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="text-xs tabular-nums text-muted-foreground">
            {safe + 1} / {pictures.length}
          </span>
          <button
            type="button"
            data-sound="page"
            onClick={() => setIndex(safe + 1)}
            disabled={safe === pictures.length - 1}
            className="rounded-full border border-border p-1.5 text-foreground transition-colors hover:bg-foreground/5 disabled:opacity-30 disabled:hover:bg-transparent"
            aria-label="Next figure"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  )
}

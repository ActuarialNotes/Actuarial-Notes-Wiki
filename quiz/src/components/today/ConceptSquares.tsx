// An objective's concepts as level squares that can be used: pointing at one
// shows its concept's figure and name, and pressing it opens the concept in the
// reader. The drawing is `LevelSquare`; this adds the button and the name.

import { useCallback, useEffect, useState } from 'react'
import { LevelSquare } from '@/components/LevelSquare'
import { OverlayPortal } from '@/components/ui/OverlayPortal'
import { useTheme } from '@/hooks/useTheme'
import { conceptFigureSrc, hoverFigureSize, type ConceptFigureIndex } from '@/lib/conceptFigureIndex'
import { themedFigureSrc } from '@/lib/figureTheme'
import { levelSquareLabel, type LevelSquareSize } from '@/lib/levelSquare'
import type { MasteryState } from '@/lib/mastery'
import { cn } from '@/lib/utils'

interface Tip {
  name: string
  /** Centre of the square, and its top edge, in the viewport. */
  x: number
  y: number
}

/** Keep the name on screen: it is centred on the square until an edge is near. */
const TIP_HALF = 120
const TIP_MARGIN = 8
/** The gap under the tip, its padding, the gap under the figure and a name of two lines. */
const TIP_TEXT = 72
/** Every generated figure is drawn 360 by 366 (scripts/figure_kit.py). */
const FIGURE_ASPECT = 360 / 366

/**
 * The concept's name, with its figure above it. The tip is held by its bottom
 * edge and the name is its last line, so the name is read in the same place
 * whether or not there is a figure.
 */
function ConceptTip({ tip, figures }: { tip: Tip; figures: ConceptFigureIndex | null }) {
  const { theme } = useTheme()
  const [failed, setFailed] = useState<string | null>(null)
  const src = figures && conceptFigureSrc(figures, tip.name)
  const size = src && src !== failed ? hoverFigureSize(tip.y - TIP_TEXT - TIP_MARGIN) : 0
  return (
    <OverlayPortal>
      <span
        role="tooltip"
        className="on-paper pointer-events-none fixed z-[90] flex max-w-[240px] -translate-x-1/2 -translate-y-full flex-col items-center gap-1.5 rounded-lg border-[1.5px] border-foreground bg-ground px-2.5 py-1.5 text-center text-sm font-medium text-foreground"
        style={{
          left: Math.min(Math.max(tip.x, TIP_HALF + TIP_MARGIN), window.innerWidth - TIP_HALF - TIP_MARGIN),
          top: tip.y - 8,
        }}
      >
        {src && size > 0 && (
          <img
            key={src}
            src={themedFigureSrc(src, theme)}
            alt=""
            // Its size is set before it loads, so the tip doesn't jump. The clip
            // takes off the card edge a figure draws: the tip has one already.
            className="[clip-path:inset(2px_round_8px)]"
            style={{ width: size * FIGURE_ASPECT, height: size }}
            onError={() => setFailed(src)}
          />
        )}
        <span>{tip.name}</span>
      </span>
    </OverlayPortal>
  )
}

export function ConceptSquares({
  names, states, toward, label, today, outlined = false, current, onConcept, size = 'md', className,
}: {
  names: readonly string[]
  states: readonly MasteryState[]
  /** How far each concept is toward its next level, 0 to 1: the square part fills. */
  toward?: readonly number[]
  /** What the row of squares is, for a screen reader. */
  label?: string
  /** Indexes of the concepts in today's session. */
  today?: ReadonlySet<number>
  /** Draw every square with the exam's outline, whether or not it is in today's session. */
  outlined?: boolean
  /** The concept the reader is open on, lower-cased. */
  current?: string | null
  onConcept: (name: string) => void
  size?: LevelSquareSize
  className?: string
}) {
  const [tip, setTip] = useState<Tip | null>(null)
  const [figures, setFigures] = useState<ConceptFigureIndex | null>(null)
  useEffect(() => {
    let live = true
    // Without the list the tip is the name alone.
    import('virtual:concept-figures').then(m => { if (live) setFigures(m.default) }, () => {})
    return () => { live = false }
  }, [])
  const show = useCallback((el: HTMLElement, name: string) => {
    const r = el.getBoundingClientRect()
    setTip({ name, x: r.left + r.width / 2, y: r.top })
  }, [])
  const hide = useCallback(() => setTip(null), [])

  return (
    <>
      <ul aria-label={label} className={cn('flex flex-wrap', size === 'lg' ? 'gap-2' : 'gap-1', className)}>
        {names.map((name, i) => {
          const state = states[i]
          const inToday = today?.has(i) ?? false
          const reading = !!current && name.toLowerCase() === current
          return (
            <li key={`${name}:${i}`} className="flex">
              <button
                type="button"
                aria-label={`${name}, ${levelSquareLabel(state, inToday, toward?.[i])}`}
                aria-current={reading || undefined}
                data-concept-square={name}
                onClick={e => { hide(); e.currentTarget.blur(); onConcept(name) }}
                // A finger has no hover: a tap opens the concept straight away.
                onPointerEnter={e => { if (e.pointerType === 'mouse') show(e.currentTarget, name) }}
                onPointerLeave={hide}
                onFocus={e => { if (e.currentTarget.matches(':focus-visible')) show(e.currentTarget, name) }}
                onBlur={hide}
                className={cn(
                  'flex rounded-[5px] transition-transform hover:scale-125 focus-visible:scale-125 focus-visible:outline-none',
                  reading && 'scale-125',
                )}
              >
                <LevelSquare
                  state={state}
                  size={size}
                  today={inToday || outlined}
                  toward={toward?.[i]}
                  decorative
                  className={cn(reading && 'ring-2 ring-foreground ring-offset-2 ring-offset-ground')}
                />
              </button>
            </li>
          )
        })}
      </ul>
      {tip && <ConceptTip tip={tip} figures={figures} />}
    </>
  )
}

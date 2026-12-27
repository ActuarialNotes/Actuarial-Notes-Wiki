import { useEffect, useMemo, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Popup, PopupTitle } from '@/components/ui/Popup'
import { LevelSquare } from '@/components/LevelSquare'
import { useSoundEffects } from '@/hooks/useSoundEffects'
import { MASTERY_LABEL } from '@/lib/masteryBadge'
import {
  CARD_BOX,
  ceremonyCardSize,
  ceremonyTimeline,
  type CeremonyCardSize,
} from '@/lib/levelUpCeremony'
import { conceptName } from '@/lib/sessionResults'
import { cn } from '@/lib/utils'
import type { MasteryTransition } from '@/stores/quizStore'

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
}

// The ceremony (docs/redesign-spec.md §5.3; style guide §13.6), played for
// every concept the quiz levelled up (`ceremonyMoves`). It is the redesign's popup: each concept a card outlined
// in the line colour, its edge traced in the text colour on the smear cut, and
// when the trace closes its level square fills and "Collected" or its level
// shows under it. One card traces on its own; several arrive a beat apart in a
// grid. Once every card has landed the title takes its final words and
// Continue appears under the cards. There is no summary list: the results page
// behind lists every level-up under Levelled up. The clock is
// lib/levelUpCeremony.ts.

interface Props {
  /** Upward mastery transitions for the ceremony (New/L1/L2 → L1/L2/L3). */
  transitions: MasteryTransition[]
  /** Called on Continue — hands off to the next popup. */
  onResolved: () => void
}

export function ConceptLevelUpCeremony({ transitions, onResolved }: Props) {
  const { play, resetCombo } = useSoundEffects()
  const reduce = useMemo(prefersReducedMotion, [])
  const count = transitions.length
  const lone = count === 1
  const size = ceremonyCardSize(count)
  const timeline = useMemo(() => ceremonyTimeline(count), [count])
  const collecting = transitions.some(t => t.collected)

  // How many cards have arrived, and how many of those have landed.
  const [shown, setShown] = useState(reduce ? count : 0)
  const [landed, setLanded] = useState(reduce ? count : 0)
  const [done, setDone] = useState(reduce)
  // Cards from this index on landed by a skip, not by their trace closing.
  const [stillFrom, setStillFrom] = useState(reduce ? 0 : count)

  // A run of several climbs a rung a card (`levelUpStep` in soundConfig.ts);
  // reset once so a fresh ceremony starts the climb at its root.
  useEffect(() => {
    if (!lone) resetCombo('levelUpStep')
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only for the ceremony this component was mounted for
  }, [])

  // The whole run is scheduled up front and torn down on cleanup: a skip
  // cancels whatever hasn't fired, and StrictMode's second run starts clean.
  // A lone level-up sounds `levelUp` as its trace starts; a lone collection
  // keeps quiet until it lands on `collect`. A grid lands each card on a rung
  // of `levelUpStep`, collected or not.
  useEffect(() => {
    if (done || count === 0) return
    const ids: number[] = []
    if (lone && !transitions[0].collected) play('levelUp')
    timeline.appearAt.forEach((at, i) => {
      ids.push(window.setTimeout(() => setShown(s => Math.max(s, i + 1)), at))
    })
    timeline.landAt.forEach((at, i) => {
      ids.push(window.setTimeout(() => {
        setLanded(l => Math.max(l, i + 1))
        if (!lone) play('levelUpStep')
        else if (transitions[0].collected) play('collect')
      }, at))
    })
    ids.push(window.setTimeout(() => setDone(true), timeline.doneAt))
    return () => ids.forEach(id => window.clearTimeout(id))
    // eslint-disable-next-line react-hooks/exhaustive-deps -- the run is scheduled once
  }, [])

  // The run is over: the completion chord, as the summary used to play it.
  useEffect(() => {
    if (done) play('complete')
  }, [done, play])

  const finish = () => {
    if (done) return
    setStillFrom(landed)
    setShown(count)
    setLanded(count)
    setDone(true)
  }

  // A run too long for the popup scrolls to keep the newest card in view.
  const gridRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const box = gridRef.current
    if (!box || done || shown === 0) return
    const cell = box.children[shown - 1] as HTMLElement | undefined
    if (!cell) return
    const bottom = cell.offsetTop + cell.offsetHeight + 8 - box.clientHeight
    if (bottom > box.scrollTop) box.scrollTo({ top: bottom, behavior: 'smooth' })
  }, [shown, done])

  if (count === 0) return null

  const title = !done
    ? (collecting ? 'Collecting' : 'Levelling up')
    : lone
      ? (transitions[0].collected ? 'Card collected' : MASTERY_LABEL[transitions[0].to])
      : `${count} concepts levelled up`

  return (
    <Popup
      onClose={() => (done ? onResolved() : finish())}
      label="Concepts levelled up"
      layer="z-[120]"
    >
      <PopupTitle>
        <span aria-live="polite">{title}</span>
      </PopupTitle>

      {/* A press anywhere on the cards lands them all at once. The grid never
          draws a scroll bar: a long run still scrolls (the effect above keeps
          the newest card in view), and the padding is deeper than a card's
          10px rise (`ceremony-card-in`), so a card arriving on the bottom row
          never overflows the box while it moves. */}
      <div
        ref={gridRef}
        onClick={finish}
        className={cn(
          'flex max-h-[55dvh] flex-wrap content-center justify-center gap-3 overflow-y-auto overscroll-contain px-1 pb-3 pt-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
          lone ? 'min-h-[280px]' : 'min-h-[160px]',
        )}
      >
        {transitions.slice(0, shown).map((t, i) => (
          <CeremonyCard
            key={`${t.conceptSlug}-${i}`}
            transition={t}
            size={size}
            landed={i < landed}
            still={i >= stillFrom}
          />
        ))}
      </div>

      {done ? (
        <Button size="main" className="w-full" onClick={onResolved} autoFocus>
          Continue
        </Button>
      ) : (
        // Holds Continue's place, so nothing moves when it appears.
        <button
          type="button"
          onClick={finish}
          className="h-[58px] w-full rounded-full text-[15px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Skip
        </button>
      )}
    </Popup>
  )
}

/**
 * One concept's card: its name, its level square and, once landed,
 * "Collected" or its new level. `still` draws it landed with no trace, for a
 * card the reader skipped to.
 */
function CeremonyCard({
  transition: t,
  size,
  landed,
  still,
}: {
  transition: MasteryTransition
  size: CeremonyCardSize
  landed: boolean
  still: boolean
}) {
  const box = CARD_BOX[size]
  const name = conceptName(t.conceptSlug)
  const label = t.collected ? 'Collected' : MASTERY_LABEL[t.to]
  const rect = {
    x: 0.75,
    y: 0.75,
    width: box.width - 1.5,
    height: box.height - 1.5,
    rx: box.radius,
    fill: 'none',
    strokeWidth: 1.5,
  }
  return (
    <div
      className={cn(
        'relative flex shrink-0 flex-col items-center justify-between text-center',
        size === 'lg' ? 'ceremony-card--lone gap-4 px-4 py-7' : 'gap-2 px-2.5 py-4',
        !still && 'ceremony-card-in',
      )}
      style={{ width: box.width, height: box.height }}
      role="img"
      aria-label={landed ? `${name}: ${label}` : name}
    >
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        viewBox={`0 0 ${box.width} ${box.height}`}
        aria-hidden="true"
      >
        <rect {...rect} className="stroke-border" />
        <rect
          {...rect}
          pathLength={1}
          className={cn('stroke-foreground', !still && 'ceremony-trace')}
          style={still ? { strokeDasharray: 1, strokeDashoffset: 0 } : undefined}
        />
      </svg>
      <span
        aria-hidden="true"
        className={cn(
          'font-bold leading-tight',
          size === 'lg' ? 'text-[22px]' : size === 'md' ? 'text-[15px]' : 'text-[13px]',
        )}
      >
        {name}
      </span>
      <LevelSquare
        state={landed ? t.to : t.from}
        decorative
        className={cn(
          size === 'lg' ? 'h-11 w-11 rounded-[10px]' : 'h-7 w-7 rounded-[7px]',
          landed && !still && 'ceremony-fill',
        )}
      />
      <span
        aria-hidden="true"
        className={cn('font-semibold', size === 'lg' ? 'text-[15px]' : 'text-[13px]', !landed && 'invisible')}
      >
        {label}
      </span>
    </div>
  )
}

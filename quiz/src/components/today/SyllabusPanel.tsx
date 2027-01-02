// The syllabus on Today (docs/redesign-spec.md §4.1, §4.4): the bar with its
// percentage, then each learning objective with the reader's percentage, its
// share of the exam and its concepts as level squares, the ones in today's
// session outlined. A square names its concept when pointed at and opens it in
// the reader. On desktop this is drawn on the page, folded to its bar and one
// line until the reader unfolds it (progressive disclosure: Today's first
// glance is the session); on a phone it is what the Syllabus tile opens
// (`SyllabusOverlay`). Desktop never opens the overlay: it would repeat the page.

import { AnimatedNumber } from '@/components/AnimatedNumber'
import { useEffect, useId, useRef, useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, ChevronRight, X } from 'lucide-react'
import { LevelSquareKey } from '@/components/LevelSquare'
import { buttonVariants } from '@/components/ui/buttonVariants'
import { Popup } from '@/components/ui/Popup'
import type { LevelSquareSize } from '@/lib/levelSquare'
import { syllabusSummary, type PlanShare, type SyllabusObjective } from '@/lib/syllabusObjectives'
import { cn } from '@/lib/utils'
import { ConceptSquares } from './ConceptSquares'
import { GainMark, SyllabusBar } from './TodayTiles'
import { Fold } from '@/components/ui/Fold'
import { holdInPlace } from '@/lib/scrollAnchor'

export type { SyllabusObjective }

interface SyllabusProps {
  pct: number
  gain: number
  /** Today's study plan's share of the bar. */
  plan?: PlanShare | null
  objectives: readonly SyllabusObjective[]
  /** Opens a concept in the reader. */
  onConcept: (name: string) => void
  /** The concept the reader is open on, lower-cased. */
  current?: string | null
}

function Objectives({
  objectives, onConcept, current, size,
}: Pick<SyllabusProps, 'objectives' | 'onConcept' | 'current'> & { size: LevelSquareSize }) {
  return (
    <>
      {objectives.map(o => (
        <section key={o.name} aria-label={o.name} className="flex flex-col gap-2.5">
          <div className="flex items-baseline gap-2.5">
            <h3 className="min-w-0 flex-1 text-base font-semibold">{o.name}</h3>
            {o.weight && <span className="shrink-0 text-sm tabular-nums">{o.weight}</span>}
            <span className="w-11 shrink-0 text-right text-base font-bold tabular-nums">{o.pct}%</span>
          </div>
          <ConceptSquares names={o.names} states={o.states} today={o.today} current={current} onConcept={onConcept} size={size} />
        </section>
      ))}
      <LevelSquareKey />
    </>
  )
}

function barLabel(pct: number): string {
  return `Syllabus: ${pct}% covered`
}

/**
 * Which objective opens first when the panel unfolds: the one holding the
 * concept being read, else the first with a concept in today's session,
 * else the first with any concepts.
 */
function firstOpen(objectives: readonly SyllabusObjective[], current: string | null | undefined): number | null {
  if (current) {
    const at = objectives.findIndex(o => o.names.some(n => n.toLowerCase() === current))
    if (at !== -1) return at
  }
  const today = objectives.findIndex(o => o.today.size > 0)
  if (today !== -1) return today
  const any = objectives.findIndex(o => o.names.length > 0)
  return any === -1 ? null : any
}

/**
 * The syllabus on Today's wide layout, folded: the bar and one line saying
 * where today's session is. Unfolded, each learning objective is a row with
 * its share and the reader's percentage, and one objective at a time opens
 * to its concepts as level squares.
 */
export function SyllabusPanel({
  pct, gain, plan, objectives, onConcept, current, guideTo, examLabel, className,
}: SyllabusProps & {
  /** The exam's study guide, linked from the unfolded panel. */
  guideTo: string
  examLabel: string
  className?: string
}) {
  const [open, setOpen] = useState(false)
  const [objective, setObjective] = useState<number | null>(() => firstOpen(objectives, current))
  const bodyId = useId()

  // A concept opened from elsewhere on Today shows in its objective.
  useEffect(() => {
    if (!current) return
    const at = objectives.findIndex(o => o.names.some(n => n.toLowerCase() === current))
    if (at !== -1) setObjective(at)
  }, [current, objectives])

  return (
    <section aria-label="Syllabus" className={cn('flex flex-col', className)}>
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
        aria-controls={bodyId}
        aria-label={barLabel(pct)}
        data-testid="today-syllabus"
        className="grid min-h-11 grid-cols-[auto_minmax(0,1fr)_auto_auto] items-center gap-x-4 rounded-xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <span className="text-xl font-bold">Syllabus</span>
        <SyllabusBar pct={pct} gain={gain} plan={plan} thick />
        <span className="flex items-baseline gap-2 text-xl font-bold tabular-nums">
          <span><AnimatedNumber value={pct} />%</span>
          <GainMark gain={gain} className="text-sm" />
        </span>
        <ChevronDown className={cn('h-4 w-4 transition-transform', open && 'rotate-180')} strokeWidth={2.5} aria-hidden="true" />
      </button>
      <Fold open={!open}><p className="pt-3 text-[15px]">{syllabusSummary(objectives)}</p></Fold>
      <Fold id={bodyId} open={open}>
        <div className="flex flex-col pt-3">
          {objectives.map((o, i) => {
            const shown = objective === i
            return (
              <section key={o.name} aria-label={o.name} className="border-t border-border first:border-t-0">
                <button
                  type="button"
                  onClick={e => { holdInPlace(e.currentTarget); setObjective(shown ? null : i) }}
                  aria-expanded={shown}
                  className="flex min-h-[48px] w-full items-center gap-2.5 text-left"
                >
                  <span className="min-w-0 flex-1 text-base font-semibold">{o.name}</span>
                  {o.today.size > 0 && <span aria-label="In today's session" className="h-2 w-2 shrink-0 rounded-full bg-tint" />}
                  {o.weight && <span className="shrink-0 text-sm tabular-nums">{o.weight}</span>}
                  <span className="w-11 shrink-0 text-right text-base font-bold tabular-nums">{o.pct}%</span>
                  <ChevronDown className={cn('h-4 w-4 shrink-0 transition-transform', shown && 'rotate-180')} strokeWidth={2.5} aria-hidden="true" />
                </button>
                <Fold open={shown}>
                  <div className="flex flex-col gap-3 pb-4">
                    <ConceptSquares names={o.names} states={o.states} today={o.today} current={current} onConcept={onConcept} size="md" />
                    <LevelSquareKey />
                  </div>
                </Fold>
              </section>
            )
          })}
          <Link
            to={guideTo}
            className="mt-2 flex min-h-11 items-center gap-1 self-start rounded-lg text-[15px] font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {examLabel} study guide
            <ChevronRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
          </Link>
        </div>
      </Fold>
    </section>
  )
}

/**
 * The syllabus over Today: every learning objective with its concepts as
 * squares, large enough to press with a finger, and the way to the exam's
 * study guide.
 */
export function SyllabusOverlay({
  pct, gain, plan, objectives, onConcept, current, examLabel, guideTo, onClose, accent,
}: SyllabusProps & {
  examLabel: string
  /** The exam's `examAccentStyle`: the popup portals out of Today's scope. */
  accent?: CSSProperties
  /** The exam's study guide. */
  guideTo: string
  onClose: () => void
}) {
  const titleId = useId()
  const bodyRef = useRef<HTMLDivElement>(null)

  // Keep the square of the concept being read in view. The reader's pane
  // mounts and slides up after the store opens, and the overlay shrinks to the
  // room above it, so look again once it has settled.
  useEffect(() => {
    if (!current) return
    const place = () => {
      bodyRef.current
        ?.querySelector<HTMLElement>('[data-concept-square][aria-current="true"]')
        ?.scrollIntoView({ block: 'center', behavior: 'smooth' })
    }
    const ids = [120, 600].map(ms => window.setTimeout(place, ms))
    return () => ids.forEach(id => window.clearTimeout(id))
  }, [current])

  return (
    <Popup onClose={onClose} labelledBy={titleId} aboveReader className="sm:max-w-[560px]">
      <div ref={bodyRef} data-testid="syllabus-overlay" style={accent} className="flex flex-col gap-[22px]">
        <div className="flex items-center gap-3">
          <h2 id={titleId} className="min-w-0 flex-1 text-title font-bold leading-tight">Syllabus</h2>
          <span className="flex items-baseline gap-2 text-title font-bold tabular-nums">
            {pct}%
            <GainMark gain={gain} className="text-sm" />
          </span>
          <CloseButton onClose={onClose} />
        </div>
        <span role="img" aria-label={barLabel(pct)} className="flex h-4 items-center">
          <SyllabusBar pct={pct} gain={gain} plan={plan} thick className="flex-1" />
        </span>
        <Objectives objectives={objectives} onConcept={onConcept} current={current} size="lg" />
        <Link to={guideTo} className={cn(buttonVariants({ variant: 'edge', size: 'lg' }), 'h-[52px] w-full gap-1.5 text-base')}>
          {examLabel} study guide
          <ChevronRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
        </Link>
      </div>
    </Popup>
  )
}

/** The X at the head of an overlay on Today. */
export function CloseButton({ onClose, tonal }: {
  onClose: () => void
  /** The X on a grey disc, for a popup of filled cards (Analytics). */
  tonal?: boolean
}) {
  return (
    <button
      type="button"
      onClick={onClose}
      aria-label="Close"
      className="-mr-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {tonal ? (
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-foreground/10">
          <X className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
        </span>
      ) : (
        <X className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" />
      )}
    </button>
  )
}

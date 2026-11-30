// A learning objective on the exam page (docs/redesign-spec.md §7.1): a card
// with its name, the reader's percentage and its share of the exam. Folded, it
// shows its concepts as level squares; opened, the squares stay (each one now
// opens its concept, the one the reader is showing ringed), then the
// syllabus's own sentences, each with the concepts it names as pills, ending in
// the page's one filled button, Practice.

import { AnimatedNumber } from '@/components/AnimatedNumber'
import { ChevronDown, ChevronUp } from 'lucide-react'
import type { ReactNode } from 'react'
import { usePresence } from '@/hooks/usePresence'
import { Link } from 'react-router-dom'
import { LevelSquare, LevelSquares } from '@/components/LevelSquare'
import { MarkdownText } from '@/components/MarkdownText'
import { OUTLINE_CARD } from '@/components/ui/OutlineCard'
import type { ExamObjective, ObjectiveLine, ObjectivePill } from '@/lib/examPage'
import type { MasteryState } from '@/lib/mastery'
import { levelSquareLabel, levelSquaresSummary } from '@/lib/levelSquare'
import type { SyllabusObjective } from '@/lib/syllabusObjectives'
import { cn } from '@/lib/utils'
import { wikiRoute } from '@/lib/wikiRoutes'

// The margin keeps a pill scrolled to clear of the header strip, above the reader.
const PILL =
  'scroll-mt-44 inline-flex min-h-10 max-w-full items-center gap-2 rounded-full px-3.5 py-1.5 text-[15px] font-medium leading-tight text-foreground'

export interface PillState {
  state: MasteryState
  /** In today's session: the pill is outlined in the plan's colour (the tint). */
  today: boolean
  /** The vault has no page for it yet: drawn, not pressable. */
  missing: boolean
  /** The reader is showing it over the page: the pill is filled. */
  active?: boolean
}

function ConceptPill({
  pill,
  look,
  from,
  onOpen,
}: {
  pill: ObjectivePill
  look: PillState
  /** The exam the concept is being read for: `?from=` on its page, for a new tab. */
  from: string
  /** Opens the pill in the reader over the page. */
  onOpen: (pill: ObjectivePill, e: React.MouseEvent<HTMLAnchorElement>) => void
}) {
  const edge = look.active
    ? 'border-2 border-foreground bg-foreground text-background [&_[data-level]]:outline [&_[data-level]]:outline-1 [&_[data-level]]:outline-background'
    : look.today ? 'border-2 border-tint' : 'border border-border'
  const body = (
    <>
      <LevelSquare state={look.state} size="sm" decorative />
      <span className="min-w-0 break-words">{pill.name}</span>
    </>
  )
  if (look.missing) {
    return (
      <span className={cn(PILL, edge, 'opacity-60')} title="No page yet" data-pill={pill.name}>
        {body}
      </span>
    )
  }
  return (
    <Link
      to={conceptHref(pill, from)}
      onClick={e => onOpen(pill, e)}
      aria-label={`${pill.name}, ${levelSquareLabel(look.state, look.today)}`}
      data-pill={pill.name}
      aria-current={look.active ? 'true' : undefined}
      className={cn(
        PILL,
        edge,
        'transition-colors hover:border-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
      )}
    >
      {body}
    </Link>
  )
}

function conceptHref(pill: ObjectivePill, from: string): string {
  return pill.ref.kind === 'concept' ? `${wikiRoute(pill.ref)}?from=${encodeURIComponent(from)}` : wikiRoute(pill.ref)
}

/**
 * The open card's squares: the same row the folded card shows, each square a
 * way to its concept, the one in the reader ringed so the row follows the walk.
 * A shortcut for the pointer: the pills below are the same links, so the row
 * is read out as one summary and kept out of the tab order.
 */
function OpenSquares({
  objective,
  figures,
  pillState,
  from,
  onOpen,
}: {
  objective: ExamObjective
  figures: SyllabusObjective
  pillState: (name: string) => PillState
  from: string
  onOpen: (pill: ObjectivePill, e: React.MouseEvent<HTMLAnchorElement>) => void
}) {
  const pills = new Map(objective.concepts.map(p => [p.name.toLowerCase(), p]))
  return (
    <div
      role="img"
      aria-label={levelSquaresSummary(figures.states, figures.today.size)}
      className="-mx-0.5 mt-3 flex flex-wrap"
    >
      {figures.names.map((name, i) => {
        const state = figures.states[i]!
        const today = figures.today.has(i)
        const pill = pills.get(name.toLowerCase())
        const look = pill ? pillState(pill.name) : null
        const square = (
          <LevelSquare
            state={state}
            size="sm"
            today={today}
            decorative
            className={cn(
              'transition-transform',
              look?.active && 'scale-125 ring-2 ring-foreground ring-offset-1 ring-offset-background',
            )}
          />
        )
        if (!pill || !look || look.missing) {
          return <span key={i} className="flex p-0.5">{square}</span>
        }
        return (
          <Link
            key={i}
            to={conceptHref(pill, from)}
            onClick={e => onOpen(pill, e)}
            title={pill.name}
            tabIndex={-1}
            aria-hidden="true"
            data-active={look.active || undefined}
            data-square={pill.name}
            className="flex rounded-[4px] p-0.5 transition-transform hover:scale-125"
          >
            {square}
          </Link>
        )
      })}
    </div>
  )
}

function Line({
  line,
  first,
  pillState,
  from,
  onOpen,
}: {
  line: ObjectiveLine
  first: boolean
  pillState: (name: string) => PillState
  from: string
  onOpen: (pill: ObjectivePill, e: React.MouseEvent<HTMLAnchorElement>) => void
}) {
  return (
    <div
      className={cn(
        'flex flex-col gap-2.5',
        // A top-level line opens a new stretch under a hairline; a nested one sits under its parent.
        line.depth === 0 ? cn('pt-4', !first && 'border-t border-border') : 'pt-1',
        line.depth === 1 && 'pl-5',
        line.depth === 2 && 'pl-10',
      )}
    >
      {line.text && (
        <p className={cn('m-0 flex gap-1.5 text-base leading-normal', line.kind === 'heading' && 'font-semibold')}>
          {line.kind === 'item' && <span className="shrink-0 tabular-nums">{line.marker ?? '•'}</span>}
          <MarkdownText inline className="min-w-0">{line.text}</MarkdownText>
        </p>
      )}
      {line.pills.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {line.pills.map(pill => (
            <ConceptPill key={pill.name} pill={pill} look={pillState(pill.name)} from={from} onOpen={onOpen} />
          ))}
        </div>
      )}
    </div>
  )
}

export function ObjectiveCard({
  objective,
  figures,
  open,
  onToggle,
  pillState,
  from,
  onOpenPill,
  lesson,
  practice,
}: {
  objective: ExamObjective
  /** The reader's standing on it; null while the syllabus is loading. */
  figures: SyllabusObjective | null
  open: boolean
  onToggle: (e: React.MouseEvent<HTMLButtonElement>) => void
  pillState: (name: string) => PillState
  from: string
  onOpenPill: (pill: ObjectivePill, e: React.MouseEvent<HTMLAnchorElement>) => void
  /** The objective's class with Ami (docs/classes.md §7), when there is one. */
  lesson?: ReactNode
  /** The Practice button, when the bank has questions on this objective. */
  practice: ReactNode
}) {
  const Chevron = open ? ChevronUp : ChevronDown
  // The lines stay for a moment after the card is closed, so it folds shut rather than snapping.
  const { mounted, leaving } = usePresence(open, 200)
  return (
    <section
      className={cn(OUTLINE_CARD, 'flex flex-col px-5 pt-[18px]', mounted ? 'pb-5' : 'pb-[18px]')}
      data-objective={objective.name}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex flex-col gap-3 rounded-lg text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-ground"
      >
        <span className="flex w-full items-baseline gap-2.5">
          <span className="min-w-0 flex-1 text-[19px] font-bold leading-snug">{objective.name}</span>
          {figures && <span className="shrink-0 text-[17px] font-bold tabular-nums"><AnimatedNumber value={figures.pct} />%</span>}
          <Chevron className="h-4 w-4 shrink-0 self-center" strokeWidth={2.5} aria-hidden="true" />
        </span>
        {!open && figures && figures.states.length > 0 && (
          <LevelSquares states={figures.states} today={figures.today} size="sm" className="gap-1" />
        )}
        {!open && objective.weight && <span className="text-sm">{objective.weight} of the exam</span>}
      </button>
      {/* Opened, the squares stay, outside the toggle so each can be pressed. */}
      {open && figures && figures.states.length > 0 && (
        <OpenSquares objective={objective} figures={figures} pillState={pillState} from={from} onOpen={onOpenPill} />
      )}
      {open && objective.weight && (
        <button type="button" onClick={onToggle} tabIndex={-1} className="mt-3 self-start text-left text-sm">
          {objective.weight} of the exam
        </button>
      )}

      {mounted && (
        <div className="reveal min-w-0" data-leaving={leaving || undefined} {...(leaving ? { inert: '' } : {})}>
        <div className="flex flex-col gap-[18px] pt-[18px]">
          <div className="flex flex-col gap-4 border-t border-border">
            {objective.lines.map((line, i) => (
              <Line key={i} line={line} first={i === 0} pillState={pillState} from={from} onOpen={onOpenPill} />
            ))}
          </div>
          {lesson}
          {practice}
        </div>
        </div>
      )}
    </section>
  )
}

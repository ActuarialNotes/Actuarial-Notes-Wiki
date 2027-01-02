// A learning objective on the exam page (docs/redesign-spec.md §7.1): a card
// with its name, the reader's percentage and its share of the exam. Folded, it
// shows its concepts as level squares; opened, the squares stay (each one now
// opens its concept, the one the reader is showing ringed), then the
// syllabus's own sentences, each with the concepts it names as pills. Its
// Practice is the page's held foot (pages/wiki/WikiExam.tsx), not the card's.
// While a pill is in the reader, the card dims all but that pill and the line
// that names it (`focusing`).

import { AnimatedNumber } from '@/components/AnimatedNumber'
import { memo } from 'react'
import { ChevronDown } from 'lucide-react'
import { Link } from 'react-router-dom'
import { LevelSquare, LevelSquares } from '@/components/LevelSquare'
import { MarkdownText } from '@/components/MarkdownText'
import { Fold } from '@/components/ui/Fold'
import { OUTLINE_CARD } from '@/components/ui/OutlineCard'
import type { ExamObjective, ObjectiveLine, ObjectivePill } from '@/lib/examPage'
import type { MasteryState } from '@/lib/mastery'
import { levelSquareLabel, levelSquaresSummary } from '@/lib/levelSquare'
import type { SyllabusObjective } from '@/lib/syllabusObjectives'
import { cn } from '@/lib/utils'
import { ReadTick } from '@/components/learn/ReadMark'
import { useIsRead } from '@/hooks/useReadConcepts'
import { wikiRoute } from '@/lib/wikiRoutes'

// The margin keeps a pill scrolled to clear of the header strip, above the reader.
/** What the reader isn't on while a concept is in focus: faded, still pressable. */
export const FOCUS_DIM = 'opacity-30'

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
  dim = false,
}: {
  pill: ObjectivePill
  look: PillState
  /** Another pill is in focus. */
  dim?: boolean
  /** The exam the concept is being read for: `?from=` on its page, for a new tab. */
  from: string
  /** Opens the pill in the reader over the page. */
  onOpen: (pill: ObjectivePill, e: React.MouseEvent<HTMLAnchorElement>) => void
}) {
  const read = useIsRead(pill.name)
  const edge = look.active
    ? 'border-2 border-foreground bg-foreground text-background [&_[data-level]]:outline [&_[data-level]]:outline-1 [&_[data-level]]:outline-background'
    : look.today ? 'border-2 border-tint' : 'border border-border'
  const body = (
    <>
      {read && <ReadTick size="sm" />}
      <span className="min-w-0 break-words">{pill.name}</span>
      <LevelSquare state={look.state} size="sm" decorative />
    </>
  )
  if (look.missing) {
    return (
      <span className={cn(PILL, edge, dim ? FOCUS_DIM : 'opacity-60', 'transition-opacity')} title="No page yet" data-pill={pill.name}>
        {body}
      </span>
    )
  }
  return (
    <Link
      to={conceptHref(pill, from)}
      onClick={e => onOpen(pill, e)}
      aria-label={`${pill.name}, ${levelSquareLabel(look.state, look.today)}${read ? ', read' : ''}`}
      data-pill={pill.name}
      aria-current={look.active ? 'true' : undefined}
      className={cn(
        PILL,
        edge,
        dim && FOCUS_DIM,
        'transition-[color,background-color,border-color,opacity] hover:border-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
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
 * is read out as one summary and kept out of the tab order. Each square sits
 * exactly where the folded row's does (a 2px margin taken back on every side),
 * so nothing moves as one row takes the other's place.
 */
function OpenSquares({
  objective,
  figures,
  pillState,
  from,
  onOpen,
  dim,
}: {
  objective: ExamObjective
  figures: SyllabusObjective
  dim: boolean
  pillState: (name: string) => PillState
  from: string
  onOpen: (pill: ObjectivePill, e: React.MouseEvent<HTMLAnchorElement>) => void
}) {
  const pills = new Map(objective.concepts.map(p => [p.name.toLowerCase(), p]))
  return (
    <div
      role="img"
      aria-label={levelSquaresSummary(figures.states, figures.today.size)}
      className={cn('-mx-0.5 -mb-0.5 mt-2.5 flex flex-wrap transition-opacity', dim && FOCUS_DIM)}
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
  focus,
}: {
  line: ObjectiveLine
  first: boolean
  /** null: nothing in focus; true: this line names the pill in focus; false: another does. */
  focus: boolean | null
  pillState: (name: string) => PillState
  from: string
  onOpen: (pill: ObjectivePill, e: React.MouseEvent<HTMLAnchorElement>) => void
}) {
  return (
    <div
      className={cn(
        'flex flex-col gap-2.5 transition-opacity',
        focus === false && FOCUS_DIM,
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
            <ConceptPill
              key={pill.name}
              pill={pill}
              look={pillState(pill.name)}
              from={from}
              onOpen={onOpen}
              dim={focus === true && !pillState(pill.name).active}
            />
          ))}
        </div>
      )}
    </div>
  )
}

/** Memoised, as the page around it changes with every press; its props are kept the same between them. */
export const ObjectiveCard = memo(function ObjectiveCard({
  objective,
  index,
  figures,
  open,
  onToggle,
  pillState,
  from,
  onOpenPill,
  focusing = false,
}: {
  objective: ExamObjective
  /** Which objective of the page it is: what `onToggle` is told. */
  index: number
  /** A pill of this card is in the reader: all but it and its line dim. */
  focusing?: boolean
  /** The reader's standing on it; null while the syllabus is loading. */
  figures: SyllabusObjective | null
  open: boolean
  onToggle: (index: number, e: React.MouseEvent<HTMLButtonElement>) => void
  pillState: (name: string) => PillState
  from: string
  onOpenPill: (pill: ObjectivePill, e: React.MouseEvent<HTMLAnchorElement>) => void
}) {
  const toggle = (e: React.MouseEvent<HTMLButtonElement>) => onToggle(index, e)
  const focusLine = focusing
    ? objective.lines.findIndex(l => l.pills.some(p => pillState(p.name).active))
    : -1
  const dim = focusLine >= 0
  return (
    <section
      className={cn(OUTLINE_CARD, 'flex flex-col px-5 py-[18px]')}
      data-objective={objective.name}
    >
      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        className={cn(
          'flex flex-col gap-3 rounded-lg text-left transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-ground',
          dim && FOCUS_DIM,
        )}
      >
        <span className="flex w-full items-baseline gap-2.5">
          <span className="min-w-0 flex-1 text-[19px] font-bold leading-snug">{objective.name}</span>
          {figures && <span className="shrink-0 text-[17px] font-bold tabular-nums"><AnimatedNumber value={figures.pct} />%</span>}
          <ChevronDown className={cn('h-4 w-4 shrink-0 self-center transition-transform', open && 'rotate-180')} strokeWidth={2.5} aria-hidden="true" />
        </span>
        {!open && figures && figures.states.length > 0 && (
          <LevelSquares states={figures.states} today={figures.today} size="sm" className="gap-1" />
        )}
        {!open && objective.weight && <span className="text-sm">{objective.weight} of the exam</span>}
      </button>
      {/* Opened, the squares stay, outside the toggle so each can be pressed. */}
      {open && figures && figures.states.length > 0 && (
        <OpenSquares objective={objective} figures={figures} dim={dim} pillState={pillState} from={from} onOpen={onOpenPill} />
      )}
      {open && objective.weight && (
        <button type="button" onClick={toggle} tabIndex={-1} className={cn('mt-3 self-start text-left text-sm transition-opacity', dim && FOCUS_DIM)}>
          {objective.weight} of the exam
        </button>
      )}

      <Fold open={open}>
        <div className="pb-0.5 pt-[18px]">
          <div className="flex flex-col gap-4 border-t border-border">
            {objective.lines.map((line, i) => (
              <Line key={i} line={line} first={i === 0} focus={dim ? i === focusLine : null} pillState={pillState} from={from} onOpen={onOpenPill} />
            ))}
          </div>
        </div>
      </Fold>
    </section>
  )
})

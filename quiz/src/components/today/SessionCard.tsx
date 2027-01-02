// Today's session card (docs/redesign-spec.md §4.2): the title and the session
// length, one progress bar, up to three steps that unfold their
// concepts in place, and Start, the screen's one filled button. Once
// everything has been got right it is the Done state: the bar full and the
// steps as Fixed / Learned / Reviewed (the header has no check: the first
// time Done is reached Today plays `SessionCelebration`). Once everything has been tried, "Wrap up
// today" under Start reaches Done with misses left, shown as "Fixed 1 of 2".
// Either way, "Fix the N you missed" when something was missed today.
//
// The data is `SessionView` (`lib/todaySession.ts`); nothing here decides what
// is in a session.
//
// Above the steps, **Read**: the readings for the day's new concepts
// (`lib/readingRoutes.ts`). Reading is no part of the session's count or its
// Done state; a row opens the reading's page and carries a tick of its own.

import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { BookOpen, ChevronDown, ChevronRight, Play, Plus, Repeat, RotateCcw, type LucideIcon } from 'lucide-react'
import { CheckMark } from '@/components/CheckMark'
import { Button } from '@/components/ui/button'
import { buttonVariants } from '@/components/ui/buttonVariants'
import { PARAMETER } from '@/components/ui/ink'
import { IconTile } from '@/components/ui/IconTile'
import { TODAY_CARD, TODAY_COVER } from './todayLook'
import { Popup, PopupTitle } from '@/components/ui/Popup'
import {
  SESSION_STEP_LABEL,
  type SessionStep,
  type SessionStepKind,
  type SessionView,
} from '@/lib/todaySession'
import { sectionsLine, type ReadRow } from '@/lib/readingRoutes'
import { revealProps } from '@/lib/doneReveal'
import { highlightOrder, highlightStepMs, highlightTotalMs } from '@/lib/startHighlight'
import { cn } from '@/lib/utils'
import type { MovedConcept } from '@/lib/syllabusObjectives'
import { ConceptSquares } from './ConceptSquares'
import { PaceMyPlanRow } from './TodayTiles'
import { Fold } from '@/components/ui/Fold'
import { holdInPlace } from '@/lib/scrollAnchor'

const STEP_ICON: Record<SessionStepKind, LucideIcon> = {
  fix: RotateCcw,
  learn: Plus,
  review: Repeat,
}

/** Steps with this few concepts or fewer are listed open when they are the only step. */
const OPEN_WHEN_ALONE = 3

export interface SessionCardProps {
  view: SessionView
  /** Opens the session length sheet. */
  onLength: () => void
  onStart: () => void
  /** Wrap up today: Done with misses left. Offered once something is tried; works once everything is. */
  onWrapUp?: () => void
  launching: boolean
  /** Opens a concept of the session in the reader. */
  onConcept: (name: string) => void
  /** The concept the reader is open on, lower-cased: its row stays lit. */
  currentConcept: string | null
  /** Questions missed today and not yet fixed: the Done state's filled button. */
  missedToday: number
  onFixMissed: () => void
  /** List every step's concepts open under it (the desktop layout). */
  expanded?: boolean
  /**
   * The card is showing another day's plan: its date ("Mon, Nov 30") is the
   * title, and where Start would be is the way back to today.
   */
  otherDay?: { title: string; onToday: () => void }
  /** The readings for the day's new concepts; no Read step without rows. */
  reading?: SessionReading
  /**
   * A free plan's one upsell, "Pace my plan to Jan 14", drawn under the bar
   * it would pace (R15). Absent with Pro and on another day's plan.
   */
  pace?: { to: string; dateLabel: string | null }
  /** The daily podcast's button, the secondary action under Start. Not on another day's plan. */
  listen?: ReactNode
  /** The week row, always drawn between the card's title and its bar: the days to pick a plan from. */
  week?: ReactNode
  /**
   * Ticks new since Today was last on screen (`hooks/useDoneReveal.ts`), each
   * key's place in the run: `<step kind>:<item key>`, and `session` for the
   * card's own check. Drawn ticking off, one after another.
   */
  reveal?: ReadonlyMap<string, number>
  /** Concepts that levelled up or earned points today, a square each under the bar. Not on another day's plan. */
  moved?: MovedToday
  className?: string
}

export interface MovedToday {
  concepts: readonly MovedConcept[]
  /** Today's concepts, lower-cased: their squares alone wear the exam's outline. */
  planned: ReadonlySet<string>
  /** Opens a concept, which needn't be one of the session's. */
  onConcept: (name: string) => void
  /** The concept the reader is open on, lower-cased. */
  current: string | null
}

export interface SessionReading {
  rows: readonly ReadRow[]
  /** Opens a reading's page in the reader. */
  onOpen: (row: ReadRow) => void
  /** Ticks a row as read or takes the tick back. Absent on another day's plan. */
  onRead?: (row: ReadRow, read: boolean) => void
}

export function SessionCard({
  view, onLength, onStart, onWrapUp, launching, onConcept, currentConcept,
  missedToday, onFixMissed, expanded = false, otherDay, reading, pace, listen, week, reveal, moved, className,
}: SessionCardProps) {
  const alone = view.steps.length === 1 && view.steps[0].count <= OPEN_WHEN_ALONE
  const [open, setOpen] = useState<SessionStepKind | 'read' | null>(null)
  const [confirmWrapUp, setConfirmWrapUp] = useState(false)
  // A step with ticks landing unfolds, so they are seen landing.
  const landing = reveal
    ? view.steps.find(s => s.items.some(i => reveal.has(`${s.kind}:${i.key}`)))?.kind ?? null
    : null
  useEffect(() => {
    if (landing) setOpen(o => o ?? landing)
  }, [landing])
  const dim = currentConcept !== null

  // Start lights each concept about to be tested in the exam's tint, one after
  // another, then opens the intro (lib/startHighlight.ts). With reduced motion,
  // or nothing to light, it starts at once.
  const [lit, setLit] = useState<ReadonlySet<string> | null>(null)
  const timers = useRef<number[]>([])
  useEffect(() => () => timers.current.forEach(t => window.clearTimeout(t)), [])
  const start = () => {
    if (lit) return
    const order = highlightOrder(view.steps)
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (order.length === 0 || reduce) { onStart(); return }
    const gap = highlightStepMs(order.length)
    setLit(new Set())
    order.forEach((key, i) => {
      timers.current.push(window.setTimeout(() => setLit(prev => new Set(prev).add(key)), i * gap))
    })
    timers.current.push(window.setTimeout(() => { onStart(); setLit(null) }, highlightTotalMs(order.length)))
  }
  const priming = lit !== null

  return (
    <section
      aria-label={otherDay ? `Plan for ${otherDay.title}` : "Today's session"}
      data-testid="today-session"
      data-arrive="cascade"
      className={cn(TODAY_CARD, 'flex flex-col gap-4 p-5 lg:gap-5 lg:rounded-3xl lg:p-7', className)}
    >
      <div className={cn('flex min-h-9 items-center justify-between transition-opacity lg:min-h-10', dim && 'opacity-30')}>
        <h1 className="text-xl font-bold lg:text-[26px]">{otherDay ? otherDay.title : 'Today'}</h1>
        {/* Done is said by the celebration and the struck steps, not a check here. */}
        {otherDay || view.finished ? null : (
          // A parameter, not a place or more information: the value itself,
          // underlined (style guide §7.0a).
          <button
            type="button"
            onClick={onLength}
            aria-haspopup="dialog"
            aria-label={`Session length, ${view.minutes} minutes. Change`}
            data-testid="today-length"
            className={TODAY_COVER
              // The cover look: the length is a pill with a chevron (style guide §14.6).
              ? 'flex h-9 shrink-0 items-center gap-1.5 rounded-full border-[1.5px] border-foreground px-3.5 text-[15px] font-semibold hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
              : cn(PARAMETER, 'min-h-11 text-[17px] lg:text-lg')}
          >
            {view.minutes} min
            {TODAY_COVER && <ChevronDown className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />}
          </button>
        )}
      </div>

      {week}

      {/* One bar for the whole session, filling as its items are got right. */}
      {TODAY_COVER ? (
        // A piece a step, each as long as its share of the session.
        <div aria-hidden="true" data-testid="today-bar" className={cn('flex h-2 gap-1 transition-opacity', dim && 'opacity-30')}>
          {view.steps.filter(step => step.count > 0).map(step => (
            <span key={step.kind} className="overflow-hidden rounded bg-border" style={{ flex: `${step.count} 1 0` }}>
              <span
                className="block h-full rounded bg-tint transition-[width] duration-300"
                style={{ width: `${sessionPct([step])}%` }}
              />
            </span>
          ))}
        </div>
      ) : (
      <div aria-hidden="true" className={cn('h-2 overflow-hidden rounded bg-border transition-opacity', dim && 'opacity-30')}>
        <span
          className="block h-full rounded bg-tint transition-[width] duration-300"
          style={{ width: `${sessionPct(view.steps)}%` }}
        />
      </div>
      )}

      {moved && !otherDay && moved.concepts.length > 0 && (
        <div data-testid="today-moved" className={cn('transition-opacity', dim && 'opacity-30')}>
          <ConceptSquares
            label="Concepts that levelled up or earned points today"
            names={moved.concepts.map(c => c.name)}
            states={moved.concepts.map(c => c.state)}
            toward={moved.concepts.map(c => c.toward)}
            today={new Set(moved.concepts.flatMap((c, i) => (moved.planned.has(c.name.toLowerCase()) ? [i] : [])))}
            current={moved.current}
            onConcept={moved.onConcept}
            size="lg"
            // The outline sits 4px outside a square: in line with the bar, and clear of the next one.
            className="gap-3 p-1"
          />
        </div>
      )}

      {pace && !otherDay && (
        <PaceMyPlanRow
          to={pace.to}
          dateLabel={pace.dateLabel}
          className={cn('-mt-1 h-11 rounded-xl px-3.5 text-sm transition-opacity lg:-mt-2', dim && 'opacity-30')}
        />
      )}

      <div className="flex flex-col" data-arrive="cascade">
        {reading && reading.rows.length > 0 && (
          <ReadStep
            reading={reading}
            open={expanded || open === 'read'}
            fixed={expanded}
            onToggle={() => setOpen(o => (o === 'read' ? null : 'read'))}
            dim={dim}
          />
        )}
        {view.steps.map((step, i) => (
          <Step
            key={step.kind}
            step={step}
            finished={view.finished}
            last={i === view.steps.length - 1}
            open={expanded || alone || priming || open === step.kind}
            fixed={expanded || alone}
            onToggle={() => setOpen(o => (o === step.kind ? null : step.kind))}
            onConcept={onConcept}
            currentConcept={currentConcept}
            reveal={reveal}
            lit={lit}
          />
        ))}
      </div>

      {otherDay ? (
        <BackToToday onToday={otherDay.onToday} className={cn('transition-opacity', dim && 'opacity-30')} />
      ) : view.finished ? (
        missedToday > 0 ? (
          <Button
            size="main"
            className={cn('w-full transition-opacity', dim && 'opacity-30')}
            data-sound="begin"
            onClick={onFixMissed}
            disabled={launching}
          >
            {missedToday === 1 ? 'Fix the 1 you missed' : `Fix the ${missedToday} you missed`}
          </Button>
        ) : null
      ) : (
        <Button
          size="main"
          data-sound="begin"
          data-testid="today-start"
          onClick={start}
          disabled={launching || priming}
          className={cn('w-full transition-opacity lg:h-[60px]', dim && 'opacity-30')}
        >
          <Play className="h-[18px] w-[18px] fill-current" aria-hidden="true" />
          Start
        </Button>
      )}

      {onWrapUp && !otherDay && !view.finished && view.started && (
        <div className={cn('-mt-1.5 flex flex-col gap-1 transition-opacity lg:-mt-2', dim && 'opacity-30')}>
          <Button
            variant="edge"
            size="lg"
            data-testid="today-wrap-up"
            onClick={() => setConfirmWrapUp(true)}
            disabled={!view.tried || launching}
            className="h-[52px] w-full text-base"
          >
            Wrap up today
          </Button>
          {!view.tried && (
            <p className="text-center text-sm">Try everything once to wrap up</p>
          )}
        </div>
      )}

      {confirmWrapUp && onWrapUp && (
        <WrapUpConfirm
          onCancel={() => setConfirmWrapUp(false)}
          onConfirm={() => { setConfirmWrapUp(false); onWrapUp() }}
        />
      )}

      {listen && !otherDay && (
        <div className={cn('-mt-1.5 transition-opacity lg:-mt-2', dim && 'opacity-30')}>{listen}</div>
      )}
    </section>
  )
}

/** What Wrap up today does, asked before it is done: it can't be taken back. */
function WrapUpConfirm({ onCancel, onConfirm }: { onCancel: () => void; onConfirm: () => void }) {
  const titleId = useId()
  return (
    <Popup onClose={onCancel} labelledBy={titleId}>
      <PopupTitle id={titleId}>Wrap up today?</PopupTitle>
      <p className="text-base">
        Today's session ends here and counts as done, with the questions you missed still unfixed.
        You can fix them later from this card, but Start won't come back today. This can't be undone.
      </p>
      <div className="flex flex-col gap-2.5">
        <Button size="main" className="w-full" onClick={onCancel}>
          Keep going
        </Button>
        <Button
          variant="edge"
          size="lg"
          data-testid="today-wrap-up-confirm"
          className="h-[52px] w-full text-base"
          onClick={onConfirm}
        >
          Wrap up today
        </Button>
      </div>
    </Popup>
  )
}

function BackToToday({ onToday, className }: { onToday: () => void; className?: string }) {
  return (
    <Button variant="edge" size="lg" data-testid="today-back" onClick={onToday} className={cn('h-[52px] w-full text-base', className)}>
      Back to today
    </Button>
  )
}

/**
 * A day with no list to show: its date, one sentence about it, and the way back
 * to today. A day ahead for a reader without Pro also offers Pro, whose plan is
 * what fills a day before it comes (`upgradeTo`).
 */
export function DayNoteCard({
  title, note, onToday, upgradeTo, week, className,
}: { title: string; note: string; onToday: () => void; upgradeTo?: string; week?: ReactNode; className?: string }) {
  return (
    <section
      aria-label={title}
      data-testid="today-session"
      className={cn(TODAY_CARD, 'flex flex-col gap-4 p-5 lg:gap-5 lg:rounded-3xl lg:p-7', className)}
    >
      <h1 className="flex min-h-9 items-center text-xl font-bold lg:min-h-10 lg:text-[26px]">{title}</h1>
      {week}
      <p className="text-[17px] leading-normal">{note}</p>
      {upgradeTo && (
        <Link to={upgradeTo} data-testid="today-plan-ahead" className={cn(buttonVariants({ size: 'main' }), 'w-full')}>
          Get Pro to Plan Ahead
        </Link>
      )}
      <BackToToday onToday={onToday} />
    </section>
  )
}

function Step({
  step, finished, last, open, fixed, onToggle, onConcept, currentConcept, reveal, lit,
}: {
  step: SessionStep
  finished: boolean
  last: boolean
  open: boolean
  /** The list is always open: the row is a heading, not a button. */
  fixed: boolean
  onToggle: () => void
  onConcept: (name: string) => void
  currentConcept: string | null
  reveal?: ReadonlyMap<string, number>
  /** Start's highlight: the rows lit so far, `<step kind>:<item key>`. */
  lit?: ReadonlySet<string> | null
}) {
  const Icon = STEP_ICON[step.kind]
  const label = SESSION_STEP_LABEL[step.kind]
  const dim = currentConcept !== null
  const count = finished ? step.achieved : step.count
  // Done: "Fixed 1 of 2". Before then, "of" would read as progress, so the
  // misses that didn't fit today are named as waiting for a later day.
  const of = finished && step.achieved < step.count ? step.count : null
  const later = !finished && step.of !== null ? step.of - step.count : 0
  // A miss with no one concept behind it has no page to open, so it has no row.
  const rows = step.items.filter(item => item.concept !== null)
  const canOpen = rows.length > 0

  const head = (
    <>
      {!finished && (TODAY_COVER
        ? <IconTile icon={Icon} tone="soft" />
        : <Icon className="h-[22px] w-[22px] shrink-0" aria-hidden="true" />)}
      <span className="flex-1 text-[17px] font-medium">{finished ? label.done : label.todo}</span>
      <span className="text-[17px] font-bold tabular-nums">{count}</span>
      {of !== null && <span className="min-w-[44px] text-right text-sm tabular-nums">of {of}</span>}
      {later > 0 && (
        <span
          className="text-right text-sm tabular-nums text-muted-foreground"
          aria-label={`${later} more ${later === 1 ? 'miss waits' : 'misses wait'} for another day`}
        >
          {later} later
        </span>
      )}
      {!fixed && canOpen && (
        <ChevronDown
          className={cn('h-4 w-4 shrink-0 transition-transform', open && 'rotate-180')}
          strokeWidth={2.5}
          aria-hidden="true"
        />
      )}
    </>
  )
  const headClass = cn(
    'flex w-full items-center gap-3.5 text-left transition-opacity', TODAY_COVER ? 'min-h-[56px]' : 'min-h-[52px]',
    dim && 'opacity-30',
  )

  return (
    <div className={cn(!last && 'border-b border-border')} data-step={step.kind}>
      {fixed || !canOpen ? (
        <div className={headClass}>{head}</div>
      ) : (
        <button type="button" className={headClass} aria-expanded={open} onClick={e => { holdInPlace(e.currentTarget); onToggle() }}>
          {head}
        </button>
      )}
      <Fold open={open && canOpen}>
        <ul className="pb-2">
          {rows.map(item => {
            const current = currentConcept !== null && item.concept!.toLowerCase() === currentConcept
            const landing = item.achieved ? revealProps(reveal?.get(`${step.kind}:${item.key}`)) : {}
            const on = lit?.has(`${step.kind}:${item.key}`) ?? false
            return (
              <li key={item.key} className={landing.className} style={landing.style}>
                <button
                  type="button"
                  onClick={() => onConcept(item.concept!)}
                  aria-current={current || undefined}
                  data-study-concept={item.concept!.toLowerCase()}
                  data-lit={on || undefined}
                  className={cn(
                    '-mx-2 flex min-h-[46px] w-[calc(100%+1rem)] items-center gap-3 rounded-xl py-2 pr-3 text-left text-base transition-[opacity,background-color,box-shadow] duration-200', TODAY_COVER ? 'pl-[62px]' : 'pl-11',
                    current
                      ? 'bg-foreground font-semibold text-ground'
                      : on
                        ? 'session-intro-pulse bg-[color-mix(in_srgb,var(--tint)_16%,transparent)] font-semibold shadow-[inset_0_0_0_1.5px_var(--tint)]'
                        : cn('hover:bg-foreground/10', dim && 'opacity-30'),
                  )}
                >
                  <span className="min-w-0 flex-1">
                    <span className={cn('done-strike', item.achieved && !current && 'line-through')}>{item.concept}</span>
                  </span>
                  {item.achieved
                    ? <CheckMark className={cn('done-mark h-5 w-5 shrink-0', current ? 'text-ground' : 'text-foreground')} label="Done" />
                    : <ChevronRight className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />}
                </button>
              </li>
            )
          })}
        </ul>
      </Fold>
    </div>
  )
}

/** The readings for the day's new concepts: a row a reading, its divisions to read and what they are for. */
function ReadStep({
  reading, open, fixed, onToggle, dim,
}: {
  reading: SessionReading
  open: boolean
  fixed: boolean
  onToggle: () => void
  dim: boolean
}) {
  const { rows, onOpen, onRead } = reading
  const head = (
    <>
      {TODAY_COVER
        ? <IconTile icon={BookOpen} tone="soft" />
        : <BookOpen className="h-[22px] w-[22px] shrink-0" aria-hidden="true" />}
      <span className="flex-1 text-[17px] font-medium">Read</span>
      <span className="text-[17px] font-bold tabular-nums">{rows.length}</span>
      {!fixed && (
        <ChevronDown
          className={cn('h-4 w-4 shrink-0 transition-transform', open && 'rotate-180')}
          strokeWidth={2.5}
          aria-hidden="true"
        />
      )}
    </>
  )
  const headClass = cn(
    'flex w-full items-center gap-3.5 text-left transition-opacity', TODAY_COVER ? 'min-h-[56px]' : 'min-h-[52px]',
    dim && 'opacity-30',
  )

  return (
    <div className="border-b border-border" data-step="read">
      {fixed ? (
        <div className={headClass}>{head}</div>
      ) : (
        <button type="button" className={headClass} aria-expanded={open} onClick={e => { holdInPlace(e.currentTarget); onToggle() }}>
          {head}
        </button>
      )}
      <Fold open={open}>
        <ul className="pb-2">
          {rows.map(row => (
            <li key={row.reading} className={cn('flex items-start gap-1 transition-opacity', dim && 'opacity-30')} data-reading={row.reading}>
              <button
                type="button"
                onClick={() => onOpen(row)}
                className="-ml-2 flex min-h-[46px] min-w-0 flex-1 flex-col gap-0.5 rounded-xl py-2 pl-11 pr-3 text-left transition-colors hover:bg-foreground/10"
              >
                <span className={cn('text-base font-medium', row.read && 'line-through')}>{row.title}</span>
                <span className="text-sm">{sectionsLine(row)}</span>
                <span className="line-clamp-2 text-sm">For {row.concepts.join(', ')}</span>
              </button>
              {onRead ? (
                <button
                  type="button"
                  aria-pressed={row.read}
                  aria-label={`${row.title}: read`}
                  // A reading marked read is a ribbon bookmark laid in.
                  data-sound={row.read ? undefined : 'readingTick'}
                  onClick={() => onRead(row, !row.read)}
                  className="-mr-2 flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-xl transition-colors hover:bg-foreground/10"
                >
                  {row.read
                    ? <CheckMark className="h-5 w-5 text-foreground" />
                    : <span className="h-5 w-5 rounded-full border-2 border-foreground" aria-hidden="true" />}
                </button>
              ) : (
                <span className="flex h-[46px] w-8 shrink-0 items-center justify-end pr-3" aria-hidden="true">
                  <ChevronRight className="h-4 w-4" strokeWidth={2.5} />
                </span>
              )}
            </li>
          ))}
        </ul>
      </Fold>
    </div>
  )
}

/** How much of the session is done, as a percentage of all its items. */
function sessionPct(steps: { count: number; achieved: number }[]): number {
  const total = steps.reduce((n, s) => n + s.count, 0)
  if (total === 0) return 0
  return (steps.reduce((n, s) => n + Math.min(s.achieved, s.count), 0) / total) * 100
}

// The pieces of Today around the session card (docs/redesign-spec.md §4.1,
// §4.2): the days left, the week, the Syllabus and Analytics tiles, and the
// free plan's rows to Upgrade (pacing the plan, Quiz history).

import { AnimatedNumber } from '@/components/AnimatedNumber'
import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Calendar, CalendarRange, Check, ChevronLeft, ChevronRight, Flag, Lock, PencilLine } from 'lucide-react'
import { CheckMark } from '@/components/CheckMark'
import { ProBadge } from '@/components/ProBadge'
import { COVER_GLASS } from '@/components/ui/Cover'
import { TODAY_COVER, TODAY_LOCKED_EDGE, TODAY_ROW, TODAY_TILE, TODAY_TILE_PRESSABLE } from './todayLook'
import { revealProps } from '@/lib/doneReveal'
import { playSound } from '@/lib/soundEngine'
import { dayTitle, weekSummary, type WeekDay } from '@/lib/todaySession'
import type { PlanShare } from '@/lib/syllabusObjectives'
import { cn } from '@/lib/utils'

// ── Days left ────────────────────────────────────────────────────────────────

/** One large figure and the reader's own exam date beside it; the date is the control that changes it. */
export function DaysLeft({
  days,
  dateLabel,
  onChangeDate,
  onPlan,
  cover = false,
  className,
}: {
  /** On Today's cover (style guide §14.6): the date and Edit plan are glass, and the figure is larger. */
  cover?: boolean
  /** Days to the exam; null with no date set. */
  days: number | null
  /** "Thu, Jan 14"; null with no date set. */
  dateLabel: string | null
  onChangeDate: () => void
  /** A paid plan: the plan sheet, opened by Edit plan beside the date. */
  onPlan?: () => void
  className?: string
}) {
  return (
    <div className={cn('flex justify-between gap-4', cover ? 'items-end' : 'items-baseline', className)}>
      {days !== null && days >= 0 ? (
        <p className="flex items-baseline gap-2 lg:gap-2.5">
          <span className={cn('font-bold tracking-tight tabular-nums', cover ? 'text-[60px] leading-[0.9] lg:text-[72px]' : 'text-figure leading-none lg:text-5xl')}>{days}</span>
          <span className={cn('font-medium', cover ? 'text-[19px]' : 'text-[17px] lg:text-xl')}>{days === 1 ? 'day' : 'days'}</span>
        </p>
      ) : <span />}
      <div className={cn('flex gap-2', cover ? 'items-center' : 'items-baseline gap-3')}>
      <button
        type="button"
        onClick={onChangeDate}
        aria-label={dateLabel ? `Exam date, ${dateLabel}. Change` : 'Set your exam date'}
        className={cover
          ? cn(COVER_GLASS, 'flex h-9 shrink-0 items-center gap-1.5 rounded-full px-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring')
          : '-my-3 min-h-[44px] rounded-lg text-[15px] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:text-base'}
      >
        {cover && <Calendar className="h-4 w-4" strokeWidth={2.25} aria-hidden="true" />}
        {dateLabel ?? 'Set your exam date'}
      </button>
      {onPlan && (
        <button
          type="button"
          onClick={onPlan}
          aria-haspopup="dialog"
          data-testid="today-edit-plan"
          // On the cover the date takes the room, so on a phone the plan's button is its icon alone.
          aria-label={cover ? 'Edit plan' : undefined}
          title={cover ? 'Edit plan' : undefined}
          className={cn('flex h-9 shrink-0 items-center gap-1.5 self-center rounded-full text-sm font-semibold', cover ? cn(COVER_GLASS, 'w-9 justify-center lg:w-auto lg:px-3.5') : '-my-2 border-[1.5px] border-foreground px-3.5 hover:bg-foreground/10', 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring')}
        >
          <CalendarRange className="h-4 w-4" strokeWidth={2.25} aria-hidden="true" />
          {cover ? <span className="max-lg:hidden">Edit plan</span> : 'Edit plan'}
        </button>
      )}
      </div>
    </div>
  )
}

// ── The week ─────────────────────────────────────────────────────────────────

function dateOf(day: string): Date {
  return new Date(`${day}T12:00:00`)
}

/**
 * The weeks, seven circles each, Monday to Sunday: studied (filled, checked),
 * today (outlined), the rest in the line colour. The row scrolls a week at a
 * time, back to the first day studied and ahead to the exam; a week that isn't
 * this one shows its dates in place of the letters. The exam day is a disc
 * filled in the exam's colour, and the day the plan has the reader ready by a
 * ring in it with a flag, each labelled Exam or Ready under it. A day is a
 * button: it puts that day in the Today card.
 */
export function WeekRow({
  weeks, current, selected, onSelect, isVacation, examDate, readyDate, reveal, inside = false, className,
}: {
  /** The cover look (style guide §14.6): larger circles with the day's letter or date inside. */
  inside?: boolean
  weeks: readonly (readonly WeekDay[])[]
  /** Index of this week in `weeks`. */
  current: number
  /** The day the card is showing. */
  selected: string
  onSelect: (day: string) => void
  /** A day the plan keeps free: drawn as a dashed ring. */
  isVacation?: (day: string) => boolean
  /** The reader's exam date, YYYY-MM-DD. */
  examDate?: string | null
  /** The day a paced plan has the reader ready by, YYYY-MM-DD; drawn only before the exam. */
  readyDate?: string | null
  /** Today's tick is new: its place in Today's run of ticks (`hooks/useDoneReveal.ts`). */
  reveal?: number
  className?: string
}) {
  const scroller = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(current)

  // Open on this week, without a scroll the reader can see.
  useLayoutEffect(() => {
    const el = scroller.current
    if (!el) return
    el.scrollLeft = current * el.clientWidth
    setShown(current)
  }, [current, weeks.length])

  const go = (index: number) => {
    const el = scroller.current
    if (!el) return
    const to = Math.max(0, Math.min(weeks.length - 1, index))
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollTo({ left: to * el.clientWidth, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <div className={cn('flex items-start gap-3', className)}>
      <div
        ref={scroller}
        role="group"
        aria-label={weekSummary(weeks[current] ?? [])}
        data-testid="today-week"
        onScroll={e => {
          const el = e.currentTarget
          if (el.clientWidth <= 0) return
          // A week settling into view is a desk calendar's page flipped
          // (`weekFlip`); the arrows stay silent and let the flip speak.
          const next = Math.round(el.scrollLeft / el.clientWidth)
          if (next !== shown) playSound('weekFlip')
          setShown(next)
        }}
        className="flex min-w-0 flex-1 snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {weeks.map((week, w) => (
          <div key={week[0].day} className="flex w-full shrink-0 snap-start justify-between overflow-hidden px-2.5 py-1.5" data-week={week[0].day}>
            {week.map((d, i) => {
              const on = d.day === selected && !d.isToday
              const off = d.state !== 'studied' && !!isVacation?.(d.day)
              const isExam = !!examDate && d.day === examDate
              const isReady = !isExam && !!readyDate && d.day === readyDate && (!examDate || readyDate < examDate)
              const date = dateOf(d.day)
              // Off this week the letters give way to dates, the month named
              // where it starts.
              const label = isExam
                ? 'Exam'
                : isReady
                  ? 'Ready'
                  : w === current
                ? d.letter
                : i === 0 || date.getDate() === 1
                  ? date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
                  : String(date.getDate())
              return (
                <button
                  key={d.day}
                  type="button"
                  onClick={() => onSelect(d.day)}
                  aria-pressed={d.day === selected}
                  data-sound="dayPick"
                  aria-label={`${dayTitle(d.day)}${d.isToday ? ', today' : ''}${d.state === 'studied' ? ', studied' : ''}${off ? ', study vacation' : ''}${isExam ? ', exam day' : ''}${isReady ? ', ready by' : ''}`}
                  title={isExam ? 'Exam day' : isReady ? 'Ready by' : inside && w !== current ? dayTitle(d.day) : undefined}
                  data-vacation={off ? '' : undefined}
                  data-mark={isExam ? 'exam' : isReady ? 'ready' : undefined}
                  data-day={d.day}
                  // Out of the tab order while its week is scrolled away.
                  tabIndex={w === shown ? 0 : -1}
                  className={cn('group flex flex-col items-center gap-1.5 rounded-lg focus-visible:outline-none', inside ? 'w-[38px]' : 'w-[30px] lg:w-8')}
                >
                  <span
                    className={cn(
                      'flex rounded-full outline-2 outline-offset-2 outline-pick group-focus-visible:outline',
                      on && 'outline',
                    )}
                  >
                    {inside ? (
                      // The cover look: a 38px circle with the day inside it.
                      <span className="flex" {...(d.isToday && d.state === 'studied' ? revealProps(reveal) : {})}>
                      <span
                        className={cn(
                          'box-border flex h-[38px] w-[38px] items-center justify-center rounded-full text-[13px] font-semibold tabular-nums transition-colors',
                          d.state === 'studied' || isExam
                            ? 'bg-tint text-white'
                            : cn(
                                'border-[1.5px] group-hover:border-foreground',
                                off && 'border-dashed',
                                d.state === 'today' ? 'border-2 border-foreground' : isReady ? 'border-2 border-tint text-tint' : off ? 'border-foreground/60' : 'border-border',
                              ),
                        )}
                      >
                        {d.state === 'studied'
                          ? <Check className="done-mark h-[18px] w-[18px]" strokeWidth={3} aria-hidden="true" />
                          : isExam
                            ? <PencilLine className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                            : isReady
                              ? <Flag className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
                              : w === current ? d.letter : date.getDate()}
                      </span>
                      </span>
                    ) : d.state === 'studied' ? (
                      <span className="flex" {...(d.isToday ? revealProps(reveal) : {})}>
                        <CheckMark className="done-mark h-[30px] w-[30px] text-tint lg:h-8 lg:w-8" strokeWidth={3} />
                      </span>
                    ) : isExam ? (
                      <span className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-tint text-white lg:h-8 lg:w-8">
                        <PencilLine className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                      </span>
                    ) : isReady ? (
                      <span className="box-border flex h-[30px] w-[30px] items-center justify-center rounded-full border-2 border-tint text-tint lg:h-8 lg:w-8">
                        <Flag className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
                      </span>
                    ) : (
                      <span
                        className={cn(
                          'box-border h-[30px] w-[30px] rounded-full border-2 transition-colors group-hover:border-foreground lg:h-8 lg:w-8',
                          off && 'border-dashed',
                          d.state === 'today' ? 'border-tint' : off ? 'border-foreground/60' : 'border-border',
                        )}
                      />
                    )}
                  </span>
                  {/* Inside the circle in the cover look, where the day's name is its title. */}
                  {!inside && (
                    <span className={cn('whitespace-nowrap text-[13px] tabular-nums', (d.isToday || on || isExam || isReady) && 'font-bold')}>{label}</span>
                  )}
                </button>
              )
            })}
          </div>
        ))}
      </div>
      {weeks.length > 1 && (
        <div className="hidden h-11 items-center lg:flex">
          <WeekStep label="Earlier week" disabled={shown <= 0} onClick={() => go(shown - 1)}>
            <ChevronLeft className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
          </WeekStep>
          <WeekStep label="Later week" disabled={shown >= weeks.length - 1} onClick={() => go(shown + 1)}>
            <ChevronRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
          </WeekStep>
        </div>
      )}
    </div>
  )
}

function WeekStep({ label, disabled, onClick, children }: { label: string; disabled: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      data-sound="none"
      className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-30 disabled:hover:bg-transparent"
    >
      {children}
    </button>
  )
}

// ── The syllabus bar ─────────────────────────────────────────────────────────

/**
 * The one bar the syllabus percentage is drawn as, in the text colour. `plan`
 * is today's study plan's share of it, the one part in the exam's colour (the
 * tint): outlined for what is still to do, filled as it is done. Without a
 * plan, `gain` (today's movement, in points) is drawn as a raised end.
 */
export function SyllabusBar({
  pct,
  gain = 0,
  plan = null,
  thick = false,
  className,
}: {
  pct: number
  gain?: number
  plan?: PlanShare | null
  thick?: boolean
  className?: string
}) {
  const done = plan ? Math.max(0, Math.min(plan.done, pct)) : 0
  const left = plan ? Math.max(0, Math.min(plan.left, 100 - pct)) : 0
  const raised = plan ? 0 : Math.max(0, Math.min(gain, pct))
  const base = pct - raised - done
  const planWidth = done + left
  return (
    <span aria-hidden="true" className={cn('relative block rounded-full bg-border', thick ? 'h-2.5' : 'h-2', className)}>
      <span
        className={cn('bar-fill absolute inset-y-0 left-0 bg-foreground', raised > 0 || planWidth > 0 ? 'rounded-l-full' : 'rounded-full')}
        style={{ width: `${base}%` }}
      />
      {raised > 0 && (
        <span
          className="absolute -inset-y-[3px] rounded-r bg-foreground transition-[width] duration-150 ease-out"
          style={{ left: `calc(${base}% + ${base > 0 ? 2 : 0}px)`, width: `${raised}%`, minWidth: 4 }}
        />
      )}
      {planWidth > 0 && (
        <span
          data-testid="syllabus-bar-plan"
          className="absolute -inset-y-[3px] overflow-hidden rounded border-[1.5px] border-tint"
          style={{ left: `calc(${base}% + ${base > 0 ? 2 : 0}px)`, width: `${planWidth}%`, minWidth: 8 }}
        >
          {done > 0 && (
            <span className="absolute inset-y-0 left-0 bg-tint" style={{ width: `${(done / planWidth) * 100}%` }} />
          )}
        </span>
      )}
    </span>
  )
}

/** "▲ 2": today's movement, up. A fall is shown by the bar alone. */
export function GainMark({ gain, className }: { gain: number; className?: string }) {
  if (gain <= 0) return null
  return (
    <span className={cn('flex items-center gap-[3px] font-bold tabular-nums', className)}>
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-2.5 w-2.5 fill-current"><path d="M12 4l9 15H3z" /></svg>
      {gain}
    </span>
  )
}

// ── Tiles ────────────────────────────────────────────────────────────────────

const TILE = cn(TODAY_TILE, TODAY_TILE_PRESSABLE, 'flex min-w-0 flex-col gap-2 px-4 py-3.5 text-left')

function TileHead({ children, aside }: { children: ReactNode; aside?: ReactNode }) {
  return (
    <span className="flex items-center justify-between text-sm">
      {children}
      {aside ?? <ChevronRight className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />}
    </span>
  )
}

export function SyllabusTile({
  onOpen, pct, gain, plan,
}: {
  /** Opens the syllabus overlay. */
  onOpen: () => void
  pct: number
  gain: number
  plan?: PlanShare | null
}) {
  const label = [
    `Syllabus: ${pct > 0 ? `${pct}% covered` : 'nothing covered yet'}`,
    gain > 0 ? `up ${gain} today` : null,
  ].filter(Boolean).join(', ')
  return (
    <button type="button" onClick={onOpen} aria-haspopup="dialog" aria-label={label} data-testid="today-syllabus" className={TILE}>
      <TileHead>Syllabus</TileHead>
      <span className="flex items-baseline gap-2">
        <span className="text-2xl font-bold leading-none tabular-nums"><AnimatedNumber value={pct} />%</span>
        <GainMark gain={gain} className="text-sm" />
      </span>
      <span className="flex h-4 items-center">
        <SyllabusBar pct={pct} gain={gain} plan={plan} className="flex-1" />
      </span>
    </button>
  )
}

export function AnalyticsTile({
  onOpen, accuracyPct, days, peek,
}: {
  /** Opens the Analytics overlay. */
  onOpen: () => void
  /** Accuracy over the span; null with no answers in it. */
  accuracyPct: number | null
  /** The span the figure covers, in days. */
  days: number
  /** The figure and the answers as dots, drawn once the answers are read. */
  peek?: ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      aria-label={accuracyPct !== null ? `Quiz Analysis: ${accuracyPct}% accuracy over ${days} days` : 'Quiz Analysis: no answers yet'}
      data-testid="today-analytics"
      className={TILE}
    >
      <TileHead>Quiz Analysis</TileHead>
      {peek ?? (
        <>
          <span className="text-2xl font-bold leading-none">–</span>
          <span aria-hidden="true" className="flex h-4 items-end"><span className="h-0.5 flex-1 bg-border" /></span>
        </>
      )}
    </button>
  )
}

/** Analytics for a reader without Pro: a lock and the Pro tag in place of the figure. */
export function AnalyticsLockedTile({ to }: { to: string }) {
  return (
    <Link to={to} aria-label="Quiz Analysis, a Pro feature" data-testid="today-analytics" className={cn(TILE, TODAY_LOCKED_EDGE)}>
      <TileHead aside={<ProBadge />}>Quiz Analysis</TileHead>
      <Lock className="h-6 w-6" aria-hidden="true" />
      <span aria-hidden="true" className="flex h-4 items-end gap-[3px]">
        {[6, 9, 7, 11, 10, 14, 16, 12, 8, 11].map((h, i) => (
          <span key={i} className="flex-1 rounded-sm bg-border" style={{ height: h }} />
        ))}
      </span>
    </Link>
  )
}

/** The free plan's one upsell: "Pace my plan to Jan 14" (R15). */
export function PaceMyPlanRow({ to, dateLabel, className }: { to: string; dateLabel: string | null; className?: string }) {
  return (
    <Link
      to={to}
      data-testid="today-pace"
      className={cn(
        'flex h-[52px] items-center gap-3 rounded-2xl border-[1.5px] border-dashed border-border px-5 text-[15px] font-medium',
        'transition-colors hover:border-foreground active:border-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        className,
      )}
    >
      <Lock className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
      <span className="min-w-0 flex-1 truncate">{dateLabel ? `Pace my plan to ${dateLabel}` : 'Pace my plan to my exam date'}</span>
      <ProBadge />
    </Link>
  )
}

/** Quiz history for a reader without Pro: one row to Upgrade, opened on it. */
export function QuizHistoryLockedRow({ to, className }: { to: string; className?: string }) {
  return (
    <Link
      to={to}
      aria-label="Quiz history, a Pro feature"
      data-testid="today-quiz-history"
      className={cn(
        'flex items-center gap-3 px-5 font-medium',
        TODAY_COVER ? 'h-[60px] text-[17px]' : 'h-[52px] text-[15px]',
        TODAY_ROW,
        TODAY_TILE_PRESSABLE,
        !TODAY_COVER && 'border-dashed',
        className,
      )}
    >
      <Lock className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
      <span className="min-w-0 flex-1 truncate">Quiz history</span>
      <ProBadge />
    </Link>
  )
}

/**
 * Analytics for a reader without Pro, on a wide screen: the panel's two cards
 * as a Pro reader sees them, their figures greyed and locked, the whole a link
 * to Upgrade.
 */
export function AnalyticsLockedPanel({ to }: { to: string }) {
  return (
    <Link
      to={to}
      aria-label="Quiz Analysis, a Pro feature"
      data-testid="today-analytics"
      className="group flex flex-col gap-4 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <span className="flex items-center gap-2 text-xl font-bold">
        Analytics
        <ProBadge />
        <ChevronRight className="ml-auto h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
      </span>
      <span className="grid gap-3 xl:grid-cols-2">
        <span className={cn(TODAY_TILE, TODAY_TILE_PRESSABLE, TODAY_LOCKED_EDGE, 'flex flex-col gap-3 p-5')}>
          <span className="text-sm font-semibold">Accuracy</span>
          <span className="flex items-center gap-2.5">
            <Lock className="h-6 w-6" aria-hidden="true" />
            <span className="h-7 w-16 rounded-md bg-border" aria-hidden="true" />
          </span>
          <span aria-hidden="true" className="flex h-16 items-end gap-[3px]">
            {[18, 26, 22, 34, 30, 40, 46, 36, 28, 38, 44, 52, 48, 56].map((h, i) => (
              <span key={i} className="flex-1 rounded-sm bg-border" style={{ height: h }} />
            ))}
          </span>
        </span>
        <span className={cn(TODAY_TILE, TODAY_TILE_PRESSABLE, TODAY_LOCKED_EDGE, 'flex flex-col gap-3 p-5')}>
          <span className="text-sm font-semibold">Priority study area</span>
          <span className="text-[15px] leading-normal">The topic costing you the most marks, and questions to practice on it.</span>
          <span aria-hidden="true" className="flex flex-col gap-2.5">
            {[100, 72, 54].map(w => (
              <span key={w} className="h-2.5 rounded-[5px] bg-border" style={{ width: `${w}%` }} />
            ))}
          </span>
        </span>
      </span>
    </Link>
  )
}

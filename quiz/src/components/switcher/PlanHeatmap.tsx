// The study plan as a heatmap, a square a day: weeks are columns, and a day is
// darker the more concepts it holds. It draws itself (hooks/usePlanSweep.ts):
// the days after the ready date are there from the start, then the sweep walks
// back from the ready date to today, each day filling in with the concepts the
// plan gives it. Drawn once, for the plan a reader generates (PlanForming.tsx)
// and for the one the study plan's offer shows them first (StudyPlanOffer.tsx).

import { useMemo, type KeyboardEvent, type ReactNode, type Ref } from 'react'
import type { PlanSweep } from '@/hooks/usePlanSweep'
import { dayLabel, peakDailyLoad, summarizeFormingDays, type PlanFormingDay } from '@/lib/planForming'
import { cn } from '@/lib/utils'

function conceptsLine(names: string[]): string {
  if (names.length === 0) return ''
  if (names.length <= 2) return names.join(', ')
  return `${names.slice(0, 2).join(', ')} and ${names.length - 2} more`
}

/** How full a day's square is, by its load against the busiest day. */
function loadLook(count: number, peak: number): string {
  if (count === 0) return 'bg-border'
  const share = peak > 0 ? count / peak : 1
  if (share <= 1 / 3) return 'bg-level-1'
  if (share <= 2 / 3) return 'bg-level-2'
  return 'bg-foreground'
}

/** The day the sweep is on and its concepts, then what the plan came to. */
export function PlanSweepStatus({ sweep: { days, readyIdx, index, done } }: { sweep: PlanSweep }) {
  const summary = useMemo(() => summarizeFormingDays(days), [days])
  const current = days[index]
  const readyDay = days[readyIdx]
  return (
    <div className="flex min-h-[52px] flex-col gap-0.5" aria-live="polite">
      {done ? (
        <>
          <span className="text-lg font-bold">
            {summary.concepts} {summary.concepts === 1 ? 'concept' : 'concepts'} over {summary.studyDays} {summary.studyDays === 1 ? 'day' : 'days'}
          </span>
          {readyDay && <span className="text-sm">Ready by {dayLabel(readyDay.date)}</span>}
        </>
      ) : current && (
        <>
          <span className="text-lg font-bold tabular-nums">
            {current.isReadyDay ? `Ready date · ${dayLabel(current.date)}` : current.isToday ? 'Today' : dayLabel(current.date)}
          </span>
          <span className="truncate text-sm">{conceptsLine(current.concepts)}</span>
        </>
      )}
    </div>
  )
}

/** The squares. With `cell`, each one is wrapped in it once the plan is drawn; without, it stays a picture. */
export function PlanGrid({ sweep: { days, readyIdx, index, done }, cell, ringed, dimmed, onKeyDown, gridRef }: {
  sweep: PlanSweep
  cell?: (day: PlanFormingDay, at: number, mark: ReactNode) => ReactNode
  /** A day ringed once the plan is drawn, besides today and the ready date. */
  ringed?: number
  dimmed?: (day: PlanFormingDay) => boolean
  onKeyDown?: (e: KeyboardEvent) => void
  gridRef?: Ref<HTMLDivElement>
}) {
  const peak = useMemo(() => peakDailyLoad(days), [days])
  const readyDay = days[readyIdx]
  // Weeks as columns, Monday at the top, the way the week row reads.
  const lead = days.length > 0 ? (new Date(`${days[0].date}T12:00:00`).getDay() + 6) % 7 : 0
  const cells: (PlanFormingDay | null)[] = [...Array<null>(lead).fill(null), ...days]
  const weeks = Math.max(1, Math.ceil(cells.length / 7))
  return (
    <div
      ref={gridRef}
      role={done && cell ? 'group' : 'img'}
      aria-label={`The plan from today to ${readyDay ? dayLabel(readyDay.date) : 'the ready date'}`}
      onKeyDown={done ? onKeyDown : undefined}
      data-testid="plan-grid"
      className="mx-auto grid w-full"
      style={{
        gridTemplateColumns: `repeat(${weeks}, minmax(0, 1fr))`,
        gridTemplateRows: 'repeat(7, auto)',
        gridAutoFlow: 'column',
        gap: weeks > 26 ? 2 : 3,
        maxWidth: weeks * 24,
      }}
    >
      {cells.map((day, i) => {
        if (!day) return <span key={`pad-${i}`} aria-hidden="true" />
        const at = i - lead
        const reached = at > readyIdx || at >= index
        const mark = (
          <span
            key={day.date}
            aria-hidden="true"
            className={cn(
              'block aspect-square transition-[background-color,transform,opacity] duration-200',
              // The exam date is the one round mark: where the plan is headed.
              day.isExamDay
                ? 'scale-75 rounded-full bg-foreground'
                : cn('rounded-[3px]', reached ? loadLook(day.concepts.length, peak) : 'border-[1.5px] border-border'),
              (day.isReadyDay || (done && (day.isToday || at === ringed)) || (!done && at === index)) && 'ring-2 ring-foreground ring-offset-1 ring-offset-ground',
              !done && at === index && 'scale-110',
              done && dimmed?.(day) && 'opacity-25',
            )}
          />
        )
        return done && cell ? cell(day, at, mark) : mark
      })}
    </div>
  )
}

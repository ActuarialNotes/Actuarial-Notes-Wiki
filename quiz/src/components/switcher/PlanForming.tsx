// The study plan forming, the last screen of Add an exam for a reader with a
// plan (Pro). The plan is laid out as a calendar from today to the exam date;
// the days after the ready date are there from the start, and the sweep then
// walks back from the ready date to today, each day filling in with the
// concepts the plan gives it. The pace is lib/planForming.ts.

import { useEffect, useMemo, useRef, useState } from 'react'
import { ExamLogo } from '@/components/ExamLogo'
import { Button } from '@/components/ui/button'
import {
  buildFormingTimeline, buildPlanFormingDays, formingIndexAt, peakDailyLoad, summarizeFormingDays,
  type PlanFormingDay,
} from '@/lib/planForming'
import { playSound } from '@/lib/soundEngine'
import type { StudyPlan } from '@/lib/studyPlan'
import { cn } from '@/lib/utils'

function dayLabel(iso: string): string {
  return new Date(`${iso}T12:00:00`).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })
}

function conceptsLine(names: string[]): string {
  if (names.length === 0) return ''
  if (names.length <= 2) return names.join(', ')
  return `${names.slice(0, 2).join(', ')} and ${names.length - 2} more`
}

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
}

/** How full a day's square is, by its load against the busiest day. */
function loadLook(count: number, peak: number): string {
  if (count === 0) return 'bg-border'
  const share = peak > 0 ? count / peak : 1
  if (share <= 1 / 3) return 'bg-level-1'
  if (share <= 2 / 3) return 'bg-level-2'
  return 'bg-foreground'
}

export function PlanForming({
  plan, examDate, examKey, examName, onDone, onStay, doneLabel = 'Done', onVacation,
}: {
  plan: StudyPlan
  examDate: string | null
  examKey: string
  examName: string
  onDone: () => void
  /** Leaves the reader on the page the exam was added from. */
  onStay?: () => void
  doneLabel?: string
  /** Once the plan is drawn, a second way on: the days off it should keep free. */
  onVacation?: () => void
}) {
  const days = useMemo(() => buildPlanFormingDays({ plan, examDate }), [plan, examDate])
  const readyIdx = useMemo(() => {
    const i = days.findIndex(d => d.isReadyDay)
    return i >= 0 ? i : days.length - 1
  }, [days])
  const timeline = useMemo(() => buildFormingTimeline(days.slice(0, readyIdx + 1)), [days, readyIdx])
  const peak = useMemo(() => peakDailyLoad(days), [days])
  const summary = useMemo(() => summarizeFormingDays(days), [days])

  // The sweep's position: an index into `days`, from the ready date down to 0 (today).
  const [index, setIndex] = useState(() => (prefersReducedMotion() ? 0 : readyIdx))
  const [done, setDone] = useState(() => prefersReducedMotion() || timeline.durationMs === 0)
  const frame = useRef(0)

  useEffect(() => {
    if (done) return
    const start = performance.now()
    const step = (now: number) => {
      const elapsed = now - start
      setIndex(formingIndexAt(timeline, elapsed))
      if (elapsed >= timeline.durationMs) {
        setDone(true)
        return
      }
      frame.current = requestAnimationFrame(step)
    }
    frame.current = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame.current)
  }, [done, timeline])

  // The pencil: a stroke for each day the sweep fills with concepts, and the
  // fifth when the plan is drawn (docs/sound-design.md, "The plan forming").
  // Skipping lands it at once.
  const stroked = useRef(index)
  useEffect(() => {
    if (done || index === stroked.current) return
    stroked.current = index
    if ((days[index]?.concepts.length ?? 0) > 0) playSound('planStroke')
  }, [index, done, days])
  useEffect(() => {
    if (done) playSound('planForm')
  }, [done])

  function skip() {
    cancelAnimationFrame(frame.current)
    setIndex(0)
    setDone(true)
  }

  // Weeks as columns, Monday at the top, the way the week row reads.
  const lead = days.length > 0 ? (new Date(`${days[0].date}T12:00:00`).getDay() + 6) % 7 : 0
  const cells: (PlanFormingDay | null)[] = [...Array<null>(lead).fill(null), ...days]
  const weeks = Math.max(1, Math.ceil(cells.length / 7))

  const current = days[index]
  const readyDay = days[readyIdx]

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-[22px]" data-testid="plan-forming">
      <div className="flex items-center gap-3">
        <ExamLogo examKey={examKey} size="md" />
        <span className="truncate text-[17px] font-semibold">{examName}</span>
      </div>

      <h2 className="text-display font-bold leading-tight tracking-tight">Your study plan</h2>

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

      <div
        role="img"
        aria-label={`The plan from today to ${readyDay ? dayLabel(readyDay.date) : 'the ready date'}`}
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
          return (
            <span
              key={day.date}
              aria-hidden="true"
              className={cn(
                'aspect-square transition-[background-color,transform] duration-200',
                // The exam date is the one round mark: where the plan is headed.
                day.isExamDay
                  ? 'scale-75 rounded-full bg-foreground'
                  : cn('rounded-[3px]', reached ? loadLook(day.concepts.length, peak) : 'border-[1.5px] border-border'),
                (day.isReadyDay || (done && day.isToday) || (!done && at === index)) && 'ring-2 ring-foreground ring-offset-1 ring-offset-ground',
                !done && at === index && 'scale-110',
              )}
            />
          )
        })}
      </div>

      <div className="mt-auto flex shrink-0 flex-col gap-2">
        {done && onVacation && (
          <Button size="main" variant="edge" className="w-full" onClick={onVacation} data-testid="plan-forming-vacation">
            Add study vacation
          </Button>
        )}
        {done
          ? <Button size="main" className="w-full" onClick={onDone}>{doneLabel}</Button>
          : <Button size="main" variant="edge" className="w-full" onClick={skip}>Skip</Button>}
        {done && onStay && (
          <Button size="main" variant="edge" className="w-full" onClick={onStay}>Stay here</Button>
        )}
      </div>
    </div>
  )
}

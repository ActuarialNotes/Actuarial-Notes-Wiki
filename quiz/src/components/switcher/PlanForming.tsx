// The study plan forming, the last screen of Add an exam for a reader with a
// plan (Pro). The plan is laid out as a calendar from today to the exam date;
// the days after the ready date are there from the start, and the sweep then
// walks back from the ready date to today, each day filling in with the
// concepts the plan gives it. The pace is lib/planForming.ts.
//
// Once drawn it is the **plan calendar**: a day pressed lists its concepts under
// the grid, and a concept opens in the reader with the days that hold it left
// lit. Your plan opens the same screen already drawn (`settled`).

import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { ExamLogo } from '@/components/ExamLogo'
import { Button } from '@/components/ui/button'
import { PopupFoot } from '@/components/ui/Popup'
import { useConceptPopup } from '@/hooks/useConceptPopup'
import {
  buildFormingTimeline, buildPlanFormingDays, calendarKeyMove, formingIndexAt, peakDailyLoad, planDayKinds, summarizeFormingDays,
  type PlanFormingDay,
} from '@/lib/planForming'
import { playSound } from '@/lib/soundEngine'
import type { StudyPlan } from '@/lib/studyPlan'
import { vacationTester } from '@/lib/studyVacation'
import { dayNote } from '@/lib/todaySession'
import { cn } from '@/lib/utils'
import type { WikiEntryRef } from '@/lib/wikiRoutes'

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
  plan, examDate, examKey, examName, onDone, onStay, doneLabel = 'Done', onVacation, settled = false, conceptRefs,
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
  /** Show the plan as drawn, with no sweep and no sound: the plan calendar reopened. */
  settled?: boolean
  /** Every concept on the syllabus, for the reader's "entire syllabus" walk. */
  conceptRefs: WikiEntryRef[]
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
  const [index, setIndex] = useState(() => (settled || prefersReducedMotion() ? 0 : readyIdx))
  const [done, setDone] = useState(() => settled || prefersReducedMotion() || timeline.durationMs === 0)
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
    if (done && !settled) playSound('planForm')
  }, [done, settled])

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

  // ── The day picked ──────────────────────────────────────────────────────
  const [pickedIdx, setPicked] = useState(0)
  const picked = Math.min(pickedIdx, days.length - 1)
  const grid = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLDivElement>(null)

  const openDashboard = useConceptPopup(s => s.openDashboard)
  /** The concept the reader is open on, lower-cased. */
  const reading = useConceptPopup(s => (s.open ? (s.list[s.index]?.name.toLowerCase() ?? null) : null))

  function openConcept(day: PlanFormingDay, at: number) {
    const walk = day.concepts.map(name => ({ kind: 'concept' as const, name }))
    openDashboard(conceptRefs, walk, 'study-plan', at, { studyPlanLabel: day.isToday ? 'Today' : dayLabel(day.date) })
  }

  function onGridKey(e: KeyboardEvent) {
    // With a concept open the arrows walk the reader.
    if (reading !== null) return
    const to = calendarKeyMove(e.key, picked, days.length)
    if (to === null) return
    e.preventDefault()
    setPicked(to)
    grid.current?.querySelector<HTMLElement>(`[data-plan-day="${days[to].date}"]`)?.focus()
  }

  // The reader takes the lower half of the screen once it has slid up: keep
  // the concept being read in the half that is left.
  useEffect(() => {
    if (!reading || !done) return
    const place = () => list.current?.querySelector('[aria-current="true"]')
      ?.scrollIntoView({ block: 'center', behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
    const ids = [120, 600].map(ms => window.setTimeout(place, ms))
    return () => ids.forEach(id => window.clearTimeout(id))
  }, [reading, done])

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
        ref={grid}
        role={done ? 'group' : 'img'}
        aria-label={`The plan from today to ${readyDay ? dayLabel(readyDay.date) : 'the ready date'}`}
        onKeyDown={done ? onGridKey : undefined}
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
                (day.isReadyDay || (done && (day.isToday || at === picked)) || (!done && at === index)) && 'ring-2 ring-foreground ring-offset-1 ring-offset-ground',
                !done && at === index && 'scale-110',
                // Reading a concept: the days that don't hold it step back.
                done && reading && !day.concepts.some(c => c.toLowerCase() === reading) && 'opacity-25',
              )}
            />
          )
          if (!done) return mark
          return (
            <button
              key={day.date}
              type="button"
              data-plan-day={day.date}
              data-sound="dayPick"
              aria-pressed={at === picked}
              aria-label={dayName(day)}
              title={dayName(day)}
              // One stop in the tab order; the arrows move within the grid.
              tabIndex={at === picked ? 0 : -1}
              onClick={() => setPicked(at)}
              className={cn(
                'relative rounded-[3px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-ground',
                // The day picked is ringed and raised; today and the ready date are ringed alone.
                at === picked ? 'z-10 scale-[1.35]' : 'hover:scale-110',
              )}
            >
              {mark}
            </button>
          )
        })}
      </div>

      {done && days[picked] && (
        <div ref={list}>
          <PickedDay
            plan={plan}
            day={days[picked]}
            today={days[0].date}
            examName={examName}
            reading={reading}
            onConcept={at => openConcept(days[picked], at)}
            onPrevious={picked > 0 ? () => setPicked(picked - 1) : undefined}
            onNext={picked < days.length - 1 ? () => setPicked(picked + 1) : undefined}
          />
        </div>
      )}

      {/* The reader open leaves half a screen: the list keeps it, not the buttons. */}
      <PopupFoot className={cn(done && reading && 'hidden')}>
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
      </PopupFoot>
    </div>
  )
}

/** A day of the calendar in words: "Tue, Mar 30, ready date, 2 concepts". */
function dayName(day: PlanFormingDay): string {
  const n = day.concepts.length
  return [
    dayLabel(day.date),
    day.isToday && 'today',
    day.isReadyDay && 'ready date',
    day.isExamDay && 'exam date',
    n > 0 && `${n} ${n === 1 ? 'concept' : 'concepts'}`,
  ].filter(Boolean).join(', ')
}

/** The day picked on the calendar: its date between two arrows, and its concepts, each opening in the reader. */
function PickedDay({
  plan, day, today, examName, reading, onConcept, onPrevious, onNext,
}: {
  plan: StudyPlan
  day: PlanFormingDay
  today: string
  examName: string
  reading: string | null
  onConcept: (at: number) => void
  onPrevious?: () => void
  onNext?: () => void
}) {
  const kinds = useMemo(() => planDayKinds(plan, day.date), [plan, day.date])
  const tag = day.isExamDay ? 'Exam date' : day.isReadyDay ? 'Ready date' : null
  return (
    <section aria-label={day.isToday ? 'Today' : dayLabel(day.date)} data-testid="plan-day" className="flex flex-col gap-1">
      <div className="flex items-center gap-1">
        <h3 aria-live="polite" className="min-w-0 flex-1 text-[17px] font-bold">
          {day.isToday ? 'Today' : dayLabel(day.date)}{tag && ` · ${tag}`}
        </h3>
        <DayStep label="Previous day" onClick={onPrevious}><ChevronLeft className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" /></DayStep>
        <DayStep label="Next day" onClick={onNext}><ChevronRight className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" /></DayStep>
      </div>
      {day.concepts.length > 0 ? (
        <ul className="flex flex-col">
          {day.concepts.map((name, at) => {
            const current = reading === name.toLowerCase()
            const kind = kinds.get(name.toLowerCase())
            return (
              <li key={name}>
                <button
                  type="button"
                  onClick={() => onConcept(at)}
                  aria-current={current || undefined}
                  className={cn(
                    '-mx-3 flex min-h-[46px] w-[calc(100%+1.5rem)] items-center gap-3 rounded-xl px-3 py-2 text-left text-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring',
                    current ? 'bg-foreground font-semibold text-ground' : 'hover:bg-foreground/10',
                  )}
                >
                  <span className="min-w-0 flex-1">{name}</span>
                  {kind && <span className="shrink-0 text-sm">{kind === 'learn' ? 'Learn' : 'Review'}</span>}
                  <ChevronRight className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                </button>
              </li>
            )
          })}
        </ul>
      ) : !day.isExamDay && (
        <p className="text-base">
          {dayNote(day.date, today, { answered: 0, correct: 0 }, examName, true, vacationTester(plan.config)(day.date))}
        </p>
      )}
    </section>
  )
}

function DayStep({ label, onClick, children }: { label: string; onClick?: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={!onClick}
      onClick={onClick}
      data-sound="dayPick"
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-30 disabled:hover:bg-transparent"
    >
      {children}
    </button>
  )
}

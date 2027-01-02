// The study plan forming, the last screen of Add an exam for a reader with a
// plan (Pro). The sweep and the grid are PlanHeatmap.tsx, which the study
// plan's offer plays as well (StudyPlanOffer.tsx).
//
// Once drawn it is the **plan calendar**: a day pressed lists its concepts under
// the grid, and a concept opens in the reader with the days that hold it left
// lit. Your plan opens the same screen already drawn (`settled`).

import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { ExamLogo } from '@/components/ExamLogo'
import { PlanGrid, PlanSweepStatus } from '@/components/switcher/PlanHeatmap'
import { Button } from '@/components/ui/button'
import { PopupFoot } from '@/components/ui/Popup'
import { useConceptPopup } from '@/hooks/useConceptPopup'
import { usePlanSweep } from '@/hooks/usePlanSweep'
import { calendarKeyMove, dayLabel, planDayKinds, type PlanFormingDay } from '@/lib/planForming'
import type { StudyPlan } from '@/lib/studyPlan'
import { vacationTester } from '@/lib/studyVacation'
import { dayNote } from '@/lib/todaySession'
import { cn } from '@/lib/utils'
import { motionAllowed } from '@/lib/viewTransition'
import type { WikiEntryRef } from '@/lib/wikiRoutes'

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
  const sweep = usePlanSweep(plan, examDate, settled)
  const { days, done, skip } = sweep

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
      ?.scrollIntoView({ block: 'center', behavior: motionAllowed() ? 'smooth' : 'auto' })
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

      <PlanSweepStatus sweep={sweep} />

      <PlanGrid
        sweep={sweep}
        gridRef={grid}
        onKeyDown={onGridKey}
        ringed={picked}
        // Reading a concept: the days that don't hold it step back.
        dimmed={day => reading !== null && !day.concepts.some(c => c.toLowerCase() === reading)}
        cell={(day, at, mark) => (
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
        )}
      />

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

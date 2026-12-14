// Study vacation: the days the plan keeps free (lib/studyVacation.ts). A
// weekday every week, and any dates on a calendar from today to the exam,
// tapped on and off. Done saves both; the plan is built again without them.

import { useId, useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Popup, PopupTitle } from '@/components/ui/Popup'
import { RestAdvice } from '@/components/today/RestAdvice'
import { WEEKDAY_LABELS, addMonths, compareMonths, monthGrid, monthLabel, monthOf } from '@/lib/monthCalendar'
import {
  WEEKDAYS_MONDAY_FIRST,
  breakOutlastsLevel1,
  formatRun,
  longestBreak,
  toggleRestWeekday,
  toggleVacationDay,
  upcomingVacationDays,
  vacationRuns,
  vacationTester,
  weekdayName,
  weekdayOf,
  type VacationConfig,
} from '@/lib/studyVacation'
import { DECAY_DAYS_LEVEL1 } from '@/lib/mastery'
import { cn } from '@/lib/utils'

const FOCUS = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-ground'

export function VacationSheet({
  config,
  today,
  lastDay,
  onSave,
  onClose,
  layer,
}: {
  config: VacationConfig
  today: string
  /** The last day the calendar reaches: the exam date, or a year out with none. */
  lastDay: string | null
  onSave: (next: { vacationDays: string[]; restWeekdays: number[] }) => void
  onClose: () => void
  /** The overlay's stacking layer, for a sheet opened over another popup. */
  layer?: string
}) {
  const titleId = useId()
  const [weekdays, setWeekdays] = useState<number[]>(() => [...(config.restWeekdays ?? [])])
  // A past date has done its work: it is dropped when the sheet saves.
  const [days, setDays] = useState<string[]>(() => upcomingVacationDays(config.vacationDays ?? [], today))
  const [changed, setChanged] = useState(false)

  const end = lastDay && lastDay > today ? lastDay : null
  const isVacation = useMemo(() => vacationTester({ vacationDays: days, restWeekdays: weekdays }), [days, weekdays])
  const longest = useMemo(
    () => (end ? longestBreak(isVacation, today, end) : null),
    [isVacation, today, end],
  )
  const runs = vacationRuns(days.filter(d => !end || d < end))

  const save = () => {
    if (changed) onSave({ vacationDays: days, restWeekdays: weekdays })
    onClose()
  }

  return (
    <Popup onClose={save} labelledBy={titleId} layer={layer}>
      <div className="flex flex-col gap-1">
        <PopupTitle id={titleId}>Study vacation</PopupTitle>
        <p className="text-[15px] leading-snug">Days off from your plan. Nothing is scheduled on them, and the plan fits its reviews around them.</p>
      </div>

      <section className="flex flex-col gap-2" aria-label="Every week">
        <h3 className="text-[15px] font-bold">Every week</h3>
        <div className="flex justify-between gap-1" role="group" aria-label="Weekdays off">
          {WEEKDAYS_MONDAY_FIRST.map(n => {
            const on = weekdays.includes(n)
            return (
              <button
                key={n}
                type="button"
                aria-pressed={on}
                aria-label={`${weekdayName(n)}s off`}
                onClick={() => { setWeekdays(w => toggleRestWeekday(w, n)); setChanged(true) }}
                // Booking a day off is a sticky note pressed on the calendar;
                // taking it back is a plain press.
                data-sound={on ? undefined : 'dayOff'}
                data-testid={`vacation-weekday-${n}`}
                className={cn(
                  'flex h-10 min-w-0 flex-1 items-center justify-center rounded-full text-sm',
                  FOCUS,
                  on ? 'bg-foreground font-bold text-ground' : 'border-[1.5px] border-border font-semibold',
                )}
              >
                {weekdayName(n, true)}
              </button>
            )
          })}
        </div>
      </section>

      <section className="flex flex-col gap-2" aria-label="Dates">
        <h3 className="text-[15px] font-bold">Dates</h3>
        <VacationCalendar
          days={days}
          weekdays={weekdays}
          min={today}
          max={end}
          onToggle={day => { setDays(d => toggleVacationDay(d, day)); setChanged(true) }}
        />
        {runs.length > 0 && (
          <ul className="flex flex-wrap gap-1.5" aria-label="Dates off">
            {runs.map(run => (
              <li key={run.start}>
                <button
                  type="button"
                  onClick={() => {
                    setDays(d => d.filter(x => x < run.start || x > run.end))
                    setChanged(true)
                  }}
                  aria-label={`Remove ${formatRun(run)}`}
                  className={cn('flex h-9 items-center gap-1.5 rounded-full border-[1.5px] border-foreground pl-3.5 pr-2.5 text-sm font-semibold', FOCUS)}
                >
                  {formatRun(run)}
                  <X className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      {breakOutlastsLevel1(longest) && longest && (
        <p className="text-[15px] leading-snug" data-testid="vacation-long-break">
          {longest.days} days off in a row from {formatRun({ ...longest, days: 1 })}. Concepts at Level 1 fall back
          after {DECAY_DAYS_LEVEL1} days without practice, so expect some review when you return.
        </p>
      )}

      <RestAdvice />

      {/* Done stays on screen while the calendar scrolls, clear of a phone's browser toolbar. */}
      <div className="sticky -bottom-7 z-10 -mx-5 -mb-7 mt-auto bg-ground px-5 pb-[max(1.75rem,env(safe-area-inset-bottom))] pt-3 sm:-bottom-6 sm:-mx-6 sm:-mb-6 sm:px-6 sm:pb-6">
        <Button size="main" className="w-full" onClick={save} data-testid="vacation-done">
          Done
        </Button>
      </div>
    </Popup>
  )
}

/** A month at a time, any number of days on: a date off is filled, a weekly day off dashed. */
function VacationCalendar({
  days, weekdays, min, max, onToggle,
}: {
  days: readonly string[]
  weekdays: readonly number[]
  min: string
  max: string | null
  onToggle: (day: string) => void
}) {
  const [shown, setShown] = useState(() => monthOf(min))
  const atStart = compareMonths(shown, monthOf(min)) <= 0
  const atEnd = max !== null && compareMonths(shown, monthOf(max)) >= 0
  const on = new Set(days)

  return (
    <div className="select-none">
      <div className="flex items-center justify-between pb-1">
        <button
          type="button"
          onClick={() => setShown(m => addMonths(m, -1))}
          disabled={atStart}
          aria-label="Previous month"
          className={cn('flex h-9 w-9 items-center justify-center rounded-full hover:bg-foreground/10 disabled:opacity-30', FOCUS)}
        >
          <ChevronLeft className="h-4 w-4" strokeWidth={2.5} />
        </button>
        <p className="text-[15px] font-bold" aria-live="polite">{monthLabel(shown)}</p>
        <button
          type="button"
          onClick={() => setShown(m => addMonths(m, 1))}
          disabled={atEnd}
          aria-label="Next month"
          className={cn('flex h-9 w-9 items-center justify-center rounded-full hover:bg-foreground/10 disabled:opacity-30', FOCUS)}
        >
          <ChevronRight className="h-4 w-4" strokeWidth={2.5} />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1">
        {WEEKDAY_LABELS.map(label => (
          <div key={label} className="flex h-6 items-center justify-center text-[12px] font-semibold">{label}</div>
        ))}
        {monthGrid(shown).flat().map(cell => {
          if (!cell.inMonth) return <div key={cell.key} className="h-10" />
          const picked = on.has(cell.key)
          const weekly = weekdays.includes(weekdayOf(cell.key))
          const outside = cell.key < min || (max !== null && cell.key >= max)
          return (
            <button
              key={cell.key}
              type="button"
              onClick={() => onToggle(cell.key)}
              disabled={outside}
              aria-pressed={picked}
              data-sound={picked ? undefined : 'dayOff'}
              aria-label={`${new Date(`${cell.key}T12:00:00`).toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}${weekly ? ', off every week' : ''}`}
              data-day={cell.key}
              className={cn(
                'flex h-10 items-center justify-center rounded-full text-[15px] tabular-nums disabled:opacity-30',
                FOCUS,
                picked
                  ? 'bg-foreground font-bold text-ground'
                  : weekly
                    ? 'border-2 border-dashed border-foreground/60 font-semibold'
                    : 'font-medium hover:bg-foreground/10',
                cell.key === min && !picked && 'underline underline-offset-4',
              )}
            >
              {cell.day}
            </button>
          )
        })}
      </div>
    </div>
  )
}

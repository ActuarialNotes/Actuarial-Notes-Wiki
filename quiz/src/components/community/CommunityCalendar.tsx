// Community's **Calendar** tab (docs/community.md, "The calendar"): one
// calendar at a time — the reader's own, the groups they follow together, one
// group's, or every event — as a month, each day with an event marked, a day
// the reader is going on filled. Under it the month's events, or the day's
// once a day is tapped, and one row to put them on the reader's calendar.
// The logic is lib/community/calendarView.ts.

import { useMemo, useState, type ReactNode } from 'react'
import { CalendarPlus, ChevronLeft, ChevronRight } from 'lucide-react'
import { EventRow } from '@/components/community/CommunityRows'
import { eventColour } from '@/lib/community/screen'
import { ListPanel } from '@/components/ui/ListPanel'
import { OUTLINE_CARD } from '@/components/ui/OutlineCard'
import { RSVPS, type Follows } from '@/lib/community/calendar'
import {
  dayLabel,
  dayMark,
  eventsByDay,
  inRsvpFilter,
  eventsFromMonth,
  monthLabel,
  monthWeeks,
  nextEventMonth,
  openingMonth,
  replyTo,
  rsvpFilterOptions,
  shiftMonth,
  sourceEvents,
  sourceOptions,
  sourceParam,
  WEEKDAYS,
  type CalendarSource,
  type RsvpFilter,
} from '@/lib/community/calendarView'
import { downloadIcs } from '@/lib/community/downloadIcs'
import type { CommunityEvent, CommunityPlace } from '@/lib/community/places'
import { cn } from '@/lib/utils'

const REPLY_LABEL = Object.fromEntries(RSVPS.map(r => [r.value, r.label])) as Record<string, string>

export function CommunityCalendar({
  source,
  rsvp,
  follows,
  events,
  places,
  today,
  hostName,
  onSource,
  onRsvp,
  onOpenEvent,
  chipRow,
  mapFor,
}: {
  source: CalendarSource
  rsvp: RsvpFilter
  follows: Follows
  events: readonly CommunityEvent[]
  places: readonly CommunityPlace[]
  today: string
  hostName: (e: CommunityEvent) => string
  onSource: (value: string) => void
  onRsvp: (value: RsvpFilter) => void
  onOpenEvent: (id: string) => void
  /** The screen's chip row, so both filters look like every other on Community. */
  /**
   * The map for the events listed: a tile in the corner of the list's heading, or
   * grown above the list (null when none is in person).
   */
  mapFor?: (listed: readonly CommunityEvent[]) => { aside?: ReactNode; open?: ReactNode } | null
  chipRow: (props: { label: string; options: readonly { value: string; label: string; count?: number }[]; value: string; onChoose: (v: string) => void; testId: string }) => ReactNode
}) {
  const all = useMemo(() => sourceEvents(source, follows, events), [source, follows, events])
  const shown = useMemo(() => all.filter(e => inRsvpFilter(e, rsvp, follows)), [all, rsvp, follows])
  // The month opens where the calendar has something, and stays where the reader moved it.
  const [month, setMonth] = useState(() => openingMonth(shown, today))
  const [day, setDay] = useState<string | null>(null)
  const byDay = useMemo(() => eventsByDay(shown, month), [shown, month])
  const listed = day ? byDay.get(day) ?? [] : eventsFromMonth(shown, month)
  const nextMonth = nextEventMonth(shown, month, 1)
  const prevMonth = nextEventMonth(shown, month, -1)
  const map = mapFor?.(listed) ?? null
  const go = (m: string) => {
    setMonth(m)
    setDay(null)
  }

  const sourceName = sourceOptions(follows, places, source).find(o => o.value === sourceParam(source))?.label ?? 'Yours'
  const empty =
    source.kind === 'mine' && !all.length
      ? 'Reply to an event or follow a group, and it shows here.'
      : rsvp !== 'any' && !shown.length
        ? 'No event on this calendar has that reply.'
        : day
          ? 'Nothing on this day.'
          : 'Nothing this month or after.'

  return (
    <div className="flex flex-col gap-5" data-testid="community-calendar">
      {chipRow({ label: 'Calendar', options: sourceOptions(follows, places, source), value: sourceParam(source), onChoose: onSource, testId: 'community-calendar-source' })}
      {chipRow({ label: 'Your reply', options: rsvpFilterOptions(all, follows, rsvp), value: rsvp, onChoose: v => onRsvp(v as RsvpFilter), testId: 'community-calendar-rsvp' })}

      <section className={cn(OUTLINE_CARD, 'flex flex-col gap-3 p-4')} aria-label={`${sourceName}: ${monthLabel(month)}`}>
        <div className="flex items-center justify-between gap-2">
          <button type="button" onClick={() => go(shiftMonth(month, -1))} aria-label="Previous month" className={ARROW}>
            <ChevronLeft className="h-5 w-5" strokeWidth={2.5} aria-hidden />
          </button>
          <h2 className="text-[17px] font-bold" data-testid="community-calendar-month" aria-live="polite">
            {monthLabel(month)}
          </h2>
          <button type="button" onClick={() => go(shiftMonth(month, 1))} aria-label="Next month" className={ARROW}>
            <ChevronRight className="h-5 w-5" strokeWidth={2.5} aria-hidden />
          </button>
        </div>
        <table className="w-full table-fixed border-collapse" role="grid">
          <thead>
            <tr>
              {WEEKDAYS.map(w => (
                <th key={w.long} scope="col" abbr={w.long} className="pb-1 text-[13px] font-semibold">
                  {w.short}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {monthWeeks(month).map((week, i) => (
              <tr key={i}>
                {week.map((d, j) => (
                  <td key={d ?? `pad-${i}-${j}`} className="p-0.5 text-center">
                    {d && (
                      <DayCell
                        day={d}
                        today={d === today}
                        past={d < today}
                        selected={d === day}
                        count={byDay.get(d)?.length ?? 0}
                        mark={dayMark(byDay.get(d) ?? [], follows)}
                        onPick={() => setDay(day === d ? null : d)}
                      />
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <Legend />
      </section>

      <section className="flex flex-col gap-2" aria-label={day ? dayLabel(day) : monthLabel(month)}>
        <div className="flex items-end justify-between gap-3">
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <h2 className="text-[17px] font-bold">{day ? dayLabel(day) : `From ${monthLabel(month).split(' ')[0]}`}</h2>
            <p className="flex items-baseline gap-3 text-[15px] font-semibold tabular-nums">
              {listed.length} {listed.length === 1 ? 'event' : 'events'}
              {day && (
                <button type="button" onClick={() => setDay(null)} className="underline underline-offset-2">
                  From this month
                </button>
              )}
            </p>
          </div>
          {map?.aside}
        </div>
        {map?.open && <div className="mb-1">{map.open}</div>}
        {listed.length ? (
          <ListPanel>
            {listed.map(e => {
              const reply = replyTo(follows, e.id)
              return (
                <EventRow
                  key={e.id}
                  event={e}
                  km={null}
                  host={hostName(e)}
                  colour={eventColour(e, places)?.colour ?? null}
                  today={today}
                  reply={reply === 'none' ? null : REPLY_LABEL[reply]}
                  onOpen={() => onOpenEvent(e.id)}
                />
              )
            })}
            <button
              type="button"
              onClick={() => downloadIcs(listed, `${source.kind === 'mine' ? 'My actuarial events' : sourceName}, ${day ? dayLabel(day) : `from ${monthLabel(month)}`}`)}
              data-testid="community-calendar-add"
              className="relative flex min-h-[56px] w-full items-center gap-3 py-2 pl-4 pr-3 text-left text-base font-semibold hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring before:pointer-events-none before:absolute before:left-4 before:right-0 before:top-0 before:h-px before:bg-border before:content-['']"
            >
              <CalendarPlus className="h-[22px] w-[22px] shrink-0" strokeWidth={2} aria-hidden />
              <span className="flex-1">{listed.length === 1 ? 'Add it to your calendar' : `Add these ${listed.length} to your calendar`}</span>
            </button>
          </ListPanel>
        ) : (
          <div className="flex flex-col items-start gap-2">
            <p className="text-[15px] leading-normal">{empty}</p>
            {!day && (nextMonth || prevMonth) && (
              <button
                type="button"
                onClick={() => go((nextMonth ?? prevMonth)!)}
                data-testid="community-calendar-jump"
                className="text-[15px] font-bold underline underline-offset-2"
              >
                {nextMonth ? `Go to the next event, in ${monthLabel(nextMonth)}` : `Go to the last event, in ${monthLabel(prevMonth!)}`}
              </button>
            )}
          </div>
        )}
      </section>
    </div>
  )
}

const ARROW =
  'inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

/** One day: its number, ringed when an event is on it, filled when the reader is going. */
function DayCell({
  day,
  today,
  past,
  selected,
  count,
  mark,
  onPick,
}: {
  day: string
  today: boolean
  past: boolean
  selected: boolean
  count: number
  mark: 'going' | 'interested' | 'event' | null
  onPick: () => void
}) {
  const n = Number(day.slice(8))
  const label = [dayLabel(day), today ? 'today' : null, count ? (count === 1 ? '1 event' : `${count} events`) : 'no events', mark === 'going' ? 'you’re going' : mark === 'interested' ? 'you’re interested' : null]
    .filter(Boolean)
    .join(', ')
  return (
    <button
      type="button"
      onClick={onPick}
      aria-label={label}
      aria-pressed={selected}
      data-day={day}
      data-mark={mark ?? undefined}
      data-testid="community-calendar-day"
      className={cn(
        'relative mx-auto flex aspect-square w-full max-w-[44px] flex-col items-center justify-center rounded-full text-[15px] tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        mark ? 'font-bold' : 'font-medium',
        past && !mark && 'opacity-50',
        mark === 'going' && 'bg-foreground text-ground',
        mark === 'interested' && 'border-2 border-foreground',
        mark === 'event' && 'border-[1.5px] border-dashed border-foreground',
        !mark && 'hover:bg-foreground/5',
        selected && 'ring-2 ring-foreground ring-offset-2 ring-offset-background',
      )}
    >
      {n}
      {today && <span aria-hidden className={cn('absolute bottom-1 h-1 w-1 rounded-full', mark === 'going' ? 'bg-ground' : 'bg-foreground')} />}
    </button>
  )
}

function Legend() {
  const item = (swatch: string, text: string) => (
    <span className="inline-flex items-center gap-1.5">
      <span aria-hidden className={cn('h-3.5 w-3.5 rounded-full', swatch)} />
      {text}
    </span>
  )
  return (
    <p className="flex flex-wrap gap-x-4 gap-y-1 text-[13px] font-semibold" data-testid="community-calendar-legend">
      {item('bg-foreground', 'Going')}
      {item('border-2 border-foreground', 'Interested')}
      {item('border-[1.5px] border-dashed border-foreground', 'An event')}
    </p>
  )
}

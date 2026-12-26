// Community's **Calendar** tab (docs/community.md, "The calendar"): the
// catalogue's events laid on a month, for one of four calendars — the reader's
// own, the groups they follow together, one group's, or every event — and
// narrowed by the reader's reply. Days with an event are marked, a day the
// reader is going on most strongly. Pure and tested; `pages/Community.tsx`
// draws it.
//
// The calendar shows the past too: a month already over still shows what was
// held in it, while the catalogue keeps it.

import type { Follows, Rsvp } from './calendar'
import type { CommunityEvent, CommunityPlace } from './places'

/** Which calendar is shown: the reader's own, the groups followed, one group's, or every event. */
export type CalendarSource = { kind: 'mine' } | { kind: 'following' } | { kind: 'all' } | { kind: 'group'; id: string }

/** How a source rides the address: `mine`, `following`, `all`, or a group's id. */
export function sourceParam(source: CalendarSource): string {
  return source.kind === 'group' ? source.id : source.kind
}

/**
 * The calendar an address asks for. A group id names a group's calendar when
 * the catalogue holds it; Following needs a group followed; anything else is
 * the reader's own.
 */
export function resolveSource(raw: string | null, follows: Follows, places: readonly CommunityPlace[]): CalendarSource {
  if (raw === 'all') return { kind: 'all' }
  if (raw === 'following' && follows.groups.length) return { kind: 'following' }
  if (raw && raw !== 'mine' && places.some(p => p.id === raw)) return { kind: 'group', id: raw }
  return { kind: 'mine' }
}

/** The events a calendar holds, past and to come, in date order. */
export function sourceEvents(source: CalendarSource, follows: Follows, events: readonly CommunityEvent[]): CommunityEvent[] {
  const pick = (e: CommunityEvent): boolean => {
    switch (source.kind) {
      case 'all':
        return true
      case 'group':
        return e.host === source.id
      case 'following':
        return follows.groups.includes(e.host)
      case 'mine':
        return e.id in follows.rsvp || follows.groups.includes(e.host)
    }
  }
  return events.filter(pick).sort((a, b) => a.start.localeCompare(b.start) || a.title.localeCompare(b.title))
}

/** The calendar chips: Yours, Following (with a group followed), each group followed, the group opened, All events. */
export function sourceOptions(
  follows: Follows,
  places: readonly CommunityPlace[],
  current: CalendarSource,
): { value: string; label: string }[] {
  const byId = new Map(places.map(p => [p.id, p]))
  const groups = follows.groups.map(id => byId.get(id)).filter((p): p is CommunityPlace => !!p)
  if (current.kind === 'group' && !follows.groups.includes(current.id)) {
    const open = byId.get(current.id)
    if (open) groups.push(open)
  }
  return [
    { value: 'mine', label: 'Yours' },
    ...(follows.groups.length ? [{ value: 'following', label: 'Groups you follow' }] : []),
    ...groups.map(p => ({ value: p.id, label: p.short ?? p.name })),
    { value: 'all', label: 'All events' },
  ]
}

/** The reply filter: any, one reply, or no reply. */
export type RsvpFilter = 'any' | Rsvp | 'none'

const RSVP_FILTER_LABEL: Record<RsvpFilter, string> = {
  any: 'Any',
  going: 'Going',
  interested: 'Interested',
  'not-going': 'Not going',
  none: 'No reply',
}

export function resolveRsvpFilter(raw: string | null): RsvpFilter {
  return raw && raw in RSVP_FILTER_LABEL ? (raw as RsvpFilter) : 'any'
}

/** The reader's reply to one event, or none. */
export function replyTo(follows: Follows, id: string): Rsvp | 'none' {
  return follows.rsvp[id] ?? 'none'
}

export function inRsvpFilter(event: CommunityEvent, filter: RsvpFilter, follows: Follows): boolean {
  return filter === 'any' || replyTo(follows, event.id) === filter
}

/** The filter row: Any, then each reply the calendar holds an event of, each with its count. */
export function rsvpFilterOptions(events: readonly CommunityEvent[], follows: Follows, current: RsvpFilter): { value: RsvpFilter; label: string; count: number }[] {
  const options: { value: RsvpFilter; label: string; count: number }[] = [{ value: 'any', label: RSVP_FILTER_LABEL.any, count: events.length }]
  for (const value of ['going', 'interested', 'not-going', 'none'] as const) {
    const count = events.filter(e => replyTo(follows, e.id) === value).length
    // A filter chosen stays on the row at nought, so it can be seen and changed.
    if (count || value === current) options.push({ value, label: RSVP_FILTER_LABEL[value], count })
  }
  return options
}

// ---------------------------------------------------------------------------
// The month

/** A month as `YYYY-MM`. */
export type Month = string

export function monthOf(day: string): Month {
  return day.slice(0, 7)
}

/** The month `by` months on from `month` (negative goes back). */
export function shiftMonth(month: Month, by: number): Month {
  const [y, m] = month.split('-').map(Number)
  const t = y * 12 + (m - 1) + by
  return `${Math.floor(t / 12)}-${String((t % 12) + 1).padStart(2, '0')}`
}

const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

/** "December 2026". */
export function monthLabel(month: Month): string {
  const [y, m] = month.split('-').map(Number)
  return `${MONTH_NAMES[m - 1]} ${y}`
}

/** "Friday, December 18". */
export function dayLabel(day: string): string {
  const [y, m, d] = day.split('-').map(Number)
  const weekday = new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-US', { weekday: 'long', timeZone: 'UTC' })
  return `${weekday}, ${MONTH_NAMES[m - 1]} ${d}`
}

export const WEEKDAYS: readonly { short: string; long: string }[] = [
  { short: 'S', long: 'Sunday' },
  { short: 'M', long: 'Monday' },
  { short: 'T', long: 'Tuesday' },
  { short: 'W', long: 'Wednesday' },
  { short: 'T', long: 'Thursday' },
  { short: 'F', long: 'Friday' },
  { short: 'S', long: 'Saturday' },
]

/**
 * The month as weeks of seven, Sunday first, each day `YYYY-MM-DD` or null
 * where the week runs into the month before or after.
 */
export function monthWeeks(month: Month): (string | null)[][] {
  const [y, m] = month.split('-').map(Number)
  const first = new Date(Date.UTC(y, m - 1, 1)).getUTCDay()
  const days = new Date(Date.UTC(y, m, 0)).getUTCDate()
  const cells: (string | null)[] = Array(first).fill(null)
  for (let d = 1; d <= days; d++) cells.push(`${month}-${String(d).padStart(2, '0')}`)
  while (cells.length % 7) cells.push(null)
  const weeks: (string | null)[][] = []
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7))
  return weeks
}

/** Every day an event is on, first to last. */
function eventDays(event: CommunityEvent): string[] {
  const out: string[] = []
  const [y, m, d] = event.start.split('-').map(Number)
  const last = event.end && event.end > event.start ? event.end : event.start
  for (let i = 0; i < 62; i++) {
    const day = new Date(Date.UTC(y, m - 1, d + i)).toISOString().slice(0, 10)
    out.push(day)
    if (day >= last) break
  }
  return out
}

/** The events on each day of a month, a multi-day event on every day it runs. */
export function eventsByDay(events: readonly CommunityEvent[], month: Month): Map<string, CommunityEvent[]> {
  const out = new Map<string, CommunityEvent[]>()
  for (const e of events) {
    for (const day of eventDays(e)) {
      if (monthOf(day) !== month) continue
      const list = out.get(day)
      if (list) list.push(e)
      else out.set(day, [e])
    }
  }
  return out
}

/** The events on in a month (started in it, or running into it), in date order. */
export function monthEvents(events: readonly CommunityEvent[], month: Month): CommunityEvent[] {
  return events.filter(e => monthOf(e.start) <= month && monthOf(e.end ?? e.start) >= month)
}

/**
 * The events on in a month or any month after it (running into it, or starting
 * later), soonest first: the list under the calendar when no day is picked.
 */
export function eventsFromMonth(events: readonly CommunityEvent[], month: Month): CommunityEvent[] {
  return events.filter(e => monthOf(e.end ?? e.start) >= month).sort((a, b) => a.start.localeCompare(b.start))
}

/** How a day is marked: going on it, interested in it, or just an event on it. */
export type DayMark = 'going' | 'interested' | 'event'

/** The strongest mark of the day's events: going, then interested, then an event. */
export function dayMark(events: readonly CommunityEvent[], follows: Follows): DayMark | null {
  if (!events.length) return null
  const replies = events.map(e => follows.rsvp[e.id])
  if (replies.includes('going')) return 'going'
  if (replies.includes('interested')) return 'interested'
  return 'event'
}

/**
 * The month a calendar opens on: this month while it has an event, else the
 * month of the next event to come, else the last one held, else this month.
 */
export function openingMonth(events: readonly CommunityEvent[], today: string): Month {
  const now = monthOf(today)
  if (monthEvents(events, now).length) return now
  const next = events.find(e => e.start >= today)
  if (next) return monthOf(next.start)
  const last = events[events.length - 1]
  return last ? monthOf(last.start) : now
}

/** The nearest month after (or before) this one with an event starting in it, if any. */
export function nextEventMonth(events: readonly CommunityEvent[], month: Month, dir: 1 | -1): Month | null {
  const months = [...new Set(events.map(e => monthOf(e.start)))].sort()
  const found = dir === 1 ? months.find(m => m > month) : [...months].reverse().find(m => m < month)
  return found ?? null
}

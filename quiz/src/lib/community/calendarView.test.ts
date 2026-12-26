import { describe, expect, it } from 'vitest'
import {
  dayLabel,
  dayMark,
  eventsByDay,
  inRsvpFilter,
  monthEvents,
  eventsFromMonth,
  monthLabel,
  monthWeeks,
  nextEventMonth,
  openingMonth,
  resolveRsvpFilter,
  resolveSource,
  rsvpFilterOptions,
  shiftMonth,
  sourceEvents,
  sourceOptions,
} from './calendarView'
import type { Follows } from './calendar'
import type { CommunityEvent, CommunityPlace } from './places'

const place = (id: string, short: string | null = null): CommunityPlace => ({
  id,
  name: `${id} club`,
  short,
  kind: 'local-club',
  online: false,
  url: `https://${id}.example/`,
  eventsUrl: null,
  location: null,
  covers: null,
  description: 'A club.',
  source: `https://${id}.example/`,
  checked: '2026-10-19',
})

const event = (id: string, start: string, host = 'other', end: string | null = null): CommunityEvent => ({
  id,
  title: id,
  host,
  start,
  end,
  venue: null,
  location: null,
  virtual: true,
  hybrid: false,
  url: `https://example.org/${id}`,
  summary: 'A meeting.',
  source: 'https://example.org/',
  checked: '2026-10-19',
})

const PLACES = [place('club', 'Club'), place('soc')]
const EVENTS = [
  event('a', '2026-12-18', 'club'),
  event('b', '2027-01-30', 'other', '2027-02-02'),
  event('c', '2026-11-04', 'soc'),
  event('d', '2027-03-01', 'other'),
]
const FOLLOWS: Follows = { rsvp: { b: 'going', d: 'not-going' }, groups: ['club'] }

describe('which calendar', () => {
  it('reads the address, falling back to the reader’s own', () => {
    expect(resolveSource('all', FOLLOWS, PLACES)).toEqual({ kind: 'all' })
    expect(resolveSource('following', FOLLOWS, PLACES)).toEqual({ kind: 'following' })
    expect(resolveSource('following', { rsvp: {}, groups: [] }, PLACES)).toEqual({ kind: 'mine' })
    expect(resolveSource('soc', FOLLOWS, PLACES)).toEqual({ kind: 'group', id: 'soc' })
    expect(resolveSource('gone', FOLLOWS, PLACES)).toEqual({ kind: 'mine' })
    expect(resolveSource(null, FOLLOWS, PLACES)).toEqual({ kind: 'mine' })
  })

  it('holds the reader’s replies and followed groups, a group’s meetings, or everything, in date order', () => {
    const ids = (s: Parameters<typeof sourceEvents>[0]) => sourceEvents(s, FOLLOWS, EVENTS).map(e => e.id)
    expect(ids({ kind: 'mine' })).toEqual(['a', 'b', 'd'])
    expect(ids({ kind: 'following' })).toEqual(['a'])
    expect(ids({ kind: 'group', id: 'soc' })).toEqual(['c'])
    expect(ids({ kind: 'all' })).toEqual(['c', 'a', 'b', 'd'])
  })

  it('offers each group followed, and the group opened though not followed', () => {
    expect(sourceOptions(FOLLOWS, PLACES, { kind: 'mine' }).map(o => o.label)).toEqual(['Yours', 'Groups you follow', 'Club', 'All events'])
    expect(sourceOptions(FOLLOWS, PLACES, { kind: 'group', id: 'soc' }).map(o => o.value)).toEqual(['mine', 'following', 'club', 'soc', 'all'])
    expect(sourceOptions({ rsvp: {}, groups: [] }, PLACES, { kind: 'mine' }).map(o => o.value)).toEqual(['mine', 'all'])
  })
})

describe('the reply filter', () => {
  it('reads the address', () => {
    expect(resolveRsvpFilter('going')).toBe('going')
    expect(resolveRsvpFilter('maybe')).toBe('any')
    expect(resolveRsvpFilter(null)).toBe('any')
  })

  it('counts each reply the calendar holds, keeping the chosen one at nought', () => {
    expect(rsvpFilterOptions(EVENTS, FOLLOWS, 'any').map(o => [o.value, o.count])).toEqual([
      ['any', 4],
      ['going', 1],
      ['not-going', 1],
      ['none', 2],
    ])
    expect(rsvpFilterOptions(EVENTS, FOLLOWS, 'interested').map(o => o.value)).toContain('interested')
    expect(EVENTS.filter(e => inRsvpFilter(e, 'none', FOLLOWS)).map(e => e.id)).toEqual(['a', 'c'])
  })
})

describe('the month', () => {
  it('steps across a year', () => {
    expect(shiftMonth('2026-12', 1)).toBe('2027-01')
    expect(shiftMonth('2027-01', -1)).toBe('2026-12')
    expect(shiftMonth('2026-03', -15)).toBe('2024-12')
    expect(monthLabel('2026-12')).toBe('December 2026')
    expect(dayLabel('2026-12-18')).toBe('Friday, December 18')
  })

  it('lays a month out in weeks, Sunday first', () => {
    const weeks = monthWeeks('2026-12')
    // December 1, 2026 is a Tuesday.
    expect(weeks[0]).toEqual([null, null, '2026-12-01', '2026-12-02', '2026-12-03', '2026-12-04', '2026-12-05'])
    expect(weeks.at(-1)).toEqual(['2026-12-27', '2026-12-28', '2026-12-29', '2026-12-30', '2026-12-31', null, null])
    expect(weeks.every(w => w.length === 7)).toBe(true)
    expect(monthWeeks('2027-02').flat().filter(Boolean)).toHaveLength(28)
  })

  it('marks every day a meeting runs, within the month', () => {
    const jan = eventsByDay(EVENTS, '2027-01')
    expect([...jan.keys()]).toEqual(['2027-01-30', '2027-01-31'])
    expect([...eventsByDay(EVENTS, '2027-02').keys()]).toEqual(['2027-02-01', '2027-02-02'])
    expect(monthEvents(EVENTS, '2027-02').map(e => e.id)).toEqual(['b'])
  })

  it('lists the events from a month on, soonest first', () => {
    expect(eventsFromMonth(EVENTS, '2027-01').map(e => e.id)).toEqual(['b', 'd'])
    expect(eventsFromMonth(EVENTS, '2027-02').map(e => e.id)).toEqual(['b', 'd'])
    expect(eventsFromMonth(EVENTS, '2026-11').map(e => e.id)).toEqual(['c', 'a', 'b', 'd'])
    expect(eventsFromMonth(EVENTS, '2027-04')).toEqual([])
  })

  it('marks a day by its strongest reply', () => {
    expect(dayMark([], FOLLOWS)).toBeNull()
    expect(dayMark([EVENTS[0], EVENTS[1]], FOLLOWS)).toBe('going')
    expect(dayMark([EVENTS[0]], { rsvp: { a: 'interested' }, groups: [] })).toBe('interested')
    expect(dayMark([EVENTS[3]], FOLLOWS)).toBe('event')
  })

  it('opens on this month, else the next event’s, else the last held', () => {
    const sorted = sourceEvents({ kind: 'all' }, FOLLOWS, EVENTS)
    expect(openingMonth(sorted, '2026-12-14')).toBe('2026-12')
    expect(openingMonth(sorted, '2027-01-05')).toBe('2027-01')
    expect(openingMonth(sorted, '2027-06-01')).toBe('2027-03')
    expect(openingMonth([], '2027-06-01')).toBe('2027-06')
    expect(nextEventMonth(sorted, '2026-12', 1)).toBe('2027-01')
    expect(nextEventMonth(sorted, '2026-12', -1)).toBe('2026-11')
    expect(nextEventMonth(sorted, '2027-03', 1)).toBeNull()
  })
})

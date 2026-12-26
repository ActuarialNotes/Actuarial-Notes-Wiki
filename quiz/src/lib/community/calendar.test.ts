import { describe, expect, it } from 'vitest'
import {
  dayAfter,
  details,
  eventLocation,
  eventsIcs,
  followedEvents,
  followedGroups,
  foldLine,
  googleCalendarUrl,
  groupEvents,
  icsFileName,
  outlookCalendarUrl,
  parseFollows,
  toggled,
  withRsvp,
} from './calendar'
import type { CommunityEvent, CommunityPlace } from './places'

const place = (id: string, name = id): CommunityPlace => ({
  id,
  name,
  short: null,
  kind: 'local-club',
  online: false,
  url: `https://${id}.example/`,
  eventsUrl: null,
  location: { city: 'Toronto', region: 'ON', country: 'CA', lat: 43.65, lng: -79.38 },
  covers: null,
  description: 'A club.',
  source: `https://${id}.example/`,
  checked: '2026-10-19',
})

const event = (id: string, start: string, patch: Partial<CommunityEvent> = {}): CommunityEvent => ({
  id,
  title: `Event ${id}`,
  host: 'Someone',
  start,
  end: null,
  venue: 'Fairmont Washington D.C. Georgetown',
  location: { city: 'Washington', region: 'DC', country: 'US', lat: 38.9, lng: -77.04 },
  virtual: false,
  hybrid: false,
  url: 'https://www.casact.org/event',
  summary: 'The CAS\'s seminar on reinsurance.',
  source: 'https://www.casact.org/event',
  checked: '2026-10-19',
  ...patch,
})

describe('follows', () => {
  it('parses only lists of strings, each once', () => {
    expect(parseFollows(null)).toEqual({ rsvp: {}, groups: [] })
    expect(parseFollows({ rsvp: { a: 'going', b: 'maybe', c: 'not-going' }, groups: 'x' })).toEqual({ rsvp: { a: 'going', c: 'not-going' }, groups: [] })
  })

  it('reads an event followed before replies as interested', () => {
    expect(parseFollows({ events: ['a', 'a', 3], groups: ['g'] })).toEqual({ rsvp: { a: 'interested' }, groups: ['g'] })
    expect(parseFollows({ events: ['a'], rsvp: { a: 'going' } }).rsvp).toEqual({ a: 'going' })
  })

  it('toggles, newest first', () => {
    expect(toggled(['a'], 'b')).toEqual(['b', 'a'])
    expect(toggled(['b', 'a'], 'b')).toEqual(['a'])
  })

  it('lists events followed and a followed group’s meetings, upcoming, soonest first, each once', () => {
    const club = place('club')
    const events = [
      event('past', '2026-01-01', { host: 'club' }),
      event('late', '2027-05-01'),
      event('meet', '2027-02-01', { host: 'club' }),
      event('both', '2027-03-01', { host: 'club' }),
      event('other', '2027-01-01'),
    ]
    const got = followedEvents({ rsvp: { late: 'going', both: 'interested' }, groups: ['club'] }, events, [club], '2026-12-14')
    expect(got.map(f => [f.event.id, f.reason.kind])).toEqual([
      ['meet', 'group'],
      ['both', 'event'],
      ['late', 'event'],
    ])
    expect(followedGroups({ rsvp: {}, groups: ['gone', 'club'] }, [club])).toEqual([club])
    expect(groupEvents(club, events, '2026-12-14').map(e => e.id)).toEqual(['meet', 'both'])
  })

  it('leaves off an event the reader isn’t going to, even from a group followed', () => {
    const club = place('club')
    const events = [event('meet', '2027-02-01', { host: 'club' }), event('skip', '2027-03-01', { host: 'club' })]
    const got = followedEvents({ rsvp: { skip: 'not-going' }, groups: ['club'] }, events, [club], '2026-12-14')
    expect(got.map(f => f.event.id)).toEqual(['meet'])
  })

  it('sets, changes and clears a reply', () => {
    expect(withRsvp({}, 'a', 'going')).toEqual({ a: 'going' })
    expect(withRsvp({ a: 'going' }, 'a', 'interested')).toEqual({ a: 'interested' })
    expect(withRsvp({ a: 'going' }, 'a', 'going')).toEqual({})
    expect(withRsvp({ a: 'going' }, 'a', null)).toEqual({})
  })
})

describe('calendar', () => {
  it('counts the day after across a month and a year', () => {
    expect(dayAfter('2027-06-03')).toBe('2027-06-04')
    expect(dayAfter('2027-02-28')).toBe('2027-03-01')
    expect(dayAfter('2026-12-31')).toBe('2027-01-01')
  })

  it('names where it is, or Online', () => {
    expect(eventLocation(event('a', '2027-06-01'))).toBe('Fairmont Washington D.C. Georgetown, Washington, DC')
    expect(eventLocation(event('a', '2027-06-01', { virtual: true, location: null, venue: null }))).toBe('Online')
  })

  it('fills Google’s and Outlook’s add-event pages as all-day spans', () => {
    const e = event('sor', '2027-06-01', { end: '2027-06-03', title: 'Seminar on Reinsurance' })
    const g = new URL(googleCalendarUrl(e))
    expect(g.hostname).toBe('calendar.google.com')
    expect(g.searchParams.get('dates')).toBe('20270601/20270604')
    expect(g.searchParams.get('text')).toBe('Seminar on Reinsurance')
    const o = new URL(outlookCalendarUrl(e))
    expect(o.searchParams.get('startdt')).toBe('2027-06-01')
    expect(o.searchParams.get('enddt')).toBe('2027-06-04')
    expect(o.searchParams.get('allday')).toBe('true')
  })

  it('writes an iCalendar file with all-day events, escaped and folded', () => {
    const e = event('sor', '2027-06-01', { end: '2027-06-03', title: 'Seminar; on, Reinsurance' })
    const ics = eventsIcs([e, event('one', '2027-07-09')], new Date('2026-12-14T12:00:00Z'))
    expect(ics.startsWith('BEGIN:VCALENDAR\r\n')).toBe(true)
    expect(ics.endsWith('END:VCALENDAR\r\n')).toBe(true)
    expect(ics).toContain('DTSTART;VALUE=DATE:20270601\r\nDTEND;VALUE=DATE:20270604')
    expect(ics).toContain('DTSTART;VALUE=DATE:20270709\r\nDTEND;VALUE=DATE:20270710')
    expect(ics).toContain('SUMMARY:Seminar\\; on\\, Reinsurance')
    expect(ics).toContain('UID:sor@community.actuarialnotes.com')
    expect(ics).toContain('DTSTAMP:20261214T120000Z')
    expect(ics.match(/BEGIN:VEVENT/g)).toHaveLength(2)
    for (const line of ics.split('\r\n')) expect(new TextEncoder().encode(line).length).toBeLessThanOrEqual(75)
  })

  it('folds without splitting a character, and unfolds to the original', () => {
    const line = `DESCRIPTION:${'é'.repeat(60)}`
    const folded = foldLine(line)
    expect(folded).toContain('\r\n ')
    expect(folded.replace(/\r\n /g, '')).toBe(line)
  })

  it('makes a file name', () => {
    expect(icsFileName('Seminar on Reinsurance')).toBe('seminar-on-reinsurance.ics')
    expect(icsFileName('***')).toBe('events.ics')
  })
})

describe('details', () => {
  const base = {
    id: 'x', title: 'Webcast', host: 'cia', start: '2027-01-13', end: null, venue: null, location: null,
    virtual: true, hybrid: false, url: 'https://example.org/e', summary: 'A webcast.', source: 'https://example.org/e', checked: '2026-12-15',
  }
  it('adds the time and how to sign up only where the page states them', () => {
    expect(details(base)).toBe("A webcast.\n\nCheck the dates on the organiser's page before you go: https://example.org/e")
    const full = details({ ...base, time: '2 to 3 pm Eastern', registration: { how: 'Register online.', url: 'https://example.org/r' } })
    expect(full).toContain('Time: 2 to 3 pm Eastern')
    expect(full).toContain('Signing up: Register online. https://example.org/r')
  })
})

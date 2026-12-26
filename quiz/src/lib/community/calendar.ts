// Community's **calendar and follows** (docs/community.md, "Following and
// calendars"): what the reader follows, the list those follows make, and an
// event put on the reader's own calendar — Google Calendar's and Outlook's
// "add event" links, or an iCalendar file (RFC 5545) that Apple Calendar,
// Outlook and every other calendar opens.
//
// The catalogue's events are dated, not timed (YYYY-MM-DD, `end` inclusive),
// so every entry is an all-day one: DTEND is the day after the last day, as
// iCalendar and Google count it. Nothing is added that the catalogue doesn't
// hold: the title, the dates, the venue and city, the summary and the
// organiser's page. Pure and tested.

import { upcomingEvents, type CommunityEvent, type CommunityPlace } from './places'

/**
 * The reader's reply to an event: going, interested, or not going. No reply
 * is the absence of one. A reply of going or interested puts the event on the
 * Following list and the reader's own calendar; not going keeps it off the
 * Following list even when its group is followed.
 */
export type Rsvp = 'going' | 'interested' | 'not-going'

export const RSVPS: readonly { value: Rsvp; label: string }[] = [
  { value: 'going', label: 'Going' },
  { value: 'interested', label: 'Interested' },
  { value: 'not-going', label: 'Not going' },
]

export function isRsvp(v: unknown): v is Rsvp {
  return v === 'going' || v === 'interested' || v === 'not-going'
}

/** What the reader follows: their replies to events, by event id, and group (place) ids, each once. */
export interface Follows {
  rsvp: Readonly<Record<string, Rsvp>>
  groups: string[]
}

export const NO_FOLLOWS: Follows = { rsvp: {}, groups: [] }

/**
 * Read a stored value back, keeping only replies and lists of strings. An
 * event followed before replies existed (the old `events` list) reads as
 * interested.
 */
export function parseFollows(raw: unknown): Follows {
  const ids = (v: unknown) => (Array.isArray(v) ? [...new Set(v.filter((x): x is string => typeof x === 'string'))] : [])
  if (!raw || typeof raw !== 'object') return NO_FOLLOWS
  const r = raw as Record<string, unknown>
  const rsvp: Record<string, Rsvp> = {}
  for (const id of ids(r.events)) rsvp[id] = 'interested'
  if (r.rsvp && typeof r.rsvp === 'object' && !Array.isArray(r.rsvp)) {
    for (const [id, v] of Object.entries(r.rsvp as Record<string, unknown>)) if (isRsvp(v)) rsvp[id] = v
  }
  return { rsvp, groups: ids(r.groups) }
}

/** Follow or unfollow one id; a new follow goes first. */
export function toggled(list: readonly string[], id: string): string[] {
  return list.includes(id) ? list.filter(x => x !== id) : [id, ...list]
}

/** Set a reply, or clear it with null (or by choosing the reply already given). */
export function withRsvp(rsvp: Readonly<Record<string, Rsvp>>, id: string, reply: Rsvp | null): Record<string, Rsvp> {
  const next = { ...rsvp }
  if (reply === null || next[id] === reply) delete next[id]
  else next[id] = reply
  return next
}

/** Why an event is on the Following list: the reader's reply, or a group they follow. */
export type FollowReason = { kind: 'event'; rsvp: Rsvp } | { kind: 'group'; group: CommunityPlace }

export interface FollowedEvent {
  event: CommunityEvent
  reason: FollowReason
}

/**
 * The events the reader follows, still to come, soonest first: every event
 * they are going to or interested in, and every meeting of a group followed
 * that they haven't said they'll miss. An event on both counts is listed
 * once, by the reply.
 */
export function followedEvents(
  follows: Follows,
  events: readonly CommunityEvent[],
  places: readonly CommunityPlace[],
  today: string,
): FollowedEvent[] {
  const groups = new Map(places.filter(p => follows.groups.includes(p.id)).map(p => [p.id, p]))
  const out: FollowedEvent[] = []
  for (const event of upcomingEvents(events, today)) {
    const reply = follows.rsvp[event.id]
    if (reply === 'not-going') continue
    if (reply) out.push({ event, reason: { kind: 'event', rsvp: reply } })
    else {
      const group = groups.get(event.host)
      if (group) out.push({ event, reason: { kind: 'group', group } })
    }
  }
  return out
}

/** The groups the reader follows, in catalogue order (a removed one is skipped). */
export function followedGroups(follows: Follows, places: readonly CommunityPlace[]): CommunityPlace[] {
  return places.filter(p => follows.groups.includes(p.id))
}

/** A group's meetings still to come, soonest first. */
export function groupEvents(place: CommunityPlace, events: readonly CommunityEvent[], today: string): CommunityEvent[] {
  return upcomingEvents(events, today).filter(e => e.host === place.id)
}

// ---------------------------------------------------------------------------
// Dates

const compact = (day: string) => day.replaceAll('-', '')

/** The day after `day`, as YYYY-MM-DD (the exclusive end an all-day entry needs). */
export function dayAfter(day: string): string {
  const [y, m, d] = day.split('-').map(Number)
  const next = new Date(Date.UTC(y, m - 1, d + 1))
  return next.toISOString().slice(0, 10)
}

/** The event's dates as an all-day span: first day, and the day after the last. */
function span(event: CommunityEvent): { from: string; until: string } {
  return { from: event.start, until: dayAfter(event.end ?? event.start) }
}

/** "Fairmont Washington D.C. Georgetown, Washington, DC"; "Online" for an online event. */
export function eventLocation(event: CommunityEvent): string {
  if (event.virtual || !event.location) return 'Online'
  const { city, region } = event.location
  return [event.venue, city, region].filter(Boolean).join(', ')
}

/**
 * The description every calendar gets: the summary, the time and how to sign
 * up where the page states them (the entry itself stays all-day: the time is
 * the page's words, not a parsed clock), and the organiser's page.
 */
export function details(event: CommunityEvent): string {
  const lines = [event.summary]
  if (event.time) lines.push(`Time: ${event.time}`)
  if (event.registration) lines.push(`Signing up: ${event.registration.how}${event.registration.url ? ` ${event.registration.url}` : ''}`)
  return `${lines.join('\n')}\n\nCheck the dates on the organiser's page before you go: ${event.url}`
}

// ---------------------------------------------------------------------------
// Links

/** Google Calendar's "add event" page, filled in. */
export function googleCalendarUrl(event: CommunityEvent): string {
  const { from, until } = span(event)
  const q = new URLSearchParams({
    action: 'TEMPLATE',
    text: event.title,
    dates: `${compact(from)}/${compact(until)}`,
    details: details(event),
    location: eventLocation(event),
  })
  return `https://calendar.google.com/calendar/render?${q}`
}

/** Outlook on the web's "add event" page, filled in. */
export function outlookCalendarUrl(event: CommunityEvent): string {
  const { from, until } = span(event)
  const q = new URLSearchParams({
    path: '/calendar/action/compose',
    rru: 'addevent',
    allday: 'true',
    subject: event.title,
    startdt: from,
    enddt: until,
    body: details(event),
    location: eventLocation(event),
  })
  return `https://outlook.live.com/calendar/0/deeplink/compose?${q}`
}

// ---------------------------------------------------------------------------
// iCalendar

/** Escape a TEXT value (RFC 5545 §3.3.11). */
function escapeText(s: string): string {
  return s.replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/([,;])/g, '\\$1')
}

/** Fold a content line at 75 octets (§3.1), never inside a UTF-8 character. */
export function foldLine(line: string): string {
  const enc = new TextEncoder()
  if (enc.encode(line).length <= 75) return line
  const out: string[] = []
  let cur = ''
  let bytes = 0
  for (const ch of line) {
    const n = enc.encode(ch).length
    // The first line holds 75 octets; each continuation line, after its leading space, 74.
    const limit = out.length ? 74 : 75
    if (bytes + n > limit) {
      out.push(cur)
      cur = ''
      bytes = 0
    }
    cur += ch
    bytes += n
  }
  out.push(cur)
  return out.join('\r\n ')
}

function stamp(now: Date): string {
  return now.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
}

/**
 * An iCalendar file holding the events, one all-day VEVENT each. The UID is
 * the catalogue id, so opening the file again updates the same entries rather
 * than adding copies.
 */
export function eventsIcs(events: readonly CommunityEvent[], now: Date, name = 'Actuarial events'): string {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Actuarial Notes//Community//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    `X-WR-CALNAME:${escapeText(name)}`,
  ]
  for (const e of events) {
    const { from, until } = span(e)
    lines.push(
      'BEGIN:VEVENT',
      `UID:${e.id}@community.actuarialnotes.com`,
      `DTSTAMP:${stamp(now)}`,
      `DTSTART;VALUE=DATE:${compact(from)}`,
      `DTEND;VALUE=DATE:${compact(until)}`,
      `SUMMARY:${escapeText(e.title)}`,
      `DESCRIPTION:${escapeText(details(e))}`,
      `LOCATION:${escapeText(eventLocation(e))}`,
      `URL:${e.url}`,
      'TRANSP:TRANSPARENT',
      'END:VEVENT',
    )
  }
  lines.push('END:VCALENDAR')
  return lines.map(foldLine).join('\r\n') + '\r\n'
}

/** A file name for the download: "seminar-on-reinsurance-2027.ics". */
export function icsFileName(base: string): string {
  const slug = base
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60)
  return `${slug || 'events'}.ics`
}

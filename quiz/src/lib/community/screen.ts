// The Community screen as data (docs/community.md, "The screen"): its three
// tabs, the one filter Posts carries, and what each tab lists under which
// heading. Pure and tested; `pages/Community.tsx` draws it.
//
// Six tabs, one question each: Events (what is coming up), People (who has a
// live profile on the reader's exam — docs/community-makeover.md §4), Groups (where to
// join), Calendar (when, on the reader's own calendar or a group's —
// lib/community/calendarView.ts), Media (what to listen to, watch and read —
// lib/community/media.ts) and Posts (what people are saying). Posts has a topic filter, its
// hundred posts being many; Groups has a kind filter, since the catalogue holds
// societies, sections, clubs, affinity groups, webinars and volunteering side by
// side. Events fit on a screen or two, each list soonest first.

import { postsForYou, postsInTopic, type CommunityPost } from './feed'
import {
  distanceKm,
  eventWhere,
  servingCountry,
  servingHome,
  splitByDistance,
  upcomingEvents,
  type CommunityEvent,
  type CommunityPlace,
  type Home,
  type PlaceKind,
} from './places'
import { ROOT_TOPICS, isTopicId, type TopicId } from './topics'

export type CommunityTab = 'events' | 'people' | 'groups' | 'calendar' | 'media' | 'posts'

/**
 * People is off the tab row for now (2026-12-15): its screen, the profile
 * sheet and the functions behind them are all still here, and `true` puts the
 * tab back. While it is off, `?tab=people` opens Events.
 */
export const PEOPLE_TAB_SHOWN: boolean = false

const ALL_TABS: readonly { value: CommunityTab; label: string }[] = [
  { value: 'events', label: 'Events' },
  { value: 'people', label: 'People' },
  { value: 'groups', label: 'Groups' },
  { value: 'calendar', label: 'Calendar' },
  { value: 'media', label: 'Media' },
  { value: 'posts', label: 'Posts' },
]

export const COMMUNITY_TABS: readonly { value: CommunityTab; label: string }[] = ALL_TABS.filter(
  t => PEOPLE_TAB_SHOWN || t.value !== 'people',
)

function isTab(raw: unknown): raw is CommunityTab {
  return COMMUNITY_TABS.some(t => t.value === raw)
}

/** The tab an address asks for, else the one last used, else Events. */
export function resolveTab(raw: string | null, last: unknown): CommunityTab {
  if (isTab(raw)) return raw
  if (isTab(last)) return last
  return 'events'
}

/**
 * The exams the topics name, by exam_progress key. Exam 6's variants share
 * `CAS-6`, and so does the topic. A requirement with no topic (a DISC, a VEE)
 * maps to none.
 */
export const EXAM_TOPIC: Readonly<Record<string, TopicId>> = {
  P: 'exam-p',
  FM: 'exam-fm',
  FAM: 'exam-fam',
  SRM: 'exam-srm',
  PA: 'exam-pa',
  ALTAM: 'exam-altam',
  ASTAM: 'exam-astam',
  'MAS-I': 'exam-mas-i',
  'MAS-II': 'exam-mas-ii',
  'CAS-5': 'exam-5',
  'CAS-6': 'exam-6',
  'CAS-7': 'exam-7',
  'CAS-8': 'exam-8',
  'CAS-9': 'exam-9',
}

/** The reader's exams as topics, each once, in the order given. */
export function examTopics(progressKeys: readonly string[]): TopicId[] {
  const out: TopicId[] = []
  for (const key of progressKeys) {
    const topic = EXAM_TOPIC[key]
    if (topic && !out.includes(topic)) out.push(topic)
  }
  return out
}

/** Posts' filter: the reader's exams, every post, or one topic. */
export type PostFilter = 'mine' | 'all' | TopicId

/**
 * The filter an address asks for, else the one last used. *Your exams* comes
 * first whenever the reader has an exam a topic names, and is never offered
 * to one who hasn't: their first filter is All.
 */
export function resolvePostFilter(raw: string | null, last: unknown, mine: readonly TopicId[]): PostFilter {
  const read = (v: unknown): PostFilter | null => {
    if (v === 'all') return 'all'
    if (v === 'mine') return mine.length ? 'mine' : null
    return isTopicId(v) ? v : null
  }
  return read(raw) ?? read(last) ?? (mine.length ? 'mine' : 'all')
}

/** The filter row: Your exams (when there are any), All, then the top-level topics. */
export function postFilterOptions(mine: readonly TopicId[]): { value: PostFilter; label: string }[] {
  return [
    ...(mine.length ? [{ value: 'mine' as const, label: 'Your exams' }] : []),
    { value: 'all', label: 'All' },
    ...ROOT_TOPICS.map(t => ({ value: t.id, label: t.label })),
  ]
}

export function filterPosts(posts: readonly CommunityPost[], filter: PostFilter, mine: readonly TopicId[]): CommunityPost[] {
  if (filter === 'all') return [...posts]
  if (filter === 'mine') return postsForYou(posts, mine)
  return postsInTopic(posts, filter)
}

/** A row and how far it is from the reader's city, when it has a city and the reader one. */
export interface Placed<T> {
  item: T
  km: number | null
}

/** Events, by where the reader can get to them. */
export interface EventLists {
  /** In person within reach, soonest first. Empty with no city. */
  near: Placed<CommunityEvent>[]
  /** Online, or in person out of reach but joinable online. Soonest first. */
  online: Placed<CommunityEvent>[]
  /** Everything else in person. Soonest first. */
  farther: Placed<CommunityEvent>[]
}

export function eventLists(events: readonly CommunityEvent[], today: string, home: Home | null, radiusKm: number | null): EventLists {
  const upcoming = upcomingEvents(events, today)
  const split = splitByDistance(upcoming, eventWhere, home, radiusKm)
  const soonest = (a: Placed<CommunityEvent>, b: Placed<CommunityEvent>) => a.item.start.localeCompare(b.item.start)
  // With no city nothing is in reach in person, so a meeting that can be
  // joined online is listed with the online ones.
  const reachable = (e: CommunityEvent) => !home && e.hybrid
  return {
    near: split.near.map(n => ({ item: n.item, km: n.km })).sort(soonest),
    online: [
      ...split.online.map(item => ({ item, km: null })),
      ...split.farther.filter(n => reachable(n.item)).map(n => ({ item: n.item, km: null })),
    ].sort(soonest),
    farther: [
      ...split.farther.filter(n => !reachable(n.item)).map(n => ({ item: n.item, km: home ? n.km : null })),
      ...split.elsewhere.map(item => ({ item, km: null })),
    ].sort(soonest),
  }
}

/** Groups, by where the reader can get to them. */
export interface GroupLists {
  /**
   * In person within reach, nearest first, then the CAS regional affiliates
   * whose territory takes in the reader's province or state and the national
   * bodies of the reader's country.
   */
  near: Placed<CommunityPlace>[]
  /** Online. */
  online: Placed<CommunityPlace>[]
  /** Everything else. */
  elsewhere: Placed<CommunityPlace>[]
}

export function groupLists(places: readonly CommunityPlace[], home: Home | null, radiusKm: number | null): GroupLists {
  const serving = new Set([...servingHome(places, home), ...servingCountry(places, home)].map(p => p.id))
  const near: Placed<CommunityPlace>[] = []
  const online: Placed<CommunityPlace>[] = []
  const elsewhere: Placed<CommunityPlace>[] = []
  for (const p of places) {
    const km = home && p.location ? distanceKm(home, p.location) : null
    if (km !== null && (radiusKm === null || km <= radiusKm)) near.push({ item: p, km })
    else if (serving.has(p.id)) near.push({ item: p, km: null })
    else if (p.online) online.push({ item: p, km: null })
    else elsewhere.push({ item: p, km })
  }
  // Measured ones nearest first; a territory (no distance) after them, in catalogue order.
  near.sort((a, b) => (a.km ?? Infinity) - (b.km ?? Infinity))
  return { near, online, elsewhere }
}

/** The Groups tab's one filter: what kind of group. Each value is a set of kinds. */
export type GroupFilter = 'all' | 'societies' | 'clubs' | 'sections' | 'affinity' | 'students' | 'online' | 'media' | 'volunteer'

const GROUP_FILTER_KINDS: Record<Exclude<GroupFilter, 'all'>, readonly PlaceKind[]> = {
  societies: ['society'],
  clubs: ['local-club', 'regional-affiliate'],
  sections: ['section'],
  affinity: ['affinity'],
  students: ['student'],
  online: ['forum', 'social', 'chat'],
  media: ['media', 'webinars'],
  volunteer: ['volunteer'],
}

const GROUP_FILTER_LABEL: Record<GroupFilter, string> = {
  all: 'All',
  societies: 'Societies',
  clubs: 'Local clubs',
  sections: 'Sections',
  affinity: 'Affinity groups',
  students: 'Students',
  online: 'Forums and chats',
  media: 'Webinars and media',
  volunteer: 'Volunteering',
}

export function isGroupFilter(v: unknown): v is GroupFilter {
  return typeof v === 'string' && v in GROUP_FILTER_LABEL
}

/** The filter an address asks for, else the one last used, else All. */
export function resolveGroupFilter(raw: string | null, last: unknown): GroupFilter {
  if (isGroupFilter(raw)) return raw
  return isGroupFilter(last) ? last : 'all'
}

export function inGroupFilter(place: CommunityPlace, filter: GroupFilter): boolean {
  return filter === 'all' || GROUP_FILTER_KINDS[filter].includes(place.kind)
}

/** The filter row: All, then every kind the catalogue holds a group of, each with its count. */
export function groupFilterOptions(places: readonly CommunityPlace[]): { value: GroupFilter; label: string; count: number; colour?: string }[] {
  const options: { value: GroupFilter; label: string; count: number; colour?: string }[] = [{ value: 'all', label: GROUP_FILTER_LABEL.all, count: places.length }]
  for (const value of Object.keys(GROUP_FILTER_KINDS) as Exclude<GroupFilter, 'all'>[]) {
    const count = places.filter(p => inGroupFilter(p, value)).length
    if (count) options.push({ value, label: GROUP_FILTER_LABEL[value], count, colour: GROUP_FILTER_COLOUR[value] })
  }
  return options
}

/**
 * The colour of each kind of group: a dot beside a group's kind, an event's
 * organiser and the filter chip that shows them, so the list reads as its
 * kinds at a glance. One colour per filter, so the chips are the key. Mid
 * tones that hold on the light and the dark ground; no green or red, which
 * mean right and wrong elsewhere in the app.
 */
export const GROUP_FILTER_COLOUR: Record<Exclude<GroupFilter, 'all'>, string> = {
  societies: '#6366f1',
  clubs: '#0d9488',
  sections: '#8b5cf6',
  affinity: '#db2777',
  students: '#d4a106',
  online: '#0ea5e9',
  media: '#ea580c',
  volunteer: '#65a30d',
}

/** The filter a kind of group is under. */
export function kindFilter(kind: PlaceKind): Exclude<GroupFilter, 'all'> {
  const found = (Object.keys(GROUP_FILTER_KINDS) as Exclude<GroupFilter, 'all'>[]).find(f => GROUP_FILTER_KINDS[f].includes(kind))
  if (!found) throw new Error(`No group filter for kind ${kind}`)
  return found
}

/** A kind of group's colour. */
export function kindColour(kind: PlaceKind): string {
  return GROUP_FILTER_COLOUR[kindFilter(kind)]
}

/** An event's colour: its organiser's kind, matched by id or by name; none for an organiser not in the catalogue. */
export function eventColour(event: CommunityEvent, places: readonly CommunityPlace[]): { colour: string; label: string } | null {
  const host = hostOf(event, places) ?? places.find(p => p.name === event.host) ?? null
  if (!host) return null
  return { colour: kindColour(host.kind), label: GROUP_FILTER_LABEL[kindFilter(host.kind)] }
}

/** The group an event is hosted by, when the host is in the catalogue. */
export function hostOf(event: CommunityEvent, places: readonly CommunityPlace[]): CommunityPlace | null {
  return places.find(p => p.id === event.host) ?? null
}

/** The host's name: the group's own, or the organiser as the event names it. */
export function hostName(event: CommunityEvent, places: readonly CommunityPlace[]): string {
  return hostOf(event, places)?.name ?? event.host
}

/** A group's next meeting in the catalogue, if it has one coming up. */
export function nextMeeting(place: CommunityPlace, events: readonly CommunityEvent[], today: string): CommunityEvent | null {
  return upcomingEvents(events, today).find(e => e.host === place.id) ?? null
}

/** "540 km"; nothing under 10 km, which is the reader's own city. */
export function kmLabel(km: number | null): string | null {
  if (km === null || km < 10) return null
  const rounded = km < 100 ? Math.round(km) : Math.round(km / 10) * 10
  return `${rounded.toLocaleString('en-US')} km`
}

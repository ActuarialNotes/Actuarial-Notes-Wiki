// The Community screen, map first (docs/community.md, "The screen"). One map
// fills the screen and a sheet over it carries three tabs, one question each:
// Nearby (what is near the reader's city, as layers on the map), Following
// (everything the reader follows, in one list) and Feed (what the profession is
// saying and publishing: r/actuary's posts and the bodies' podcasts, videos and
// articles together). Pure and tested; `pages/Community.tsx` draws it.
//
// The six tabs this replaced (Events, People, Groups, Calendar, Media, Posts)
// still open from an old address: each lands on the tab that now holds it
// (`resolveHubTab`).

import type { CommunityPost } from './feed'
import type { MediaFeed, MediaItem } from './media'
import { cityLabel, countdownLabel, type CommunityEvent, type CommunityPlace, type Home, type PlaceKind } from './places'
import type { Placed } from './screen'
import { inAnyTopic, topicsFor, type TopicId } from './topics'

export type HubTab = 'nearby' | 'following' | 'feed'

export const HUB_TABS: readonly { value: HubTab; label: string }[] = [
  { value: 'nearby', label: 'Nearby' },
  { value: 'following', label: 'Following' },
  { value: 'feed', label: 'Feed' },
]

/** Where each of the old tabs went. */
const OLD_TAB: Record<string, HubTab> = {
  events: 'nearby',
  groups: 'nearby',
  people: 'following',
  calendar: 'following',
  media: 'feed',
  posts: 'feed',
}

function readTab(raw: unknown): HubTab | null {
  if (typeof raw !== 'string') return null
  if (HUB_TABS.some(t => t.value === raw)) return raw as HubTab
  return OLD_TAB[raw] ?? null
}

/** The tab an address asks for (an old tab's name included), else the one last used, else Nearby. */
export function resolveHubTab(raw: string | null, last: unknown): HubTab {
  return readTab(raw) ?? readTab(last) ?? 'nearby'
}

// ---------------------------------------------------------------- Nearby's layers

/** What the map and the Nearby list show: events, groups, the readers on the reader's sitting. */
export interface Layers {
  events: boolean
  groups: boolean
  sitting: boolean
}

export const DEFAULT_LAYERS: Layers = { events: true, groups: true, sitting: true }

export const LAYER_LABEL: Record<keyof Layers, string> = { events: 'Events', groups: 'Groups', sitting: 'Your sitting' }

/**
 * The layers an address asks for (`layers=events,groups`), else the ones last
 * used, else all three. An old tab's address turns on its own layer alone.
 * Events and groups are never both off: that would empty the list.
 */
export function resolveLayers(raw: string | null, oldTab: string | null, last: unknown): Layers {
  if (oldTab === 'events') return { events: true, groups: false, sitting: true }
  if (oldTab === 'groups') return { events: false, groups: true, sitting: true }
  const parse = (v: unknown): Layers | null => {
    if (typeof v !== 'string') return null
    const on = new Set(v.split(','))
    const layers = { events: on.has('events'), groups: on.has('groups'), sitting: on.has('sitting') }
    return layers.events || layers.groups ? layers : null
  }
  return parse(raw) ?? parse(last) ?? DEFAULT_LAYERS
}

export function layersParam(layers: Layers): string | null {
  if (layers.events && layers.groups && layers.sitting) return null
  return (Object.keys(LAYER_LABEL) as (keyof Layers)[]).filter(k => layers[k]).join(',')
}

/** One layer switched; switching off the last of events and groups turns the other on. */
export function toggleLayer(layers: Layers, key: keyof Layers): Layers {
  const next = { ...layers, [key]: !layers[key] }
  if (!next.events && !next.groups) return key === 'events' ? { ...next, groups: true } : { ...next, events: true }
  return next
}

/** How far ahead Nearby's events reach. */
export const SOON_MONTHS = 3

/** The day `months` after `today`, as YYYY-MM-DD. */
export function monthsAhead(today: string, months: number): string {
  const [y, m, d] = today.split('-').map(Number)
  const at = new Date(Date.UTC(y, m - 1 + months, d))
  return at.toISOString().slice(0, 10)
}

/** The events starting before the cut-off, when there is one. */
export function withinMonths<T extends { item: CommunityEvent }>(rows: readonly T[], today: string, months: number | null): T[] {
  if (months === null) return [...rows]
  const until = monthsAhead(today, months)
  return rows.filter(r => r.item.start <= until)
}

/** The rows in one city of the map (a mark's label is the city's name alone). */
export function inCity<T extends { item: { location: { city: string } | null } }>(rows: readonly T[], city: string | null): T[] {
  if (!city) return [...rows]
  return rows.filter(r => r.item.location?.city === city)
}

/** How far the reach goes, as the words under the city: "Within 250 km", "Any distance". */
export function reachWords(radiusKm: number | null): string {
  return radiusKm === null ? 'Any distance' : `Within ${radiusKm.toLocaleString('en-US')} km`
}

// ---------------------------------------------------------------- groups, ranked and paged

export type Body = 'SOA' | 'CAS' | 'CIA'

/**
 * The body a group belongs to, read off its name: a CAS regional affiliate is
 * the CAS's, and a name that says Casualty Actuarial Society, Society of
 * Actuaries or Canadian Institute of Actuaries (or their initials as a word)
 * is that body's. Most groups are none: a local club is everyone's.
 */
export function groupBody(place: Pick<CommunityPlace, 'kind' | 'name' | 'short'>): Body | null {
  if (place.kind === 'regional-affiliate') return 'CAS'
  const text = `${place.name} ${place.short ?? ''}`
  if (/Casualty Actuarial Society|\bCAS\b/.test(text)) return 'CAS'
  if (/Society of Actuaries|\bSOA\b/.test(text)) return 'SOA'
  if (/Canadian Institute of Actuaries|\bCIA\b/.test(text)) return 'CIA'
  return null
}

const KIND_ORDER: Partial<Record<PlaceKind, number>> = { student: 0, 'local-club': 1, 'regional-affiliate': 1 }

/**
 * Groups near the reader, the ones of the reader's own body first (the body
 * that sets the exam in focus), then the rest; within each, as they came
 * (nearest first). A body no group names leaves the order as it is.
 */
export function rankGroups(rows: readonly Placed<CommunityPlace>[], body: Body | null): Placed<CommunityPlace>[] {
  if (!body) return [...rows]
  const mine = (p: CommunityPlace) => (groupBody(p) === body ? 0 : 1)
  return rows
    .map((r, i) => ({ r, i }))
    .sort((a, b) => mine(a.r.item) - mine(b.r.item) || a.i - b.i)
    .map(x => x.r)
}

/** The online groups for the strip along the map's edge: student groups and clubs first, then catalogue order. */
export function onlineStrip(rows: readonly Placed<CommunityPlace>[]): Placed<CommunityPlace>[] {
  return rows
    .map((r, i) => ({ r, i }))
    .sort((a, b) => (KIND_ORDER[a.r.item.kind] ?? 2) - (KIND_ORDER[b.r.item.kind] ?? 2) || a.i - b.i)
    .map(x => x.r)
}

// ---------------------------------------------------------------- Following

export type FollowKind = 'events' | 'groups' | 'people' | 'feeds'

export const FOLLOW_KINDS: readonly { value: FollowKind; label: string }[] = [
  { value: 'events', label: 'Events' },
  { value: 'groups', label: 'Groups' },
  { value: 'people', label: 'People' },
  { value: 'feeds', label: 'Feeds' },
]

export type FollowCounts = Record<FollowKind, number>

/** How many of each the reader follows; what the Following tab's four tiles count. */
export function followCounts(parts: { events: number; groups: number; people: number; feeds: number }): FollowCounts {
  return { ...parts }
}

/** The kind an address asks for, else the first the reader follows anything of, else Events. */
export function resolveFollowKind(raw: string | null, counts: FollowCounts): FollowKind {
  if (FOLLOW_KINDS.some(k => k.value === raw)) return raw as FollowKind
  return FOLLOW_KINDS.find(k => counts[k.value] > 0)?.value ?? 'events'
}

/** "Nothing followed yet" when every count is nought. */
export function followsAnything(counts: FollowCounts): boolean {
  return FOLLOW_KINDS.some(k => counts[k.value] > 0)
}

// ---------------------------------------------------------------- Feed

/** One thing in the Feed: a post on r/actuary, or an episode, video or article a body published. */
export type FeedEntry =
  | { kind: 'post'; id: string; at: Date; topics: TopicId[]; post: CommunityPost }
  | { kind: 'media'; id: string; at: Date; topics: TopicId[]; item: MediaItem }

/** The Feed's one filter: the reader's exams, everything, the posts alone, or what can be listened to and watched. */
export type FeedFilter = 'mine' | 'all' | 'posts' | 'watch'

export function resolveFeedFilter(raw: string | null, last: unknown, mine: readonly TopicId[]): FeedFilter {
  const read = (v: unknown): FeedFilter | null => {
    if (v === 'mine') return mine.length ? 'mine' : null
    if (v === 'all' || v === 'posts' || v === 'watch') return v
    // The old Posts and Media tabs' filters.
    if (v === 'episode' || v === 'video' || v === 'article') return 'watch'
    return null
  }
  return read(raw) ?? read(last) ?? (mine.length ? 'mine' : 'all')
}

export function feedFilterOptions(mine: readonly TopicId[]): { value: FeedFilter; label: string }[] {
  return [
    ...(mine.length ? [{ value: 'mine' as const, label: 'Your exams' }] : []),
    { value: 'all', label: 'All' },
    { value: 'posts', label: 'Posts' },
    { value: 'watch', label: 'Listen and watch' },
  ]
}

/** What an empty Feed says, under each filter (with a button to show everything after it). */
export const FEED_FILTER_HINT: Record<FeedFilter, string> = {
  mine: 'Nothing recent names your exams.',
  all: 'Nothing matches.',
  posts: 'No post matches.',
  watch: 'No episode, video or article matches.',
}

/** A media item's topics, by the same word patterns that tag a post (lib/community/topics.ts). */
export function mediaTopics(item: Pick<MediaItem, 'title' | 'excerpt'>): TopicId[] {
  return topicsFor(`${item.title}\n${item.excerpt ?? ''}`)
}

/** Posts and media as one list, newest first. */
export function feedEntries(posts: readonly CommunityPost[], items: readonly MediaItem[]): FeedEntry[] {
  const out: FeedEntry[] = [
    ...posts.map(post => ({ kind: 'post' as const, id: `post:${post.id}`, at: post.createdAt, topics: post.topics, post })),
    ...items.map(item => ({ kind: 'media' as const, id: `media:${item.id}`, at: item.publishedAt, topics: mediaTopics(item), item })),
  ]
  return out.sort((a, b) => b.at.getTime() - a.at.getTime() || a.id.localeCompare(b.id))
}

/**
 * The Feed under one filter. Your exams keeps what a topic of the reader's
 * exams tags, and every item of a feed the reader follows.
 */
export function filterFeed(entries: readonly FeedEntry[], filter: FeedFilter, mine: readonly TopicId[], followedFeeds: readonly string[] = []): FeedEntry[] {
  if (filter === 'all') return [...entries]
  if (filter === 'posts') return entries.filter(e => e.kind === 'post')
  if (filter === 'watch') return entries.filter(e => e.kind === 'media')
  return entries.filter(e => inAnyTopic(e.topics, mine) || (e.kind === 'media' && followedFeeds.includes(e.item.feed)))
}

/** The Feed searched: every word of the query in an entry's title or excerpt (or its feed's name). */
export function searchFeed(entries: readonly FeedEntry[], query: string, feeds: readonly MediaFeed[] = []): FeedEntry[] {
  const words = fold(query).split(/\s+/).filter(Boolean)
  if (!words.length) return [...entries]
  const feedName = new Map(feeds.map(f => [f.id, f.title]))
  return entries.filter(e => {
    const text = fold(
      e.kind === 'post'
        ? `${e.post.title} ${e.post.excerpt ?? ''} ${e.post.flair ?? ''}`
        : `${e.item.title} ${e.item.excerpt ?? ''} ${feedName.get(e.item.feed) ?? ''}`,
    )
    return words.every(w => text.includes(w))
  })
}

function fold(s: string): string {
  return s.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
}

// ---------------------------------------------------------------- the city, guessed

/** IANA zones whose last part names no city the catalogue has under that name. */
const ZONE_CITY: Readonly<Record<string, string>> = {
  'America/Montreal': 'Montreal',
  'America/Indiana/Indianapolis': 'Indianapolis',
  'America/Kentucky/Louisville': 'Louisville',
  'America/Detroit': 'Detroit',
  'America/Regina': 'Regina',
}

/**
 * The catalogue city the browser's time zone is named after
 * ("America/Toronto" is Toronto), or null. A guess the screen offers and the
 * reader confirms or changes; never a location request.
 */
export function cityFromTimeZone(zone: string | null | undefined, cities: readonly Home[]): Home | null {
  if (!zone) return null
  const name = ZONE_CITY[zone] ?? zone.split('/').pop()?.replace(/_/g, ' ')
  if (!name) return null
  return cities.find(c => c.label.split(',')[0] === name) ?? null
}

/** A city key the account keeps (`user_metadata.community_city`): the city's label. */
export function cityKey(home: Home): string {
  return home.label
}

/** The city an account kept, found in the catalogue's cities. */
export function cityFromKey(key: unknown, cities: readonly Home[]): Home | null {
  if (typeof key !== 'string') return null
  return cities.find(c => c.label === key) ?? null
}

/** The catalogue city of a location, as `community_presence.city_key` keeps it. */
export function presenceKey(loc: Parameters<typeof cityLabel>[0]): string {
  return cityLabel(loc)
}

// ---------------------------------------------------------------- deep links

/** An event's or a group's own address: the popup open over the screen. */
export function itemPath(kind: 'event' | 'group', id: string): string {
  return `/community/${kind}/${encodeURIComponent(id)}`
}

// ---------------------------------------------------------------- links in from the rest of the app

/** The Feed searched for a concept's name: where a concept's "Discussed on r/actuary" row goes. */
export function conceptFeedPath(name: string): string {
  return `/community?tab=feed&feed=all&q=${encodeURIComponent(name)}`
}

/** The posts that name a concept, in its title or excerpt, as a whole word or phrase. */
export function postsNaming(posts: readonly CommunityPost[], name: string): CommunityPost[] {
  const words = fold(name).trim()
  if (words.length < 3) return []
  const escaped = words.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+')
  const re = new RegExp(`(^|[^a-z0-9])${escaped}($|[^a-z0-9])`)
  return posts.filter(p => re.test(fold(`${p.title} ${p.excerpt ?? ''}`)))
}

/** Where an exam page's Groups row goes: Nearby, groups only. */
export const EXAM_GROUPS_PATH = '/community?tab=nearby&layers=groups,sitting'

/**
 * What Community's card on Today says: the next meeting within reach in the
 * next three months, with when and where, else how many groups meet near the
 * city, else the plain line. Nothing is counted for a reader with no city.
 */
export function todayCardLine(
  near: readonly { item: CommunityEvent }[],
  groupsNear: number,
  city: string | null,
  today: string,
): { title: string | null; line: string } {
  const next = withinMonths(near, today, SOON_MONTHS)[0]?.item
  if (next) {
    const where = next.location ? ` · ${next.location.city}` : ''
    return { title: next.title, line: `${countdownLabel(next, today)}${where}` }
  }
  if (city && groupsNear > 0) {
    return { title: null, line: `${groupsNear} ${groupsNear === 1 ? 'group meets' : 'groups meet'} near ${city}` }
  }
  return { title: null, line: 'Meetings and groups of actuaries near you' }
}

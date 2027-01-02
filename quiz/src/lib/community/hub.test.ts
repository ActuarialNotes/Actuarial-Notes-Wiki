import { describe, expect, it } from 'vitest'
import type { CommunityPost } from './feed'
import type { MediaItem } from './media'
import type { CommunityEvent, CommunityPlace, Home } from './places'
import { COMMUNITY_EVENTS } from '@/data/communityEvents'
import { COMMUNITY_PLACES } from '@/data/communityPlaces'
import { homeCities } from './places'
import {
  cityFromKey,
  cityFromTimeZone,
  conceptFeedPath,
  feedEntries,
  feedFilterOptions,
  filterFeed,
  followsAnything,
  groupBody,
  inCity,
  itemPath,
  layersParam,
  mediaTopics,
  monthsAhead,
  onlineStrip,
  postsNaming,
  rankGroups,
  resolveFeedFilter,
  resolveFollowKind,
  resolveHubTab,
  resolveLayers,
  searchFeed,
  todayCardLine,
  toggleLayer,
  withinMonths,
  reachWords,
} from './hub'

const TORONTO = { city: 'Toronto', region: 'ON', country: 'CA', lat: 43.65, lng: -79.38 }
const CHICAGO = { city: 'Chicago', region: 'IL', country: 'US', lat: 41.88, lng: -87.63 }

const event = (id: string, start: string, location = TORONTO): CommunityEvent => ({
  id,
  title: id,
  host: 'x',
  start,
  end: null,
  venue: null,
  location,
  virtual: false,
  hybrid: false,
  url: 'https://example.org',
  summary: '',
  source: 'https://example.org',
  checked: '2026-12-01',
})

const place = (over: Partial<CommunityPlace>): CommunityPlace => ({
  id: 'p',
  name: 'A group',
  short: null,
  kind: 'local-club',
  online: false,
  url: 'https://example.org',
  eventsUrl: null,
  location: TORONTO,
  covers: null,
  description: '',
  source: 'https://example.org',
  checked: '2026-12-01',
  ...over,
})

const post = (id: string, title: string, at: string, topics: CommunityPost['topics'] = []): CommunityPost => ({
  id,
  source: 'reddit',
  title,
  author: null,
  createdAt: new Date(at),
  url: 'https://reddit.com',
  comments: 0,
  score: 0,
  flair: null,
  excerpt: null,
  topics,
})

const media = (id: string, title: string, at: string, feed = 'f'): MediaItem => ({
  id,
  feed,
  kind: 'episode',
  title,
  publishedAt: new Date(at),
  url: 'https://example.org',
  image: null,
  seconds: null,
  audio: null,
  youtubeId: null,
  excerpt: null,
  body: [],
})

describe('resolveHubTab', () => {
  it('opens on Nearby', () => expect(resolveHubTab(null, null)).toBe('nearby'))
  it('keeps the tab last used', () => expect(resolveHubTab(null, 'feed')).toBe('feed'))
  it('sends each old tab to the one that holds it', () => {
    expect(resolveHubTab('events', null)).toBe('nearby')
    expect(resolveHubTab('groups', null)).toBe('nearby')
    expect(resolveHubTab('calendar', null)).toBe('following')
    expect(resolveHubTab('people', null)).toBe('following')
    expect(resolveHubTab('media', null)).toBe('feed')
    expect(resolveHubTab('posts', 'following')).toBe('feed')
  })
  it('reads an old tab stored before the change', () => expect(resolveHubTab(null, 'calendar')).toBe('following'))
})

describe('layers', () => {
  it('opens with all three', () => expect(resolveLayers(null, null, null)).toEqual({ events: true, groups: true, sitting: true }))
  it('reads the address', () => expect(resolveLayers('groups', null, null)).toEqual({ events: false, groups: true, sitting: false }))
  it('an old tab turns its own layer on alone', () => {
    expect(resolveLayers(null, 'events', 'groups')).toEqual({ events: true, groups: false, sitting: true })
  })
  it('never has events and groups both off', () => {
    expect(resolveLayers('sitting', null, null)).toEqual({ events: true, groups: true, sitting: true })
    expect(toggleLayer({ events: true, groups: false, sitting: true }, 'events')).toEqual({ events: false, groups: true, sitting: true })
  })
  it('writes nothing for the default', () => {
    expect(layersParam({ events: true, groups: true, sitting: true })).toBeNull()
    expect(layersParam({ events: false, groups: true, sitting: true })).toBe('groups,sitting')
  })
})

describe('withinMonths', () => {
  const rows = [event('a', '2027-01-10'), event('b', '2027-03-19'), event('c', '2027-03-20')].map(item => ({ item, km: 0 }))
  it('keeps what starts in the next three months', () => {
    expect(monthsAhead('2026-12-19', 3)).toBe('2027-03-19')
    expect(withinMonths(rows, '2026-12-19', 3).map(r => r.item.id)).toEqual(['a', 'b'])
  })
  it('keeps everything with no cut-off', () => expect(withinMonths(rows, '2026-12-19', null)).toHaveLength(3))
})

describe('inCity', () => {
  it('narrows the list to a mark', () => {
    const rows = [event('t', '2027-01-01'), event('c', '2027-01-01', CHICAGO)].map(item => ({ item, km: 0 }))
    expect(inCity(rows, 'Chicago').map(r => r.item.id)).toEqual(['c'])
    expect(inCity(rows, null)).toHaveLength(2)
  })
})

describe('groups', () => {
  it('reads a body off a name', () => {
    expect(groupBody(place({ kind: 'regional-affiliate', name: 'Ontario Casualty Actuaries' }))).toBe('CAS')
    expect(groupBody(place({ name: 'SOA Toronto Section' }))).toBe('SOA')
    expect(groupBody(place({ name: 'Canadian Institute of Actuaries' }))).toBe('CIA')
    expect(groupBody(place({ name: 'Actuarial Club of Toronto' }))).toBeNull()
    expect(groupBody(place({ name: 'Casablanca club' }))).toBeNull()
  })
  it('puts the reader’s own body first and keeps the order otherwise', () => {
    const rows = [
      place({ id: 'club', name: 'Club' }),
      place({ id: 'soa', name: 'SOA section' }),
      place({ id: 'cas', name: 'CAS affiliate' }),
    ].map(item => ({ item, km: 1 }))
    expect(rankGroups(rows, 'CAS').map(r => r.item.id)).toEqual(['cas', 'club', 'soa'])
    expect(rankGroups(rows, null).map(r => r.item.id)).toEqual(['club', 'soa', 'cas'])
  })
  it('puts student groups first along the online strip', () => {
    const rows = [place({ id: 'forum', kind: 'forum' }), place({ id: 'student', kind: 'student' })].map(item => ({ item, km: null }))
    expect(onlineStrip(rows).map(r => r.item.id)).toEqual(['student', 'forum'])
  })
})

describe('following', () => {
  it('opens on the first kind followed', () => {
    expect(resolveFollowKind(null, { events: 0, groups: 2, people: 0, feeds: 1 })).toBe('groups')
    expect(resolveFollowKind('feeds', { events: 3, groups: 0, people: 0, feeds: 0 })).toBe('feeds')
    expect(resolveFollowKind(null, { events: 0, groups: 0, people: 0, feeds: 0 })).toBe('events')
  })
  it('knows when nothing is followed', () => {
    expect(followsAnything({ events: 0, groups: 0, people: 0, feeds: 0 })).toBe(false)
    expect(followsAnything({ events: 0, groups: 0, people: 1, feeds: 0 })).toBe(true)
  })
})

describe('feed', () => {
  const posts = [post('p1', 'Passed Exam 5!', '2026-12-18T10:00:00Z', ['exam-5', 'exams']), post('p2', 'Salary thread', '2026-12-17T10:00:00Z')]
  const items = [media('m1', 'Reserving with chain ladder', '2026-12-18T12:00:00Z'), media('m2', 'Careers in pensions', '2026-12-01T00:00:00Z', 'g')]
  const entries = feedEntries(posts, items)
  it('merges posts and media, newest first', () => {
    expect(entries.map(e => e.id)).toEqual(['media:m1', 'post:p1', 'post:p2', 'media:m2'])
  })
  it('tags media by the topic patterns', () => {
    expect(mediaTopics({ title: 'Studying for Exam 5', excerpt: null })).toContain('exam-5')
  })
  it('filters', () => {
    expect(filterFeed(entries, 'posts', []).every(e => e.kind === 'post')).toBe(true)
    expect(filterFeed(entries, 'watch', []).every(e => e.kind === 'media')).toBe(true)
    expect(filterFeed(entries, 'mine', ['exam-5']).map(e => e.id)).toEqual(['post:p1'])
    expect(filterFeed(entries, 'mine', ['exam-5'], ['g']).map(e => e.id)).toEqual(['post:p1', 'media:m2'])
  })
  it('opens on Your exams only for a reader with exams', () => {
    expect(resolveFeedFilter(null, null, ['exam-5'])).toBe('mine')
    expect(resolveFeedFilter(null, null, [])).toBe('all')
    expect(resolveFeedFilter('mine', null, [])).toBe('all')
    expect(resolveFeedFilter('video', null, [])).toBe('watch')
    expect(feedFilterOptions([]).map(o => o.value)).toEqual(['all', 'posts', 'watch'])
  })
  it('searches every word', () => {
    expect(searchFeed(entries, 'chain ladder').map(e => e.id)).toEqual(['media:m1'])
    expect(searchFeed(entries, '')).toHaveLength(4)
  })
})

describe('the city', () => {
  const cities = homeCities(COMMUNITY_PLACES, COMMUNITY_EVENTS)
  it('is guessed from the time zone', () => {
    expect(cityFromTimeZone('America/Toronto', cities)?.label).toBe('Toronto, ON')
    expect(cityFromTimeZone('America/Chicago', cities)?.label).toMatch(/^Chicago,/)
    expect(cityFromTimeZone('Etc/UTC', cities)).toBeNull()
    expect(cityFromTimeZone(undefined, cities)).toBeNull()
  })
  it('is kept by its label', () => {
    const toronto = cities.find(c => c.label === 'Toronto, ON') as Home
    expect(cityFromKey('Toronto, ON', cities)).toEqual(toronto)
    expect(cityFromKey('Atlantis', cities)).toBeNull()
    expect(cityFromKey(4, cities)).toBeNull()
  })
})

describe('links', () => {
  it('gives an event and a group an address', () => {
    expect(itemPath('event', 'cas spring')).toBe('/community/event/cas%20spring')
    expect(itemPath('group', 'act')).toBe('/community/group/act')
  })
  it('sends a concept to the Feed, searched', () => expect(conceptFeedPath('Loss Ratio')).toBe('/community?tab=feed&feed=all&q=Loss%20Ratio'))
  it('finds the posts that name a concept', () => {
    const p = [post('a', 'Help with the loss ratio method', '2026-12-01'), post('b', 'Glossary', '2026-12-01'), post('c', 'lossratio', '2026-12-01')]
    expect(postsNaming(p, 'Loss Ratio').map(x => x.id)).toEqual(['a'])
    expect(postsNaming(p, 'GL')).toEqual([])
  })
})

describe('todayCardLine', () => {
  const ev = (id: string, start: string, city: string | null) =>
    ({ item: { id, title: `Meeting ${id}`, start, end: null, location: city ? { city, lat: 0, lng: 0 } : null } as unknown as CommunityEvent })
  it('names the next meeting within three months', () => {
    expect(todayCardLine([ev('a', '2026-12-21', 'Toronto')], 4, 'Toronto, ON', '2026-12-19'))
      .toEqual({ title: 'Meeting a', line: 'In 2 days · Toronto' })
  })
  it('counts groups when no meeting is soon', () => {
    expect(todayCardLine([ev('a', '2027-06-01', 'Toronto')], 1, 'Toronto, ON', '2026-12-19'))
      .toEqual({ title: null, line: '1 group meets near Toronto, ON' })
  })
  it('falls back to the plain line', () => {
    expect(todayCardLine([], 3, null, '2026-12-19').line).toBe('Meetings and groups of actuaries near you')
  })
})

describe('reachWords', () => {
  it('says how far Nearby looks', () => {
    expect(reachWords(1000)).toBe('Within 1,000 km')
    expect(reachWords(null)).toBe('Any distance')
  })
})

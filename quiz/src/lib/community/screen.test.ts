import { describe, expect, it } from 'vitest'
import type { CommunityPost } from './feed'
import type { CommunityEvent, CommunityPlace, Home } from './places'
import {
  eventLists,
  examTopics,
  filterPosts,
  groupFilterOptions,
  groupLists,
  inGroupFilter,
  hostName,
  kmLabel,
  nextMeeting,
  postFilterOptions,
  resolveGroupFilter,
  resolvePostFilter,
  resolveTab,
} from './screen'

const TORONTO = { city: 'Toronto', region: 'ON', country: 'CA', lat: 43.6532, lng: -79.3832 }
const WATERLOO = { city: 'Waterloo', region: 'ON', country: 'CA', lat: 43.4643, lng: -80.5204 }
const CHICAGO = { city: 'Chicago', region: 'IL', country: 'US', lat: 41.8781, lng: -87.6298 }
const HOME: Home = { label: 'Toronto, ON', lat: TORONTO.lat, lng: TORONTO.lng, region: 'ON', country: 'CA' }

const event = (over: Partial<CommunityEvent>): CommunityEvent => ({
  id: 'e',
  title: 'Meeting',
  host: 'x',
  start: '2026-12-05',
  end: null,
  venue: null,
  location: TORONTO,
  virtual: false,
  hybrid: false,
  url: 'https://example.org',
  summary: 'A meeting.',
  source: 'https://example.org',
  checked: '2026-10-19',
  ...over,
})

const place = (over: Partial<CommunityPlace>): CommunityPlace => ({
  id: 'p',
  name: 'Club',
  short: null,
  kind: 'local-club',
  online: false,
  url: 'https://example.org',
  eventsUrl: null,
  location: TORONTO,
  covers: null,
  description: 'A club.',
  source: 'https://example.org',
  checked: '2026-10-19',
  ...over,
})

const post = (id: string, topics: CommunityPost['topics']): CommunityPost => ({
  id,
  source: 'reddit',
  title: id,
  author: null,
  createdAt: new Date('2026-11-30T12:00:00Z'),
  url: `https://www.reddit.com/r/actuary/comments/${id}/`,
  comments: 0,
  score: 0,
  flair: null,
  excerpt: null,
  topics,
})

describe('resolveTab', () => {
  it('takes the address, then the last tab, then Events', () => {
    expect(resolveTab('posts', 'groups')).toBe('posts')
    expect(resolveTab(null, 'groups')).toBe('groups')
    expect(resolveTab('nope', 'nope')).toBe('events')
    expect(resolveTab(null, undefined)).toBe('events')
  })
})

describe('the reader\'s exams', () => {
  it('maps progress keys to topics, once each, skipping requirements with none', () => {
    expect(examTopics(['CAS-5', 'MAS-II', 'CAS-DA', 'CAS-5'])).toEqual(['exam-5', 'exam-mas-ii'])
    expect(examTopics(['P', 'FM'])).toEqual(['exam-p', 'exam-fm'])
    expect(examTopics([])).toEqual([])
  })

  it('leads the filter with Your exams only when there are some', () => {
    expect(postFilterOptions(['exam-5'])[0]).toEqual({ value: 'mine', label: 'Your exams' })
    expect(postFilterOptions([])[0]).toEqual({ value: 'all', label: 'All' })
  })

  it('opens Posts on Your exams, and on All for a reader with none', () => {
    expect(resolvePostFilter(null, undefined, ['exam-5'])).toBe('mine')
    expect(resolvePostFilter(null, undefined, [])).toBe('all')
    expect(resolvePostFilter('mine', undefined, [])).toBe('all')
    expect(resolvePostFilter('careers', 'all', ['exam-5'])).toBe('careers')
    expect(resolvePostFilter(null, 'careers', ['exam-5'])).toBe('careers')
    expect(resolvePostFilter('bogus', 'bogus', ['exam-5'])).toBe('mine')
  })

  it('filters posts by the reader\'s exams, a topic or nothing', () => {
    const posts = [post('a', ['exams', 'exam-5']), post('b', ['careers']), post('c', ['exams', 'exam-fm'])]
    expect(filterPosts(posts, 'mine', ['exam-5']).map(p => p.id)).toEqual(['a'])
    expect(filterPosts(posts, 'exams', ['exam-5']).map(p => p.id)).toEqual(['a', 'c'])
    expect(filterPosts(posts, 'all', []).map(p => p.id)).toEqual(['a', 'b', 'c'])
  })
})

describe('eventLists', () => {
  const events = [
    event({ id: 'past', start: '2026-11-01' }),
    event({ id: 'chicago', start: '2026-12-01', location: CHICAGO }),
    event({ id: 'here', start: '2026-12-10' }),
    event({ id: 'web', start: '2026-12-02', virtual: true, location: null }),
    event({ id: 'hybrid-far', start: '2026-12-03', location: CHICAGO, hybrid: true }),
  ]

  it('splits by distance from the reader\'s city, dropping what has passed', () => {
    const l = eventLists(events, '2026-11-30', HOME, 250)
    expect(l.near.map(n => n.item.id)).toEqual(['here'])
    expect(l.online.map(n => n.item.id)).toEqual(['web', 'hybrid-far'])
    expect(l.farther.map(n => n.item.id)).toEqual(['chicago'])
    expect(l.farther[0].km).toBeGreaterThan(600)
  })

  it('lists the events near the reader soonest first, not nearest first', () => {
    const near = [
      event({ id: 'later-here', start: '2027-06-01' }),
      event({ id: 'sooner-farther', start: '2027-01-15', location: { lat: HOME.lat + 1, lng: HOME.lng } }),
    ]
    const l = eventLists(near, '2026-11-30', HOME, 250)
    expect(l.near.map(n => n.item.id)).toEqual(['sooner-farther', 'later-here'])
  })

  it('puts everything in person under Farther, soonest first, with no city', () => {
    const l = eventLists(events, '2026-11-30', null, 250)
    expect(l.near).toEqual([])
    expect(l.online.map(n => n.item.id)).toEqual(['web', 'hybrid-far'])
    expect(l.farther.map(n => [n.item.id, n.km])).toEqual([['chicago', null], ['here', null]])
  })
})

describe('groupLists', () => {
  const places = [
    place({ id: 'forum', kind: 'forum', online: true, location: null }),
    place({ id: 'occa', kind: 'regional-affiliate', location: null, covers: 'Ontario' }),
    place({ id: 'waterloo', kind: 'student', location: WATERLOO }),
    place({ id: 'toronto' }),
    place({ id: 'chicago', location: CHICAGO }),
    place({ id: 'cane', kind: 'regional-affiliate', location: null, covers: 'Massachusetts' }),
  ]

  it('gathers the clubs in reach and the affiliate serving the province under Near', () => {
    const l = groupLists(places, HOME, 250)
    expect(l.near.map(n => n.item.id)).toEqual(['toronto', 'waterloo', 'occa'])
    expect(l.near[2].km).toBeNull()
    expect(l.online.map(n => n.item.id)).toEqual(['forum'])
    expect(l.elsewhere.map(n => n.item.id)).toEqual(['chicago', 'cane'])
  })

  it('has nothing near with no city', () => {
    const l = groupLists(places, null, 250)
    expect(l.near).toEqual([])
    expect(l.elsewhere).toHaveLength(5)
  })

  it('puts the national bodies of the reader\'s country under Near, and others elsewhere', () => {
    const bodies = [
      place({ id: 'cia', kind: 'society', location: null, country: 'CA' }),
      place({ id: 'dav', kind: 'society', location: null, country: 'DE' }),
    ]
    const l = groupLists(bodies, HOME, 250)
    expect(l.near.map(n => n.item.id)).toEqual(['cia'])
    expect(l.elsewhere.map(n => n.item.id)).toEqual(['dav'])
  })
})

describe('the Groups kind filter', () => {
  const places = [
    place({ id: 'a', kind: 'society', location: null }),
    place({ id: 'b', kind: 'local-club' }),
    place({ id: 'c', kind: 'regional-affiliate', location: null, covers: 'Ontario' }),
    place({ id: 'd', kind: 'webinars', online: true, location: null }),
    place({ id: 'e', kind: 'media', online: true, location: null }),
  ]

  it('reads the address, then the last choice, then All', () => {
    expect(resolveGroupFilter('clubs', 'media')).toBe('clubs')
    expect(resolveGroupFilter(null, 'media')).toBe('media')
    expect(resolveGroupFilter('nonsense', 'also nonsense')).toBe('all')
  })

  it('counts each kind and offers only the kinds the catalogue holds', () => {
    expect(groupFilterOptions(places).map(o => [o.value, o.count])).toEqual([
      ['all', 5],
      ['societies', 1],
      ['clubs', 2],
      ['media', 2],
    ])
  })

  it('takes local clubs and CAS affiliates together, and webinars with media', () => {
    expect(places.filter(p => inGroupFilter(p, 'clubs')).map(p => p.id)).toEqual(['b', 'c'])
    expect(places.filter(p => inGroupFilter(p, 'media')).map(p => p.id)).toEqual(['d', 'e'])
    expect(places.filter(p => inGroupFilter(p, 'all'))).toHaveLength(5)
  })
})

describe('hosts and meetings', () => {
  const club = place({ id: 'caa', name: 'Chicago Actuarial Association' })
  const events = [event({ id: 'a', host: 'caa', start: '2027-05-11' }), event({ id: 'old', host: 'caa', start: '2026-01-01' })]

  it('names a host from the catalogue, or as the event names it', () => {
    expect(hostName(events[0], [club])).toBe('Chicago Actuarial Association')
    expect(hostName(event({ host: 'Society of Actuaries' }), [club])).toBe('Society of Actuaries')
  })

  it('finds a group\'s next meeting', () => {
    expect(nextMeeting(club, events, '2026-11-30')?.id).toBe('a')
    expect(nextMeeting(club, events, '2027-06-01')).toBeNull()
  })

  it('labels a distance, and none in the reader\'s own city', () => {
    expect(kmLabel(3)).toBeNull()
    expect(kmLabel(null)).toBeNull()
    expect(kmLabel(94.4)).toBe('94 km')
    expect(kmLabel(1236)).toBe('1,240 km')
  })
})

describe('kind colours', () => {
  it('gives every kind of group the colour of its filter, all different', async () => {
    const { GROUP_FILTER_COLOUR, kindColour } = await import('./screen')
    const { PLACE_KIND_LABEL } = await import('./places')
    for (const kind of Object.keys(PLACE_KIND_LABEL) as (keyof typeof PLACE_KIND_LABEL)[]) {
      expect(Object.values(GROUP_FILTER_COLOUR)).toContain(kindColour(kind))
    }
    expect(new Set(Object.values(GROUP_FILTER_COLOUR)).size).toBe(Object.keys(GROUP_FILTER_COLOUR).length)
  })

  it('colours an event by its organiser, by id or by name, and not one outside the catalogue', async () => {
    const { eventColour, kindColour } = await import('./screen')
    const { COMMUNITY_PLACES } = await import('@/data/communityPlaces')
    const { COMMUNITY_EVENTS } = await import('@/data/communityEvents')
    const byName = COMMUNITY_EVENTS.find(e => e.host === 'Society of Actuaries')
    if (byName) expect(eventColour(byName, COMMUNITY_PLACES)?.colour).toBe(kindColour('society'))
    const stranger = { ...COMMUNITY_EVENTS[0], host: 'Nobody in the catalogue' }
    expect(eventColour(stranger, COMMUNITY_PLACES)).toBeNull()
  })
})

import { describe, expect, it } from 'vitest'
import {
  groupPlaces, hostOf, jobCities, jobsIn, parseJobsFeed, postedLabel, postingFrom, postingsCount, servesCountry, unplacedJobs, visiblePlaces,
  type JobPlace, type JobPosting,
} from './jobs'

const place = (over: Partial<JobPlace>): JobPlace => ({
  id: 'x', name: 'X', kind: 'board', url: 'https://www.example.com/jobs', countries: [], worldwide: false, entryLevel: false,
  description: 'Lists jobs.', source: 'https://www.example.com/jobs', checked: '2026-12-19', ...over,
})

const soa = place({ id: 'soa', kind: 'society', body: 'SOA', countries: ['US', 'CA'], entryLevel: true })
const cas = place({ id: 'cas', kind: 'society', body: 'CAS', countries: ['US', 'CA'] })
const cia = place({ id: 'cia', kind: 'society', body: 'CIA', countries: ['CA'] })
const rec = place({ id: 'rec', kind: 'recruiter', countries: ['US'], entryLevel: true })
const board = place({ id: 'board', kind: 'board' })
const ALL = [rec, soa, cas, cia, board]

describe('servesCountry', () => {
  it('takes a place naming no country as anywhere', () => {
    expect(servesCountry(board, 'GB')).toBe(true)
    expect(servesCountry(rec, 'CA')).toBe(false)
    expect(servesCountry(rec, null)).toBe(true)
  })
})

describe('visiblePlaces', () => {
  it('lists the societies, then boards, then recruiters, the exam’s own society first', () => {
    expect(visiblePlaces(ALL, { country: null, students: false, body: 'CAS' }).map(p => p.id))
      .toEqual(['cas', 'soa', 'cia', 'board', 'rec'])
  })
  it('keeps the authored order with no body', () => {
    expect(visiblePlaces(ALL, { country: null, students: false, body: null }).map(p => p.id))
      .toEqual(['soa', 'cas', 'cia', 'board', 'rec'])
  })
  it('narrows to a country and to student roles', () => {
    expect(visiblePlaces(ALL, { country: 'CA', students: false, body: null }).map(p => p.id))
      .toEqual(['soa', 'cas', 'cia', 'board'])
    expect(visiblePlaces(ALL, { country: null, students: true, body: null }).map(p => p.id))
      .toEqual(['soa', 'rec'])
  })
})

describe('groupPlaces', () => {
  it('drops an empty heading', () => {
    expect(groupPlaces([soa, rec]).map(g => g.heading)).toEqual(['Career centres', 'Recruiters'])
  })
})


describe('hostOf', () => {
  it('names the host', () => expect(hostOf('https://www.dwsimpson.com/jobs')).toBe('dwsimpson.com'))
})

const posting = (over: Partial<JobPosting>): JobPosting => ({
  id: 'a', title: 'Actuarial Analyst', employer: 'Acme', source: 'cas', url: 'https://x.org/1', posted: '2026-12-17', location: null, places: [], ...over,
})
const chicago = { lat: 41.88, lng: -87.63, label: 'Chicago, IL', country: 'US' }
const nyc = { lat: 40.71, lng: -74, label: 'New York, NY', country: 'US' }

describe('the postings', () => {
  const jobs = [
    posting({ id: '1', places: [chicago] }),
    posting({ id: '2', places: [chicago, nyc] }),
    posting({ id: '3', places: [] }),
  ]
  it('marks each city with a posting, the busiest first, a posting in two cities in each', () => {
    expect(jobCities(jobs).map(c => [c.home.label, c.count])).toEqual([['Chicago, IL', 2], ['New York, NY', 1]])
  })
  it('lists a city’s postings, and the ones with no city apart', () => {
    expect(jobsIn(jobs, 'New York, NY').map(j => j.id)).toEqual(['2'])
    expect(unplacedJobs(jobs).map(j => j.id)).toEqual(['3'])
  })
  it('counts', () => {
    expect(postingsCount(96, 47)).toBe('96 jobs in 47 cities')
    expect(postingsCount(1, 1)).toBe('1 job in 1 city')
    expect(postingsCount(0, 0)).toBe('')
  })
  it('dates a posting', () => {
    const now = new Date(2026, 11, 19, 15)
    expect(postedLabel('2026-12-19', now)).toBe('Posted today')
    expect(postedLabel('2026-12-18', now)).toBe('Posted yesterday')
    expect(postedLabel('2026-12-03', now)).toBe('Posted Dec 3')
    expect(postedLabel('2025-07-31', now)).toBe('Posted Jul 31, 2025')
    expect(postedLabel(null, now)).toBe('')
  })
  it('says who a posting is from, a recruiter’s through it', () => {
    const sources = [{ id: 'dwsimpson', name: 'DW Simpson', ok: true, count: 1 }]
    expect(postingFrom(posting({}), sources)).toBe('Acme')
    expect(postingFrom(posting({ employer: null, source: 'dwsimpson' }), sources)).toBe('Through DW Simpson')
  })
})

describe('parseJobsFeed', () => {
  it('keeps what is well formed and drops the rest', () => {
    const feed = parseJobsFeed({
      jobs: [
        { id: '1', title: 'Actuary', employer: 'Acme', source: 'cas', url: 'https://x.org/1', posted: '2026-12-01', location: 'Chicago, IL', places: [chicago, { lat: 999, lng: 0, label: 'Bad' }] },
        { id: '2', title: 'Actuary', source: 'cas', url: 'javascript:alert(1)', places: [] },
        { id: '3', title: '', source: 'cas', url: 'https://x.org/3' },
        'nonsense',
      ],
      sources: [{ id: 'cas', name: 'CAS Career Center', ok: true, count: 1 }, { id: 'x' }],
      asOf: '2026-12-19T00:00:00Z',
    })
    expect(feed.jobs.map(j => j.id)).toEqual(['1'])
    expect(feed.jobs[0].places).toEqual([chicago])
    expect(feed.sources.map(s => s.id)).toEqual(['cas'])
    expect(parseJobsFeed(null)).toEqual({ jobs: [], sources: [], asOf: null })
  })
})

import { describe, expect, it } from 'vitest'
import {
  NO_FILTER, applyPlace, choicesIn, companyCounts, countryWithoutPostings, filterCounts, filterJobs, regionCounts, regionName, regionOf, filterLabel, groupPlaces, hostOf, jobCities, jobsIn, parseJobsFeed, parseTags, postedLabel, postingFrom,
  placeCountries, placesCountry, postingsCount, remoteJobs, readJobFilter, servesCountry, tagGroups, tagPieces, unplacedJobs, visiblePlaces, writeJobFilter,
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

describe('countryWithoutPostings', () => {
  const at = (country: string) => ({ places: [{ label: 'x', lat: 0, lng: 0, country }] })
  it('names the reader’s country when no posting is in it and a place to look is', () => {
    expect(countryWithoutPostings([at('US'), at('NL')], ALL, 'CA')).toBe('CA')
  })
  it('says nothing when a posting is there, nothing names the country, or nothing is in yet', () => {
    expect(countryWithoutPostings([at('US'), at('CA')], ALL, 'CA')).toBe(null)
    expect(countryWithoutPostings([at('US')], ALL, 'DE')).toBe(null)
    expect(countryWithoutPostings([], ALL, 'CA')).toBe(null)
    expect(countryWithoutPostings([at('US')], ALL, null)).toBe(null)
    // A posting off the map names no country: it doesn't count as one there.
    expect(countryWithoutPostings([{ places: [] }], ALL, 'CA')).toBe('CA')
  })
})

describe('placesCountry', () => {
  const asp = place({ id: 'asp', kind: 'society', countries: ['PH'] })
  it('lists the countries the places name, once each', () => {
    expect(placeCountries([...ALL, asp])).toEqual(['US', 'CA', 'PH'])
  })
  it('opens on the reader’s country only when a place names it', () => {
    expect(placesCountry([...ALL, asp], 'PH')).toBe('PH')
    expect(placesCountry([...ALL, asp], 'DE')).toBe(null)
    expect(placesCountry([...ALL, asp], null)).toBe(null)
  })
  it('puts the places naming the country first within their kind', () => {
    const anywhere = place({ id: 'anywhere', kind: 'society' })
    expect(visiblePlaces([anywhere, ...ALL, asp], { country: 'PH', students: false, body: 'CAS' }).map(p => p.id))
      .toEqual(['asp', 'anywhere', 'board'])
  })
})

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


describe('applyPlace', () => {
  const at = (url: string, employer: string | null) => applyPlace({ url, employer })
  it('names the host while it fits the button', () => {
    expect(at('https://careers.ey.com/job/1', 'EY')).toBe('careers.ey.com')
    expect(at('https://www.eamesconsulting.com/jobs/1', null)).toBe('eamesconsulting.com')
  })
  it('says whose site it is when the host is too long', () => {
    expect(at('https://fa-errt-saasfaprod1.fa.ocs.oraclecloud.com/x', 'SCOR')).toBe('SCOR’s site')
    expect(at('https://travelers.wd5.myworkdayjobs.com/x', 'Travelers')).toBe('Travelers’ site')
    expect(at('https://careers.bluecrossmn.com/x', 'Blue Cross and Blue Shield of Minnesota')).toBe('the company’s site')
    expect(at('https://a-very-long-recruiter-host.example.com/x', null)).toBe('the posting’s site')
  })
})

describe('hostOf', () => {
  it('names the host', () => expect(hostOf('https://www.dwsimpson.com/jobs')).toBe('dwsimpson.com'))
})

const posting = (over: Partial<JobPosting>): JobPosting => ({
  id: 'a', title: 'Actuarial Analyst', employer: 'Acme', source: 'cas', url: 'https://x.org/1', posted: '2026-12-17', location: null, places: [], remote: false, tags: { level: 'experienced' }, ...over,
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
  it('counts a posting as remote when its source says so or it names no city', () => {
    const mixed = [...jobs, posting({ id: '4', places: [], remote: true }), posting({ id: '5', places: [chicago], remote: true })]
    expect(remoteJobs(mixed).map(j => j.id)).toEqual(['3', '4', '5'])
  })
  it('counts', () => {
    expect(postingsCount(96, 47)).toBe('96 jobs in 47 cities')
    expect(postingsCount(1, 1)).toBe('1 job in 1 city')
    expect(postingsCount(0, 0)).toBe('')
    // Every posting is counted, as the filter's Show button counts them; the remote ones are named.
    expect(postingsCount(17, 10, 9)).toBe('17 jobs · 10 cities · 9 remote')
    expect(postingsCount(2, 0, 2)).toBe('2 jobs · 2 remote')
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
        { id: '1', title: 'Actuary', employer: 'Acme', source: 'cas', url: 'https://x.org/1', posted: '2026-12-01', location: 'Chicago, IL', places: [chicago, { lat: 999, lng: 0, label: 'Bad' }], remote: 'yes' },
        { id: '2', title: 'Actuary', source: 'cas', url: 'javascript:alert(1)', places: [] },
        { id: '3', title: '', source: 'cas', url: 'https://x.org/3' },
        'nonsense',
      ],
      sources: [{ id: 'cas', name: 'CAS Career Center', ok: true, count: 1 }, { id: 'x' }],
      asOf: '2026-12-19T00:00:00Z',
    })
    expect(feed.jobs.map(j => j.id)).toEqual(['1'])
    expect(feed.jobs[0].places).toEqual([chicago])
    expect(feed.jobs[0].remote).toBe(false)
    expect(feed.sources.map(s => s.id)).toEqual(['cas'])
    expect(parseJobsFeed(null)).toEqual({ jobs: [], sources: [], asOf: null })
  })
})

describe('tags and filters', () => {
  it('parses tags field by field, leaving out what the app doesn’t know', () => {
    expect(parseTags({ level: 'student', area: 'life', exams: ['P', 'XYZ', 'P'], designations: ['ASA', 'CFA'], examCount: 2, french: true }))
      .toEqual({ level: 'student', area: 'life', exams: ['P'], designations: ['ASA'], examCount: 2, french: true })
    expect(parseTags(null)).toEqual({ level: 'experienced' })
    expect(parseTags({ level: 'ceo', area: 'cyber', examCount: 99 })).toEqual({ level: 'experienced' })
  })

  it('filters by level and area, counts each choice and rides the address', () => {
    const jobs = [
      posting({ id: '1', tags: { level: 'student', area: 'pc' } }),
      posting({ id: '2', tags: { level: 'entry', area: 'life' } }),
      posting({ id: '3', tags: { level: 'student' } }),
    ]
    expect(filterJobs(jobs, { level: 'student', area: null, region: null }).map(j => j.id)).toEqual(['1', '3'])
    expect(filterJobs(jobs, { level: null, area: 'pc', region: null }).map(j => j.id)).toEqual(['1'])
    const counts = filterCounts(jobs, { level: 'student', area: null, region: null })
    expect(counts.area).toEqual({ pc: 1, life: 0, health: 0, pension: 0 })
    expect(counts.level.entry).toBe(1)
    const filter = readJobFilter(new URLSearchParams('level=entry&area=nope&x=1'))
    expect(filter).toEqual({ level: 'entry', area: null, region: null, company: null })
    expect(writeJobFilter(new URLSearchParams('x=1'), { level: null, area: 'life', region: null }).toString()).toBe('x=1&area=life')
    expect(filterLabel({ level: null, area: null, region: null })).toBe('Filter')
    expect(filterLabel({ level: 'entry', area: 'life', region: null })).toBe('Entry level · Life')
  })

  it('filters by country, province or state, read off the city', () => {
    const at = (label: string, country: string) => ({ lat: 0, lng: 0, label, country })
    const jobs = [
      posting({ id: '1', places: [at('Toronto, ON', 'CA')] }),
      posting({ id: '2', places: [at('Chicago, IL', 'US'), at('Waterloo, ON', 'CA')] }),
      posting({ id: '3', places: [at('Bloomington, IL', 'US')] }),
      posting({ id: '4', places: [at('London, United Kingdom', 'GB')] }),
      posting({ id: '5', places: [] }),
    ]
    expect(regionOf(at('Toronto, ON', 'CA'))).toBe('CA-ON')
    expect(regionOf(at('London, United Kingdom', 'GB'))).toBeNull()
    expect(regionName('US-IL')).toBe('Illinois')
    expect(regionName('CA-XX')).toBeNull()
    expect(filterJobs(jobs, { ...NO_FILTER, region: 'CA-ON' }).map(j => j.id)).toEqual(['1', '2'])
    expect(regionName('DE')).toBe('Germany')
    expect(filterJobs(jobs, { ...NO_FILTER, region: 'GB' }).map(j => j.id)).toEqual(['4'])
    expect(filterJobs(jobs, { ...NO_FILTER, region: 'CA' }).map(j => j.id)).toEqual(['1', '2'])
    expect(regionCounts(jobs, NO_FILTER)).toEqual([
      { region: 'CA', name: 'Canada', count: 2 },
      { region: 'US', name: 'United States', count: 2 },
      { region: 'GB', name: 'United Kingdom', count: 1 },
      { region: 'CA-ON', name: 'Ontario', count: 2 },
      { region: 'US-IL', name: 'Illinois', count: 2 },
    ])
    // The country being looked at leads, its own provinces or states under it.
    expect(regionCounts(jobs, NO_FILTER, 'US').map(r => r.region)).toEqual(['US', 'US-IL', 'CA', 'GB', 'CA-ON'])
    expect(regionCounts(jobs, NO_FILTER, 'GB').map(r => r.region)[0]).toBe('GB')
    expect(readJobFilter(new URLSearchParams('region=CA-ON')).region).toBe('CA-ON')
    expect(readJobFilter(new URLSearchParams('region=ON')).region).toBeNull()
    expect(writeJobFilter(new URLSearchParams(), { ...NO_FILTER, region: 'US-IL' }).toString()).toBe('region=US-IL')
    expect(filterLabel({ level: 'entry', area: null, region: 'CA-ON' })).toBe('Entry level · Ontario')
  })

  it('offers only the levels and areas the postings have', () => {
    expect(choicesIn([posting({ tags: { level: 'experienced', area: 'pc' } }), posting({ tags: { level: 'experienced' } })])).toEqual({ levels: ['experienced'], areas: ['pc'] })
    expect(choicesIn([])).toEqual({ levels: [], areas: [] })
  })

  it('filters by company, the employer as the source names it', () => {
    const jobs = [
      posting({ id: '1', employer: 'Intact' }),
      posting({ id: '2', employer: 'Aviva' }),
      posting({ id: '3', employer: 'Intact', tags: { level: 'student' } }),
      posting({ id: '4', employer: null }),
    ]
    expect(filterJobs(jobs, { ...NO_FILTER, company: 'Intact' }).map(j => j.id)).toEqual(['1', '3'])
    expect(companyCounts(jobs, NO_FILTER)).toEqual([{ company: 'Intact', count: 2 }, { company: 'Aviva', count: 1 }])
    expect(companyCounts(jobs, { ...NO_FILTER, level: 'student', company: 'Aviva' })).toEqual([{ company: 'Intact', count: 1 }, { company: 'Aviva', count: 0 }])
    expect(readJobFilter(new URLSearchParams('company=Intact')).company).toBe('Intact')
    expect(readJobFilter(new URLSearchParams('company=%20')).company).toBeNull()
    expect(writeJobFilter(new URLSearchParams(), { ...NO_FILTER, company: 'Aviva' }).toString()).toBe('company=Aviva')
    expect(filterLabel({ ...NO_FILTER, level: 'entry', company: 'Intact' })).toBe('Entry level · Intact')
  })

  it('groups a posting’s tags by what they say, leaving out what it doesn’t', () => {
    const said = (tags: Parameters<typeof tagGroups>[0]) => tagGroups(tags).map(g => [g.kind, g.pieces.map(p => p.text).join(', ')])
    expect(said({ level: 'student', area: 'pc', examCount: 2, exams: ['P', '6'], designations: ['ACAS'], french: true })).toEqual([
      ['level', 'Co-op or internship'], ['area', 'Property and casualty'], ['exams', '2+ exams, Exam P, Exam 6'], ['credentials', 'ACAS'], ['language', 'In French'],
    ])
    expect(said({ level: 'entry' })).toEqual([['level', 'Entry level']])
  })

  it('prints the tags in reading order, an exam and a designation as links', () => {
    expect(tagPieces({ level: 'student', area: 'pc', examCount: 2, exams: ['P', '6'], designations: ['ACAS'], french: true })).toEqual([
      { kind: 'text', text: 'Co-op or internship' },
      { kind: 'text', text: 'Property and casualty' },
      { kind: 'text', text: '2+ exams' },
      { kind: 'exam', text: 'Exam P', page: 'Exam P-1 (SOA)' },
      { kind: 'text', text: 'Exam 6' },
      { kind: 'designation', text: 'ACAS', page: 'Associate of the Casualty Actuarial Society (ACAS)' },
      { kind: 'text', text: 'In French' },
    ])
  })
})

describe('matchesPlace', () => {
  const place = { name: 'Institut des actuaires', description: 'Offres d’emploi en actuariat.', url: 'https://www.institutdesactuaires.com/emploi' }
  it('needs every word, in the name, description or address, ignoring case and accents', async () => {
    const { matchesPlace } = await import('./jobs')
    expect(matchesPlace(place, '')).toBe(true)
    expect(matchesPlace(place, 'INSTITUT emploi')).toBe(true)
    expect(matchesPlace(place, 'institutdesactuaires.com')).toBe(true)
    expect(matchesPlace({ ...place, name: 'Société' }, 'societe')).toBe(true)
    expect(matchesPlace(place, 'institut recruiter')).toBe(false)
  })
})

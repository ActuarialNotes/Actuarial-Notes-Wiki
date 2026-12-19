import { describe, expect, it } from 'vitest'
import {
  checkedLabel, groupPlaces, hostOf, jobsCount, openingCountry, servesCountry, visiblePlaces, type JobPlace,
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

describe('openingCountry', () => {
  it('opens on the reader’s country only when a place names it', () => {
    expect(openingCountry(ALL, 'CA')).toBe('CA')
    expect(openingCountry(ALL, 'GB')).toBeNull()
    expect(openingCountry(ALL, null)).toBeNull()
  })
})

describe('words', () => {
  it('counts, dates and names the host', () => {
    expect(jobsCount(1)).toBe('1 place to look')
    expect(jobsCount(9)).toBe('9 places to look')
    expect(checkedLabel('2026-12-19')).toBe('Read Dec 19, 2026')
    expect(checkedLabel('nope')).toBe('')
    expect(hostOf('https://www.dwsimpson.com/jobs')).toBe('dwsimpson.com')
  })
})

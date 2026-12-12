import { describe, expect, it } from 'vitest'
import { TRACKS } from './tracks'
import { RETIRED_COMBOS, RETIRED_EXAMS, RETIRED_SOURCES, retiredCredits } from './retiredExams'

const TRACK_IDS = new Set(TRACKS.flatMap(t => t.sections.flatMap(s => s.items.map(i => i.id))))

describe('retiredExams', () => {
  it('credits only requirements the tracks have', () => {
    const ids = [...RETIRED_EXAMS, ...RETIRED_COMBOS].flatMap(r => r.grants)
    expect(ids.filter(id => !TRACK_IDS.has(id))).toEqual([])
  })

  it('cites the body’s transition page and the day it was read for every row', () => {
    const sources = new Set(Object.values(RETIRED_SOURCES))
    for (const row of [...RETIRED_EXAMS, ...RETIRED_COMBOS]) {
      expect(sources.has(row.source)).toBe(true)
      expect(row.source.url).toMatch(/^https:\/\/www\.(soa\.org|casact\.org)\//)
      expect(row.source.checked).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    }
    for (const row of RETIRED_EXAMS) expect(row.source).toBe(row.body === 'SOA' ? RETIRED_SOURCES.soa : RETIRED_SOURCES.cas)
  })

  it('has one row per id, and names the credit or says why there is none', () => {
    const ids = RETIRED_EXAMS.map(r => r.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const row of RETIRED_EXAMS) {
      expect(row.current.length).toBeGreaterThan(0)
      // A row with no credit says, in the page's words, what it gives instead.
      if (row.grants.length === 0) expect(row.current).toMatch(/Choice|No credit|additional course|waiver/)
    }
  })

  it('gives each requirement once, under the first row of the table that earns it', () => {
    expect(retiredCredits(['soa-mlc', 'soa-ltam'])).toEqual([{ id: 'ALTAM', rule: 'soa-ltam' }])
    expect(retiredCredits(['cas-exam-s', 'cas-exam-4'])).toEqual([
      { id: 'MAS-I', rule: 'cas-exam-s' },
      { id: 'MAS-II', rule: 'cas-exam-4' },
    ])
    expect(retiredCredits(['soa-giint'])).toEqual([])
    expect(retiredCredits(['nope'])).toEqual([])
  })

  it('gives Exam FAM only for both halves', () => {
    const fam = (ticked: string[]) => retiredCredits(ticked).some(c => c.id === 'FAM')
    expect(fam(['soa-ltam'])).toBe(false)
    expect(fam(['soa-stam'])).toBe(false)
    expect(fam(['soa-ltam', 'soa-stam'])).toBe(true)
    expect(fam(['soa-mlc', 'soa-c'])).toBe(true)
    expect(retiredCredits(['soa-mlc', 'soa-c']).find(c => c.id === 'FAM')?.rule).toBe('soa-fam-halves')
  })

  it('gives GI 302 for GIINT with GIFREU, and not for either alone', () => {
    const gi302 = (ticked: string[]) => retiredCredits(ticked).some(c => c.id === 'FSA-GI302')
    expect(gi302(['soa-gifreu'])).toBe(false)
    expect(gi302(['soa-giint'])).toBe(false)
    expect(gi302(['soa-giint', 'soa-gifreu'])).toBe(true)
  })
})

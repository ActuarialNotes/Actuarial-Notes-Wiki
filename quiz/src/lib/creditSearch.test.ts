import { describe, expect, it } from 'vitest'
import {
  CREDIT_ENTRIES,
  entryByKey,
  entryGrants,
  entryTitle,
  missingHalf,
  retiredPlan,
  searchCredit,
  waysFor,
  hasWays,
} from './creditSearch'
import { RETIRED_EXAMS } from '@/data/retiredExams'
import { TRACKS } from '@/data/tracks'

const nothing = { requirements: new Set<string>(), designations: [] }
const keys = (query: string, done = nothing) => searchCredit(query, done).flatMap(g => g.entries.map(e => e.key))
const row = (id: string) => RETIRED_EXAMS.find(r => r.id === id)!

describe('searchCredit', () => {
  it('finds a retired exam by its code and says what it counts for', () => {
    const [first] = searchCredit('MFE', nothing)
    expect(first.kind).toBe('retired')
    expect(first.entries[0].key).toBe('retired:soa-mfe')
    expect(entryGrants(first.entries[0])).toEqual(['ATPA'])
  })

  it('finds the SOA’s lettered exams the way a candidate says them', () => {
    expect(keys('Exam C')[0]).toBe('retired:soa-c')
    expect(keys('Exam S')[0]).toBe('retired:cas-exam-s')
  })

  it('finds a requirement as it is today, and leaves out one already done', () => {
    expect(keys('SRM')).toContain('req:SRM')
    expect(keys('SRM', { requirements: new Set(['SRM']), designations: [] })).not.toContain('req:SRM')
  })

  it('finds a VEE’s courses, and a designation by its name', () => {
    expect(keys('AP Economics')).toContain('route:soa-ap-economics')
    expect(keys('Institute and Faculty')).toContain('designation:IFoA')
    expect(keys('ASA', { requirements: new Set(), designations: ['ASA'] })).not.toContain('designation:ASA')
  })

  it('finds nothing for nothing', () => {
    expect(searchCredit('', nothing)).toEqual([])
  })
})

describe('entries', () => {
  it('has one entry a requirement, retired exam and designation, each with a unique key that resolves', () => {
    const all = CREDIT_ENTRIES.map(e => e.key)
    expect(new Set(all).size).toBe(all.length)
    for (const e of CREDIT_ENTRIES) {
      expect(entryByKey(e.key)).toBe(e)
      expect(entryTitle(e).length).toBeGreaterThan(0)
    }
  })

  it('grants only requirements the tracks name', () => {
    const ids = new Set(TRACKS.flatMap(t => t.sections.flatMap(s => s.items.map(i => i.id))))
    for (const e of CREDIT_ENTRIES) for (const id of entryGrants(e)) expect(ids.has(id)).toBe(true)
  })
})

describe('retiredPlan', () => {
  it('records every requirement a row grants, under the row', () => {
    const plan = retiredPlan('soa-c', [], new Set())
    expect(plan.retired).toEqual(['soa-c'])
    expect(plan.claims).toEqual([{ rule: 'soa-c', ids: ['VEE-MS', 'ASTAM'] }])
  })

  it('completes Exam FAM with the other half passed before', () => {
    expect(missingHalf(row('soa-stam'), [])).toBe('FAM-L')
    expect(missingHalf(row('soa-stam'), ['soa-ltam'])).toBeNull()
    const plan = retiredPlan('soa-stam', ['soa-ltam'], new Set(['ALTAM']))
    expect(plan.claims).toEqual([
      { rule: 'soa-stam', ids: ['ASTAM'] },
      { rule: 'soa-fam-halves', ids: ['FAM'] },
    ])
  })

  it('leaves what is done as it was done', () => {
    const plan = retiredPlan('soa-mfe', [], new Set(['ATPA']))
    expect(plan.grants).toEqual([{ id: 'ATPA', done: true, rule: 'soa-mfe' }])
    expect(plan.claims).toEqual([])
  })

  it('records nothing for a row that grants nothing', () => {
    expect(retiredPlan('cas-exam-3f', [], new Set()).claims).toEqual([])
  })
})

describe('waysFor', () => {
  it('lists the retired exams that count for a requirement', () => {
    expect(waysFor('ATPA').retired.map(r => r.id)).toEqual(['soa-ifm', 'soa-mfe', 'soa-m'])
    expect(waysFor('MAS-I').retired.map(r => r.id)).toEqual(['cas-exam-s'])
  })

  it('lists the halves that count for Exam FAM together', () => {
    const ways = waysFor('FAM')
    expect(ways.retired).toEqual([])
    expect(ways.together.map(r => r.half)).toContain('FAM-L')
    expect(ways.together.map(r => r.half)).toContain('FAM-S')
  })

  it('lists a VEE’s courses and the pathways that leave out an ACIA module', () => {
    expect(waysFor('VEE-ECON').routes.map(r => r.id)).toContain('soa-ap-economics')
    expect(waysFor('VEE-MS').routes.every(r => r.kind !== 'transition')).toBe(true)
    expect(waysFor('CIA-ACIA-M1').pathways.length).toBeGreaterThan(0)
  })

  it('has no ways for an exam only sat', () => {
    expect(hasWays(waysFor('CAS-5'))).toBe(false)
  })

  it('finds an IFoA Fellow by FIA, and an IFoA subject as another body’s exam', () => {
    expect(keys('FIA')[0]).toBe('designation:IFoA')
    const [group] = searchCredit('CS1', nothing)
    expect(group.kind).toBe('waiver')
    expect(group.entries[0].key).toBe('waiver:ifoa-cs1')
    expect(keys('CS1')).not.toContain('retired:ifoa-cs1')
  })

  it('lists the IFoA subjects among the ways to have a CAS requirement', () => {
    expect(waysFor('FM').waivers.map(r => r.code)).toEqual(['CT1', 'CM1'])
    expect(waysFor('FM').retired.every(r => !r.from)).toBe(true)
    expect(waysFor('MAS-I').together.map(r => r.code)).toEqual(expect.arrayContaining(['CS1', 'CS2', 'CT3', 'CT4', 'CT6']))
  })
})

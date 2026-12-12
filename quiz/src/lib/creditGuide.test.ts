import { describe, expect, it } from 'vitest'
import programs from '../data/ciaPrograms.json'
import { pathwayMatches, PATHWAY_RULES, veeRoutes, type Designation } from '../data/examCredits'
import type { CiaPrograms } from './ciaCourses'
import {
  answered,
  asksCandidacy,
  candidateRequirements,
  checklist,
  checklistTally,
  MAIN_DESIGNATIONS,
  OTHER_DESIGNATIONS,
  pathwayClaim,
  pathwayGroups,
  pathwaySkips,
  pathwaySummary,
  routeHeading,
} from './creditGuide'
import { DESIGNATIONS, heldFrom } from './examCreditClaims'

const data = programs as CiaPrograms
const held = (credits: string[], designations: Designation[] = [], accredited = false) =>
  heldFrom(Object.fromEntries(credits.map(id => [id, 'completed'])), { credits: [], designations, accredited })

describe('the questions', () => {
  it('offers every designation the record keeps, once', () => {
    expect([...MAIN_DESIGNATIONS, ...OTHER_DESIGNATIONS].sort()).toEqual([...DESIGNATIONS].sort())
  })

  it('asks whose exams only without a designation', () => {
    expect(asksCandidacy([])).toBe(true)
    expect(asksCandidacy(['ACAS'])).toBe(false)
  })

  it('offers a society’s candidates only what the CIA lists for them', () => {
    const cas = candidateRequirements('CAS')
    expect(cas).toContain('MAS-I')
    expect(cas).not.toContain('FAM')
    expect(cas).not.toContain('VEE-MS')
    const soa = candidateRequirements('SOA')
    expect(soa).toEqual(expect.arrayContaining(['FAM', 'ALTAM', 'ASTAM', 'SRM', 'PAF', 'ASF', 'VEE-MS']))
    expect(soa).not.toContain('CAS-DA')
  })

  it('knows when nothing has been answered', () => {
    expect(answered({ accredited: null, candidateOf: null }, [])).toBe(false)
    expect(answered({ accredited: false, candidateOf: null }, [])).toBe(true)
  })
})

describe('the answer', () => {
  it('leads with the fellowship when one fits', () => {
    const matches = pathwayMatches(held([], ['FCAS']))
    expect(pathwaySummary(matches)?.text).toBe('Pathway 3A: 4 steps left to the FCIA')
  })

  it('reads an ACAS onto Pathway 2', () => {
    const summary = pathwaySummary(pathwayMatches(held([], ['ACAS'])))
    expect(summary?.text).toBe('Pathway 2: 2 steps left to the ACIA')
    expect(pathwaySkips(summary!.rule)).toEqual(['ACIA Module 1', 'ACIA Capstone Exam'])
  })

  it('says nothing when no pathway fits', () => {
    expect(pathwaySummary([])).toBeNull()
  })

  it('groups the pathways by designation, the fellowship first', () => {
    const groups = pathwayGroups(pathwayMatches(held([], ['FCAS'])))
    expect(groups.map(g => [g.designation, g.matches.map(m => m.rule.pathway)])).toEqual([
      ['FCIA', ['3A', '3B']],
      ['ACIA', ['2']],
    ])
  })

  it('records the credit the best ACIA pathway gives, less what is held', () => {
    const matches = pathwayMatches(held([], ['ACAS']))
    expect(pathwayClaim(matches, new Set())).toEqual({ rule: 'p2-acia-designation', ids: ['CIA-ACIA-M1', 'CIA-ACIA-CAPSTONE'] })
    expect(pathwayClaim(matches, new Set(['CIA-ACIA-M1', 'CIA-ACIA-CAPSTONE']))).toBeNull()
    expect(pathwayClaim(pathwayMatches(held([], [], true)), new Set())).toBeNull()
    // A fellow goes to the FCIA: no ACIA credit is recorded for them.
    expect(pathwayClaim(pathwayMatches(held([], ['FCAS'])), new Set())).toBeNull()
  })

  it('heads every VEE route', () => {
    for (const id of ['VEE-MS', 'VEE-ECON', 'VEE-AF'] as const) {
      for (const route of veeRoutes(id)) expect(routeHeading(route)).toMatch(/\S/)
    }
    expect(PATHWAY_RULES.length).toBeGreaterThan(0)
  })
})

describe('the checklist', () => {
  it('keeps the CIA’s headings and names a second program’s section', () => {
    const waterloo = data.universities.find(u => u.name.startsWith('University of Waterloo – Under'))!
    const lines = checklist(waterloo)
    expect(lines.some(l => l.kind === 'heading')).toBe(true)
    const laval = data.universities.find(u => u.name === 'Université Laval')!
    expect(checklist(laval).filter(l => l.kind === 'section')).toHaveLength(1)
  })

  it('gives every course a key of its own within a program', () => {
    for (const university of data.universities) {
      const keys = checklist(university).flatMap(l => (l.kind === 'course' ? [l.key] : []))
      expect(new Set(keys).size, university.name).toBe(keys.length)
    }
  })

  it('counts what is ticked', () => {
    const university = data.universities[0]
    const first = checklist(university).find(l => l.kind === 'course')
    const key = first && first.kind === 'course' ? first.key : ''
    const tally = checklistTally(university, [key, 'not a course'])
    expect(tally.done).toBe(1)
    expect(tally.total).toBeGreaterThan(5)
  })
})

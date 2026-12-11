import { describe, expect, it } from 'vitest'
import { TRACKS } from './tracks'
import {
  FAST_TRACK_EXAMS,
  PATHWAY_RULES,
  SOURCES,
  VEE_ROUTES,
  pathwayMatches,
  veeRoutes,
  type Designation,
  type Held,
} from './examCredits'

const TRACK_IDS = new Set(TRACKS.flatMap((t) => t.sections.flatMap((s) => s.items.map((i) => i.id))))

function held(credits: string[], designations: Designation[] = []): Held {
  return { credits: new Set(credits), designations: new Set(designations) }
}

describe('examCredits', () => {
  it('names only requirements the tracks have', () => {
    const ids = [
      ...VEE_ROUTES.map((r) => r.requirement),
      ...PATHWAY_RULES.flatMap((r) => [
        ...(r.holds?.allOf ?? []).flat(),
        ...r.requires.flatMap((q) => [q.id, ...(q.orCreditFor ?? [])]),
      ]),
      ...FAST_TRACK_EXAMS.map((e) => e.id),
    ].filter((id): id is string => !!id)
    expect(ids.filter((id) => !TRACK_IDS.has(id))).toEqual([])
  })

  it('cites a society page and the date it was read for every rule', () => {
    for (const source of Object.values(SOURCES)) {
      expect(source.url).toMatch(/^https:\/\/(www\.|store\.)?(soa\.org|casact\.org|cia-ica\.ca)\//)
      expect(source.checked).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    }
    const sources = new Set(Object.values(SOURCES))
    for (const rule of [...VEE_ROUTES, ...PATHWAY_RULES]) expect(sources.has(rule.source)).toBe(true)
  })

  it('has unique ids', () => {
    const ids = [...VEE_ROUTES, ...PATHWAY_RULES].map((r) => r.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('gives the CAS only the two VEE topics it requires', () => {
    expect(veeRoutes('VEE-MS', 'CAS')).toEqual([])
    expect(veeRoutes('VEE-ECON', 'CAS').length).toBeGreaterThan(0)
    expect(veeRoutes('VEE-AF', 'CAS').length).toBeGreaterThan(0)
  })

  it('matches an ACAS to Pathway 2: Module 2 and the workshop', () => {
    const [match] = pathwayMatches(held([], ['ACAS']))
    expect(match.rule.id).toBe('p2-acia-designation')
    expect(match.remaining.map((r) => r.name)).toEqual(['ACIA Module 2', 'CIA Professionalism Workshop'])
  })

  it('matches an SOA candidate with every credit, either ALTAM or ASTAM', () => {
    const base = ['VEE-AF', 'VEE-ECON', 'VEE-MS', 'P', 'FM', 'FAM', 'SRM']
    expect(pathwayMatches(held([...base, 'ASTAM'])).map((m) => m.rule.id)).toEqual(['p2-acia-soa-candidate'])
    expect(pathwayMatches(held([...base, 'ALTAM'])).map((m) => m.rule.id)).toEqual(['p2-acia-soa-candidate'])
    expect(pathwayMatches(held(base))).toEqual([])
  })

  it('counts PAF and ASF together as Module 1', () => {
    const soa = ['VEE-AF', 'VEE-ECON', 'VEE-MS', 'P', 'FM', 'FAM', 'ALTAM', 'SRM']
    const withOne = pathwayMatches(held([...soa, 'PAF']))[0].remaining.map((r) => r.name)
    const withBoth = pathwayMatches(held([...soa, 'PAF', 'ASF']))[0].remaining.map((r) => r.name)
    expect(withOne).toContain('ACIA Module 1')
    expect(withBoth).not.toContain('ACIA Module 1')
  })

  it('needs all of the CAS candidate list, DISCs included', () => {
    const cas = ['VEE-AF', 'VEE-ECON', 'P', 'FM', 'MAS-I', 'MAS-II', 'CAS-RM', 'CAS-IA', 'CAS-DA']
    expect(pathwayMatches(held(cas)).map((m) => m.rule.id)).toEqual(['p2-acia-cas-candidate'])
    expect(pathwayMatches(held(cas.slice(0, -1)))).toEqual([])
  })

  it('offers a fellow both Pathway 3 routes, the experience route first', () => {
    expect(pathwayMatches(held([], ['FCAS'])).map((m) => m.rule.id)).toEqual(['p3a-fcia', 'p3b-fcia'])
  })

  it('never matches a rule it cannot test', () => {
    const untested = PATHWAY_RULES.filter((r) => !r.holds).map((r) => r.id)
    expect(untested).toEqual(['p2-acia-iaa-unrecognized'])
    const everything = held([...TRACK_IDS], ['ASA', 'ACAS', 'FSA', 'FCAS', 'ACIA'])
    expect(pathwayMatches(everything).map((m) => m.rule.id)).not.toContain('p2-acia-iaa-unrecognized')
  })

  it('puts a student of an accredited program on Pathway 1, on their word', () => {
    expect(pathwayMatches(held([], [])).map((m) => m.rule.id)).not.toContain('p1-acia')
    const student = { ...held([], []), accreditedProgram: true }
    expect(pathwayMatches(student).map((m) => m.rule.id)).toEqual(['p1-acia'])
  })

  it('names the society of each candidates’ rule', () => {
    expect(PATHWAY_RULES.filter((r) => r.candidateOf).map((r) => [r.id, r.candidateOf])).toEqual([
      ['p2-acia-cas-candidate', 'CAS'],
      ['p2-acia-soa-candidate', 'SOA'],
    ])
  })
})

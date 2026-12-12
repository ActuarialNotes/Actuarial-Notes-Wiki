import { describe, expect, it } from 'vitest'
import type { Designation, Held } from '@/data/examCredits'
import {
  allPathways,
  buildRoutes,
  passedGroups,
  questionSteps,
  rankRoutes,
  retiredGroups,
  retiredOutcome,
  routeReason,
  savedRoute,
  stepsLeft,
  suggestRoutes,
  SHARED_REQUIREMENTS,
  type FinderAnswers,
} from './routeFinder'
import { EMPTY_RECORD } from './examCreditClaims'
import { RETIRED_EXAMS } from '@/data/retiredExams'

function held(credits: string[], designations: Designation[] = [], accreditedProgram = false): Held {
  return { credits: new Set(credits), designations: new Set(designations), accreditedProgram }
}

const answers = (over: Partial<FinderAnswers>): FinderAnswers => ({
  start: 'passed', societies: ['SOA', 'CAS'], field: null, region: null, accredited: null, designations: [], ...over,
})

// The reader in the design: some of each society's exams.
const MIXED = ['P', 'FM', 'SRM', 'MAS-I', 'MAS-II', 'VEE-ECON', 'VEE-AF']

describe('questionSteps', () => {
  it('asks only what a start needs, and about an accredited program only for Canada', () => {
    expect(questionSteps('new', null)).toEqual(['field', 'region'])
    expect(questionSteps('passed', 'unsure')).toEqual(['society', 'passed', 'field', 'region'])
    expect(questionSteps('passed', 'canada')).toEqual(['society', 'passed', 'field', 'region', 'accredited'])
    expect(questionSteps('designation', 'canada')).toEqual(['designation', 'region'])
  })
})

describe('passedGroups', () => {
  it('offers what both societies share once, then each chosen society’s own', () => {
    expect(SHARED_REQUIREMENTS).toEqual(['P', 'FM', 'VEE-ECON', 'VEE-AF'])
    const both = passedGroups(['SOA', 'CAS'])
    expect(both.map(g => g.label)).toEqual(['Both societies', 'The SOA’s', 'The CAS’s'])
    const all = both.flatMap(g => g.ids)
    expect(new Set(all).size).toBe(all.length)
    expect(both[1].ids).toContain('SRM')
    expect(both[2].ids).toContain('MAS-I')
    expect(passedGroups(['CAS']).flatMap(g => g.ids)).not.toContain('FAM')
    expect(passedGroups([])).toEqual([])
  })
})

describe('retired exams', () => {
  it('groups the chosen societies’ rows, every row once', () => {
    const rows = retiredGroups(['SOA', 'CAS']).flatMap(g => g.rows)
    expect(rows.length).toBe(RETIRED_EXAMS.length)
    expect(retiredGroups(['CAS']).map(g => g.label)).toEqual(['CAS exams'])
  })

  it('says what a row counts for', () => {
    const row = (id: string) => RETIRED_EXAMS.find(r => r.id === id)!
    expect(retiredOutcome(row('cas-exam-s'))).toBe('Exam MAS-I')
    expect(retiredOutcome(row('soa-ltam'))).toBe('Exam ALTAM and FAM-L (half of Exam FAM)')
    expect(retiredOutcome(row('soa-giint'))).toBe('No credit earned')
    expect(retiredOutcome(row('cas-exam-3f'))).toBe('A waiver request to the CAS')
  })
})

describe('buildRoutes', () => {
  it('offers no CIA pathway unless the reader wants to work in Canada', () => {
    for (const region of ['us', 'elsewhere', 'unsure', null] as const) {
      const routes = buildRoutes(answers({ region }), held(MIXED))
      expect(routes.every(r => r.kind !== 'cia')).toBe(true)
    }
    const canada = buildRoutes(answers({ region: 'canada' }), held(MIXED))
    expect(canada.filter(r => r.kind === 'cia').map(r => r.id)).toEqual(['cia-p2-acia-cas-candidate', 'cia-p2-acia-soa-candidate'])
  })

  it('builds both associateships for a reader with exams from each', () => {
    const routes = buildRoutes(answers({}), held(MIXED))
    expect(routes.map(r => r.id)).toEqual(['associate-CAS', 'associate-SOA'])
    const acas = routes[0]
    expect(acas.left).toBe(7)
    const asa = routes[1]
    // ALTAM or ASTAM is one step.
    expect(asa.steps.find(s => s.name === 'Exam ALTAM or Exam ASTAM')).toBeTruthy()
    expect(asa.left).toBe(asa.steps.length - 5)
  })

  it('adds the associateship of the field’s society, though no exam of it was passed', () => {
    const routes = buildRoutes(answers({ societies: ['CAS'], field: 'life' }), held(MIXED))
    expect(routes.map(r => r.id)).toEqual(['associate-CAS', 'associate-SOA'])
  })

  it('counts the CAS candidate’s Pathway 2: the DISCs, then the module and the workshop', () => {
    const p2 = buildRoutes(answers({ region: 'canada' }), held(MIXED)).find(r => r.id === 'cia-p2-acia-cas-candidate')!
    expect(p2.left).toBe(5)
    expect(p2.steps.filter(s => !s.done).map(s => s.name)).toEqual([
      'CAS DISC RM', 'CAS DISC IA', 'CAS DISC DA', 'ACIA Module 2', 'CIA Professionalism Workshop',
    ])
  })

  it('offers Pathway 1 only to a reader at an accredited program', () => {
    const ids = (accredited: boolean | null) => buildRoutes(answers({ region: 'canada', accredited }), held(MIXED)).map(r => r.id)
    expect(ids(true)).toContain('cia-p1-acia')
    expect(ids(false)).not.toContain('cia-p1-acia')
    expect(ids(null)).not.toContain('cia-p1-acia')
  })

  it('takes a designation holder to the next designation', () => {
    const acas = buildRoutes(answers({ start: 'designation', region: 'us' }), held([], ['ACAS']))
    expect(acas.map(r => r.id)).toEqual(['fellow-CAS'])
    expect(acas[0].steps.map(s => s.name)).toEqual(['ACAS', 'Exam 7', 'Exam 8', 'Exam 9'])
    const asa = buildRoutes(answers({ start: 'designation', region: 'us' }), held([], ['ASA']))
    expect(asa[0].steps.map(s => s.name)).toEqual(['ASA', 'DMAC', 'FAC', 'One practice-area pathway'])
    const inCanada = buildRoutes(answers({ start: 'designation', region: 'canada' }), held([], ['ACAS']))
    expect(inCanada.map(r => r.id)).toEqual(['fellow-CAS', 'cia-p2-acia-designation'])
    expect(inCanada[1].left).toBe(2)
  })

  it('gives a fellow in Canada both fellowship pathways, and an ACIA one route to the FCIA', () => {
    const fellow = buildRoutes(answers({ start: 'designation', region: 'canada' }), held([], ['FCAS', 'ACAS']))
    expect(fellow.map(r => r.id)).toEqual(['cia-p2-acia-designation', 'cia-p3a-fcia', 'cia-p3b-fcia'])
    const acia = buildRoutes(answers({ start: 'designation', region: 'canada' }), held([], ['ACIA']))
    expect(acia.map(r => r.id)).toEqual(['cia-p1-fcia'])
    expect(buildRoutes(answers({ start: 'designation', region: 'us' }), held([], ['FCAS', 'ACAS']))).toEqual([])
  })
})

describe('ranking', () => {
  it('puts the field’s society first, then the fewest steps', () => {
    const pc = suggestRoutes(answers({ field: 'pc', region: 'us' }), held(MIXED))
    expect(pc.map(r => r.id)).toEqual(['associate-CAS', 'associate-SOA'])
    const life = suggestRoutes(answers({ field: 'life', region: 'us' }), held(MIXED))
    expect(life[0].id).toBe('associate-SOA')
  })

  it('suggests Pathway 2 first in Canada, with the ACAS second', () => {
    const routes = suggestRoutes(answers({ field: 'pc', region: 'canada' }), held(MIXED))
    expect(routes.slice(0, 2).map(r => r.id)).toEqual(['cia-p2-acia-cas-candidate', 'associate-CAS'])
  })

  it('puts Pathway 1 with the field’s routes for a reader at an accredited program', () => {
    const routes = suggestRoutes(
      answers({ societies: ['CAS'], field: 'pc', region: 'canada', accredited: true }),
      held(['P', 'FM', 'MAS-I'], [], true),
    )
    expect(routes[0].id).toBe('cia-p1-acia')
  })

  it('orders by steps alone when the reader is not sure of the field', () => {
    const routes = rankRoutes(buildRoutes(answers({ field: 'unsure' }), held(MIXED)), 'unsure')
    expect(routes[0].left).toBeLessThanOrEqual(routes[1].left)
  })
})

describe('routeReason', () => {
  it('says why each route is where it is', () => {
    const pc = suggestRoutes(answers({ field: 'pc', region: 'us' }), held(MIXED))
    expect(routeReason(pc[0], 0, pc[0], 'pc')).toBe('The CAS’s credential for property and casualty work.')
    expect(routeReason(pc[1], 1, pc[0], 'pc')).toBe('The SOA’s general insurance pathway also leads to property and casualty work.')
    const ca = suggestRoutes(answers({ field: 'pc', region: 'canada' }), held(MIXED))
    expect(routeReason(ca[0], 0, ca[0], 'pc')).toBe('It counts the CAS exams the CIA lists, on your way to the ACAS.')
    const unsure = suggestRoutes(answers({ field: 'unsure' }), held(MIXED))
    expect(routeReason(unsure[0], 0, unsure[0], 'unsure')).toBe('The fewest steps left of the routes that fit.')
  })

  it('counts steps in words', () => {
    expect(stepsLeft(0)).toBe('Nothing left')
    expect(stepsLeft(1)).toBe('1 step left')
    expect(stepsLeft(4)).toBe('4 steps left')
  })
})

describe('allPathways', () => {
  it('lists every route and marks the ones the reader can start', () => {
    const list = allPathways(held([], ['ACAS']))
    expect(list.filter(p => p.body === 'CIA').length).toBe(9)
    expect(list.find(p => p.id === 'cia-p2-acia-designation')?.fits).toBe(true)
    expect(list.find(p => p.id === 'fellow-CAS')?.fits).toBe(true)
    expect(list.find(p => p.id === 'cia-p3a-fcia')?.fits).toBe(false)
  })
})

describe('savedRoute', () => {
  const done = Object.fromEntries(MIXED.map(id => [id, 'completed']))
  it('is null until the reader has answered', () => {
    expect(savedRoute(EMPTY_RECORD, done)).toBeNull()
  })
  it('is the checker’s first suggestion for the saved answers', () => {
    const record = { ...EMPTY_RECORD, start: 'passed' as const, societies: ['CAS' as const], field: 'pc' as const, region: 'us' as const }
    const route = savedRoute(record, done)
    expect(route?.designation).toBe('ACAS')
    expect(route?.left).toBe(7)
  })
  it('counts a designation only for a reader who started from one', () => {
    const base = { ...EMPTY_RECORD, designations: ['ACAS' as const], region: 'us' as const, field: 'pc' as const }
    expect(savedRoute({ ...base, start: 'designation' }, {})?.designation).toBe('FCAS')
    expect(savedRoute({ ...base, start: 'new' }, {})?.designation).not.toBe('FCAS')
  })
})

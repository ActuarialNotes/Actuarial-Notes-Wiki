import { describe, expect, it } from 'vitest'
import {
  EMPTY_RECORD,
  CHECKER_REQUIREMENTS,
  completedItems,
  completedName,
  credentialLabel,
  credentialSteps,
  pathwayNotes,
  doneSet,
  pathValue,
  requirementOrder,
  hasCreditWays,
  claimFor,
  heldFrom,
  pathwayCredits,
  pathwaysFor,
  mergeCreditRecords,
  parseCreditRecord,
  requirementName,
  ruleLabel,
  withClaims,
  withDesignation,
  withoutClaim,
} from './examCreditClaims'

const AT = '2026-12-11'

describe('parseCreditRecord', () => {
  it('reads a record and drops what it does not know', () => {
    const record = parseCreditRecord({
      credits: [
        { id: 'VEE-ECON', rule: 'soa-course-VEE-ECON', at: AT },
        { id: 'VEE-ECON', rule: 'own', at: AT }, // a second claim for one id
        { id: 'NOT-AN-EXAM', rule: 'own', at: AT },
        { id: 'P', rule: 'made-up-rule', at: AT },
        { id: 'FM', rule: 'own', at: 'yesterday' },
        'junk',
      ],
      designations: ['FCAS', 'ASA', 'Wizard'],
    })
    expect(record.credits).toEqual([{ id: 'VEE-ECON', rule: 'soa-course-VEE-ECON', at: AT }])
    // In the checker's order, not the stored one.
    expect(record.designations).toEqual(['ASA', 'FCAS'])
  })

  it('reads nothing from nothing', () => {
    expect(parseCreditRecord(null)).toEqual(EMPTY_RECORD)
    expect(parseCreditRecord('x')).toEqual(EMPTY_RECORD)
  })
})

describe('claims', () => {
  it('adds new claims and keeps the first record of one already held', () => {
    let record = withClaims(EMPTY_RECORD, ['VEE-AF'], 'own', AT)
    record = withClaims(record, ['VEE-AF', 'CIA-ACIA-M1'], 'p2-acia-designation', '2026-12-12')
    expect(record.credits).toEqual([
      { id: 'VEE-AF', rule: 'own', at: AT },
      { id: 'CIA-ACIA-M1', rule: 'p2-acia-designation', at: '2026-12-12' },
    ])
    expect(claimFor(record, 'VEE-AF')?.rule).toBe('own')
  })

  it('refuses an unknown rule or requirement', () => {
    expect(withClaims(EMPTY_RECORD, ['VEE-AF'], 'nope', AT)).toBe(EMPTY_RECORD)
    expect(withClaims(EMPTY_RECORD, ['NOPE'], 'own', AT)).toBe(EMPTY_RECORD)
  })

  it('removes a claim', () => {
    const record = withClaims(EMPTY_RECORD, ['VEE-AF', 'VEE-MS'], 'own', AT)
    expect(withoutClaim(record, 'VEE-AF').credits.map(c => c.id)).toEqual(['VEE-MS'])
    expect(withoutClaim(record, 'P')).toBe(record)
  })

  it('ticks and unticks a designation', () => {
    const on = withDesignation(EMPTY_RECORD, 'ACAS', true)
    expect(on.designations).toEqual(['ACAS'])
    expect(withDesignation(on, 'ACAS', true)).toBe(on)
    expect(withDesignation(on, 'ACAS', false).designations).toEqual([])
  })
})

describe('mergeCreditRecords', () => {
  it('keeps the account’s claim where both have one, and every designation', () => {
    const account = { ...EMPTY_RECORD, credits: [{ id: 'VEE-AF', rule: 'own', at: AT }], designations: ['ASA' as const] }
    const local = {
      ...EMPTY_RECORD,
      accredited: true,
      credits: [
        { id: 'VEE-AF', rule: 'soa-course-VEE-AF', at: '2026-12-01' },
        { id: 'VEE-MS', rule: 'own', at: AT },
      ],
      designations: ['ACAS' as const],
    }
    expect(mergeCreditRecords(account, local)).toEqual({
      ...EMPTY_RECORD,
      accredited: true,
      credits: [
        { id: 'VEE-AF', rule: 'own', at: AT },
        { id: 'VEE-MS', rule: 'own', at: AT },
      ],
      designations: ['ASA', 'ACAS'],
    })
  })
})

describe('labels', () => {
  it('names a route, a pathway and plain credit', () => {
    expect(ruleLabel('soa-course-VEE-MS')).toBe('University course (SOA)')
    expect(ruleLabel('p2-acia-designation')).toBe('CIA Pathway 2')
    expect(ruleLabel('own')).toBe('Credit')
  })

  it('names a requirement by its track name', () => {
    expect(requirementName('VEE-ECON')).not.toBe('VEE-ECON')
    expect(requirementName('UNKNOWN')).toBe('UNKNOWN')
  })
})

describe('pathways', () => {
  it('credits what Pathway 1 asks for and the rule does not', () => {
    expect(pathwayCredits('p1-acia')).toEqual([])
    expect(pathwayCredits('p2-acia-designation')).toEqual(['CIA-ACIA-M1', 'CIA-ACIA-CAPSTONE'])
    expect(pathwayCredits('p2-acia-soa-candidate')).toEqual(['CIA-ACIA-CAPSTONE'])
    expect(pathwayCredits('p2-acia-iaa-unrecognized')).toEqual([])
    expect(pathwayCredits('p3a-fcia')).toEqual([])
  })

  it('lists the rules that credit or require a module', () => {
    const m1 = pathwaysFor('CIA-ACIA-M1')
    expect(m1.credits).toContain('p2-acia-designation')
    expect(m1.requires).toContain('p1-acia')
  })

  it('asks about every requirement a rule tests', () => {
    for (const id of ['VEE-AF', 'VEE-ECON', 'VEE-MS', 'P', 'FM', 'ALTAM', 'ASTAM', 'MAS-I', 'CAS-DA', 'PAF', 'ASF']) {
      expect(CHECKER_REQUIREMENTS).toContain(id)
    }
  })

  it('holds what is completed and what is credited', () => {
    const record = withDesignation(withClaims(EMPTY_RECORD, ['VEE-AF'], 'own', AT), 'ACAS', true)
    const held = heldFrom({ P: 'completed', FM: 'in_progress' }, record)
    expect([...held.credits].sort()).toEqual(['P', 'VEE-AF'])
    expect([...held.designations]).toEqual(['ACAS'])
    expect(held.accreditedProgram).toBe(false)
  })

  it('counts a fellow as holding the associateship below it', () => {
    const held = heldFrom({}, withDesignation(EMPTY_RECORD, 'FCAS', true))
    expect([...held.designations].sort()).toEqual(['ACAS', 'FCAS'])
  })

  it('reads the checker’s answers', () => {
    const record = parseCreditRecord({ candidateOf: 'CAS', accredited: true, university: 'Université Laval', courses: ['ACT-1000', 'ACT-1000', 3] })
    expect(record).toMatchObject({ candidateOf: 'CAS', accredited: true, university: 'Université Laval', courses: ['ACT-1000'] })
    expect(parseCreditRecord({ candidateOf: 'IFoA', accredited: 'yes' })).toMatchObject({ candidateOf: null, accredited: null })
  })
})

describe('screens', () => {
  it('lists ways for the VEEs and the ACIA requirements only', () => {
    expect(hasCreditWays('VEE-MS')).toBe(true)
    expect(hasCreditWays('CIA-ACIA-M1')).toBe(true)
    expect(hasCreditWays('P')).toBe(false)
  })

})

describe('completed', () => {
  const order = requirementOrder(null)

  it('lists passed exams and credits together, in route order', () => {
    const items = completedItems(
      { FM: 'completed', P: 'completed', SRM: 'in_progress', 'VEE-MS': 'completed' },
      [{ id: 'VEE-MS', rule: 'own', at: '2026-12-01' }],
      order,
    )
    expect(items.map(i => [i.name, i.how])).toEqual([
      ['Exam P', 'passed'],
      ['Exam FM', 'passed'],
      [completedName('VEE-MS'), 'credit'],
    ])
    expect(items[0].rule).toBeNull()
    expect(items[2].rule).toBe('Credit')
  })

  it('lists a credit before progress has loaded', () => {
    expect(completedItems({}, [{ id: 'P', rule: 'own', at: '2026-12-01' }], order)).toHaveLength(1)
  })

  it("puts the reader's track first", () => {
    const acas = requirementOrder('ACAS')
    expect(acas.indexOf('MAS-I')).toBeLessThan(acas.indexOf('FAM'))
  })

  it('counts a credential by its steps, an or pair as one', () => {
    const done = doneSet({ P: 'completed', FM: 'completed', ASTAM: 'in_progress' }, [{ id: 'ALTAM', rule: 'soa-ltam', at: '2026-12-01' }])
    const asa = credentialSteps('ASA', done)
    const pair = asa.find(s => s.ids.includes('ALTAM'))!
    expect(pair.ids).toEqual(['ALTAM', 'ASTAM'])
    expect(pair.done).toBe(true)
    expect(asa.filter(s => s.done).map(s => s.key)).toEqual(['P', 'FM', 'ALTAM'])
    expect(pathValue('ASA', asa)).toBe(`ASA · 3 of ${asa.length}`)
  })

  it("counts a fellowship's electives as one step, never done", () => {
    const fsa = credentialSteps('FSA', new Set())
    expect(fsa.filter(s => s.key === 'electives')).toHaveLength(1)
    expect(fsa.find(s => s.key === 'electives')!.done).toBe(false)
  })

  it('counts the ACIA by the pathway chosen', () => {
    const done = doneSet({ P: 'completed', FM: 'completed' }, [])
    const cas = credentialSteps('ACIA', done, { pathway: 'p2-acia-cas-candidate', designations: [] })
    expect(cas.map(s => s.key)).toEqual(['VEE-AF', 'VEE-ECON', 'P', 'FM', 'MAS-I', 'MAS-II', 'CAS-RM', 'CAS-IA', 'CAS-DA', 'CIA-ACIA-M2'])
    expect(cas.filter(s => s.done).map(s => s.key)).toEqual(['P', 'FM'])
    expect(pathwayNotes('ACIA', 'p2-acia-cas-candidate')).toEqual(['CIA Professionalism Workshop'])

    // A designation held: one step for it, and Module 2.
    const acas = credentialSteps('ACIA', done, { pathway: 'p2-acia-designation', designations: ['FCAS'] })
    expect(acas.map(s => [s.key, s.done])).toEqual([['designation', true], ['CIA-ACIA-M2', false]])

    // Module 1 by its credit for PAF and ASF.
    const soa = credentialSteps('ACIA', doneSet({ PAF: 'completed', ASF: 'completed' }, []), { pathway: 'p2-acia-soa-candidate', designations: [] })
    expect(soa.find(s => s.key === 'CIA-ACIA-M1')!.done).toBe(true)

    // No pathway chosen, or another credential: the track's own requirements.
    expect(credentialSteps('ACIA', done, { pathway: null, designations: [] }).map(s => s.key)).toEqual(credentialSteps('ACIA', done).map(s => s.key))
    expect(pathwayNotes('ACAS', 'p2-acia-cas-candidate')).toEqual([])
  })

  it('keeps a known ACIA pathway and drops anything else', () => {
    expect(parseCreditRecord({ pathway: 'p2-acia-cas-candidate' }).pathway).toBe('p2-acia-cas-candidate')
    expect(parseCreditRecord({ pathway: 'p1-fcia' }).pathway).toBeNull()
    expect(parseCreditRecord({ pathway: 7 }).pathway).toBeNull()
  })

  it('names the track of every exam All exams', () => {
    expect(credentialLabel('DEFAULT')).toBe('All exams')
    expect(credentialLabel('ACAS')).toBe('ACAS')
  })
})

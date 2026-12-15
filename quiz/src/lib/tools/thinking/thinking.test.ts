import { describe, expect, it } from 'vitest'
import { runTool, toolById } from '../index'
import { riskLevel, LEVEL_WORDS } from './untools'

const run = (id: string, input: unknown = {}) => runTool(toolById(id)!, input)

describe('Decision Matrix', () => {
  it('reproduces Untools\' worked example: Sketch 37, Figma 42, Framer 44', () => {
    const r = run('thinking.decision_matrix')
    expect(r.values.ranking).toEqual([
      { option: 'Framer', total: 44 },
      { option: 'Figma', total: 42 },
      { option: 'Sketch', total: 37 },
    ])
    expect(r.tiles[0].text).toBe('Framer')
    expect(r.values.lead).toBe(2)
  })

  it('warns that the call is close when one score on the heaviest factor would level it', () => {
    // Lead 2, heaviest weight 5: 0.4 of a point on Cost would level Figma with Framer.
    const r = run('thinking.decision_matrix')
    expect(r.values.points_to_flip).toBeCloseTo(0.4)
    expect(r.warnings[0]).toMatch(/0\.4 points in one score on Cost/)
  })

  it('names a tie, and a blank score', () => {
    const r = run('thinking.decision_matrix', {
      factors: [{ factor: 'Cost', weight: 1 }, { factor: 'Speed', weight: 1 }],
      options: [{ option: 'A', s1: 3, s2: 2 }, { option: 'B', s1: 2, s2: 3 }, { option: 'C', s1: 1 }],
    })
    expect(r.tiles[0].text).toBe('A or B')
    expect(r.warnings.some(w => w.includes('C has no score for Speed'))).toBe(true)
  })

  it('refuses a score above the top of the scale', () => {
    expect(() => run('thinking.decision_matrix', { options: [{ option: 'A', s1: 6 }, { option: 'B', s1: 1 }] })).toThrow(/from 0 to 5/)
  })
})

describe('Hard Choice Model', () => {
  it.each([
    [5, 1, 'Hard choice'],
    [5, 5, 'Big choice'],
    [1, 1, 'Apples and oranges'],
    [1, 5, 'No-brainer'],
  ])('impact %i, comparability %i is a %s', (impact, comparability, kind) => {
    expect(run('thinking.hard_choice_model', { impact, comparability }).values.kind).toBe(kind)
  })

  it('reads the midpoint on the careful side, and says so', () => {
    const r = run('thinking.hard_choice_model', { impact: 3, comparability: 3 })
    expect(r.values.kind).toBe('Hard choice')
    expect(r.warnings).toHaveLength(2)
  })
})

describe('Second-Order Thinking', () => {
  it('finds the house good at first and bad once its later effects are counted', () => {
    const r = run('thinking.second_order_thinking')
    expect(r.values.first_order).toBe(4)
    expect(r.values.net).toBeLessThan(0)
    expect(r.values.reverses).toBe(true)
    expect(r.warnings[0]).toMatch(/turn the verdict around/)
  })

  it('weights each effect by its chance, blank meaning certain', () => {
    const r = run('thinking.second_order_thinking', { effects: [{ effect: 'x', order: 1, score: 4, chance: '50%' }, { effect: 'y', order: 1, score: -1 }] })
    expect(r.values.net).toBe(1)
  })
})

describe('Pre-mortem', () => {
  it('combines likelihood and impact as NIST\'s table does (the Qualitative Risk Analysis page\'s storm: low and high → low)', () => {
    expect(LEVEL_WORDS[riskLevel(2, 4)]).toBe('Low')
    expect(LEVEL_WORDS[riskLevel(5, 5)]).toBe('Very high')
    expect(LEVEL_WORDS[riskLevel(3, 4)]).toBe('Moderate')
  })

  it('totals the scores before and after the fixes, biggest first', () => {
    const r = run('thinking.pre_mortem')
    // 12 + 12 + 10 + 9 before; 8 + 6 + 5 + 9 after.
    expect(r.values.total).toBe(43)
    expect(r.values.total_after).toBe(28)
    expect(r.table!.rows[0].score).toBe(12)
  })
})

describe('Ishikawa Diagram', () => {
  it('tests the cause with the best chance for its effort first, and says when that is not the likeliest', () => {
    const r = run('thinking.ishikawa_diagram')
    expect(r.values.first).toBe('The claims system migration counted some payments twice')
    expect(r.warnings.some(w => w.includes('Case reserving practice changed'))).toBe(true)
    expect(r.warnings.some(w => w.includes('No cause under Equipment'))).toBe(true)
  })
})

describe('Cynefin Framework', () => {
  it.each([
    ['obvious', 'yes', 'Clear'],
    ['analysis', 'yes', 'Complicated'],
    ['hindsight', 'yes', 'Complex'],
    ['none', 'yes', 'Chaotic'],
    ['analysis', 'no', 'Chaotic'],
    ['unsure', 'yes', 'Disorder'],
  ])('cause %s, in control %s is %s', (cause, control, domain) => {
    expect(run('thinking.cynefin_framework', { cause, control }).values.domain).toBe(domain)
  })
})

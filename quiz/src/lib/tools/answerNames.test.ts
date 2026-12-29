import { describe, expect, it } from 'vitest'
import { formatValue, runTool, toolById } from './index'

// Phase 0.3 of docs/workflows-redesign.md: an answer says what it is.

const run = (id: string, input: Record<string, unknown> = {}) => runTool(toolById(id)!, input as never)
const labels = (id: string, input?: Record<string, unknown>) => run(id, input).tiles.map(t => t.label)

describe('answers are named', () => {
  it.each(['reserving.chain_ladder', 'reserving.bornhuetter_ferguson', 'reserving.benktander', 'reserving.cape_cod'])(
    '%s calls its reserve IBNR on reported claims and Unpaid claims on paid',
    id => {
      expect(labels(id)).toContain('IBNR')
      expect(labels(id, { basis: 'paid' })).toContain('Unpaid claims')
      expect(labels(id, { basis: 'paid' })).not.toContain('IBNR')
      expect([...labels(id), ...labels(id, { basis: 'paid' })]).not.toContain('Total')
    },
  )

  it('names the other totals', () => {
    expect(labels('ratemaking.expense_ratios')).toContain('Total expense provision')
    expect(labels('distributions.expected_payment')).toContain('Expected payment per loss')
  })

  it('names the capital ratio by its test', () => {
    const mct = toolById('capital.mct_ratio')!
    expect(runTool(mct, {}).tiles[0].label).toBe('MCT ratio')
    expect(runTool(mct, { test: 'baat' }).tiles[0].label).toBe('BAAT ratio')
  })

  it('answers Age-to-Age Factors with every interval’s average, as one series', () => {
    const r = run('reserving.age_to_age_factors')
    const averages = r.values.averages as number[]
    expect(r.series).toBe('Average factors')
    expect(r.tiles).toEqual(['12–24', '24–36', '36–48'].map((label, k) => ({ symbol: 'f', label, value: averages[k], unit: 'factor' })))
  })

  it('answers with a series wherever the result is a figure for each age or year', () => {
    const terms = (id: string) => { const r = run(id); return [r.series, r.tiles.map(t => t.label), r.tiles.map(t => t.value)] }
    const cdf = run('reserving.development_to_ultimate')
    expect(terms('reserving.development_to_ultimate')).toEqual(['Factors to ultimate', (cdf.values.ages as number[]).map(String), cdf.values.cdfs])
    const ratio = run('reserving.ratio_triangle')
    expect(terms('reserving.ratio_triangle')).toEqual(['Ratios, all origins', ['12', '24', '36'], ratio.values.pooled])
    const olf = run('ratemaking.on_level_factors')
    expect(olf.series).toBe('On-level factors')
    expect(olf.tiles.map(t => [t.label, t.value])).toEqual(olf.table!.rows.map(r => [r.year, r.factor]))
  })

  it('never prints a negative zero', () => {
    expect(formatValue(-0.000001, 'money')).toBe('0.00')
    expect(formatValue(-0, 'money')).toBe('0.00')
    expect(formatValue(-0.000001, 'percent')).toBe('0.00%')
    expect(formatValue(-0.00001, 'factor')).toBe('0.0000')
    expect(formatValue(-0.4, 'count')).toBe('0')
    expect(formatValue(-0.00001, 'years')).toBe('0')
    expect(formatValue(-0.00001, 'plain' as never)).toBe('0')
    // A real negative keeps its sign.
    expect(formatValue(-0.01, 'money')).toBe('-0.01')
    expect(formatValue(-1234.5, 'money')).toBe('-1,234.50')
  })
})

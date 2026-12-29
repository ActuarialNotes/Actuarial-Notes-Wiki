import { describe, expect, it } from 'vitest'
import { runTool, toolById } from '../index'

const tool = toolById('general.column_arithmetic')!
const ROWS = [
  { label: 'North', a: 30, b: 200 },
  { label: 'South', a: 10, b: 50 },
]
const run = (input: Record<string, unknown>) => runTool(tool, { rows: ROWS, ...input } as never)
const answers = (input: Record<string, unknown>) => run(input).values.result as number[]

describe('Column Arithmetic', () => {
  it('works each row out from its two numbers', () => {
    expect(answers({ operation: 'add' })).toEqual([230, 60])
    expect(answers({ operation: 'subtract' })).toEqual([-170, -40])
    expect(answers({ operation: 'multiply' })).toEqual([6000, 500])
    expect(answers({ operation: 'divide' })).toEqual([0.15, 0.2])
    expect(answers({ operation: 'change' })[0]).toBeCloseTo(-0.85, 12)
  })

  it('gives all rows together as the same arithmetic on the sums, never an average of the rows', () => {
    // 40 / 250, where the rows' own ratios average 0.175.
    expect(run({ operation: 'divide' }).values.total).toBeCloseTo(0.16, 12)
    expect(run({ operation: 'change' }).values.total).toBeCloseTo(-0.84, 12)
    expect(run({ operation: 'add' }).values.total).toBe(290)
    expect(run({ operation: 'subtract' }).values.total).toBe(-210)
    // A product has no such sum: the rows' products are added.
    expect(run({ operation: 'multiply' }).values.total).toBe(6500)
    expect(run({ operation: 'divide' }).table?.footer).toMatchObject({ label: 'All rows', a: 40, b: 250 })
  })

  it('names its answer by what it is', () => {
    expect(run({ operation: 'divide' }).tiles).toEqual([{ symbol: 'Σ', label: 'Sum of A ÷ sum of B', value: expect.closeTo(0.16, 12), unit: 'percent' }])
    expect(run({ operation: 'add' }).tiles[0]).toMatchObject({ label: 'Sum of A + B', unit: 'plain' })
    expect(run({ operation: 'divide' }).table?.columns.at(-1)).toMatchObject({ key: 'result', label: 'A ÷ B', computed: true })
  })

  it('prints a percent when dividing and a number otherwise, unless told', () => {
    const unit = (input: Record<string, unknown>) => run(input).table?.columns.at(-1)?.unit
    expect(unit({ operation: 'divide' })).toBe('percent')
    expect(unit({ operation: 'change' })).toBe('percent')
    expect(unit({ operation: 'subtract' })).toBe('plain')
    expect(unit({ operation: 'subtract', show: 'percent' })).toBe('percent')
    expect(unit({ operation: 'divide', show: 'plain' })).toBe('plain')
    // The values are the same either way.
    expect(answers({ operation: 'divide', show: 'plain' })).toEqual(answers({ operation: 'divide' }))
  })

  it('names the row whose B is zero, and has no answer for it', () => {
    expect(() => run({ operation: 'divide', rows: [...ROWS, { label: 'West', a: 5, b: 0 }] })).toThrow(/"West": B is zero/)
    expect(() => run({ operation: 'change', rows: [{ label: '', a: 5, b: 0 }] })).toThrow(/"Row 1": B is zero/)
    // Adding a zero is fine.
    expect(answers({ operation: 'add', rows: [{ label: 'West', a: 5, b: 0 }] })).toEqual([5])
  })

  it('says so when B adds up to zero, and gives each row its answer still', () => {
    const r = run({ operation: 'divide', rows: [{ label: 'Up', a: 1, b: 5 }, { label: 'Down', a: 1, b: -5 }] })
    expect(r.values.result).toEqual([0.2, -0.2])
    expect(r.values.total).toBeNull()
    expect(r.tiles).toEqual([])
    expect(r.warnings).toEqual(['B adds up to zero, so there is no answer for all rows together.'])
  })

  it('refuses a row with a number missing', () => {
    expect(() => run({ rows: [{ label: 'North', a: 30, b: '' }] })).toThrow()
  })

  it('reads numbers as they are typed or pasted', () => {
    expect(answers({ operation: 'divide', rows: [{ label: 'North', a: '4,528,625', b: '$52,201,664' }] })[0]).toBeCloseTo(4528625 / 52201664, 12)
  })
})

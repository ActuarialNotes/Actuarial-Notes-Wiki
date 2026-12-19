import { describe, expect, it } from 'vitest'
import { figureScore, formatFigure, gradeFigure, parseFigure, trapIssues, within } from './figureGrade'

const prob = { unit: 'probability' as const, tolerance: 0.01 }
const dollars = { unit: 'dollars' as const, tolerance: 0.01 }
const truth = { value: 0.25, model: 0.24, traps: [{ issue: 'duplicates', value: 0.3 }, { issue: 'twin', value: 0.2501 }] }

describe('parseFigure', () => {
  it('reads money and probabilities as typed', () => {
    expect(parseFigure('$1,234.50', 'dollars')).toBe(1234.5)
    expect(parseFigure('0.247', 'probability')).toBe(0.247)
    expect(parseFigure('24.7%', 'probability')).toBeCloseTo(0.247, 10)
    expect(parseFigure('24.7', 'probability')).toBeCloseTo(0.247, 10)
  })

  it('reads a rate as a percent or a decimal, and years as typed', () => {
    expect(parseFigure('5.812%', 'rate')).toBeCloseTo(0.05812, 10)
    expect(parseFigure('5.812', 'rate')).toBeCloseTo(0.05812, 10)
    expect(parseFigure('0.05812', 'rate')).toBeCloseTo(0.05812, 10)
    expect(parseFigure('5.256', 'years')).toBe(5.256)
  })

  it('gives null for nothing, or for words', () => {
    expect(parseFigure('', 'dollars')).toBeNull()
    expect(parseFigure('about half', 'probability')).toBeNull()
  })
})

describe('gradeFigure', () => {
  it('marks a figure within tolerance right', () => {
    expect(gradeFigure('0.2510', truth, prob).mark).toBe('correct')
    expect(gradeFigure('25%', truth, prob).mark).toBe('correct')
  })

  it('names the problem a wrong figure missed', () => {
    expect(gradeFigure('0.30', truth, prob)).toEqual({ mark: 'incorrect', value: 0.3, trap: 'duplicates' })
  })

  it('never names a trap that is the right answer anyway', () => {
    expect(gradeFigure('0.2501', truth, prob).trap).toBeUndefined()
  })

  it('calls a figure close within five tolerances, and wrong beyond', () => {
    expect(gradeFigure('0.26', truth, prob).mark).toBe('partial')
    expect(gradeFigure('0.5', truth, prob).mark).toBe('incorrect')
    expect(gradeFigure(undefined, truth, prob).mark).toBe('unanswered')
  })

  it('is relative to the figure', () => {
    expect(within(1005, 1000, 0.01)).toBe(true)
    expect(within(1011, 1000, 0.01)).toBe(false)
    expect(gradeFigure('$412', { value: 410, model: 400, traps: [] }, dollars).mark).toBe('correct')
  })
})

describe('the rest', () => {
  it('formats, splits and counts', () => {
    expect(formatFigure(1234.5, 'dollars')).toBe('$1,234.50')
    expect(formatFigure(0.2471, 'probability')).toBe('0.247')
    expect(formatFigure(0.0471, 'probability')).toBe('0.0471')
    expect(formatFigure(0.058123, 'rate')).toBe('5.812%')
    expect(formatFigure(5.2561, 'years')).toBe('5.256 years')
    expect(trapIssues('duplicates+open-reviews')).toEqual(['duplicates', 'open-reviews'])
    expect(figureScore([{ mark: 'correct', value: 1 }, { mark: 'partial', value: 1 }, { mark: 'unanswered', value: null }])).toEqual({ correct: 1, close: 1, total: 3 })
  })
})

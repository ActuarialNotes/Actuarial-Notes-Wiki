import { describe, expect, it } from 'vitest'
import { figureScore, formatFigure, gradeFigure, gradeFigures, parseFigure, readAs, savedGrade, scoreLine, trapIssues, within } from './figureGrade'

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

  it('refuses what can\'t be a figure of its unit', () => {
    expect(parseFigure('5%', 'dollars')).toBeNull()
    expect(parseFigure('5%', 'years')).toBeNull()
    expect(parseFigure('-0.2', 'probability')).toBeNull()
    expect(parseFigure('-$40', 'dollars')).toBeNull()
    expect(parseFigure('140%', 'probability')).toBeNull()
    expect(parseFigure('140', 'probability')).toBeNull()
    expect(parseFigure('1.2.3', 'dollars')).toBeNull()
  })

  it('reads the ways a figure is typed', () => {
    expect(parseFigure('5.256 years', 'years')).toBe(5.256)
    expect(parseFigure('.247', 'probability')).toBe(0.247)
    expect(parseFigure(' $ 280,123.45 ', 'dollars')).toBe(280123.45)
    expect(parseFigure('1', 'probability')).toBe(1)
    expect(parseFigure('0.52%', 'probability')).toBeCloseTo(0.0052, 12)
  })
})

describe('readAs', () => {
  it('says how a figure was read, so a missing % sign is seen', () => {
    expect(readAs('0.52', 'probability')).toEqual({ ok: true, text: 'Reads as 52.0%' })
    expect(readAs('0.52%', 'probability')).toEqual({ ok: true, text: 'Reads as 0.520%' })
    expect(readAs('5.812', 'rate')).toEqual({ ok: true, text: 'Reads as 5.812%' })
    expect(readAs('1234.5', 'dollars')).toEqual({ ok: true, text: 'Reads as $1,234.50' })
    expect(readAs('  ', 'dollars')).toBeNull()
  })
  it('says what a field takes when it can\'t be read', () => {
    expect(readAs('lots', 'years')).toEqual({ ok: false, text: 'Enter a number of years.' })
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

describe('another sound method', () => {
  const both = { ...truth, accepted: [0.27] }
  it('is right too, with no trap named', () => {
    expect(gradeFigure('0.27', both, prob)).toEqual({ mark: 'correct', value: 0.27 })
    expect(gradeFigure('0.27', truth, prob).mark).not.toBe('correct')
  })
})

describe('the kept grade', () => {
  const questions = [{ id: 'a', figure: prob }, { id: 'b', figure: dollars }, { id: 'note' }]
  const generated = {
    figures: { a: truth, b: { value: 410, model: 400, traps: [] } },
    issues: [{ id: 'duplicates', file: 'x.csv', title: 'Rows are repeated', handling: 'Drop them.', count: 3 }],
    facts: [{ label: 'Rate', value: '3%' }],
  }
  const grade = gradeFigures({ a: '0.3', b: '$410', note: 'Hi' }, generated, questions)

  it('holds everything the results print', () => {
    expect(grade.figures).toEqual([
      { id: 'a', given: '0.3', value: 0.3, truth: 0.25, model: 0.24, mark: 'incorrect', missed: ['Rows are repeated'] },
      { id: 'b', given: '$410', value: 410, truth: 410, model: 400, mark: 'correct', missed: [] },
    ])
    expect(scoreLine(grade.figures)).toBe('1 of 2 right')
    expect(scoreLine([{ mark: 'correct' }, { mark: 'partial' }, { mark: 'unanswered' }])).toBe('1 of 3 right, 1 close')
  })

  it('survives being saved, and a broken one is dropped', () => {
    expect(savedGrade(JSON.parse(JSON.stringify(grade)))).toEqual(grade)
    for (const bad of [null, 'x', {}, { figures: [{}], issues: [], facts: [] }]) expect(savedGrade(bad)).toBeUndefined()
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

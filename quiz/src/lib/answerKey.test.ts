import { describe, expect, it } from 'vitest'
import { answerKeyLines, isSampleAnswerKey } from './answerKey'

const options = [
  { key: 'A', text: '0.25' },
  { key: 'B', text: '0.40' },
  { key: 'C', text: '$\\frac{1}{2}$' },
]

describe('answerKeyLines', () => {
  it('names a multiple-choice key by its letter and its text', () => {
    expect(answerKeyLines({ type: 'multiple-choice', answer: 'C', options })).toEqual(['C) $\\frac{1}{2}$'])
  })

  it('leaves a letter with no option as the letter', () => {
    expect(answerKeyLines({ type: 'multiple-choice', answer: 'E', options })).toEqual(['E'])
  })

  it('gives a line to each keyed option of a multiple selection', () => {
    expect(answerKeyLines({ type: 'multiple-select', answer: 'AC', options })).toEqual(['A) 0.25', 'C) $\\frac{1}{2}$'])
  })

  it('numbers the blanks when there are several', () => {
    expect(answerKeyLines({ type: 'fill-in', answer: 'pure premium', options: [] })).toEqual(['pure premium'])
    expect(answerKeyLines({ type: 'fill-in', answer: 'frequency | severity', options: [] })).toEqual(['(1) frequency', '(2) severity'])
  })

  it('writes each item of a matching question with its match, in item order', () => {
    expect(answerKeyLines({ type: 'matching', answer: '2A 1C', options, items: ['x', 'y'] })).toEqual(['1. C) $\\frac{1}{2}$', '2. A) 0.25'])
  })

  it('gives a figure as it is keyed', () => {
    expect(answerKeyLines({ type: 'free-entry', answer: '1,250', options: [] })).toEqual(['1,250'])
  })

  it('has no line for a written part or a sample answer kept in the key', () => {
    expect(answerKeyLines({ type: 'free-entry', answer: '', options: [] })).toEqual([])
    const sample = 'The loss ratio method assumes the expected loss ratio holds.\nAlternatively: …'
    expect(isSampleAnswerKey(sample)).toBe(true)
    expect(answerKeyLines({ type: 'free-entry', answer: sample, options: [] })).toEqual([])
  })
})

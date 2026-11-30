import { describe, expect, it } from 'vitest'
import {
  DOT_LIMIT, ENOUGH_ANSWERS, analyticsGate, answerMarks, paceVerdict, practiceCells, sectionRows,
} from './todayAnalytics'
import type { AccuracyDay, AnswerRow } from './accuracyTrend'

const row = (id: string, ok: boolean, day = '2026-11-20', hour = 10): AnswerRow =>
  ({ question_id: id, is_correct: ok, answered_at: `${day}T${String(hour).padStart(2, '0')}:00:00Z` })

const syllabus = {
  topics: [
    { name: 'A. Ratemaking', weight: '45–55%', concepts: [{ name: 'Loss Trend' }] },
    { name: 'B. Reserving', weight: '45–55%', concepts: [{ name: 'Chain Ladder' }] },
  ],
} as never

const questions = new Map([
  ['a', { wiki_link: ['Concepts/Loss+Trend'] }],
  ['b', { wiki_link: ['Concepts/Chain+Ladder'] }],
])

describe('analyticsGate', () => {
  it('counts towards the threshold and opens at it', () => {
    expect(analyticsGate(4)).toEqual({ enough: false, more: 16, percent: 20 })
    expect(analyticsGate(ENOUGH_ANSWERS)).toEqual({ enough: true, more: 0, percent: 100 })
    expect(analyticsGate(80).percent).toBe(100)
  })
})

describe('answerMarks', () => {
  it('orders the answers oldest first', () => {
    expect(answerMarks([row('a', false, '2026-11-21'), row('a', true, '2026-11-20')])).toEqual([true, false])
  })
  it('leaves room for the dots', () => {
    expect(DOT_LIMIT).toBeGreaterThanOrEqual(ENOUGH_ANSWERS)
  })
})

describe('sectionRows', () => {
  it('keeps the syllabus order and prints its weight', () => {
    const rows = sectionRows([row('b', true), row('a', false, '2026-11-20', 9)], questions, syllabus)
    expect(rows.map(r => [r.name, r.weight, r.marks])).toEqual([
      ['A. Ratemaking', '45–55%', [false]],
      ['B. Reserving', '45–55%', [true]],
    ])
    expect(rows.every(r => !r.judged && !r.startHere)).toBe(true)
  })

  it('tags the weaker section only once every section is judged and the span has enough', () => {
    const a = Array.from({ length: 10 }, (_, i) => row('a', i < 3, '2026-11-20', i))
    const b = Array.from({ length: 10 }, (_, i) => row('b', i < 8, '2026-11-21', i))
    const rows = sectionRows([...a, ...b], questions, syllabus)
    expect(rows.map(r => r.startHere)).toEqual([true, false])
    expect(sectionRows([...a, ...b.slice(0, 5)], questions, syllabus).some(r => r.startHere)).toBe(false)
  })

  it('tags nothing when the sections are level', () => {
    const a = Array.from({ length: 10 }, (_, i) => row('a', i < 5, '2026-11-20', i))
    const b = Array.from({ length: 10 }, (_, i) => row('b', i < 5, '2026-11-21', i))
    expect(sectionRows([...a, ...b], questions, syllabus).some(r => r.startHere)).toBe(false)
  })
})

describe('paceVerdict', () => {
  it('allows a little over the exam', () => {
    expect(paceVerdict(262, 262)).toBe('On pace')
    expect(paceVerdict(270, 262)).toBe('On pace')
    expect(paceVerdict(300, 262)).toBe('Slow')
  })
})

describe('practiceCells', () => {
  const day = (d: string, answered: number): AccuracyDay =>
    ({ day: d, answered, correct: 0, byDifficulty: {} as never, answers: [] })

  it('draws a cell a day, ending today, shaded by the busiest', () => {
    const cells = practiceCells({ span: 7, days: [day('2026-11-28', 2), day('2026-11-30', 8)] }, '2026-11-30')
    expect(cells).toHaveLength(7)
    expect(cells[6]).toMatchObject({ day: '2026-11-30', answered: 8, shade: 4 })
    expect(cells[4]).toMatchObject({ day: '2026-11-28', shade: 1 })
    expect(cells[0].shade).toBe(0)
  })

  it('pools three days a cell over 90 days', () => {
    const cells = practiceCells({ span: 90, days: [day('2026-11-29', 3), day('2026-11-30', 1)] }, '2026-11-30')
    expect(cells).toHaveLength(30)
    expect(cells[29]).toMatchObject({ day: '2026-11-30', days: 3, answered: 4, shade: 4 })
  })
})

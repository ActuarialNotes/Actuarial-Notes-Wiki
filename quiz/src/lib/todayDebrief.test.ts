import { describe, expect, it } from 'vitest'
import { debriefOf } from './todayDebrief'
import type { AccuracyTrend } from './accuracyTrend'

const zero = { answered: 0, correct: 0 }
function trend(over: Partial<AccuracyTrend>): AccuracyTrend {
  return {
    span: 7, days: [], total: { ...zero, byDifficulty: { easy: zero, medium: zero, hard: zero } },
    attempts: null, previous: null, rolling: [], window: 3, topics: [], ...over,
  } as AccuracyTrend
}

describe('debriefOf', () => {
  it('says nothing is known with no answers', () => {
    expect(debriefOf(trend({}))).toEqual({ answered: 0, correct: 0, percent: null, change: null, daysStudied: 0 })
  })

  it('counts the answers, the days studied and the change on the week before', () => {
    const d = debriefOf(trend({
      days: [
        { day: '2026-12-10', answered: 6, correct: 4 },
        { day: '2026-12-12', answered: 4, correct: 4 },
      ] as AccuracyTrend['days'],
      total: { answered: 10, correct: 8, byDifficulty: { easy: zero, medium: zero, hard: zero } },
      previous: { answered: 10, correct: 6 },
    }))
    expect(d).toEqual({ answered: 10, correct: 8, percent: 80, change: 20, daysStudied: 2 })
  })
})

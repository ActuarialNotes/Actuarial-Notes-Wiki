import { describe, expect, it } from 'vitest'
import { debriefDays, debriefOf } from './todayDebrief'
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

describe('debriefDays', () => {
  it('lists the seven days ending today, marking the ones studied', () => {
    const days = debriefDays({ days: [{ day: '2026-12-10', answered: 3, correct: 1 }] as AccuracyTrend['days'] }, '2026-12-14')
    expect(days.map(d => d.day)).toEqual(['2026-12-08', '2026-12-09', '2026-12-10', '2026-12-11', '2026-12-12', '2026-12-13', '2026-12-14'])
    expect(days.map(d => d.letter).join('')).toBe('TWTFSSM')
    expect(days.map(d => d.studied)).toEqual([false, false, true, false, false, false, false])
  })
})

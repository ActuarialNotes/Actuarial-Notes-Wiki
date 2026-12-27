import { describe, expect, it } from 'vitest'
import { attemptDay, attemptTime, questionAttempts, type QuestionHistoryRow } from './questionHistory'

const row = (over: Partial<QuestionHistoryRow>): QuestionHistoryRow => ({
  chosen_answer: 'A', is_correct: false, credit: null, time_spent_seconds: 90, answered_at: '2026-12-01T12:00:00Z', ...over,
})

describe('questionAttempts', () => {
  it('lists the newest first, each with its result and time', () => {
    expect(questionAttempts([
      row({ answered_at: '2026-10-01T12:00:00Z' }),
      row({ answered_at: '2026-12-05T12:00:00Z', is_correct: true, credit: 1, time_spent_seconds: 204 }),
      row({ answered_at: '2026-11-01T12:00:00Z', credit: 0.5 }),
    ])).toEqual([
      { at: '2026-12-05T12:00:00Z', state: 'correct', seconds: 204 },
      { at: '2026-11-01T12:00:00Z', state: 'partial', seconds: 90 },
      { at: '2026-10-01T12:00:00Z', state: 'incorrect', seconds: 90 },
    ])
  })

  it('leads with the answer just given, and keeps a blank as unanswered with no time', () => {
    const current = { at: '2026-12-09T12:00:00Z', state: 'correct' as const, seconds: 30 }
    expect(questionAttempts([row({ chosen_answer: null, time_spent_seconds: null })], current)).toEqual([
      current,
      { at: '2026-12-01T12:00:00Z', state: 'unanswered', seconds: null },
    ])
  })
})

describe('the words', () => {
  it("names the day in the reader's own time", () => {
    const now = new Date(2026, 11, 9, 20)
    expect(attemptDay(new Date(2026, 11, 9, 1).toISOString(), now)).toBe('Today')
    expect(attemptDay(new Date(2026, 11, 8, 23, 59).toISOString(), now)).toBe('Yesterday')
    expect(attemptDay(new Date(2026, 9, 18, 9).toISOString(), now)).toBe('18 Oct 2026')
  })

  it('prints the time as a clock, and nothing where none was kept', () => {
    expect(attemptTime({ seconds: 204 })).toBe('3:24')
    expect(attemptTime({ seconds: null })).toBeNull()
  })
})

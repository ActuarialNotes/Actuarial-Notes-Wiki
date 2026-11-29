import { describe, expect, it } from 'vitest'
import { todayConceptsFromRaw, todaySessionKey } from './todayConcepts'

describe('todayConceptsFromRaw', () => {
  const kept = JSON.stringify({ day: '2026-11-29', choice: 25, minutes: 25, fix: ['Fixed'], learn: ['Bayes Theorem'], review: ['Variance'] })

  it("reads the Learn and Review concepts of today's session, lower-cased", () => {
    expect([...todayConceptsFromRaw(kept, '2026-11-29')].sort()).toEqual(['bayes theorem', 'variance'])
  })

  it('leaves out Fix mistakes', () => {
    expect(todayConceptsFromRaw(kept, '2026-11-29').has('fixed')).toBe(false)
  })

  it('is empty for a session kept on another day, nothing kept, or what cannot be read', () => {
    expect(todayConceptsFromRaw(kept, '2026-11-30').size).toBe(0)
    expect(todayConceptsFromRaw(null, '2026-11-29').size).toBe(0)
    expect(todayConceptsFromRaw('{not json', '2026-11-29').size).toBe(0)
  })
})

describe('todaySessionKey', () => {
  it('keys by account and exam, a visitor under "visitor"', () => {
    expect(todaySessionKey('u1', 'P')).toBe('actuarial_today_session_v1:u1:P')
    expect(todaySessionKey(null, 'P')).toBe('actuarial_today_session_v1:visitor:P')
  })
})

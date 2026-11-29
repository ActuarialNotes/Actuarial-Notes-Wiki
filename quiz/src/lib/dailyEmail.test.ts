import { describe, it, expect } from 'vitest'
import {
  deriveTodaysConcepts,
  describePacing,
  localDateHour,
  formatHourLabel,
  emailSessionFor,
  emailSubject,
  parseEmailSession,
  MAX_FIX_CONCEPTS,
  type EmailPlanSnapshot,
} from './dailyEmail'

const plan = (overrides: Partial<EmailPlanSnapshot>): EmailPlanSnapshot => ({
  generatedDate: '2026-07-20',
  todaysConcepts: ['Cached A', 'Cached B'],
  assignments: [],
  ...overrides,
})

describe('deriveTodaysConcepts', () => {
  it('uses todaysConcepts verbatim when the cache was generated today', () => {
    const p = plan({
      generatedDate: '2026-07-21',
      todaysConcepts: ['Duration', 'Convexity'],
      assignments: [{ conceptName: 'Should Not Appear', scheduledDate: '2026-07-21' }],
    })
    expect(deriveTodaysConcepts(p, '2026-07-21')).toEqual(['Duration', 'Convexity'])
  })

  it('reconstructs today from the schedule when the cache is from an earlier day', () => {
    const p = plan({
      generatedDate: '2026-07-19',
      assignments: [
        { conceptName: 'Gen Day', scheduledDate: '2026-07-19' },   // that day's list — excluded
        { conceptName: 'Missed', scheduledDate: '2026-07-20' },    // skipped day — catch-up
        { conceptName: 'Today A', scheduledDate: '2026-07-21' },
        { conceptName: 'Today B', scheduledDate: '2026-07-21' },
        { conceptName: 'Tomorrow', scheduledDate: '2026-07-22' },  // future — excluded
      ],
    })
    expect(deriveTodaysConcepts(p, '2026-07-21')).toEqual(['Missed', 'Today A', 'Today B'])
  })

  it('dedupes repeat assignments of the same concept (case-insensitive), keeping first', () => {
    const p = plan({
      generatedDate: '2026-07-18',
      assignments: [
        { conceptName: 'Bayes Theorem', scheduledDate: '2026-07-19' },
        { conceptName: 'bayes theorem', scheduledDate: '2026-07-21' },
        { conceptName: 'Variance', scheduledDate: '2026-07-20' },
      ],
    })
    expect(deriveTodaysConcepts(p, '2026-07-21')).toEqual(['Bayes Theorem', 'Variance'])
  })

  it('returns empty for future-dated caches (clock skew) and missing fields', () => {
    expect(deriveTodaysConcepts(plan({ generatedDate: '2026-07-22' }), '2026-07-21')).toEqual([])
    expect(deriveTodaysConcepts({}, '2026-07-21')).toEqual([])
    expect(deriveTodaysConcepts(plan({ generatedDate: '2026-07-19', assignments: undefined }), '2026-07-21')).toEqual([])
  })

  it('ignores malformed assignment entries', () => {
    const p = plan({
      generatedDate: '2026-07-20',
      assignments: [
        { conceptName: undefined, scheduledDate: '2026-07-21' },
        { conceptName: 'Ok', scheduledDate: undefined },
        { conceptName: 'Good', scheduledDate: '2026-07-21' },
      ],
    })
    expect(deriveTodaysConcepts(p, '2026-07-21')).toEqual(['Good'])
  })
})

describe('describePacing', () => {
  it('maps every pacing status to a phrase and unknowns to empty', () => {
    expect(describePacing('on_track')).toBe('On track')
    expect(describePacing('ahead')).toBe('Ahead of schedule')
    expect(describePacing('behind')).toBe('Behind schedule')
    expect(describePacing('review_mode')).toBe('Every concept is at Level 3')
    expect(describePacing('target_passed')).toContain('exam date')
    expect(describePacing(undefined)).toBe('')
    expect(describePacing('unknown')).toBe('')
  })
})

describe('localDateHour', () => {
  // 2026-07-21T03:30:00Z — evening of the 20th in New York (UTC-4 in July)
  const now = new Date('2026-07-21T03:30:00Z')

  it('resolves date and hour in the given timezone', () => {
    expect(localDateHour('UTC', now)).toEqual({ date: '2026-07-21', hour: 3 })
    expect(localDateHour('America/New_York', now)).toEqual({ date: '2026-07-20', hour: 23 })
    expect(localDateHour('Australia/Sydney', now)).toEqual({ date: '2026-07-21', hour: 13 })
  })

  it('falls back to UTC for invalid timezones instead of throwing', () => {
    expect(localDateHour('Not/A_Zone', now)).toEqual({ date: '2026-07-21', hour: 3 })
    expect(localDateHour('', now)).toEqual({ date: '2026-07-21', hour: 3 })
  })
})

describe('formatHourLabel', () => {
  it('formats 24h hours as 12h labels', () => {
    expect(formatHourLabel(0)).toBe('12:00 AM')
    expect(formatHourLabel(8)).toBe('8:00 AM')
    expect(formatHourLabel(12)).toBe('12:00 PM')
    expect(formatHourLabel(17)).toBe('5:00 PM')
    expect(formatHourLabel(23)).toBe('11:00 PM')
  })
})


describe('parseEmailSession', () => {
  it('keeps the days it can read and drops the rest', () => {
    const s = parseEmailSession({
      v: 1,
      writtenAt: '2026-11-28T20:00:00Z',
      days: {
        '2026-11-29': {
          minutes: 25, fix: 2, fixConcepts: ['A', 'B', 'C', 'D', 7], learn: ['X', '', 'Y'], review: ['Z'],
          pacing: { dayNumber: 16, totalDays: 66, status: 'on_track' },
        },
        '2026-11-30': { minutes: 0, learn: ['dropped'] },
        'tomorrow': { minutes: 10 },
      },
    })!
    expect(Object.keys(s.days)).toEqual(['2026-11-29'])
    const day = s.days['2026-11-29']
    expect(day.fixConcepts).toHaveLength(MAX_FIX_CONCEPTS)
    expect(day.learn).toEqual(['X', 'Y'])
    expect(day.pacing).toEqual({ dayNumber: 16, totalDays: 66, status: 'on_track' })
    expect(day.finished).toBe(false)
  })

  it('reads nothing that is not a snapshot', () => {
    expect(parseEmailSession(null)).toBeNull()
    expect(parseEmailSession({ v: 2, writtenAt: '', days: {} })).toBeNull()
    expect(parseEmailSession({ v: 1, writtenAt: 'x', days: { '2026-11-29': { minutes: -1 } } })).toBeNull()
  })
})

describe('emailSessionFor', () => {
  const day = (over: Record<string, unknown> = {}) => ({ minutes: 25, fix: 0, fixConcepts: [], learn: ['A'], review: [], ...over })
  const snap = (days: Record<string, ReturnType<typeof day>>) => parseEmailSession({ v: 1, writtenAt: 'w', days })!

  it("sends today's session when one was saved for today", () => {
    const s = snap({ '2026-11-29': day({ learn: ['Today'] }), '2026-11-30': day({ learn: ['Tomorrow'] }) })
    expect(emailSessionFor(s, '2026-11-29')).toEqual({ day: s.days['2026-11-29'], carried: false })
  })

  it('carries the latest earlier day for a reader who has been away', () => {
    const s = snap({ '2026-11-25': day({ learn: ['Old'] }), '2026-11-26': day({ learn: ['Newer'] }) })
    const picked = emailSessionFor(s, '2026-11-29')!
    expect(picked.carried).toBe(true)
    expect(picked.day.learn).toEqual(['Newer'])
  })

  it("sends nothing for a session finished today, an empty one, or only tomorrow's", () => {
    expect(emailSessionFor(snap({ '2026-11-29': day({ finished: true }), '2026-11-28': day() }), '2026-11-29')).toBeNull()
    expect(emailSessionFor(snap({ '2026-11-29': day({ learn: [] }) }), '2026-11-29')).toBeNull()
    expect(emailSessionFor(snap({ '2026-11-30': day() }), '2026-11-29')).toBeNull()
  })
})

describe('emailSubject', () => {
  const part = (label: string, over: Partial<Parameters<typeof emailSubject>[0][number]> = {}) =>
    ({ label, minutes: 25, learn: 4, review: 3, fix: 2, ...over })

  it('says what the first exam holds, and names the others', () => {
    expect(emailSubject([part('Exam P')])).toBe('Exam P today: 25 minutes, 4 new concepts')
    expect(emailSubject([part('Exam P'), part('Exam 5')])).toBe('Exam P today: 25 minutes, 4 new concepts, and Exam 5')
    expect(emailSubject([part('Exam P'), part('Exam 5'), part('Exam FM')])).toBe('Exam P today: 25 minutes, 4 new concepts, and 2 more exams')
  })

  it('falls back to review, then mistakes, when nothing is new', () => {
    expect(emailSubject([part('Exam P', { learn: 0 })])).toBe('Exam P today: 25 minutes, 3 to review')
    expect(emailSubject([part('Exam P', { learn: 0, review: 0, fix: 1, minutes: null })])).toBe('Exam P today: 1 mistake to fix')
    expect(emailSubject([part('Exam P', { learn: 1 })])).toBe('Exam P today: 25 minutes, 1 new concept')
    expect(emailSubject([])).toBe('Your session today')
  })
})

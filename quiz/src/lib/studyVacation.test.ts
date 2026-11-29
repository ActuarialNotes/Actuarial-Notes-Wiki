import { describe, it, expect } from 'vitest'
import {
  breakOutlastsLevel1,
  formatRun,
  longestBreak,
  nextVacationDay,
  restWeekdaysOf,
  sameVacation,
  toggleRestWeekday,
  toggleVacationDay,
  upcomingVacationDays,
  vacationDaysOf,
  vacationRuns,
  vacationSummary,
  vacationTester,
  weekdayOf,
} from './studyVacation'

// 2026-11-29 is a Sunday.
const SUN = '2026-11-29'

describe('the days kept free', () => {
  it('reads weekdays Monday first, dropping junk and all seven', () => {
    expect(restWeekdaysOf({ restWeekdays: [0, 6, 6, 9, -1] })).toEqual([6, 0])
    expect(restWeekdaysOf({ restWeekdays: [0, 1, 2, 3, 4, 5, 6] })).toEqual([])
    expect(restWeekdaysOf(null)).toEqual([])
  })

  it('reads dates sorted and unique', () => {
    expect(vacationDaysOf({ vacationDays: ['2026-12-25', 'bad', '2026-12-24', '2026-12-25'] }))
      .toEqual(['2026-12-24', '2026-12-25'])
  })

  it('tests a day against both', () => {
    const test = vacationTester({ restWeekdays: [0], vacationDays: ['2026-12-02'] })
    expect(weekdayOf(SUN)).toBe(0)
    expect(test(SUN)).toBe(true)
    expect(test('2026-12-06')).toBe(true)
    expect(test('2026-12-02')).toBe(true)
    expect(test('2026-12-01')).toBe(false)
    expect(vacationTester({})('2026-12-01')).toBe(false)
  })
})

describe('editing', () => {
  it('toggles a date', () => {
    expect(toggleVacationDay(['2026-12-25'], '2026-12-24')).toEqual(['2026-12-24', '2026-12-25'])
    expect(toggleVacationDay(['2026-12-25'], '2026-12-25')).toEqual([])
    expect(toggleVacationDay([], 'nope')).toEqual([])
  })

  it('toggles a weekday, never reaching all seven', () => {
    expect(toggleRestWeekday([0], 6)).toEqual([6, 0])
    expect(toggleRestWeekday([6, 0], 0)).toEqual([6])
    expect(toggleRestWeekday([1, 2, 3, 4, 5, 6], 0)).toEqual([1, 2, 3, 4, 5, 6])
  })

  it('keeps only the dates still to come', () => {
    expect(upcomingVacationDays(['2026-11-28', SUN, '2026-12-01'], SUN)).toEqual([SUN, '2026-12-01'])
  })
})

describe('runs and summaries', () => {
  it('groups consecutive dates across a month end', () => {
    const runs = vacationRuns(['2026-12-01', '2026-11-30', '2026-12-05'])
    expect(runs).toEqual([
      { start: '2026-11-30', end: '2026-12-01', days: 2 },
      { start: '2026-12-05', end: '2026-12-05', days: 1 },
    ])
    expect(formatRun(runs[0])).toContain(' to ')
  })

  it('names weekly days and counts dates still to come', () => {
    expect(vacationSummary({}, SUN)).toBeNull()
    expect(vacationSummary({ restWeekdays: [0] }, SUN)).toBe('Sundays')
    expect(vacationSummary({ restWeekdays: [6, 0] }, SUN)).toBe('Saturdays and Sundays')
    expect(vacationSummary({ restWeekdays: [1, 3, 5] }, SUN)).toBe('3 days a week')
    expect(vacationSummary({ vacationDays: ['2026-11-01', '2026-12-24', '2026-12-25'] }, SUN)).toBe('2 days')
    // Dec 6 is a Sunday: already off every week, so it adds nothing.
    expect(vacationSummary({ restWeekdays: [0], vacationDays: ['2026-12-06', '2026-12-24'] }, SUN)).toBe('Sundays, and 1 day')
  })
})

describe('the nudges', () => {
  it('finds the next day off within a horizon', () => {
    const test = vacationTester({ vacationDays: ['2026-12-10'] })
    expect(nextVacationDay(test, SUN, 14)).toBe('2026-12-10')
    expect(nextVacationDay(test, SUN, 7)).toBeNull()
  })

  it('measures the longest break, weekly days included', () => {
    const test = vacationTester({ restWeekdays: [0], vacationDays: ['2026-12-21', '2026-12-22', '2026-12-23', '2026-12-24', '2026-12-25', '2026-12-26'] })
    const run = longestBreak(test, SUN, '2027-01-31')
    // Sunday Dec 20 to Sunday Dec 27.
    expect(run).toEqual({ start: '2026-12-20', end: '2026-12-27', days: 8 })
    expect(breakOutlastsLevel1(run)).toBe(true)
    expect(breakOutlastsLevel1({ start: SUN, end: SUN, days: 1 })).toBe(false)
    expect(longestBreak(vacationTester({}), SUN, '2027-01-31')).toBeNull()
  })

  it('compares two configs by the days they keep free', () => {
    expect(sameVacation({ restWeekdays: [0, 6] }, { restWeekdays: [6, 0], vacationDays: [] })).toBe(true)
    expect(sameVacation({ vacationDays: ['2026-12-24'] }, {})).toBe(false)
  })
})

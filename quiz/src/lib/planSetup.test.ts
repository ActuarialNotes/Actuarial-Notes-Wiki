import { describe, expect, it } from 'vitest'
import { defaultReadyPreset, inWindow, isUsableReadyDate, readyOptions, windowWeeks } from './planSetup'

describe('windowWeeks', () => {
  it('lays a window out Monday first, with blanks either side and past days closed', () => {
    // Jan 14, 2027 is a Thursday; the window runs to Monday Jan 25.
    const weeks = windowWeeks('2027-01-14', '2027-01-25', '2027-01-16')
    expect(weeks).toHaveLength(3)
    expect(weeks[0][0]).toMatchObject({ date: '2027-01-11', inWindow: false, open: false })
    expect(weeks[0][3]).toMatchObject({ date: '2027-01-14', day: 14, inWindow: true, open: false })
    expect(weeks[0][5]).toMatchObject({ date: '2027-01-16', inWindow: true, open: true })
    expect(weeks[2][0]).toMatchObject({ date: '2027-01-25', inWindow: true, open: true })
    expect(weeks[2][1]).toMatchObject({ date: '2027-01-26', inWindow: false })
    expect(weeks.flat().filter(d => d.inWindow)).toHaveLength(12)
  })

  it('leaves out the weeks of a long window already gone', () => {
    // A DISC window, Oct 15 – Dec 15, 2026, on Monday Nov 23.
    const weeks = windowWeeks('2026-10-15', '2026-12-15', '2026-11-23')
    expect(weeks[0][0]).toMatchObject({ date: '2026-11-23', inWindow: true, open: true })
    expect(weeks).toHaveLength(4)
    // On a Thursday the week's past days stay, closed.
    expect(windowWeeks('2026-10-15', '2026-12-15', '2026-11-26')[0][0]).toMatchObject({ date: '2026-11-23', open: false })
  })
})

describe('inWindow', () => {
  it('holds a day to its window, and a one-day sitting to its day', () => {
    expect(inWindow('2027-01-20', '2027-01-14', '2027-01-25')).toBe(true)
    expect(inWindow('2027-01-26', '2027-01-14', '2027-01-25')).toBe(false)
    expect(inWindow('2027-01-14', '2027-01-14', null)).toBe(true)
    expect(inWindow(null, '2027-01-14', null)).toBe(false)
  })
})

describe('the ready date', () => {
  it('offers the day before, a week and two weeks before', () => {
    expect(readyOptions('2027-01-20', '2026-11-29')).toEqual([
      { preset: '1d', label: 'The day before', date: '2027-01-19', usable: true },
      { preset: '1w', label: '1 week before', date: '2027-01-13', usable: true },
      { preset: '2w', label: '2 weeks before', date: '2027-01-06', usable: true },
    ])
  })

  it('defaults to two weeks before, or the longest buffer that still leaves a day', () => {
    expect(defaultReadyPreset('2027-01-20', '2026-11-29')).toBe('2w')
    expect(defaultReadyPreset('2026-12-10', '2026-11-29')).toBe('1w')
    expect(defaultReadyPreset('2026-12-02', '2026-11-29')).toBe('1d')
    expect(defaultReadyPreset('2026-11-30', '2026-11-29')).toBeNull()
  })

  it('takes a typed date after today and no later than the exam', () => {
    expect(isUsableReadyDate('2027-01-10', '2027-01-20', '2026-11-29')).toBe(true)
    expect(isUsableReadyDate('2027-01-20', '2027-01-20', '2026-11-29')).toBe(true)
    expect(isUsableReadyDate('2027-01-21', '2027-01-20', '2026-11-29')).toBe(false)
    expect(isUsableReadyDate('2026-11-29', '2027-01-20', '2026-11-29')).toBe(false)
    expect(isUsableReadyDate('2027-02-30', '2027-03-20', '2026-11-29')).toBe(false)
  })
})

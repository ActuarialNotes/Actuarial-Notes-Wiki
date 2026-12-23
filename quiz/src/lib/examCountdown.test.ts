import { describe, expect, it } from 'vitest'
import {
  COUNTDOWN_DAYS,
  LAST_SEND_DAYS,
  countdownDaysBetween,
  countdownExams,
  countdownKey,
  countdownSubject,
  type CountdownAccount,
} from './examCountdown'

const TODAY = '2026-12-14'
const planner: CountdownAccount = { signupDate: '2026-10-29', practicedSince: false, optedOut: false }

describe('countdownDaysBetween', () => {
  it('counts whole days', () => {
    expect(countdownDaysBetween('2026-12-14', '2027-02-04')).toBe(52)
    expect(countdownDaysBetween('2026-12-14', '2026-12-14')).toBe(0)
    expect(countdownDaysBetween('2026-12-14', '2026-12-01')).toBe(-13)
  })
  it('reads an unparseable date as 0', () => {
    expect(countdownDaysBetween('nope', '2026-12-14')).toBe(0)
  })
})

describe('countdownExams', () => {
  it('names an early planner\'s exam once it is within 60 days', () => {
    const exams = [{ examId: 'FM', status: 'in_progress', targetDate: '2027-02-04' }]
    expect(countdownExams(planner, exams, new Set(), TODAY)).toEqual([
      { examId: 'FM', targetDate: '2027-02-04', daysLeft: 52 },
    ])
  })

  it('waits until the exam is 60 days away', () => {
    const exams = [{ examId: 'FAM', status: 'in_progress', targetDate: '2027-02-18' }] // 66 days
    expect(countdownExams(planner, exams, new Set(), TODAY)).toEqual([])
    expect(countdownExams(planner, exams, new Set(), '2026-12-20')).toEqual([
      { examId: 'FAM', targetDate: '2027-02-18', daysLeft: COUNTDOWN_DAYS },
    ])
  })

  it('sends nothing in the last week', () => {
    const exams = [{ examId: 'P', status: 'in_progress', targetDate: '2026-12-20' }]
    const early = { ...planner, signupDate: '2026-09-01' }
    expect(countdownExams(early, exams, new Set(), TODAY)).toEqual([])
    expect(countdownExams(early, exams, new Set(), '2026-12-13')[0].daysLeft).toBe(LAST_SEND_DAYS)
  })

  it('leaves out an account that signed up 60 days or less before its exam', () => {
    const late = { ...planner, signupDate: '2026-12-06' } // FM is 60 days after
    const exams = [{ examId: 'FM', status: 'in_progress', targetDate: '2027-02-04' }]
    expect(countdownExams(late, exams, new Set(), TODAY)).toEqual([])
  })

  it('leaves out an account that has practiced since signing up, or turned it off', () => {
    const exams = [{ examId: 'FM', status: 'in_progress', targetDate: '2027-02-04' }]
    expect(countdownExams({ ...planner, practicedSince: true }, exams, new Set(), TODAY)).toEqual([])
    expect(countdownExams({ ...planner, optedOut: true }, exams, new Set(), TODAY)).toEqual([])
  })

  it('names only exams being studied, with a date', () => {
    const exams = [
      { examId: 'P', status: 'not_started', targetDate: '2027-01-21' },
      { examId: 'FM', status: 'completed', targetDate: '2027-01-21' },
      { examId: 'SRM', status: 'in_progress', targetDate: null },
    ]
    expect(countdownExams(planner, exams, new Set(), TODAY)).toEqual([])
  })

  it('sends once per exam date, and again for a new date', () => {
    const exams = [{ examId: 'FM', status: 'in_progress', targetDate: '2027-02-04' }]
    const sent = new Set([countdownKey('FM', '2027-02-04')])
    expect(countdownExams(planner, exams, sent, TODAY)).toEqual([])
    const moved = [{ examId: 'FM', status: 'in_progress', targetDate: '2027-02-09' }]
    expect(countdownExams(planner, moved, sent, TODAY)).toHaveLength(1)
  })

  it('lists several exams nearest first', () => {
    const exams = [
      { examId: 'MAS-II', status: 'in_progress', targetDate: '2027-01-27' },
      { examId: 'CAS-5', status: 'in_progress', targetDate: '2027-04-13' },
      { examId: 'MAS-I', status: 'in_progress', targetDate: '2027-01-27' },
      { examId: 'P', status: 'in_progress', targetDate: '2027-01-21' },
    ]
    const early = { ...planner, signupDate: '2026-11-11' }
    expect(countdownExams(early, exams, new Set(), TODAY).map(e => e.examId)).toEqual(['P', 'MAS-I', 'MAS-II'])
  })
})

describe('countdownSubject', () => {
  it('names one exam', () => {
    expect(countdownSubject([{ label: 'Exam FM', daysLeft: 52 }])).toBe('You have 52 days until Exam FM')
    expect(countdownSubject([{ label: 'Exam FM', daysLeft: 1 }])).toBe('You have 1 day until Exam FM')
  })
  it('joins exams on the same day', () => {
    expect(countdownSubject([
      { label: 'Exam MAS-I', daysLeft: 44 },
      { label: 'Exam MAS-II', daysLeft: 44 },
    ])).toBe('You have 44 days until Exam MAS-I and Exam MAS-II')
  })
  it('leads with the nearest of exams on different days', () => {
    expect(countdownSubject([
      { label: 'Exam P', daysLeft: 38 },
      { label: 'Exam MAS-I', daysLeft: 44 },
      { label: 'Exam MAS-II', daysLeft: 44 },
    ])).toBe('You have 38 days until Exam P, with 2 more exams coming up')
  })
  it('is empty for no exams', () => {
    expect(countdownSubject([])).toBe('')
  })
})

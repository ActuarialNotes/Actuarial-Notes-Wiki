import { describe, expect, it } from 'vitest'
import { EXAM_SITTINGS } from '@/data/examSittings'
import {
  endOfDayAnywhere,
  extendsPro,
  extensionInForce,
  extensionNotice,
  extensionSheetLine,
  extensionExamName,
  planSittingExtension,
  shortDate,
  sittingSpan,
  type ProExtension,
} from './proExtension'

const fm = (target_date: string | null, status = 'in_progress') => ({ exam_id: 'FM', status, target_date })

describe('planSittingExtension', () => {
  it('runs Pro through the last day of the window holding the exam date', () => {
    const plan = planSittingExtension([fm('2027-02-04')], EXAM_SITTINGS, '2026-12-18')
    expect(plan).toEqual({
      examId: 'FM',
      examDate: '2027-02-04',
      sittingStart: '2027-02-04',
      sittingEnd: '2027-02-15',
      through: '2027-02-15',
      until: '2027-02-16T11:59:59.000Z',
    })
  })

  it('takes the nearest exam still being studied, today or later', () => {
    const rows = [
      { exam_id: 'P', status: 'in_progress', target_date: '2026-12-01' },
      { exam_id: 'P', status: 'completed', target_date: '2027-01-15' },
      fm('2027-04-05'),
      { exam_id: 'MAS-I', status: 'in_progress', target_date: null },
    ]
    expect(planSittingExtension(rows, EXAM_SITTINGS, '2026-12-18')?.examId).toBe('FM')
    expect(planSittingExtension(rows, EXAM_SITTINGS, '2026-12-18')?.through).toBe('2027-04-12')
  })

  it('runs through the date itself when no window on file holds it', () => {
    const plan = planSittingExtension([fm('2027-03-01')], EXAM_SITTINGS, '2026-12-18')
    expect(plan).toMatchObject({ sittingStart: null, sittingEnd: null, through: '2027-03-01' })
  })

  it('is null with no upcoming exam date', () => {
    expect(planSittingExtension([fm(null), fm('2026-11-01')], EXAM_SITTINGS, '2026-12-18')).toBeNull()
  })
})

describe('endOfDayAnywhere / extendsPro', () => {
  it('ends the day at UTC-12', () => {
    expect(endOfDayAnywhere('2027-02-15')).toBe('2027-02-16T11:59:59.000Z')
    expect(() => endOfDayAnywhere('Feb 15')).toThrow()
  })
  it('only ever adds time', () => {
    const now = Date.parse('2026-12-18T00:00:00Z')
    expect(extendsPro('2027-02-02T13:16:49Z', '2027-02-16T11:59:59Z', now)).toBe(true)
    expect(extendsPro('2099-12-31T23:59:59Z', '2027-02-16T11:59:59Z', now)).toBe(false)
    expect(extendsPro(null, '2027-02-16T11:59:59Z', now)).toBe(true)
    expect(extendsPro('2026-01-01T00:00:00Z', '2026-12-01T00:00:00Z', now)).toBe(false)
  })
})

const ext = (over: Partial<ProExtension> = {}): ProExtension => ({
  id: 'x',
  new_end: '2027-02-16T11:59:59.000Z',
  through_date: '2027-02-15',
  exam_id: 'FM',
  sitting_start: '2027-02-04',
  sitting_end: '2027-02-15',
  note: null,
  created_at: '2026-12-18T10:00:00Z',
  seen_at: null,
  ...over,
})

describe('what the reader sees', () => {
  it('prints dates the same in every time zone', () => {
    expect(shortDate('2027-02-15')).toBe('Feb 15, 2027')
    expect(sittingSpan('2027-02-04', '2027-02-15')).toBe('February 4 to 15, 2027')
    expect(sittingSpan('2027-01-28', '2027-02-03')).toBe('January 28, 2027 to February 3, 2027')
    expect(sittingSpan('2027-02-04', '2027-02-04')).toBe('February 4, 2027')
  })

  it('writes the notice', () => {
    expect(extensionNotice(ext())).toEqual({
      title: 'Congratulations! Your Pro subscription has been extended to February 15, 2027.',
      lines: [
        'We’ve extended your Actuarial Notes Pro to cover your Exam FM sitting, February 4 to 15, 2027. You can see the expiry date any time in Settings.',
        'Thank you for your support.',
      ],
    })
    expect(extensionNotice(ext({ exam_id: null, sitting_start: null, sitting_end: null })).lines[0])
      .toBe('We’ve extended your Actuarial Notes Pro. You can see the expiry date any time in Settings.')
    expect(extensionSheetLine(ext())).toBe(
      'We’ve extended your Actuarial Notes Pro to cover your Exam FM sitting, February 4 to 15, 2027. It doesn’t renew, and you won’t be charged.')
  })

  it('names the exam as the email does', () => {
    expect(extensionExamName('FM')).toBe('Exam FM')
    expect(extensionExamName('CAS-5')).toBe('Exam 5')
    expect(extensionExamName('CAS-DA')).toBe('Exam DISC-DA')
    expect(extensionExamName('VEE-MS')).toBe('VEE-MS')
  })

  it('is in force only while its end is the account’s end', () => {
    const older = ext({ id: 'old', created_at: '2026-10-01T00:00:00Z', new_end: '2026-12-01T11:59:59.000Z' })
    expect(extensionInForce([older, ext()], '2027-02-16T11:59:59+00:00')?.id).toBe('x')
    expect(extensionInForce([ext()], '2027-05-01T00:00:00Z')).toBeNull()
    expect(extensionInForce([ext()], null)).toBeNull()
    expect(extensionInForce([], '2027-02-16T11:59:59Z')).toBeNull()
  })
})

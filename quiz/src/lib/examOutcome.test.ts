import { describe, expect, it } from 'vitest'
import { EXAM_SITTINGS } from '../data/examSittings'
import { sittingDetailsFor } from '../data/examSittingDetails'
import {
  askFrom, laterDate, mergeOutcomeRecords, outcomeKey, outcomeRecord, outcomeToAsk,
  parseOutcomeRecords, resultsDateFor, type OutcomeRecord,
} from './examOutcome'

const none = () => null
const row = (exam_id: string, target_date: string | null, status = 'in_progress') => ({ exam_id, status, target_date })
const rec = (exam_id: string, exam_date: string, outcome: OutcomeRecord['outcome'], answered_at = '2026-12-01T00:00:00Z', ask_after: string | null = null): OutcomeRecord =>
  ({ exam_id, exam_date, outcome, answered_at, ask_after })

describe('resultsDateFor', () => {
  it('reads the first published results date of the sitting the date falls in', () => {
    // SOA FM, October 2026: passing numbers Dec 11, transcripts Dec 14.
    expect(resultsDateFor('FM', '2026-10-05', EXAM_SITTINGS, sittingDetailsFor)).toBe('2026-12-11')
  })
  it('is null where nothing is published', () => {
    expect(resultsDateFor('CAS-5', '2026-04-15', EXAM_SITTINGS, sittingDetailsFor)).toBeNull()
    expect(resultsDateFor('FM', '1999-01-01', EXAM_SITTINGS, sittingDetailsFor)).toBeNull()
  })
})

describe('askFrom', () => {
  it('is the day after the exam, or the results date when later', () => {
    expect(askFrom('2026-10-05', null)).toBe('2026-10-06')
    expect(askFrom('2026-10-05', '2026-12-11')).toBe('2026-12-11')
    expect(askFrom('2026-10-05', '2026-10-05')).toBe('2026-10-06')
  })
})

describe('outcomeToAsk', () => {
  const today = '2026-12-13'

  it('asks about an exam whose date has gone by', () => {
    expect(outcomeToAsk([row('P', '2026-12-01')], [], today, none)).toEqual({ examId: 'P', examDate: '2026-12-01' })
  })

  it('does not ask on or before the exam date, without a date, or once passed or removed', () => {
    expect(outcomeToAsk([row('P', today)], [], today, none)).toBeNull()
    expect(outcomeToAsk([row('P', '2027-01-10')], [], today, none)).toBeNull()
    expect(outcomeToAsk([row('P', null)], [], today, none)).toBeNull()
    expect(outcomeToAsk([row('P', '2026-12-01', 'completed')], [], today, none)).toBeNull()
    expect(outcomeToAsk([row('P', '2026-12-01', 'not_started')], [], today, none)).toBeNull()
  })

  it('waits for a published results date', () => {
    const results = () => '2026-12-20'
    expect(outcomeToAsk([row('FM', '2026-10-05')], [], today, results)).toBeNull()
    expect(outcomeToAsk([row('FM', '2026-10-05')], [], '2026-12-20', results)).not.toBeNull()
  })

  it('asks once: an answer for that date stops it, an answer for another date does not', () => {
    expect(outcomeToAsk([row('P', '2026-12-01')], [rec('P', '2026-12-01', 'passed')], today, none)).toBeNull()
    expect(outcomeToAsk([row('P', '2026-12-01')], [rec('P', '2026-12-01', 'rather-not-say')], today, none)).toBeNull()
    expect(outcomeToAsk([row('P', '2026-12-01')], [rec('P', '2026-09-01', 'not-passed')], today, none)).not.toBeNull()
  })

  it('asks again after waiting, and not before', () => {
    const waiting = [rec('P', '2026-12-01', 'waiting', '2026-12-02T00:00:00Z', '2026-12-16')]
    expect(outcomeToAsk([row('P', '2026-12-01')], waiting, today, none)).toBeNull()
    expect(outcomeToAsk([row('P', '2026-12-01')], waiting, '2026-12-16', none)).not.toBeNull()
  })

  it('stays away while put off on this device', () => {
    const later = { [outcomeKey('P', '2026-12-01')]: '2026-12-15' }
    expect(outcomeToAsk([row('P', '2026-12-01')], [], today, none, later)).toBeNull()
    expect(outcomeToAsk([row('P', '2026-12-01')], [], '2026-12-15', none, later)).not.toBeNull()
  })

  it('leaves a date more than a year back alone, and picks the oldest otherwise', () => {
    expect(outcomeToAsk([row('P', '2025-11-01')], [], today, none)).toBeNull()
    expect(outcomeToAsk([row('FM', '2026-12-05'), row('P', '2026-11-20')], [], today, none))
      .toEqual({ examId: 'P', examDate: '2026-11-20' })
  })
})

describe('outcomeRecord', () => {
  const now = new Date('2026-12-13T10:00:00Z')
  const q = { examId: 'P', examDate: '2026-12-01' }
  it('keeps an answer with no day to ask again', () => {
    expect(outcomeRecord(q, 'passed', now, null)).toMatchObject({ outcome: 'passed', ask_after: null })
  })
  it('asks again two weeks after waiting, or on a later results date', () => {
    expect(outcomeRecord(q, 'waiting', now, null).ask_after).toBe('2026-12-27')
    expect(outcomeRecord(q, 'waiting', now, '2027-01-15').ask_after).toBe('2027-01-15')
  })
  it('puts the question away for a week', () => {
    expect(laterDate('2026-12-13')).toBe('2026-12-20')
  })
})

describe('parse and merge', () => {
  it('drops malformed records', () => {
    const raw = JSON.stringify([rec('P', '2026-12-01', 'passed'), { exam_id: 'P', outcome: 'maybe' }, 3])
    expect(parseOutcomeRecords(raw)).toHaveLength(1)
    expect(parseOutcomeRecords('nope')).toEqual([])
    expect(parseOutcomeRecords(null)).toEqual([])
  })
  it('keeps the newest record per exam date', () => {
    const merged = mergeOutcomeRecords(
      [rec('P', '2026-12-01', 'waiting', '2026-12-02T00:00:00Z')],
      [rec('P', '2026-12-01', 'passed', '2026-12-10T00:00:00Z'), rec('FM', '2026-10-05', 'not-passed')],
    )
    expect(merged).toHaveLength(2)
    expect(merged.find(r => r.exam_id === 'P')?.outcome).toBe('passed')
  })
})

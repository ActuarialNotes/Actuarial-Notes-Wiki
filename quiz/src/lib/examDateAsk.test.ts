import { describe, expect, it } from 'vitest'
import { EXAM_DATE_SKIPPED_KEY, loadSkipped, parseSkipped, saveSkipped, shouldAskExamDate, withSkipped } from './examDateAsk'

const base = { examKey: 'CAS-5', inDevelopment: false, status: undefined, targetDate: null, skipped: [] as string[] }

function memoryStore() {
  const data = new Map<string, string>()
  return { getItem: (k: string) => data.get(k) ?? null, setItem: (k: string, v: string) => void data.set(k, v), data }
}

describe('shouldAskExamDate', () => {
  it('asks a reader who has not added the exam', () => {
    expect(shouldAskExamDate(base)).toBe(true)
  })

  it('asks a reader who added the exam without a date', () => {
    expect(shouldAskExamDate({ ...base, status: 'in_progress' })).toBe(true)
  })

  it('does not ask once there is a date', () => {
    expect(shouldAskExamDate({ ...base, status: 'in_progress', targetDate: '2027-05-01' })).toBe(false)
  })

  it('does not ask about a passed exam', () => {
    expect(shouldAskExamDate({ ...base, status: 'completed' })).toBe(false)
  })

  it('does not ask about an exam in development, or with no study guide', () => {
    expect(shouldAskExamDate({ ...base, inDevelopment: true })).toBe(false)
    expect(shouldAskExamDate({ ...base, examKey: null })).toBe(false)
  })

  it('does not ask again after "Not now" for that exam, but does for another', () => {
    expect(shouldAskExamDate({ ...base, skipped: ['CAS-5'] })).toBe(false)
    expect(shouldAskExamDate({ ...base, examKey: 'P', skipped: ['CAS-5'] })).toBe(true)
  })
})

describe('the "Not now" record', () => {
  it('reads anything unreadable as empty', () => {
    expect(parseSkipped(null)).toEqual([])
    expect(parseSkipped('not json')).toEqual([])
    expect(parseSkipped('{"a":1}')).toEqual([])
    expect(parseSkipped('["P", 3, "FM"]')).toEqual(['P', 'FM'])
  })

  it('keeps each exam once', () => {
    expect(withSkipped(['P'], 'P')).toEqual(['P'])
    expect(withSkipped(['P'], 'FM')).toEqual(['P', 'FM'])
  })

  it('round-trips through a store', () => {
    const store = memoryStore()
    saveSkipped('P', store)
    saveSkipped('FM', store)
    saveSkipped('P', store)
    expect(loadSkipped(store)).toEqual(['P', 'FM'])
    expect(JSON.parse(store.data.get(EXAM_DATE_SKIPPED_KEY)!)).toEqual(['P', 'FM'])
  })

  it('reads nothing with no store', () => {
    expect(loadSkipped(null)).toEqual([])
    expect(() => saveSkipped('P', null)).not.toThrow()
  })
})

describe("Today's Not sure yet", () => {
  it('puts the question off for the day it was said, and no longer', async () => {
    const { loadSkippedToday, saveSkippedToday } = await import('./examDateAsk')
    const store = memoryStore()
    saveSkippedToday('CAS-5', '2026-12-14', store)
    expect(loadSkippedToday('2026-12-14', store)).toEqual(['CAS-5'])
    expect(loadSkippedToday('2026-12-15', store)).toEqual([])
    expect(shouldAskExamDate({ ...base, status: 'in_progress', skipped: loadSkippedToday('2026-12-15', store) })).toBe(true)
  })

  it('keeps one day per exam, the latest', async () => {
    const { EXAM_DATE_TODAY_SKIPPED_KEY, loadSkippedToday, saveSkippedToday } = await import('./examDateAsk')
    const store = memoryStore()
    saveSkippedToday('P', '2026-12-13', store)
    saveSkippedToday('P', '2026-12-14', store)
    saveSkippedToday('FM', '2026-12-14', store)
    expect(JSON.parse(store.data.get(EXAM_DATE_TODAY_SKIPPED_KEY)!)).toEqual({ P: '2026-12-14', FM: '2026-12-14' })
    expect(loadSkippedToday('2026-12-14', store).sort()).toEqual(['FM', 'P'])
  })

  it('reads anything unreadable as nothing put off', async () => {
    const { parseSkippedDays } = await import('./examDateAsk')
    expect(parseSkippedDays('not json')).toEqual({})
    expect(parseSkippedDays('["P"]')).toEqual({})
    expect(parseSkippedDays('{"P":3,"FM":"2026-12-14"}')).toEqual({ FM: '2026-12-14' })
  })
})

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

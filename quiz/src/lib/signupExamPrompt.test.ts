import { describe, expect, it } from 'vitest'
import { EXAM_PROMPT_METADATA, NEW_ACCOUNT_DAYS, blocksPrompt, parseAskedHere, shouldAskExam, withAsked, type ExamPromptInput } from './signupExamPrompt'

const now = new Date('2026-12-08T12:00:00Z')
const base: ExamPromptInput = {
  userId: 'u1',
  createdAt: '2026-12-08T11:00:00Z',
  metadata: {},
  examsLoaded: true,
  examCount: 0,
  askedHere: [],
  pathname: '/wiki/question/p-1',
  now,
}

describe('shouldAskExam', () => {
  it('asks a new account with no exams', () => {
    expect(shouldAskExam(base)).toBe(true)
  })
  it('waits for the exams to load', () => {
    expect(shouldAskExam({ ...base, examsLoaded: false })).toBe(false)
  })
  it('never asks a visitor or an account with an exam', () => {
    expect(shouldAskExam({ ...base, userId: null })).toBe(false)
    expect(shouldAskExam({ ...base, examCount: 1 })).toBe(false)
  })
  it('asks once, on the account or in this browser', () => {
    expect(shouldAskExam({ ...base, metadata: { [EXAM_PROMPT_METADATA]: '2026-12-08' } })).toBe(false)
    expect(shouldAskExam({ ...base, askedHere: ['u1'] })).toBe(false)
    expect(shouldAskExam({ ...base, askedHere: ['u2'] })).toBe(true)
  })
  it('asks only a new account', () => {
    const old = new Date(now.getTime() - (NEW_ACCOUNT_DAYS + 1) * 86_400_000).toISOString()
    expect(shouldAskExam({ ...base, createdAt: old })).toBe(false)
    expect(shouldAskExam({ ...base, createdAt: undefined })).toBe(false)
    expect(shouldAskExam({ ...base, createdAt: 'not a date' })).toBe(false)
  })
  it('waits off a session, a game and the sign-in screens', () => {
    for (const p of ['/quiz', '/review', '/class/exam-5', '/auth', '/auth/callback', '/battle', '/craft']) {
      expect(blocksPrompt(p)).toBe(true)
      expect(shouldAskExam({ ...base, pathname: p })).toBe(false)
    }
    expect(blocksPrompt('/dashboard')).toBe(false)
  })
})

describe('the browser list', () => {
  it('reads leniently and adds without repeats', () => {
    expect(parseAskedHere(null)).toEqual([])
    expect(parseAskedHere('{')).toEqual([])
    expect(parseAskedHere('["a",1,"b"]')).toEqual(['a', 'b'])
    expect(withAsked(['a'], 'a')).toEqual(['a'])
    expect(withAsked(['a'], 'b')).toEqual(['a', 'b'])
  })
})

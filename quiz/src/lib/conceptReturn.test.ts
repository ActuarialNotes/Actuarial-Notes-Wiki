import { describe, expect, it } from 'vitest'
import { isExamPath, markConceptReturn, practisedConceptOn, takeConceptReturn } from './conceptReturn'

function memory(): Storage {
  const map = new Map<string, string>()
  return {
    get length() { return map.size },
    clear: () => map.clear(),
    getItem: k => map.get(k) ?? null,
    key: i => [...map.keys()][i] ?? null,
    removeItem: k => { map.delete(k) },
    setItem: (k, v) => { map.set(k, String(v)) },
  }
}

describe('conceptReturn', () => {
  it('knows an exam page', () => {
    expect(isExamPath('/wiki/exam/ACIA-M1')).toBe(true)
    expect(isExamPath('/wiki/exam/Exam-P-1?concept=x#y')).toBe(true)
    expect(isExamPath('/wiki/concept/Climate-Change')).toBe(false)
    expect(isExamPath('/wiki')).toBe(false)
  })

  it('hands the concept to the exam page it went back to, once', () => {
    const s = memory()
    markConceptReturn(s, '/wiki/exam/ACIA-M1?x=1', 'Climate Change')
    expect(takeConceptReturn(s, '/wiki/exam/ACIA-M1')).toBe('Climate Change')
    expect(takeConceptReturn(s, '/wiki/exam/ACIA-M1')).toBeNull()
  })

  it('matches an encoded path either way', () => {
    const s = memory()
    markConceptReturn(s, '/wiki/exam/Exam%20P', 'Bayes Theorem')
    expect(takeConceptReturn(s, '/wiki/exam/Exam P')).toBe('Bayes Theorem')
  })

  it('leaves no note for a way back that is not an exam page', () => {
    const s = memory()
    markConceptReturn(s, '/dashboard', 'Climate Change')
    expect(takeConceptReturn(s, '/dashboard')).toBeNull()
  })

  it('drops a note meant for another exam', () => {
    const s = memory()
    markConceptReturn(s, '/wiki/exam/ACIA-M1', 'Climate Change')
    expect(takeConceptReturn(s, '/wiki/exam/Exam-P-1')).toBeNull()
    expect(takeConceptReturn(s, '/wiki/exam/ACIA-M1')).toBeNull()
  })
})

describe('practisedConceptOn', () => {
  const syllabi = [{
    fileName: 'Exam 5 (CAS)',
    topics: [{ concepts: [{ name: 'factors', target: 'Concepts/Age-to-Age Factor' }] }],
  }] as unknown as Parameters<typeof practisedConceptOn>[2]
  const exam = '/wiki/exam/Exam+5+(CAS)'

  it('is the concept practised, by its page name', () => {
    expect(practisedConceptOn(exam, ['Age To Age Factor'], syllabi)).toBe('Age-to-Age Factor')
  })
  it('is none for several concepts, one off the syllabus, or another page', () => {
    expect(practisedConceptOn(exam, ['Age To Age Factor', 'Loss Ratio'], syllabi)).toBeNull()
    expect(practisedConceptOn(exam, [], syllabi)).toBeNull()
    expect(practisedConceptOn(exam, ['Loss Ratio'], syllabi)).toBeNull()
    expect(practisedConceptOn('/wiki/concept/Loss+Ratio', ['Age To Age Factor'], syllabi)).toBeNull()
  })
})

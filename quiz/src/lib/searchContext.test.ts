import { describe, expect, it } from 'vitest'
import { cleanFrom, kindOrder, placeShown, searchContextOf, searchHref } from './searchContext'

describe('searchContextOf', () => {
  it("reads an exam's study guide and the concept open over it", () => {
    const ctx = searchContextOf('/wiki/exam/Exam+MAS-I+(CAS)?concept=Poisson+Distribution')
    expect(ctx.place).toBe('learn')
    expect(ctx.examFile).toBe('Exam MAS-I (CAS)')
    expect(ctx.concept).toBe('Poisson Distribution')
  })

  it('reads a concept page and the exam it was read for', () => {
    const ctx = searchContextOf('/wiki/concept/Bayes%20Theorem?from=Exam%20P-1%20(SOA)')
    expect(ctx.concept).toBe('Bayes Theorem')
    expect(ctx.examFile).toBe('Exam P-1 (SOA)')
  })

  it("reads Practice's exam", () => {
    expect(searchContextOf('/practice/quiz?topic=Exam+FM').bank).toBe('Exam FM')
    expect(searchContextOf('/tools').place).toBe('apply')
  })

  it('knows nothing of a page it was not opened from, or of the search itself', () => {
    expect(searchContextOf(null).place).toBeNull()
    expect(searchContextOf('https://example.com').from).toBeNull()
    expect(searchContextOf('/search?q=a').from).toBeNull()
  })
})

describe('kindOrder', () => {
  it('leads with what the place is for', () => {
    expect(kindOrder({ place: 'learn' })[1]).toBe('concepts')
    expect(kindOrder({ place: 'practice' })[0]).toBe('questions')
    expect(kindOrder({ place: 'apply' })[0]).toBe('tools')
    expect(kindOrder({ place: null })[0]).toBe('pages')
  })

  it("puts a screen first when the query names it", () => {
    expect(kindOrder({ place: 'learn' }, 'sett', [{ label: 'Settings' }])[0]).toBe('pages')
    expect(kindOrder({ place: 'learn' }, 'tool', [{ label: 'Tools' }])[0]).toBe('pages')
    expect(kindOrder({ place: 'learn' }, 'dark', [{ label: 'Settings' }])[0]).toBe('exams')
  })

  it('lists every kind once', () => {
    for (const place of ['today', 'learn', 'practice', 'apply', null] as const) {
      expect(new Set(kindOrder({ place })).size).toBe(6)
    }
  })
})

describe('searchHref', () => {
  it('carries the page it was opened from', () => {
    expect(searchHref('/wiki/exam/Exam+P-1?concept=X')).toBe('/search?from=%2Fwiki%2Fexam%2FExam%2BP-1%3Fconcept%3DX')
    expect(searchHref('/search?q=a')).toBe('/search')
    expect(searchHref('/wiki', ' bayes ')).toBe('/search?q=bayes&from=%2Fwiki')
    expect(cleanFrom('//evil.example')).toBeNull()
  })
})

describe('placeShown', () => {
  it('keeps the place the search was opened from lit', () => {
    expect(placeShown('/search', '?from=%2Fapply')).toBe('apply')
    expect(placeShown('/search', '')).toBe('practice')
    expect(placeShown('/wiki', '')).toBe('learn')
  })
})

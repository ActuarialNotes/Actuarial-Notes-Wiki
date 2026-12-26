import { TOOLS_LISTED } from './featureFlags'
import { describe, expect, it } from 'vitest'
import {
  SEARCH_NO_FOCUS,
  opensWithoutFocus,
  cleanFrom, headerSearchHref, isSearchOverlayMove, kindOrder, placeShown, searchContextOf, searchHref,
  searchOverState, searchUnder,
} from './searchContext'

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
    expect(searchHref('/practice/quiz?topic=Exam+SRM', '', { tab: 'questions', exam: 'Exam SRM', answers: true }))
      .toBe('/search?tab=questions&exam=Exam+SRM&answers=1&from=%2Fpractice%2Fquiz%3Ftopic%3DExam%2BSRM')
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

describe('headerSearchHref', () => {
  it("opens on the questions of Practice's exam", () => {
    expect(headerSearchHref('/practice/quiz', 'Exam P')).toBe('/search?tab=questions&exam=Exam+P&from=%2Fpractice%2Fquiz')
    expect(headerSearchHref('/', null)).toBe('/search?tab=questions&from=%2F')
  })
  it("opens on the concepts of an exam's study guide, and of the exam a concept is read for", () => {
    expect(headerSearchHref('/wiki/exam/Exam+P-1+(SOA)', 'Exam P')).toBe(
      '/search?tab=concepts&on=Exam+P-1&from=%2Fwiki%2Fexam%2FExam%2BP-1%2B%28SOA%29',
    )
    expect(headerSearchHref('/wiki/concept/Bayes+Theorem?from=Exam+P-1+(SOA)', null)).toContain('tab=concepts&on=Exam+P-1&')
  })
  it('opens on concepts anywhere else in Learn', () => {
    expect(headerSearchHref('/wiki', null, 'Exam P-1')).toBe('/search?tab=concepts&from=%2Fwiki')
  })
  it("opens on resources from Resources, on the shelf's exam", () => {
    expect(headerSearchHref('/wiki/resources', null, 'Exam P-1')).toBe('/search?tab=resources&on=Exam+P-1&from=%2Fwiki%2Fresources')
    expect(headerSearchHref('/wiki/resources?exam=Exam+FM-2', null, 'Exam P-1')).toContain('tab=resources&on=Exam+FM-2&')
    expect(headerSearchHref('/wiki/resources?exam=all', null, 'Exam P-1')).toBe('/search?tab=resources&from=%2Fwiki%2Fresources%3Fexam%3Dall')
  })
  it('opens on tools from Apply', () => {
    expect(headerSearchHref('/apply', null)).toBe(TOOLS_LISTED ? '/search?tab=tools&from=%2Fapply' : '/search?from=%2Fapply')
  })
  it('opens on All anywhere else', () => {
    expect(headerSearchHref('/dashboard', 'Exam P')).toBe('/search?from=%2Fdashboard')
  })
})

describe('the search as an overlay', () => {
  const page = { pathname: '/wiki', search: '?exams=all', hash: '', state: null, key: 'a1' }
  const over = { pathname: '/search', state: searchOverState(page), key: 'b2' }

  it('names the page under it, and none for a search of its own', () => {
    expect(searchUnder(over)).toEqual(page)
    expect(searchUnder({ pathname: '/search', state: null })).toBeNull()
    expect(searchUnder({ pathname: '/wiki', state: searchOverState(page) })).toBeNull()
    expect(searchUnder({ pathname: '/search', state: { searchOver: { pathname: '/search' } } })).toBeNull()
  })

  it('is laid over a page and lifted off back to it without a page move', () => {
    expect(isSearchOverlayMove({ ...page }, over)).toBe(true)
    expect(isSearchOverlayMove(over, { ...page })).toBe(true)
    expect(isSearchOverlayMove(over, { ...over, key: 'c3' })).toBe(true)
  })

  it('is a page move when a result goes somewhere else', () => {
    expect(isSearchOverlayMove(over, { pathname: '/wiki/concept/Bayes', state: null, key: 'd4' })).toBe(false)
    expect(isSearchOverlayMove({ ...page }, { pathname: '/search', state: null, key: 'e5' })).toBe(false)
    expect(isSearchOverlayMove(null, over)).toBe(false)
  })
})

describe('opensWithoutFocus', () => {
  it('reads the magnifier\'s flag off the entry\'s state', () => {
    expect(opensWithoutFocus({ [SEARCH_NO_FOCUS]: true })).toBe(true)
    expect(opensWithoutFocus({})).toBe(false)
    expect(opensWithoutFocus(null)).toBe(false)
    expect(opensWithoutFocus('x')).toBe(false)
  })
})

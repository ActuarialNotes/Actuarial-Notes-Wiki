import { describe, expect, it } from 'vitest'
import { filterQuestions, type Question } from './parser'
import { paperScopeCounts, paperScopePool, scopeFromStored } from './paperSyllabus'
import { quizLaunchUrl } from './quizBuilder'

const q = (id: string, off?: boolean) =>
  ({ id, exam: 'Exam 7', topic: 't', learning_objective: 'o', difficulty: 'medium', wiki_link: [], year: 2014, session: 'Fall', off_syllabus: off }) as unknown as Question

const paper = [q('a'), q('b', true), q('c'), q('d', true)]

describe('paper scope', () => {
  it('counts the questions still on the syllabus', () => {
    expect(paperScopeCounts(paper)).toEqual({ current: 2, all: 4 })
  })

  it('sits the syllabus only, or the paper whole', () => {
    expect(paperScopePool(paper, 'current').map(x => x.id)).toEqual(['a', 'c'])
    expect(paperScopePool(paper, 'all').map(x => x.id)).toEqual(['a', 'b', 'c', 'd'])
  })

  it('defaults to the syllabus', () => {
    expect(scopeFromStored(null)).toBe('current')
    expect(scopeFromStored('junk')).toBe('current')
    expect(scopeFromStored('all')).toBe('all')
  })

  it('a sitting keeps its off-syllabus questions unless asked not to', () => {
    const sitting = { exam: 'Exam 7', year: 2014, session: 'Fall' }
    expect(filterQuestions(paper, sitting)).toHaveLength(4)
    expect(filterQuestions(paper, { ...sitting, syllabusOnly: true }).map(x => x.id)).toEqual(['a', 'c'])
  })

  it('a launch on the syllabus says so in its address, and the whole paper keeps the old one', () => {
    const s = { mode: 'mock-exam' as const, reveal: 'end' as const, links: '0' as const, timed: false }
    const base = { kind: 'exam' as const, exam: 'Exam 7', sitting: { year: 2014, session: 'Fall' }, levels: null, count: 2 }
    expect(quizLaunchUrl({ ...base, syllabusOnly: true }, s)).toContain('syllabus=current')
    expect(quizLaunchUrl(base, s)).toBe('/quiz?exam=Exam+7&mode=mock-exam&reveal=end&links=0&year=2014&session=Fall&count=2')
  })
})

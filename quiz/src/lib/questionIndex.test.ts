// A surface that loads only the banks it needs must see what it would have seen
// with every bank in hand. Held over the bank the app ships.

import { describe, expect, it } from 'vitest'
import { conceptExaminerNotes, conceptPaperSeries } from './conceptPapers'
import { linkKey } from './masteryCredit'
import { filterQuestions, type Question } from './parser'
import { loadConceptPractice, loadParsedQuestions, loadQuestions } from './parsedQuestions'
import { loadQuestionIndex } from './questionBanks'
import { banksFor, buildQuestionIndex, conceptPractice } from './questionIndex'
import { buildQuestionSeoPages, questionNeighbours, questionRuns } from './seoQuestions'

const index = await loadQuestionIndex()
// The scoped loads first: once every bank is in hand, they are read from it.
const byExam = new Map<string, Question[]>()
for (const { label } of index.banks) byExam.set(label, await loadQuestions({ exam: label }))
const papers = new Map<string, Question[]>()
for (const { label } of index.banks) papers.set(label, await loadQuestions({ exam: label, papers: true }))
const CONCEPTS = Object.keys(index.concepts)
const some = CONCEPTS.filter((_, i) => i % 40 === 0)
const byConcept = new Map<string, Question[]>()
for (const c of some) byConcept.set(c, await loadQuestions({ concept: c }))
const all = await loadParsedQuestions()

const dated = (q: Question) => Boolean(q.year)

describe('one bank at a time', () => {
  it.each(index.banks.map(b => b.label))('%s: its bank is the whole bank narrowed to it', label => {
    const own = byExam.get(label)!
    expect(own.length).toBeGreaterThan(0)
    expect(own).toEqual(all.filter(q => q.exam === label))
  })

  it('finds every question by its id, a borrowed copy in the exam that borrows it', () => {
    for (const q of all.filter((_, i) => i % 7 === 0 || _.shared_from)) {
      expect(banksFor(index, { ids: [q.id] }).map(i => index.banks[i].label), q.id).toEqual([q.exam])
    }
  })

  it("counts a concept as a quiz on it in each exam draws", async () => {
    for (const { label } of index.banks) {
      const drawn = new Map<string, number>()
      for (const q of filterQuestions(byExam.get(label)!, { exam: label })) {
        for (const key of new Set(q.wiki_link.map(linkKey))) drawn.set(key, (drawn.get(key) ?? 0) + 1)
      }
      for (const [c, count] of drawn) expect(conceptPractice(index, c, [label]), `${label}: ${c}`).toEqual({ exam: label, count })
    }
    expect(await loadConceptPractice('No Such Concept', ['Exam 5'])).toEqual({ exam: null, count: 0 })
  })

  it("starts a question page's concept on that question's exam", async () => {
    const q = byExam.get('Exam INV-201')!.find(q => q.wiki_link.some(l => linkKey(l) === 'option greeks'))!
    expect((await loadConceptPractice('Option Greeks', ['Exam ACIA-CAPSTONE'], q.id)).exam).toBe('Exam INV-201')
    expect((await loadConceptPractice('Option Greeks', ['Exam ACIA-CAPSTONE'])).exam).toBe('Exam ACIA-CAPSTONE')
  })

  it('gives a concept every question tagged with it', () => {
    for (const c of some) {
      expect(filterQuestions(byConcept.get(c)!, { concept: c }), c).toEqual(filterQuestions(all, { concept: c }))
    }
  })

  it('knows every paper a concept was on', () => {
    for (const { label } of index.banks) {
      const near = papers.get(label)!
      if (!near.some(dated)) continue
      const tagged = [...new Set(byExam.get(label)!.flatMap(q => q.wiki_link.map(linkKey)))].filter((_, i) => i % 5 === 0)
      for (const c of tagged) {
        expect(conceptPaperSeries(near, c, label), `${label}: ${c}`).toEqual(conceptPaperSeries(all, c, label))
        expect(conceptExaminerNotes(near, c, label), `${label}: ${c}`).toEqual(conceptExaminerNotes(all, c, label))
      }
    }
  }, 60_000)

  it("names a question's page, and the ones either side, as the whole bank does", () => {
    const wholePages = new Map(buildQuestionSeoPages(all, () => undefined).map(p => [p.question.id, p.page]))
    const wholeRuns = questionRuns(all)
    for (const { label } of index.banks) {
      const near = papers.get(label)!
      const runs = questionRuns(near)
      for (const { question, page } of buildQuestionSeoPages(near, () => undefined)) {
        if (question.exam !== label) continue
        expect(page, question.id).toEqual(wholePages.get(question.id))
        expect(questionNeighbours(runs, question), question.id).toEqual(questionNeighbours(wholeRuns, question))
      }
    }
  }, 60_000)
})

describe('banksFor', () => {
  const q = (id: string, exam: string, extra: Partial<Question> = {}) =>
    ({ id, exam, topic: '', wiki_link: ['Concepts/Loss+Cost'], ...extra }) as Question
  const small = buildQuestionIndex([
    { dir: 'exam-5', label: 'Exam 5', questions: [q('cas5-1', 'Exam 5')] },
    { dir: 'exam-6u', label: 'Exam 6U', questions: [q('cas6u-1', 'Exam 6U', { wiki_link: [] }), q('cas5-1@exam-6u', 'Exam 6U', { shared_from: 'Exam 5' })] },
  ])

  it('joins what each part of a scope needs, and nothing for an exam with no bank', () => {
    expect(banksFor(small, { exam: 'exam 5' })).toEqual([0])
    expect(banksFor(small, { exam: 'Exam 5', ids: ['cas6u-1'] })).toEqual([0, 1])
    expect(banksFor(small, { ids: ['cas5-1@exam-6u'] })).toEqual([1])
    expect(banksFor(small, { concept: 'loss-cost' })).toEqual([0, 1])
    expect(banksFor(small, { exam: 'Exam 99' })).toEqual([])
    expect(banksFor(small, {})).toEqual([])
  })

  it('counts a borrowed copy in the exam that borrows it', () => {
    expect(small.concepts['loss cost']).toEqual([0, 1, 1, 1])
  })

  it("starts a concept on one exam, the reader's first choice that tests it", () => {
    expect(conceptPractice(small, 'Loss Cost', ['Exam 99', 'Exam 6U', 'Exam 5'])).toEqual({ exam: 'Exam 6U', count: 1 })
    expect(conceptPractice(small, 'Loss Cost', [])).toEqual({ exam: 'Exam 5', count: 1 })
    expect(conceptPractice(small, 'Nothing', ['Exam 5'])).toEqual({ exam: null, count: 0 })
  })
})

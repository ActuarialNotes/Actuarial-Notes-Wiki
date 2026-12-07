import { describe, expect, it } from 'vitest'
import unaskable from 'virtual:unaskable-concepts'
import { askableSyllabus } from './bankConcepts'
import { buildUnaskableConcepts } from './bankConceptsBuild'
import { generateStudyPlan, todayISO, addDays } from './studyPlan'
import type { Question } from './parser'
import type { WikiExamSyllabus } from './wikiParser'

const syllabus = {
  examId: '5',
  examLabel: 'Exam 5',
  examTopic: 'Basic Ratemaking and Estimating Claim Liabilities',
  resources: [],
  topics: [
    { name: 'A. Ratemaking', weight: '45-55%', concepts: [
      { name: 'Insurer', target: 'Insurer' },
      { name: 'Pure Premium', target: 'Pure Premium' },
    ] },
    { name: 'B. Reserving', weight: '45-55%', concepts: [
      { name: 'Chain Ladder Method', target: 'Chain Ladder Method' },
    ] },
  ],
} as unknown as WikiExamSyllabus

const question = (over: Partial<Question>): Question =>
  ({ id: 'q', exam: 'Exam 5', wiki_link: [], ...over }) as unknown as Question

describe('buildUnaskableConcepts', () => {
  it('lists the concepts no served question in the bank is tagged with', () => {
    const table = buildUnaskableConcepts([syllabus], [
      question({ id: 'a', wiki_link: ['Concepts/Pure+Premium'] }),
      question({ id: 'b', wiki_link: ['Concepts/Chain+Ladder+Method'] }),
    ])
    expect(table).toEqual({ '5': ['insurer'] })
  })

  it('does not count an off-syllabus question, a withheld one or another bank\'s', () => {
    const table = buildUnaskableConcepts([syllabus], [
      question({ id: 'a', wiki_link: ['Concepts/Pure+Premium', 'Concepts/Chain+Ladder+Method'] }),
      question({ id: 'b', wiki_link: ['Concepts/Insurer'], off_syllabus: true }),
      question({ id: 'c', wiki_link: ['Concepts/Insurer'], verification: { status: 'disputed', openCritical: 1 } as Question['verification'] }),
      question({ id: 'd', exam: 'Exam 7', wiki_link: ['Concepts/Insurer'] }),
    ])
    expect(table).toEqual({ '5': ['insurer'] })
  })

  it('leaves out a syllabus with no bank: there is nothing to ask, so every concept is kept', () => {
    expect(buildUnaskableConcepts([syllabus], [])).toEqual({})
  })
})

describe('askableSyllabus', () => {
  it('drops the concepts the table names and keeps the topics', () => {
    const out = askableSyllabus(syllabus, { '5': ['insurer'] })
    expect(out.topics.map(t => t.concepts.map(c => c.name))).toEqual([['Pure Premium'], ['Chain Ladder Method']])
  })

  it('returns a syllabus the table does not name as it is', () => {
    expect(askableSyllabus(syllabus, {})).toBe(syllabus)
  })

  it('keeps the plan off a concept no question can ask', () => {
    const plan = generateStudyPlan({
      examId: 'CAS-5',
      syllabus: askableSyllabus(syllabus, { '5': ['insurer'] }),
      masteryRecords: [],
      config: { targetReadyDate: addDays(todayISO(), 30), targetStrengthLevel: 'strong_all', planStartDate: todayISO() },
      examDate: addDays(todayISO(), 40),
    })
    expect(plan.assignments.map(a => a.conceptName)).not.toContain('Insurer')
    expect(plan.assignments.some(a => a.conceptName === 'Pure Premium')).toBe(true)
  })
})

describe('the vault', () => {
  it('names Exam 5\'s lead-sentence concepts, which no question tests (docs/study-plan-exam5-journey.md §4.2)', () => {
    expect(unaskable['5']).toEqual(expect.arrayContaining(['insurer', 'risk']))
  })

  it('names nothing for Exam FM, whose bank asks every syllabus concept', () => {
    expect(unaskable['FM-2']).toBeUndefined()
  })
})

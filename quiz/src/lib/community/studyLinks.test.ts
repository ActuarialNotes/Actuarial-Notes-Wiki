import { describe, expect, it } from 'vitest'
import { conceptNames, conceptsIn, examLinks, studyLinks } from './studyLinks'
import type { WikiExamSyllabus } from '../wikiParser'

const syllabus = (examId: string, examLabel: string, fileName: string, concepts: string[] = []): WikiExamSyllabus => ({
  examId,
  examLabel,
  examTopic: '',
  fileName,
  resources: [],
  topics: [{ name: 'T', concepts: concepts.map(name => ({ name, target: name })) }],
})

const SYLLABI = [
  syllabus('P-1', 'Exam P', 'Exam P-1 (SOA)', ['Bayes Theorem', 'Probability']),
  syllabus('5', 'Exam 5', 'Exam 5 (CAS)', ['Loss Development Factor', 'Loss Development', 'Bornhuetter-Ferguson Method', 'Loss Reserving', 'Book Value']),
  syllabus('6C', 'Exam 6C', 'Exam 6C (CAS)'),
  syllabus('6U', 'Exam 6U', 'Exam 6U (CAS)'),
]
const offered = (bank: string) => ['Probability', 'Exam 5', 'Exam 6C', 'Exam 6U'].includes(bank)

describe('examLinks', () => {
  it('leads an exam topic to its study guide and its questions', () => {
    expect(examLinks(['exams', 'exam-p'], SYLLABI, [], offered)).toEqual([
      { topic: 'exam-p', label: 'Exam P', page: 'Exam P-1 (SOA)', bank: 'Probability' },
    ])
  })

  it('opens the reader’s own variant of Exam 6', () => {
    expect(examLinks(['exam-6'], SYLLABI, ['6U'], offered)[0].page).toBe('Exam 6U (CAS)')
    expect(examLinks(['exam-6'], SYLLABI, [], offered)[0].page).toBe('Exam 6C (CAS)')
  })

  it('offers no questions for a bank Practice doesn’t have', () => {
    expect(examLinks(['exam-p'], SYLLABI, [], () => false)[0].bank).toBeNull()
  })
})

describe('conceptsIn', () => {
  const names = conceptNames(SYLLABI)

  it('lists only names of two words or more', () => {
    expect(names).not.toContain('Probability')
    expect(names).toContain('Bayes Theorem')
  })

  it('finds names in any case, hyphen or space, plural, longest first', () => {
    expect(conceptsIn('How do loss development factors work with the bornhuetter ferguson method?', names)).toEqual([
      'Loss Development Factor',
      'Bornhuetter-Ferguson Method',
    ])
  })

  it('finds a name in its words’ other forms', () => {
    expect(conceptsIn('An insurer’s book value is only as good as its loss reserves.', names)).toEqual(['Book Value', 'Loss Reserving'])
    expect(conceptsIn('We reserved the losses', names)).toEqual([])
  })

  it('holds a short word to its own spelling', () => {
    expect(conceptsIn('lossy reserving', names)).toEqual([])
  })

  it('finds nothing inside a longer word', () => {
    expect(conceptsIn('Bayes Theoremata', names)).toEqual([])
  })

  it('keeps at most three', () => {
    const many = ['Alpha Beta', 'Gamma Delta', 'Epsilon Zeta', 'Eta Theta']
    expect(conceptsIn('alpha beta, gamma delta, epsilon zeta and eta theta', many)).toHaveLength(3)
  })
})

describe('studyLinks', () => {
  it('reads the title and the excerpt', () => {
    const links = studyLinks({ title: 'Exam P tips', excerpt: 'I keep mixing up Bayes theorem', topics: ['exams', 'exam-p'] }, SYLLABI, conceptNames(SYLLABI), [], offered)
    expect(links.exams.map(e => e.label)).toEqual(['Exam P'])
    expect(links.concepts).toEqual(['Bayes Theorem'])
  })
})

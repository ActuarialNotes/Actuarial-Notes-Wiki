import { describe, expect, it } from 'vitest'
import {
  bySyllabus,
  cardExamIds,
  conceptExamIndex,
  deckSections,
  NOT_ON_YOUR_EXAMS,
  OTHER_CARDS,
  reorderDeck,
  otherExamsLabel,
  scopeCards,
  splitAddResults,
  yourExamsFor,
} from './flashcardScope'

const syllabi = [
  {
    examId: 'P-1',
    examLabel: 'Exam P',
    topics: [
      { name: 'General Probability', concepts: [{ name: 'Set Theory' }, { name: 'Bayes Theorem' }] },
      { name: 'Univariate', concepts: [{ name: 'Expected Value' }] },
    ],
  },
  {
    examId: 'FAM',
    examLabel: 'Exam FAM',
    topics: [
      { name: 'Coverages', concepts: [{ name: 'Excess of Loss' }] },
      { name: 'Severity Models', concepts: [{ name: 'Expected Value' }, { name: 'Convolution' }] },
    ],
  },
  {
    examId: '6C',
    examLabel: 'Exam 6C',
    topics: [{ name: 'Regulation', concepts: [{ name: 'OSFI' }] }],
  },
]
const index = conceptExamIndex(syllabi)
const yours = [{ examId: 'FAM', examLabel: 'Exam FAM' }, { examId: 'P-1', examLabel: 'Exam P' }]
const card = (name: string, exam?: string) => ({ name, exam })

describe('which exams a card is on', () => {
  it('reads every syllabus naming it, and the exam it was added from', () => {
    expect(cardExamIds(card('Expected Value'), index)).toEqual(['P-1', 'FAM'])
    expect(cardExamIds(card('Custom', 'FAM'), index)).toEqual(['FAM'])
  })

  it('names only the reader’s exams, in their order', () => {
    expect(yourExamsFor(card('expected value'), yours, index).map(e => e.examId)).toEqual(['FAM', 'P-1'])
    expect(yourExamsFor(card('OSFI'), yours, index)).toEqual([])
  })

  it('names the exams of a card on none of the reader’s', () => {
    expect(otherExamsLabel(card('OSFI'), index)).toBe('Exam 6C')
    expect(otherExamsLabel(card('Expected Value'), index, 1)).toBe('Exam P +1')
    const capstone = conceptExamIndex([{ examId: 'ACIA-CAPSTONE', examLabel: 'Exam ACIA-CAPSTONE', topics: [{ name: 'Cases', concepts: [{ name: 'Expected Return' }] }] }])
    expect(otherExamsLabel(card('Expected Return'), capstone)).toBe('ACIA Capstone Exam')
  })
})

describe('the deck for one exam', () => {
  const deck = [card('Bayes Theorem'), card('Convolution'), card('Expected Value'), card('Excess of Loss'), card('Notes', 'FAM')]

  it('keeps only its cards', () => {
    expect(scopeCards(deck, 'exam', 'FAM', index).map(c => c.name)).toEqual(['Convolution', 'Expected Value', 'Excess of Loss', 'Notes'])
    expect(scopeCards(deck, 'all', 'FAM', index)).toHaveLength(5)
  })

  it('orders by syllabus', () => {
    expect(bySyllabus(scopeCards(deck, 'exam', 'FAM', index), 'FAM', index).map(c => c.name))
      .toEqual(['Excess of Loss', 'Expected Value', 'Convolution', 'Notes'])
  })

  it('groups by objective, then the cards its syllabus doesn’t name', () => {
    const sections = deckSections(bySyllabus(deck, 'FAM', index), { scope: 'exam', examId: 'FAM', yourExams: yours, index })
    expect(sections.map(s => [s.title, s.cards.map(c => c.name)])).toEqual([
      ['Coverages', ['Excess of Loss']],
      ['Severity Models', ['Expected Value', 'Convolution']],
      [OTHER_CARDS, ['Notes']],
    ])
  })
})

describe('the deck for all exams', () => {
  it('puts a card under each of the reader’s exams it is on, then the rest', () => {
    const deck = [card('Expected Value'), card('Set Theory'), card('OSFI')]
    const sections = deckSections(deck, { scope: 'all', examId: 'FAM', yourExams: yours, index })
    expect(sections.map(s => [s.title, s.cards.map(c => c.name), !!s.elsewhere])).toEqual([
      ['Exam FAM', ['Expected Value'], false],
      ['Exam P', ['Expected Value', 'Set Theory'], false],
      [NOT_ON_YOUR_EXAMS, ['OSFI'], true],
    ])
  })
})

describe('the Add cards search', () => {
  const ranked = ['OSFI', 'Set Theory', 'Expected Value', 'Convolution']

  it('keeps one exam’s concepts', () => {
    expect(splitAddResults(ranked, { scope: 'exam', examId: 'FAM', yourExams: yours, index }))
      .toEqual({ yours: ['Expected Value', 'Convolution'], elsewhere: [] })
  })

  it('leads with the exam in focus, then the reader’s others, then the rest', () => {
    expect(splitAddResults(ranked, { scope: 'all', examId: 'FAM', yourExams: yours, index }))
      .toEqual({ yours: ['Expected Value', 'Convolution', 'Set Theory'], elsewhere: ['OSFI'] })
  })
})

describe('reordering the deck in view', () => {
  it('moves cards in view among their own slots', () => {
    const full = ['A', 'x', 'B', 'y', 'C']
    expect(reorderDeck(full, ['A', 'B', 'C'], 'C', 'A')).toEqual(['C', 'x', 'A', 'y', 'B'])
    expect(reorderDeck(full, ['A', 'B', 'A', 'C'], 'A', 'B')).toEqual(['B', 'x', 'A', 'y', 'C'])
    expect(reorderDeck(full, ['A', 'B'], 'A', 'Z')).toEqual(full)
  })
})

import { describe, it, expect } from 'vitest'
import { isAnswerCorrect, questionCredit, selectionKey, toggleSelection } from './parser'
import { parseQuestion } from './questionParser'

// Multiple selection (docs/question-formats.md §3.1): the key is every right
// letter, and the answer is marked all or nothing (D43).

const MS_RAW = `---
id: "masi-an-901"
exam: "Exam MAS-I"
topic: "Offset Variable"
difficulty: medium
type: multiple-select
wiki_link: Concepts/Offset+Variable
answer: "E, A, C"
points: 1
---

Which of the following are true? Select all that apply.

- A) Its coefficient is fixed at 1.
- B) Its coefficient is estimated.
- C) The expected count is proportional to exposure.
- D) It is a weight.
- E) The response is still the count.

## Explanation

A, C and E.
`

const PART_RAW = `---
id: "cas5-an-901"
exam: "Exam 5"
topic: "Loss Trend"
difficulty: medium
type: multi-part
points: 2
---

A preamble.

## Part a (1 point)
Which of the following are true?

- A) One
- B) Two
- C) Three
- D) Four

### Answer
B, D

### Explanation
B and D.

## Part b (1 point)
Which one is true?

- A) One
- B) Two

### Answer
A
`

describe('selectionKey and toggleSelection', () => {
  it('stores the letters upper case, once each, in order', () => {
    expect(selectionKey('e, A, c')).toBe('ACE')
    expect(selectionKey('CCA')).toBe('AC')
    expect(selectionKey('A, C and E')).toBe('ACE')
    expect(selectionKey(null)).toBe('')
  })

  it('ticks a letter not ticked and unticks one that is', () => {
    expect(toggleSelection('', 'C')).toBe('C')
    expect(toggleSelection('C', 'a')).toBe('AC')
    expect(toggleSelection('AC', 'C')).toBe('A')
    expect(toggleSelection('A', 'A')).toBe('')
  })
})

describe('parseQuestion — multiple-select', () => {
  const q = parseQuestion(MS_RAW)!

  it('reads the options and stores the key in order', () => {
    expect(q.type).toBe('multiple-select')
    expect(q.options.map(o => o.key)).toEqual(['A', 'B', 'C', 'D', 'E'])
    expect(q.answer).toBe('ACE')
    expect(q.stem).toContain('Select all that apply')
  })

  it('refuses a key naming a letter that is not an option', () => {
    expect(parseQuestion(MS_RAW.replace('answer: "E, A, C"', 'answer: "A, F"'))).toBeNull()
  })

  it('reads a part keyed with two or more letters as a multiple selection', () => {
    const mp = parseQuestion(PART_RAW)!
    expect(mp.parts!.map(p => [p.label, p.type, p.answer])).toEqual([
      ['a', 'multiple-select', 'BD'],
      ['b', 'multiple-choice', 'A'],
    ])
  })
})

describe('marking a multiple selection: all or nothing', () => {
  const q = parseQuestion(MS_RAW)!

  it('is right only with every right option and no other', () => {
    expect(isAnswerCorrect(q, 'ACE')).toBe(true)
    expect(isAnswerCorrect(q, 'ECA')).toBe(true)
    expect(isAnswerCorrect(q, 'AC')).toBe(false)
    expect(isAnswerCorrect(q, 'ACDE')).toBe(false)
    expect(isAnswerCorrect(q, '')).toBe(false)
  })

  it('gives full credit or none', () => {
    expect(questionCredit(q, 'ACE')).toBe(1)
    expect(questionCredit(q, 'AC')).toBe(0)
    expect(questionCredit(q, null)).toBe(0)
  })

  it('marks a multiple-selection part as one part of the question', () => {
    const mp = parseQuestion(PART_RAW)!
    expect(questionCredit(mp, JSON.stringify({ a: 'BD', b: 'A' }))).toBe(1)
    expect(questionCredit(mp, JSON.stringify({ a: 'B', b: 'A' }))).toBe(0.5)
    expect(isAnswerCorrect(mp, JSON.stringify({ a: 'DB', b: 'A' }))).toBe(true)
  })
})

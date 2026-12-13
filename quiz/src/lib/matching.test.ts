import { describe, it, expect } from 'vitest'
import {
  isAnswerCorrect, isMultiPartAnswerComplete, matchKey, matchesFilled, matchesMarked, questionCredit,
  matchesOneToOne, readMatches, withMatch, writeMatches,
} from './parser'
import { parseQuestion } from './questionParser'
import { readingStem } from './fillBlanks'

// Matching (docs/question-formats.md §3.3): numbered items under `## Items`,
// lettered matches under `## Matches`, the key each item's number and letter
// ("1C 2A 3C"), marked every item or nothing (D43).

const MATCH_RAW = `---
id: "masi-an-903"
exam: "Exam MAS-I"
topic: "Poisson Process"
difficulty: medium
type: matching
wiki_link:
  - Concepts/Poisson+Process
answer: "1C 2B 3C"
points: 3
---
Match each quantity to its distribution. An option may be used more than once or not at all.

## Items
1. The time until the third claim.
2. The time between two claims.
3. The time until the fifth claim.

## Matches
- A) Poisson
- B) Exponential
- C) Gamma
- D) Uniform

## Explanation
Gamma, exponential, gamma.
`

const PART_RAW = `---
id: "cas5-an-903"
exam: "Exam 5"
topic: "Reserving"
difficulty: easy
type: multi-part
wiki_link: []
points: 2
---
A preamble.

## Part a (1 point)
Match each line to its tail.

1. Auto physical damage
2. Medical malpractice

- A) Short tail
- B) Long tail

### Answer
1A 2B

### Explanation
Why.

## Part b (1 point)
How much?

### Answer
4

### Explanation
Four.
`

describe('reading a matching', () => {
  it('reads the items, the matches and the key', () => {
    const q = parseQuestion(MATCH_RAW)!
    expect(q.type).toBe('matching')
    expect(q.stem).toBe('Match each quantity to its distribution. An option may be used more than once or not at all.')
    expect(q.items).toEqual(['The time until the third claim.', 'The time between two claims.', 'The time until the fifth claim.'])
    expect(q.options.map(o => o.key)).toEqual(['A', 'B', 'C', 'D'])
    expect(q.answer).toBe('1C 2B 3C')
    expect(q.explanation).toBe('Gamma, exponential, gamma.')
  })

  it('drops a matching whose key and items disagree', () => {
    expect(parseQuestion(MATCH_RAW.replace('answer: "1C 2B 3C"', 'answer: "1C 2B"'))).toBeNull()
    expect(parseQuestion(MATCH_RAW.replace('answer: "1C 2B 3C"', 'answer: "1C 2B 3F"'))).toBeNull()
    expect(parseQuestion(MATCH_RAW.replace('2. The time between', '4. The time between'))).toBeNull()
    expect(parseQuestion(MATCH_RAW.replace('## Matches\n', ''))).toBeNull()
  })

  it('reads a part keyed by item and letter as a matching part', () => {
    const q = parseQuestion(PART_RAW)!
    const [a, b] = q.parts!
    expect(a).toMatchObject({ type: 'matching', stem: 'Match each line to its tail.', items: ['Auto physical damage', 'Medical malpractice'], answer: '1A 2B' })
    expect(b.type).toBe('free-entry')
    expect(isMultiPartAnswerComplete(q, JSON.stringify({ a: '1A', b: '4' }))).toBe(false)
    expect(isMultiPartAnswerComplete(q, JSON.stringify({ a: '1A 2A', b: '4' }))).toBe(true)
    expect(questionCredit(q, JSON.stringify({ a: '1A 2A', b: '4' }))).toBe(0.5)
  })
})

describe('marking a matching', () => {
  const q = parseQuestion(MATCH_RAW)!

  it('is every item or nothing', () => {
    expect(isAnswerCorrect(q, '1C 2B 3C')).toBe(true)
    expect(isAnswerCorrect(q, '3C 2B 1C')).toBe(true)
    expect(isAnswerCorrect(q, '1C 2B 3A')).toBe(false)
    expect(isAnswerCorrect(q, '1C 2B')).toBe(false)
    expect(questionCredit(q, '1C 2B 3A')).toBe(0)
    expect(matchesMarked(q.answer, '1C 3A')).toEqual([true, false, false])
  })

  it('stores a pick per item, a second tap clearing it', () => {
    let chosen = withMatch(null, 2, 'b')
    expect(chosen).toBe('2B')
    chosen = withMatch(chosen, 1, 'C')
    expect(chosen).toBe('1C 2B')
    expect(withMatch(chosen, 2, 'B')).toBe('1C')
    expect(withMatch(chosen, 2, 'A')).toBe('1C 2A')
    expect(matchesFilled('1C 2B', 3)).toBe(false)
    expect(matchesFilled('1C 2B 3D', 3)).toBe(true)
  })

  it('moves a single-use letter from the item that held it', () => {
    expect(withMatch('1C 2B', 3, 'C', true)).toBe('2B 3C')
    expect(withMatch('1C 2B', 3, 'C')).toBe('1C 2B 3C')
    expect(withMatch('1C 2B', 1, 'C', true)).toBe('2B')
    expect(matchesOneToOne('1C 2A 3D 4B')).toBe(true)
    expect(matchesOneToOne('1C 2A 3C')).toBe(false)
  })

  it('reads a key however it is written, and writes it one way', () => {
    expect(readMatches('1-C, 2: B, 10 a')).toEqual({ 1: 'C', 2: 'B', 10: 'A' })
    expect(matchKey('2B, 1C')).toBe('1C 2B')
    expect(writeMatches({ 3: 'A', 1: 'B' })).toBe('1B 3A')
  })

  it('prints its items under the stem where it is only read', () => {
    expect(readingStem(q.stem, q.items)).toBe(`${q.stem}\n\n1. The time until the third claim.\n2. The time between two claims.\n3. The time until the fifth claim.`)
    expect(readingStem('A {{1}} blank')).toBe('A ▁▁▁ blank')
  })
})

import { describe, it, expect } from 'vitest'
import type { Element, Root } from 'hast'
import {
  anyBlankFilled, blankKeys, blanksFilled, blanksMarked, isAnswerCorrect, isMultiPartAnswerComplete,
  questionCredit, readBlanks, withBlank, writeBlanks,
} from './parser'
import { parseQuestion } from './questionParser'
import { BLANK_TAG, blankCount, blankNumbers, rehypeBlanks, stemWithLines } from './fillBlanks'
import { BLANK_LINE, questionPreview } from './questionPreview'

// Fill in the Blank with several blanks (docs/question-formats.md §3.2): a
// blank is `{{n}}` in the stem, the key each blank's answer separated by `|`,
// and the answer is marked every blank or nothing (D43).

const FILL_RAW = `---
id: "masi-an-902"
exam: "Exam MAS-I"
topic: "Trend"
difficulty: medium
type: fill-in
wiki_link: Concepts/Trend
answer: "3.6|1,250"
points: 1
---

The selected annual trend is {{1}}% to one decimal place, which gives a trended pure premium of \\\${{2}} to the nearest dollar. The fit is $\\frac{{1}}{2}$ of the way there.

## Explanation

Worked.
`

describe('reading blanks', () => {
  it('finds the blanks outside math and code', () => {
    expect(blankNumbers('A {{1}} and {{2}}, not $\\frac{{1}}{2}$ or `{{3}}`.')).toEqual([1, 2])
    expect(blankCount('{{2}} then {{1}}', 2)).toBe(2)
    expect(blankCount('{{1}} then {{3}}', 2)).toBe(0)
    expect(blankCount('{{1}} then {{2}}', 3)).toBe(0)
  })

  it('parses a fill-in question, and drops one whose blanks and key disagree', () => {
    const q = parseQuestion(FILL_RAW)!
    expect(q.type).toBe('fill-in')
    expect(q.answer).toBe('3.6|1,250')
    expect(blankKeys(q.answer)).toEqual(['3.6', '1,250'])
    expect(parseQuestion(FILL_RAW.replace('answer: "3.6|1,250"', 'answer: "3.6"'))).toBeNull()
  })

  it('makes a part whose stem holds blanks a fill-in part', () => {
    const raw = `---
id: "masi-an-903"
exam: "Exam MAS-I"
topic: "Trend"
difficulty: medium
type: multi-part
wiki_link: Concepts/Trend
points: 2
---

Trend.

## Part a (1 point)
The trend is {{1}}% and the factor {{2}}.

### Answer
3.6 | 1.072

### Explanation
Worked.

## Part b (1 point)
Explain.

### Answer
5

### Explanation
Worked.
`
    const q = parseQuestion(raw)!
    expect(q.parts!.map(p => p.type)).toEqual(['fill-in', 'free-entry'])
    expect(isMultiPartAnswerComplete(q, JSON.stringify({ a: writeBlanks(['3.6', '']), b: '5' }))).toBe(false)
    expect(isMultiPartAnswerComplete(q, JSON.stringify({ a: writeBlanks(['3.6', '1.072']), b: '5' }))).toBe(true)
    expect(questionCredit(q, JSON.stringify({ a: writeBlanks(['3.6%', '1.072']), b: '4' }))).toBe(0.5)
  })
})

describe('marking blanks', () => {
  const q = parseQuestion(FILL_RAW)!

  it('marks every blank or nothing, each by the free-entry rule', () => {
    expect(isAnswerCorrect(q, writeBlanks(['3.6%', '$1250']))).toBe(true)
    expect(isAnswerCorrect(q, writeBlanks(['3.6', '1,251']))).toBe(false)
    expect(isAnswerCorrect(q, writeBlanks(['3.6']))).toBe(false)
    expect(isAnswerCorrect(q, 'not json')).toBe(false)
    expect(blanksMarked(q.answer, writeBlanks(['3.6', '1,251']))).toEqual([true, false])
    expect(questionCredit(q, writeBlanks(['3.6', '1,250']))).toBe(1)
    expect(questionCredit(q, writeBlanks(['3.6', '']))).toBe(0)
  })

  it('keeps one entry a blank as the reader types', () => {
    const one = withBlank(null, 2, 1, '1,250')
    expect(readBlanks(one)).toEqual(['', '1,250'])
    expect(anyBlankFilled(one)).toBe(true)
    expect(blanksFilled(one, 2)).toBe(false)
    expect(blanksFilled(withBlank(one, 2, 0, '3.6'), 2)).toBe(true)
    expect(anyBlankFilled(writeBlanks(['', ' ']))).toBe(false)
  })
})

describe('drawing blanks', () => {
  it('turns each blank into an element, leaving math and code alone', () => {
    const katex: Element = { type: 'element', tagName: 'span', properties: { className: ['katex'] }, children: [{ type: 'text', value: '{{1}}' }] }
    const tree: Root = {
      type: 'root',
      children: [{ type: 'element', tagName: 'p', properties: {}, children: [{ type: 'text', value: 'is {{1}}% and {{2}}.' }, katex] }],
    }
    rehypeBlanks()(tree)
    const p = tree.children[0] as Element
    expect(p.children.map(c => (c.type === 'element' ? `<${c.tagName}:${c.properties?.dataBlank ?? ''}>` : (c as { value: string }).value)))
      .toEqual(['is ', `<${BLANK_TAG}:1>`, '% and ', `<${BLANK_TAG}:2>`, '.', '<span:>'])
  })

  it('shows a blank as a line in previews and read-only copies', () => {
    expect(stemWithLines('is {{1}}%')).toBe('is ▁▁▁%')
    expect(questionPreview({ stem: 'The trend is {{1}}% a year.' })).toContain(`is ${BLANK_LINE}%`)
  })
})

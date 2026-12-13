import { describe, it, expect } from 'vitest'
import { isAnswerCorrect, normalizeAnswerText, questionCredit, questionOutcome, filterQuestions, objectiveKey } from './parser'
import { parseQuestion } from './questionParser'
import type { Question } from './parser'

// ── normalizeAnswerText ───────────────────────────────────────────────────────

describe('normalizeAnswerText', () => {
  it('strips whitespace', () => {
    expect(normalizeAnswerText('  3.67  ')).toBe('3.67')
  })

  it('treats numeric strings as equal regardless of trailing zeros', () => {
    expect(normalizeAnswerText('3.670')).toBe(normalizeAnswerText('3.67'))
    expect(normalizeAnswerText('4.50')).toBe(normalizeAnswerText('4.5'))
  })

  it('lowercases non-numeric strings', () => {
    expect(normalizeAnswerText('Yes')).toBe('yes')
  })

  it('ignores a trailing percent sign on a number', () => {
    expect(normalizeAnswerText('3.6%')).toBe(normalizeAnswerText('3.6'))
    expect(normalizeAnswerText('+4.477 %')).toBe(normalizeAnswerText('4.477'))
    expect(normalizeAnswerText('0.036')).not.toBe(normalizeAnswerText('3.6%'))
  })

  it('keeps a percent sign that is not on a number', () => {
    expect(normalizeAnswerText('% change')).toBe('% change')
  })
})

// ── multiple-choice (backward compat) ────────────────────────────────────────

const MC_RAW = `---
id: "test-mc-1"
exam: "Probability"
topic: "Discrete Univariate Distributions"
learning_objective: "Univariate Random Variables"
difficulty: medium
type: multiple-choice
wiki_link: Concepts/Discrete+Univariate+Distributions
answer: "B"
points: 1
---

What is 1 + 1?

- A) 1
- B) 2
- C) 3
- D) 4

## Explanation
Basic arithmetic.

## Examiner Report
A common mistake was choosing A.
`

describe('parseQuestion — multiple-choice', () => {
  const q = parseQuestion(MC_RAW)!

  it('parses successfully', () => expect(q).not.toBeNull())
  it('type is multiple-choice', () => expect(q.type).toBe('multiple-choice'))
  it('answer is B', () => expect(q.answer).toBe('B'))
  it('has 4 options', () => expect(q.options).toHaveLength(4))
  it('parses examiner_report', () => expect(q.examiner_report).toContain('common mistake'))
  it('isAnswerCorrect correct answer', () => expect(isAnswerCorrect(q, 'B')).toBe(true))
  it('isAnswerCorrect wrong answer', () => expect(isAnswerCorrect(q, 'A')).toBe(false))
})

// ── free-entry ────────────────────────────────────────────────────────────────

const FREE_ENTRY_RAW = `---
id: "test-fe-1"
exam: "Probability"
topic: "Written and Earned Exposures"
learning_objective: "Ratemaking"
difficulty: easy
type: free-entry
answer: "4.5"
points: 0.25
wiki_link: Concepts/Written+Exposures
---

Calculate the calendar year 2018 written exposures.

## Explanation
All policies are 6-month policies. $0.5 \\times (2+3+1+2+1) = 4.5$

## Examiner Report
A common mistake was forgetting to multiply by 0.5.
`

describe('parseQuestion — free-entry', () => {
  const q = parseQuestion(FREE_ENTRY_RAW)!

  it('parses successfully', () => expect(q).not.toBeNull())
  it('type is free-entry', () => expect(q.type).toBe('free-entry'))
  it('answer is 4.5', () => expect(q.answer).toBe('4.5'))
  it('options is empty', () => expect(q.options).toHaveLength(0))
  it('parts is undefined', () => expect(q.parts).toBeUndefined())
  it('parses explanation', () => expect(q.explanation).toContain('6-month'))
  it('parses examiner_report', () => expect(q.examiner_report).toContain('multiply by 0.5'))

  it('isAnswerCorrect exact match', () => expect(isAnswerCorrect(q, '4.5')).toBe(true))
  it('isAnswerCorrect trailing zero', () => expect(isAnswerCorrect(q, '4.50')).toBe(true))
  it('isAnswerCorrect wrong value', () => expect(isAnswerCorrect(q, '3.67')).toBe(false))
  it('isAnswerCorrect with extra whitespace', () => expect(isAnswerCorrect(q, '  4.5  ')).toBe(true))
})

// ── multi-part ────────────────────────────────────────────────────────────────

const MULTI_PART_RAW = `---
id: "test-mp-1"
exam: "Probability"
topic: "Written and Earned Exposures"
learning_objective: "Ratemaking"
difficulty: medium
type: multi-part
points: 0.75
wiki_link: Concepts/Written+Exposures
---

Given the following data, all policies are 6-month policies.

## Part a (0.25 points)

Calculate the written exposures.

### Answer
4.5

### Explanation
$0.5 \\times 9 = 4.5$

### Examiner Report
A common mistake was forgetting to multiply by 0.5.

## Part b (0.5 points)

Calculate the earned exposures.

### Answer
3.67

### Explanation
Sum of fractional earned portions.

### Examiner Report
Forgetting to account for the 6-month term.
`

describe('parseQuestion — multi-part', () => {
  const q = parseQuestion(MULTI_PART_RAW)!

  it('parses successfully', () => expect(q).not.toBeNull())
  it('type is multi-part', () => expect(q.type).toBe('multi-part'))
  it('answer is empty string', () => expect(q.answer).toBe(''))
  it('options is empty', () => expect(q.options).toHaveLength(0))
  it('has 2 parts', () => expect(q.parts).toHaveLength(2))
  it('stem is the preamble', () => expect(q.stem).toContain('6-month policies'))

  it('part a has correct label and points', () => {
    expect(q.parts![0].label).toBe('a')
    expect(q.parts![0].points).toBe(0.25)
  })
  it('part a answer', () => expect(q.parts![0].answer).toBe('4.5'))
  it('part a type is free-entry', () => expect(q.parts![0].type).toBe('free-entry'))
  it('part a explanation', () => expect(q.parts![0].explanation).toContain('4.5'))
  it('part a examiner_report', () => expect(q.parts![0].examiner_report).toContain('multiply by 0.5'))

  it('part b has correct label and points', () => {
    expect(q.parts![1].label).toBe('b')
    expect(q.parts![1].points).toBe(0.5)
  })
  it('part b answer', () => expect(q.parts![1].answer).toBe('3.67'))

  it('isAnswerCorrect all correct', () => {
    const chosen = JSON.stringify({ a: '4.5', b: '3.67' })
    expect(isAnswerCorrect(q, chosen)).toBe(true)
  })

  it('isAnswerCorrect with normalized numbers', () => {
    const chosen = JSON.stringify({ a: '4.50', b: '3.670' })
    expect(isAnswerCorrect(q, chosen)).toBe(true)
  })

  it('isAnswerCorrect one part wrong', () => {
    const chosen = JSON.stringify({ a: '4.5', b: '99' })
    expect(isAnswerCorrect(q, chosen)).toBe(false)
  })

  it('isAnswerCorrect invalid JSON', () => {
    expect(isAnswerCorrect(q, 'not-json')).toBe(false)
  })
})

// ── multi-part with essay part ────────────────────────────────────────────────

const MULTI_PART_ESSAY_RAW = `---
id: "test-mp-essay"
exam: "Exam 5"
topic: "Exposure Base"
learning_objective: "Ratemaking Data Organization"
difficulty: medium
type: multi-part
points: 1.25
wiki_link: Concepts/Exposure+Base
---

Preamble text.

## Part a (0.25 points)

Calculate the written exposures.

### Answer
4.5

### Explanation
$0.5 \\times 9 = 4.5$

## Part b (1 point)

Identify two criteria of an exposure base and evaluate miles driven against them.

### Explanation
Any two criteria may apply: proportional to expected losses, practical, considerate of historical precedence.

### Examiner Report
Common mistake: stating a conclusion without an explanation.
`

describe('parseQuestion — multi-part with essay part', () => {
  const q = parseQuestion(MULTI_PART_ESSAY_RAW)!

  it('parses successfully', () => expect(q).not.toBeNull())
  it('has 2 parts', () => expect(q.parts).toHaveLength(2))

  it('part a is graded (answer is set)', () => expect(q.parts![0].answer).toBe('4.5'))
  it('part b is essay (answer is empty)', () => expect(q.parts![1].answer).toBe(''))

  it('isAnswerCorrect ignores essay part — only graded parts matter', () => {
    const chosen = JSON.stringify({ a: '4.5' })
    expect(isAnswerCorrect(q, chosen)).toBe(true)
  })

  it('isAnswerCorrect wrong graded part still fails', () => {
    const chosen = JSON.stringify({ a: '99' })
    expect(isAnswerCorrect(q, chosen)).toBe(false)
  })
})

describe('parseQuestion — parts past (e)', () => {
  // SOA ASTAM papers and several CAS papers run to (f) or (g); a part the
  // heading pattern missed used to be folded into the one before it.
  const raw = `---\nid: "x"\nexam: "Exam ASTAM"\ntopic: "Deductible"\nlearning_objective: "Coverage Modifications"\ndifficulty: medium\ntype: multi-part\npoints: 7\nwiki_link: Concepts/Deductible\n---\n\nStem.\n\n${
    'abcdefg'.split('').map(l => `## Part ${l} (1 point)\n\nAsk ${l}.\n\n### Explanation\nSolve ${l}.\n`).join('\n')
  }`
  const q = parseQuestion(raw)!

  it('reads every part through (g)', () => {
    expect(q.parts!.map(p => p.label)).toEqual(['a', 'b', 'c', 'd', 'e', 'f', 'g'])
    expect(q.parts![4].stem).not.toContain('Ask f')
  })
})

// ── questionCredit / questionOutcome (partial credit) ─────────────────────────

describe('questionCredit — multiple-choice', () => {
  const q = parseQuestion(MC_RAW)!
  it('full credit for correct', () => expect(questionCredit(q, 'B')).toBe(1))
  it('no credit for wrong', () => expect(questionCredit(q, 'A')).toBe(0))
  it('no credit when unanswered', () => expect(questionCredit(q, null)).toBe(0))
  it('is never partial', () => {
    expect(questionOutcome(q, 'B')).toBe('correct')
    expect(questionOutcome(q, 'A')).toBe('incorrect')
  })
})

describe('questionCredit — free-entry manual override', () => {
  const q = parseQuestion(FREE_ENTRY_RAW)!
  it('auto full credit for correct value', () => expect(questionCredit(q, '4.5')).toBe(1))
  it('partial override → 0.5', () => expect(questionCredit(q, '4.5', { [q.id]: 'partial' })).toBe(0.5))
  it('incorrect override → 0 even if value matches', () =>
    expect(questionCredit(q, '4.5', { [q.id]: 'incorrect' })).toBe(0))
  it('outcome partial for a partial override', () =>
    expect(questionOutcome(q, 'wrong', { [q.id]: 'partial' })).toBe('partial'))
})

describe('questionCredit — multi-part partial credit', () => {
  const q = parseQuestion(MULTI_PART_RAW)! // two graded free-entry parts a, b

  it('both parts right → full credit', () => {
    expect(questionCredit(q, JSON.stringify({ a: '4.5', b: '3.67' }))).toBe(1)
    expect(questionOutcome(q, JSON.stringify({ a: '4.5', b: '3.67' }))).toBe('correct')
  })

  it('one of two parts right → that part\'s share of the points, partial outcome', () => {
    // a (0.25 points) right, b (0.5 points) wrong → 0.25 / 0.75
    const chosen = JSON.stringify({ a: '4.5', b: '99' })
    expect(questionCredit(q, chosen)).toBeCloseTo(1 / 3)
    expect(questionCredit(q, JSON.stringify({ a: '1', b: '3.67' }))).toBeCloseTo(2 / 3)
    expect(questionOutcome(q, chosen)).toBe('partial')
  })

  it('both parts wrong → no credit, incorrect outcome', () => {
    const chosen = JSON.stringify({ a: '1', b: '2' })
    expect(questionCredit(q, chosen)).toBe(0)
    expect(questionOutcome(q, chosen)).toBe('incorrect')
  })

  it('per-part manual override contributes partial weight', () => {
    // a auto-correct (0.25) + b overridden partial (0.5 × 0.5) → 0.5 of 0.75
    const chosen = JSON.stringify({ a: '4.5', b: 'something' })
    expect(questionCredit(q, chosen, { [`${q.id}__b`]: 'partial' })).toBeCloseTo(2 / 3)
    expect(questionOutcome(q, chosen, { [`${q.id}__b`]: 'partial' })).toBe('partial')
  })

  it('invalid JSON → no credit', () => expect(questionCredit(q, 'not-json')).toBe(0))
})

describe('questionCredit — multi-part ignores essay parts', () => {
  const q = parseQuestion(MULTI_PART_ESSAY_RAW)! // part a graded, part b essay
  it('graded part right → full credit', () =>
    expect(questionCredit(q, JSON.stringify({ a: '4.5' }))).toBe(1))
  it('graded part wrong → no credit', () =>
    expect(questionCredit(q, JSON.stringify({ a: '99' }))).toBe(0))
})

describe('questionCredit — self-graded written parts count', () => {
  const q = parseQuestion(MULTI_PART_ESSAY_RAW)! // part a graded, part b written
  const chosen = JSON.stringify({ a: '4.5' })
  // Part a is worth 0.25 points and part b 1 point, so credit is weighted by them.
  it('written part self-graded incorrect → only the keyed part\'s 0.25 of 1.25 points', () => {
    expect(questionCredit(q, chosen, { [`${q.id}__b`]: 'incorrect' })).toBeCloseTo(0.2)
    expect(questionOutcome(q, chosen, { [`${q.id}__b`]: 'incorrect' })).toBe('partial')
  })
  it('keyed part wrong, written part correct → 1 of 1.25 points', () =>
    expect(questionCredit(q, JSON.stringify({ a: '99' }), { [`${q.id}__b`]: 'correct' })).toBeCloseTo(0.8))
  it('written part self-graded correct → full credit', () =>
    expect(questionCredit(q, chosen, { [`${q.id}__b`]: 'correct' })).toBe(1))

  // A CAS question that is nothing but written parts — the whole question is
  // the reader's to mark (Exam 5–9).
  const written = { ...q, parts: q.parts!.map(p => ({ ...p, answer: '' })) }
  const empty = JSON.stringify({})
  it('every written part marked incorrect → no credit', () => {
    const grades = { [`${q.id}__a`]: 'incorrect', [`${q.id}__b`]: 'incorrect' } as const
    expect(questionCredit(written, empty, grades)).toBe(0)
    expect(questionOutcome(written, empty, grades)).toBe('incorrect')
  })
  it('written parts marked correct and partial → weighted by their points', () =>
    // (0.25 × 1 + 1 × 0.5) / 1.25
    expect(questionCredit(written, empty, { [`${q.id}__a`]: 'correct', [`${q.id}__b`]: 'partial' })).toBeCloseTo(0.6))
  it('parts without points are weighed equally', () => {
    const bare = { ...written, parts: written.parts!.map(p => ({ ...p, points: 0 })) }
    expect(questionCredit(bare, empty, { [`${q.id}__a`]: 'correct', [`${q.id}__b`]: 'partial' })).toBe(0.75)
  })
  it('no written part graded → no credit, never correct by default', () => {
    expect(questionCredit(written, empty)).toBe(0)
    expect(isAnswerCorrect(written, empty)).toBe(false)
  })
})

// ── multi-part authored with no explicit "## Part" heading ────────────────────
// Some CAS single-part written/calculation questions were authored with just
// ### Answer / ### Explanation / ### Examiner Report sections and no part split.
// These must parse as a single implicit "Part a" rather than being dropped.

const SINGLE_PART_CALC_RAW = `---
id: "test-single-calc"
exam: "Exam 5"
topic: "On-Level Premium"
learning_objective: "Ratemaking"
difficulty: medium
type: multi-part
year: 2013
session: Fall
points: 2
wiki_link: Concepts/On+Level+Premium
---

Given the rate history below, calculate the calendar year 2012 earned premium at current rate level.

### Answer
$330,750,000

### Explanation
Extend exposures at current rates and sum by class.

### Examiner Report
Common error: using older rates.
`

describe('parseQuestion — single-part multi-part (no "## Part" heading)', () => {
  const q = parseQuestion(SINGLE_PART_CALC_RAW)!

  it('parses successfully instead of being dropped', () => expect(q).not.toBeNull())
  it('type is multi-part', () => expect(q.type).toBe('multi-part'))
  it('has exactly one part labelled a', () => {
    expect(q.parts).toHaveLength(1)
    expect(q.parts![0].label).toBe('a')
  })
  it('part inherits the frontmatter points', () => expect(q.parts![0].points).toBe(2))
  it('stem carries the prompt', () => expect(q.stem).toContain('current rate level'))
  it('part answer is the first line of the Answer section', () =>
    expect(q.parts![0].answer).toBe('$330,750,000'))
  it('part explanation is parsed', () =>
    expect(q.parts![0].explanation).toContain('Extend exposures'))
  it('part examiner_report is parsed', () =>
    expect(q.parts![0].examiner_report).toContain('older rates'))
})

const SINGLE_PART_ESSAY_RAW = `---
id: "test-single-essay"
exam: "Exam 5"
topic: "Ratemaking"
learning_objective: "Ratemaking"
difficulty: medium
type: multi-part
year: 2013
session: Fall
points: 1.5
wiki_link: Concepts/Ratemaking
---

Construct a thorough argument in support of the proposal.

### Explanation
Several arguments support the proposal, including that the marketing spend is non-recurring.

### Examiner Report
Candidates were expected to give at least three distinct arguments.
`

describe('parseQuestion — single-part essay (no "## Part", no "### Answer")', () => {
  const q = parseQuestion(SINGLE_PART_ESSAY_RAW)!

  it('parses successfully', () => expect(q).not.toBeNull())
  it('has one ungraded (essay) part', () => {
    expect(q.parts).toHaveLength(1)
    expect(q.parts![0].answer).toBe('')
  })
  it('model answer lives in the explanation', () =>
    expect(q.parts![0].explanation).toContain('non-recurring'))
  it('isAnswerCorrect never marks the all-essay question correct without a self-grade', () =>
    expect(isAnswerCorrect(q, JSON.stringify({ a: 'anything' }))).toBe(false))
})

describe('filterQuestions — sitting filters vs. questions moved between exams', () => {
  const sat: Question = {
    id: 'masii-2019f-001', exam: 'Exam MAS-II', year: 2019, session: 'Fall',
  } as Question
  const movedOver: Question = {
    id: 'masi-2018s-q41', exam: 'Exam MAS-II', year: 2018, session: 'Spring',
    originally_exam: 'Exam MAS-I',
  } as Question

  it('excludes a question that came off another exam’s paper', () => {
    const got = filterQuestions([sat, movedOver], {
      exam: 'Exam MAS-II', year: 2018, session: 'Spring',
    })
    expect(got).toEqual([])
  })

  it('still returns it when no sitting is being asked for', () => {
    expect(filterQuestions([sat, movedOver], { exam: 'Exam MAS-II' })).toHaveLength(2)
  })

  it('leaves questions actually sat on the paper alone', () => {
    const got = filterQuestions([sat, movedOver], {
      exam: 'Exam MAS-II', year: 2019, session: 'Fall',
    })
    expect(got.map(q => q.id)).toEqual(['masii-2019f-001'])
  })
})

describe('filterQuestions — learning objectives match the syllabus section', () => {
  // The exam page keeps the content outline's domain letter; a question names the
  // domain by its words. scripts/syllabus_lint.py holds each bank to the same rule.
  const reserving = {
    id: 'cas5-x', exam: 'Exam 5', learning_objective: 'Estimating Claim Liabilities (Reserving)',
  } as Question
  const ratemaking = { id: 'cas5-y', exam: 'Exam 5', learning_objective: 'Ratemaking' } as Question

  it('drops the domain letter, case and spacing', () => {
    expect(objectiveKey('B. Estimating Claim Liabilities  (Reserving)')).toBe('estimating claim liabilities (reserving)')
    expect(objectiveKey('General Probability')).toBe('general probability')
  })

  it('finds a question by its section’s callout title', () => {
    const got = filterQuestions([reserving, ratemaking], { learningObjective: 'B. Estimating Claim Liabilities (Reserving)' })
    expect(got.map(q => q.id)).toEqual(['cas5-x'])
    const both = filterQuestions([reserving, ratemaking], { learningObjectives: ['A. Ratemaking', 'b. nothing'] })
    expect(both.map(q => q.id)).toEqual(['cas5-y'])
  })
})

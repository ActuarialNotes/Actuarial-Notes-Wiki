// Practice's home shows how many questions a quiz on the exam in focus can
// draw, from `virtual:question-counts` — counted by the build so the page
// doesn't fetch the question bank. Held here to what `filterQuestions` says
// over the bank the app actually ships.

import { describe, expect, it } from 'vitest'
import questionCounts from 'virtual:question-counts'
import shared from '../../../scripts/shared_questions.json'
import { fetchAllBankFiles } from './questionBanks'
import { filterQuestions } from './parser'
import { parseAllQuestions } from './questionParser'

const bundled = (await fetchAllBankFiles()).flat()
const bank = parseAllQuestions(bundled, shared.exams)

describe('virtual:question-counts', () => {
  it('counts every exam in the bank', () => {
    const exams = [...new Set(bank.map(q => q.exam.toLowerCase()))].sort()
    expect(Object.keys(questionCounts).sort()).toEqual(exams)
  })

  it.each(Object.keys(questionCounts))('%s: the count is what a quiz on it draws from', exam => {
    expect(questionCounts[exam]).toBe(filterQuestions(bank, { exam }).length)
    // A bank whose every question has no answer yet (Exam F3FIE) draws none.
    if (bank.some(q => q.exam.toLowerCase() === exam && !q.no_solution)) expect(questionCounts[exam]).toBeGreaterThan(0)
  })
})

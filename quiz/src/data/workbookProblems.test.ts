import { existsSync, readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { buildBook } from '../lib/printBook'
import { parseQuestion } from '../lib/questionParser'
import { workbookProblems } from './workbookProblems'

const VAULT = path.resolve(__dirname, '../../..')
const read = (name: string) => {
  const file = path.join(VAULT, 'Concepts', `${name}.md`)
  return existsSync(file) ? readFileSync(file, 'utf8') : undefined
}
const book = buildBook(readFileSync(path.join(VAULT, 'Exam FM-2 (SOA).md'), 'utf8'), read, 'FM')
const concepts = book.parts.flatMap(p => p.concepts.map(c => c.name))
const folder = path.join(VAULT, 'comprehension-questions/exam-fm')
const checks = readdirSync(folder).map(f => parseQuestion(readFileSync(path.join(folder, f), 'utf8'))!)

describe('the questions in the Exam FM workbook', () => {
  it('gives every concept three check questions and two problems', () => {
    for (const c of concepts) {
      expect(checks.filter(q => q.wiki_link[0]!.replace(/\+/g, ' ') === `Concepts/${c}`), c).toHaveLength(3)
      expect(workbookProblems('FM', c), c).toHaveLength(2)
    }
  })

  it('has a printable answer for every problem, and closes its maths', () => {
    for (const { question, answer } of concepts.flatMap(c => workbookProblems('FM', c))) {
      expect(answer, question).toMatch(/\S/)
      expect(answer, question).not.toMatch(/NaN|Infinity|undefined/)
      expect(question.replace(/\\\$/g, '').split('$').length % 2, question).toBe(1)
    }
  })

  // Solved again from the cash flows, apart from the code here.
  it.each([
    ['Equation of Value', 1, '$2,500.80'], ['Payment Period', 0, '$9,386.69'], ['Final Payment', 0, '$315.62'],
    ['Yield Rate', 1, '5.07%'], ['Call Price', 1, '4.32%'], ['Macaulay Duration', 1, '3.7177'], ['Full Immunization', 1, '$29.74'],
  ] as const)('%s, problem %i, is %s', (concept, n, answer) => {
    expect(workbookProblems('FM', concept)[n]!.answer).toBe(answer)
  })

  it('has none for an exam with none written', () => expect(workbookProblems('P', 'Set')).toEqual([]))
})

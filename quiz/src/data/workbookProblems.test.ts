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
const named = (link: string) => link.replace(/^Concepts\//, '').replace(/\+/g, ' ')

describe.each([['P', 'Exam P-1 (SOA)'], ['FM', 'Exam FM-2 (SOA)']])("the questions in the Exam %s workbook", (code, page) => {
  const concepts = buildBook(readFileSync(path.join(VAULT, `${page}.md`), 'utf8'), read, code).parts.flatMap(p => p.concepts.map(c => c.name))
  const folder = path.join(VAULT, `comprehension-questions/exam-${code.toLowerCase()}`)
  const checked = readdirSync(folder).map(f => named(parseQuestion(readFileSync(path.join(folder, f), 'utf8'))!.wiki_link[0]!))

  it('gives every concept three check questions and two problems', () => {
    for (const c of concepts) {
      expect(checked.filter(name => name === c), c).toHaveLength(3)
      expect(workbookProblems(code, c), c).toHaveLength(2)
    }
  })

  it('has a printable answer for every problem, and closes its maths', () => {
    for (const { question, answer } of concepts.flatMap(c => workbookProblems(code, c))) {
      expect(answer, question).toMatch(/\S/)
      expect(answer, question).not.toMatch(/NaN|Infinity|undefined/)
      expect(question.replace(/\\\$/g, '').split('$').length % 2, question).toBe(1)
    }
  })
})

describe('the answers in the key', () => {
  // Solved again from the cash flows, apart from the code here.
  it.each([
    ['Equation of Value', 1, '$2,500.80'], ['Payment Period', 0, '$9,386.69'], ['Final Payment', 0, '$315.62'],
    ['Yield Rate', 1, '5.07%'], ['Call Price', 1, '4.32%'], ['Macaulay Duration', 1, '3.7177'], ['Full Immunization', 1, '$29.74'],
  ] as const)('FM: %s, problem %i, is %s', (concept, n, answer) => {
    expect(workbookProblems('FM', concept)[n]!.answer).toBe(answer)
  })

  it.each([
    ['Bayes Theorem', 1, '0.3147'], ['Hypergeometric Distribution', 0, '0.3297'], ['Gamma', 1, '0.2381'], ['Inflation', 1, '368.18'],
    ['Deductible', 1, '200'], ['Claim', 1, '1,224.74'], ['Order Statistics', 0, '0.488'], ['Normal Approximation', 1, '0.9332'],
  ] as const)('P: %s, problem %i, is %s', (concept, n, answer) => {
    expect(workbookProblems('P', concept)[n]!.answer).toBe(answer)
  })

  it('has none for an exam with none written', () => expect(workbookProblems('FAM', 'Set')).toEqual([]))
})

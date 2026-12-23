import { describe, expect, it } from 'vitest'
import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import shared from '../../../scripts/shared_questions.json'
import { filterQuestions } from './parser'
import { parseAllQuestions } from './questionParser'
import { emptyFacets, matchesFacets } from './questionFilters'
import { hasQuestionPage } from './seoQuestions'
import { bankLabelFor } from './examIds'
import { isSyllabusPage, parseExamSyllabus } from './wikiParser'
import { objectiveKey } from './parser'
import { sharedCopies, sharedId, sourceQuestionId, type SharedList } from './sharedQuestions'

const ROOT = path.resolve(__dirname, '../../..')

const file = (id: string, exam: string, extra = '') => `---
id: "${id}"
exam: "${exam}"
topic: "Chain Ladder"
learning_objective: "Reserving"
difficulty: easy
type: free-entry
wiki_link:
  - Concepts/Chain+Ladder
  - Concepts/Tail+Factor
year: 2019
session: Spring
answer: "4"
points: 1
${extra}---

What is 2 + 2?

## Explanation

4
`

const LIST: SharedList = { 'Exam 6U': { 'cas5-1': { objective: 'Regulation', concepts: ['Tail Factor'] } } }

describe('a question shared with a second exam', () => {
  const bank = parseAllQuestions([file('cas5-1', 'Exam 5'), file('cas6u-1', 'Exam 6U')], LIST)
  const copy = bank.find(q => q.shared_from)!

  it('is in both banks, under an id of its own', () => {
    expect(filterQuestions(bank, { exam: 'Exam 6U' }).map(q => q.id)).toEqual(['cas6u-1', 'cas5-1@exam-6u'])
    expect(filterQuestions(bank, { exam: 'Exam 5' }).map(q => q.id)).toEqual(['cas5-1'])
    expect(sourceQuestionId(copy.id)).toBe('cas5-1')
    expect(sourceQuestionId('cas5-1')).toBe('cas5-1')
  })

  it('serves the objective and the concepts it was read against', () => {
    expect(copy.learning_objective).toBe('Regulation')
    expect(copy.wiki_link).toEqual(['Concepts/Tail+Factor'])
    expect(copy.credited).toEqual(['Concepts/Tail+Factor'])
  })

  it('is on none of the second exam\'s papers', () => {
    expect(filterQuestions(bank, { exam: 'Exam 6U', year: 2019 }).map(q => q.id)).toEqual(['cas6u-1'])
  })

  it('never comes up twice across exams', () => {
    expect(filterQuestions(bank, { concept: 'Tail Factor' }).map(q => q.id)).toEqual(['cas5-1', 'cas6u-1'])
    const listed = (exam: string[]) => bank.filter(q => matchesFacets(q, { ...emptyFacets(), exam: new Set(exam) })).map(q => q.id)
    expect(listed([])).toEqual(['cas5-1', 'cas6u-1'])
    expect(listed(['Exam 6U'])).toEqual(['cas6u-1', copy.id])
    expect(listed(['Exam 5', 'Exam 6U'])).toEqual(['cas5-1', 'cas6u-1'])
  })

  it('can be asked for by id, and has no page of its own', () => {
    expect(filterQuestions(bank, { ids: [copy.id] })).toHaveLength(1)
    expect(hasQuestionPage(copy)).toBe(false)
  })

  it('is not made from a question off its own syllabus', () => {
    expect(sharedCopies(parseAllQuestions([file('cas5-1', 'Exam 5', 'off_syllabus: true\n')]), LIST)).toEqual([])
  })
})

describe('the reviewed list', () => {
  const list = shared.exams as SharedList
  const ids = new Map<string, string>()
  for (const dir of readdirSync(path.join(ROOT, 'questions'))) {
    for (const name of readdirSync(path.join(ROOT, 'questions', dir))) if (name.endsWith('.md')) ids.set(name.slice(0, -3), path.join(ROOT, 'questions', dir, name))
  }
  const syllabi = readdirSync(ROOT).filter(isSyllabusPage)
    .map(name => parseExamSyllabus(readFileSync(path.join(ROOT, name), 'utf8'), name))

  it.each(Object.keys(list))('%s: every question exists and lands on the exam\'s syllabus', exam => {
    const syllabus = syllabi.find(s => bankLabelFor(s) === exam)
    expect(syllabus, `no syllabus page for ${exam}`).toBeDefined()
    const text = readFileSync(path.join(ROOT, `${syllabus!.fileName}`.replace(/(\.md)?$/, '.md')), 'utf8').toLowerCase()
    const objectives = new Set([...text.matchAll(/^> \[!example\][-+]? *(.+)$/gm)].map(m => objectiveKey(m[1]!.replace(/\{.*?\}/g, ''))))
    for (const [id, entry] of Object.entries(list[exam]!)) {
      expect(ids.has(id), id).toBe(true)
      expect(readFileSync(ids.get(id)!, 'utf8'), id).not.toMatch(new RegExp(`^exam: "?${exam}"?$`, 'm'))
      expect(entry.concepts.length, id).toBeGreaterThan(0)
      expect([...objectives], id).toContain(objectiveKey(entry.objective))
      for (const c of entry.concepts) expect(ids.size && readdirSync(path.join(ROOT, 'Concepts')).includes(`${c}.md`), `${id}: ${c}`).toBe(true)
    }
  })

  it('names each copy by its exam', () => {
    expect(sharedId('cas5-1', 'Exam GI-101')).toBe('cas5-1@exam-gi-101')
  })
})

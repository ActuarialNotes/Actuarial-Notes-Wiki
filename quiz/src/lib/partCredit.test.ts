import { describe, expect, it } from 'vitest'
import { readdirSync, readFileSync } from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import type { Part, Question } from './parser'
import { partMainLinks, withPartMains } from './partCredit'
import { creditedAnswers, linkKey, mainConceptLinks } from './masteryCredit'
import { parseAllQuestions } from './questionParser'

const link = (name: string) => `Concepts/${name.replace(/ /g, '+')}`

function part(label: string, stem: string, answer = 'A'): Part {
  return { label, points: 1, stem, type: 'free-entry', options: [], answer, explanation: '' }
}

function question(topic: string, tags: string[], parts: Part[], id = 'q1'): Question {
  return {
    id, exam: 'Exam 5', topic, learning_objective: '', difficulty: 'medium', type: 'multi-part',
    wiki_link: tags.map(link), answer: '', explanation: '', points: parts.length, stem: 'Given:', options: [], parts,
  }
}

// How many questions in the bank are tagged with each concept.
const counts = new Map([
  ['overall rate level indication', 20],
  ['loss ratio method', 8],
  ['pure premium method', 6],
  ['accident year', 90],
  ['frequency severity method', 10],
  ['severity', 5],
])

describe('partMainLinks', () => {
  const tags = ['Overall Rate Level Indication', 'Loss Ratio Method', 'Pure Premium Method', 'Accident Year']

  it('gives each part the most specific concept its instruction names', () => {
    const q = question('Overall Rate Level Indication', tags, [
      part('a', 'Calculate the indicated rate change using the loss ratio method.'),
      part('b', 'Calculate the indicated rate using the pure premium method.'),
    ])
    expect(partMainLinks(q, counts)).toEqual({ a: link('Loss Ratio Method'), b: link('Pure Premium Method') })
  })

  it('keeps the question’s own concept when the part names it', () => {
    const q = question('Loss Ratio Method', tags, [
      part('a', 'Explain why the loss ratio method and the pure premium method agree.'),
    ])
    expect(partMainLinks(q, counts)).toEqual({ a: link('Loss Ratio Method') })
  })

  it('never makes a concept more general than the question’s own what a part tests', () => {
    const q = question('Overall Rate Level Indication', tags, [
      part('a', 'Calculate the ultimate claims for accident year 2014.'),
    ])
    expect(partMainLinks(q, counts)).toEqual({ a: link('Overall Rate Level Indication') })
  })

  it('reads a hyphenated compound as one word, and a hyphen or a space between a name’s words alike', () => {
    const q = question('Overall Rate Level Indication', ['Overall Rate Level Indication', 'Severity', 'Frequency-Severity Method'], [
      part('a', 'Describe two weaknesses of the frequency-severity technique.'),
      part('b', 'Describe the frequency severity method.'),
    ])
    expect(partMainLinks(q, counts)).toEqual({ a: link('Overall Rate Level Indication'), b: link('Frequency-Severity Method') })
  })

  it('reads the instruction alone, and a plural as the name', () => {
    const q = question('Overall Rate Level Indication', tags, [
      { ...part('a', 'Compare the two pure premium methods.'), explanation: 'The loss ratio method ...' },
      { ...part('b', 'Explain.'), explanation: 'The loss ratio method ...' },
    ])
    expect(partMainLinks(q, counts)).toEqual({ a: link('Pure Premium Method'), b: link('Overall Rate Level Indication') })
  })

  it('leaves a question with no lettered parts alone', () => {
    expect(partMainLinks(question('Loss Ratio Method', tags, [part('a', '')]), counts)).toBeUndefined()
    expect(partMainLinks({ ...question('Loss Ratio Method', tags, []), type: 'free-entry' }, counts)).toBeUndefined()
  })
})

describe('creditedAnswers', () => {
  const tags = ['Overall Rate Level Indication', 'Loss Ratio Method', 'Pure Premium Method']
  const q = {
    ...question('Overall Rate Level Indication', tags, [
      part('a', 'Calculate the indicated rate change using the loss ratio method.', '5%'),
      part('b', 'Calculate the indicated rate using the pure premium method.', '120'),
      part('c', 'Briefly describe one situation where the overall rate level indication is unreliable.', ''),
    ]),
    credited: tags.map(link),
  }
  const withMains = { ...q, partMains: partMainLinks(q, counts) }
  const byName = (answers: { link: string; isCorrect: boolean }[]) =>
    Object.fromEntries(answers.map(a => [linkKey(a.link), a.isCorrect]))

  it('moves each part’s concept by that part’s answer', () => {
    const chosen = JSON.stringify({ a: '5%', b: '100' })
    expect(byName(creditedAnswers(withMains, chosen, { 'q1__c': 'correct' }))).toEqual({
      'overall rate level indication': true,
      'loss ratio method': true,
      'pure premium method': false,
    })
  })

  it('takes the whole question’s result for a concept whose parts are not graded', () => {
    const chosen = JSON.stringify({ a: '5%', b: '120' })
    // Part c, written, is not graded: the topic takes the question's result,
    // which counts only the graded parts.
    expect(byName(creditedAnswers(withMains, chosen))['overall rate level indication']).toBe(true)
    expect(byName(creditedAnswers(withMains, chosen, { 'q1__c': 'partial' }))['overall rate level indication']).toBe(false)
  })

  it('gives every concept the whole question’s result on a question with no part concepts', () => {
    const chosen = JSON.stringify({ a: '5%', b: '100' })
    expect(Object.values(byName(creditedAnswers(q, chosen)))).toEqual([false, false, false])
  })
})

// The real bank: every part's concept is one of its question's tags, the
// question mainly tests it, and an answer can move it.
describe('the question bank', () => {
  const root = path.join(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..'), 'questions')
  const raw: string[] = []
  for (const dir of readdirSync(root, { withFileTypes: true })) {
    if (!dir.isDirectory()) continue
    for (const f of readdirSync(path.join(root, dir.name))) {
      if (f.endsWith('.md')) raw.push(readFileSync(path.join(root, dir.name, f), 'utf-8'))
    }
  }
  const bank = parseAllQuestions(raw)

  it('gives every lettered part a concept the question is tagged with and credits', () => {
    const wrong: string[] = []
    let withParts = 0
    for (const q of bank) {
      if (!q.partMains) continue
      withParts++
      const tags = new Set(q.wiki_link.map(linkKey))
      const credited = new Set(q.credited!.map(linkKey))
      const mains = new Set(mainConceptLinks(q).map(linkKey))
      for (const part of q.parts ?? []) {
        const key = linkKey(q.partMains[part.label] ?? '')
        if (!tags.has(key) || !credited.has(key) || !mains.has(key)) wrong.push(`${q.id}#${part.label}`)
      }
    }
    expect(withParts).toBeGreaterThan(1000)
    expect(wrong).toEqual([])
  })

  it('is what parsing gives the bank', () => {
    const q = bank.find(x => x.partMains)!
    const { partMains: _ignored, ...bare } = q
    expect(withPartMains([bare])[0].partMains).toBeDefined()
  })
})

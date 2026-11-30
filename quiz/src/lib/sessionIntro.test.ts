import { describe, expect, it } from 'vitest'
import type { Question } from './parser'
import { hasIntro, planSessionQuiz, questionShortName, randomComparison, seededRandom, type SessionQuizInput } from './sessionIntro'

function q(id: string, concepts: string[], extra: Partial<Question> = {}): Question {
  return {
    id,
    exam: 'Exam 5',
    topic: 't',
    learning_objective: '',
    difficulty: 'medium',
    type: 'multiple-choice',
    wiki_link: concepts.map(c => `Concepts/${c.replace(/ /g, '+')}`),
    answer: 'A',
    question: '',
    options: [],
    explanation: '',
    ...extra,
  } as unknown as Question
}

const standings = [
  { name: 'Alpha', state: 'level2' as const },
  { name: 'Beta', state: 'level1' as const },
  { name: 'Gamma', state: 'new' as const },
  { name: 'Delta', state: 'new' as const },
  { name: 'Epsilon', state: 'new' as const },
  { name: 'Zeta', state: 'level3' as const },
]

function input(over: Partial<SessionQuizInput> = {}): SessionQuizInput {
  return {
    questions: [
      q('m1', ['Alpha'], { year: 2015, session: 'Fall' }),
      q('q1', ['Alpha', 'Beta', 'Gamma']),
      q('q2', ['Delta']),
      q('q3', ['Alpha', 'Epsilon']),
      q('q4', ['Epsilon', 'Delta']),
      q('q5', ['Beta']),
      q('q6', ['Alpha']),
      q('q7', ['Zeta']),
    ],
    fix: [{ id: 'm1', concept: 'Alpha' }],
    learn: ['Gamma', 'Delta'],
    review: ['Alpha', 'Beta'],
    count: 4,
    seenIds: new Set(),
    standings,
    ...over,
  }
}

describe('planSessionQuiz', () => {
  it('covers every concept with the fewest questions, then tops up to the count', () => {
    const plan = planSessionQuiz(input())
    const cover = plan.picks.filter(p => p.phase === 'cover')
    expect(cover.map(p => p.id)).toEqual(['q1', 'q2'])
    expect(cover[0].covered.map(i => plan.concepts[i].name)).toEqual(['Gamma', 'Alpha', 'Beta'].sort((a, b) =>
      plan.concepts.findIndex(c => c.name === a) - plan.concepts.findIndex(c => c.name === b)))
    expect(plan.picks.filter(p => p.phase === 'fill').map(p => p.id)).toEqual(['q5', 'q6'])
    // Fix first, then Learn (tagged with a Learn concept), then Review.
    expect(plan.ids).toEqual(['m1', 'q1', 'q2', 'q5', 'q6'])
    expect(plan.steps).toEqual({ m1: 'fix', q1: 'learn', q2: 'learn', q5: 'review', q6: 'review' })
  })

  it('holds back a question that would bring in a New concept not on today’s list', () => {
    const plan = planSessionQuiz(input())
    expect(plan.held).toEqual({ count: 2, concept: 'Epsilon', conceptCount: 2 })
    expect(plan.pool.filter(p => p.held).map(p => p.id)).toEqual(['q3', 'q4'])
    expect(plan.ids).not.toContain('q3')
    expect(plan.ids).not.toContain('q4')
    // The misses are not in the pool.
    expect(plan.pool.map(p => p.id)).not.toContain('m1')
  })

  it('takes a held-back question only when nothing else covers a concept', () => {
    const plan = planSessionQuiz(input({
      questions: [...input().questions.filter(x => x.id !== 'q2')],
    }))
    const rescue = plan.picks.filter(p => p.overCap)
    expect(rescue.map(p => p.id)).toEqual(['q4'])
    expect(plan.concepts[rescue[0].covered[0]].name).toBe('Delta')
  })

  it('tops up with a held-back question only once nothing else is left', () => {
    const plan = planSessionQuiz(input({ count: 6 }))
    const fills = plan.picks.filter(p => p.phase === 'fill')
    expect(fills.map(p => [p.id, p.overCap])).toEqual([['q5', false], ['q6', false], ['q3', true], ['q4', true]])
  })

  it('draws fresh questions before ones answered today', () => {
    const plan = planSessionQuiz(input({ seenIds: new Set(['q1']) }))
    const cover = plan.picks.filter(p => p.phase === 'cover').map(p => p.id)
    expect(cover[0]).not.toBe('q1')
    expect(plan.concepts.every((_, i) => plan.picks.some(p => p.covered.includes(i)))).toBe(true)
  })

  it('counts the questions each concept pair shares, and each concept’s', () => {
    const plan = planSessionQuiz(input())
    const idx = (n: string) => plan.concepts.findIndex(c => c.name === n)
    const pair = plan.shared.find(([i, j]) => i === Math.min(idx('Alpha'), idx('Beta')) && j === Math.max(idx('Alpha'), idx('Beta')))
    expect(pair?.[2]).toBe(1)
    expect(plan.perConcept[idx('Alpha')]).toBe(3)
  })

  it('is the same every time it is built', () => {
    expect(planSessionQuiz(input())).toEqual(planSessionQuiz(input()))
  })

  it('has an intro only with a draw over two or more concepts', () => {
    expect(hasIntro(planSessionQuiz(input()))).toBe(true)
    expect(hasIntro(planSessionQuiz(input({ learn: [], review: ['Alpha'] })))).toBe(false)
  })
})

describe('randomComparison', () => {
  it('reports how much a random draw of the same size misses', () => {
    const pool = [
      { id: 'a', label: 'a', concepts: [0], held: false },
      { id: 'b', label: 'b', concepts: [1], held: false },
      { id: 'c', label: 'c', concepts: [2], held: false },
      { id: 'd', label: 'd', concepts: [0], held: false },
      { id: 'e', label: 'e', concepts: [0], held: false },
    ]
    const r = randomComparison(pool, 3, 2, seededRandom(1))!
    expect(r.missed).toBeGreaterThan(1)
    expect(r.full).toBe(0)
    expect(r.sample.length).toBeGreaterThan(0)
  })

  it('has nothing to compare when the draw is the whole pool', () => {
    expect(randomComparison([{ id: 'a', label: 'a', concepts: [0], held: false }], 2, 1, seededRandom(1))).toBeNull()
  })
})

describe('questionShortName', () => {
  it('names a paper’s question by its sitting', () => {
    expect(questionShortName({ id: 'cas5-2015f-q5', year: 2015, session: 'Fall' })).toBe('Fall 2015, Question 5')
  })
})

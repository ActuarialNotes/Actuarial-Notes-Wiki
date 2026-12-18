import { describe, expect, it } from 'vitest'
import type { Question } from './parser'
import { hasIntro, newQuestionCount, planSessionQuiz, questionSeen, questionShortName, type SessionQuizInput } from './sessionIntro'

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
    fill: true,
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
    // The miss covers Alpha, so q1 covers the other two it tests.
    expect(plan.fix[0].covered.map(i => plan.concepts[i].name)).toEqual(['Alpha'])
    expect(cover[0].covered.map(i => plan.concepts[i].name)).toEqual(['Gamma', 'Beta'])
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
    expect(plan.concepts.every((_, i) =>
      plan.picks.some(p => p.covered.includes(i)) || plan.fix.some(f => f.covered.includes(i)))).toBe(true)
  })

  it('is the same every time it is built', () => {
    expect(planSessionQuiz(input())).toEqual(planSessionQuiz(input()))
  })

  it('names every question it draws', () => {
    const plan = planSessionQuiz(input())
    expect(plan.fix[0].label).toMatch(/^Fall 2015, /)
    expect(plan.picks.every(p => p.label.length > 0)).toBe(true)
  })

  it('has an intro only with a draw over two or more concepts', () => {
    expect(hasIntro(planSessionQuiz(input()))).toBe(true)
    expect(hasIntro(planSessionQuiz(input({ learn: [], review: ['Alpha'] })))).toBe(false)
    // Misses that cover every concept are a draw worth showing too.
    expect(hasIntro(planSessionQuiz(input({
      questions: [...input().questions, q('m2', ['Beta'])],
      fix: [{ id: 'm1', concept: 'Alpha' }, { id: 'm2', concept: 'Beta' }],
      learn: [], review: ['Alpha', 'Beta'], fill: false,
    })))).toBe(true)
  })
})

describe('new and seen questions', () => {
  const history = new Map([
    ['q2', { lastCorrect: false, lastAnsweredAt: '2026-12-01T00:00:00Z' }],
    ['q5', { lastCorrect: true, lastAnsweredAt: '2026-12-01T00:00:00Z' }],
  ])

  it('marks each question new, missed, right or seen today', () => {
    expect(questionSeen('q1', new Set(), history, true)).toBe('new')
    expect(questionSeen('q2', new Set(), history, true)).toBe('missed')
    expect(questionSeen('q5', new Set(), history, true)).toBe('right')
    expect(questionSeen('q5', new Set(['q5']), history, true)).toBe('today')
  })

  it('marks nothing for a reader whose answers are not kept', () => {
    expect(questionSeen('q1', new Set(), new Map(), false)).toBeNull()
    const plan = planSessionQuiz(input({ tracked: false, history: new Map() }))
    expect(plan.picks.every(p => p.seen === null)).toBe(true)
    expect(plan.fix.every(f => f.seen === null)).toBe(true)
    expect(newQuestionCount(plan)).toBeNull()
  })

  it('counts the new questions in the session, a miss to fix never among them', () => {
    const plan = planSessionQuiz(input({ history, tracked: true }))
    expect(plan.fix[0].seen).toBe('missed')
    const byId = new Map(plan.picks.map(p => [p.id, p.seen]))
    expect(byId.get('q1')).toBe('new')
    expect(byId.get('q2')).toBe('missed')
    expect(newQuestionCount(plan)).toBe(plan.picks.filter(p => p.seen === 'new').length)
  })
})

describe('questionShortName', () => {
  it('names a paper’s question by its sitting', () => {
    expect(questionShortName({ id: 'cas5-2015f-q5', year: 2015, session: 'Fall' })).toBe('Fall 2015, Question 5')
  })
})

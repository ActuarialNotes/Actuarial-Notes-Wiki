import { describe, expect, it } from 'vitest'
import type { Question } from './parser'
import { drawSessionQuiz, type QuestionHistory, type SessionDrawInput } from './sessionDraw'

function q(id: string, concepts: string[]): Question {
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
  } as unknown as Question
}

const standings = [
  { name: 'Alpha', state: 'level2' as const },
  { name: 'Beta', state: 'level1' as const },
  { name: 'Gamma', state: 'new' as const },
  { name: 'Delta', state: 'new' as const },
]

const NOW = new Date('2026-11-21T12:00:00Z')

function input(over: Partial<SessionDrawInput> = {}): SessionDrawInput {
  return {
    questions: [
      q('q1', ['Alpha', 'Gamma']),
      q('q2', ['Gamma']),
      q('q3', ['Delta']),
      q('q4', ['Beta']),
      q('q5', ['Alpha']),
    ],
    fix: [],
    learn: ['Gamma', 'Delta'],
    review: ['Alpha', 'Beta'],
    count: 4,
    fill: false,
    seenIds: new Set(),
    standings,
    // 2026-11-01 is inside the 21-day window, 2026-10-01 outside it.
    now: NOW,
    ...over,
  }
}

/** A miss on Alpha and Beta, for the tests that fix one. */
const withMiss = () => [q('m1', ['Alpha', 'Beta']), ...input().questions]

const right = (at: string): QuestionHistory => ({ lastCorrect: true, lastAnsweredAt: at })
const missed = (at: string): QuestionHistory => ({ lastCorrect: false, lastAnsweredAt: at })
const coverIds = (d: ReturnType<typeof drawSessionQuiz>) => d.picks.filter(p => p.phase === 'cover').map(p => p.id)

describe('drawSessionQuiz', () => {
  it('stops once every concept is covered when it is not asked to fill', () => {
    const d = drawSessionQuiz(input({ count: 10 }))
    expect(d.picks.every(p => p.phase === 'cover')).toBe(true)
    // Every concept is covered.
    const covered = new Set(d.picks.flatMap(p => p.covered))
    expect(covered.size).toBe(d.concepts.length)
    // q1 covers Alpha and Gamma, q3 Delta, and Beta needs one more: three, not four.
    expect(d.ids).toHaveLength(3)
  })

  it('tops up to the count only when asked to fill', () => {
    const d = drawSessionQuiz(input({ fill: true, count: 5 }))
    expect(d.ids).toHaveLength(5)
    expect(d.picks.filter(p => p.phase === 'fill')).toHaveLength(2)
  })

  it('counts the concepts a miss is on as covered', () => {
    const d = drawSessionQuiz(input({
      questions: withMiss(),
      fix: [{ id: 'm1', concept: 'Alpha' }],
      history: new Map([['m1', missed('2026-10-01T00:00:00Z')]]),
    }))
    expect(d.fix[0].covered.map(i => d.concepts[i].name).sort()).toEqual(['Alpha', 'Beta'])
    // Only Gamma and Delta are left: q2 or q1 for Gamma, q3 for Delta.
    expect(coverIds(d)).toHaveLength(2)
    expect(d.ids).toEqual(['m1', ...coverIds(d)])
    expect(d.ids).not.toContain('q4')
  })

  it('draws no question at all when the misses cover every concept', () => {
    const d = drawSessionQuiz(input({
      questions: withMiss(),
      fix: [{ id: 'm1', concept: 'Alpha' }],
      learn: [],
      review: ['Alpha', 'Beta'],
      history: new Map([['m1', missed('2026-10-01T00:00:00Z')]]),
    }))
    expect(d.ids).toEqual(['m1'])
    expect(d.picks).toHaveLength(0)
  })

  it('does not ask a question answered right again while another covers its concept', () => {
    const d = drawSessionQuiz(input({ history: new Map([['q1', right('2026-11-01T00:00:00Z')]]) }))
    expect(d.ids).not.toContain('q1')
    expect(d.picks.some(p => p.repeat)).toBe(false)
    expect(new Set(d.picks.flatMap(p => p.covered)).size).toBe(d.concepts.length)
  })

  it('asks a question answered right again when nothing else covers the concept, the longest ago first', () => {
    const d = drawSessionQuiz(input({
      questions: [...input().questions, q('q6', ['Delta'])],
      history: new Map([
        ['q3', right('2026-11-20T00:00:00Z')],
        ['q6', right('2026-11-05T00:00:00Z')],
      ]),
    }))
    const delta = d.picks.find(p => p.covered.some(i => d.concepts[i].name === 'Delta'))
    expect(delta).toMatchObject({ id: 'q6', repeat: true })
    expect(d.ids).not.toContain('q3')
  })

  it('treats a question answered outside the window like a fresh one, and keeps the fewest', () => {
    // q1 was answered long ago: it still covers two concepts at once, so it is taken.
    const d = drawSessionQuiz(input({ history: new Map([['q1', missed('2026-10-01T00:00:00Z')]]) }))
    expect(coverIds(d)[0]).toBe('q1')
    expect(d.ids).toHaveLength(3)
  })

  it('reaches for a question missed inside the window only when nothing else covers its concept', () => {
    const d = drawSessionQuiz(input({ history: new Map([['q1', missed('2026-11-15T00:00:00Z')]]) }))
    expect(d.ids).not.toContain('q1')
    expect(d.picks.some(p => p.repeat)).toBe(false)
  })

  it('asks a miss from inside the window but lets it cover nothing', () => {
    const d = drawSessionQuiz(input({
      questions: withMiss(),
      fix: [{ id: 'm1', concept: 'Alpha' }],
      history: new Map([['m1', missed('2026-11-15T00:00:00Z')]]),
    }))
    expect(d.fix[0].covered).toEqual([])
    expect(d.ids[0]).toBe('m1')
    // Alpha and Beta still need a question each that moves them.
    const covered = new Set(d.picks.flatMap(p => p.covered).map(i => d.concepts[i].name))
    expect(covered).toEqual(new Set(['Alpha', 'Beta', 'Gamma', 'Delta']))
  })

  it('covers a concept only with a question that credits it', () => {
    // q1 is tagged with Alpha and Gamma but credits only Alpha: Gamma needs q2.
    const credited = input().questions.map(x => (x.id === 'q1' ? { ...x, credited: [x.wiki_link[0]] } : x))
    const d = drawSessionQuiz(input({ questions: credited }))
    const gamma = d.picks.find(p => p.covered.some(i => d.concepts[i].name === 'Gamma'))
    expect(gamma?.id).toBe('q2')
  })

  it('puts a question answered today after one answered right before', () => {
    const d = drawSessionQuiz(input({
      questions: [...input().questions, q('q6', ['Delta'])],
      seenIds: new Set(['q3']),
      history: new Map([['q6', right('2026-11-01T00:00:00Z')]]),
    }))
    expect(d.ids).toContain('q6')
    expect(d.ids).not.toContain('q3')
  })

  it('fills with fresh questions before ones answered right', () => {
    const d = drawSessionQuiz(input({
      fill: true,
      count: 5,
      history: new Map([['q5', right('2026-11-01T00:00:00Z')]]),
    }))
    const fills = d.picks.filter(p => p.phase === 'fill')
    expect(fills.map(p => [p.id, p.repeat])).toEqual([['q2', false], ['q5', true]])
  })
})

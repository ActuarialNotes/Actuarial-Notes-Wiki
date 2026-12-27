import { describe, expect, it } from 'vitest'
import type { Question } from './parser'
import { drawSessionQuiz, movableConcepts, questionsRightToday, rightToday, settledConcepts, type QuestionHistory, type SessionDrawInput } from './sessionDraw'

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
    // Each concept is the main concept of a question of its own: four.
    expect(d.ids).toHaveLength(4)
  })

  it('covers a concept with a question that mainly tests it, not one that only tags it', () => {
    // q1 mainly tests Alpha and tags Gamma; q2 mainly tests Gamma, so Gamma gets q2.
    const d = drawSessionQuiz(input())
    const gamma = d.picks.find(p => p.covered.some(i => d.concepts[i].name === 'Gamma'))
    expect(gamma?.id).toBe('q2')
    expect(d.picks.find(p => p.id === 'q1')?.covered.map(i => d.concepts[i].name) ?? []).not.toContain('Gamma')
  })

  it('counts the concept a lettered part mainly tests as mainly tested by its question', () => {
    // q2 mainly tests Gamma, but so does p1's part b: p1 covers it beside Alpha.
    const p1 = { ...q('p1', ['Alpha', 'Gamma', 'Delta']), partMains: { a: 'Concepts/Alpha', b: 'Concepts/Gamma' } }
    const d = drawSessionQuiz(input({ questions: [p1, q('q2', ['Gamma']), q('q4', ['Beta'])] }))
    expect(d.ids.sort()).toEqual(['p1', 'q4'])
    expect(d.picks.find(p => p.id === 'p1')?.covered.map(i => d.concepts[i].name).sort()).toEqual(['Alpha', 'Delta', 'Gamma'])
    // Without its parts p1 is only Alpha's, and Gamma takes q2.
    expect(drawSessionQuiz(input({ questions: [q('p1', ['Alpha', 'Gamma', 'Delta']), q('q2', ['Gamma']), q('q4', ['Beta'])] })).ids.sort())
      .toEqual(['p1', 'q2', 'q4'])
  })

  it('lets a tag cover a concept no question mainly tests, with the fewest questions', () => {
    const d = drawSessionQuiz(input({ questions: [q('s1', ['Gamma', 'Delta']), q('s2', ['Alpha']), q('s3', ['Beta'])] }))
    expect(d.ids).toHaveLength(3)
    expect(d.picks.find(p => p.id === 's1')?.covered.map(i => d.concepts[i].name)).toEqual(['Gamma', 'Delta'])
  })

  it('falls back to a tag when every question mainly testing a concept was answered too recently', () => {
    // Delta's own q3 was answered today: q6, which only tags Delta, covers it.
    const d = drawSessionQuiz(input({
      questions: [...input().questions, q('q6', ['Beta', 'Delta'])],
      seenIds: new Set(['q3']),
    }))
    const delta = d.picks.find(p => p.covered.some(i => d.concepts[i].name === 'Delta'))
    expect(delta?.id).toBe('q6')
  })

  it('tops up to the count only when asked to fill', () => {
    const d = drawSessionQuiz(input({ fill: true, count: 5 }))
    expect(d.ids).toHaveLength(5)
    expect(d.picks.filter(p => p.phase === 'fill')).toHaveLength(1)
  })

  it('counts the concept a miss mainly tests as covered, and not one it only tags', () => {
    const d = drawSessionQuiz(input({
      questions: withMiss(),
      fix: [{ id: 'm1', concept: 'Alpha' }],
      history: new Map([['m1', missed('2026-10-01T00:00:00Z')]]),
    }))
    // m1 mainly tests Alpha; Beta has q4 of its own.
    expect(d.fix[0].covered.map(i => d.concepts[i].name)).toEqual(['Alpha'])
    expect(coverIds(d).sort()).toEqual(['q2', 'q3', 'q4'])
    expect(d.ids).toEqual(['m1', ...coverIds(d)])
    expect(d.ids).not.toContain('q1')
  })

  it('draws no question at all when the misses cover every concept', () => {
    const d = drawSessionQuiz(input({
      questions: withMiss(),
      // Beta has no question of its own here, so the miss's tag covers it.
      questions: [q('m1', ['Alpha', 'Beta']), q('q5', ['Alpha'])],
      fix: [{ id: 'm1', concept: 'Alpha' }],
      learn: [],
      review: ['Alpha', 'Beta'],
      history: new Map([['m1', missed('2026-10-01T00:00:00Z')]]),
    }))
    expect(d.ids).toEqual(['m1'])
    expect(d.picks).toHaveLength(0)
  })

  it('does not ask a question answered right again while another covers its concept', () => {
    // Yesterday's q1 would still move Gamma (New), but q2 does that and was never answered.
    const d = drawSessionQuiz(input({ history: new Map([['q1', right('2026-11-20T00:00:00Z')]]) }))
    expect(d.ids).not.toContain('q1')
    expect(d.picks.some(p => p.repeat)).toBe(false)
    expect(new Set(d.picks.flatMap(p => p.covered)).size).toBe(d.concepts.length)
  })

  it('takes the question answered longest ago when none new covers the concept', () => {
    const d = drawSessionQuiz(input({
      questions: [...input().questions, q('q6', ['Beta'])],
      history: new Map([
        ['q4', right('2026-11-20T00:00:00Z')],
        ['q6', right('2026-11-19T00:00:00Z')],
      ]),
    }))
    const beta = d.picks.find(p => p.covered.some(i => d.concepts[i].name === 'Beta'))
    expect(beta).toMatchObject({ id: 'q6', repeat: false })
    expect(d.ids).not.toContain('q4')
  })

  it('treats a question answered outside the window like a fresh one, and keeps the fewest', () => {
    // q1 was answered long ago and q5 inside Alpha's window: q1 is taken for Alpha.
    const d = drawSessionQuiz(input({ history: new Map([
      ['q1', missed('2026-10-01T00:00:00Z')],
      ['q5', right('2026-11-20T00:00:00Z')],
    ]) }))
    expect(coverIds(d)).toContain('q1')
    expect(d.ids).not.toContain('q5')
    expect(d.picks.some(p => p.repeat)).toBe(false)
    expect(d.ids).toHaveLength(4)
  })

  it('reaches for a question missed inside the window only when nothing else covers its concept', () => {
    const d = drawSessionQuiz(input({ history: new Map([['q1', missed('2026-11-20T00:00:00Z')]]) }))
    expect(d.ids).not.toContain('q1')
    expect(d.picks.some(p => p.repeat)).toBe(false)
  })

  it('lets a miss answered the day before cover the concept it mainly tests', () => {
    const d = drawSessionQuiz(input({
      questions: withMiss(),
      fix: [{ id: 'm1', concept: 'Alpha' }],
      history: new Map([['m1', missed('2026-11-20T00:00:00Z')]]),
    }))
    expect(d.fix[0].covered.map(i => d.concepts[i].name)).toEqual(['Alpha'])
    expect(d.ids[0]).toBe('m1')
    expect(d.ids).not.toContain('q5')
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

  it('fills with questions never answered before ones answered before', () => {
    const d = drawSessionQuiz(input({
      questions: [...input().questions, q('q6', ['Gamma'])],
      fill: true,
      count: 6,
      history: new Map([['q5', right('2026-11-20T00:00:00Z')]]),
    }))
    const fills = d.picks.filter(p => p.phase === 'fill')
    expect(fills.map(p => [p.id, p.repeat])).toEqual([['q6', false], ['q5', false]])
  })

  it('lets a miss answered today cover nothing', () => {
    const d = drawSessionQuiz(input({
      questions: withMiss(),
      fix: [{ id: 'm1', concept: 'Alpha' }],
      seenIds: new Set(['m1']),
      history: new Map([['m1', missed('2026-11-21T09:00:00Z')]]),
    }))
    expect(d.fix[0].covered).toEqual([])
    const covered = new Set(d.picks.flatMap(p => p.covered).map(i => d.concepts[i].name))
    expect(covered).toEqual(new Set(['Alpha', 'Beta', 'Gamma', 'Delta']))
  })
})

describe('movableConcepts', () => {
  const qs = [q('q1', ['Alpha']), q('q2', ['Beta']), q('q3', ['Gamma'])]

  it('is every concept some question would move', () => {
    expect(movableConcepts(qs, standings, new Set())).toEqual(new Set(['alpha', 'beta', 'gamma']))
  })

  it('leaves out a concept whose questions were all answered today', () => {
    expect(movableConcepts(qs, standings, new Set(['q1', 'q3']))).toEqual(new Set(['beta']))
  })
})

describe('settledConcepts', () => {
  const qs = [q('q1', ['Alpha']), q('q2', ['Beta']), q('q3', ['Gamma'])]

  it('is a concept answered today that no question left could move', () => {
    // q1 and q2 answered today; only Beta could still move.
    expect(settledConcepts(qs, new Set(['q1', 'q2']), new Set(), new Set(['beta', 'gamma']))).toEqual(new Set(['alpha']))
  })

  it('leaves out a concept answered wrong today, and one not answered today', () => {
    expect(settledConcepts(qs, new Set(['q1']), new Set(['q1']), new Set())).toEqual(new Set())
    expect(settledConcepts(qs, new Set(), new Set(), new Set())).toEqual(new Set())
  })
})

describe('rightToday', () => {
  const qs = [q('q1', ['Alpha']), q('q2', ['Alpha']), q('q3', ['Beta'])]

  it('is a concept whose latest answer today was right, a retry of a missed question included', () => {
    // q1 missed, then answered right again: no level moves, but the concept is done today.
    expect(rightToday(qs, [['q1', false], ['q3', true], ['q1', true]])).toEqual(new Set(['alpha', 'beta']))
  })

  it('counts a right answer on another question after a miss', () => {
    expect(rightToday(qs, [['q1', false], ['q2', true]])).toEqual(new Set(['alpha']))
  })

  it('leaves a concept open when its latest answer was wrong', () => {
    expect(rightToday(qs, [['q1', true], ['q2', false]])).toEqual(new Set())
    expect(rightToday(qs, [])).toEqual(new Set())
  })

  it('reads only the concepts a question credits', () => {
    const side = [{ ...q('q4', ['Main', 'Side']), credited: ['Concepts/Main'] }]
    expect(rightToday(side, [['q4', true]])).toEqual(new Set(['main']))
  })
})

describe('questionsRightToday', () => {
  it('is the questions whose latest answer today was right', () => {
    expect(questionsRightToday([['q1', false], ['q2', true], ['q1', true]])).toEqual(new Set(['q1', 'q2']))
    expect(questionsRightToday([['q1', true], ['q1', false]])).toEqual(new Set())
  })
})

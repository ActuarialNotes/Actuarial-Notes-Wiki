import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'

// A concept's flashcard is collected the moment it first reaches Level 1 — no
// comprehension check (docs/flashcard-collection.md). The guest path of
// completeQuiz (userId = null) touches nothing but localStorage and the local
// stores, so we stub those and mock the DB / side-effect imports the module
// pulls in at load time.
vi.mock('@/lib/supabase', () => ({ supabase: {} }))
vi.mock('@/lib/dailyProgressStore', async importOriginal => ({
  withCorrections: (await importOriginal<typeof import('@/lib/dailyProgressStore')>()).withCorrections,
  appendTodayLevelUps: vi.fn(),
  addDailyGems: vi.fn(),
  addDailyQuizStats: vi.fn(),
  appendTodayAnsweredIds: vi.fn(),
  appendTodayResults: vi.fn(),
}))
vi.mock('@/lib/streakStore', () => ({ recordStreakActivity: vi.fn() }))
vi.mock('@/lib/xpStore', () => ({ recordXp: vi.fn() }))
vi.mock('@/lib/stickerStore', () => ({ noteStickers: vi.fn(), noteStickerEvent: vi.fn() }))
vi.mock('@/lib/leagueStore', () => ({ recordLeagueXp: vi.fn() }))
const { trackMistakeReviewed } = vi.hoisted(() => ({ trackMistakeReviewed: vi.fn() }))
vi.mock('@/lib/analytics', () => ({ trackConceptCollected: vi.fn(), trackConceptRetention: vi.fn(), trackMistakeReviewed }))

const collected = new Set<string>()
const collect = vi.fn((name: string, _opts?: { silent?: boolean }) => void collected.add(name.toLowerCase()))
vi.mock('@/hooks/useCollectedCards', () => ({
  useCollectedCards: {
    getState: () => ({
      isCollected: (name: string) => collected.has(name.toLowerCase()),
      collect,
    }),
  },
}))
const addCard = vi.fn()
vi.mock('@/hooks/useFlashcards', () => ({
  useFlashcards: { getState: () => ({ cards: [], addCard }) },
}))

import { useQuizStore, readLastSession, mistakeReviews, perfectScoreTransitions, perfectScoreOutcomes } from './quizStore'
import { GUEST_MASTERY_ID, readLocalMastery } from '@/lib/localMasteryStore'
import type { Question } from '@/lib/parser'
import { appendTodayResults } from '@/lib/dailyProgressStore'
import type { ConceptMasteryRecord } from '@/lib/mastery'
import type { StepKind } from '@/lib/sessionProgress'

let store: Map<string, string>

function question(id: string, concept: string): Question {
  return {
    id,
    exam: 'Financial Mathematics',
    topic: 'Interest',
    learning_objective: '',
    difficulty: 'easy',
    type: 'multiple-choice',
    wiki_link: [concept],
    answer: 'A',
    explanation: '',
    points: 1,
    stem: '',
    options: [],
  }
}

async function finish(answers: Array<[Question, string]>, prior: ConceptMasteryRecord[] = [], steps: StepKind[] | null = null) {
  useQuizStore.setState({
    steps,
    questions: answers.map(([q]) => q),
    responses: Object.fromEntries(answers.map(([q, chosen]) => [q.id, { chosen, timeSpent: 1 }])),
    mode: 'quiz',
    startedAt: new Date(),
    manualGrades: {},
  })
  await useQuizStore.getState().completeQuiz(null, prior)
}

beforeEach(() => {
  store = new Map<string, string>()
  vi.stubGlobal('localStorage', {
    getItem: (k: string) => (store.has(k) ? store.get(k)! : null),
    setItem: (k: string, v: string) => void store.set(k, v),
    removeItem: (k: string) => void store.delete(k),
    clear: () => store.clear(),
    key: () => null,
    length: 0,
  })
  collected.clear()
  collect.mockClear()
  addCard.mockClear()
  trackMistakeReviewed.mockClear()
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('completeQuiz collects a card on reaching Level 1 (guest)', () => {
  it('collects and decks a New concept answered correctly', async () => {
    await finish([[question('q1', 'Accumulation Function'), 'A']])

    expect(collect).toHaveBeenCalledWith('Accumulation Function')
    expect(addCard).toHaveBeenCalledWith({ kind: 'concept', name: 'Accumulation Function' })
    // The stored session marks the level-up as the collection, so /review's
    // ceremony plays the collect animation for it.
    expect(readLastSession()?.masteryTransitions).toEqual([
      expect.objectContaining({ conceptSlug: 'Accumulation Function', from: 'new', to: 'level1', path: ['level1'], collected: true }),
    ])
  })

  it('collects nothing for a wrong answer — the concept stays New', async () => {
    await finish([[question('q1', 'Accumulation Function'), 'B']])

    expect(collect).not.toHaveBeenCalled()
    expect(addCard).not.toHaveBeenCalled()
  })

  it('does not re-collect a card the learner already holds', async () => {
    collected.add('accumulation function')
    await finish([[question('q1', 'Accumulation Function'), 'A']])

    expect(collect).not.toHaveBeenCalled()
    expect(readLastSession()?.masteryTransitions?.[0]?.collected).toBeUndefined()
  })

  it('back-fills a card learned before collection silently, with no ceremony', async () => {
    const forgotten: ConceptMasteryRecord = {
      user_id: '', exam_id: 'FM', concept_slug: 'Accumulation Function', state: 'forgotten',
      correct_count: 3, hard_correct_count: 0, incorrect_streak: 0,
      last_correct_at: '2020-01-01T00:00:00.000Z', last_attempted_at: '2020-01-01T00:00:00.000Z',
    }
    await finish([[question('q1', 'Accumulation Function'), 'A']], [forgotten])

    expect(collect).toHaveBeenCalledWith('Accumulation Function', { silent: true })
    expect(addCard).not.toHaveBeenCalled()
    expect(readLastSession()?.masteryTransitions?.[0]?.collected).toBeUndefined()
  })
})

describe('a missed question tried again', () => {
  const qs = [question('q1', 'Annuity'), question('q2', 'Perpetuity'), question('q3', 'Loan'), question('q4', 'Bond')]
  const responses = { q1: { chosen: 'A' }, q2: { chosen: 'B' }, q4: { chosen: 'A' } }

  it("is the Fix step's answered questions, right or wrong", () => {
    expect(mistakeReviews(qs, responses, {}, ['fix', 'fix', 'fix', 'review'])).toEqual([
      { question_id: 'q1', exam: 'Financial Mathematics', is_correct: true },
      { question_id: 'q2', exam: 'Financial Mathematics', is_correct: false },
    ])
  })

  it('is nothing for a quiz that is not a session', () => {
    expect(mistakeReviews(qs, responses, {}, null)).toEqual([])
  })

  it('is reported when the session is finished, so the Second Look sticker can count it', async () => {
    await finish([[qs[0]!, 'A'], [qs[3]!, 'A']], [], ['fix', 'review'])
    expect(trackMistakeReviewed).toHaveBeenCalledTimes(1)
    expect(trackMistakeReviewed).toHaveBeenCalledWith({ question_id: 'q1', exam: 'Financial Mathematics', is_correct: true })
  })
})

describe('a visitor\'s mastery is kept in the browser', () => {
  it('keeps the level a signed-out quiz reaches, and builds on it next time', async () => {
    await finish([[question('q1', 'Accumulation Function'), 'A']])
    const first = readLocalMastery(GUEST_MASTERY_ID)
    expect(first).toEqual([
      expect.objectContaining({ user_id: GUEST_MASTERY_ID, exam_id: 'FM', concept_slug: 'Accumulation Function', state: 'level1', correct_count: 1 }),
    ])

    await finish([[question('q2', 'Accumulation Function'), 'A']], first)
    expect(readLocalMastery(GUEST_MASTERY_ID)[0]).toMatchObject({ correct_count: 2 })
    // Nothing is kept under an account's id.
    expect(readLocalMastery('')).toEqual([])
  })
})

describe('what an answer counts for (lib/masteryCredit.ts, guest)', () => {
  const sideTagged = () => ({ ...question('q1', 'Accumulation Function'), wiki_link: ['Accumulation Function', 'Annuity'], credited: ['Accumulation Function'] })
  const byConcept = () => new Map(readLocalMastery(GUEST_MASTERY_ID).map(r => [r.concept_slug, r]))

  it('gives a full point to the concept a question credits and half to its other tags', async () => {
    await finish([[sideTagged(), 'A']])
    const records = byConcept()
    expect(records.get('Accumulation Function')).toMatchObject({ state: 'level1', points: 1 })
    expect(records.get('Annuity')).toMatchObject({ state: 'new', points: 0.5 })
    const outcomes = readLastSession()?.conceptOutcomes ?? []
    expect(outcomes.map(o => [o.conceptSlug, o.pointsBefore, o.pointsAfter])).toEqual([
      ['Accumulation Function', 0, 1],
      ['Annuity', 0, 0.5],
    ])
  })

  it('gives a full point to a concept the quiz practises', async () => {
    useQuizStore.setState({ search: '?topic=FM&practise=Annuity' })
    await finish([[sideTagged(), 'A']])
    expect(byConcept().get('Annuity')).toMatchObject({ state: 'level1', points: 1 })
    expect(readLastSession()?.practised).toEqual(['annuity'])
  })

  it('counts a question answered again, keeping one level a day', async () => {
    await finish([[question('q1', 'Accumulation Function'), 'A']])
    const first = readLocalMastery(GUEST_MASTERY_ID)
    await finish([[question('q1', 'Accumulation Function'), 'A']], first)
    expect(readLocalMastery(GUEST_MASTERY_ID)[0]).toMatchObject({ state: 'level1', correct_count: 2, points: 2 })
  })
})

describe('a partly right answer (lib/masteryCredit.ts, pointsEarned)', () => {
  const part = (label: string, points: number) => ({ label, points, stem: '', answer: 'A', options: [], explanation: '', type: 'multiple-choice' })
  // Eight marks in parts of 7 and 1 (or 4 and 4), tagged with a main concept and a side one.
  const written = (a: number, b: number) => ({
    ...question('w1', 'Annuity'), type: 'multi-part', points: a + b, answer: '',
    wiki_link: ['Annuity', 'Perpetuity'], credited: ['Annuity'], parts: [part('a', a), part('b', b)],
  }) as unknown as Question
  const aRight = JSON.stringify({ a: 'A', b: 'B' })
  const records = () => new Map(readLocalMastery(GUEST_MASTERY_ID).map(r => [r.concept_slug, r]))

  it('gives 7 of 8 a full point, and the level', async () => {
    await finish([[written(7, 1), aRight]])
    expect(records().get('Annuity')).toMatchObject({ state: 'level1', points: 1, incorrect_streak: 0 })
    expect(records().get('Perpetuity')).toMatchObject({ state: 'new', points: 0.5 })
    expect(readLastSession()?.conceptOutcomes?.map(o => [o.conceptSlug, o.pointsAfter, o.missed])).toEqual([
      ['Annuity', 1, false], ['Perpetuity', 0.5, false],
    ])
    // The question itself is still short of full marks.
    expect(readLastSession()?.correctCount).toBe(0)
  })

  it('gives 4 of 8 half a point', async () => {
    await finish([[written(4, 4), aRight]])
    expect(records().get('Annuity')).toMatchObject({ state: 'new', points: 0.5 })
  })

  it('gives 1 of 8 nothing: a miss', async () => {
    await finish([[written(1, 7), aRight]])
    expect(records().get('Annuity')).toMatchObject({ state: 'new', points: 0, incorrect_streak: 1 })
    expect(readLastSession()?.conceptOutcomes?.find(o => o.conceptSlug === 'Annuity')?.missed).toBe(true)
  })

  it('marks the concept a lettered part mainly tests on that part alone', async () => {
    const q = {
      ...written(4, 4), credited: ['Annuity', 'Perpetuity'], partMains: { a: 'Annuity', b: 'Perpetuity' },
    } as Question
    await finish([[q, aRight]])
    expect(records().get('Annuity')).toMatchObject({ state: 'level1', points: 1 })
    expect(records().get('Perpetuity')).toMatchObject({ state: 'new', points: 0, incorrect_streak: 1 })
  })
})

describe('a quiz in progress is kept for a reload', () => {
  it('is written as it is answered and cleared when it is left', () => {
    const qs = [question('q1', 'Concepts/Annuity'), question('q2', 'Concepts/Annuity')]
    useQuizStore.getState().startQuiz(qs, 'quiz', '?exam=FM')
    useQuizStore.getState().answerQuestion('q1', 'A')
    const saved = JSON.parse(store.get('actuarial_quiz_session_v1')!)
    expect(saved.responses.q1.chosen).toBe('A')
    expect(saved.search).toBe('?exam=FM')
    expect(JSON.parse(store.get('actuarial_quiz_questions_v1')!).map((q: Question) => q.id)).toEqual(['q1', 'q2'])
    useQuizStore.getState().leaveQuiz()
    expect(store.has('actuarial_quiz_session_v1')).toBe(false)
    expect(store.has('actuarial_quiz_questions_v1')).toBe(false)
  })
})

describe('perfectScoreTransitions (the pre-quiz Level up list)', () => {
  const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()
  const record = (concept_slug: string, state: ConceptMasteryRecord['state'], correct_count: number, last = yesterday): ConceptMasteryRecord => ({
    user_id: 'u', exam_id: 'FM', concept_slug, state, correct_count,
    incorrect_streak: 0, hard_correct_count: 0, last_correct_at: last, last_attempted_at: last,
  })

  it('lists every concept a perfect score would move, not only the New ones', () => {
    const qs = [question('q1', 'Duration'), question('q2', 'Immunization'), question('q3', 'Annuity'), question('q4', 'Bond')]
    const moves = perfectScoreTransitions(qs, [
      record('Immunization', 'level1', 1),
      record('Annuity', 'level2', 2),
      record('Bond', 'level3', 5),
    ])
    expect(moves.map(m => [m.conceptSlug, m.from, m.to])).toEqual([
      ['Duration', 'new', 'level1'],
      ['Immunization', 'level1', 'level2'],
      ['Annuity', 'level2', 'level3'],
    ])
  })

  it('leaves out a concept that has used today\'s advance', () => {
    const now = new Date().toISOString()
    expect(perfectScoreTransitions([question('q1', 'Duration')], [record('Duration', 'level1', 1, now)])).toEqual([])
  })

  it('promises a side tag a level only when the quiz practises it', () => {
    const qs = [{ ...question('q1', 'Duration'), wiki_link: ['Duration', 'Immunization'], credited: ['Duration'] }]
    const prior = [record('Duration', 'level3', 3), record('Immunization', 'level1', 1)]
    expect(perfectScoreTransitions(qs, prior)).toEqual([])
    expect(perfectScoreTransitions(qs, prior, new Set(['immunization'])).map(m => [m.conceptSlug, m.to])).toEqual([['Immunization', 'level2']])
  })

  it('gives every tested concept its points, a side tag\'s half point included', () => {
    const qs = [{ ...question('q1', 'Duration'), wiki_link: ['Duration', 'Immunization'], credited: ['Duration'] }]
    const prior = [record('Duration', 'level3', 3), record('Immunization', 'level1', 1)]
    const outcomes = perfectScoreOutcomes(qs, prior)
    expect(outcomes.map(o => [o.conceptSlug, o.to, o.pointsAfter - o.pointsBefore])).toEqual([
      ['Duration', 'level3', 0],
      ['Immunization', 'level1', 0.5],
    ])
  })
})

// Finishing signed in keeps the results in the browser before anything goes
// to the network, so the results screen never waits on it and a reload while
// the account is being written loses nothing. The mocked database here throws
// on every call: finishing must still succeed.
describe('completeQuiz signed in', () => {
  it('keeps the results before saving, and finishes when the database fails', async () => {
    const q = question('q1', 'Duration')
    useQuizStore.setState({
      steps: null,
      questions: [q],
      responses: { q1: { chosen: 'A', timeSpent: 1 } },
      mode: 'quiz',
      startedAt: new Date(),
      manualGrades: {},
    })
    await expect(useQuizStore.getState().completeQuiz('user-1', [])).resolves.toBeUndefined()
    expect(useQuizStore.getState().status).toBe('complete')
    const last = readLastSession()
    expect(last?.correctCount).toBe(1)
    expect(last?.masteryTransitions?.map(t => [t.conceptSlug, t.to])).toEqual([['Duration', 'level1']])
    // Not saved to the account yet: left for the retry.
    expect(last?.needsCloudSync).toBe(true)
    expect(last?.savedBy).toBe('user-1')
    // Let the failed background save settle; the kept results stay pending.
    await new Promise(r => setTimeout(r, 0))
    expect(readLastSession()?.needsCloudSync).toBe(true)
  })
})

// Today reads these to finish the day (lib/sessionDraw.ts, `rightToday`).
describe('a miss corrected with Try a similar one', () => {
  const [q1, q2, q3] = [question('q1', 'Duration'), question('q2', 'Duration'), question('q3', 'Duration')]

  it('is right for today once a similar question is got right, through a second miss too', async () => {
    useQuizStore.getState().startQuiz([q1], 'quiz')
    useQuizStore.getState().answerQuestion('q1', 'B')
    useQuizStore.getState().queueQuestion(q2)
    useQuizStore.getState().nextQuestion()
    useQuizStore.getState().answerQuestion('q2', 'B')
    useQuizStore.getState().queueQuestion(q3)
    useQuizStore.getState().nextQuestion()
    useQuizStore.getState().answerQuestion('q3', 'A')
    await useQuizStore.getState().completeQuiz(null, [])
    expect(appendTodayResults).toHaveBeenLastCalledWith([['q1', false], ['q2', false], ['q3', true], ['q2', true], ['q1', true]])
    // The score still counts both misses.
    expect(readLastSession()?.correctCount).toBe(1)
  })

  it('stays a miss when the similar question is missed as well', async () => {
    useQuizStore.getState().startQuiz([q1], 'quiz')
    useQuizStore.getState().answerQuestion('q1', 'B')
    useQuizStore.getState().queueQuestion(q2)
    useQuizStore.getState().nextQuestion()
    useQuizStore.getState().answerQuestion('q2', 'B')
    await useQuizStore.getState().completeQuiz(null, [])
    expect(appendTodayResults).toHaveBeenLastCalledWith([['q1', false], ['q2', false]])
  })
})

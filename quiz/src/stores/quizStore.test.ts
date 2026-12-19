import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'

// A concept's flashcard is collected the moment it first reaches Level 1 — no
// comprehension check (docs/flashcard-collection.md). The guest path of
// completeQuiz (userId = null) touches nothing but localStorage and the local
// stores, so we stub those and mock the DB / side-effect imports the module
// pulls in at load time.
vi.mock('@/lib/supabase', () => ({ supabase: {} }))
vi.mock('@/lib/dailyProgressStore', () => ({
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

import { useQuizStore, readLastSession, mistakeReviews, perfectScoreTransitions } from './quizStore'
import { GUEST_MASTERY_ID, readLocalMastery } from '@/lib/localMasteryStore'
import type { Question } from '@/lib/parser'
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
  it('moves only the concepts a question credits', async () => {
    const q = { ...question('q1', 'Accumulation Function'), wiki_link: ['Accumulation Function', 'Annuity'], credited: ['Accumulation Function'] }
    await finish([[q, 'A']])
    expect(readLocalMastery(GUEST_MASTERY_ID).map(r => r.concept_slug)).toEqual(['Accumulation Function'])
  })

  it('moves nothing on a question answered again inside the window', async () => {
    await finish([[question('q1', 'Accumulation Function'), 'A']])
    const first = readLocalMastery(GUEST_MASTERY_ID)
    await finish([[question('q1', 'Accumulation Function'), 'A']], first)
    expect(readLocalMastery(GUEST_MASTERY_ID)[0]).toMatchObject({ correct_count: 1 })
    // The quiz waiting to be synced carries when it was last answered before.
    expect(Object.keys(readLastSession()?.answeredBefore ?? {})).toEqual(['q1'])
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

  it('promises nothing on a question answered too recently, as the results will give nothing', () => {
    const old = new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString()
    const prior = [record('Immunization', 'level1', 1, old)]
    const qs = [question('q1', 'Immunization')]
    // Answered an hour ago: not fresh, no level.
    const recent = new Map([['q1', new Date(Date.now() - 60 * 60 * 1000).toISOString()]])
    expect(perfectScoreTransitions(qs, prior, recent)).toEqual([])
    // Answered four days ago: fresh at Level 1 (3 days).
    expect(perfectScoreTransitions(qs, prior, new Map([['q1', old]])).map(m => m.to)).toEqual(['level2'])
  })
})

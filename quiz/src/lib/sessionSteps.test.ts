import { describe, expect, it } from 'vitest'
import { fixCue, isFixAttempt, isFixQuiz, leavesFixStep, orderBySteps, sessionQuizSteps, stepsFromStored } from './sessionSteps'

const cover = [
  { id: 'r1', wiki_link: ['Concepts/Variance'] },
  { id: 'l1', wiki_link: ['Concepts/Bayes+Theorem'] },
  { id: 'r2', wiki_link: ['Concepts/Covariance'] },
]

describe('sessionQuizSteps', () => {
  it('orders Fix, Learn, Review and names each question\'s step', () => {
    const { ids, steps } = sessionQuizSteps(['f1', 'f2'], cover, ['Bayes Theorem'])
    expect(ids).toEqual(['f1', 'f2', 'l1', 'r1', 'r2'])
    expect(steps).toEqual({ f1: 'fix', f2: 'fix', l1: 'learn', r1: 'review', r2: 'review' })
  })

  it('keeps a question in the first step that claims it', () => {
    const { ids, steps } = sessionQuizSteps(['l1'], cover, ['bayes theorem'])
    expect(steps.l1).toBe('fix')
    expect(ids).toEqual(['l1', 'r1', 'r2'])
  })

  it('reads a question as Learn only when its answer would move a Learn concept', () => {
    const mentions = [{ id: 'm1', wiki_link: ['Concepts/Annuity', 'Concepts/Bayes+Theorem'], credited: ['Concepts/Annuity'] }]
    expect(sessionQuizSteps([], mentions, ['Bayes Theorem']).steps).toEqual({ m1: 'review' })
  })
})

describe('orderBySteps', () => {
  const steps = { f1: 'fix', l1: 'learn', r1: 'review', r2: 'review' } as const

  it('puts a shuffled draw in step order, keeping the draw\'s order inside a step', () => {
    const drawn = [{ id: 'r2' }, { id: 'l1' }, { id: 'r1' }, { id: 'f1' }]
    const out = orderBySteps(drawn, { ...steps })
    expect(out?.questions.map(q => q.id)).toEqual(['f1', 'l1', 'r2', 'r1'])
    expect(out?.steps).toEqual(['fix', 'learn', 'review', 'review'])
  })

  it('applies only when the map names exactly these questions', () => {
    expect(orderBySteps([{ id: 'f1' }], { ...steps })).toBeNull()
    expect(orderBySteps([{ id: 'f1' }, { id: 'l1' }, { id: 'r1' }, { id: 'zz' }], { ...steps })).toBeNull()
    expect(orderBySteps([{ id: 'f1' }], null)).toBeNull()
    expect(orderBySteps([], {})).toBeNull()
  })
})

describe('stepsFromStored', () => {
  it('reads a stored map and refuses anything else', () => {
    expect(stepsFromStored('{"a":"fix","b":"review"}')).toEqual({ a: 'fix', b: 'review' })
    expect(stepsFromStored(null)).toBeNull()
    expect(stepsFromStored('nope')).toBeNull()
    expect(stepsFromStored('{}')).toBeNull()
    expect(stepsFromStored('{"a":"later"}')).toBeNull()
    expect(stepsFromStored('["fix"]')).toBeNull()
  })
})

describe('isFixAttempt', () => {
  const none = new URLSearchParams()
  it('is the Fix mistakes step of today\'s session', () => {
    expect(isFixAttempt(['fix', 'learn', 'review'], 0, none)).toBe(true)
    expect(isFixAttempt(['fix', 'learn', 'review'], 1, none)).toBe(false)
    expect(isFixAttempt(null, 0, none)).toBe(false)
  })
  it('is every question of a quiz launched as a fix', () => {
    const fix = new URLSearchParams('selection=stored&fix=1')
    expect(isFixAttempt(null, 3, fix)).toBe(true)
    expect(isFixAttempt(['learn'], 0, fix)).toBe(true)
  })
})

describe('the fix cues', () => {
  it('knows a quiz of fixes', () => {
    expect(isFixQuiz(['fix', 'review'], new URLSearchParams())).toBe(true)
    expect(isFixQuiz(['learn'], new URLSearchParams())).toBe(false)
    expect(isFixQuiz(null, new URLSearchParams('fix=1'))).toBe(true)
  })
  it('crosses out twice a question missed more than once before', () => {
    expect(fixCue(undefined)).toBe('fix')
    expect(fixCue({ attempt_count: 1, correct_count: 0 })).toBe('fix')
    expect(fixCue({ attempt_count: 3, correct_count: 1 })).toBe('fixAgain')
  })
  it('finishes the step on its last question, before the next step', () => {
    const steps = ['fix', 'fix', 'learn', 'review'] as const
    expect(leavesFixStep(steps, 0)).toBe(false)
    expect(leavesFixStep(steps, 1)).toBe(true)
    expect(leavesFixStep(steps, 2)).toBe(false)
    expect(leavesFixStep(['fix'], 0)).toBe(false)
    expect(leavesFixStep(null, 0)).toBe(false)
  })
})

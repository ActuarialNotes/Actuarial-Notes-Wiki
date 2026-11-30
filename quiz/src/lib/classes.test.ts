import { describe, expect, it } from 'vitest'
import {
  CHECK_SECONDS,
  classParts,
  classesForExam,
  conceptSegments,
  elapsedAfterCheck,
  elapsedAt,
  livePosition,
  pickCheck,
  planClass,
  questionConcepts,
  stepAt,
  type ClassClip,
} from './classes'
import { CLASS_BRIDGES, podcastClipKey } from './podcast'
import type { Question } from './parser'
import type { ExamObjective } from './examPage'

const clip = (d: number): ClassClip => ({ d, h: 'h' })
function clipsFor(concepts: Record<string, { brief?: number; example?: number; refresher?: number }>, bridges = true) {
  const out: Record<string, ClassClip> = {}
  if (bridges) for (const id of Object.keys(CLASS_BRIDGES)) out[podcastClipKey('bridge', id)] = clip(2)
  for (const [name, c] of Object.entries(concepts)) {
    if (c.brief) out[podcastClipKey('brief', name)] = clip(c.brief)
    if (c.example) out[podcastClipKey('example', name)] = clip(c.example)
    if (c.refresher) out[podcastClipKey('refresher', name)] = clip(c.refresher)
  }
  return out
}

function q(id: string, concept: string, difficulty: Question['difficulty'] = 'easy', extra: Partial<Question> = {}): Question {
  return {
    id, exam: 'Exam 5', topic: 't', learning_objective: 'o', difficulty, type: 'multiple-choice',
    wiki_link: [`Concepts/${concept.replace(/ /g, '+')}`], answer: 'A', explanation: '', points: 1, stem: 's',
    options: [{ key: 'A', text: 'a' }, { key: 'B', text: 'b' }], ...extra,
  } as Question
}

describe('the classes of an exam page', () => {
  it('one per objective with concepts, each concept once, ids unique', () => {
    const pill = (name: string) => ({ name, ref: { kind: 'concept', name } }) as ExamObjective['concepts'][number]
    const obj = (name: string, names: string[]): ExamObjective => ({ name, weight: null, part: null, lines: [], concepts: names.map(pill) })
    const classes = classesForExam([obj('Ratemaking', ['A', 'B', 'A']), obj('Empty', []), obj('Ratemaking', ['C'])])
    expect(classes.map(c => c.id)).toEqual(['ratemaking', 'ratemaking-2'])
    expect(classes[0].concepts).toEqual(['A', 'B'])
  })
})

describe('the running order', () => {
  const clips = clipsFor({ 'Pure Premium': { brief: 60, example: 40, refresher: 10 }, 'Loss Ratio': { brief: 50, refresher: 8 }, Unrecorded: {} })
  const plan = planClass({ concepts: ['Pure Premium', 'Loss Ratio', 'Unrecorded'], clips, checks: { 'Pure Premium': 'q1', 'Loss Ratio': null } })

  it('welcome, brief, example, check; then the recap and close', () => {
    expect(plan.steps.map(s => s.key)).toEqual([
      'bridge/class-welcome',
      'brief/pure-premium', 'bridge/class-example', 'example/pure-premium', 'bridge/class-your-turn',
      'brief/loss-ratio',
      'bridge/class-recap', 'refresher/pure-premium', 'refresher/loss-ratio',
      'bridge/class-close',
    ])
    expect(plan.unread).toEqual(['Unrecorded'])
    expect(plan.concepts).toEqual(['Pure Premium', 'Loss Ratio'])
    expect(plan.stops).toEqual([{ concept: 'Pure Premium', at: 2 + 60 + 2 + 40 + 2, questionId: 'q1', replayStep: 3 }])
    expect(plan.liveSeconds).toBe(plan.trackSeconds + CHECK_SECONDS)
  })

  it('leaves out what is not recorded, and teaches nothing with no brief', () => {
    const bare = planClass({ concepts: ['X'], clips: clipsFor({ X: { brief: 30 } }, false), checks: {} })
    expect(bare.steps.map(s => s.key)).toEqual(['brief/x'])
    expect(planClass({ concepts: ['Y'], clips: {}, checks: {} }).steps).toEqual([])
  })

  it('a stale recording is not played', () => {
    const p = planClass({ concepts: ['Loss Ratio'], clips, checks: {}, isCurrent: k => k !== 'brief/loss-ratio' })
    expect(p.concepts).toEqual([])
  })
})

describe('the room\'s clock', () => {
  const clips = clipsFor({ A: { brief: 100 }, B: { brief: 100 } }, false)
  const plan = planClass({ concepts: ['A', 'B'], clips, checks: { A: 'qa', B: 'qb' } })
  // Track: A 0–100 (stop at 100), B 100–200 (stop at 200).

  it('plays, holds at a check for its window, then plays on', () => {
    expect(livePosition(plan, 50)).toEqual({ track: 50, check: null, checkLeft: 0, over: false })
    expect(livePosition(plan, 110)).toEqual({ track: 100, check: 0, checkLeft: 20, over: false })
    expect(livePosition(plan, 140)).toMatchObject({ track: 110, check: null })
    expect(livePosition(plan, 235)).toMatchObject({ track: 200, check: 1 })
    expect(livePosition(plan, 400)).toMatchObject({ track: 200, over: true })
  })

  it('maps a track time back onto the clock, and past a check', () => {
    expect(elapsedAt(plan, 50)).toBe(50)
    expect(elapsedAt(plan, 100)).toBe(100)
    expect(elapsedAt(plan, 150)).toBe(180)
    expect(elapsedAfterCheck(plan, 0)).toBe(130)
    expect(livePosition(plan, elapsedAfterCheck(plan, 0))).toMatchObject({ track: 100, check: null })
  })

  it('cuts the bar into a segment per concept, its check included', () => {
    expect(conceptSegments(plan)).toEqual([{ concept: 'A', start: 0, end: 130 }, { concept: 'B', start: 130, end: 260 }])
    expect(stepAt(plan.steps, 150)).toBe(1)
  })
})

describe('parts', () => {
  it('cuts a long objective at a concept, and folds a short tail into the part before', () => {
    const many = Object.fromEntries(Array.from({ length: 12 }, (_, i) => [`C${i}`, { brief: 200 }]))
    const { parts } = classParts(Object.keys(many), clipsFor(many, false))
    expect(parts.length).toBeGreaterThan(1)
    expect(parts.flat()).toEqual(Object.keys(many))
    const { parts: two } = classParts(['A', 'B'], clipsFor({ A: { brief: 1000 }, B: { brief: 60 } }, false), undefined, 1100)
    expect(two).toEqual([['A', 'B']])
  })
})

describe('the check', () => {
  it('reads a question\'s concepts off its links', () => {
    expect(questionConcepts({ wiki_link: ['Concepts/Pure+Premium'] })).toEqual(['Pure Premium'])
  })

  it('easy before medium, never hard, never a written answer, the same for everyone in a sitting', () => {
    const bank = [
      q('m1', 'Pure Premium', 'medium'),
      q('h1', 'Pure Premium', 'hard'),
      q('e1', 'Pure Premium'),
      q('e2', 'Pure Premium'),
      q('w1', 'Pure Premium', 'easy', { type: 'multi-part', options: [] }),
      q('o1', 'Loss Ratio'),
    ]
    const picked = pickCheck('Pure Premium', bank, 'sitting-1')!
    expect(['e1', 'e2']).toContain(picked.id)
    expect(pickCheck('Pure Premium', bank, 'sitting-1')!.id).toBe(picked.id)
    expect(pickCheck('Pure Premium', [q('m1', 'Pure Premium', 'medium'), q('h1', 'Pure Premium', 'hard')], 's')!.id).toBe('m1')
    expect(pickCheck('Severity', bank, 's')).toBeNull()
  })
})

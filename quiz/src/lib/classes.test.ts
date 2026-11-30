import { describe, expect, it } from 'vitest'
import {
  CHECK_SECONDS,
  FINISH,
  VOTE_SECONDS,
  classObjectives,
  classPath,
  conceptSegments,
  elapsedAfterCheck,
  elapsedAt,
  livePosition,
  pickCheck,
  planExamClass,
  questionConcepts,
  stepAt,
  stopElapsed,
  tallyVotes,
  voteOptions,
  voteWinner,
  type ClassClip,
  type ClassObjective,
  type PathItem,
  trackLayout,
  trackKey,
  audioAt,
  VOTE_TAIL_SECONDS,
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

describe('the class of an exam', () => {
  const pill = (name: string) => ({ name, ref: { kind: 'concept', name } }) as ExamObjective['concepts'][number]
  const obj = (name: string, names: string[]): ExamObjective => ({ name, weight: null, part: null, lines: [], concepts: names.map(pill) })

  it('teaches every recorded concept once, under the first objective that names it', () => {
    const clips = clipsFor({ A: { brief: 10 }, B: { brief: 10 }, C: { brief: 10 } })
    const { objectives, unread } = classObjectives([obj('One', ['A', 'B', 'A', 'X']), obj('Empty', ['Y']), obj('Two', ['B', 'C'])], clips)
    expect(objectives).toEqual([{ name: 'One', concepts: ['A', 'B'] }, { name: 'Two', concepts: ['C'] }])
    expect(unread).toEqual(['X', 'Y'])
  })

  it('is at one address per exam', () => {
    expect(classPath('Exam 5 (CAS)')).toBe('/class/Exam+5+(CAS)')
  })
})

describe('the vote', () => {
  const objectives: ClassObjective[] = [
    { name: 'One', concepts: ['A1', 'A2', 'A3'] },
    { name: 'Two', concepts: ['B1', 'B2'] },
    { name: 'Three', concepts: ['C1'] },
    { name: 'Four', concepts: ['D1'] },
    { name: 'Five', concepts: ['E1'] },
  ]

  it('starts by offering the first concept of each objective, and no Finish', () => {
    expect(voteOptions(objectives, []).map(o => o.id)).toEqual(['A1', 'B1', 'C1', 'D1'])
  })

  it('then the next in the objective, the next of the objectives after it, and Finish', () => {
    const o = voteOptions(objectives, ['B1'])
    expect(o.map(x => x.id)).toEqual(['B2', 'C1', 'D1', FINISH])
    expect(o[0]).toMatchObject({ kind: 'next', objective: 'Two' })
    // Around to the first objective, past ones that are done.
    expect(voteOptions(objectives, ['E1', 'A1', 'A2', 'A3']).map(x => x.id)).toEqual(['B1', 'C1', 'D1', FINISH])
  })

  it('offers nothing once everything is taught', () => {
    expect(voteOptions([{ name: 'One', concepts: ['A'] }], ['A'])).toEqual([])
  })

  it('most votes wins, a tie or no votes going to the first listed', () => {
    const options = voteOptions(objectives, ['A1'])
    const t = tallyVotes([{ from: 'x', id: 'B1' }, { from: 'y', id: 'C1' }, { from: 'x', id: 'C1' }])
    expect(t).toEqual({ total: 2, byId: { C1: 2 } })
    expect(voteWinner(options, t.byId)!.id).toBe('C1')
    expect(voteWinner(options, { B1: 1, C1: 1 })!.id).toBe('B1')
    expect(voteWinner(options, {})!.id).toBe('A2')
  })
})

describe('the running order', () => {
  const clips = clipsFor({ 'Pure Premium': { brief: 60, example: 40, refresher: 10 }, 'Loss Ratio': { brief: 50, refresher: 8 } })
  const objectives: ClassObjective[] = [{ name: 'Ratemaking', concepts: ['Pure Premium', 'Loss Ratio'] }]
  const checks = { 'Pure Premium': 'q1', 'Loss Ratio': null }

  it('opens on the welcome and a vote on where to start', () => {
    const plan = planExamClass({ objectives, path: [], clips, checks })
    expect(plan.steps.map(s => s.key)).toEqual(['bridge/class-welcome'])
    expect(plan.stops).toMatchObject([{ kind: 'vote', round: 0, at: 2, seconds: VOTE_SECONDS }])
    expect(plan.finished).toBe(false)
  })

  it('brief, example, check and a vote for each chosen concept; then the recap and close', () => {
    const path: PathItem[] = [{ c: 'Pure Premium', w: 5 }, { c: 'Loss Ratio', w: 20 }]
    const plan = planExamClass({ objectives, path, clips, checks })
    expect(plan.steps.map(s => s.key)).toEqual([
      'bridge/class-welcome',
      'brief/pure-premium', 'bridge/class-example', 'example/pure-premium', 'bridge/class-your-turn',
      'bridge/class-vote',
      'brief/loss-ratio',
      'bridge/class-recap', 'refresher/pure-premium', 'refresher/loss-ratio',
      'bridge/class-close',
    ])
    expect(plan.stops.map(s => [s.kind, s.seconds])).toEqual([['vote', 5], ['check', CHECK_SECONDS], ['vote', 20]])
    expect(plan.stops[1]).toMatchObject({ concept: 'Pure Premium', questionId: 'q1', replayStep: 3 })
    // Nothing left to choose after Loss Ratio: the class finishes on its own.
    expect(plan.finished).toBe(true)
    expect(plan.liveSeconds).toBe(plan.trackSeconds + 5 + CHECK_SECONDS + 20)
  })

  it('finishes when the room chooses to', () => {
    const plan = planExamClass({ objectives, path: [{ c: 'Pure Premium', w: 3 }, { c: null, w: 4 }], clips, checks })
    expect(plan.finished).toBe(true)
    expect(plan.concepts).toEqual(['Pure Premium'])
    expect(plan.steps.map(s => s.key).slice(-1)).toEqual(['bridge/class-close'])
  })

  it('a longer path plans the same class up to where the shorter one ended', () => {
    const short = planExamClass({ objectives, path: [{ c: 'Pure Premium', w: 5 }], clips, checks })
    const long = planExamClass({ objectives, path: [{ c: 'Pure Premium', w: 5 }, { c: 'Loss Ratio', w: 8 }], clips, checks })
    expect(long.steps.slice(0, short.steps.length)).toEqual(short.steps)
    expect(long.stops.slice(0, -1)).toEqual(short.stops.slice(0, -1))
    expect(long.stops[short.stops.length - 1]).toMatchObject({ kind: 'vote', at: short.stops[short.stops.length - 1].at, seconds: 8 })
  })

  it('stops at a choice the vote did not offer, and teaches nothing unrecorded', () => {
    const plan = planExamClass({ objectives, path: [{ c: 'Severity', w: 3 }], clips, checks })
    expect(plan.path).toEqual([])
    expect(plan.concepts).toEqual([])
    expect(planExamClass({ objectives: [{ name: 'X', concepts: ['Y'] }], path: [], clips: {}, checks: {} }).steps).toEqual([])
  })
})

describe('the room\'s clock', () => {
  const clips = clipsFor({ A: { brief: 100 }, B: { brief: 100 } }, false)
  const objectives: ClassObjective[] = [{ name: 'O', concepts: ['A', 'B'] }]
  const path: PathItem[] = [{ c: 'A', w: 10 }, { c: 'B', w: 4 }]
  const plan = planExamClass({ objectives, path, clips, checks: { A: 'qa', B: 'qb' } })
  // Vote 0–10; A 10–110, check 110–140, vote 140–144; B 144–244, check 244–274.

  it('holds at a vote and a check for their windows, and plays between', () => {
    expect(livePosition(plan, 5)).toMatchObject({ track: 0, check: 0, checkLeft: 5 })
    expect(livePosition(plan, 60)).toEqual({ track: 50, check: null, checkLeft: 0, over: false, waiting: false })
    expect(livePosition(plan, 120)).toMatchObject({ track: 100, check: 1, checkLeft: 20 })
    expect(livePosition(plan, 142)).toMatchObject({ track: 100, check: 2 })
    expect(livePosition(plan, 150)).toMatchObject({ track: 106, check: null })
    expect(livePosition(plan, 500)).toMatchObject({ track: 200, over: true })
  })

  it('holds at an open vote past its window until the room decides', () => {
    const open = planExamClass({ objectives, path: path.slice(0, 1), clips, checks: { A: 'qa' } })
    expect(livePosition(open, 150)).toMatchObject({ check: 2, checkLeft: 10, waiting: false })
    expect(livePosition(open, 400)).toMatchObject({ track: 100, check: 2, checkLeft: 0, waiting: true, over: false })
  })

  it('maps track times and stops onto the clock', () => {
    expect(elapsedAt(plan, 50)).toBe(60)
    expect(elapsedAt(plan, 100)).toBe(144)
    expect(stopElapsed(plan, 1)).toBe(110)
    expect(elapsedAfterCheck(plan, 1)).toBe(140)
    expect(livePosition(plan, elapsedAfterCheck(plan, 2))).toMatchObject({ track: 100, check: null })
  })

  it('cuts the bar into a segment per concept, its check included', () => {
    expect(conceptSegments(plan)).toEqual([
      { concept: 'A', start: 10, end: 140, check: 1 },
      { concept: 'B', start: 144, end: 274, check: 3 },
    ])
    expect(stepAt(plan.steps, 150)).toBe(1)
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

describe('the class as audio', () => {
  const objectives: ClassObjective[] = [{ name: 'One', concepts: ['A', 'B'] }]
  const clips = clipsFor({ A: { brief: 30 }, B: { brief: 30 } })
  const checks = { A: 'q1' }

  it('holds every stop as silence where it falls, then a tail while a vote is open', () => {
    const plan = planExamClass({ objectives, path: [{ c: 'A', w: 4 }], clips, checks })
    const layout = trackLayout(plan)
    const seconds = layout.reduce((n, p) => n + (p.kind === 'clip' ? plan.steps[p.step].seconds : p.seconds), 0)
    // Without the tail, the audio is exactly the class's clock.
    expect(seconds - VOTE_TAIL_SECONDS).toBeCloseTo(plan.liveSeconds, 6)
    expect(layout[layout.length - 1]).toEqual({ kind: 'silence', seconds: VOTE_TAIL_SECONDS })
    // Each stop's silence starts where its clock does.
    let t = 0
    const silences: number[] = []
    for (const p of layout) {
      if (p.kind === 'silence') silences.push(t)
      t += p.kind === 'clip' ? plan.steps[p.step].seconds : p.seconds
    }
    expect(silences.slice(0, plan.stops.length)).toEqual(plan.stops.map((_, i) => stopElapsed(plan, i)))
  })

  it('maps a moment of the track to the audio, and has no tail once finished', () => {
    const plan = planExamClass({ objectives, path: [{ c: 'A', w: 4 }, { c: null, w: 2 }], clips, checks })
    expect(plan.finished).toBe(true)
    expect(trackLayout(plan).some(p => p.kind === 'silence' && p.seconds === VOTE_TAIL_SECONDS)).toBe(false)
    const brief = plan.steps.find(s => s.kind === 'brief')!
    expect(audioAt(plan, brief.start + 5)).toBe(elapsedAt(plan, brief.start) + 5)
    expect(trackKey(plan)).not.toBe(trackKey(planExamClass({ objectives, path: [{ c: 'A', w: 9 }, { c: null, w: 2 }], clips, checks })))
  })

  it('says a formula is worth writing down after the brief, only where the page has one', () => {
    const plain = planExamClass({ objectives, path: [{ c: 'A', w: 4 }], clips, checks })
    const noted = planExamClass({ objectives, path: [{ c: 'A', w: 4 }], clips, checks, formulas: { A: true } })
    expect(plain.steps.some(s => s.name === 'class-write-down')).toBe(false)
    const i = noted.steps.findIndex(s => s.name === 'class-write-down')
    expect(noted.steps[i - 1]).toMatchObject({ kind: 'brief', name: 'A' })
  })
})

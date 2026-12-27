import { describe, expect, it } from 'vitest'
import { createRng } from './distributionMath'
import { SPRINT_SKILLS } from '@/data/sprintSkills'
import {
  answerSprint, bestLine, chosenSkills, clockText, isAutomatic, nextCalculation, skillSeconds, slowestFirst,
  startSprint, toggleSkill, typedAnswer, typeKey, untimedDone, withAnswer, withSprint, type Sprint,
} from './sprint'
import { emptySprintRecord, sprintsFromStored, type SkillTimes } from './sprintStore'

const FM = SPRINT_SKILLS.FM!
const times = (right: number[], recent = right.map(() => true)): SkillTimes => ({ right, recent })

function play(sprint: Sprint, right: boolean): Sprint {
  return answerSprint(sprint, right ? sprint.calculation.answer : -1)
}

describe('a skill’s time', () => {
  it('is the middle of its last five right answers', () => {
    expect(skillSeconds(undefined)).toBeNull()
    expect(skillSeconds(times([9, 2, 4]))).toBe(4)
    expect(skillSeconds(times([2, 4]))).toBe(3)
    let t: SkillTimes | undefined
    for (const s of [20, 3, 3, 3, 3, 3]) t = withAnswer(t, true, s)
    expect(t!.right).toEqual([3, 3, 3, 3, 3])
  })

  it('a miss counts against the mark and leaves the time alone', () => {
    const t = withAnswer(times([3, 3, 3, 3, 3]), false, 1)
    expect(skillSeconds(t)).toBe(3)
    expect(isAutomatic(t)).toBe(false)
  })

  it('automatic is five right in a row at five seconds or less', () => {
    expect(isAutomatic(times([5, 5, 5, 5, 5]))).toBe(true)
    expect(isAutomatic(times([5.1, 5.1, 5.1, 5.1, 5.1]))).toBe(false)
    expect(isAutomatic(times([2, 2, 2, 2]))).toBe(false)
  })

  it('lists the slowest first and the untried last', () => {
    const order = slowestFirst([{ id: 'a' }, { id: 'b' }, { id: 'c' }], { a: times([2]), c: times([9]) })
    expect(order.map(s => s.id)).toEqual(['c', 'a', 'b'])
  })
})

describe('the skills that are on', () => {
  it('are those learned until the reader chooses', () => {
    const learned = new Set(['Perpetuity', 'Coupon'])
    expect(chosenSkills(FM, null, c => learned.has(c)).map(s => s.concept)).toEqual(['Perpetuity', 'Coupon'])
    expect(chosenSkills(FM, [FM[0]!.id, FM[1]!.id], () => true)).toHaveLength(2)
  })

  it('are all of them when too few are left to alternate', () => {
    expect(chosenSkills(FM, null, () => false)).toHaveLength(FM.length)
    expect(chosenSkills(FM, ['gone', FM[0]!.id], () => false)).toHaveLength(FM.length)
  })

  it('never go below two', () => {
    expect(toggleSkill(['a', 'b'], 'a')).toEqual(['a', 'b'])
    expect(toggleSkill(['a', 'b', 'c'], 'a')).toEqual(['b', 'c'])
    expect(toggleSkill(['a', 'b'], 'c')).toEqual(['a', 'b', 'c'])
  })
})

describe('the draw', () => {
  it('never asks one skill twice running, even straight after a miss', () => {
    const rng = createRng(7)
    let s = startSprint(FM.slice(0, 2), true, {}, rng)
    for (let i = 0; i < 300; i++) {
      const before = s.skill.id
      s = nextCalculation(play(s, i % 3 !== 0), {}, rng)
      expect(s.skill.id).not.toBe(before)
    }
  })

  it('brings a missed skill back by the third answer after it', () => {
    for (let seed = 1; seed <= 100; seed++) {
      const rng = createRng(seed)
      let s = startSprint(FM, true, {}, rng)
      const missed = s.skill.id
      s = nextCalculation(play(s, false), {}, rng)
      const seen: string[] = []
      for (let i = 0; i < 3; i++) {
        seen.push(s.skill.id)
        s = nextCalculation(play(s, true), {}, rng)
      }
      expect(seen).toContain(missed)
      expect(s.due).toEqual([])
    }
  })

  it('asks a skill that isn’t automatic about three times as often', () => {
    const rng = createRng(3)
    const quick = Object.fromEntries(FM.slice(0, 4).map(s => [s.id, times([2, 2, 2, 2, 2])]))
    const n = { quick: 0, slow: 0 }
    let s = startSprint(FM, true, quick, rng)
    for (let i = 0; i < 6000; i++) {
      n[quick[s.skill.id] ? 'quick' : 'slow']++
      s = nextCalculation(play(s, true), quick, rng)
    }
    expect(n.slow / n.quick).toBeGreaterThan(2)
    expect(n.slow / n.quick).toBeLessThan(3.2)
  })
})

describe('typing', () => {
  it('takes digits, one point and delete', () => {
    expect([...'1.2.5x'].reduce(typeKey, '')).toBe('1.25')
    expect(typeKey('12', '⌫')).toBe('1')
    expect(typeKey('12345678', '9')).toBe('12345678')
  })

  it('reads .35 and 0.350 alike, and nothing in an empty answer', () => {
    expect(typedAnswer('.35')).toBe(typedAnswer('0.350'))
    expect(typedAnswer('')).toBeNull()
    expect(typedAnswer('.')).toBeNull()
  })
})

describe('the end', () => {
  const run = (clock: boolean, marks: boolean[]) => {
    const rng = createRng(1)
    let s = startSprint(FM, clock, {}, rng)
    for (const m of marks) s = nextCalculation(play(s, m), {}, rng)
    return s
  }

  it('a sprint with no clock is fifteen calculations', () => {
    expect(untimedDone(run(false, Array(14).fill(true)))).toBe(false)
    expect(untimedDone(run(false, Array(15).fill(true)))).toBe(true)
    expect(untimedDone(run(true, Array(40).fill(true)))).toBe(false)
  })

  it('keeps the best of the timed sprints only', () => {
    const record = withSprint(emptySprintRecord(), run(true, [true, true, false]), '2026-12-25T10:00:00Z')
    expect(record.best).toBe(2)
    expect(withSprint(record, run(false, Array(15).fill(true)), '2026-12-25T10:05:00Z').best).toBe(2)
    expect(withSprint(record, run(true, []), '2026-12-25T10:05:00Z')).toBe(record)
  })

  it('says how it compares', () => {
    expect(bestLine(run(true, [true, true]), null)).toBeNull()
    expect(bestLine(run(true, [true, true]), 1)).toBe('Your best yet. It was 1.')
    expect(bestLine(run(true, [true, true]), 2)).toBe('Your best is 2.')
    expect(bestLine(run(false, [true, true]), 1)).toBeNull()
  })

  it('counts down to zero', () => {
    expect([90, 59.2, 0.1, 0, -1].map(clockText)).toEqual(['1:30', '1:00', '0:01', '0:00', '0:00'])
  })
})

describe('what the browser keeps', () => {
  it('reads back what was written', () => {
    const record = { ...emptySprintRecord(), skills: ['a'], clock: false, best: 9, runs: [{ at: '2026-12-25T10:00:00.000Z', marks: [true, false], clock: true }], times: { a: times([3.1]) } }
    expect(sprintsFromStored(JSON.stringify({ FM: record }))).toEqual({ FM: record })
  })

  it('drops anything malformed', () => {
    expect(sprintsFromStored('{')).toEqual({})
    expect(sprintsFromStored('[]')).toEqual({})
    const bad = { FM: { skills: 'x', clock: 1, best: -3, runs: [{ at: 'no', marks: [true], clock: true }, null, { at: '2026-12-25', marks: [], clock: true }], times: { a: { recent: [1], right: [] }, b: null } } }
    expect(sprintsFromStored(JSON.stringify(bad))).toEqual({ FM: emptySprintRecord() })
  })
})

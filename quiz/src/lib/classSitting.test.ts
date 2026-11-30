import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  HOLD_PICK_SECONDS,
  LINGER_SECONDS,
  REPLAY_TAIL,
  AGAIN_LEAD,
  CARRY_ON_LEAD,
  clarifyParts,
  closeHold,
  handsNeeded,
  handsStop,
  handsUp,
  heldClock,
  holdAt,
  interludeAfterCheck,
  openHold,
  parseHolds,
  quickReplies,
  replayAt,
  resumeSitting,
  sittingState,
  tallyReactions,
  unattendedPath,
  type Hold,
} from './classSitting'
import { livePosition, planExamClass, type ClassClip, type ClassObjective, type ClassStep, type PathItem } from './classes'
import { CLASS_BRIDGES, podcastClipKey } from './podcast'
import { clipPieces, readAlong } from './podcastReadAlong'

const clip = (d: number): ClassClip => ({ d, h: 'h' })
const objectives: ClassObjective[] = [{ name: 'One', concepts: ['A', 'B', 'C'] }]
const clips: Record<string, ClassClip> = {}
for (const id of Object.keys(CLASS_BRIDGES)) clips[podcastClipKey('bridge', id)] = clip(2)
for (const c of ['A', 'B', 'C']) clips[podcastClipKey('brief', c)] = clip(30)
const planFor = (path: readonly PathItem[]) => planExamClass({ objectives, path, clips, checks: {} })
const hold = (at: number, w: number | null): Hold => ({ ...openHold(at), w })

describe('a class with nobody in it', () => {
  it('lingers ten minutes after the last reader leaves, then pauses', () => {
    expect(sittingState(null, 5)).toBe('live')
    expect(sittingState(1000, 1000 + 60_000)).toBe('lingering')
    expect(sittingState(1000, 1000 + LINGER_SECONDS * 1000)).toBe('paused')
  })

  it('votes for the first option while nobody is voting', () => {
    const path = unattendedPath(planFor, [], 3600)
    expect(path.map(p => p.c)).toEqual(['A', 'B', 'C'])
    expect(planFor(path).finished).toBe(true)
    expect(unattendedPath(planFor, [], 30).map(p => p.c)).toEqual(['A'])
    expect(unattendedPath(planFor, [{ c: 'B', w: 5 }], 3600)[0].c).toBe('B')
  })

  it('picks a lingering class up where it would be, its clock running on', () => {
    const start = 0
    const r = resumeSitting({ start, path: [], holds: [], lastSeen: 50_000 }, 100_000, planFor)!
    expect(r.state).toBe('lingering')
    expect(r.holds).toEqual([])
    // 100 s in with no votes: A (2 s welcome, 20 s vote, 30 s brief), then B (2 s, 20 s vote) chosen.
    expect(r.path.map(p => p.c)).toEqual(['A', 'B'])
  })

  it('pauses ten minutes after the last reader left, and resumes there', () => {
    // Long briefs, so the class is still going ten minutes after everyone left.
    const long: Record<string, ClassClip> = { ...clips }
    for (const c of ['A', 'B', 'C']) long[podcastClipKey('brief', c)] = clip(1000)
    const longPlan = (path: readonly PathItem[]) => planExamClass({ objectives, path, clips: long, checks: {} })
    const lastSeen = 10_000
    const now = lastSeen + LINGER_SECONDS * 1000 + 3_600_000
    const r = resumeSitting({ start: 0, path: [{ c: 'A', w: 3 }], holds: [], lastSeen }, now, longPlan)!
    expect(r.state).toBe('paused')
    const pause = r.holds[r.holds.length - 1]
    expect(pause.at).toBe(10 + LINGER_SECONDS)
    // The class's clock reads where it paused, not an hour on: still in A's brief.
    const e = heldClock(now / 1000, r.holds)
    expect(e).toBeCloseTo(10 + LINGER_SECONDS, 5)
    expect(livePosition(longPlan(r.path), e).over).toBe(false)
    expect(r.path.map(p => p.c)).toEqual(['A'])
  })

  it('starts fresh from a finished class, a record from the future, or one left open', () => {
    const done = unattendedPath(planFor, [], 3600)
    expect(resumeSitting({ start: 0, path: done, holds: [], lastSeen: 3_500_000 }, 3_600_000, planFor)).toBeNull()
    expect(resumeSitting({ start: 5_000, path: [], holds: [], lastSeen: 5_000 }, 1_000, planFor)).toBeNull()
    const open = resumeSitting({ start: 0, path: [], holds: [hold(5, null)], lastSeen: 8_000 }, 9_000, planFor)!
    expect(open.holds[0].w).toBe(3)
  })
})

describe('holds', () => {
  it('stands the class clock still, an open hold holding it', () => {
    expect(heldClock(100, [hold(10, 20)])).toBe(80)
    expect(heldClock(15, [hold(10, 20)])).toBe(10)
    expect(heldClock(500, [hold(10, null)])).toBe(10)
    expect(holdAt([hold(10, 20)], 15)).toBe(0)
    expect(holdAt([hold(10, 20)], 31)).toBe(-1)
    expect(holdAt([hold(10, null)], 9999)).toBe(0)
  })

  it('closes on a part: the time chosen, the stretch, then a beat', () => {
    const h = closeHold(openHold(10), 14, { id: 'formula', from: 40, to: 52 })
    const p = 14 + AGAIN_LEAD
    expect(h).toMatchObject({ w: 4 + AGAIN_LEAD + 12 + REPLAY_TAIL, part: 'formula', p, from: 40, to: 52 })
    // Ami says "Let's hear that part again." first: the replay waits for her.
    expect(replayAt(h, 15)).toBeNull()
    expect(replayAt(h, p + 1)).toBe(41)
    expect(replayAt(h, p + 12.5)).toBeNull()
    expect(closeHold(openHold(10), 10 + HOLD_PICK_SECONDS, null)).toMatchObject({ w: HOLD_PICK_SECONDS + CARRY_ON_LEAD, part: null, from: null })
  })

  it('reads holds off the wire field by field', () => {
    expect(parseHolds(undefined)).toEqual([])
    expect(parseHolds([{ at: 3, w: null, part: 'trap', p: null, from: null, to: null }])).toEqual([hold(3, null) && { ...hold(3, null), part: 'trap' }])
    expect(parseHolds([{ at: -1 }])).toBeNull()
    expect(parseHolds('x')).toBeNull()
    expect(parseHolds([{ at: 3, part: '<b>' }])![0].part).toBeNull()
  })
})

describe('a raised hand', () => {
  it('stops a reader alone at once, and a room at the second hand', () => {
    expect(handsNeeded(1)).toBe(1)
    expect(handsNeeded(6)).toBe(2)
    expect(handsStop(1, 1)).toBe(true)
    expect(handsStop(1, 4)).toBe(false)
    expect(handsStop(2, 4)).toBe(true)
  })

  it('counts each reader once, a lowered hand as none', () => {
    expect(handsUp([{ from: 'a', up: true }, { from: 'b', up: true }, { from: 'a', up: false }, { from: 'b', up: true }])).toEqual(['b'])
  })

  it("offers the parts of the concept's recording, with where each is", () => {
    const page = readFileSync(resolve(__dirname, '../../../Concepts/Pure Premium.md'), 'utf8')
    const brief: ClassStep = { kind: 'brief', name: 'Pure Premium', key: 'k', concept: 'Pure Premium', start: 100, seconds: 60 }
    const example: ClassStep = { kind: 'example', name: 'Pure Premium', key: 'e', concept: 'Pure Premium', start: 165, seconds: 40 }
    const along = readAlong(clipPieces('brief', 'Pure Premium', page)!, 60)
    const parts = clarifyParts([brief, example], [along, null], 'Pure Premium')
    const ids = parts.map(p => p.id)
    expect(ids).toContain('definition')
    expect(ids).toContain('formula')
    expect(ids).toContain('example')
    for (const p of parts) {
      expect(p.to).toBeGreaterThan(p.from)
      expect(p.from).toBeGreaterThanOrEqual(100)
    }
    expect(parts.find(p => p.id === 'example')).toMatchObject({ from: 165, to: 205 })
    expect(clarifyParts([brief], [null], 'Other')).toEqual([])
  })
})

describe('between the parts', () => {
  it('says how the room did, only when there is a room', () => {
    expect(interludeAfterCheck({ total: 1, byKey: { A: 1 } }, 'A')).toBeNull()
    expect(interludeAfterCheck({ total: 4, byKey: { A: 4 } }, 'A')).toBe('class-most-got-it')
    expect(interludeAfterCheck({ total: 4, byKey: { A: 2, B: 2 } }, 'A')).toBe('class-split')
    expect(interludeAfterCheck({ total: 3, byKey: { A: 2, B: 1 } }, 'A')).toBeNull()
  })

  it('never offers an answer while a check is open', () => {
    expect(quickReplies('check').join(' ')).not.toMatch(/\b[A-D]\b/)
    expect(quickReplies('teaching').length).toBeGreaterThan(0)
  })

  it('counts reactions once per reader, a second tap taking one back', () => {
    const t = tallyReactions([
      { from: 'a', target: 'm1', emoji: '👍' },
      { from: 'b', target: 'm1', emoji: '👍' },
      { from: 'a', target: 'm1', emoji: '❓' },
      { from: 'b', target: 'm1', emoji: '👍' },
    ])
    expect(t).toEqual({ m1: { '👍': 1, '❓': 1 } })
  })
})

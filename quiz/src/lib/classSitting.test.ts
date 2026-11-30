import { describe, expect, it } from 'vitest'
import {
  LINGER_SECONDS,
  clarifyOptions,
  handsNeeded,
  handsStop,
  handsUp,
  interludeAfterCheck,
  pauseAt,
  quickReplies,
  sittingElapsed,
  sittingState,
  unattendedPath,
} from './classSitting'
import { planExamClass, type ClassClip, type ClassObjective, type PathItem } from './classes'
import { CLASS_BRIDGES, podcastClipKey } from './podcast'

const clip = (d: number): ClassClip => ({ d, h: 'h' })

describe('a class with nobody in it', () => {
  it('lingers ten minutes after the last reader leaves, then pauses', () => {
    expect(sittingState(null, 5)).toBe('live')
    expect(sittingState(1000, 1000 + 60_000)).toBe('lingering')
    expect(sittingState(1000, 1000 + LINGER_SECONDS * 1000)).toBe('paused')
    expect(pauseAt(1000)).toBe(1000 + 600_000)
  })

  it('takes the pauses out of the room clock', () => {
    // Started at 0, paused from 100 s to 400 s, now 500 s: 200 s of class.
    expect(sittingElapsed(0, [[100_000, 400_000]], 500_000)).toBe(200)
    // An open pause holds the clock where it stopped.
    expect(sittingElapsed(0, [[100_000, null]], 900_000)).toBe(100)
  })

  it('votes for the first option while nobody is voting', () => {
    const objectives: ClassObjective[] = [{ name: 'One', concepts: ['A', 'B', 'C'] }]
    const clips: Record<string, ClassClip> = {}
    for (const id of Object.keys(CLASS_BRIDGES)) clips[podcastClipKey('bridge', id)] = clip(2)
    for (const c of ['A', 'B', 'C']) clips[podcastClipKey('brief', c)] = clip(30)
    const planFor = (path: readonly PathItem[]) => planExamClass({ objectives, path, clips, checks: {} })
    // An hour in, with no votes cast, it has gone through all three and finished.
    const path = unattendedPath(planFor, [], 3600)
    expect(path.map(p => p.c)).toEqual(['A', 'B', 'C'])
    expect(planFor(path).finished).toBe(true)
    // A minute in, only the first vote has run out.
    expect(unattendedPath(planFor, [], 30).map(p => p.c)).toEqual(['A'])
    // A path already chosen is kept.
    expect(unattendedPath(planFor, [{ c: 'B', w: 5 }], 3600)[0].c).toBe('B')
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

  it('offers only the parts the page has', () => {
    const page = [
      '![[fig.svg]]', 'A **Pure Premium** is the expected loss per exposure.',
      '> $$PP = F \\times S$$', '- $F$ is frequency', '',
      '> [!example]- What is the pure premium? {Example}', '> 2', '',
      '> [!trap] Frequency is per exposure, not per policy.',
    ].join('\n')
    expect(clarifyOptions(page).map(o => o.id)).toEqual(['definition', 'formula', 'terms', 'example', 'trap'])
    expect(clarifyOptions('Plain text.')).toEqual([])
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
})

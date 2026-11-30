import { describe, expect, it } from 'vitest'
import { REVEAL_LEAD_MS, REVEAL_STEP_MS, newlyDone, revealDelay, revealProps, seenFor, withSeen } from './doneReveal'

describe('seenFor', () => {
  it('keeps today’s store and drops another day’s', () => {
    const raw = { day: '2026-11-30', seen: { a: ['learn:x'] } }
    expect(seenFor(raw, '2026-11-30').seen).toEqual({ a: ['learn:x'] })
    expect(seenFor(raw, '2026-12-01')).toEqual({ day: '2026-12-01', seen: {} })
  })

  it('reads junk as an empty store', () => {
    expect(seenFor('nope', 'd')).toEqual({ day: 'd', seen: {} })
    expect(seenFor({ day: 'd', seen: { a: [1, 'k'] } }, 'd').seen).toEqual({ a: ['k'] })
  })
})

describe('newlyDone', () => {
  it('is what is done and unseen, in the order given, once each', () => {
    expect(newlyDone(['learn:b', 'learn:a', 'session', 'learn:b'], ['learn:a'])).toEqual(['learn:b', 'session'])
    expect(newlyDone(['week'], ['week'])).toEqual([])
  })
})

describe('withSeen', () => {
  it('adds keys to one scope only', () => {
    const store = withSeen({ day: 'd', seen: { a: ['x'], b: ['y'] } }, 'a', ['z', 'x'])
    expect(store.seen).toEqual({ a: ['x', 'z'], b: ['y'] })
  })
})

describe('revealDelay and revealProps', () => {
  it('waits for the page, then ticks one after another', () => {
    expect(revealDelay(0)).toBe(REVEAL_LEAD_MS)
    expect(revealDelay(2)).toBe(REVEAL_LEAD_MS + 2 * REVEAL_STEP_MS)
  })

  it('marks only a new tick', () => {
    expect(revealProps(undefined)).toEqual({})
    expect(revealProps(1)).toEqual({ className: 'done-reveal', style: { '--reveal-delay': `${revealDelay(1)}ms` } })
  })
})

import { describe, expect, it } from 'vitest'
import { anchorShift, holdContinues, HOLD_WAIT_MS } from './scrollAnchor'

describe('anchorShift', () => {
  it('scrolls by however far the element moved', () => {
    expect(anchorShift(300, 120)).toBe(-180)
    expect(anchorShift(120, 300)).toBe(180)
  })
  it('leaves a sub-pixel wobble alone', () => {
    expect(anchorShift(300, 300.3)).toBe(0)
  })
})

describe('holdContinues', () => {
  it('waits for the page to start moving, however slow the render', () => {
    expect(holdContinues({ now: 500, start: 0, lastMove: null }, 320)).toBe(true)
    expect(holdContinues({ now: HOLD_WAIT_MS, start: 0, lastMove: null }, 320)).toBe(false)
  })
  it('follows until the page has been still for the fold\'s length', () => {
    expect(holdContinues({ now: 900, start: 0, lastMove: 700 }, 320)).toBe(true)
    expect(holdContinues({ now: 1020, start: 0, lastMove: 700 }, 320)).toBe(false)
  })
})

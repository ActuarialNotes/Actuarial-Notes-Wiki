import { describe, expect, it } from 'vitest'
import { HOLD_MAX_MS, HOLD_STILL_MS, anchorShift, holdDone } from './scrollAnchor'

describe('anchorShift', () => {
  it('scrolls by however far the element moved', () => {
    expect(anchorShift(300, 120)).toBe(-180)
    expect(anchorShift(120, 300)).toBe(180)
  })
  it('leaves a sub-pixel wobble alone', () => {
    expect(anchorShift(300, 300.3)).toBe(0)
  })
})

describe('holdDone', () => {
  it('holds for at least the fold\'s length, even when nothing moves', () => {
    expect(holdDone(100, 0, 320)).toBe(false)
    expect(holdDone(320, 0, 320)).toBe(true)
  })
  it('keeps holding past the fold while what opened is still landing', () => {
    expect(holdDone(400, 380, 320)).toBe(false)
    expect(holdDone(380 + HOLD_STILL_MS, 380, 320)).toBe(true)
  })
  it('lets go at the cap, however long the page keeps moving', () => {
    expect(holdDone(HOLD_MAX_MS, HOLD_MAX_MS - 1, 320)).toBe(true)
  })
})

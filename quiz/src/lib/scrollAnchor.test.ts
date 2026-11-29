import { describe, expect, it } from 'vitest'
import { anchorShift } from './scrollAnchor'

describe('anchorShift', () => {
  it('scrolls by however far the element moved', () => {
    expect(anchorShift(300, 120)).toBe(-180)
    expect(anchorShift(120, 300)).toBe(180)
  })
  it('leaves a sub-pixel wobble alone', () => {
    expect(anchorShift(300, 300.3)).toBe(0)
  })
})

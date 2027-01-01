import { describe, expect, it } from 'vitest'
import { growFrom, onScreen } from './searchGrow'

const box = (left: number, top: number, width: number, height: number) =>
  ({ left, top, width, height, right: left + width, bottom: top + height })

describe('the search growing out of its button', () => {
  it('insets the field to the button it came from', () => {
    // A 44px button at the right of a 390px screen; the field from the back arrow to the edge.
    expect(growFrom(box(274, 12, 44, 44), box(60, 12, 310, 48))).toEqual({
      '--grow-left': '214px',
      '--grow-right': '52px',
      '--grow-y': '-2px',
      '--grow-height': '44px',
    })
  })

  it('has nothing to grow from when the button is hidden or scrolled away', () => {
    expect(onScreen(box(274, 12, 44, 44), 390, 844)).toBe(true)
    expect(onScreen(box(0, 0, 0, 0), 1280, 800)).toBe(false)
    expect(onScreen(box(274, -80, 44, 44), 390, 844)).toBe(false)
  })
})

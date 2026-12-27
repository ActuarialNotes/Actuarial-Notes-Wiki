import { describe, expect, it } from 'vitest'
import { companions, parseStrength, pickFocus, spokenBlock, TOP_GRACE, type BlockBox } from './spotlight'

const box = (top: number, bottom: number, candidate = true): BlockBox => ({ top, bottom, candidate })
const view = { edge: 50, viewBottom: 800, pinned: null }

describe('pickFocus', () => {
  it('focuses the first block whose top is in view', () => {
    const blocks = [box(-200, 40), box(60, 200), box(210, 400)]
    expect(pickFocus(blocks, view)).toEqual({ active: 1, pinned: null })
  })

  it('keeps a block whose top is just under the edge, within the grace', () => {
    const blocks = [box(50 - TOP_GRACE, 200), box(210, 400)]
    expect(pickFocus(blocks, view).active).toBe(0)
  })

  it('moves on once the top slides further under the edge', () => {
    const blocks = [box(50 - TOP_GRACE - 1, 200), box(210, 400)]
    expect(pickFocus(blocks, view).active).toBe(1)
  })

  it('skips headings and pictures', () => {
    const blocks = [box(60, 90, false), box(100, 200)]
    expect(pickFocus(blocks, view).active).toBe(1)
  })

  it('keeps the block covering the edge when no top is in view', () => {
    const blocks = [box(-500, 1200), box(1300, 1400)]
    expect(pickFocus(blocks, view).active).toBe(0)
  })

  it('does not focus a block whose top is at the very bottom of the view', () => {
    const blocks = [box(-500, 780), box(780, 900)]
    expect(pickFocus(blocks, view).active).toBe(0)
  })

  it('stays on the first block in view at the bottom of the page', () => {
    const blocks = [box(60, 200), box(210, 400), box(410, 600)]
    expect(pickFocus(blocks, view).active).toBe(0)
  })

  it('keeps a pinned block while it is on screen', () => {
    const blocks = [box(60, 200), box(210, 400), box(410, 600)]
    expect(pickFocus(blocks, { ...view, pinned: 2 })).toEqual({ active: 2, pinned: 2 })
  })

  it('drops the pin once its block leaves the screen', () => {
    const blocks = [box(-300, 40), box(60, 400)]
    expect(pickFocus(blocks, { ...view, pinned: 0 })).toEqual({ active: 1, pinned: null })
    const below = [box(60, 400), box(900, 1000)]
    expect(pickFocus(below, { ...view, pinned: 1 })).toEqual({ active: 0, pinned: null })
  })

  it('focuses the block under the mouse', () => {
    const blocks = [box(60, 200), box(210, 400), box(410, 600)]
    expect(pickFocus(blocks, { ...view, hovered: 2 })).toEqual({ active: 2, pinned: null })
  })

  it('lets the mouse win over a pin and drops the pin', () => {
    const blocks = [box(60, 200), box(210, 400), box(410, 600)]
    expect(pickFocus(blocks, { ...view, pinned: 0, hovered: 1 })).toEqual({ active: 1, pinned: null })
  })

  it('ignores the mouse on a heading or picture', () => {
    const blocks = [box(60, 200), box(210, 240, false), box(250, 600)]
    expect(pickFocus(blocks, { ...view, hovered: 1 }).active).toBe(0)
  })

  it('has nothing to focus on an empty page', () => {
    expect(pickFocus([], view).active).toBe(-1)
  })
})

describe('companions', () => {
  it('half-lights the section heading and a picture just before', () => {
    expect(companions(['heading', 'picture', 'block', 'block'], 2)).toEqual([1, 0])
    expect(companions(['heading', 'block', 'block'], 2)).toEqual([0])
    expect(companions(['block'], 0)).toEqual([])
    expect(companions(['block'], -1)).toEqual([])
  })
})

describe('spokenBlock', () => {
  const blocks = [[], [0, 1, 2], [3], [4, 5]]

  it('follows the word Listen is reading', () => {
    expect(spokenBlock(blocks, 1, false)).toBe(1)
    expect(spokenBlock(blocks, 5, false)).toBe(3)
  })

  it('waits on the first block with words, and lifts the dimming at the end', () => {
    expect(spokenBlock(blocks, null, false)).toBe(1)
    expect(spokenBlock(blocks, null, true)).toBe(-1)
  })
})

describe('parseStrength', () => {
  it('reads a stored strength, Strong by default', () => {
    expect(parseStrength('strong')).toBe('strong')
    expect(parseStrength(null)).toBe('strong')
    expect(parseStrength('loud')).toBe('strong')
  })
})

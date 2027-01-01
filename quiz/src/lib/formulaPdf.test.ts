import { describe, expect, it } from 'vitest'
import { paperFor, parsePath, placeBlocks, placeToFit } from './formulaPdf'

/** Blocks of these heights, `gap` apart, down one long column. */
const stack = (heights: number[], gap = 0) => {
  let top = 0
  return heights.map(h => {
    const block = { top, bottom: top + h }
    top += h + gap
    return block
  })
}

describe('placeBlocks', () => {
  it('fills three columns a page, in order, inside each height', () => {
    const blocks = stack(Array<number>(100).fill(10), 2)
    const placed = placeBlocks(blocks, 60, 100)
    expect(placed.map(p => p.index)).toEqual(blocks.map((_, i) => i))
    for (const p of placed) {
      expect(p.column).toBeLessThan(3)
      expect(p.y + 10).toBeLessThanOrEqual(p.page === 0 ? 60 : 100)
    }
    // 5 to a column on the first page, 8 on the others.
    expect(placed.filter(p => p.page === 0)).toHaveLength(15)
    expect(placed.filter(p => p.page === 1)).toHaveLength(24)
  })

  it('evens out the last page, and drops the gap at a column top', () => {
    const placed = placeBlocks(stack(Array<number>(6).fill(10), 4), 500, 500)
    expect(placed.map(p => [p.column, Math.round(p.y)])).toEqual([[0, 0], [0, 14], [1, 0], [1, 14], [2, 0], [2, 14]])
  })

  it('places a block taller than a column, and nothing for an empty sheet', () => {
    expect(placeBlocks(stack([10, 300, 10]), 100, 100)).toHaveLength(3)
    expect(placeBlocks([], 100, 100)).toEqual([])
  })
})

describe('a card', () => {
  /** Three lines of 20 in a card, its name taking 8 again and its padding 2. */
  const card = (top: number, id: number) => [
    { top, bottom: top + 20, card: id, tail: 2 },
    { top: top + 20, bottom: top + 40, card: id, lead: 8, tail: 2 },
    { top: top + 40, bottom: top + 62, card: id, lead: 8 },
  ]

  it('moves whole to the next column when it is short', () => {
    const placed = placeBlocks([...stack([150]), ...card(150, 0), ...stack([600]).map(b => ({ top: b.top + 212, bottom: b.bottom + 212 }))], 200, 200)
    expect(placed.slice(0, 4).map(p => [p.column, p.y])).toEqual([[0, 0], [1, 0], [1, 20], [1, 40]])
  })

  it('splits when it is long, leaving room for its name over the rest', () => {
    const filler = stack([600, 600, 600]).map(b => ({ top: b.top + 162, bottom: b.bottom + 162 }))
    const placed = placeBlocks([...stack([100]), ...card(100, 0), ...filler], 150, 150)
    // 62 is over 35% of 150. Two lines and the padding under them fit beside the 100.
    expect(placed.slice(0, 4).map(p => [p.column, p.y])).toEqual([[0, 0], [0, 100], [0, 120], [1, 8]])
  })
})

describe('placeToFit', () => {
  it('prints a little smaller to save a page, and only then', () => {
    expect(placeToFit(stack(Array<number>(30).fill(10)), 100, 100).scale).toBe(1)
    const tight = placeToFit(stack(Array<number>(3).fill(104)).flatMap(b => [{ top: b.top, bottom: b.top + 52 }, { top: b.top + 52, bottom: b.bottom }]), 100, 100)
    expect(tight.scale).toBe(0.96)
    expect(tight.placed.at(-1)!.page).toBe(0)
    expect(placeToFit(stack(Array<number>(40).fill(10)), 100, 100).scale).toBe(1)
  })
})

describe('parsePath', () => {
  it('makes every command absolute', () => {
    expect(parsePath('M10,20h5v-5l1 1H0V0z')).toEqual([
      ['m', 10, 20], ['l', 15, 20], ['l', 15, 15], ['l', 16, 16], ['l', 0, 16], ['l', 0, 0], ['h'],
    ])
  })

  it('repeats a command, reflects a smooth curve and starts again after a close', () => {
    expect(parsePath('M0 0c1 1 2 2 3 3s2-1 3 0zm1 1 2 2')).toEqual([
      ['m', 0, 0], ['c', 1, 1, 2, 2, 3, 3], ['c', 4, 4, 5, 2, 6, 3], ['h'], ['m', 1, 1], ['l', 3, 3],
    ])
  })

  it('refuses a command it would draw wrong', () => {
    expect(() => parsePath('M0 0A1 1 0 0 0 2 2')).toThrow()
  })
})

it('uses the paper of the reader’s country', () => {
  expect(paperFor('CA')).toBe('letter')
  expect(paperFor('GB')).toBe('a4')
})

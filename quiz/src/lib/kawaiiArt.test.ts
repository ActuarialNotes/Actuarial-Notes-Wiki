import { describe, expect, it } from 'vitest'
import type { Shape } from './cosmeticArt'
import {
  KAWAII_ANCHORS, KAWAII_ANIMALS, KAWAII_HEXES, KAWAII_ITEMS, KAWAII_PALETTES, KAWAII_SKINS,
  kawaiiIconShapes, kawaiiWornShapes, type KawaiiWorn,
} from './kawaiiArt'

function colours(shapes: Shape[]): string[] {
  return shapes.flatMap(s => [
    ...[s.a.fill, s.a.stroke].filter((v): v is string => typeof v === 'string'),
    ...(s.c ? colours(s.c) : []),
  ])
}

const allowed = (c: string) => KAWAII_HEXES.has(c) || c === 'none' || c.startsWith('rgba(255,255,255,')

const PALETTES = [
  ...KAWAII_ANIMALS.map(a => ({ name: a, animal: a, p: KAWAII_PALETTES[a] })),
  ...KAWAII_SKINS.map(s => ({ name: s.id, animal: s.animal, p: s.palette })),
]

describe('the Mochi pack is drawn in its own set of colours', () => {
  it.each(PALETTES)('$name: the palette is in the set and the head stands apart from its plate', ({ p }) => {
    for (const c of Object.values(p)) expect(KAWAII_HEXES.has(c), c).toBe(true)
    expect(p.primary).not.toBe(p.ground)
  })

  it.each(PALETTES)('$name: every shape, at both sizes, is in the set', ({ animal, p }) => {
    for (const detail of [true, false]) expect(colours(kawaiiIconShapes(animal, p, {}, detail)).filter(c => !allowed(c))).toEqual([])
  })

  it.each(KAWAII_ITEMS.map(i => ({ id: i.id, i })))('$id: drawn in the set on every character', ({ i }) => {
    for (const animal of KAWAII_ANIMALS) {
      const shapes = kawaiiWornShapes(KAWAII_ANCHORS[animal], { [i.slot]: i.key } as KawaiiWorn)
      expect(shapes.length).toBeGreaterThan(0)
      expect(colours(shapes).filter(c => !allowed(c))).toEqual([])
    }
  })

  it('names every skin and item once', () => {
    const ids = [...KAWAII_SKINS.map(s => s.id), ...KAWAII_ITEMS.map(i => i.id)]
    expect(new Set(ids).size).toBe(ids.length)
  })
})

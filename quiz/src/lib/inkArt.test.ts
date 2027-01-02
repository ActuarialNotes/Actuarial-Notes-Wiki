import { describe, expect, it } from 'vitest'
import type { Shape } from './cosmeticArt'
import { ANIMAL_TYPES } from './avatar'
import { ACCESSORIES } from './accessories'
import { COSMETICS } from './cosmetics'
import { INK_HEXES, INK_PALETTES, INK_SKINS, inkIconShapes, inkPalette, inkWornShapes } from './inkArt'

function colours(shapes: Shape[]): string[] {
  return shapes.flatMap(s => [
    ...[s.a.fill, s.a.stroke].filter((v): v is string => typeof v === 'string'),
    ...(s.c ? colours(s.c) : []),
  ])
}

// The items keep two see-through lens fills from lib/cosmeticArt.ts.
const allowed = (c: string) => INK_HEXES.has(c) || c === 'none' || c.startsWith('rgba(251,248,241,')

const PALETTES = [
  ...ANIMAL_TYPES.map(a => ({ name: a, animal: a, p: INK_PALETTES[a] })),
  ...Object.entries(INK_SKINS).map(([id, p]) => ({ name: id, animal: id.split(':')[0] as (typeof ANIMAL_TYPES)[number], p })),
]

describe('the Ink pack', () => {
  it('redraws every skin the shop sells, under the same id', () => {
    const sold = COSMETICS.filter(c => c.type === 'variant').map(c => c.id).sort()
    expect(Object.keys(INK_SKINS).sort()).toEqual(sold)
    for (const c of COSMETICS.filter(c => c.type === 'variant')) expect(inkPalette(c.animal!, c.variantKey)).toBe(INK_SKINS[c.id])
  })

  it.each(PALETTES)('$name: in the set, the head apart from its plate', ({ p }) => {
    for (const c of Object.values(p)) expect(INK_HEXES.has(c), c).toBe(true)
    expect(p.primary).not.toBe(p.ground)
  })

  it.each(PALETTES)('$name: every shape, at both sizes, is in the set', ({ animal, p }) => {
    for (const detail of [true, false]) expect(colours(inkIconShapes(animal, p, {}, detail)).filter(c => !allowed(c))).toEqual([])
  })

  it.each(ACCESSORIES.map(a => ({ id: a.id, a })))('$id: recoloured into the set on every character', ({ a }) => {
    for (const animal of ANIMAL_TYPES) {
      const shapes = inkWornShapes(animal, { [a.slot]: a.key })
      expect(shapes.length).toBeGreaterThan(0)
      expect(colours(shapes).filter(c => !allowed(c))).toEqual([])
    }
  })
})

import { describe, expect, it } from 'vitest'
import { BAUHAUS_HEXES } from './bauhaus'
import { animalShapes, plateColour, toSvg, wornShapes, type Shape } from './cosmeticArt'
import { COSMETICS, DEFAULT_PALETTES } from './cosmetics'
import { ANIMAL_TYPES } from './avatar'
import { ACCESSORIES } from './accessories'
import { ACCESSORY_ANCHORS } from './accessoryAnchors'
import { bannerLook } from './bannerArt'
import type { BannerId } from './banners'

/** Every colour a list of shapes paints with, groups included. */
function colours(shapes: Shape[]): string[] {
  return shapes.flatMap(s => [
    ...[s.a.fill, s.a.stroke].filter((v): v is string => typeof v === 'string'),
    ...(s.c ? colours(s.c) : []),
  ])
}

/** A colour of the set, or one of the two see-through ones the art may use. */
const allowed = (c: string) => BAUHAUS_HEXES.has(c) || c === 'none' || c.startsWith('rgba(251,248,241,')

const PALETTES = [
  ...ANIMAL_TYPES.map(a => ({ name: a, animal: a, p: DEFAULT_PALETTES[a] })),
  ...COSMETICS.filter(c => c.palette).map(c => ({ name: c.id, animal: c.animal!, p: c.palette! })),
]

describe('the cosmetics are drawn in one set of colours', () => {
  it.each(PALETTES)('$name: every colour of the palette is one of the set', ({ p }) => {
    for (const c of [p.primary, p.secondary, p.belly, p.ground]) expect(BAUHAUS_HEXES.has(c), c).toBe(true)
  })

  it.each(PALETTES)('$name: the head stands apart from its plate', ({ p }) => {
    expect(p.primary).not.toBe(plateColour(p))
  })

  it.each(PALETTES)('$name: every shape, at both sizes, is in the set', ({ animal, p }) => {
    for (const detail of [true, false]) {
      const bad = colours(animalShapes(animal, p, detail)).filter(c => !allowed(c))
      expect(bad).toEqual([])
    }
  })

  it.each(ACCESSORIES.map(a => ({ id: a.id, a })))('$id: drawn in the set on every character', ({ a }) => {
    for (const animal of ANIMAL_TYPES) {
      const shapes = wornShapes(ACCESSORY_ANCHORS[animal], { [a.slot]: a.key }, true)
      expect(shapes.length).toBeGreaterThan(0)
      expect(colours(shapes).filter(c => !allowed(c))).toEqual([])
    }
  })

  const BANNERS: BannerId[] = ['acas', 'asa', 'fcas', 'fsa', 'fully_credible', 'fully_developed', 'ultimate_loss', 'beta_tester', 'custom']
  it.each(BANNERS)('banner %s: a field, words that differ from it, a mark in the set', id => {
    const look = bannerLook(id)
    expect(BAUHAUS_HEXES.has(look.field)).toBe(true)
    expect(BAUHAUS_HEXES.has(look.text)).toBe(true)
    expect(look.text).not.toBe(look.field)
    expect(colours(look.mark).filter(c => !allowed(c))).toEqual([])
  })
})

describe('toSvg', () => {
  it('writes shapes and groups as markup, attributes escaped', () => {
    const svg = toSvg([{ t: 'g', a: { transform: 'scale(2)' }, c: [{ t: 'circle', a: { cx: 1, cy: 2, r: 3, fill: '#000' } }] }])
    expect(svg).toBe('<g transform="scale(2)"><circle cx="1" cy="2" r="3" fill="#000"/></g>')
  })
})

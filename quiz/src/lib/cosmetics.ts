import type { AnimalType } from '@/lib/avatar'
import { BAUHAUS as B, type BauhausColour } from '@/lib/bauhaus'

export interface AnimalPalette {
  /** The head. */
  primary: string
  /** Its accent: inner ears, a mask, a crest. */
  secondary: string
  /** The light parts: a muzzle, a face, a belly. */
  belly: string
  /** The round plate behind the head. */
  ground: string
}

export type CosmeticRarity = 'common' | 'rare' | 'mythic'

export interface Cosmetic {
  id: string
  type: 'variant' | 'badge'
  animal?: AnimalType
  variantKey?: string
  variantName: string
  palette?: AnimalPalette
  priceGems: number
  tier?: 'basic' | 'rare'    // basic = 150 gems, rare = 400 gems
  rarity: CosmeticRarity
  proOnly?: boolean
}

const pal = (primary: BauhausColour, secondary: BauhausColour, belly: BauhausColour, ground: BauhausColour): AnimalPalette =>
  ({ primary: B[primary], secondary: B[secondary], belly: B[belly], ground: B[ground] })

// Every colour is one of lib/bauhaus.ts's, so the whole shelf reads as one
// set: a head in one colour on a plate in another that stands apart from it.
export const DEFAULT_PALETTES: Record<AnimalType, AnimalPalette> = {
  fox:     pal('vermilion', 'red', 'white', 'blue'),
  koala:   pal('sky', 'blue', 'paper', 'red'),
  frog:    pal('green', 'red', 'mint', 'yellow'),
  owl:     pal('ochre', 'brown', 'paper', 'navy'),
  wolf:    pal('stone', 'charcoal', 'white', 'red'),
  octopus: pal('violet', 'lilac', 'paper', 'yellow'),
  bear:    pal('brown', 'ink', 'tan', 'sky'),
  penguin: pal('ink', 'yellow', 'white', 'sky'),
  rabbit:  pal('white', 'pink', 'paper', 'red'),
  cat:     pal('yellow', 'vermilion', 'white', 'green'),
  raccoon: pal('stone', 'ink', 'white', 'yellow'),
  panda:   pal('white', 'ink', 'white', 'green'),
  dragon:  pal('green', 'yellow', 'mint', 'red'),
  unicorn: pal('white', 'lilac', 'pink', 'blue'),
  phoenix: pal('red', 'vermilion', 'paper', 'navy'),
}

// A skin is a real-world colour form of its animal, in the same colours.
// basic (150 gems) = common real-world color morph
// rare  (400 gems) = distinctive subspecies or separate species
// A skin costs less than a new animal (400 common, 800 rare): it is a new
// colour of a character already owned. The database charges these prices
// (gem_prices, supabase/migrations/20261130_gem_economy.sql).
const skin = (animal: AnimalType, variantKey: string, variantName: string, palette: AnimalPalette, rare: boolean): Cosmetic => ({
  id: `${animal}:${variantKey}`, type: 'variant', animal, variantKey, variantName, palette,
  priceGems: rare ? 400 : 150, tier: rare ? 'rare' : 'basic', rarity: rare ? 'rare' : 'common',
})

export const COSMETICS: Cosmetic[] = [
  skin('fox', 'crimson', 'Red Fox', pal('red', 'ink', 'white', 'yellow'), false),
  skin('fox', 'arctic', 'Arctic Fox', pal('white', 'sky', 'paper', 'navy'), true),
  skin('koala', 'rose', 'Northern Koala', pal('tan', 'brown', 'paper', 'green'), false),
  skin('koala', 'slate', 'White Koala', pal('paper', 'stone', 'white', 'violet'), true),
  skin('frog', 'azure', 'Dart Frog', pal('blue', 'ink', 'sky', 'yellow'), false),
  skin('frog', 'tropical', 'Tomato Frog', pal('red', 'yellow', 'pink', 'green'), true),
  skin('owl', 'emerald', 'Barn Owl', pal('tan', 'ochre', 'white', 'blue'), false),
  skin('owl', 'snowy', 'Snowy Owl', pal('white', 'ink', 'paper', 'sky'), true),
  skin('wolf', 'shadow', 'Timber Wolf', pal('charcoal', 'ink', 'stone', 'yellow'), false),
  skin('wolf', 'ivory', 'Arctic Wolf', pal('white', 'sky', 'paper', 'blue'), true),
  skin('octopus', 'coral', 'Giant Pacific', pal('rose', 'pink', 'paper', 'navy'), false),
  skin('octopus', 'abyss', 'Blue-ringed', pal('yellow', 'blue', 'paper', 'ink'), true),
  skin('bear', 'black', 'Black Bear', pal('ink', 'charcoal', 'tan', 'yellow'), false),
  skin('bear', 'polar', 'Polar Bear', pal('white', 'paper', 'paper', 'blue'), true),
  skin('penguin', 'gentoo', 'Gentoo Penguin', pal('navy', 'vermilion', 'white', 'yellow'), false),
  skin('penguin', 'emperor', 'Emperor Penguin', pal('ink', 'ochre', 'paper', 'red'), true),
  skin('rabbit', 'dutch', 'Dutch Rabbit', pal('charcoal', 'pink', 'white', 'yellow'), false),
  skin('rabbit', 'snowshoe', 'Snowshoe Hare', pal('brown', 'tan', 'paper', 'sky'), true),
  skin('cat', 'tuxedo', 'Tuxedo Cat', pal('ink', 'pink', 'white', 'red'), false),
  skin('cat', 'snowleopard', 'Snow Leopard', pal('paper', 'charcoal', 'white', 'blue'), true),
  skin('raccoon', 'blonde', 'Blonde Raccoon', pal('tan', 'brown', 'white', 'blue'), false),
  skin('raccoon', 'cozumel', 'Pygmy Raccoon', pal('ochre', 'ink', 'paper', 'green'), true),
  skin('panda', 'albino', 'Albino Panda', pal('white', 'paper', 'white', 'pink'), false),
  skin('panda', 'qinling', 'Qinling Panda', pal('white', 'brown', 'white', 'yellow'), true),

  // Pro-only
  { id: 'badge:custom', type: 'badge', variantName: 'Custom Badge', priceGems: 1000, rarity: 'mythic', proOnly: true },
]

// Alias kept for any code that imports PAINTS
export const PAINTS = COSMETICS

const COSMETICS_BY_ID = new Map(COSMETICS.map(c => [c.id, c]))

export function getCosmetic(id: string): Cosmetic | undefined {
  return COSMETICS_BY_ID.get(id)
}

export function getCosmeticsForAnimal(animal: AnimalType): Cosmetic[] {
  return COSMETICS.filter(c => c.animal === animal)
}

export function getAnimalPalette(animal: AnimalType, variantKey?: string): AnimalPalette {
  if (variantKey) {
    const c = COSMETICS_BY_ID.get(`${animal}:${variantKey}`)
    if (c?.palette) return c.palette
  }
  return DEFAULT_PALETTES[animal]
}

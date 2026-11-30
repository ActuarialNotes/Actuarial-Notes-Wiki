import type { AnimalType } from '@/lib/avatar'

export interface AnimalPalette {
  primary: string
  secondary: string
  belly: string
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

// Default palettes match the original AvatarDisplay colors so existing avatars
// continue to render identically when no variant is selected.
export const DEFAULT_PALETTES: Record<AnimalType, AnimalPalette> = {
  fox:     { primary: '#D9622C', secondary: '#F8A07A', belly: '#F5DEB3' },
  koala:   { primary: '#7A9BB5', secondary: '#6389A6', belly: '#A8C4D8' },
  frog:    { primary: '#3E9C6A', secondary: '#2D7A50', belly: '#C8EDD8' },
  owl:     { primary: '#7C5C2E', secondary: '#5C3E18', belly: '#C8A876' },
  wolf:    { primary: '#5B6E8A', secondary: '#8AABCC', belly: '#8AABCC' },
  octopus: { primary: '#7C3AED', secondary: '#6025C0', belly: '#9D5FF5' },
  bear:    { primary: '#8B5A2B', secondary: '#5E3A1A', belly: '#D9B48A' },
  penguin: { primary: '#2A2D36', secondary: '#F29A2E', belly: '#FAFAF7' },
  rabbit:  { primary: '#E4E1DD', secondary: '#F4A9B8', belly: '#FAF8F6' },
  cat:     { primary: '#E08A3C', secondary: '#F6B7A6', belly: '#FBE6CF' },
  raccoon: { primary: '#8A8F98', secondary: '#3A3D44', belly: '#EDEEF0' },
  panda:   { primary: '#F7F6F2', secondary: '#25262B', belly: '#FFFFFF' },
  dragon:  { primary: '#1F9D6B', secondary: '#E0A526', belly: '#B8E8C9' },
  unicorn: { primary: '#FBFAFF', secondary: '#C9A7F0', belly: '#F6EEFF' },
  phoenix: { primary: '#E0452B', secondary: '#F59E0B', belly: '#FDE2B8' },
}

// All variants are based on real-world animal types, subspecies, or color morphs.
// basic (150 gems) = common real-world color morph
// rare  (400 gems) = distinctive subspecies or separate species
// A skin costs less than a new animal (400 common, 800 rare): it is a new
// colour of a character already owned. The database charges these prices
// (gem_prices, supabase/migrations/20261130_gem_economy.sql).
export const COSMETICS: Cosmetic[] = [
  // Fox
  { id: 'fox:crimson',   type: 'variant', animal: 'fox',     variantKey: 'crimson',   variantName: 'Red Fox',
    palette: { primary: '#C0392B', secondary: '#E74C3C', belly: '#FECACA' },
    priceGems: 150, tier: 'basic', rarity: 'common' },
  { id: 'fox:arctic',    type: 'variant', animal: 'fox',     variantKey: 'arctic',    variantName: 'Arctic Fox',
    palette: { primary: '#E5E7EB', secondary: '#FFFFFF', belly: '#F3F4F6' },
    priceGems: 400, tier: 'rare', rarity: 'rare' },

  // Koala
  { id: 'koala:rose',    type: 'variant', animal: 'koala',   variantKey: 'rose',      variantName: 'Northern Koala',
    palette: { primary: '#9E7B5C', secondary: '#7A5C42', belly: '#D4B99A' },
    priceGems: 150, tier: 'basic', rarity: 'common' },
  { id: 'koala:slate',   type: 'variant', animal: 'koala',   variantKey: 'slate',     variantName: 'White Koala',
    palette: { primary: '#F0EDE8', secondary: '#CBBFB2', belly: '#FAF8F5' },
    priceGems: 400, tier: 'rare', rarity: 'rare' },

  // Frog
  { id: 'frog:azure',    type: 'variant', animal: 'frog',    variantKey: 'azure',     variantName: 'Dart Frog',
    palette: { primary: '#0EA5E9', secondary: '#0369A1', belly: '#BAE6FD' },
    priceGems: 150, tier: 'basic', rarity: 'common' },
  { id: 'frog:tropical', type: 'variant', animal: 'frog',    variantKey: 'tropical',  variantName: 'Tomato Frog',
    palette: { primary: '#DC4E20', secondary: '#AE3010', belly: '#FBCAB2' },
    priceGems: 400, tier: 'rare', rarity: 'rare' },

  // Owl
  { id: 'owl:emerald',   type: 'variant', animal: 'owl',     variantKey: 'emerald',   variantName: 'Barn Owl',
    palette: { primary: '#C8963A', secondary: '#6B4A20', belly: '#F5EDD3' },
    priceGems: 150, tier: 'basic', rarity: 'common' },
  { id: 'owl:snowy',     type: 'variant', animal: 'owl',     variantKey: 'snowy',     variantName: 'Snowy Owl',
    palette: { primary: '#F8FAFC', secondary: '#CBD5E1', belly: '#FFFFFF' },
    priceGems: 400, tier: 'rare', rarity: 'rare' },

  // Wolf
  { id: 'wolf:shadow',   type: 'variant', animal: 'wolf',    variantKey: 'shadow',    variantName: 'Timber Wolf',
    palette: { primary: '#6B7280', secondary: '#4B5563', belly: '#E5E7EB' },
    priceGems: 150, tier: 'basic', rarity: 'common' },
  { id: 'wolf:ivory',    type: 'variant', animal: 'wolf',    variantKey: 'ivory',     variantName: 'Arctic Wolf',
    palette: { primary: '#F1F5F9', secondary: '#CBD5E1', belly: '#FFFFFF' },
    priceGems: 400, tier: 'rare', rarity: 'rare' },

  // Octopus
  { id: 'octopus:coral', type: 'variant', animal: 'octopus', variantKey: 'coral',     variantName: 'Giant Pacific',
    palette: { primary: '#9B2335', secondary: '#6B1521', belly: '#D4806A' },
    priceGems: 150, tier: 'basic', rarity: 'common' },
  { id: 'octopus:abyss', type: 'variant', animal: 'octopus', variantKey: 'abyss',     variantName: 'Blue-ringed',
    palette: { primary: '#D97706', secondary: '#1D4ED8', belly: '#FEF9C3' },
    priceGems: 400, tier: 'rare', rarity: 'rare' },

  // Bear
  { id: 'bear:black',      type: 'variant', animal: 'bear',    variantKey: 'black',     variantName: 'Black Bear',
    palette: { primary: '#2B2724', secondary: '#4A3F38', belly: '#B89A7A' },
    priceGems: 150, tier: 'basic', rarity: 'common' },
  { id: 'bear:polar',      type: 'variant', animal: 'bear',    variantKey: 'polar',     variantName: 'Polar Bear',
    palette: { primary: '#F4F1E8', secondary: '#D9D2C1', belly: '#FFFFFF' },
    priceGems: 400, tier: 'rare', rarity: 'rare' },

  // Penguin
  { id: 'penguin:gentoo',  type: 'variant', animal: 'penguin', variantKey: 'gentoo',    variantName: 'Gentoo Penguin',
    palette: { primary: '#2E3440', secondary: '#F0642B', belly: '#FFFFFF' },
    priceGems: 150, tier: 'basic', rarity: 'common' },
  { id: 'penguin:emperor', type: 'variant', animal: 'penguin', variantKey: 'emperor',   variantName: 'Emperor Penguin',
    palette: { primary: '#1F2430', secondary: '#F5B83D', belly: '#FFF8E7' },
    priceGems: 400, tier: 'rare', rarity: 'rare' },

  // Rabbit
  { id: 'rabbit:dutch',    type: 'variant', animal: 'rabbit',  variantKey: 'dutch',     variantName: 'Dutch Rabbit',
    palette: { primary: '#3A3532', secondary: '#F4A9B8', belly: '#FAF8F6' },
    priceGems: 150, tier: 'basic', rarity: 'common' },
  { id: 'rabbit:snowshoe', type: 'variant', animal: 'rabbit',  variantKey: 'snowshoe',  variantName: 'Snowshoe Hare',
    palette: { primary: '#9C7A55', secondary: '#E8C9B0', belly: '#F3EBE0' },
    priceGems: 400, tier: 'rare', rarity: 'rare' },

  // Cat
  { id: 'cat:tuxedo',      type: 'variant', animal: 'cat',     variantKey: 'tuxedo',    variantName: 'Tuxedo Cat',
    palette: { primary: '#25262B', secondary: '#F6B7A6', belly: '#FFFFFF' },
    priceGems: 150, tier: 'basic', rarity: 'common' },
  { id: 'cat:snowleopard', type: 'variant', animal: 'cat',     variantKey: 'snowleopard', variantName: 'Snow Leopard',
    palette: { primary: '#D9D4CB', secondary: '#C9A9A0', belly: '#F5F3EF' },
    priceGems: 400, tier: 'rare', rarity: 'rare' },

  // Raccoon
  { id: 'raccoon:blonde',  type: 'variant', animal: 'raccoon', variantKey: 'blonde',    variantName: 'Blonde Raccoon',
    palette: { primary: '#C9B08A', secondary: '#6B5A44', belly: '#F3EBDD' },
    priceGems: 150, tier: 'basic', rarity: 'common' },
  { id: 'raccoon:cozumel', type: 'variant', animal: 'raccoon', variantKey: 'cozumel',   variantName: 'Pygmy Raccoon',
    palette: { primary: '#A8865A', secondary: '#3E3227', belly: '#EADBC3' },
    priceGems: 400, tier: 'rare', rarity: 'rare' },

  // Panda
  { id: 'panda:albino',    type: 'variant', animal: 'panda',   variantKey: 'albino',    variantName: 'Albino Panda',
    palette: { primary: '#FAF9F6', secondary: '#E8E2DA', belly: '#FFFFFF' },
    priceGems: 150, tier: 'basic', rarity: 'common' },
  { id: 'panda:qinling',   type: 'variant', animal: 'panda',   variantKey: 'qinling',   variantName: 'Qinling Panda',
    palette: { primary: '#F4EEE6', secondary: '#7A5A40', belly: '#FFFFFF' },
    priceGems: 400, tier: 'rare', rarity: 'rare' },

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

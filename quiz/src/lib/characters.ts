import type { AnimalType } from '@/lib/avatar'

export type CharacterRarity = 'free' | 'common' | 'rare' | 'mythic'

export interface CharacterDefinition {
  animal: AnimalType
  label: string
  free: boolean
  priceGems: number
  purchaseId: string
  rarity: CharacterRarity
  quote: string
}

export const CHARACTERS: CharacterDefinition[] = [
  { animal: 'fox', label: 'Fox', free: true, priceGems: 0, purchaseId: 'character:fox',
    rarity: 'free', quote: "I don't guess. I estimate, with a confidence interval." },
  { animal: 'koala', label: 'Koala', free: true, priceGems: 0, purchaseId: 'character:koala',
    rarity: 'free', quote: "Eighteen hours of sleep a day. That's spaced repetition." },
  { animal: 'frog', label: 'Frog', free: true, priceGems: 0, purchaseId: 'character:frog',
    rarity: 'free', quote: "I only jump to conclusions at the 5% level." },
  { animal: 'owl', label: 'Owl', free: false, priceGems: 50, purchaseId: 'character:owl',
    rarity: 'rare', quote: "I've read Friedland twice. On purpose." },
  { animal: 'wolf', label: 'Wolf', free: false, priceGems: 50, purchaseId: 'character:wolf',
    rarity: 'rare', quote: "I run with a pack. We call it a risk pool." },
  { animal: 'octopus', label: 'Octopus', free: false, priceGems: 50, purchaseId: 'character:octopus',
    rarity: 'rare', quote: "Eight arms, and all of them on the calculator." },
]

export const FREE_ANIMALS = new Set<AnimalType>(['fox', 'koala', 'frog'])

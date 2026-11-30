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
  /** A creature of legend rather than a real animal. */
  mythical?: boolean
}

export const CHARACTERS: CharacterDefinition[] = [
  { animal: 'fox', label: 'Fox', free: true, priceGems: 0, purchaseId: 'character:fox',
    rarity: 'free', quote: "I don't guess. I estimate, with a confidence interval." },
  { animal: 'koala', label: 'Koala', free: true, priceGems: 0, purchaseId: 'character:koala',
    rarity: 'free', quote: "Eighteen hours of sleep a day. That's spaced repetition." },
  { animal: 'frog', label: 'Frog', free: true, priceGems: 0, purchaseId: 'character:frog',
    rarity: 'free', quote: "I only jump to conclusions at the 5% level." },
  { animal: 'owl', label: 'Owl', free: false, priceGems: 800, purchaseId: 'character:owl',
    rarity: 'rare', quote: "I've read Friedland twice. On purpose." },
  { animal: 'wolf', label: 'Wolf', free: false, priceGems: 800, purchaseId: 'character:wolf',
    rarity: 'rare', quote: "I run with a pack. We call it a risk pool." },
  { animal: 'octopus', label: 'Octopus', free: false, priceGems: 800, purchaseId: 'character:octopus',
    rarity: 'rare', quote: "Eight arms, and all of them on the calculator." },
  { animal: 'bear', label: 'Bear', free: false, priceGems: 400, purchaseId: 'character:bear',
    rarity: 'common', quote: "Wake me for the spring sitting." },
  { animal: 'penguin', label: 'Penguin', free: false, priceGems: 400, purchaseId: 'character:penguin',
    rarity: 'common', quote: "I dress for the sitting I want." },
  { animal: 'rabbit', label: 'Rabbit', free: false, priceGems: 400, purchaseId: 'character:rabbit',
    rarity: 'common', quote: "I multiply. Mostly development factors." },
  { animal: 'cat', label: 'Cat', free: false, priceGems: 400, purchaseId: 'character:cat',
    rarity: 'common', quote: "I knock assumptions off the table to see if they hold." },
  { animal: 'raccoon', label: 'Raccoon', free: false, priceGems: 800, purchaseId: 'character:raccoon',
    rarity: 'rare', quote: "I go through the data nobody else wants to touch." },
  { animal: 'panda', label: 'Panda', free: false, priceGems: 800, purchaseId: 'character:panda',
    rarity: 'rare', quote: "Black and white, like every answer I give." },
  { animal: 'dragon', label: 'Dragon', free: false, priceGems: 3000, purchaseId: 'character:dragon',
    rarity: 'mythic', mythical: true, quote: "I sit on a hoard and call it reserves." },
  { animal: 'unicorn', label: 'Unicorn', free: false, priceGems: 3000, purchaseId: 'character:unicorn',
    rarity: 'mythic', mythical: true, quote: "I'm a 1-in-200-year event. Plan for me." },
  { animal: 'phoenix', label: 'Phoenix', free: false, priceGems: 3000, purchaseId: 'character:phoenix',
    rarity: 'mythic', mythical: true, quote: "I failed once. Then I sat it again." },
]

export const FREE_ANIMALS = new Set<AnimalType>(['fox', 'koala', 'frog'])

// The avatar a profile carries, as data: what `avatar_url` holds (a colour, an
// animal with an optional variant, a custom value or an image URL), how it is
// read and written, and the animals' names. Drawn by components/AvatarDisplay.tsx.
// An animal also carries what it wears (lib/accessories.ts), as top-level
// `hat`, `glasses` and `necklace` keys beside `variant`.

import { readWorn, type Worn } from './accessories'

export type AvatarData =
  | { type: 'color'; value: string }
  | { type: 'animal'; value: AnimalType; variant?: string; worn?: Worn }
  | { type: 'custom'; value: string }
  | { type: 'image'; value: string }

export type AnimalType =
  | 'fox' | 'koala' | 'frog' | 'owl' | 'wolf' | 'octopus'
  | 'bear' | 'penguin' | 'rabbit' | 'cat' | 'raccoon' | 'panda'
  | 'dragon' | 'unicorn' | 'phoenix'

export const ANIMAL_TYPES: AnimalType[] = [
  'fox', 'koala', 'frog', 'owl', 'wolf', 'octopus',
  'bear', 'penguin', 'rabbit', 'cat', 'raccoon', 'panda',
  'dragon', 'unicorn', 'phoenix',
]

export function parseAvatarUrl(url: string): AvatarData {
  if (!url) return { type: 'color', value: '#475569' }
  if (url.startsWith('{')) {
    try {
      const parsed = JSON.parse(url)
      if (parsed.type === 'color') return { type: 'color', value: parsed.value }
      if (parsed.type === 'animal') {
        const animal: Extract<AvatarData, { type: 'animal' }> = {
          type: 'animal',
          value: parsed.value as AnimalType,
          variant: typeof parsed.variant === 'string' ? parsed.variant : undefined,
        }
        const worn = readWorn(parsed)
        if (worn.hat || worn.glasses || worn.necklace) animal.worn = worn
        return animal
      }
      if (parsed.type === 'custom') return { type: 'custom', value: parsed.value }
    } catch { /* fall through */ }
  }
  return { type: 'image', value: url }
}

export function serializeAvatar(data: AvatarData): string {
  if (data.type === 'color') return JSON.stringify({ type: 'color', value: data.value })
  if (data.type === 'animal') {
    const payload: { type: 'animal'; value: AnimalType; variant?: string } & Worn = { type: 'animal', value: data.value }
    if (data.variant) payload.variant = data.variant
    if (data.worn?.hat) payload.hat = data.worn.hat
    if (data.worn?.glasses) payload.glasses = data.worn.glasses
    if (data.worn?.necklace) payload.necklace = data.worn.necklace
    return JSON.stringify(payload)
  }
  if (data.type === 'custom') return JSON.stringify({ type: 'custom', value: data.value })
  return data.value
}

export const ANIMAL_LABELS: Record<AnimalType, string> = {
  fox: 'Fox',
  koala: 'Koala',
  frog: 'Frog',
  owl: 'Owl',
  wolf: 'Wolf',
  octopus: 'Octopus',
  bear: 'Bear',
  penguin: 'Penguin',
  rabbit: 'Rabbit',
  cat: 'Cat',
  raccoon: 'Raccoon',
  panda: 'Panda',
  dragon: 'Dragon',
  unicorn: 'Unicorn',
  phoenix: 'Phoenix',
}

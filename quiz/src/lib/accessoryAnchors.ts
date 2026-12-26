// Where an item sits on each character's head (lib/cosmeticArt.ts draws
// them, components/AnimalIcon.tsx places them), read off each drawing in
// the 64-unit viewBox. Kept apart from the drawings so the component module
// exports components only.

import type { AnimalType } from './avatar'

export interface AccessoryAnchor {
  /** Where a hat's base sits: the top of the skull, between the ears. */
  crownY: number
  /** The eyes' centres, at x = 32 ± eyeDX. */
  eyeY: number
  eyeDX: number
  /** Where a necklace hangs: the bottom of the head, on its outline. */
  neckY: number
  /** A hat's size, 1 for a head about 40 units across. */
  hatScale?: number
  /** A lens's radius (default 5). */
  lensR?: number
  /** Half the necklace's width (default 12): where it meets the jaw. */
  neckDX?: number
  /** How far up the jaw the necklace's ends reach above neckY (default 6). */
  neckRise?: number
}

export const ACCESSORY_ANCHORS: Record<AnimalType, AccessoryAnchor> = {
  fox: { crownY: 19, eyeY: 27, eyeDX: 9, neckY: 57, hatScale: 0.9, neckDX: 10, neckRise: 9 },
  koala: { crownY: 18.5, eyeY: 34, eyeDX: 8.5, neckY: 54.5, neckDX: 13, neckRise: 6 },
  frog: { crownY: 12.5, eyeY: 22, eyeDX: 12, neckY: 53, hatScale: 0.9, lensR: 7.4, neckDX: 15, neckRise: 5 },
  owl: { crownY: 16, eyeY: 32, eyeDX: 8.5, neckY: 57, lensR: 6.4, neckDX: 13, neckRise: 3 },
  wolf: { crownY: 21, eyeY: 30, eyeDX: 9.5, neckY: 56, hatScale: 0.9, neckDX: 10, neckRise: 9 },
  octopus: { crownY: 9, eyeY: 29.5, eyeDX: 6.5, neckY: 43, hatScale: 0.95, lensR: 5.6, neckDX: 14, neckRise: 6 },
  bear: { crownY: 15.5, eyeY: 32, eyeDX: 8.5, neckY: 56, hatScale: 1.05, neckDX: 14, neckRise: 6 },
  penguin: { crownY: 11, eyeY: 30, eyeDX: 6, neckY: 49, hatScale: 0.95, lensR: 4.6, neckDX: 13, neckRise: 6.5 },
  rabbit: { crownY: 25, eyeY: 39, eyeDX: 7, neckY: 59, hatScale: 0.8, lensR: 4.6, neckDX: 13, neckRise: 5.5 },
  cat: { crownY: 20, eyeY: 35, eyeDX: 8, neckY: 56, hatScale: 0.95, neckDX: 14, neckRise: 6 },
  raccoon: { crownY: 18.5, eyeY: 35.5, eyeDX: 8.6, neckY: 57, hatScale: 0.95, lensR: 4.6, neckDX: 13, neckRise: 7 },
  panda: { crownY: 15.5, eyeY: 33.5, eyeDX: 7.5, neckY: 56, hatScale: 1.05, lensR: 5.6, neckDX: 14, neckRise: 6 },
  dragon: { crownY: 14, eyeY: 30, eyeDX: 8, neckY: 57, hatScale: 0.95, neckDX: 12, neckRise: 4.5 },
  unicorn: { crownY: 15, eyeY: 34, eyeDX: 6, neckY: 58.5, hatScale: 0.85, lensR: 4.6, neckDX: 10, neckRise: 4 },
  phoenix: { crownY: 18.5, eyeY: 35.5, eyeDX: 6.7, neckY: 55.5, hatScale: 0.9, lensR: 5.2, neckDX: 12, neckRise: 5.5 },
}

/** The tallest hat, in hat units: how much room a head leaves above it. */
const HAT_HEIGHT = 21
/** Where the top of a hat may reach. */
const HAT_TOP = 3.5

/**
 * How far a head is shrunk, about the circle's foot, so a hat fits above it.
 * The same for every hat, so changing hats never changes the head's size.
 */
export function hatRoom(animal: AnimalType): number {
  const a = ACCESSORY_ANCHORS[animal]
  const top = a.crownY - HAT_HEIGHT * (a.hatScale ?? 1)
  return Math.min(0.9, (64 - HAT_TOP) / (64 - top))
}


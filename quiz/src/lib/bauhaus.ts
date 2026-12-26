// The cosmetics' colours: one small set of flat, printed colours that every
// character, skin, item and banner is drawn in (components/AnimalIcon.tsx,
// components/BannerArt.tsx, over the shapes in
// lib/cosmeticArt.ts). The look is the Bauhaus poster: a few simple shapes,
// flat colour, no outlines, no gradients. A colour is picked from here, never
// typed as a new hex, so a shelf of characters reads as one set.
//
// The concept figures (Media/Figures/) are the same idea in ink alone; these
// are that idea in colour.

export const BAUHAUS = {
  ink: '#1B1A19',
  charcoal: '#3B3936',
  paper: '#F2EBDC',
  white: '#FBF8F1',
  red: '#D7372A',
  vermilion: '#E8692A',
  yellow: '#F4B531',
  ochre: '#C9862B',
  blue: '#1F4FA2',
  sky: '#78A9D6',
  navy: '#1C2B4C',
  green: '#28784B',
  mint: '#A6D2B2',
  pink: '#EEA3A4',
  rose: '#C2456A',
  violet: '#66459B',
  lilac: '#C2ADE1',
  brown: '#8A4B25',
  tan: '#D8B286',
  stone: '#A9A397',
} as const

export type BauhausColour = keyof typeof BAUHAUS

/** Every colour of the set, as hex: what a test holds the palettes to. */
export const BAUHAUS_HEXES: ReadonlySet<string> = new Set(Object.values(BAUHAUS))

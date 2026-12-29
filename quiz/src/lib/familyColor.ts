// The family colour (style guide §14.2): the one hue a group of things shares.
// On Apply a family is a practice area; everywhere else it is an exam, whose
// hue comes from `examColors.ts`. A cover, an icon tile, a bar and a chip may
// wear it. A button, a level square and anything beside an answer may not.
//
// A hue alone is not a readable colour: at one lightness a green is far
// brighter than a blue. So each hue gets the lightest tone that still clears
// the contrast it needs, worked out here and handed to CSS as variables.

import type { CSSProperties } from 'react'

/** Every family tone has this saturation. */
export const FAMILY_SATURATION = 78

/** The class that turns the variables from `familyStyle` into `--family`, `--family-solid` and `--family-tint` (index.css). */
export const FAMILY = 'family'

function channel(v: number): number {
  return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
}

/** Relative luminance (WCAG) of an HSL colour, lightness and saturation in percent. */
export function luminance(hue: number, saturation: number, lightness: number): number {
  const s = saturation / 100
  const l = lightness / 100
  const a = s * Math.min(l, 1 - l)
  const f = (n: number) => {
    const k = (n + hue / 30) % 12
    return l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))
  }
  return 0.2126 * channel(f(0)) + 0.7152 * channel(f(8)) + 0.0722 * channel(f(4))
}

export function contrast(a: number, b: number): number {
  const [hi, lo] = a > b ? [a, b] : [b, a]
  return (hi + 0.05) / (lo + 0.05)
}

const WHITE = 1
/** The dark theme's card with a tint over it, taken a little light so the margin is real. */
const DARK_SURFACE = luminance(0, 0, 14)
/** A tinted chip on a white card, taken a little dark for the same reason. */
const LIGHT_SURFACE = luminance(0, 0, 92)

export interface FamilyTones {
  /** Lightness of the solid tile, which carries a white icon: 3:1 against white. */
  solid: number
  /** Lightness of the colour as text or an icon in the light theme: 4.5:1 on a tinted chip. */
  inkLight: number
  /** The same in the dark theme. */
  inkDark: number
}

function normalise(hue: number): number {
  return ((hue % 360) + 360) % 360
}

/** The tones a hue is drawn in. Whole numbers, so the same hue gives the same style string. */
export function familyTones(hue: number): FamilyTones {
  const h = normalise(hue)
  const lum = (l: number) => luminance(h, FAMILY_SATURATION, l)
  let solid = 46
  while (solid > 10 && contrast(WHITE, lum(solid)) < 3) solid--
  let inkLight = 42
  while (inkLight > 10 && contrast(LIGHT_SURFACE, lum(inkLight)) < 4.5) inkLight--
  let inkDark = 62
  while (inkDark < 95 && contrast(lum(inkDark), DARK_SURFACE) < 4.5) inkDark++
  return { solid, inkLight, inkDark }
}

/** The inline style that gives an element, and everything inside it, a family's colour. Use with the `FAMILY` class. */
export function familyStyle(hue: number): CSSProperties {
  const tones = familyTones(hue)
  return {
    '--family-hue': String(Math.round(normalise(hue) * 10) / 10),
    '--family-solid-l': `${tones.solid}%`,
    '--family-ink-light-l': `${tones.inkLight}%`,
    '--family-ink-dark-l': `${tones.inkDark}%`,
  } as CSSProperties
}

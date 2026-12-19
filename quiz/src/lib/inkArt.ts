// The Ink pack: the proposed new default look for the Gem Shop's fifteen
// characters, their skins and items. It keeps every id the shop already sells
// (`fox`, `fox:arctic`, `hat:crown`) and only redraws them, so it can replace
// the Bauhaus art without touching anything a reader owns.
//
// It is drawn in the app's own terms: ink black and white (the redesign's
// Ink controls) with one colour per character, taken from the same wheel the
// exam accents step around, every head shown whole and upright, on the
// Actuarial Notes mark itself, a disc with its top-right corner cut away. The
// head sits over the cut, the way the letters sit in the logo.
//
// Same Shape data as lib/cosmeticArt.ts. Items reuse its drawings, recoloured
// into this set (`inkWornShapes`). Every colour is one of `INK`. Not wired in yet.

import type { AnimalType } from './avatar'
import { ANIMAL_TYPES } from './avatar'
import type { Worn } from './accessories'
import type { AccessoryAnchor } from './accessoryAnchors'
import { BAUHAUS as B } from './bauhaus'
import { both, circle, group, half, line, path, rect, tri, wornShapes, type Attrs, type Shape } from './cosmeticArt'

export const INK = {
  ink: '#111111',
  graphite: '#4D4D4D',
  slate: '#8A8A8A',
  grey: '#BDBDBD',
  fog: '#E3E3E3',
  paper: '#F2F2F2',
  white: '#FFFFFF',
  blue: '#2563EB',
  sky: '#38A3E8',
  teal: '#14A3A3',
  green: '#22A35A',
  lime: '#8CC63F',
  yellow: '#F5C518',
  amber: '#F59E0B',
  orange: '#F2711C',
  red: '#E5372B',
  rose: '#E5447A',
  pink: '#F5A3C0',
  violet: '#7C4DDB',
  purple: '#A23BD1',
  brown: '#9A5B34',
  tan: '#E0B98A',
  blueTint: '#DBE6FD',
  skyTint: '#D7EDFB',
  greenTint: '#D4F0DF',
  yellowTint: '#FDF1C4',
  orangeTint: '#FDE0CC',
  redTint: '#FAD4D1',
  roseTint: '#FAD3E1',
  violetTint: '#E3D8F8',
  tanTint: '#F5E8D8',
} as const

export type InkColour = keyof typeof INK
export const INK_HEXES: ReadonlySet<string> = new Set(Object.values(INK))

const I = INK

export interface InkPalette {
  /** The coat. */
  primary: string
  /** Markings: inner ears, a mask, a mane, a beak. */
  secondary: string
  /** The light parts: a muzzle, a face, a belly. */
  belly: string
  /** The plate. */
  ground: string
}

const pal = (primary: InkColour, secondary: InkColour, belly: InkColour, ground: InkColour): InkPalette =>
  ({ primary: I[primary], secondary: I[secondary], belly: I[belly], ground: I[ground] })

// A coloured head goes on a tint of its colour; a white or grey one on a full colour.
export const INK_PALETTES: Record<AnimalType, InkPalette> = {
  fox: pal('orange', 'ink', 'white', 'orangeTint'),
  koala: pal('slate', 'ink', 'white', 'skyTint'),
  frog: pal('green', 'ink', 'greenTint', 'yellowTint'),
  owl: pal('brown', 'amber', 'tan', 'tanTint'),
  wolf: pal('slate', 'ink', 'white', 'blueTint'),
  octopus: pal('violet', 'purple', 'white', 'violetTint'),
  bear: pal('brown', 'ink', 'tan', 'tanTint'),
  penguin: pal('ink', 'amber', 'white', 'sky'),
  rabbit: pal('fog', 'pink', 'white', 'rose'),
  cat: pal('amber', 'pink', 'white', 'yellowTint'),
  raccoon: pal('grey', 'ink', 'white', 'yellow'),
  panda: pal('white', 'ink', 'white', 'green'),
  dragon: pal('green', 'yellow', 'greenTint', 'redTint'),
  unicorn: pal('white', 'violet', 'pink', 'sky'),
  phoenix: pal('red', 'orange', 'white', 'yellowTint'),
}

/** Every skin the shop sells, by its existing id, in this set's colours. */
export const INK_SKINS: Record<string, InkPalette> = {
  'fox:crimson': pal('red', 'ink', 'white', 'redTint'),
  'fox:arctic': pal('white', 'slate', 'white', 'sky'),
  'koala:rose': pal('tan', 'ink', 'white', 'greenTint'),
  'koala:slate': pal('fog', 'ink', 'white', 'violet'),
  'frog:azure': pal('blue', 'ink', 'skyTint', 'yellowTint'),
  'frog:tropical': pal('red', 'ink', 'yellow', 'greenTint'),
  'owl:emerald': pal('tan', 'amber', 'white', 'blueTint'),
  'owl:snowy': pal('white', 'amber', 'fog', 'sky'),
  'wolf:shadow': pal('graphite', 'ink', 'fog', 'yellowTint'),
  'wolf:ivory': pal('white', 'slate', 'white', 'blue'),
  'octopus:coral': pal('rose', 'red', 'white', 'roseTint'),
  'octopus:abyss': pal('yellow', 'blue', 'white', 'blueTint'),
  'bear:black': pal('graphite', 'ink', 'tan', 'yellowTint'),
  'bear:polar': pal('white', 'ink', 'fog', 'blue'),
  'penguin:gentoo': pal('graphite', 'orange', 'white', 'yellow'),
  'penguin:emperor': pal('ink', 'yellow', 'white', 'red'),
  'rabbit:dutch': pal('graphite', 'pink', 'white', 'yellowTint'),
  'rabbit:snowshoe': pal('brown', 'pink', 'white', 'skyTint'),
  'cat:tuxedo': pal('ink', 'pink', 'white', 'redTint'),
  'cat:snowleopard': pal('fog', 'pink', 'white', 'blue'),
  'raccoon:blonde': pal('tan', 'brown', 'white', 'skyTint'),
  'raccoon:cozumel': pal('amber', 'ink', 'white', 'greenTint'),
  'panda:albino': pal('white', 'fog', 'white', 'rose'),
  'panda:qinling': pal('white', 'brown', 'white', 'yellow'),
}

export function inkPalette(animal: AnimalType, variant?: string): InkPalette {
  return (variant && INK_SKINS[`${animal}:${variant}`]) || INK_PALETTES[animal]
}

// ── Pieces ────────────────────────────────────────────────────────────────

const ell = (cx: number, cy: number, rx: number, ry: number, fill: string, deg = 0): Shape => {
  const a: Attrs = { cx, cy, rx, ry, fill }
  if (deg) a.transform = `rotate(${deg} ${cx} ${cy})`
  return { t: 'ellipse', a }
}
const when = (on: boolean, c: Shape[]): Shape[] => (on ? c : [])

/** One eye: ink, with a white highlight up and to the right. */
const eye = (x: number, y: number, r = 2.7): Shape[] =>
  [circle(x, y, r, I.ink), circle(+(x + r * 0.36).toFixed(2), +(y - r * 0.36).toFixed(2), +(r * 0.36).toFixed(2), I.white)]
const eyes = (y: number, dx: number, r = 2.7): Shape[] => [...eye(32 - dx, y, r), ...eye(32 + dx, y, r)]
/** A white eye with an ink pupil: for a face whose eyes sit on dark fur. */
const lit = (x: number, y: number, r: number): Shape[] => [circle(x, y, r, I.white), ...eye(x, y, r * 0.55)]
const mouth = (y: number): Shape => line(`M29.2 ${y}q2.8 2.4 5.6 0`, I.ink, 1.3, 'round')

// ── The characters ────────────────────────────────────────────────────────

type Draw = (p: InkPalette, d: boolean) => Shape[]

const fox: Draw = (p, d) => [
  ...both([tri('13,13 27.5,22 15,30', p.primary), ...when(d, [tri('16,18 23.5,22.6 16.8,26.4', p.secondary)])]),
  circle(32, 38, 18.5, p.primary),
  path('M17 42Q24 38.5 32 43Q40 38.5 47 42Q45 54 32 56.5Q19 54 17 42Z', p.belly),
  ...eyes(36.5, 7),
  ell(32, 45, 2.5, 1.8, I.ink),
  ...when(d, [mouth(48)]),
]

const koala: Draw = (p, d) => [
  ...both([circle(13.5, 28, 9.5, p.primary), ...when(d, [circle(13.5, 28, 5.5, p.belly)])]),
  circle(32, 39, 19, p.primary),
  ...when(d, [ell(32, 52, 8, 4, p.belly)]),
  ...eyes(35, 9),
  rect(28, 37, 8, 11, p.secondary, 4),
]

const frog: Draw = (p, d) => [
  ...both([circle(21, 23, 8.5, p.primary), ...lit(21, 23, 5.6)]),
  ell(32, 40, 22, 16, p.primary),
  ...when(d, [ell(32, 49, 14, 6.5, p.belly), circle(29, 37, 0.9, I.ink), circle(35, 37, 0.9, I.ink)]),
  line('M23 42Q32 48 41 42', I.ink, 1.6, 'round'),
]

const owl: Draw = (p, d) => [
  ...both([tri('13,8 25,17 13,20', p.primary)]),
  rect(12, 15, 40, 44, p.primary, 18),
  ...when(d, [ell(32, 51, 12, 8, p.belly)]),
  ...both([...lit(24, 34, 8.5)]),
  tri('29,40 35,40 32,46', p.secondary),
]

const wolf: Draw = (p, d) => [
  ...both([tri('14,10 27,21 13.5,26', p.primary), ...when(d, [tri('16.5,15 22.5,20.5 16,22.5', p.secondary)])]),
  path('M12.5 31Q12.5 21 22 21H42Q51.5 21 51.5 31V38Q50 53 32 57Q14 53 12.5 38Z', p.primary),
  path('M21 42Q32 35.5 43 42Q41 54 32 56.5Q23 54 21 42Z', p.belly),
  ...eyes(34, 8.5),
  ell(32, 45.5, 2.8, 1.9, I.ink),
  ...when(d, [mouth(49)]),
]

const octopus: Draw = (p, d) => [
  ...[11, 21.5, 34, 44.5].map((x, i) => rect(x, 32, 8.5, i === 0 || i === 3 ? 20 : 24, p.primary, 4.25)),
  circle(32, 28, 18, p.primary),
  ...when(d, [circle(24, 15, 2.4, p.secondary), circle(39, 14, 1.8, p.secondary), circle(43, 19.5, 1.4, p.secondary)]),
  ...both([...lit(25, 29, 5.6)]),
  line('M28 37Q32 40 36 37', I.ink, 1.4, 'round'),
]

const bear: Draw = (p, d) => [
  ...both([circle(15, 20, 7.5, p.primary), ...when(d, [circle(15, 20, 4, p.belly)])]),
  circle(32, 38, 20, p.primary),
  ell(32, 46, 9.5, 7.5, p.belly),
  ...eyes(34, 8.5),
  ell(32, 42.5, 3.4, 2.4, I.ink),
  ...when(d, [mouth(47)]),
]

const penguin: Draw = (p, d) => [
  half(32, 66, 20, 'up', p.primary),
  ...when(d, [half(32, 66, 12, 'up', p.belly)]),
  circle(32, 32, 19, p.primary),
  ...both([circle(26, 32, 8, p.belly)]),
  tri('18.5,34 45.5,34 32,49', p.belly),
  ...eyes(32, 6),
  path('M28 38L32 36L36 38L32 43Z', p.secondary),
]

const rabbit: Draw = (p, d) => [
  ...both([rect(17, 2, 10, 32, p.primary, 5), ...when(d, [rect(19.5, 6, 5, 22, p.secondary, 2.5)])]),
  circle(32, 42, 18, p.primary),
  ell(32, 49, 7.5, 5.5, p.belly),
  ...eyes(39, 7),
  tri('29.6,45 34.4,45 32,47.6', p.secondary),
]

const cat: Draw = (p, d) => [
  ...both([tri('11,8 27,20 11,28', p.primary), ...when(d, [tri('14,14 22,20 14,24', p.secondary)])]),
  ell(32, 39, 21, 18, p.primary),
  ...both([circle(28.5, 46.5, 4.6, p.belly)]),
  ...eyes(36, 8),
  tri('29.6,42.4 34.4,42.4 32,45', p.secondary),
  ...when(d, both([line('M22 45L9 43M22 48.5L10 50', I.ink, 1)])),
]

const raccoon: Draw = (p, d) => [
  ...both([tri('11,8 27,19 12,27', p.primary), ...when(d, [tri('14,14 21,19 14,22', p.belly)])]),
  circle(32, 39, 19.5, p.primary),
  rect(10, 30, 44, 12, p.secondary, 6),
  ...both([...lit(23.5, 36, 3.6)]),
  half(32, 44, 10, 'down', p.belly),
  circle(32, 46.5, 2.6, I.ink),
]

const panda: Draw = (p, d) => [
  ...both([circle(16, 19, 7.5, p.secondary)]),
  circle(32, 38, 20, p.primary),
  ...both([ell(24, 36, 5.6, 7, p.secondary, 25), ...lit(24.5, 35.5, 2.6)]),
  ell(32, 44, 3, 2, I.ink),
  ...when(d, [mouth(47.4)]),
]

const dragon: Draw = (p, d) => [
  ...both([tri('20,18 12,4 26,14', p.secondary)]),
  ...when(d, [tri('27,16 32,8 37,16', p.secondary)]),
  rect(13, 16, 38, 30, p.primary, 14),
  rect(18, 34, 28, 22, p.primary, 10),
  rect(21, 44, 22, 11, p.belly, 5.5),
  ...both([circle(28, 48, 1.4, I.ink)]),
  ...both([circle(23.5, 30, 3.8, I.yellow), rect(22.7, 27, 1.6, 6, I.ink, 0.8)]),
]

const unicorn: Draw = (p, d) => [
  half(19, 24, 7.5, 'left', p.secondary),
  half(19, 38, 7.5, 'left', p.secondary),
  ...when(d, [half(19, 51, 6.5, 'left', p.secondary)]),
  ...both([tri('20,20 22,8 28,17', p.primary)]),
  tri('29,18 32,1 35,18', I.yellow),
  ...when(d, [rect(30, 6, 4, 1.4, I.amber), rect(29.4, 11, 5.2, 1.4, I.amber)]),
  rect(18, 15, 28, 43, p.primary, 14),
  tri('22,15 38,15 28,25', p.secondary),
  ell(32, 50, 12, 8, p.belly),
  ...eyes(33, 7),
  ...both([circle(28.5, 51, 1.2, I.ink)]),
]

const phoenix: Draw = (p, d) => [
  ...both([tri('22,22 14,5 30,17', p.secondary), ...when(d, [tri('16,33 3,25 17,27', p.secondary)])]),
  tri('27,21 32,2 37,21', I.yellow),
  circle(32, 38, 19, p.primary),
  ...both([circle(25.5, 37, 6, p.belly)]),
  ...eyes(37, 6.5),
  tri('28.5,42 35.5,42 32,50', I.yellow),
]

const DRAW: Record<AnimalType, Draw> = {
  fox, koala, frog, owl, wolf, octopus, bear, penguin, rabbit, cat, raccoon, panda, dragon, unicorn, phoenix,
}

export function inkShapes(animal: AnimalType, p: InkPalette, detail = true): Shape[] {
  return DRAW[animal](p, detail)
}

/** The Actuarial Notes mark: a disc with its top-right corner cut away on the diagonal. */
export function markPlate(fill: string): Shape {
  return path('M27.5 0.3L63.7 36A32 32 0 1 1 27.5 0.3Z', fill)
}

export const INK_ANCHORS: Record<AnimalType, AccessoryAnchor> = {
  fox: { crownY: 20, eyeY: 36.5, eyeDX: 7, neckY: 56.5, hatScale: 0.9, neckDX: 12, neckRise: 6 },
  koala: { crownY: 20, eyeY: 35, eyeDX: 9, neckY: 57.5, neckDX: 13, neckRise: 6 },
  frog: { crownY: 15, eyeY: 23, eyeDX: 11, neckY: 55.5, hatScale: 0.9, lensR: 7, neckDX: 15, neckRise: 5 },
  owl: { crownY: 16, eyeY: 34, eyeDX: 8, neckY: 58.5, lensR: 6.4, neckDX: 13, neckRise: 3 },
  wolf: { crownY: 21, eyeY: 34, eyeDX: 8.5, neckY: 57, hatScale: 0.9, neckDX: 11, neckRise: 8 },
  octopus: { crownY: 10, eyeY: 29, eyeDX: 7, neckY: 44, hatScale: 0.95, lensR: 5.6, neckDX: 14, neckRise: 6 },
  bear: { crownY: 18, eyeY: 34, eyeDX: 8.5, neckY: 57.5, hatScale: 1.05, neckDX: 14, neckRise: 6 },
  penguin: { crownY: 13, eyeY: 32, eyeDX: 6, neckY: 50, hatScale: 0.95, lensR: 4.6, neckDX: 13, neckRise: 6.5 },
  rabbit: { crownY: 24.5, eyeY: 39, eyeDX: 7, neckY: 59.5, hatScale: 0.8, lensR: 4.6, neckDX: 12, neckRise: 5 },
  cat: { crownY: 21, eyeY: 36, eyeDX: 8, neckY: 56.5, hatScale: 0.95, neckDX: 14, neckRise: 6 },
  raccoon: { crownY: 19.5, eyeY: 36, eyeDX: 8.5, neckY: 58, hatScale: 0.95, lensR: 4.6, neckDX: 13, neckRise: 7 },
  panda: { crownY: 18, eyeY: 35.5, eyeDX: 7.5, neckY: 57.5, hatScale: 1.05, lensR: 5.4, neckDX: 14, neckRise: 6 },
  dragon: { crownY: 16, eyeY: 30, eyeDX: 8.5, neckY: 56, hatScale: 0.95, neckDX: 12, neckRise: 4 },
  unicorn: { crownY: 15, eyeY: 33, eyeDX: 7, neckY: 57.5, hatScale: 0.85, lensR: 4.6, neckDX: 10, neckRise: 4 },
  phoenix: { crownY: 19, eyeY: 37, eyeDX: 6.5, neckY: 56.5, hatScale: 0.9, lensR: 5, neckDX: 12, neckRise: 5 },
}

// ── What a character wears ────────────────────────────────────────────────

// The shop's items keep their shapes and take this set's colours.
const RECOLOUR: Record<string, string> = {
  [B.ink]: I.ink, [B.charcoal]: I.graphite, [B.paper]: I.paper, [B.white]: I.white,
  [B.red]: I.red, [B.vermilion]: I.orange, [B.yellow]: I.yellow, [B.ochre]: I.amber,
  [B.blue]: I.blue, [B.sky]: I.sky, [B.navy]: I.ink, [B.green]: I.green, [B.mint]: I.greenTint,
  [B.pink]: I.pink, [B.rose]: I.rose, [B.violet]: I.violet, [B.lilac]: I.violetTint,
  [B.brown]: I.brown, [B.tan]: I.tan, [B.stone]: I.grey,
}
const recolour = (shapes: Shape[]): Shape[] => shapes.map(s => {
  const a = { ...s.a }
  for (const k of ['fill', 'stroke']) if (typeof a[k] === 'string' && RECOLOUR[a[k] as string]) a[k] = RECOLOUR[a[k] as string]
  return { ...s, a, ...(s.c ? { c: recolour(s.c) } : {}) }
})

export function inkWornShapes(animal: AnimalType, worn: Worn, detail = true): Shape[] {
  return recolour(wornShapes(INK_ANCHORS[animal], worn, detail))
}

const HAT_HEIGHT = 21

function hatRoom(a: AccessoryAnchor): number {
  const top = a.crownY - HAT_HEIGHT * (a.hatScale ?? 1)
  return Math.min(0.9, (64 - 3.5) / (64 - top))
}

/** A whole icon: the mark, the head upright on it, and what it wears. */
export function inkIconShapes(animal: AnimalType, p: InkPalette, worn: Worn = {}, detail = true): Shape[] {
  const head = [...inkShapes(animal, p, detail), ...inkWornShapes(animal, worn, detail)]
  const room = worn.hat ? hatRoom(INK_ANCHORS[animal]) : 1
  const zoom = worn.hat ? 0.9 : 0.9
  return [
    markPlate(p.ground),
    group(room === 1 ? head : [group(head, { transform: `translate(32 64) scale(${room}) translate(-32 -64)` })],
      { transform: `translate(32 ${32 + (worn.hat ? 2 : 2.5)}) scale(${zoom}) translate(-32 -32)` }),
  ]
}

export { ANIMAL_TYPES as INK_ANIMALS }

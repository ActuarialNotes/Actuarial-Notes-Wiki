// The Ink pack: the proposed new default look for the Gem Shop's fifteen
// characters, their skins and items. It keeps every id the shop already sells
// (`fox`, `fox:arctic`, `hat:crown`) and only redraws them, so it can replace
// the Bauhaus art without touching anything a reader owns.
//
// It is drawn in the app's own terms: ink black and white (the redesign's
// Ink controls) with one colour per character, taken from the same wheel the
// exam accents step around. Every character is built on one template (the
// same bust, head and face) with an ink outline, on the Actuarial Notes mark
// itself, a disc with its top-right corner cut away; ears and horns rise into
// the cut.
//
// Same Shape data as lib/cosmeticArt.ts. Items reuse its drawings, recoloured
// into this set (`inkWornShapes`). Every colour is one of `INK`. Not wired in yet.

import type { AnimalType } from './avatar'
import { ANIMAL_TYPES } from './avatar'
import type { Worn } from './accessories'
import type { AccessoryAnchor } from './accessoryAnchors'
import { BAUHAUS as B } from './bauhaus'
import { both, circle, group, line, path, rect, tri, wornShapes, type Attrs, type Shape } from './cosmeticArt'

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
//
// Every character is built the same way, which is what makes fifteen of them
// read as one set: shoulders rising from the bottom of the plate, a head of
// about the same size in the same place, and one face (big low eyes, a small
// nose, a "w" mouth, a blush) at the same height. Animals differ by their ears,
// markings and colour. Silhouettes carry an ink outline; markings inside them
// don't.

const W = 1.8
/** The ink outline on a silhouette. */
const o = (s: Shape, w = W): Shape => ({ ...s, a: { ...s.a, stroke: I.ink, 'stroke-width': w, 'stroke-linejoin': 'round' } })

const ell = (cx: number, cy: number, rx: number, ry: number, fill: string, deg = 0): Shape => {
  const a: Attrs = { cx, cy, rx, ry, fill }
  if (deg) a.transform = `rotate(${deg} ${cx} ${cy})`
  return { t: 'ellipse', a }
}
const when = (on: boolean, c: Shape[]): Shape[] => (on ? c : [])
const fade = (s: Shape, opacity: number): Shape => ({ ...s, a: { ...s.a, opacity } })

/** The face's height; eyes sit 7.5 either side of the middle. */
const FACE = 38.5
const EDX = 7.5

/** One eye: an upright ink oval with a white glint. */
const eye = (x: number, y: number, s = 1.15): Shape[] =>
  [ell(x, y, 2.3 * s, 2.8 * s, I.ink), circle(+(x + 0.8 * s).toFixed(2), +(y - 1 * s).toFixed(2), +(0.9 * s).toFixed(2), I.white)]
const eyes = (y = FACE, dx = EDX): Shape[] => [...eye(32 - dx, y), ...eye(32 + dx, y)]
/** An eye on dark fur: a white ring round it. */
const ringed = (x: number, y: number): Shape[] => [circle(x, y, 3.6, I.white), ...eye(x, y, 0.95)]
const nose = (y: number, fill: string = I.ink): Shape =>
  path(`M29.6 ${y - 1.1}h4.8q1 0 .3.8l-1.9 1.9q-.8.8-1.6 0l-1.9-1.9q-.7-.8.3-.8z`, fill)
const mouth = (y: number): Shape => line(`M29.2 ${y}q1.4 1.5 2.8 0q1.4 1.5 2.8 0`, I.ink, 1.2, 'round')
const blush = (y: number, dx = 13): Shape[] => both([fade(ell(32 - dx, y, 2.8, 1.6, I.pink), 0.75)])
/** Eyes, nose, mouth and blush, the same on every animal. */
const face = (d: boolean, y = FACE, noseFill: string = I.ink, dx = EDX): Shape[] => [
  ...when(d, blush(y + 5.5)),
  ...eyes(y, dx),
  nose(y + 5.2, noseFill),
  ...when(d, [mouth(y + 7.6)]),
]

/** Shoulders filling the bottom of the plate, cut along its edge. */
const shoulders = (fill: string, top = 48): Shape =>
  o(path(`M10.8 56C12.5 ${top + 2} 20 ${top} 32 ${top}S51.5 ${top + 2} 53.2 56A32 32 0 0 1 10.8 56Z`, fill))
const chest = (fill: string): Shape => path('M25 51Q32 54 39 51Q42 57.5 38.6 63.3A32 32 0 0 1 25.4 63.3Q22 57.5 25 51Z', fill)
const bust = (coat: string, front: string): Shape[] => [shoulders(coat), chest(front)]
const HEAD = (fill: string, cy = 37, rx = 19.5, ry = 16.5): Shape => o(ell(32, cy, rx, ry, fill))

// ── The characters ────────────────────────────────────────────────────────

type Draw = (p: InkPalette, d: boolean) => Shape[]

const fox: Draw = (p, d) => [
  ...bust(p.primary, p.belly),
  ...both([o(path('M14 31L15 8.5L28.5 22Z', p.primary)), ...when(d, [path('M17.2 26L17.8 14.5L24.6 21.4Z', p.secondary)])]),
  o(path('M13 37Q13 20.5 32 20.5Q51 20.5 51 37L54.5 45.5Q45 54 32 54Q19 54 9.5 45.5L13 37Z', p.primary)),
  path('M11.6 45.2Q20 38.5 27 41.6Q30 43 32 43Q34 43 37 41.6Q44 38.5 52.4 45.2Q44.5 53.1 32 53.1Q19.5 53.1 11.6 45.2Z', p.belly),
  ...face(d),
]

const wolf: Draw = (p, d) => [
  ...bust(p.primary, p.belly),
  ...both([o(path('M15 30L17.5 5L29 21Z', p.primary)), ...when(d, [path('M18.4 25L19.8 11.5L25.6 20.4Z', p.secondary)])]),
  o(path('M13 36Q13 20.5 32 20.5Q51 20.5 51 36L55.5 40.5L51.5 43L54.5 47Q44 54.5 32 54.5Q20 54.5 9.5 47L12.5 43L8.5 40.5Z', p.primary)),
  path('M19.5 45Q25.5 40.5 32 43.5Q38.5 40.5 44.5 45Q41.5 53.6 32 53.6Q22.5 53.6 19.5 45Z', p.belly),
  ...when(d, [path('M32 21.5L34.2 28L32 30.5L29.8 28Z', p.belly)]),
  ...face(d),
]

const koala: Draw = (p, d) => [
  ...bust(p.primary, p.belly),
  ...both([o(circle(14, 27, 10, p.primary)), circle(14.6, 27.6, 6, p.belly)]),
  HEAD(p.primary, 38),
  ...when(d, blush(44.5, 13.5)),
  ...eyes(FACE, 9),
  o(rect(28.2, 38.5, 7.6, 10, p.secondary, 3.8), 1.2),
  ...when(d, [mouth(50.6)]),
]

const frog: Draw = (p, d) => [
  ...bust(p.primary, p.belly),
  ...both([o(circle(23, 29.5, 7.8, p.primary))]),
  o(ell(32, 41, 21.5, 13.5, p.primary)),
  ...both([circle(23, 29.5, 5, I.white), ...eye(23, 30, 0.9)]),
  ...when(d, [...blush(45.5, 14), circle(29.6, 40, 0.8, I.ink), circle(34.4, 40, 0.8, I.ink)]),
  line('M23.5 44.5Q32 50.5 40.5 44.5', I.ink, 1.5, 'round'),
]

const owl: Draw = (p, d) => [
  shoulders(p.primary, 46),
  ...when(d, [chest(p.belly), ...[54, 59].flatMap(y => [line(`M28.5 ${y}l1.75 1.6l1.75-1.6l1.75 1.6l1.75-1.6`, p.primary, 1.1, 'round')])]),
  ...both([o(path('M13.5 27L12 8.5L26 19Z', p.primary))]),
  o(rect(12, 17, 40, 37, p.primary, 17)),
  ...both([o(circle(24.5, 37.5, 7.6, p.belly), 1.2)]),
  ...when(d, blush(46, 13.5)),
  ...eyes(FACE, EDX),
  o(path('M29.4 42.5H34.6L32 47.5Z', p.secondary), 1.2),
]

const octopus: Draw = (p, d) => [
  ...[[13, 8], [21.5, 3], [34, -3], [42.5, -8]].map(([x, r]) =>
    o({ t: 'rect', a: { x, y: 38, width: 8.5, height: 22, rx: 4.25, fill: p.primary, transform: `rotate(${r} ${x + 4.25} 38)` } })),
  o(path('M12.5 37Q12.5 15 32 15Q51.5 15 51.5 37Q51.5 49 32 49Q12.5 49 12.5 37Z', p.primary)),
  ...when(d, [circle(23, 22, 2.4, p.secondary), circle(38.5, 20, 1.8, p.secondary), circle(43.5, 25, 1.4, p.secondary)]),
  ...face(d, 35),
]

const bear: Draw = (p, d) => [
  ...bust(p.primary, p.belly),
  ...both([o(circle(15.5, 22.5, 7.6, p.primary)), circle(15.8, 22.8, 4, p.belly)]),
  HEAD(p.primary),
  ...when(d, blush(44, 13.5)),
  ...eyes(37.5, 8),
  o(ell(32, 45.5, 7.6, 5.6, p.belly), 1.2),
  nose(43.4),
  ...when(d, [mouth(46.2)]),
]

const penguin: Draw = (p, d) => [
  ...bust(p.primary, p.belly),
  HEAD(p.primary, 36.5, 19.5, 17.5),
  path('M32 29Q26 21.5 20 26.5Q14.5 32.5 17 42Q21 52.5 32 53Q43 52.5 47 42Q49.5 32.5 44 26.5Q38 21.5 32 29Z', p.belly),
  ...when(d, blush(44, 12)),
  ...eyes(),
  o(path('M28.2 43.2L32 41.4L35.8 43.2L32 47.2Z', p.secondary), 1.2),
]

const rabbit: Draw = (p, d) => [
  ...bust(p.primary, p.belly),
  ...both([o(rect(17.5, 2.5, 10, 31, p.primary, 5)), ...when(d, [rect(20, 6.5, 5, 22, p.secondary, 2.5)])]),
  HEAD(p.primary, 38.5, 19, 15.5),
  o(ell(32, 46.5, 6.5, 4.6, p.belly), 1.2),
  ...face(d, 39, p.secondary),
]

const cat: Draw = (p, d) => [
  ...bust(p.primary, p.belly),
  ...both([o(path('M12.5 32L13.5 8L28.5 21.5Z', p.primary)), ...when(d, [path('M16 26.5L16.8 14L24.5 20.8Z', p.secondary)])]),
  HEAD(p.primary, 38, 20.5, 16),
  ...both([circle(29, 45.5, 3.8, p.belly)]),
  ...when(d, both([line('M18 44L7.5 42.5M18 47.5L8.5 49.5', I.ink, 1.1, 'round')])),
  ...face(d, FACE, p.secondary),
]

const raccoon: Draw = (p, d) => [
  ...bust(p.primary, p.belly),
  ...both([o(path('M13 31L14 9.5L27.5 22Z', p.primary)), ...when(d, [path('M16.4 26L17 15L23.6 21.6Z', p.secondary)])]),
  o(path('M13 37Q13 20.5 32 20.5Q51 20.5 51 37L54.5 45.5Q45 54 32 54Q19 54 9.5 45.5L13 37Z', p.primary)),
  path('M10.8 38Q14 31.5 22 32Q28 32.5 32 35.5Q36 32.5 42 32Q50 31.5 53.2 38Q50 44.5 42 44.5Q36 44.5 32 41.5Q28 44.5 22 44.5Q14 44.5 10.8 38Z', p.secondary),
  ...ringed(32 - EDX, FACE), ...ringed(32 + EDX, FACE),
  o(ell(32, 47.5, 6.8, 5, p.belly), 1.2),
  nose(45.3),
  ...when(d, [mouth(48.2)]),
]

const panda: Draw = (p, d) => [
  ...bust(p.secondary, p.primary),
  ...both([o(circle(15.5, 22.5, 7.6, p.secondary))]),
  HEAD(p.primary),
  ...both([ell(24.2, 38.8, 5.2, 6.6, p.secondary, 30)]),
  ...ringed(32 - EDX, FACE), ...ringed(32 + EDX, FACE),
  ...when(d, blush(45, 13.5)),
  nose(43.8),
  ...when(d, [mouth(46.4)]),
]

const dragon: Draw = (p, d) => [
  ...bust(p.primary, p.belly),
  ...when(d, [line('M27 55.5H37M26.4 59.5H37.6', p.primary, 1.1, 'round')]),
  ...both([o(path('M18.5 25Q10 15 12 5Q19 14 26 21Z', p.secondary))]),
  ...[[27, 22.5], [32, 20.8], [37, 22.5]].map(([x, y]) => o(tri(`${x - 2.6},${y + 1} ${x},${y - 5} ${x + 2.6},${y + 1}`, p.secondary), 1.2)),
  HEAD(p.primary),
  o(ell(32, 46, 10, 6.5, p.primary), 1.2),
  ...when(d, [...blush(44, 14), circle(29, 44.6, 0.9, I.ink), circle(35, 44.6, 0.9, I.ink)]),
  ...eyes(37),
  ...when(d, [line('M29.2 48.6q2.8 2 5.6 0', I.ink, 1.2, 'round')]),
]

const unicorn: Draw = (p, d) => [
  ...bust(p.primary, p.belly),
  o(path('M31 21Q11 17 8.5 33Q7 46 14 56Q14 47 16 42Q11 47 11.5 41Q13 33 19 30Q23 26 31 25Z', p.secondary)),
  ...both([o(path('M18 29L20 12.5L28 22.5Z', p.primary)), ...when(d, [path('M20.6 24.5L21.6 17L25.4 22Z', p.belly)])]),
  o(path('M28.6 23L32 2.5L35.4 23Z', I.yellow)),
  ...when(d, [line('M30.4 16.2L33.8 14.4M29.6 20.4L34.4 18', I.amber, 1.1, 'round')]),
  HEAD(p.primary, 39, 18.5, 15.5),
  path('M32 24Q22.5 23.5 19.5 33Q26.5 28.5 34.5 29.5Z', p.secondary),
  o(ell(32, 47.5, 9.5, 5.4, p.belly), 1.2),
  ...when(d, [circle(28.8, 47.5, 0.9, I.ink), circle(35.2, 47.5, 0.9, I.ink)]),
  ...when(d, blush(44.5, 13)),
  ...eyes(39),
]

const phoenix: Draw = (p, d) => [
  shoulders(p.primary),
  ...both([o(path('M10.8 56C12 51 16.5 49 22 49.5Q18.5 56 20.5 62.6A32 32 0 0 1 10.8 56Z', p.secondary))]),
  ...both([o(path('M27 23Q17 17 17.5 6Q24 13 30 21Z', p.secondary))]),
  o(path('M32 23Q26.5 13 32 2Q37.5 13 32 23Z', I.yellow)),
  HEAD(p.primary),
  ...when(d, blush(45, 13)),
  ...eyes(),
  o(path('M28.4 43H35.6L32 48.6Z', I.yellow), 1.2),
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
  fox: { crownY: 21, eyeY: 38.5, eyeDX: 7.5, neckY: 54, hatScale: 0.9, neckDX: 12, neckRise: 5 },
  koala: { crownY: 21.5, eyeY: 38.5, eyeDX: 9, neckY: 54.5, neckDX: 12, neckRise: 5 },
  frog: { crownY: 22, eyeY: 30, eyeDX: 9, neckY: 54.5, hatScale: 0.95, lensR: 5.8, neckDX: 13, neckRise: 4 },
  owl: { crownY: 17.5, eyeY: 38.5, eyeDX: 7.5, neckY: 54, lensR: 6.2, neckDX: 13, neckRise: 4 },
  wolf: { crownY: 21, eyeY: 38.5, eyeDX: 7.5, neckY: 54.5, hatScale: 0.9, neckDX: 12, neckRise: 5 },
  octopus: { crownY: 15.5, eyeY: 35, eyeDX: 7.5, neckY: 49, hatScale: 0.95, neckDX: 14, neckRise: 4 },
  bear: { crownY: 21, eyeY: 37.5, eyeDX: 8, neckY: 53.5, hatScale: 1, neckDX: 12, neckRise: 5 },
  penguin: { crownY: 19.5, eyeY: 38.5, eyeDX: 7.5, neckY: 54, hatScale: 0.95, neckDX: 12, neckRise: 5 },
  rabbit: { crownY: 23.5, eyeY: 39, eyeDX: 7.5, neckY: 54, hatScale: 0.8, neckDX: 12, neckRise: 5 },
  cat: { crownY: 22.5, eyeY: 38.5, eyeDX: 7.5, neckY: 54, hatScale: 0.95, neckDX: 13, neckRise: 5 },
  raccoon: { crownY: 21, eyeY: 38.5, eyeDX: 7.5, neckY: 54, hatScale: 0.95, lensR: 4.6, neckDX: 12, neckRise: 5 },
  panda: { crownY: 21, eyeY: 38.5, eyeDX: 7.5, neckY: 53.5, hatScale: 1, lensR: 5, neckDX: 12, neckRise: 5 },
  dragon: { crownY: 21, eyeY: 37, eyeDX: 7.5, neckY: 53.5, hatScale: 0.95, neckDX: 12, neckRise: 5 },
  unicorn: { crownY: 23.5, eyeY: 39, eyeDX: 7.5, neckY: 54.5, hatScale: 0.85, neckDX: 12, neckRise: 5 },
  phoenix: { crownY: 21, eyeY: 38.5, eyeDX: 7.5, neckY: 53.5, hatScale: 0.9, neckDX: 12, neckRise: 5 },
}

// ── What a character wears ────────────────────────────────────────────────

// The shop's items keep their shapes and take this set's colours and outline.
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
  // Filled pieces take the characters' ink line, thinner; strokes and lenses don't.
  const fill = a.fill
  if (s.t !== 'g' && typeof fill === 'string' && fill !== 'none' && !fill.startsWith('rgba') && !a.stroke)
    Object.assign(a, { stroke: I.ink, 'stroke-width': 1.1, 'stroke-linejoin': 'round' })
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
  return [
    markPlate(p.ground),
    ...(room === 1 ? head : [group(head, { transform: `translate(32 64) scale(${room}) translate(-32 -64)` })]),
  ]
}

export { ANIMAL_TYPES as INK_ANIMALS }

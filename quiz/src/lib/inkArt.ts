// The Ink pack: the proposed new default look for the Gem Shop's fifteen
// characters, their skins and items. It keeps every id the shop already sells
// (`fox`, `fox:arctic`, `hat:crown`) and only redraws them, so it can replace
// the Bauhaus art without touching anything a reader owns.
//
// It is drawn in the app's own terms: ink black and white (the redesign's
// Ink controls) with one colour per character, taken from the same wheel the
// exam accents step around. Every character is built on one template (just
// the head, one face) with an ink outline, on the Actuarial Notes mark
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
import { both, circle, group, line, path, rect, wornShapes, type Attrs, type Shape } from './cosmeticArt'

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
// read as one set: just the head, filling the plate like the Bauhaus set, about
// the same size in the same place, and one face (big low eyes, a small
// nose, a "w" mouth) at the same height. Animals differ by their ears,
// markings and colour. Silhouettes carry an ink outline; markings inside them
// don't.

const W = 1.5
/** The ink outline on a silhouette. */
const o = (s: Shape, w = W): Shape => ({ ...s, a: { ...s.a, stroke: I.ink, 'stroke-width': w, 'stroke-linejoin': 'round' } })

const ell = (cx: number, cy: number, rx: number, ry: number, fill: string, deg = 0): Shape => {
  const a: Attrs = { cx, cy, rx, ry, fill }
  if (deg) a.transform = `rotate(${deg} ${cx} ${cy})`
  return { t: 'ellipse', a }
}
const when = (on: boolean, c: Shape[]): Shape[] => (on ? c : [])

/** The face's height; eyes sit 8 either side of the middle. */
const FACE = 38.5
const EDX = 8

/** The iris: a brighter neighbour of the coat's colour, so it never melts into the fur; sky blue for a neutral coat. */
const IRIS: Partial<Record<string, string>> = {
  [I.orange]: I.amber, [I.red]: I.amber, [I.amber]: I.yellow, [I.yellow]: I.amber, [I.green]: I.lime, [I.lime]: I.green,
  [I.brown]: I.amber, [I.tan]: I.brown, [I.violet]: I.pink, [I.purple]: I.pink, [I.rose]: I.pink, [I.blue]: I.sky,
  [I.sky]: I.blue, [I.teal]: I.sky,
}
const iris = (p: InkPalette): string => IRIS[p.primary] ?? I.sky

/**
 * One anime eye: a tall ink oval, a band of iris colour across its lower half,
 * a large glint up and to the left and a small one below, and a lash flicked
 * out at the outer corner. `side` is -1 for the eye on the left, 1 on the right.
 */
const eye = (x: number, y: number, c: string, side: -1 | 1, s = 1.12): Shape[] => {
  const rx = 3.2 * s, ry = 4.2 * s
  const r = (n: number) => +n.toFixed(2)
  return [
    ell(x, y, r(rx), r(ry), I.ink),
    ell(x, r(y + 1.7 * s), r(rx * 0.62), r(ry * 0.4), c),
    circle(r(x - 0.9 * s), r(y - 1.5 * s), r(1.45 * s), I.white),
    circle(r(x + 1.2 * s), r(y + 1.9 * s), r(0.6 * s), I.white),
    path(`M${r(x + side * rx * 0.45)} ${r(y - ry * 0.9)}L${r(x + side * (rx + 1.6 * s))} ${r(y - ry * 0.98)}L${r(x + side * rx * 0.95)} ${r(y - ry * 0.3)}Z`, I.ink),
  ]
}
const eyes = (p: InkPalette, y = FACE, dx = EDX): Shape[] => [...eye(32 - dx, y, iris(p), -1), ...eye(32 + dx, y, iris(p), 1)]
/** Eyes on dark fur: a white ring round each. */
const ringedEyes = (p: InkPalette, y = FACE, dx = EDX): Shape[] =>
  [-1, 1].flatMap(side => [ell(32 + side * dx, y + 0.4, 4.3, 5.1, I.white), ...eye(32 + side * dx, y, iris(p), side as -1 | 1, 0.9)])
const nose = (y: number, fill: string = I.ink): Shape =>
  path(`M30.2 ${y - 0.9}h3.6q.9 0 .3.7l-1.4 1.4q-.7.7-1.4 0l-1.4-1.4q-.6-.7.3-.7z`, fill)
const mouth = (y: number): Shape => line(`M29.8 ${y}q1.1 1.2 2.2 0q1.1 1.2 2.2 0`, I.ink, 1.1, 'round')
const blush = (y: number, dx = 12.5): Shape[] =>
  both([{ t: 'ellipse', a: { cx: 32 - dx, cy: y, rx: 2.7, ry: 1.4, fill: I.pink, opacity: 0.65 } }])
/** Eyes, blush, nose and mouth, the same on every animal. */
const face = (p: InkPalette, d: boolean, y = FACE, noseFill: string = I.ink, dx = EDX): Shape[] => [
  ...when(d, blush(y + 5.2, dx + 5)),
  ...eyes(p, y, dx),
  nose(y + 5.8, noseFill),
  ...when(d, [mouth(y + 8)]),
]

const HEAD = (fill: string, cy = 37, rx = 19.5, ry = 16.5): Shape => o(ell(32, cy, rx, ry, fill))

// ── The characters ────────────────────────────────────────────────────────

type Draw = (p: InkPalette, d: boolean) => Shape[]

const fox: Draw = (p, d) => [
  ...both([o(path('M14 31L15 8.5L28.5 22Z', p.primary)), ...when(d, [path('M17.2 26L17.8 14.5L24.6 21.4Z', p.secondary)])]),
  o(path('M13 37Q13 20.5 32 20.5Q51 20.5 51 37L54.5 45.5Q45 54 32 54Q19 54 9.5 45.5L13 37Z', p.primary)),
  path('M11.6 45.2Q20 38.5 27 41.6Q30 43 32 43Q34 43 37 41.6Q44 38.5 52.4 45.2Q44.5 53.1 32 53.1Q19.5 53.1 11.6 45.2Z', p.belly),
  ...face(p, d),
]

const wolf: Draw = (p, d) => [
  ...both([o(path('M15 30L17.5 5L29 21Z', p.primary)), ...when(d, [path('M18.4 25L19.8 11.5L25.6 20.4Z', p.secondary)])]),
  o(path('M13 36Q13 20.5 32 20.5Q51 20.5 51 36L55.5 40.5L51.5 43L54.5 47Q44 54.5 32 54.5Q20 54.5 9.5 47L12.5 43L8.5 40.5Z', p.primary)),
  path('M19.5 45Q25.5 40.5 32 43.5Q38.5 40.5 44.5 45Q41.5 53.6 32 53.6Q22.5 53.6 19.5 45Z', p.belly),
  ...face(p, d),
]

const koala: Draw = (p, d) => [
  ...both([o(circle(14, 27, 10, p.primary)), circle(14.6, 27.6, 6, p.belly)]),
  HEAD(p.primary, 38),
  ...eyes(p, FACE, 9),
  o(rect(28.2, 38.5, 7.6, 10, p.secondary, 3.8), 1.2),
  ...when(d, [mouth(50.6)]),
]

const frog: Draw = p => [
  ...both([o(circle(23, 29.5, 7.8, p.primary))]),
  o(ell(32, 41, 21.5, 13.5, p.primary)),
  circle(23, 29.5, 5.2, I.white), circle(41, 29.5, 5.2, I.white), ...eye(23, 30, iris(p), -1, 0.85), ...eye(41, 30, iris(p), 1, 0.85),
  line('M23.5 44.5Q32 50.5 40.5 44.5', I.ink, 1.5, 'round'),
]

const owl: Draw = p => [
  ...both([o(path('M13.5 27L12 8.5L26 19Z', p.primary))]),
  o(rect(12, 17, 40, 37, p.primary, 17)),
  ...both([o(circle(24.5, 37.5, 7.6, p.belly), 1.2)]),
  ...eyes(p, FACE, EDX),
  o(path('M29.4 42.5H34.6L32 47.5Z', p.secondary), 1.2),
]

const octopus: Draw = (p, d) => [
  ...[11, 21.5, 34, 44.5].map((x, i) => o(rect(x, 34, 8.5, i === 0 || i === 3 ? 20 : 24, p.primary, 4.25))),
  o(circle(32, 30, 18, p.primary)),
  ...when(d, [circle(24, 17, 2.4, p.secondary), circle(39, 16, 1.8, p.secondary), circle(43, 21.5, 1.4, p.secondary)]),
  ...eyes(p, 31),
  line('M28 38Q32 41 36 38', I.ink, 1.4, 'round'),
]

const bear: Draw = (p, d) => [
  ...both([o(circle(15.5, 22.5, 7.6, p.primary)), circle(15.8, 22.8, 4, p.belly)]),
  HEAD(p.primary),
  ...eyes(p, 36.8, 8.5),
  o(ell(32, 45.5, 7.6, 5.6, p.belly), 1.2),
  nose(43.4),
  ...when(d, [mouth(46.2)]),
]

const penguin: Draw = p => [
  HEAD(p.primary, 36.5, 19.5, 17.5),
  path('M32 29Q26 21.5 20 26.5Q14.5 32.5 17 42Q21 52.5 32 53Q43 52.5 47 42Q49.5 32.5 44 26.5Q38 21.5 32 29Z', p.belly),
  ...eyes(p),
  o(path('M28.2 43.2L32 41.4L35.8 43.2L32 47.2Z', p.secondary), 1.2),
]

const rabbit: Draw = (p, d) => [
  ...both([o(rect(17.5, 2.5, 10, 31, p.primary, 5)), ...when(d, [rect(20, 6.5, 5, 22, p.secondary, 2.5)])]),
  HEAD(p.primary, 38.5, 19, 15.5),
  o(ell(32, 46.5, 6.5, 4.6, p.belly), 1.2),
  ...face(p, d, 39, p.secondary),
]

const cat: Draw = (p, d) => [
  ...both([o(path('M12.5 32L13.5 8L28.5 21.5Z', p.primary)), ...when(d, [path('M16 26.5L16.8 14L24.5 20.8Z', p.secondary)])]),
  HEAD(p.primary, 38, 20.5, 16),
  ...both([circle(29, 45.5, 3.8, p.belly)]),
  ...when(d, both([line('M18 45.5L8 44.5', I.ink, 1.1, 'round')])),
  ...face(p, d, FACE, p.secondary),
]

const raccoon: Draw = (p, d) => [
  ...both([o(path('M13 31L14 9.5L27.5 22Z', p.primary)), ...when(d, [path('M16.4 26L17 15L23.6 21.6Z', p.secondary)])]),
  o(path('M13 37Q13 20.5 32 20.5Q51 20.5 51 37L54.5 45.5Q45 54 32 54Q19 54 9.5 45.5L13 37Z', p.primary)),
  path('M10.8 38Q14 31.5 22 32Q28 32.5 32 35.5Q36 32.5 42 32Q50 31.5 53.2 38Q50 44.5 42 44.5Q36 44.5 32 41.5Q28 44.5 22 44.5Q14 44.5 10.8 38Z', p.secondary),
  ...ringedEyes(p),
  o(ell(32, 47.5, 6.8, 5, p.belly), 1.2),
  nose(45.3),
  ...when(d, [mouth(48.2)]),
]

const panda: Draw = (p, d) => [
  ...both([o(circle(15.5, 22.5, 7.6, p.secondary))]),
  HEAD(p.primary),
  ...both([ell(24.2, 38.8, 5.2, 6.6, p.secondary, 30)]),
  ...ringedEyes(p),
  nose(43.8),
  ...when(d, [mouth(46.4)]),
]

const dragon: Draw = (p, d) => [
  ...both([o(path('M18.5 25Q10 15 12 5Q19 14 26 21Z', p.secondary))]),
  HEAD(p.primary),
  o(ell(32, 46, 10, 6.5, p.primary), 1.2),
  ...eyes(p, 37),
  ...when(d, [line('M29.2 48.6q2.8 2 5.6 0', I.ink, 1.2, 'round')]),
]

const unicorn: Draw = (p, d) => [
  o(path('M31 21Q11 17 8.5 33Q7 46 14 56Q14 47 16 42Q11 47 11.5 41Q13 33 19 30Q23 26 31 25Z', p.secondary)),
  ...both([o(path('M18 29L20 12.5L28 22.5Z', p.primary)), ...when(d, [path('M20.6 24.5L21.6 17L25.4 22Z', p.belly)])]),
  o(path('M28.6 23L32 2.5L35.4 23Z', I.yellow)),
  HEAD(p.primary, 39, 18.5, 15.5),
  path('M32 24Q22.5 23.5 19.5 33Q26.5 28.5 34.5 29.5Z', p.secondary),
  o(ell(32, 47.5, 9.5, 5.4, p.belly), 1.2),
  ...eyes(p, 39),
]

const phoenix: Draw = p => [
  ...both([o(path('M27 23Q17 17 17.5 6Q24 13 30 21Z', p.secondary))]),
  o(path('M32 23Q26.5 13 32 2Q37.5 13 32 23Z', I.yellow)),
  HEAD(p.primary),
  ...eyes(p),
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
  fox: { crownY: 21, eyeY: 38.5, eyeDX: 8, neckY: 54, hatScale: 0.9, neckDX: 12, neckRise: 5 },
  koala: { crownY: 21.5, eyeY: 38.5, eyeDX: 9, neckY: 54.5, neckDX: 12, neckRise: 5 },
  frog: { crownY: 22, eyeY: 30, eyeDX: 9, neckY: 54.5, hatScale: 0.95, lensR: 5.8, neckDX: 13, neckRise: 4 },
  owl: { crownY: 17.5, eyeY: 38.5, eyeDX: 8, neckY: 54, lensR: 6.2, neckDX: 13, neckRise: 4 },
  wolf: { crownY: 21, eyeY: 38.5, eyeDX: 8, neckY: 54.5, hatScale: 0.9, neckDX: 12, neckRise: 5 },
  octopus: { crownY: 12, eyeY: 31, eyeDX: 8, neckY: 46, hatScale: 0.95, neckDX: 14, neckRise: 4 },
  bear: { crownY: 21, eyeY: 37.5, eyeDX: 8, neckY: 53.5, hatScale: 1, neckDX: 12, neckRise: 5 },
  penguin: { crownY: 19.5, eyeY: 38.5, eyeDX: 8, neckY: 54, hatScale: 0.95, neckDX: 12, neckRise: 5 },
  rabbit: { crownY: 23.5, eyeY: 39, eyeDX: 8, neckY: 54, hatScale: 0.8, neckDX: 12, neckRise: 5 },
  cat: { crownY: 22.5, eyeY: 38.5, eyeDX: 8, neckY: 54, hatScale: 0.95, neckDX: 13, neckRise: 5 },
  raccoon: { crownY: 21, eyeY: 38.5, eyeDX: 8, neckY: 54, hatScale: 0.95, lensR: 4.6, neckDX: 12, neckRise: 5 },
  panda: { crownY: 21, eyeY: 38.5, eyeDX: 8, neckY: 53.5, hatScale: 1, lensR: 5, neckDX: 12, neckRise: 5 },
  dragon: { crownY: 21, eyeY: 37, eyeDX: 8, neckY: 53.5, hatScale: 0.95, neckDX: 12, neckRise: 5 },
  unicorn: { crownY: 23.5, eyeY: 39, eyeDX: 8, neckY: 54.5, hatScale: 0.85, neckDX: 12, neckRise: 5 },
  phoenix: { crownY: 21, eyeY: 38.5, eyeDX: 8, neckY: 53.5, hatScale: 0.9, neckDX: 12, neckRise: 5 },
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

/** The middle of each head (not its ears), which goes a little below the plate's centre to leave the ears room. */
const MIDDLE: Partial<Record<AnimalType, number>> = { frog: 37, owl: 35.5, octopus: 35, rabbit: 38.5, cat: 38, unicorn: 39 }
/** How much each head is enlarged: enough to fill the plate, the way the Bauhaus set does. */
const SCALE: Partial<Record<AnimalType, number>> = {
  octopus: 1.12, koala: 1.12, wolf: 1.12, rabbit: 1.08, dragon: 1.12, unicorn: 1.1, phoenix: 1.12, frog: 1.22, penguin: 1.22, owl: 1.2,
}

/** Fill the plate with the head, centred; smaller under a hat, so the hat still shows whole. */
export function inkFrame(animal: AnimalType, worn: Worn = {}): string {
  const a = INK_ANCHORS[animal]
  const mid = MIDDLE[animal] ?? 37
  let scale = SCALE[animal] ?? 1.18
  if (worn.hat) scale = Math.min(scale, (38 - 3) / (mid - (a.crownY - HAT_HEIGHT * (a.hatScale ?? 1))))
  return `translate(32 38) scale(${+scale.toFixed(3)}) translate(-32 ${-mid})`
}

/** A whole icon: the mark, the head on it, and what it wears. */
export function inkIconShapes(animal: AnimalType, p: InkPalette, worn: Worn = {}, detail = true): Shape[] {
  const head = [...inkShapes(animal, p, detail), ...inkWornShapes(animal, worn, detail)]
  return [markPlate(p.ground), group(head, { transform: inkFrame(animal, worn) })]
}

export { ANIMAL_TYPES as INK_ANIMALS }

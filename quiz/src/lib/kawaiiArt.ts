// The Mochi pack: a second set of characters and items, drawn kawaii rather
// than Bauhaus. Where lib/cosmeticArt.ts is a poster (flat colour, hard
// shapes, no outlines, the head cropped and off true), this is a sticker: soft
// pastels, round squashed heads with one soft outline, big low-set eyes with a
// highlight, blush, a small mouth, and the whole head on its plate.
//
// It is the same Shape data and the same primitives, so components/AnimalIcon.tsx's
// ShapeList and `toSvg` draw it unchanged. Every colour is one of `KAWAII`.
// Not in the Gem Shop yet: the animals and items are their own types here
// until the pack is wired in (lib/avatar.ts, lib/accessories.ts, gem_prices).

import { both, circle, group, line, neckPoints, path, rect, ring, tri, type Attrs, type Shape } from './cosmeticArt'
import type { AccessoryAnchor } from './accessoryAnchors'

export const KAWAII = {
  eye: '#3A2A33',
  outline: '#5B4049',
  white: '#FFFFFF',
  cream: '#FFF4E6',
  blush: '#FF9FB6',
  pink: '#FFC8D7',
  berry: '#F0708F',
  cherry: '#E8546E',
  peach: '#FFD2B3',
  orange: '#F7A65C',
  rust: '#E07B4F',
  butter: '#FFE58F',
  gold: '#FFC93C',
  mint: '#BDEBD4',
  leaf: '#7CCB9E',
  sky: '#BEE3FA',
  blue: '#8EC5F0',
  lilac: '#E3D6F8',
  lavender: '#B59BE6',
  dusk: '#6E6A9E',
  mist: '#EEEAF2',
  grey: '#C9C3CF',
  slate: '#AEB8D3',
  fawn: '#F7C98B',
  shiba: '#F2A65A',
  latte: '#C9A88A',
  cocoa: '#8E5A44',
  bean: '#5E4A4F',
} as const

export type KawaiiColour = keyof typeof KAWAII
export const KAWAII_HEXES: ReadonlySet<string> = new Set(Object.values(KAWAII))

const K = KAWAII
const EYE = K.eye
const OUT = K.outline

export interface KawaiiPalette {
  /** The head. */
  primary: string
  /** Its accent: inner ears, gills, markings. */
  secondary: string
  /** The light parts: a muzzle, a belly, a sheep's wool. */
  belly: string
  /** The plate. */
  ground: string
}

export type KawaiiAnimal =
  | 'shiba' | 'hamster' | 'axolotl' | 'redpanda' | 'sheep' | 'chick' | 'tanuki'
  | 'kitsune' | 'moonrabbit'

export const KAWAII_ANIMALS: readonly KawaiiAnimal[] = [
  'shiba', 'hamster', 'axolotl', 'redpanda', 'sheep', 'chick', 'tanuki', 'kitsune', 'moonrabbit',
]

export const KAWAII_MYTHICAL: ReadonlySet<KawaiiAnimal> = new Set(['kitsune', 'moonrabbit'])

export const KAWAII_LABELS: Record<KawaiiAnimal, string> = {
  shiba: 'Shiba', hamster: 'Hamster', axolotl: 'Axolotl', redpanda: 'Red Panda', sheep: 'Sheep',
  chick: 'Chick', tanuki: 'Tanuki', kitsune: 'Kitsune', moonrabbit: 'Moon Rabbit',
}

const pal = (primary: KawaiiColour, secondary: KawaiiColour, belly: KawaiiColour, ground: KawaiiColour): KawaiiPalette =>
  ({ primary: K[primary], secondary: K[secondary], belly: K[belly], ground: K[ground] })

export const KAWAII_PALETTES: Record<KawaiiAnimal, KawaiiPalette> = {
  shiba: pal('shiba', 'cream', 'white', 'sky'),
  hamster: pal('fawn', 'pink', 'cream', 'mint'),
  axolotl: pal('pink', 'berry', 'white', 'sky'),
  redpanda: pal('rust', 'cocoa', 'white', 'mint'),
  sheep: pal('peach', 'pink', 'cream', 'lilac'),
  chick: pal('butter', 'orange', 'cream', 'pink'),
  tanuki: pal('latte', 'cocoa', 'cream', 'peach'),
  kitsune: pal('white', 'cherry', 'white', 'lavender'),
  moonrabbit: pal('white', 'pink', 'white', 'dusk'),
}

export interface KawaiiSkin {
  id: string
  animal: KawaiiAnimal
  name: string
  rare: boolean
  palette: KawaiiPalette
}

const skin = (animal: KawaiiAnimal, key: string, name: string, rare: boolean, palette: KawaiiPalette): KawaiiSkin =>
  ({ id: `${animal}:${key}`, animal, name, rare, palette })

// Real colour forms, as the Bauhaus skins are.
export const KAWAII_SKINS: readonly KawaiiSkin[] = [
  skin('shiba', 'cream', 'Cream Shiba', false, pal('peach', 'cream', 'white', 'blue')),
  skin('shiba', 'blacktan', 'Black and Tan', true, pal('bean', 'shiba', 'white', 'butter')),
  skin('hamster', 'winter', 'Winter White', false, pal('mist', 'pink', 'white', 'lavender')),
  skin('hamster', 'sapphire', 'Sapphire Hamster', true, pal('slate', 'pink', 'white', 'peach')),
  skin('axolotl', 'golden', 'Golden Albino', false, pal('butter', 'orange', 'cream', 'lilac')),
  skin('axolotl', 'melanoid', 'Melanoid', true, pal('lavender', 'dusk', 'lilac', 'mint')),
  skin('redpanda', 'styan', "Styan's Red Panda", false, pal('orange', 'cocoa', 'white', 'sky')),
  skin('sheep', 'suffolk', 'Suffolk', false, pal('bean', 'pink', 'cream', 'mint')),
  skin('sheep', 'black', 'Black Sheep', true, pal('bean', 'pink', 'grey', 'butter')),
  skin('chick', 'silkie', 'Silkie Chick', true, pal('white', 'orange', 'cream', 'sky')),
  skin('tanuki', 'white', 'White Tanuki', true, pal('mist', 'grey', 'white', 'mint')),
]

// ── Pieces ────────────────────────────────────────────────────────────────

/** An ellipse, turned `deg` about its centre. */
const ell = (cx: number, cy: number, rx: number, ry: number, fill: string, deg = 0): Shape => {
  const a: Attrs = { cx, cy, rx, ry, fill }
  if (deg) a.transform = `rotate(${deg} ${cx} ${cy})`
  return { t: 'ellipse', a }
}

/** A shape with the pack's one soft outline. */
const o = (s: Shape, width = 1.6): Shape =>
  ({ ...s, a: { ...s.a, stroke: OUT, 'stroke-width': width, 'stroke-linejoin': 'round' } })

/** A four-point sparkle. */
export const sparkle = (x: number, y: number, r: number, fill: string): Shape =>
  path(`M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z`, fill)

/** A heart, its middle at (x, y). */
export const heart = (x: number, y: number, s: number, fill: string): Shape =>
  path(`M${x} ${y + s * 0.9}C${x - s * 1.5} ${y},${x - s * 0.9} ${y - s * 1.1},${x} ${y - s * 0.35}`
    + `C${x + s * 0.9} ${y - s * 1.1},${x + s * 1.5} ${y},${x} ${y + s * 0.9}Z`, fill)

/** A five-point star. */
export const star = (x: number, y: number, r: number, fill: string): Shape => {
  const pts: string[] = []
  for (let i = 0; i < 10; i++) {
    const rr = i % 2 ? r * 0.48 : r
    const t = -Math.PI / 2 + (i * Math.PI) / 5
    pts.push(`${+(x + rr * Math.cos(t)).toFixed(2)},${+(y + rr * Math.sin(t)).toFixed(2)}`)
  }
  return tri(pts.join(' '), fill)
}

/** A small flower: five petals round a middle. */
const flower = (x: number, y: number, r: number, petal: string, middle: string): Shape[] => [
  ...[0, 1, 2, 3, 4].map(i => {
    const t = -Math.PI / 2 + (i * 2 * Math.PI) / 5
    return circle(+(x + r * Math.cos(t)).toFixed(2), +(y + r * Math.sin(t)).toFixed(2), r * 0.75, petal)
  }),
  circle(x, y, r * 0.6, middle),
]

const when = (on: boolean, c: Shape[]): Shape[] => (on ? c : [])

type Eyes = 'sparkle' | 'happy' | 'bead'
type Mouth = 'w' | 'smile' | 'none'

interface FaceOpts {
  eyeY: number
  dx: number
  eyes?: Eyes
  mouth?: Mouth
  mouthY?: number
  /** How far out from the eye the blush sits (default 4.5). */
  blushOut?: number
}

/** The face every character shares: eyes, blush, a mouth. */
function face(f: FaceOpts, d: boolean): Shape[] {
  const { eyeY, dx, eyes = 'sparkle', mouth = 'w' } = f
  const my = f.mouthY ?? eyeY + 4.6
  const out = f.blushOut ?? 4.5
  const eye: Shape[] = eyes === 'happy'
    ? [line(`M${32 - dx - 3} ${eyeY + 1}Q${32 - dx} ${eyeY - 3.2} ${32 - dx + 3} ${eyeY + 1}`, EYE, 1.8, 'round')]
    : eyes === 'bead'
      ? [circle(32 - dx, eyeY, 2.3, EYE), ...when(d, [circle(32 - dx + 0.8, eyeY - 0.8, 0.8, K.white)])]
      : [
          ell(32 - dx, eyeY, 3.1, 3.9, EYE),
          circle(32 - dx + 1.1, eyeY - 1.4, 1.25, K.white),
          ...when(d, [circle(32 - dx - 1, eyeY + 1.6, 0.55, K.white)]),
        ]
  const mouthShape = mouth === 'w'
    ? [line(`M${29} ${my}q1.5 1.9 3 0q1.5 1.9 3 0`, EYE, 1.2, 'round')]
    : mouth === 'smile'
      ? [line(`M${27} ${my}Q32 ${my + 3.6} 37 ${my}`, EYE, 1.3, 'round')]
      : []
  return [...both([ell(32 - dx - out, eyeY + 5, 3.4, 2, K.blush), ...eye]), ...mouthShape]
}

// ── The characters ────────────────────────────────────────────────────────

type Draw = (p: KawaiiPalette, d: boolean) => Shape[]

// Pointed ears, a squashed round head, a white muzzle and two cream eyebrow dots.
const shiba: Draw = (p, d) => [
  ...both([
    o(path('M12 31L14.5 11Q16 8 19 10.5L30 21Z', p.primary)),
    ...when(d, [path('M16 25L17.5 15L24.5 21Z', p.secondary)]),
  ]),
  o(ell(32, 38, 22, 18, p.primary)),
  ell(32, 46, 14, 9, p.belly),
  ...both([ell(20.5, 44, 6.5, 5.5, p.belly), ell(24.5, 30.5, 2.2, 1.5, p.secondary)]),
  ...face({ eyeY: 37, dx: 8.5, mouthY: 42.8 }, d),
  ell(32, 40.6, 2, 1.4, EYE),
]

// Small round ears, a wide head all cheek, a cream belly.
const hamster: Draw = (p, d) => [
  ...both([o(circle(15, 23, 6, p.primary)), circle(15, 23, 3.4, p.secondary)]),
  o(ell(32, 38.5, 23, 19.5, p.primary)),
  ell(32, 47, 17, 10.5, p.belly),
  ...when(d, [line('M29.5 21q2.5 -3 5 0', OUT, 1.2, 'round')]),
  ...face({ eyeY: 37, dx: 9, mouthY: 42.4, blushOut: 5 }, d),
  ell(32, 40.4, 1.5, 1, K.berry),
]

// Feathery gills on a wide flat head, eyes set far apart, a long smile.
const axolotl: Draw = (p, d) => [
  ...both([
    o(ell(11, 23.5, 6.5, 3, p.secondary, -50)),
    o(ell(8, 30.5, 6.5, 3, p.secondary, -22)),
    o(ell(8, 38, 6.5, 3, p.secondary, 6)),
    ...when(d, [ell(10.2, 22.6, 3.6, 1, p.primary, -50), ell(6.8, 30.2, 3.6, 1, p.primary, -22), ell(6.8, 38.1, 3.6, 1, p.primary, 6)]),
  ]),
  o(ell(32, 38, 22, 17, p.primary)),
  ell(32, 47, 13, 6, p.belly),
  ...when(d, [circle(26, 26, 1.3, p.secondary), circle(38, 25, 1.6, p.secondary), circle(33, 23.5, 1, p.secondary)]),
  ...face({ eyeY: 36, dx: 11, mouth: 'smile', mouthY: 41.5, blushOut: 3.5 }, d),
]

// Pointed ears with white rims, white brows and cheeks, dark tear marks.
const redpanda: Draw = (p, d) => [
  ...both([
    o(path('M10 27L13 10Q14.5 7 17.5 9L28 19Z', p.belly)),
    path('M13.5 23L15 13.5L23 19.5Z', p.primary),
  ]),
  o(ell(32, 38, 22, 18, p.primary)),
  ...both([ell(15.5, 41, 4.5, 6.5, p.belly), ell(24, 29.5, 4, 2.4, p.belly), ell(23, 44.5, 2.3, 4.2, p.secondary, 10)]),
  ell(32, 46, 9.5, 7.5, p.belly),
  ...face({ eyeY: 37, dx: 8.5, mouthY: 45.6, blushOut: 5.5 }, d),
  ell(32, 43.2, 2.2, 1.5, EYE),
]

// A cloud of wool, floppy ears, the face an oval in the middle.
const sheep: Draw = (p, d) => {
  const wool = Array.from({ length: 12 }, (_, i) => {
    const t = (i * Math.PI) / 6
    return o(circle(+(32 + 17.5 * Math.cos(t)).toFixed(2), +(36 + 16 * Math.sin(t)).toFixed(2), 7, p.belly))
  })
  return [
    ...both([o(ell(12.5, 41, 6, 3, p.primary, 25))]),
    ...wool,
    circle(32, 36, 17.5, p.belly),
    o(ell(32, 42, 12.5, 11.5, p.primary)),
    ...when(d, [o(circle(27, 30, 4.5, p.belly), 1.2), o(circle(37, 30, 4.5, p.belly), 1.2), o(circle(32, 28, 5, p.belly), 1.2)]),
    ...face({ eyeY: 41, dx: 5.5, mouthY: 46, blushOut: 3.2 }, d),
  ]
}

// One round body, a three-feather tuft, a small diamond beak.
const chick: Draw = (p, d) => [
  ...both([o(ell(12, 44, 4, 6.5, p.primary, 25))]),
  o(ell(29, 18, 2.4, 4.5, p.primary, -25)),
  o(ell(35, 18, 2.4, 4.5, p.primary, 25)),
  o(ell(32, 16.5, 2.4, 5, p.primary)),
  o(circle(32, 38, 21, p.primary)),
  ...when(d, [ell(32, 48, 11, 6.5, p.belly)]),
  ...face({ eyeY: 37, dx: 7.5, mouth: 'none' }, d),
  o(path('M28.5 41.2L32 39.4L35.5 41.2L32 44Z', p.secondary), 1.1),
]

// Round ears, the dark mask round the eyes, a leaf on the head.
const tanuki: Draw = (p, d) => [
  ...both([o(circle(15, 23, 6, p.primary)), circle(15, 23, 3.2, p.secondary)]),
  o(ell(32, 38.5, 22, 18.5, p.primary)),
  ...both([ell(23.5, 38, 6.8, 5.2, p.secondary, -15)]),
  ell(32, 46, 9, 7, p.belly),
  ...face({ eyeY: 37.5, dx: 8.5, mouthY: 45.2, blushOut: 5 }, d),
  ell(32, 42.6, 2, 1.4, EYE),
  o(ell(39, 18.5, 4, 6.5, K.leaf, 35), 1.3),
  ...when(d, [line('M36.5 22.5L41.5 14.5', OUT, 0.9, 'round')]),
]

// A white fox spirit: tall ears, red markings, eyes closed in a smile.
const kitsune: Draw = (p, d) => [
  ...both([
    o(path('M12 29L14 6Q15.5 2.5 18.5 5.5L29 19Z', p.primary)),
    path('M15.5 24L16.6 11L24 18.8Z', p.secondary),
  ]),
  o(ell(32, 38, 21, 17.5, p.primary)),
  path('M32 21.5Q35.5 25.5 32 30Q28.5 25.5 32 21.5Z', p.secondary),
  ...when(d, both([path('M12.5 40L18 39L13.5 43Z', p.secondary)])),
  ...face({ eyeY: 37, dx: 8.5, eyes: 'happy', mouthY: 42.8 }, d),
  ell(32, 40.6, 1.8, 1.3, EYE),
]

// A rabbit with a crescent moon on its brow.
const moonrabbit: Draw = (p, d) => [
  ...both([
    o(group([rect(15.5, 1, 10, 30, p.primary, 5), ...when(d, [rect(18, 5, 5, 21, p.secondary, 2.5)])], { transform: 'rotate(-12 20.5 30)' })),
  ]),
  o(ell(32, 40, 20, 17, p.primary)),
  circle(32, 28.5, 3.8, K.gold),
  circle(33.7, 27.3, 3.3, p.primary),
  ...face({ eyeY: 40, dx: 7.5, mouthY: 45.6 }, d),
  tri('30.6,42.6 33.4,42.6 32,44.2', K.berry),
]

const DRAW: Record<KawaiiAnimal, Draw> = { shiba, hamster, axolotl, redpanda, sheep, chick, tanuki, kitsune, moonrabbit }

export function kawaiiShapes(animal: KawaiiAnimal, p: KawaiiPalette, detail = true): Shape[] {
  return DRAW[animal](p, detail)
}

// Behind each head a sticker-sheet pattern: dots, stars, bubbles, clouds.
// `c` is the pattern's colour, `k` a second, lighter one.
type Backdrop = (c: string, k: string) => Shape[]
const dots = (fill: string, r: number, step: number): Shape[] =>
  Array.from({ length: Math.ceil(64 / step) + 1 }, (_, row) =>
    Array.from({ length: Math.ceil(64 / step) + 1 }, (_, col) =>
      circle(col * step + (row % 2 ? step / 2 : 0), row * step, r, fill))).flat()

const BACKDROPS: Record<KawaiiAnimal, Backdrop> = {
  shiba: (_c, k) => dots(k, 1.8, 10),
  hamster: (c, k) => [circle(8, 62, 14, c), circle(30, 66, 14, c), circle(56, 62, 14, c), sparkle(52, 12, 5, k), sparkle(10, 16, 3.5, k)],
  axolotl: (_c, k) => [ring(10, 14, 5, k, 1.6), ring(54, 10, 3.5, k, 1.6), ring(56, 50, 6, k, 1.6), ring(8, 52, 3, k, 1.6), circle(46, 20, 1.6, k)],
  redpanda: (c) => [-64, -48, -32, -16, 0, 16, 32, 48].map(x => path(`M${x} 64L${x + 64} 0H${x + 72}L${x + 8} 64Z`, c)),
  sheep: (c, k) => [circle(10, 10, 7, c), circle(18, 8, 8, c), circle(26, 11, 6, c), star(52, 14, 4.5, k), star(50, 52, 3.5, k), star(9, 48, 3, k)],
  chick: (_c, k) => [heart(10, 12, 4, k), heart(54, 14, 3.4, k), heart(52, 54, 4.2, k), heart(10, 52, 3, k)],
  tanuki: (c) => [8, 24, 40, 56].flatMap(v => [rect(v - 3, 0, 6, 64, c), rect(0, v - 3, 64, 6, c)]),
  // Nine tails fanned out behind the head.
  kitsune: (c, k) => [-100, -75, -50, -25, 0, 25, 50, 75, 100].map(deg =>
    group([o(ell(32, 17, 5.5, 15, k), 1.2), ell(32, 6.5, 4, 4.6, c)], { transform: `rotate(${deg} 32 42)` })),
  moonrabbit: (c, k) => [circle(52, 14, 11, c), sparkle(12, 12, 4, k), sparkle(16, 50, 3, k), sparkle(54, 46, 4.5, k), circle(26, 8, 1.2, k), circle(46, 58, 1.2, k)],
}

const SOFT = 'rgba(255,255,255,0.35)'

export function kawaiiBackdrop(animal: KawaiiAnimal, p: KawaiiPalette): Shape[] {
  const [c, k] = animal === 'kitsune' ? [p.secondary, K.white]
    : animal === 'moonrabbit' ? [K.butter, K.white]
      : animal === 'redpanda' || animal === 'tanuki' ? [SOFT, K.white]
        : [K.white, K.white]
  return BACKDROPS[animal](c, k)
}

// The head is whole on its plate, a little tilted: a sticker, not a poster.
const TILT: Record<KawaiiAnimal, number> = {
  shiba: -6, hamster: 4, axolotl: -3, redpanda: 5, sheep: -4, chick: 6, tanuki: -5, kitsune: 4, moonrabbit: -5,
}

export function kawaiiHeadTransform(animal: KawaiiAnimal, worn: KawaiiWorn = {}): string {
  const zoom = worn.hat ? 0.98 : worn.necklace ? 1.02 : 1.1
  const y = worn.hat ? 4 : worn.necklace ? 0 : 3
  return `translate(32 ${32 + y}) rotate(${TILT[animal]}) scale(${zoom}) translate(-32 -32)`
}

export const KAWAII_ANCHORS: Record<KawaiiAnimal, AccessoryAnchor> = {
  shiba: { crownY: 20.5, eyeY: 37, eyeDX: 8.5, neckY: 56, neckDX: 13, neckRise: 5 },
  hamster: { crownY: 19, eyeY: 37, eyeDX: 9, neckY: 57.5, hatScale: 1.05, neckDX: 14, neckRise: 5 },
  axolotl: { crownY: 21, eyeY: 36, eyeDX: 11, neckY: 55, lensR: 5.4, neckDX: 14, neckRise: 4 },
  redpanda: { crownY: 20, eyeY: 37, eyeDX: 8.5, neckY: 56, neckDX: 13, neckRise: 5 },
  sheep: { crownY: 17, eyeY: 41, eyeDX: 5.5, neckY: 54, lensR: 4.2, neckDX: 12, neckRise: 3 },
  chick: { crownY: 17.5, eyeY: 37, eyeDX: 7.5, neckY: 58.5, hatScale: 0.95, lensR: 4.6, neckDX: 14, neckRise: 4 },
  tanuki: { crownY: 20, eyeY: 37.5, eyeDX: 8.5, neckY: 57, neckDX: 13, neckRise: 5 },
  kitsune: { crownY: 20.5, eyeY: 37, eyeDX: 8.5, neckY: 55.5, hatScale: 0.9, neckDX: 12, neckRise: 5 },
  moonrabbit: { crownY: 23, eyeY: 40, eyeDX: 7.5, neckY: 57, hatScale: 0.85, lensR: 4.6, neckDX: 12, neckRise: 4 },
}

// ── What a character wears ────────────────────────────────────────────────

export type KawaiiHat = 'ribbon' | 'flowercrown' | 'catears' | 'strawberry' | 'halo'
export type KawaiiGlasses = 'heart' | 'star'
export type KawaiiNecklace = 'bell' | 'scarf' | 'lei'

export interface KawaiiWorn {
  hat?: KawaiiHat
  glasses?: KawaiiGlasses
  necklace?: KawaiiNecklace
}

export interface KawaiiItem {
  id: string
  slot: 'hat' | 'glasses' | 'necklace'
  key: KawaiiHat | KawaiiGlasses | KawaiiNecklace
  name: string
  rarity: 'common' | 'rare' | 'mythic'
  line: string
}

const item = (slot: KawaiiItem['slot'], key: KawaiiItem['key'], name: string, rarity: KawaiiItem['rarity'], text: string): KawaiiItem =>
  ({ id: `${slot}:${key}`, slot, key, name, rarity, line: text })

export const KAWAII_ITEMS: readonly KawaiiItem[] = [
  item('hat', 'ribbon', 'Big Ribbon', 'common', 'Worn to one side, for the first day of a new syllabus.'),
  item('hat', 'catears', 'Cat Ears', 'common', 'For a character that is not a cat.'),
  item('hat', 'strawberry', 'Strawberry Cap', 'rare', 'Knitted during a long study break.'),
  item('hat', 'flowercrown', 'Flower Crown', 'rare', 'Picked the day the pass list came out.'),
  item('hat', 'halo', 'Halo', 'mythic', 'For a reserve that turned out exactly right.'),
  item('glasses', 'heart', 'Heart Glasses', 'common', 'Every loss triangle looks lovely through these.'),
  item('glasses', 'star', 'Star Glasses', 'rare', 'For the exam day photo.'),
  item('necklace', 'bell', 'Bell Collar', 'common', 'You will hear it coming.'),
  item('necklace', 'scarf', 'Knit Scarf', 'common', 'For the walk to the test centre in February.'),
  item('necklace', 'lei', 'Flower Lei', 'rare', 'Five flowers, one for each exam so far.'),
]

/** The tallest hat, in hat units. */
const HAT_HEIGHT = 18

/** How far a head shrinks, about the plate's foot, so a hat fits above it. */
export function kawaiiHatRoom(a: AccessoryAnchor): number {
  const top = a.crownY - HAT_HEIGHT * (a.hatScale ?? 1)
  return Math.min(0.92, (64 - 3.5) / (64 - top))
}

const HATS: Record<KawaiiHat, (d: boolean) => Shape[]> = {
  // A big bow, worn to one side.
  ribbon: d => [
    group([
      o(path('M0 0C-4 -9 -15 -10 -14 -1C-13 6 -4 4 0 0Z', K.cherry)),
      o(path('M0 0C4 -9 15 -10 14 -1C13 6 4 4 0 0Z', K.cherry)),
      ...when(d, [path('M-2 -1C-5 -5 -10 -6 -10 -2Z', K.berry), path('M2 -1C5 -5 10 -6 10 -2Z', K.berry)]),
      o(path('M-2 1L-6 9L-2 8Z', K.cherry), 1.2),
      o(path('M2 1L6 9L2 8Z', K.cherry), 1.2),
      o(circle(0, -0.5, 3.2, K.berry)),
    ], { transform: 'translate(9 -3) rotate(14)' }),
  ],
  // A band of flowers and leaves round the crown.
  flowercrown: d => {
    const at = (t: number): [number, number] => [-16 + 32 * t, -1.5 - 6 * Math.sin(Math.PI * t)]
    return [
      line('M-17 0Q0 -12 17 0', K.leaf, 2.4, 'round'),
      ...when(d, [0.17, 0.42, 0.67, 0.92].map(t => { const [x, y] = at(t - 0.08); return ell(x, y, 3, 1.5, K.leaf, -20) })),
      ...[0, 0.25, 0.5, 0.75, 1].flatMap((t, i) => { const [x, y] = at(t); return flower(x, y, 3.3, [K.pink, K.butter, K.lilac][i % 3], i % 3 === 1 ? K.orange : K.gold) }),
    ]
  },
  // A headband with a cat's ears.
  catears: d => [
    o(path('M-15 -3L-12 -17L-3 -8Z', K.grey)),
    o(path('M15 -3L12 -17L3 -8Z', K.grey)),
    ...when(d, [path('M-12 -6L-11 -13L-6 -8Z', K.pink), path('M12 -6L11 -13L6 -8Z', K.pink)]),
    line('M-17 0Q0 -13 17 0', OUT, 3.6, 'round'),
    line('M-17 0Q0 -13 17 0', K.grey, 2, 'round'),
  ],
  // A knitted strawberry, seeds and all, its leaves and stem on top.
  strawberry: d => [
    o(path('M-15 1A15 15 0 0 1 15 1Z', K.cherry)),
    ...when(d, [[-9, -4], [-3, -9], [4, -6], [9, -2], [-3, -2], [2, -11]].map(([x, y]) => ell(x, y, 0.8, 1.2, K.butter))),
    o(path('M0 -14L-8 -12L-4 -15.5L-7 -19L0 -16.5L7 -19L4 -15.5L8 -12Z', K.leaf), 1.2),
    o(rect(-1, -19, 2, 4.5, K.leaf, 1), 1),
    o(rect(-16, -1, 32, 4, K.pink, 2), 1.2),
  ],
  // A gold ring above the head, sparkling.
  halo: d => [
    { t: 'ellipse', a: { cx: 0, cy: -13, rx: 11.5, ry: 3.6, fill: 'none', stroke: OUT, 'stroke-width': 4.4 } },
    { t: 'ellipse', a: { cx: 0, cy: -13, rx: 11.5, ry: 3.6, fill: 'none', stroke: K.gold, 'stroke-width': 2.6 } },
    ...when(d, [sparkle(13, -19, 3, K.gold), sparkle(-14, -8, 2.2, K.butter)]),
  ],
}

const GLASSES: Record<KawaiiGlasses, (a: AccessoryAnchor, d: boolean) => Shape[]> = {
  heart: (a, d) => {
    const s = (a.lensR ?? 5) + 0.8
    const l = 32 - a.eyeDX
    const r = 32 + a.eyeDX
    return [
      line(`M${l + s * 0.9} ${a.eyeY - 0.5}H${r - s * 0.9}`, OUT, 1.6),
      o(heart(l, a.eyeY, s, K.berry), 1.4),
      o(heart(r, a.eyeY, s, K.berry), 1.4),
      ...when(d, [ell(l - s * 0.45, a.eyeY - s * 0.3, 1.3, 0.8, K.white, -30), ell(r - s * 0.45, a.eyeY - s * 0.3, 1.3, 0.8, K.white, -30)]),
    ]
  },
  star: (a, d) => {
    const s = (a.lensR ?? 5) + 1.6
    const l = 32 - a.eyeDX
    const r = 32 + a.eyeDX
    return [
      line(`M${l + s * 0.6} ${a.eyeY - 1}H${r - s * 0.6}`, OUT, 1.6),
      o(star(l, a.eyeY, s, K.butter), 1.3),
      o(star(r, a.eyeY, s, K.butter), 1.3),
      ...when(d, [circle(l, a.eyeY, s * 0.28, K.gold), circle(r, a.eyeY, s * 0.28, K.gold)]),
    ]
  },
}

const neckCurve = (a: AccessoryAnchor): string => {
  const dx = a.neckDX ?? 12
  const rise = a.neckRise ?? 6
  return `M${32 - dx} ${a.neckY - rise}Q32 ${a.neckY + rise} ${32 + dx} ${a.neckY - rise}`
}

const NECKLACES: Record<KawaiiNecklace, (a: AccessoryAnchor, d: boolean) => Shape[]> = {
  bell: (a, d) => [
    line(neckCurve(a), OUT, 4.6, 'round'),
    line(neckCurve(a), K.cherry, 3, 'round'),
    o(circle(32, a.neckY + 3, 3.4, K.gold), 1.3),
    ...when(d, [line(`M32 ${a.neckY + 3.6}V${a.neckY + 6.2}`, OUT, 1, 'round'), circle(32, a.neckY + 3.6, 0.9, OUT)]),
  ],
  scarf: (a, d) => [
    o(path(`M${36} ${a.neckY}L${41} ${a.neckY + 9}L${35.5} ${a.neckY + 10}L${32} ${a.neckY + 1}Z`, K.mint), 1.3),
    line(neckCurve(a), OUT, 6.6, 'round'),
    line(neckCurve(a), K.mint, 5, 'round'),
    ...when(d, [line(`M${37} ${a.neckY + 4}L${40} ${a.neckY + 3.4}M${38.5} ${a.neckY + 7}L${41} ${a.neckY + 6.5}`, K.white, 1.2, 'round')]),
  ],
  lei: (a, d) => neckPoints(a, d ? 7 : 5).flatMap(([x, y], i) =>
    flower(+x.toFixed(2), +y.toFixed(2), d ? 2.2 : 2.6, i % 2 ? K.butter : K.pink, i % 2 ? K.orange : K.berry)),
}

export function kawaiiWornShapes(a: AccessoryAnchor, worn: KawaiiWorn, detail = true): Shape[] {
  const out: Shape[] = []
  if (worn.necklace) out.push(...NECKLACES[worn.necklace](a, detail))
  if (worn.glasses) out.push(...GLASSES[worn.glasses](a, detail))
  if (worn.hat) out.push(group(HATS[worn.hat](detail), { transform: `translate(32 ${a.crownY}) scale(${a.hatScale ?? 1})` }))
  return out
}

/** One character as a whole SVG, `size` px across: what AnimalIcon draws, for this pack. */
export function kawaiiIconShapes(animal: KawaiiAnimal, p: KawaiiPalette, worn: KawaiiWorn = {}, detail = true): Shape[] {
  const a = KAWAII_ANCHORS[animal]
  const head = [...kawaiiShapes(animal, p, detail), ...kawaiiWornShapes(a, worn, detail)]
  const room = worn.hat ? kawaiiHatRoom(a) : 1
  return [
    circle(32, 32, 32, p.ground),
    ...kawaiiBackdrop(animal, p),
    group(room === 1 ? head : [group(head, { transform: `translate(32 64) scale(${room}) translate(-32 -64)` })],
      { transform: kawaiiHeadTransform(animal, worn) }),
  ]
}

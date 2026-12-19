// The Field pack: a third set of characters and items, drawn the way a
// naturalist's sketchbook would: the animals' real coat colours, shading in
// two or three tones of each colour instead of an outline, a head on its
// shoulders, small bright eyes with a catchlight, fur suggested by a few short
// strokes. Still rounded and young-looking, so it sits beside the Bauhaus and
// Mochi packs, between the poster and the sticker.
//
// Same Shape data and primitives as lib/cosmeticArt.ts, so the avatar code
// draws it unchanged. Every colour is one of `FIELD`. Not in the Gem Shop yet.

import { both, circle, group, half, line, path, rect, ring, tri, type Attrs, type Shape } from './cosmeticArt'
import type { AccessoryAnchor } from './accessoryAnchors'

export const FIELD = {
  eye: '#1F1A17',
  nose: '#3A2B2A',
  white: '#FFFFFF',
  linen: '#F3EDE2',
  oat: '#E6DCCB',
  sand: '#D9C3A0',
  wheat: '#C9A46E',
  ochre: '#B9853F',
  tawny: '#B5683A',
  rust: '#8F4A2A',
  walnut: '#6B4A33',
  umber: '#4A3527',
  charcoal: '#3A3633',
  slate: '#6E6A66',
  ash: '#9C978F',
  fog: '#C7C2B8',
  sage: '#A9B79B',
  moss: '#6F8257',
  pine: '#3F5A45',
  mist: '#D5DDDC',
  sky: '#B8C7CC',
  dusk: '#7D8C99',
  clay: '#C98F7A',
  blush: '#D9A29A',
  brass: '#C4A050',
  straw: '#E3C887',
} as const

export type FieldColour = keyof typeof FIELD
export const FIELD_HEXES: ReadonlySet<string> = new Set(Object.values(FIELD))

const F = FIELD

export interface FieldPalette {
  /** The coat. */
  primary: string
  /** The same coat in shadow, and the darkest markings. */
  shade: string
  /** The pale parts: a muzzle, a chest, the inside of an ear. */
  belly: string
  /** The plate. */
  ground: string
}

export type FieldAnimal = 'hedgehog' | 'otter' | 'fawn' | 'badger' | 'squirrel' | 'mouse' | 'seal' | 'lynx'

export const FIELD_ANIMALS: readonly FieldAnimal[] = ['hedgehog', 'otter', 'fawn', 'badger', 'squirrel', 'mouse', 'seal', 'lynx']

export const FIELD_LABELS: Record<FieldAnimal, string> = {
  hedgehog: 'Hedgehog', otter: 'Otter', fawn: 'Fawn', badger: 'Badger', squirrel: 'Squirrel',
  mouse: 'Field Mouse', seal: 'Seal Pup', lynx: 'Lynx',
}

const pal = (primary: FieldColour, shade: FieldColour, belly: FieldColour, ground: FieldColour): FieldPalette =>
  ({ primary: F[primary], shade: F[shade], belly: F[belly], ground: F[ground] })

export const FIELD_PALETTES: Record<FieldAnimal, FieldPalette> = {
  hedgehog: pal('walnut', 'umber', 'sand', 'sage'),
  otter: pal('walnut', 'umber', 'oat', 'sky'),
  fawn: pal('tawny', 'rust', 'linen', 'sage'),
  badger: pal('linen', 'charcoal', 'ash', 'clay'),
  squirrel: pal('tawny', 'rust', 'linen', 'mist'),
  mouse: pal('wheat', 'ochre', 'linen', 'moss'),
  seal: pal('fog', 'ash', 'linen', 'dusk'),
  lynx: pal('sand', 'walnut', 'linen', 'pine'),
}

export interface FieldSkin {
  id: string
  animal: FieldAnimal
  name: string
  rare: boolean
  palette: FieldPalette
}

const skin = (animal: FieldAnimal, key: string, name: string, rare: boolean, palette: FieldPalette): FieldSkin =>
  ({ id: `${animal}:${key}`, animal, name, rare, palette })

// Real colour forms of each animal.
export const FIELD_SKINS: readonly FieldSkin[] = [
  skin('hedgehog', 'blonde', 'Blonde Hedgehog', true, pal('oat', 'sand', 'linen', 'dusk')),
  skin('otter', 'sea', 'Sea Otter', false, pal('umber', 'charcoal', 'fog', 'mist')),
  skin('fawn', 'white', 'White-tailed Fawn', false, pal('ochre', 'walnut', 'linen', 'sky')),
  skin('fawn', 'piebald', 'Piebald Fawn', true, pal('linen', 'tawny', 'white', 'moss')),
  skin('badger', 'honey', 'Honey Badger', true, pal('fog', 'charcoal', 'charcoal', 'straw')),
  skin('squirrel', 'grey', 'Grey Squirrel', false, pal('ash', 'slate', 'linen', 'straw')),
  skin('squirrel', 'black', 'Black Squirrel', true, pal('charcoal', 'umber', 'slate', 'sage')),
  skin('mouse', 'harvest', 'Harvest Mouse', false, pal('ochre', 'tawny', 'linen', 'straw')),
  skin('seal', 'harp', 'Harp Seal Pup', true, pal('white', 'fog', 'white', 'dusk')),
  skin('lynx', 'canada', 'Canada Lynx', false, pal('fog', 'slate', 'linen', 'dusk')),
  skin('lynx', 'iberian', 'Iberian Lynx', true, pal('wheat', 'umber', 'linen', 'moss')),
]

// ── Pieces ────────────────────────────────────────────────────────────────

const ell = (cx: number, cy: number, rx: number, ry: number, fill: string, deg = 0): Shape => {
  const a: Attrs = { cx, cy, rx, ry, fill }
  if (deg) a.transform = `rotate(${deg} ${cx} ${cy})`
  return { t: 'ellipse', a }
}

const when = (on: boolean, c: Shape[]): Shape[] => (on ? c : [])

/** The shoulders the head sits on, in shadow. */
const shoulders = (fill: string, w = 24): Shape => half(32, 68, w, 'up', fill)

/** A small bright eye: dark, a catchlight, and a fainter second one below. */
function eyes(y: number, dx: number, r: number, d: boolean, almond = false): Shape[] {
  return both([
    almond ? ell(32 - dx, y, r * 1.15, r * 0.85, F.eye, -12) : circle(32 - dx, y, r, F.eye),
    circle(32 - dx + r * 0.38, y - r * 0.4, r * 0.34, F.white),
    ...when(d, [circle(32 - dx - r * 0.35, y + r * 0.42, r * 0.14, F.white)]),
  ])
}

/** A soft flush on each cheek, much fainter than the Mochi pack's. */
const cheeks = (y: number, dx: number): Shape[] => both([ell(32 - dx, y, 3, 1.6, F.blush)])

/** A few short strokes of fur, mirrored. */
const fur = (strokes: string, colour: string, w = 1): Shape[] => both([line(strokes, colour, w, 'round')])

/** Whiskers from a muzzle. */
const whiskers = (x: number, y: number, colour: string): Shape[] =>
  both([line(`M${x} ${y}L${x - 11} ${y - 2}M${x} ${y + 2}L${x - 11} ${y + 3}`, colour, 0.7, 'round')])

// ── The characters ────────────────────────────────────────────────────────

type Draw = (p: FieldPalette, d: boolean) => Shape[]

// A dome of spines behind a pale pointed face.
const hedgehog: Draw = (p, d) => {
  const spines: Shape[] = []
  for (let i = 0; i <= 14; i++) {
    const t = Math.PI * (1.02 + (i / 14) * 0.96)
    const bx = 32 + 21 * Math.cos(t)
    const by = 37 + 18 * Math.sin(t)
    const tx = 32 + 28 * Math.cos(t)
    const ty = 37 + 25 * Math.sin(t)
    const nx = -Math.sin(t) * 3.4
    const ny = Math.cos(t) * 3.4
    const f = (n: number) => +n.toFixed(2)
    spines.push(tri(`${f(bx - nx)},${f(by - ny)} ${f(tx)},${f(ty)} ${f(bx + nx)},${f(by + ny)}`, i % 2 ? p.shade : p.primary))
  }
  return [
    shoulders(p.shade, 26),
    ...spines,
    ell(32, 37, 23, 19, p.primary),
    ...when(d, [0, 1, 2, 3, 4].map(i => line(`M${16 + i * 8} ${24 + (i % 2) * 2}l2 -5`, p.shade, 1.2, 'round'))),
    ...both([circle(19.5, 33, 3.6, p.belly), circle(19.5, 33, 1.8, F.clay)]),
    ell(32, 42, 14.5, 12.5, p.belly),
    ell(32, 50, 7, 5.5, p.belly),
    ...cheeks(46, 8.5),
    ...eyes(40, 6.5, 2.4, d),
    circle(32, 54, 2.6, F.nose),
    ...when(d, [circle(31.2, 53.2, 0.7, F.fog)]),
  ]
}

// A broad flat head, a pale muzzle with whiskers, a big dark nose.
const otter: Draw = (p, d) => [
  shoulders(p.shade, 26),
  ...both([circle(13.5, 31, 3.6, p.shade)]),
  ell(32, 37, 20, 17.5, p.primary),
  ...both([ell(25, 45.5, 8.5, 7, p.belly)]),
  ell(32, 49, 8, 5, p.belly),
  ...when(d, fur('M23 24.5l-0.8 -2.6M27 22.6l-0.4 -2.6', p.shade, 1.1)),
  ...eyes(36, 8, 2.4, d),
  path('M28.4 41.6Q32 39.8 35.6 41.6Q34.5 44.8 32 45.4Q29.5 44.8 28.4 41.6Z', F.nose),
  line('M32 45.4V47.4M29.6 48.6Q32 50 34.4 48.6', F.nose, 1, 'round'),
  ...when(d, whiskers(23, 46, F.linen)),
]

// Long ears out to the sides, a tapering face, pale spots on the brow.
const fawn: Draw = (p, d) => [
  shoulders(p.shade, 20),
  ...both([ell(13, 25, 11, 5.5, p.primary, -28), ...when(d, [ell(13.5, 25.5, 7.5, 3, p.belly, -28)])]),
  ell(32, 34, 15.5, 15, p.primary),
  path('M19 38Q21 56 32 58Q43 56 45 38Z', p.primary),
  ell(32, 51.5, 8, 6.5, p.belly),
  ...when(d, [circle(26, 24, 1.3, p.belly), circle(37.5, 22.5, 1, p.belly), circle(33, 20, 0.9, p.belly), circle(40, 27, 0.9, p.belly)]),
  ...both([ell(23.5, 34, 4.2, 4.6, p.belly)]),
  ...eyes(34.5, 8.3, 3.1, d, true),
  ell(32, 50.5, 3.2, 2.2, F.nose),
  ...when(d, [line('M32 52.6V54.6', F.nose, 0.9, 'round')]),
]

// A wedge of a face, two dark stripes through the eyes to the ears, a grey ruff.
const badger: Draw = (p, d) => [
  shoulders(p.belly, 26),
  ell(32, 47, 24, 13, p.belly),
  ...both([circle(14, 27, 4.2, p.shade), circle(14, 26.6, 2.4, p.primary)]),
  path('M13 33Q13 17 32 16Q51 17 51 33Q51 46 32 58Q13 46 13 33Z', p.primary),
  ...both([path('M18 23Q22 18 26 21L30.5 52Q27 51 25.5 46Z', p.shade)]),
  ...eyes(34, 7.3, 2.3, d),
  ell(32, 53, 3.4, 2.4, F.nose),
  ...when(d, fur('M31 21l-0.6 4M28.6 21.6l-1 3.6', p.belly, 0.9)),
]

// Tufted ears, a pale chin, the tail curled up behind one shoulder.
const squirrel: Draw = (p, d) => [
  path('M45 60Q62 52 57 32Q53 14 40 17Q50 24 47 36Q44 46 38 56Z', p.shade),
  ...when(d, [path('M47 54Q58 46 54.5 33Q52 22 44 19Q50 27 48 37Q46 46 43 52Z', p.primary)]),
  shoulders(p.primary, 20),
  ...both([
    tri('16,30 18,13 27,23', p.primary),
    ...when(d, [tri('17.5,17 18,9 21.5,15', p.shade), tri('19,26 19.6,17 24.5,23', p.belly)]),
  ]),
  ell(32, 38, 15.5, 14.5, p.primary),
  ell(32, 47, 10.5, 8.5, p.belly),
  ...both([ell(23, 44, 5, 4.5, p.belly)]),
  ...cheeks(43, 10),
  ...eyes(36.5, 7.2, 2.6, d),
  path('M30.3 44.2H33.7L32 46.4Z', F.nose),
  ...when(d, whiskers(28, 46.5, p.shade)),
]

// Big round ears, a small pointed face, long whiskers.
const mouse: Draw = (p, d) => [
  shoulders(p.shade, 19),
  ...both([circle(17.5, 26, 9.5, p.primary), circle(17.8, 26.4, 6.5, F.clay)]),
  ell(32, 39, 14.5, 13.5, p.primary),
  path('M21 42Q24 55 32 56.5Q40 55 43 42Z', p.primary),
  ell(32, 51, 7, 5, p.belly),
  ...cheeks(46, 7.5),
  ...eyes(38.5, 6.6, 2.7, d),
  circle(32, 54.6, 1.8, F.clay),
  ...when(d, whiskers(27.5, 52, p.shade)),
]

// A round pale head, no ears, enormous eyes, a dotted muzzle.
const seal: Draw = (p, d) => [
  shoulders(p.shade, 26),
  ell(32, 38, 21, 19, p.primary),
  ...when(d, [circle(20, 26, 1.6, p.shade), circle(44, 30, 1.2, p.shade), circle(39, 22, 1, p.shade), circle(23, 51, 1.1, p.shade)]),
  ...both([ell(27.4, 47.5, 5.4, 4.4, p.belly)]),
  ...eyes(37, 8.8, 3.8, d),
  path('M29.6 44.2Q32 43 34.4 44.2Q33.6 46.4 32 46.8Q30.4 46.4 29.6 44.2Z', F.nose),
  ...when(d, both([circle(25, 47, 0.6, p.shade), circle(27.5, 48.8, 0.6, p.shade), circle(25.5, 50, 0.6, p.shade)])),
  ...when(d, whiskers(26, 48, p.shade)),
]

// A young lynx: tall ears with black tufts, a ruff of fur at the jaw, spots.
const lynx: Draw = (p, d) => [
  shoulders(p.shade, 22),
  ...both([
    tri('13,31 16,12 28,21', p.primary),
    path('M15.4 13L15.6 6.5Q16.2 5.6 16.8 6.6L17 13Z', p.shade),
    ...when(d, [tri('16,27 17.5,16 24.5,22', p.belly)]),
  ]),
  ...both([tri('12,38 18,48 8,49', p.belly), tri('17,46 24,54 14,55', p.belly)]),
  ell(32, 39, 18, 16.5, p.primary),
  ...when(d, [circle(22, 28, 1, p.shade), circle(26, 25, 0.9, p.shade), circle(42, 28, 1, p.shade), circle(38, 25, 0.9, p.shade),
    line('M31 25V30M33 25V30', p.shade, 0.9, 'round')]),
  ell(32, 48, 9.5, 7, p.belly),
  ...both([ell(23.5, 46, 5, 4, p.belly)]),
  ...eyes(38, 7.8, 2.9, d, true),
  path('M30 44.4H34L32 46.8Z', F.clay),
  line('M32 46.8V48.4M29.4 49.4Q32 50.4 34.6 49.4', F.nose, 0.9, 'round'),
  ...when(d, whiskers(26.5, 48.5, p.shade)),
]

const DRAW: Record<FieldAnimal, Draw> = { hedgehog, otter, fawn, badger, squirrel, mouse, seal, lynx }

export function fieldShapes(animal: FieldAnimal, p: FieldPalette, detail = true): Shape[] {
  return DRAW[animal](p, detail)
}

// Behind each head, a little of where it lives, a tone off the plate.
type Backdrop = (c: string, k: string) => Shape[]
const blade = (x: number, h: number, lean: number, fill: string): Shape =>
  path(`M${x - 1.6} 64Q${x + lean * 0.4} ${64 - h * 0.6} ${x + lean} ${64 - h}Q${x + lean * 0.2} ${64 - h * 0.5} ${x + 1.6} 64Z`, fill)
const leaf = (x: number, y: number, len: number, deg: number, fill: string): Shape =>
  group([path(`M0 0Q${len * 0.5} ${-len * 0.28} ${len} 0Q${len * 0.5} ${len * 0.28} 0 0Z`, fill)], { transform: `translate(${x} ${y}) rotate(${deg})` })
const fern = (x: number, y: number, deg: number, fill: string): Shape =>
  group([line('M0 0L0 -30', fill, 1.2, 'round'), ...[0, 1, 2, 3, 4, 5].flatMap(i => {
    const len = 9 - i * 1.2
    return [leaf(0, -4 - i * 4.5, len, -150, fill), leaf(0, -4 - i * 4.5, len, -30, fill)]
  })], { transform: `translate(${x} ${y}) rotate(${deg})` })

const BACKDROPS: Record<FieldAnimal, Backdrop> = {
  hedgehog: c => [leaf(6, 12, 13, 20, c), leaf(50, 8, 11, 140, c), leaf(56, 40, 10, -160, c), leaf(4, 46, 9, -20, c)],
  otter: c => [10, 26, 42].map((y, i) => path(`M0 ${y}Q8 ${y - 4} 16 ${y}T32 ${y}T48 ${y}T64 ${y}V${y + 3}Q56 ${y - 1} 48 ${y + 3}T32 ${y + 3}T16 ${y + 3}T0 ${y + 3}Z`, i === 1 ? c : c)),
  fawn: c => [3, 9, 15, 50, 56, 61].map((x, i) => blade(x, 22 + (i % 3) * 7, i < 3 ? 4 : -4, c)),
  badger: (c, k) => [circle(50, 13, 9, k), circle(54, 10, 7.5, c), ...[[12, 10], [22, 6], [8, 22], [44, 26]].map(([x, y]) => circle(x, y, 0.9, k))],
  squirrel: c => [fern(6, 64, 18, c), fern(58, 64, -20, c)],
  mouse: c => [6, 12, 52, 58].flatMap((x, i) => [line(`M${x} 64Q${x + (i < 2 ? 3 : -3)} 40 ${x + (i < 2 ? 6 : -6)} 22`, c, 1.2, 'round'),
    ...[0, 1, 2, 3].map(j => ell(x + (i < 2 ? 6 : -6) - (i < 2 ? 1 : -1) * j * 0.6, 22 + j * 3.2, 1.6, 2.6, c, i < 2 ? 25 : -25))]),
  seal: (c, k) => [path('M0 52Q16 46 32 52T64 52V64H0Z', c), ...[[10, 12], [24, 6], [50, 10], [56, 24], [6, 30]].map(([x, y]) => circle(x, y, 1.1, k))],
  lynx: c => [tri('0,64 10,30 20,64', c), tri('14,64 24,40 34,64', c), tri('44,64 54,26 64,64', c), tri('36,64 44,44 52,64', c)],
}

/** The backdrop's tone: a step lighter or darker than the plate, never the head's. */
const TONE: Record<string, [string, string]> = {
  [F.sage]: [F.moss, F.linen], [F.sky]: [F.mist, F.white], [F.clay]: [F.blush, F.straw], [F.mist]: [F.sage, F.white],
  [F.moss]: [F.pine, F.oat], [F.dusk]: [F.sky, F.white], [F.pine]: [F.moss, F.oat], [F.straw]: [F.wheat, F.white],
}

export function fieldBackdrop(animal: FieldAnimal, p: FieldPalette): Shape[] {
  const [c, k] = TONE[p.ground] ?? [F.oat, F.white]
  return BACKDROPS[animal](c, k)
}

const TILT: Record<FieldAnimal, number> = {
  hedgehog: -4, otter: 5, fawn: -3, badger: 3, squirrel: -5, mouse: 4, seal: -4, lynx: 3,
}

export interface FieldWorn {
  hat?: FieldHat
  glasses?: FieldGlasses
  necklace?: FieldNecklace
}

export function fieldHeadTransform(animal: FieldAnimal, worn: FieldWorn = {}): string {
  const zoom = worn.hat ? 0.98 : 1.06
  const y = worn.hat ? 3 : 2
  return `translate(32 ${32 + y}) rotate(${TILT[animal]}) scale(${zoom}) translate(-32 -32)`
}

export const FIELD_ANCHORS: Record<FieldAnimal, AccessoryAnchor> = {
  hedgehog: { crownY: 19, eyeY: 40, eyeDX: 6.5, neckY: 58, hatScale: 0.95, lensR: 4.2, neckDX: 12, neckRise: 3 },
  otter: { crownY: 20.5, eyeY: 36, eyeDX: 8, neckY: 55, neckDX: 14, neckRise: 3 },
  fawn: { crownY: 19.5, eyeY: 34.5, eyeDX: 8.3, neckY: 58.5, hatScale: 0.85, lensR: 4.8, neckDX: 11, neckRise: 3 },
  badger: { crownY: 17, eyeY: 34, eyeDX: 7.3, neckY: 58, hatScale: 0.95, lensR: 4.4, neckDX: 12, neckRise: 3 },
  squirrel: { crownY: 24, eyeY: 36.5, eyeDX: 7.2, neckY: 55.5, hatScale: 0.8, lensR: 4.4, neckDX: 11, neckRise: 3 },
  mouse: { crownY: 26, eyeY: 38.5, eyeDX: 6.6, neckY: 56.5, hatScale: 0.75, lensR: 4.4, neckDX: 10, neckRise: 3 },
  seal: { crownY: 19.5, eyeY: 37, eyeDX: 8.8, neckY: 57, lensR: 5.6, neckDX: 14, neckRise: 3 },
  lynx: { crownY: 23, eyeY: 38, eyeDX: 7.8, neckY: 55.5, hatScale: 0.85, lensR: 4.6, neckDX: 12, neckRise: 3 },
}

// ── What a character wears ────────────────────────────────────────────────

export type FieldHat = 'straw' | 'flatcap' | 'acorn' | 'bucket'
export type FieldGlasses = 'tortoise' | 'wire'
export type FieldNecklace = 'neckerchief' | 'tag' | 'binoculars'

export interface FieldItem {
  id: string
  slot: 'hat' | 'glasses' | 'necklace'
  key: FieldHat | FieldGlasses | FieldNecklace
  name: string
  rarity: 'common' | 'rare' | 'mythic'
  line: string
}

const item = (slot: FieldItem['slot'], key: FieldItem['key'], name: string, rarity: FieldItem['rarity'], text: string): FieldItem =>
  ({ id: `${slot}:${key}`, slot, key, name, rarity, line: text })

export const FIELD_ITEMS: readonly FieldItem[] = [
  item('hat', 'straw', 'Straw Hat', 'common', 'For studying outside in July.'),
  item('hat', 'bucket', 'Bucket Hat', 'common', 'Waxed canvas. Rain is in the forecast.'),
  item('hat', 'flatcap', 'Tweed Flat Cap', 'rare', 'Worn by the senior reserving actuary since 1987.'),
  item('hat', 'acorn', 'Acorn Cap', 'mythic', 'Found, not bought. You paid for it anyway.'),
  item('glasses', 'wire', 'Wire Glasses', 'common', 'Thin brass rims, for the footnotes.'),
  item('glasses', 'tortoise', 'Tortoiseshell Glasses', 'rare', 'Very serious. Very credible.'),
  item('necklace', 'neckerchief', 'Neckerchief', 'common', 'Linen, knotted at the side.'),
  item('necklace', 'tag', 'Leather Collar', 'common', 'With a brass tag, in case you get lost in the syllabus.'),
  item('necklace', 'binoculars', 'Field Binoculars', 'rare', 'For spotting outliers at a distance.'),
]

const HAT_HEIGHT = 18

/** How far a head shrinks, about the plate's foot, so a hat fits above it. */
export function fieldHatRoom(a: AccessoryAnchor): number {
  const top = a.crownY - HAT_HEIGHT * (a.hatScale ?? 1)
  return Math.min(0.92, (64 - 3.5) / (64 - top))
}

const HATS: Record<FieldHat, (d: boolean) => Shape[]> = {
  straw: d => [
    ell(0, -1, 21, 4.6, F.ochre),
    ell(0, -2, 20, 4, F.straw),
    path('M-11 -2Q-11 -15 0 -15Q11 -15 11 -2Z', F.straw),
    ...when(d, [line('M-9 -9Q0 -11 9 -9M-10 -5Q0 -7 10 -5', F.ochre, 0.8, 'round')]),
    path('M-11 -5Q0 -7.5 11 -5V-2Q0 -4.5 -11 -2Z', F.pine),
  ],
  bucket: d => [
    path('M-17 1Q-15 -5 -11 -5H11Q15 -5 17 1Q0 -2 -17 1Z', F.moss),
    path('M-11 -4L-9.5 -15Q0 -18 9.5 -15L11 -4Q0 -6 -11 -4Z', F.sage),
    ...when(d, [line('M-10 -8Q0 -10 10 -8', F.moss, 0.9, 'round'), circle(-6, -12, 0.7, F.moss), circle(6, -12, 0.7, F.moss)]),
  ],
  flatcap: d => [
    path('M-14 -1Q-15 -12 -2 -14Q12 -14 15 -5L22 -2Q20 1 13 0Q0 -2 -14 -1Z', F.walnut),
    ...when(d, [line('M-12 -4L13 -9M-10 -9L8 -12.5M-6 -12.8L2 -13.6', F.wheat, 0.7, 'round'), line('M-13 -7L11 -3', F.umber, 0.6, 'round')]),
    path('M13 0Q20 1 22 -2Q18 -3.5 14 -3Z', F.umber),
  ],
  acorn: d => [
    path('M-15 1Q-16 -14 0 -15Q16 -14 15 1Q0 -2 -15 1Z', F.tawny),
    ...when(d, [-11, -6, -1, 4, 9].flatMap(x => [line(`M${x} -1L${x + 3} -11`, F.rust, 0.9, 'round'), line(`M${x + 3} -1L${x} -11`, F.rust, 0.9, 'round')])),
    path('M-1.2 -14.5Q-1 -19 2.5 -21L3.4 -19.6Q1 -18 1.2 -14.5Z', F.walnut),
  ],
}

const GLASSES: Record<FieldGlasses, (a: AccessoryAnchor, d: boolean) => Shape[]> = {
  wire: a => {
    const r = (a.lensR ?? 5) + 0.6
    const l = 32 - a.eyeDX
    const rt = 32 + a.eyeDX
    return [
      line(`M${l + r} ${a.eyeY - 0.6}Q32 ${a.eyeY - 2.4} ${rt - r} ${a.eyeY - 0.6}M${l - r} ${a.eyeY}H${l - r - 5}M${rt + r} ${a.eyeY}H${rt + r + 5}`, F.brass, 1.1, 'round'),
      { t: 'ellipse', a: { cx: l, cy: a.eyeY, rx: r, ry: r * 0.86, fill: 'rgba(255,255,255,0.22)', stroke: F.brass, 'stroke-width': 1.2 } },
      { t: 'ellipse', a: { cx: rt, cy: a.eyeY, rx: r, ry: r * 0.86, fill: 'rgba(255,255,255,0.22)', stroke: F.brass, 'stroke-width': 1.2 } },
    ]
  },
  tortoise: (a, d) => {
    const r = (a.lensR ?? 5) + 0.9
    const l = 32 - a.eyeDX
    const rt = 32 + a.eyeDX
    const frame = (cx: number): Shape[] => [
      rect(cx - r, a.eyeY - r * 0.85, 2 * r, r * 1.7, 'rgba(255,255,255,0.2)', r * 0.55),
      { t: 'rect', a: { x: cx - r, y: a.eyeY - r * 0.85, width: 2 * r, height: r * 1.7, rx: r * 0.55, fill: 'none', stroke: F.walnut, 'stroke-width': 2.2 } },
      ...when(d, [circle(cx - r * 0.7, a.eyeY - r * 0.75, 0.7, F.ochre), circle(cx + r * 0.4, a.eyeY + r * 0.82, 0.6, F.ochre), circle(cx + r, a.eyeY - r * 0.1, 0.6, F.ochre)]),
    ]
    return [
      line(`M${l + r} ${a.eyeY - 1}H${rt - r}M${l - r} ${a.eyeY - 1}H${l - r - 5}M${rt + r} ${a.eyeY - 1}H${rt + r + 5}`, F.walnut, 2, 'round'),
      ...frame(l), ...frame(rt),
    ]
  },
}

const neckCurve = (a: AccessoryAnchor): string => {
  const dx = a.neckDX ?? 12
  const rise = a.neckRise ?? 6
  return `M${32 - dx} ${a.neckY - rise}Q32 ${a.neckY + rise} ${32 + dx} ${a.neckY - rise}`
}

const NECKLACES: Record<FieldNecklace, (a: AccessoryAnchor, d: boolean) => Shape[]> = {
  neckerchief: (a, d) => {
    const y = a.neckY
    return [
      path(`M${24} ${y - 1}L${40} ${y - 1}L${33} ${y + 9}Z`, F.clay),
      line(neckCurve(a), F.clay, 4, 'round'),
      ...when(d, [line(`M${26} ${y + 0.5}L${38} ${y + 0.5}`, F.blush, 0.8, 'round')]),
      circle(39, y - 0.5, 2.4, F.rust),
      path(`M40 ${y}L44 ${y + 4}L41 ${y + 4.6}Z`, F.clay),
    ]
  },
  tag: (a, d) => [
    line(neckCurve(a), F.walnut, 3.4, 'round'),
    ...when(d, [line(neckCurve(a), F.tawny, 0.6, 'round')]),
    ring(32, a.neckY + 2, 1.4, F.brass, 0.9),
    circle(32, a.neckY + 5.6, 3, F.brass),
    ...when(d, [circle(32, a.neckY + 5.6, 1.6, F.straw)]),
  ],
  binoculars: (a, d) => {
    const y = a.neckY + 3
    return [
      line(neckCurve(a), F.umber, 1.4, 'round'),
      rect(25, y - 3, 6, 8, F.charcoal, 2),
      rect(33, y - 3, 6, 8, F.charcoal, 2),
      rect(30, y - 1, 4, 3, F.slate, 1),
      circle(28, y + 4, 2.4, F.slate),
      circle(36, y + 4, 2.4, F.slate),
      ...when(d, [circle(27.4, y + 3.4, 0.8, F.sky), circle(35.4, y + 3.4, 0.8, F.sky)]),
    ]
  },
}

export function fieldWornShapes(a: AccessoryAnchor, worn: FieldWorn, detail = true): Shape[] {
  const out: Shape[] = []
  if (worn.necklace) out.push(...NECKLACES[worn.necklace](a, detail))
  if (worn.glasses) out.push(...GLASSES[worn.glasses](a, detail))
  if (worn.hat) out.push(group(HATS[worn.hat](detail), { transform: `translate(32 ${a.crownY}) scale(${a.hatScale ?? 1})` }))
  return out
}

/** A whole icon: plate, backdrop, the head and what it wears. */
export function fieldIconShapes(animal: FieldAnimal, p: FieldPalette, worn: FieldWorn = {}, detail = true): Shape[] {
  const a = FIELD_ANCHORS[animal]
  const head = [...fieldShapes(animal, p, detail), ...fieldWornShapes(a, worn, detail)]
  const room = worn.hat ? fieldHatRoom(a) : 1
  return [
    circle(32, 32, 32, p.ground),
    ...fieldBackdrop(animal, p),
    group(room === 1 ? head : [group(head, { transform: `translate(32 64) scale(${room}) translate(-32 -64)` })],
      { transform: fieldHeadTransform(animal, worn) }),
  ]
}

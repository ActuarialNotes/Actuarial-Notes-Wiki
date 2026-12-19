// The cosmetics as shapes: every character, hat, pair of glasses and necklace
// as a short list of circles, half-discs, quarter-discs, triangles and bars in
// the flat colours of lib/bauhaus.ts. No outlines, no gradients: a shape is
// told from the one behind it by colour alone, the way a Bauhaus poster is.
//
// Pure data, so one drawing feeds every surface: components/AnimalIcon.tsx and
// components/BannerArt.tsx turn a list into React elements, and `toSvg`
// turns it into markup (the tests, the design sheet).
//
// Every drawing is in a 64-unit box. At 32 px and under, `detail` is off and a
// drawing drops its smallest pieces, so what is left still reads.

import { BAUHAUS as B } from './bauhaus'
import type { AnimalType } from './avatar'
import type { GlassesKey, HatKey, NecklaceKey, Worn } from './accessories'
import type { AccessoryAnchor } from './accessoryAnchors'

/** A character's colours: the head, its accent, its light parts, and the plate behind it. */
export interface ArtPalette {
  primary: string
  secondary: string
  belly: string
  ground?: string
}

export type Attrs = Record<string, string | number>
export type ShapeTag = 'circle' | 'ellipse' | 'rect' | 'path' | 'polygon' | 'g'
export interface Shape {
  t: ShapeTag
  a: Attrs
  c?: Shape[]
}

// ── The primitives ────────────────────────────────────────────────────────

export const circle = (cx: number, cy: number, r: number, fill: string): Shape => ({ t: 'circle', a: { cx, cy, r, fill } })
export const rect = (x: number, y: number, width: number, height: number, fill: string, rx = 0): Shape =>
  ({ t: 'rect', a: rx ? { x, y, width, height, rx, fill } : { x, y, width, height, fill } })
export const tri = (points: string, fill: string): Shape => ({ t: 'polygon', a: { points, fill } })
export const path = (d: string, fill: string): Shape => ({ t: 'path', a: { d, fill } })
/** An unfilled line: a whisker, a wire, a frame. */
export const line = (d: string, stroke: string, width: number, cap: 'butt' | 'round' = 'butt'): Shape =>
  ({ t: 'path', a: { d, fill: 'none', stroke, 'stroke-width': width, 'stroke-linecap': cap, 'stroke-linejoin': 'round' } })
export const ring = (cx: number, cy: number, r: number, stroke: string, width: number, fill = 'none'): Shape =>
  ({ t: 'circle', a: { cx, cy, r, fill, stroke, 'stroke-width': width } })

type Side = 'up' | 'down' | 'left' | 'right'
/** Half a disc, its flat edge through (cx, cy), its round side facing `side`. */
export function half(cx: number, cy: number, r: number, side: Side, fill: string): Shape {
  const d = {
    up: `M${cx - r} ${cy}A${r} ${r} 0 0 1 ${cx + r} ${cy}Z`,
    down: `M${cx - r} ${cy}A${r} ${r} 0 0 0 ${cx + r} ${cy}Z`,
    left: `M${cx} ${cy - r}A${r} ${r} 0 0 0 ${cx} ${cy + r}Z`,
    right: `M${cx} ${cy - r}A${r} ${r} 0 0 1 ${cx} ${cy + r}Z`,
  }[side]
  return path(d, fill)
}

type Corner = 'tl' | 'tr' | 'bl' | 'br'
/** A quarter disc, its corner at (cx, cy), its arc facing `corner`. */
export function quarter(cx: number, cy: number, r: number, corner: Corner, fill: string): Shape {
  const d = {
    tl: `M${cx} ${cy}L${cx - r} ${cy}A${r} ${r} 0 0 1 ${cx} ${cy - r}Z`,
    tr: `M${cx} ${cy}L${cx} ${cy - r}A${r} ${r} 0 0 1 ${cx + r} ${cy}Z`,
    br: `M${cx} ${cy}L${cx + r} ${cy}A${r} ${r} 0 0 1 ${cx} ${cy + r}Z`,
    bl: `M${cx} ${cy}L${cx} ${cy + r}A${r} ${r} 0 0 1 ${cx - r} ${cy}Z`,
  }[corner]
  return path(d, fill)
}

export const group = (c: Shape[], a: Attrs = {}): Shape => ({ t: 'g', a, c })
/** The shapes, and the same shapes mirrored across the drawing's middle. */
export const both = (c: Shape[]): Shape[] => [...c, group(c, { transform: 'matrix(-1 0 0 1 64 0)' })]
const when = (on: boolean, c: Shape[]): Shape[] => (on ? c : [])

// ── The characters ────────────────────────────────────────────────────────

type Draw = (p: ArtPalette, detail: boolean) => Shape[]

const EYE = B.ink
const WHITE = B.white
const GOLD = B.yellow

// A head of triangles: two ears, the face an inverted triangle, a white muzzle in its point.
const fox: Draw = (p, d) => [
  ...both([
    tri('10,6 28,19 10,27', p.primary),
    ...when(d, [tri('13,13 22,19 13,23', p.secondary)]),
  ]),
  tri('8,19 56,19 32,58', p.primary),
  tri('16,32 48,32 32,58', p.belly),
  ...both([circle(23, 27, 2.9, EYE)]),
  circle(32, 54, 3.2, EYE),
]

// Two big round ears and a long dark nose.
const koala: Draw = (p, d) => [
  ...both([
    circle(13, 24, 10, p.secondary),
    ...when(d, [half(13, 24, 5.5, 'right', p.belly)]),
  ]),
  circle(32, 37, 18.5, p.primary),
  ...both([circle(23.5, 34, 2.7, EYE)]),
  rect(27.5, 33, 9, 14, EYE, 4.5),
  ...when(d, [half(32, 51, 3, 'down', p.secondary)]),
]

// A half-disc face under two round eyes, lids half down.
const frog: Draw = (p, d) => [
  ...both([
    circle(20, 22, 9.5, p.primary),
    circle(20, 22, 6, WHITE),
    half(20, 22, 6, 'down', EYE),
  ]),
  half(32, 30, 24, 'down', p.primary),
  rect(8, 28, 48, 3, p.primary),
  ...when(d, [half(32, 54, 11, 'up', p.belly), ...both([circle(15, 38, 2.6, p.secondary)])]),
  rect(22, 40, 20, 2.8, EYE, 1.4),
]

// A square owl: tufts, two big round eyes, a yellow beak.
const owl: Draw = (p, d) => [
  ...both([tri('13,8 26,17 13,17', p.secondary)]),
  rect(13, 16, 38, 42, p.primary),
  ...both([circle(23.5, 32, 9.5, p.belly), circle(23.5, 32, 4.2, EYE)]),
  ...when(d, [
    tri('15,50 20,50 17.5,54.5', p.secondary), tri('22,50 27,50 24.5,54.5', p.secondary),
    tri('37,50 42,50 39.5,54.5', p.secondary), tri('44,50 49,50 46.5,54.5', p.secondary),
    tri('29.5,50 34.5,50 32,54.5', p.secondary),
  ]),
  tri('28.5,38 35.5,38 32,46', GOLD),
]

// A broad face cut to a point, a pale diamond muzzle.
const wolf: Draw = (p, d) => [
  ...both([
    tri('13,4 28,19 11,23', p.primary),
    ...when(d, [tri('15,10 23,18 14.5,20', p.secondary)]),
  ]),
  tri('9,21 55,21 55,36 32,58 9,36', p.primary),
  tri('17,37 32,30 47,37 32,57', p.belly),
  ...both([circle(22.5, 30, 2.8, EYE)]),
  circle(32, 52, 3.2, EYE),
]

// A dome on four legs, spots on top.
const octopus: Draw = (p, d) => [
  rect(11, 32, 8.5, 20, p.primary, 4.25),
  rect(21.5, 32, 8.5, 24, p.primary, 4.25),
  rect(34, 32, 8.5, 24, p.primary, 4.25),
  rect(44.5, 32, 8.5, 20, p.primary, 4.25),
  circle(32, 27, 18, p.primary),
  ...when(d, [circle(24, 15, 2.6, p.secondary), circle(38, 13.5, 1.9, p.secondary), circle(42, 19, 1.5, p.secondary)]),
  ...both([circle(25, 29, 5.2, WHITE), circle(25.5, 29.5, 2.6, EYE)]),
  half(32, 37, 2.8, 'down', EYE),
]

// Round ears, a round head, a pale muzzle with a half-disc nose.
const bear: Draw = (p, d) => [
  ...both([circle(15, 18, 8, p.primary), ...when(d, [circle(15, 18, 4, p.belly)])]),
  circle(32, 36, 20.5, p.primary),
  circle(32, 44, 9.5, p.belly),
  half(32, 39.5, 4.5, 'down', EYE),
  ...both([circle(23.5, 32, 2.8, EYE)]),
  ...when(d, [rect(31.2, 43, 1.6, 4, EYE)]),
]

// A bust: a round head on round shoulders, the face a heart of two circles and a triangle.
const penguin: Draw = (p, d) => [
  half(32, 66, 20, 'up', p.primary),
  ...when(d, [half(32, 66, 12, 'up', p.belly)]),
  circle(32, 30, 19, p.primary),
  ...both([circle(26, 30, 8, p.belly)]),
  tri('18.5,32 45.5,32 32,48', p.belly),
  ...both([circle(26, 30, 2.7, EYE)]),
  tri('28,37 36,37 32,44', p.secondary),
]

// Two tall ears, a round head, a pink triangle nose.
const rabbit: Draw = (p, d) => [
  ...both([
    rect(17, 1, 11, 34, p.primary, 5.5),
    ...when(d, [rect(20, 5, 5, 24, p.secondary, 2.5)]),
  ]),
  circle(32, 42, 18.5, p.primary),
  circle(32, 49, 7.5, p.belly),
  ...both([circle(25, 39, 2.7, EYE)]),
  tri('29.5,44.5 34.5,44.5 32,47.5', p.secondary),
]

// Triangle ears over a square-topped head, a muzzle of two circles.
const cat: Draw = (p, d) => [
  ...both([
    tri('11,6 28,20 11,28', p.primary),
    ...when(d, [tri('14,13 23,20 14,24', p.secondary)]),
  ]),
  path('M11 20H53V36A21 21 0 0 1 11 36Z', p.primary),
  ...when(d, [rect(26.5, 20, 2.4, 7, p.secondary), rect(30.8, 20, 2.4, 8.5, p.secondary), rect(35.1, 20, 2.4, 7, p.secondary)]),
  ...both([circle(28, 46, 5.2, p.belly), circle(24, 35, 2.9, EYE)]),
  tri('29.5,41 34.5,41 32,44', p.secondary),
  ...when(d, both([line('M22 45L7 43M22 48.5L8 50', EYE, 1.3)])),
]

// Ears, a round head, the mask a bar across the eyes.
const raccoon: Draw = (p, d) => [
  ...both([tri('11,8 27,19 12,27', p.primary), ...when(d, [tri('14,14 21,19 14,22', p.belly)])]),
  circle(32, 38, 19.5, p.primary),
  ...when(d, [rect(30, 19, 4, 11, p.secondary, 2)]),
  rect(9, 29.5, 46, 12, p.secondary, 6),
  ...both([circle(23, 35.5, 3.7, WHITE), circle(23.4, 35.8, 2, EYE)]),
  half(32, 43, 10, 'down', p.belly),
  circle(32, 45.5, 2.8, EYE),
]

// Black ears, round black patches, a half-disc nose.
const panda: Draw = (p, d) => [
  ...both([circle(17, 17, 8, p.secondary)]),
  circle(32, 36, 20.5, p.primary),
  ...both([circle(24, 34, 6.5, p.secondary), circle(24.5, 33.5, 2.6, WHITE), ...when(d, [circle(24.9, 33.9, 1.3, EYE)])]),
  half(32, 42, 4, 'down', EYE),
]

// Horns and spines, a square head on a long snout, gold eyes with slits.
const dragon: Draw = (p, d) => [
  ...both([
    tri('20,20 10,2 27,15', p.secondary),
    tri('15,24 3,20 15,36', p.primary),
  ]),
  tri('27,16 32,7 37,16', p.secondary),
  path('M14 34V24A10 10 0 0 1 24 14H40A10 10 0 0 1 50 24V34Z', p.primary),
  rect(18, 32, 28, 25, p.primary, 8),
  rect(20, 44, 24, 12, p.belly, 6),
  ...both([circle(24, 30, 4, GOLD), rect(23, 27, 2, 6, EYE, 1)]),
  ...both([circle(27.5, 48, 1.6, EYE)]),
  ...when(d, [rect(22, 36, 20, 2, p.secondary, 1)]),
]

// A long face, a gold horn, the mane a run of half-discs down one side.
const unicorn: Draw = (p, d) => [
  half(20, 23, 8, 'left', p.secondary),
  half(20, 37, 8, 'left', p.secondary),
  ...when(d, [half(20, 50, 7, 'left', p.secondary)]),
  ...both([tri('19,22 21,7 28,18', p.primary)]),
  tri('29,18 32,0 35,18', GOLD),
  ...when(d, [rect(29.9, 6, 4.2, 1.6, B.ochre), rect(29.2, 11, 5.6, 1.6, B.ochre)]),
  rect(19, 15, 26, 44, p.primary, 13),
  half(32, 46, 13, 'down', p.belly),
  rect(19, 44, 26, 2, p.belly),
  tri('23,15 39,15 29,26', p.secondary),
  ...both([circle(26, 34, 2.7, EYE), circle(28.5, 51, 1.4, EYE)]),
]

// A crest of three flames, a round head, a gold beak.
const phoenix: Draw = (p, d) => [
  ...both([
    tri('22,22 14,4 30,17', p.secondary),
    tri('16,34 2,24 17,27', p.secondary),
  ]),
  tri('27,21 32,1 37,21', GOLD),
  circle(32, 37, 18.5, p.primary),
  ...both([circle(25, 35.5, 6, p.belly), circle(25.3, 35.5, 2.7, EYE)]),
  ...when(d, [half(32, 25, 5, 'down', p.secondary)]),
  tri('28,41 36,41 32,50', GOLD),
]

const ANIMALS: Record<AnimalType, Draw> = {
  fox, koala, frog, owl, wolf, octopus, bear, penguin, rabbit, cat, raccoon, panda, dragon, unicorn, phoenix,
}

/** A character's head, its colours from `palette`. */
export function animalShapes(animal: AnimalType, palette: ArtPalette, detail = true): Shape[] {
  return ANIMALS[animal](palette, detail)
}

/** The plate behind a head: its own colour, or a light one when a palette names none. */
export function plateColour(palette: ArtPalette): string {
  return palette.ground ?? B.paper
}

// Behind each head, a composition of its own: the plate is a poster, not a
// disc. Each takes the palette's accent (or its light colour, when the accent
// is the plate's), so a skin recolours its backdrop too.
type Backdrop = (c: string, k: string) => Shape[]
const BACKDROPS: Record<AnimalType, Backdrop> = {
  fox: (c, k) => [quarter(64, 64, 52, 'tl', c), rect(0, 0, 64, 7, k)],
  koala: (c, k) => [circle(54, 12, 18, c), rect(0, 50, 64, 5, k)],
  frog: (c, k) => [half(32, 64, 30, 'up', c), ...[8, 20, 32, 44, 56].map(x => circle(x, 6, 2.6, k))],
  owl: (c, k) => [circle(50, 50, 22, c), tri('0,0 26,0 0,26', k)],
  wolf: (c, k) => [tri('0,64 64,0 64,64', c), circle(10, 10, 6, k)],
  octopus: (c, k) => [0, 12, 24, 36, 48, 60].map((y, i) => rect(0, y, 64, 6, i % 2 ? k : c)),
  bear: (c, k) => [quarter(0, 0, 44, 'br', c), quarter(64, 64, 30, 'tl', k)],
  penguin: (c, k) => [half(64, 32, 30, 'left', c), rect(0, 0, 10, 64, k)],
  rabbit: (c, k) => [circle(12, 52, 20, c), rect(46, 0, 18, 64, k)],
  cat: (c, k) => [rect(36, 0, 28, 64, c), circle(14, 54, 9, k)],
  raccoon: (c, k) => [tri('0,0 64,0 0,64', c), ring(52, 52, 12, k, 5)],
  panda: (c, k) => [circle(32, 32, 26, c), circle(32, 32, 16, k)],
  dragon: (c, k) => [tri('0,64 16,30 32,64', c), tri('32,64 48,30 64,64', c), tri('16,0 32,30 48,0', k)],
  unicorn: (c, k) => [quarter(0, 64, 40, 'tr', c), quarter(64, 0, 28, 'bl', k), circle(52, 50, 5, c)],
  phoenix: (c, k) => [
    ...[0, 1, 2, 3, 4, 5].map(i => {
      const at = (t: number) => `${Math.round(32 + 60 * Math.cos(t))},${Math.round(40 + 60 * Math.sin(t))}`
      return tri(`32,40 ${at(i * Math.PI / 3)} ${at(i * Math.PI / 3 + 0.5)}`, c)
    }),
    circle(32, 40, 26, k),
  ],
}

/** The backdrop's two colours: neither is the plate's, and the first isn't the head's. */
function backdropColours(p: ArtPalette): [string, string] {
  const ground = plateColour(p)
  const pick = (cs: string[]) => cs.find(c => c !== ground && c !== p.primary) ?? B.ink
  const first = pick([p.secondary, p.belly, B.yellow, B.red])
  const second = pick([p.belly, B.ink, B.white].filter(c => c !== first))
  return [first, second]
}

export function backdropShapes(animal: AnimalType, p: ArtPalette): Shape[] {
  const [c, k] = backdropColours(p)
  return BACKDROPS[animal](c, k)
}

// The head is drawn close up, cropped by the plate, and a little off true.
const TILT: Record<AnimalType, number> = {
  fox: -8, koala: 6, frog: -4, owl: 5, wolf: -6, octopus: 8, bear: -5, penguin: 4,
  rabbit: -7, cat: 7, raccoon: -5, panda: 4, dragon: -6, unicorn: 7, phoenix: -4,
}

/** How a head (and what it wears) is placed on its plate: zoomed in, tilted. */
export function headTransform(animal: AnimalType, worn: Worn = {}): string {
  // A hat or a necklace needs the room the close-up crops away.
  const zoom = worn.hat ? 1.08 : worn.necklace ? 1.16 : 1.32
  const y = worn.hat ? 4 : worn.necklace ? 1 : 6
  return `translate(32 ${32 + y}) rotate(${TILT[animal]}) scale(${zoom}) translate(-32 -32)`
}

// ── What a character wears ────────────────────────────────────────────────

// Hats: drawn round (0, 0), the middle of their base, rising to about -21.
const HATS: Record<HatKey, (d: boolean) => Shape[]> = {
  beanie: d => [
    circle(0, -18, 4, B.red),
    half(0, -2, 15, 'up', B.blue),
    ...when(d, [rect(-14.5, -10, 29, 2.6, B.sky)]),
    rect(-16, -4, 32, 7, B.navy),
  ],
  party: d => [
    group([
      tri('-10,0 0,-21 10,0', B.red),
      ...when(d, [path('M-6.2 -8H6.2L8.1 -4H-8.1Z', GOLD)]),
      circle(0, -21, 3.6, GOLD),
    ], { transform: 'rotate(-10)' }),
  ],
  eyeshade: d => [
    rect(-15, -8, 30, 4, B.ink),
    path('M-19 0L-15 -6H15L19 0Z', B.green),
    ...when(d, [rect(-15, -6, 30, 1.6, B.mint)]),
  ],
  mortarboard: d => [
    rect(-11, -9, 22, 10, B.ink),
    tri('-21,-11 0,-17 21,-11 0,-5', B.ink),
    circle(0, -11, 1.8, GOLD),
    line('M0 -11L15 -9V-1', GOLD, 1.5),
    ...when(d, [rect(13.5, -2, 3, 5, GOLD)]),
  ],
  tophat: d => [
    rect(-10, -22, 20, 20, B.ink),
    rect(-10, -8, 20, 4.5, B.red),
    rect(-16, -3, 32, 4, B.ink, 2),
    ...when(d, [rect(5, -20, 2.5, 10, B.charcoal)]),
  ],
  crown: d => [
    tri('-15,0 -15,-15 -7.5,-8 0,-19 7.5,-8 15,-15 15,0', GOLD),
    rect(-15, -4, 30, 4, B.ochre),
    ...when(d, [circle(-15, -15, 2, B.red), circle(0, -19, 2.2, B.blue), circle(15, -15, 2, B.red)]),
  ],
}

// Glasses: placed on a character's eyes.
const GLASSES: Record<GlassesKey, (a: AccessoryAnchor, d: boolean) => Shape[]> = {
  round: a => {
    const r = a.lensR ?? 5
    const l = 32 - a.eyeDX
    const rt = 32 + a.eyeDX
    return [
      line(`M${l - r} ${a.eyeY}H${l - r - 5}M${rt + r} ${a.eyeY}H${rt + r + 5}M${l + r} ${a.eyeY}H${rt - r}`, B.ink, 2),
      ring(l, a.eyeY, r, B.ink, 2.2, 'rgba(251,248,241,0.25)'),
      ring(rt, a.eyeY, r, B.ink, 2.2, 'rgba(251,248,241,0.25)'),
    ]
  },
  // Half-discs low on the face, the eyes peering over them.
  halfmoon: a => {
    const r = (a.lensR ?? 5) + 0.6
    const y = a.eyeY + 2.2
    const l = 32 - a.eyeDX
    const rt = 32 + a.eyeDX
    return [
      line(`M${l - r} ${y}L${l - r - 5} ${y - 2.5}M${rt + r} ${y}L${rt + r + 5} ${y - 2.5}M${l + r} ${y}H${rt - r}`, B.ochre, 1.8),
      half(l, y, r, 'down', 'rgba(251,248,241,0.3)'),
      half(rt, y, r, 'down', 'rgba(251,248,241,0.3)'),
      line(`M${l - r} ${y}A${r} ${r} 0 0 0 ${l + r} ${y}ZM${rt - r} ${y}A${r} ${r} 0 0 0 ${rt + r} ${y}Z`, B.ochre, 1.8),
    ]
  },
  // Two black squares on a bar.
  sunglasses: (a, d) => {
    const r = (a.lensR ?? 5) + 1
    const l = 32 - a.eyeDX
    const rt = 32 + a.eyeDX
    return [
      rect(l - r - 4, a.eyeY - r, rt - l + 2 * r + 8, 2.4, B.ink),
      rect(l - r, a.eyeY - r, 2 * r, 2 * r - 1, B.ink, 1.5),
      rect(rt - r, a.eyeY - r, 2 * r, 2 * r - 1, B.ink, 1.5),
      ...when(d, [quarter(l - r + 1.5, a.eyeY - r + 2.4, 3, 'br', B.sky), quarter(rt - r + 1.5, a.eyeY - r + 2.4, 3, 'br', B.sky)]),
    ]
  },
  // One gold ring on the right eye, its chain falling away to the side.
  monocle: (a, d) => {
    const r = (a.lensR ?? 5) + 0.6
    const cx = 32 + a.eyeDX
    return [
      line(`M${cx + r * 0.7} ${a.eyeY + r * 0.7}Q${cx + r + 1} ${a.eyeY + r + 8} ${cx + r + 6} ${a.eyeY + r + 7}`, GOLD, 1.5, 'round'),
      ring(cx, a.eyeY, r, GOLD, d ? 2.4 : 2.8, 'rgba(251,248,241,0.25)'),
    ]
  },
}

/** Points along the necklace's curve, from one side of the neck to the other. */
export function neckPoints(a: AccessoryAnchor, n: number): [number, number][] {
  const dx = a.neckDX ?? 12
  const rise = a.neckRise ?? 6
  const y = a.neckY
  const pts: [number, number][] = []
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1)
    const x = (1 - t) * (1 - t) * (32 - dx) + 2 * (1 - t) * t * 32 + t * t * (32 + dx)
    const yy = (1 - t) * (1 - t) * (y - rise) + 2 * (1 - t) * t * (y + rise) + t * t * (y - rise)
    pts.push([x, yy])
  }
  return pts
}

// Necklaces: under the chin.
const NECKLACES: Record<NecklaceKey, (a: AccessoryAnchor, d: boolean) => Shape[]> = {
  bowtie: (a, d) => {
    const y = a.neckY - 1.5
    return [
      tri(`32,${y} 22,${y - 6} 22,${y + 6}`, B.red),
      tri(`32,${y} 42,${y - 6} 42,${y + 6}`, B.red),
      ...when(d, [tri(`32,${y} 25,${y - 2.5} 25,${y + 2.5}`, B.rose), tri(`32,${y} 39,${y - 2.5} 39,${y + 2.5}`, B.rose)]),
      rect(29, y - 3, 6, 6, B.ink),
    ]
  },
  lanyard: (a, d) => {
    const y = a.neckY
    const dx = a.neckDX ?? 12
    const top = y - (a.neckRise ?? 6) - 2
    return [
      line(`M${32 - dx} ${top}L30.5 ${y - 2}M${32 + dx} ${top}L33.5 ${y - 2}`, B.blue, 3),
      rect(27.5, y - 2.5, 9, 8, WHITE),
      rect(27.5, y - 2.5, 9, 2.4, B.blue),
      ...when(d, [rect(29.5, y + 1.6, 5, 1.2, B.ink), rect(29.5, y + 3.4, 3, 1.2, B.ink)]),
    ]
  },
  pearls: (a, d) => neckPoints(a, d ? 9 : 7).map(([x, y]) => ring(x, y, d ? 2 : 2.4, B.ink, 0.8, WHITE)),
  chain: (a, d) => neckPoints(a, d ? 9 : 7).map(([x, y]) => ring(x, y, d ? 1.8 : 2.2, GOLD, 1.6)),
  medal: (a, d) => {
    const y = a.neckY
    const dx = a.neckDX ?? 12
    const top = y - (a.neckRise ?? 6) - 2
    return [
      tri(`${32 - dx},${top} ${32 - dx + 5},${top} 33.5,${y - 1} 29.5,${y - 1}`, B.blue),
      tri(`${32 + dx},${top} ${32 + dx - 5},${top} 30.5,${y - 1} 34.5,${y - 1}`, B.red),
      circle(32, y + 1, 5, GOLD),
      ...when(d, [half(32, y + 1, 5, 'right', B.ochre)]),
    ]
  },
}

/**
 * What a character wears, in the order it is drawn: the necklace, then the
 * glasses, then the hat (placed at the crown and scaled by `hatScale`).
 */
export function wornShapes(a: AccessoryAnchor, worn: Worn, detail = true): Shape[] {
  const out: Shape[] = []
  if (worn.necklace) out.push(...NECKLACES[worn.necklace](a, detail))
  if (worn.glasses) out.push(...GLASSES[worn.glasses](a, detail))
  if (worn.hat) out.push(group(HATS[worn.hat](detail), { transform: `translate(32 ${a.crownY}) scale(${a.hatScale ?? 1})` }))
  return out
}

// ── Markup ────────────────────────────────────────────────────────────────

const esc = (v: string | number) => String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/** Shapes as SVG markup. */
export function toSvg(shapes: Shape[]): string {
  return shapes.map(s => {
    const attrs = Object.entries(s.a).map(([k, v]) => ` ${k}="${esc(v)}"`).join('')
    return s.c ? `<${s.t}${attrs}>${toSvg(s.c)}</${s.t}>` : `<${s.t}${attrs}/>`
  }).join('')
}

/** SVG attribute names as React spells them. */
export function reactAttrs(a: Attrs): Attrs {
  const out: Attrs = {}
  for (const [k, v] of Object.entries(a)) out[k.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase())] = v
  return out
}

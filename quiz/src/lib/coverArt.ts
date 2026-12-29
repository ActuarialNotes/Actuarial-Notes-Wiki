// Cover art: bands of colour, drawn from a name (style guide §14.1). One
// family's hue, or the hues of several in the shares given (a workflow's steps).
//
// A cover is a picture, not a chart: it shows no data. The same name, motif
// and colours give the same picture every time, on every device, so a thing keeps
// its cover. Pure: it returns path data and fills, and `components/ui/Cover.tsx`
// draws them.
//
// A motif is a surface. It maps `t` (which band edge, 0 to 1 across the
// bands) and `s` (how far along that edge, 0 to 1) to a point on a square of
// `COVER_ART_SIZE`. Band `j` is the area between edge `j / BANDS` and edge
// `(j + 1) / BANDS`. An edge that ends where it began is drawn as a closed ring.

import { luminance } from './familyColor'

export const COVER_ART_SIZE = 1400
const BANDS = 22
const STEPS = 36
const TAU = Math.PI * 2
const SIZE = COVER_ART_SIZE

type Point = [number, number]
type Surface = (t: number, s: number) => Point
type Random = () => number

/** A seeded generator: the same text gives the same run of numbers in [0, 1). */
function random(text: string): Random {
  let h = 1779033703 ^ text.length
  for (const c of text) {
    h = Math.imul(h ^ (c.codePointAt(0) ?? 0), 3432918353)
    h = (h << 13) | (h >>> 19)
  }
  return () => {
    h = Math.imul(h ^ (h >>> 16), 2246822507)
    h = Math.imul(h ^ (h >>> 13), 3266489909)
    return ((h ^= h >>> 16) >>> 0) / 4294967296
  }
}

const across = (s: number) => -60 + s * (SIZE + 120)
const smooth = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x))

const MOTIFS = {
  /** A wide sheet drawn in to a thread on the right. */
  squeeze(r) {
    const [a, b, c] = [r(), r(), r()]
    return (t, s) => {
      const width = 1500 * (1 - s) ** 1.7 + 110
      const centre = 640 + 150 * Math.sin(TAU * (0.55 * s + a)) + 260 * s * s
      const silk = t + 0.035 * Math.sin(TAU * (1.5 * t + 1.1 * s + b)) * Math.sin(Math.PI * t)
      return [across(s), centre + (silk - 0.5) * width + 9 * Math.sin(TAU * (3 * s + t * 2 + c))]
    }
  },
  /** A spiral opening from an eye. */
  storm(r) {
    const [a, b] = [r(), r()]
    const cx = 760 + 120 * (a - 0.5)
    const cy = 640 + 120 * (b - 0.5)
    return (t, s) => {
      const radius = 26 + 1250 * s ** 1.25
      const angle = TAU * (t + a) + 2.6 * Math.log(1 + 7 * s)
      return [cx + radius * Math.cos(angle), cy + radius * Math.sin(angle)]
    }
  },
  /** A ribbon that turns over on itself. */
  weave(r) {
    const [a, b, c] = [r(), r(), r()]
    return (t, s) => {
      const centre = 700 + 130 * Math.sin(TAU * (0.6 * s + a))
      const width = 1150 * Math.cos(TAU * (0.8 * s + 0.12 * b)) + 90 * Math.sin(TAU * (1.3 * s + c))
      return [across(s), centre + (t - 0.5) * width + 40 * Math.sin(TAU * (t + 1.5 * s + c))]
    }
  },
  /** Rings round a centre, each a little off round. */
  rings(r) {
    const [a, b, c] = [r(), r(), r()]
    const cx = 700 + 160 * (a - 0.5)
    const cy = 700 + 100 * (b - 0.5)
    return (t, s) => {
      const angle = TAU * s
      const radius = (30 + 1000 * t ** 1.15)
        * (1 + 0.07 * t * Math.sin(3 * angle + TAU * (c + t)) + 0.03 * Math.sin(5 * angle + TAU * a))
      return [cx + radius * Math.cos(angle), cy + 0.82 * radius * Math.sin(angle)]
    }
  },
  /** Ridges one behind another, taller toward the front. */
  dunes(r) {
    const [a, b] = [r(), r()]
    return (t, s) => {
      const height = 40 + 150 * t
      const ridge = 330 + 820 * t ** 1.2
      return [
        across(s),
        ridge + height * Math.sin(TAU * (0.9 * s + a + 0.45 * t)) + 0.4 * height * Math.sin(TAU * (2.1 * s + b - 0.3 * t)),
      ]
    }
  },
  /** Rays from a lower corner, bending as they go. */
  fan(r) {
    const [a, b, c] = [r(), r(), r()]
    const left = c < 0.5
    const ox = -160 + 120 * a
    const oy = SIZE - 150
    return (t, s) => {
      const radius = 60 + 2100 * s
      const angle = TAU * (0.005 + 0.2 * t) + 0.3 * s * Math.sin(TAU * (0.55 * s + b))
      const x = ox + radius * Math.cos(angle)
      return [left ? x : SIZE - x, oy - radius * Math.sin(angle)]
    }
  },
  /** A flower: rings pulled into three to five petals, turning as they grow. */
  petals(r) {
    const [a, b, c] = [r(), r(), r()]
    const cx = 700 + 200 * (a - 0.5)
    const cy = 690 + 120 * (b - 0.5)
    const count = 3 + Math.floor(c * 3)
    return (t, s) => {
      const angle = TAU * s
      const radius = (36 + 900 * t ** 1.1) * (1 + 0.3 * t * Math.cos(count * angle + TAU * (a + 0.5 * t)))
      return [cx + radius * Math.cos(angle), cy + 0.85 * radius * Math.sin(angle)]
    }
  },
  /** Arcs rising over an edge, like a planet from below. */
  horizon(r) {
    const [a, b] = [r(), r()]
    const cx = 700 + 420 * (a - 0.5)
    const cy = 1560
    return (t, s) => {
      const angle = Math.PI * (1 + s)
      const radius = (300 + 780 * t ** 1.1) * (1 + 0.03 * Math.sin(TAU * (2.5 * s + b + t)))
      return [cx + 1.25 * radius * Math.cos(angle), cy + radius * Math.sin(angle)]
    }
  },
  /** Steps going down to the right, the shape of a development triangle. */
  cascade(r) {
    const [a, b] = [r(), r()]
    const steps = 5
    return (t, s) => {
      const u = s * steps + 0.5 * a - 0.9 * t
      const whole = Math.floor(u)
      const stair = (whole + smooth((u - whole - 0.55) / 0.45)) / steps
      return [across(s), 250 + 620 * stair + 520 * t + 14 * Math.sin(TAU * (2 * s + b + t))]
    }
  },
  /** Bell curves one inside another. */
  bell(r) {
    const [a, b] = [r(), r()]
    const mean = 0.36 + 0.28 * a
    return (t, s) => {
      const spread = 0.1 + 0.11 * t + 0.03 * b
      const z = (s - mean - 0.05 * (t - 0.5)) / spread
      return [across(s), 1170 + 60 * t - (90 + 930 * t ** 1.15) * Math.exp(-0.5 * z * z)]
    }
  },
  // The ten drawn for workflows (2026-12-29): things moving, turning and joining.
  // Each is one figure with the dark round it.

  /** Lanes that run in from one side and turn down together, like a pipe's elbow. */
  bend(r) {
    const [a, b, c] = [r(), r(), r()]
    const left = c < 0.5
    const cx = 560 + 140 * a
    const cy = 820 + 60 * b
    return (t, s) => {
      const radius = 150 + 430 * (1 - t)
      let x: number
      let y: number
      if (s < 0.36) {
        x = -60 + (cx + 60) * (s / 0.36)
        y = cy - radius
      } else if (s < 0.64) {
        const angle = (Math.PI / 2) * ((s - 0.36) / 0.28 - 1)
        x = cx + radius * Math.cos(angle)
        y = cy + radius * Math.sin(angle)
      } else {
        x = cx + radius
        y = cy + (SIZE + 60 - cy) * ((s - 0.64) / 0.36)
      }
      return [left ? x : SIZE - x, y]
    }
  },
  /** One arrowhead in stripes, pointing the way the work goes. */
  chevron(r) {
    const [a, b, c] = [r(), r(), r()]
    const tip = 0.5 + 0.12 * (a - 0.5)
    const depth = 380 + 120 * b
    const left = 150 + 120 * c
    return (t, s) => {
      const away = Math.abs(s - tip)
      return [left + 640 * t + depth * (1 - 2 * away), 250 + 900 * s]
    }
  },
  /** Triangles turning as they grow, hung in the dark. */
  vortex(r) {
    const [a, b, c] = [r(), r(), r()]
    const cx = 700 + 200 * (a - 0.5)
    const cy = 700 + 130 * (b - 0.5)
    const way = c < 0.5 ? 1 : -1
    return (t, s) => {
      const angle = TAU * s
      const turned = angle - way * 1.7 * t - TAU * a
      const radius = (18 + 400 * t ** 1.15) * (1 + 0.2 * Math.cos(3 * turned))
      return [cx + radius * Math.cos(angle), cy + radius * Math.sin(angle)]
    }
  },
  /** Discs that all lean on one point, each hiding less of the last. */
  eclipse(r) {
    const [a, b] = [r(), r()]
    const lean = TAU * a
    const px = 700 + 330 * Math.cos(lean)
    const py = 700 + 300 * Math.sin(lean)
    const hold = 0.8 + 0.12 * b
    return (t, s) => {
      const radius = 30 + 420 * t ** 1.2
      const angle = TAU * s
      return [
        px - hold * radius * Math.cos(lean) + radius * Math.cos(angle),
        py - hold * radius * Math.sin(lean) + radius * Math.sin(angle),
      ]
    }
  },
  /** A curtain hanging in folds, its hem uneven, with the dark to either side. */
  aurora(r) {
    const [a, b, c] = [r(), r(), r()]
    return (t, s) => {
      const fold = t + 0.6 * Math.sin(TAU * (3 * t + c)) / (TAU * 3)
      const sway = 110 * Math.sin(TAU * (0.7 * s + a + 0.6 * t)) + 50 * Math.sin(TAU * (1.6 * s + b - 0.9 * t))
      const hem = 1000 + 170 * Math.sin(TAU * (0.8 * t + b))
      return [300 + 800 * fold + sway * (0.25 + 0.75 * s), -60 + s * (hem + 60)]
    }
  },
  /** One ribbon wound round itself, like a roll of tape seen end on. */
  coil(r) {
    const [a, b, c] = [r(), r(), r()]
    const way = c < 0.5 ? 1 : -1
    const cx = 700 + 160 * (a - 0.5)
    const cy = 700 + 110 * (b - 0.5)
    return (t, s) => {
      const turn = 2.35 * s
      const angle = way * TAU * (turn + a)
      const radius = 70 + 300 * turn + (t - 0.5) * 150
      return [cx + radius * Math.cos(angle), cy + radius * Math.sin(angle)]
    }
  },
  /** One wide ribbon winding across. */
  meander(r) {
    const [a, b] = [r(), r()]
    const spine = (s: number): Point => [across(s), 700 + 250 * Math.sin(TAU * (0.9 * s + a)) + 60 * (b - 0.5)]
    return (t, s) => {
      const [x, y] = spine(s)
      const [x1, y1] = spine(s + 0.001)
      const [x0, y0] = spine(s - 0.001)
      const length = Math.hypot(x1 - x0, y1 - y0)
      const out = (t - 0.5) * (250 + 40 * Math.sin(TAU * (1.3 * s + b)))
      return [x - ((y1 - y0) / length) * out, y + ((x1 - x0) / length) * out]
    }
  },
  /** A ribbon in a figure of eight, crossing itself: a run that comes round again. */
  infinity(r) {
    const [a, b] = [r(), r()]
    const tilt = 0.5 * (a - 0.5)
    const spine = (s: number): Point => {
      const u = TAU * (s + b)
      const k = 640 / (1 + Math.sin(u) ** 2)
      const x = k * Math.cos(u)
      const y = 1.5 * k * Math.sin(u) * Math.cos(u)
      return [700 + x * Math.cos(tilt) - y * Math.sin(tilt), 700 + x * Math.sin(tilt) + y * Math.cos(tilt)]
    }
    return (t, s) => {
      const [x, y] = spine(s)
      const [x1, y1] = spine(s + 0.001)
      const [x0, y0] = spine(s - 0.001)
      const length = Math.hypot(x1 - x0, y1 - y0)
      const out = (t - 0.5) * 190
      return [x - ((y1 - y0) / length) * out, y + ((x1 - x0) / length) * out]
    }
  },
  /** A stream parting round a stone and closing behind it. */
  stone(r) {
    const [a, b, c] = [r(), r(), r()]
    const cx = 480 + 440 * a
    const cy = 700 + 150 * (b - 0.5)
    const size = 190 + 60 * b
    return (t, s) => {
      const x = across(s)
      // Never on the axis itself, so every lane passes over the stone or under it.
      const far = (t - 0.489) * 520
      const lift = size * Math.exp(-0.8 * ((x - cx) / size) ** 2)
      return [x, cy + Math.sign(far) * Math.hypot(far, lift) + 50 * Math.sin(TAU * (0.45 * s + c))]
    }
  },
  /** A banded globe, seen from a little above. */
  planet(r) {
    const [a, b, c] = [r(), r(), r()]
    const cx = 700 + 120 * (a - 0.5)
    const cy = 700 + 60 * (b - 0.5)
    const tip = 0.2 + 0.16 * b
    const roll = 0.8 * (c - 0.5)
    const globe = 470
    return (t, s) => {
      const lat = (t - 0.5) * Math.PI
      const lon = Math.PI * s
      const x = -globe * Math.cos(lat) * Math.cos(lon)
      const y = globe * Math.sin(lat) * Math.cos(tip) + globe * Math.cos(lat) * Math.sin(lon) * Math.sin(tip)
      return [cx + x * Math.cos(roll) - y * Math.sin(roll), cy + x * Math.sin(roll) + y * Math.cos(roll)]
    }
  },
} satisfies Record<string, (r: Random) => Surface>

export type CoverMotif = keyof typeof MOTIFS

/** Every motif, in the order they were added. */
export const COVER_MOTIFS = Object.keys(MOTIFS) as readonly CoverMotif[]

/** The first ten: what a name is given when nothing chooses for it. */
const FIRST_MOTIFS = COVER_MOTIFS.slice(0, 10)

/** The ten drawn for workflows: things moving, turning and joining. */
export const FLOW_MOTIFS = COVER_MOTIFS.slice(10)

export function isCoverMotif(value: string): value is CoverMotif {
  return value in MOTIFS
}

/**
 * The motif a name gets when nothing chooses one for it, from the first ten or
 * from the list given. The same name always gets the same one.
 */
export function coverMotifFor(seed: string, among: readonly CoverMotif[] = FIRST_MOTIFS): CoverMotif {
  return among[Math.floor(random(`motif:${seed}`)() * among.length)]
}

const n1 = (v: number) => String(Math.round(v * 10) / 10)
const at = (p: Point) => `${n1(p[0])} ${n1(p[1])}`
const mid = (p: Point, q: Point) => `${n1((p[0] + q[0]) / 2)} ${n1((p[1] + q[1]) / 2)}`

/** One edge as path data with no leading command, so a band can join two with `L`. */
function edge(surface: Surface, t: number, back = false): string {
  const pts = Array.from({ length: STEPS + 1 }, (_, i) => surface(t, (back ? STEPS - i : i) / STEPS))
  const first = pts[0]
  const last = pts[pts.length - 1]
  if (Math.hypot(first[0] - last[0], first[1] - last[1]) < 0.5) {
    const ring = pts.slice(0, -1)
    let d = mid(ring[ring.length - 1], ring[0])
    ring.forEach((p, i) => { d += `Q${at(p)} ${mid(p, ring[(i + 1) % ring.length])}` })
    return d
  }
  let d = at(first)
  for (let i = 1; i < pts.length - 1; i++) d += `Q${at(pts[i])} ${mid(pts[i], pts[i + 1])}`
  return `${d}L${at(last)}`
}

export interface CoverBand {
  /** An `hsl()` colour. */
  fill: string
  d: string
}

export interface CoverArtwork {
  /** The side of the square the paths are drawn on. */
  size: number
  bands: CoverBand[]
  /** Every band's leading edge as one path, for the fine white lines over the bands. */
  lines: string
}

/** One colour of a cover in several: a hue, and how much of the picture it takes. */
export interface CoverShare {
  hue: number
  weight: number
}

/** What a cover is coloured with: one family's hue, or the shares of several. */
export type CoverColour = number | readonly CoverShare[]

const wheel = (h: number) => ((h % 360) + 360) % 360

/**
 * How many of the bands each share takes, in the order given: in proportion to
 * its weight, and never fewer than two (one, past eleven shares), so every
 * colour in a cover can be seen. Shares of no weight are left out.
 */
export function coverBands(shares: readonly CoverShare[], bands = BANDS): { hue: number; bands: number }[] {
  const real = shares.filter(s => s.weight > 0).slice(0, bands)
  if (!real.length) return []
  const least = real.length * 2 <= bands ? 2 : 1
  const total = real.reduce((sum, s) => sum + s.weight, 0)
  const spare = bands - least * real.length
  const exact = real.map(s => (spare * s.weight) / total)
  const out = real.map((s, i) => ({ hue: s.hue, bands: least + Math.floor(exact[i]) }))
  let left = bands - out.reduce((sum, o) => sum + o.bands, 0)
  // The bands left over go to the largest remainders, the earlier share on a tie.
  const order = exact.map((e, i) => ({ i, rest: e - Math.floor(e) })).sort((p, q) => q.rest - p.rest || p.i - q.i)
  for (const { i } of order) {
    if (left-- <= 0) break
    out[i].bands++
  }
  return out
}

/**
 * How far a band's hue runs to either side of its family's: a hue alone on a
 * cover, one share alone (a workflow in one practice area, kept closer so a
 * teal stays off green), and the two ends of several.
 */
const SPREAD_ALONE = 26
const SPREAD_ONE_SHARE = 16
const SPREAD_SHARED = 9

/** Where the wheel is cut for a gradient: in the greens, so none passes through lime on its way. */
const CUT = 110
/** A hue as a place on the wheel laid out flat from the cut: teal, blue, violet, red, amber. */
export const alongWheel = (hue: number) => (wheel(hue) < CUT ? wheel(hue) + 360 : wheel(hue))

/**
 * Each band's hue on a cover in several colours: a family's own hue at the
 * middle of its run, shading smoothly into the next family's, so no two bands
 * meet at a hard edge. The gradient goes round by blue and red, never across
 * the greens (`CUT`).
 */
export function coverHues(shares: readonly CoverShare[], turn: 1 | -1 = 1, bands = BANDS): number[] {
  const runs = coverBands(shares, bands)
  if (!runs.length) return []
  let start = 0
  const stops = runs.map(run => {
    const middle = start + run.bands / 2
    start += run.bands
    return { hue: run.hue, middle }
  })
  const first = stops[0]
  const last = stops[stops.length - 1]
  return Array.from({ length: bands }, (_, j) => {
    const at = j + 0.5
    if (at <= first.middle) return wheel(first.hue - SPREAD_SHARED * turn * (1 - at / first.middle))
    if (at >= last.middle) return wheel(last.hue + SPREAD_SHARED * turn * ((at - last.middle) / (bands - last.middle)))
    const i = stops.findIndex(stop => stop.middle > at)
    const from = stops[i - 1]
    const to = stops[i]
    const start = alongWheel(from.hue)
    return wheel(start + (alongWheel(to.hue) - start) * smooth((at - from.middle) / (to.middle - from.middle)))
  })
}

/**
 * Every cover is as bright as a blue one. At one lightness a green or an amber
 * is far brighter than a blue, so a band's lightness is moved most of the way
 * to the one that gives its hue the luminance a blue band would have there.
 */
const REFERENCE_HUE = 221
const EVEN = 0.65

function evenLight(hue: number, sat: number, light: number): number {
  const target = luminance(REFERENCE_HUE, sat, light)
  let lo = 4
  let hi = 96
  for (let i = 0; i < 14; i++) {
    const middle = (lo + hi) / 2
    if (luminance(hue, sat, middle) < target) lo = middle
    else hi = middle
  }
  return light + EVEN * ((lo + hi) / 2 - light)
}

const cache = new Map<string, CoverArtwork>()

/**
 * The cover for a name. `colour` is the family's hue (an exam's from
 * `examColors.ts`, a practice area's on Apply), and the bands run 26° to either
 * side of it (16° for one share alone). Or it is the shares of several families (a workflow's steps): the
 * bands are split between them in the order given, each family's own hue at the
 * middle of its run and a smooth gradient from one to the next (`coverHues`).
 */
export function coverArt(seed: string, motif: CoverMotif, colour: CoverColour): CoverArtwork {
  const runs = typeof colour === 'number' ? [] : coverBands(colour)
  const alone = typeof colour === 'number' ? colour : runs.length < 2 ? runs[0]?.hue ?? 0 : null
  const spread = typeof colour === 'number' ? SPREAD_ALONE : SPREAD_ONE_SHARE
  const key = `${motif}:${alone === null ? runs.map(run => `${run.hue}x${run.bands}`).join(',') : `${alone}~${spread}`}:${seed}`
  const cached = cache.get(key)
  if (cached) return cached

  const r = random(`${motif}:${seed}`)
  const surface = MOTIFS[motif](r)
  const turn = r() < 0.5 ? 1 : -1
  const wave = r()
  const hues = alone === null && typeof colour !== 'number' ? coverHues(colour, turn) : []
  const bands: CoverBand[] = []
  let lines = ''
  for (let j = 0; j < BANDS; j++) {
    const t = j / (BANDS - 1)
    const h = alone === null ? hues[j] : wheel(alone + spread * turn * (2 * t - 1))
    const sat = 90 - 8 * Math.sin(Math.PI * t)
    const light = evenLight(h, sat, 40 + 24 * Math.sin(Math.PI * t) + 5 * Math.sin(TAU * (1.5 * t + wave)))
    const lead = edge(surface, j / BANDS)
    bands.push({
      fill: `hsl(${n1(h)} ${n1(sat)}% ${n1(light)}%)`,
      d: `M${lead}L${edge(surface, (j + 1) / BANDS, true)}Z`,
    })
    lines += `M${lead}`
  }
  const artwork = { size: SIZE, bands, lines }
  cache.set(key, artwork)
  return artwork
}

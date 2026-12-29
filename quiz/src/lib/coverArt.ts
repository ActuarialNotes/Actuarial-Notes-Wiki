// Cover art: bands of one colour, drawn from a name (style guide §14.1).
//
// A cover is a picture, not a chart: it shows no data. The same name, motif
// and hue give the same picture every time, on every device, so a thing keeps
// its cover. Pure: it returns path data and fills, and `components/ui/Cover.tsx`
// draws them.
//
// A motif is a surface. It maps `t` (which band edge, 0 to 1 across the
// bands) and `s` (how far along that edge, 0 to 1) to a point on a square of
// `COVER_ART_SIZE`. Band `j` is the area between edge `j / BANDS` and edge
// `(j + 1) / BANDS`. An edge that ends where it began is drawn as a closed ring.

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
} satisfies Record<string, (r: Random) => Surface>

export type CoverMotif = keyof typeof MOTIFS

/** Every motif, in the order they were added. */
export const COVER_MOTIFS = Object.keys(MOTIFS) as readonly CoverMotif[]

export function isCoverMotif(value: string): value is CoverMotif {
  return value in MOTIFS
}

/** The motif a name gets when nothing chooses one for it. The same name always gets the same one. */
export function coverMotifFor(seed: string): CoverMotif {
  return COVER_MOTIFS[Math.floor(random(`motif:${seed}`)() * COVER_MOTIFS.length)]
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

const cache = new Map<string, CoverArtwork>()

/**
 * The cover for a name. `hue` is the family's (an exam's from `examColors.ts`,
 * a practice area's on Apply); the bands run 26° to either side of it.
 */
export function coverArt(seed: string, motif: CoverMotif, hue: number): CoverArtwork {
  const key = `${motif}:${hue}:${seed}`
  const cached = cache.get(key)
  if (cached) return cached

  const r = random(`${motif}:${seed}`)
  const surface = MOTIFS[motif](r)
  const turn = r() < 0.5 ? 1 : -1
  const wave = r()
  const bands: CoverBand[] = []
  let lines = ''
  for (let j = 0; j < BANDS; j++) {
    const t = j / (BANDS - 1)
    const h = (((hue + 26 * turn * (2 * t - 1)) % 360) + 360) % 360
    const light = 40 + 24 * Math.sin(Math.PI * t) + 5 * Math.sin(TAU * (1.5 * t + wave))
    const sat = 90 - 8 * Math.sin(Math.PI * t)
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

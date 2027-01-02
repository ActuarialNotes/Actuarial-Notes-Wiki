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

/**
 * A design as it is drawn for one name: its surface, and for a design that
 * grows, turns or opens, the point it does it about and which way it turns.
 */
interface Drawn {
  surface: Surface
  /** The point the design grows from or turns about. Left out, the middle of what a cover shows. */
  origin?: Point
  /** 1 turns clockwise as it grows, -1 the other way. */
  turn?: 1 | -1
}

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
    const surface: Surface = (t, s) => {
      const width = 1500 * (1 - s) ** 1.7 + 110
      const centre = 640 + 150 * Math.sin(TAU * (0.55 * s + a)) + 260 * s * s
      const silk = t + 0.035 * Math.sin(TAU * (1.5 * t + 1.1 * s + b)) * Math.sin(Math.PI * t)
      return [across(s), centre + (silk - 0.5) * width + 9 * Math.sin(TAU * (3 * s + t * 2 + c))]
    }
    return { surface }
  },
  /** A spiral opening from a point. */
  storm(r) {
    const [a, b] = [r(), r()]
    const cx = 760 + 120 * (a - 0.5)
    const cy = 640 + 120 * (b - 0.5)
    const surface: Surface = (t, s) => {
      const radius = 1276 * s ** 1.25
      const angle = TAU * (t + a) + 2.6 * Math.log(1 + 7 * s)
      return [cx + radius * Math.cos(angle), cy + radius * Math.sin(angle)]
    }
    return { surface, origin: [cx, cy], turn: 1 }
  },
  /** A ribbon that turns over on itself. */
  weave(r) {
    const [a, b, c] = [r(), r(), r()]
    const surface: Surface = (t, s) => {
      const centre = 700 + 130 * Math.sin(TAU * (0.6 * s + a))
      const width = 1150 * Math.cos(TAU * (0.8 * s + 0.12 * b)) + 90 * Math.sin(TAU * (1.3 * s + c))
      return [across(s), centre + (t - 0.5) * width + 40 * Math.sin(TAU * (t + 1.5 * s + c))]
    }
    return { surface }
  },
  /** Rings round a centre, each a little off round. */
  rings(r) {
    const [a, b, c] = [r(), r(), r()]
    const cx = 700 + 160 * (a - 0.5)
    const cy = 700 + 100 * (b - 0.5)
    const surface: Surface = (t, s) => {
      const angle = TAU * s
      const radius = 1030 * t ** 1.15
        * (1 + 0.07 * t * Math.sin(3 * angle + TAU * (c + t)) + 0.03 * Math.sin(5 * angle + TAU * a))
      return [cx + radius * Math.cos(angle), cy + 0.82 * radius * Math.sin(angle)]
    }
    return { surface, origin: [cx, cy] }
  },
  /** Ridges one behind another, taller toward the front. */
  dunes(r) {
    const [a, b] = [r(), r()]
    const surface: Surface = (t, s) => {
      const height = 60 + 190 * t
      const ridge = 330 + 820 * t ** 1.2
      return [
        across(s),
        ridge + height * Math.sin(TAU * (1.1 * s + a + 0.45 * t)) + 0.4 * height * Math.sin(TAU * (2.1 * s + b - 0.3 * t)),
      ]
    }
    return { surface }
  },
  /** Rays from a lower corner, bending as they go. */
  fan(r) {
    const [a, b, c] = [r(), r(), r()]
    const left = c < 0.5
    const ox = -160 + 120 * a
    const oy = 1010
    const surface: Surface = (t, s) => {
      const radius = 60 + 2100 * s
      const angle = TAU * (-0.045 + 0.27 * t) + 0.3 * s * Math.sin(TAU * (0.55 * s + b))
      const x = ox + radius * Math.cos(angle)
      return [left ? x : SIZE - x, oy - radius * Math.sin(angle)]
    }
    return { surface, origin: [left ? ox : SIZE - ox, oy], turn: left ? 1 : -1 }
  },
  /** A flower: rings pulled into three to five petals, turning as they grow. */
  petals(r) {
    const [a, b, c] = [r(), r(), r()]
    const cx = 700 + 200 * (a - 0.5)
    const cy = 690 + 120 * (b - 0.5)
    const count = 3 + Math.floor(c * 3)
    const surface: Surface = (t, s) => {
      const angle = TAU * s
      const radius = 936 * t ** 1.1 * (1 + 0.3 * t * Math.cos(count * angle + TAU * (a + 0.5 * t)))
      return [cx + radius * Math.cos(angle), cy + 0.85 * radius * Math.sin(angle)]
    }
    return { surface, origin: [cx, cy] }
  },
  /** Arcs rising over an edge, like a planet from below. */
  horizon(r) {
    const [a, b] = [r(), r()]
    const cx = 700 + 420 * (a - 0.5)
    const cy = 1560
    const surface: Surface = (t, s) => {
      const angle = Math.PI * (1 + s)
      const radius = (300 + 780 * t ** 1.1) * (1 + 0.03 * Math.sin(TAU * (2.5 * s + b + t)))
      return [cx + 1.25 * radius * Math.cos(angle), cy + radius * Math.sin(angle)]
    }
    return { surface }
  },
  /** Steps going down to the right, the shape of a development triangle. */
  cascade(r) {
    const [a, b] = [r(), r()]
    const steps = 5
    const surface: Surface = (t, s) => {
      const u = s * steps + 0.5 * a - 0.9 * t
      const whole = Math.floor(u)
      const stair = (whole + smooth((u - whole - 0.55) / 0.45)) / steps
      return [across(s), 250 + 620 * stair + 520 * t + 14 * Math.sin(TAU * (2 * s + b + t))]
    }
    return { surface }
  },
  /** Bell curves one inside another. */
  bell(r) {
    const [a, b] = [r(), r()]
    const mean = 0.36 + 0.28 * a
    const surface: Surface = (t, s) => {
      const spread = 0.1 + 0.11 * t + 0.03 * b
      const z = (s - mean - 0.05 * (t - 0.5)) / spread
      return [across(s), 1040 + 60 * t - (180 + 430 * t ** 1.1) * Math.exp(-0.5 * z * z)]
    }
    return { surface }
  },
  /** A hump that crosses the page as the lines come forward: a distribution moving through time. */
  drift(r) {
    const [a, b, c] = [r(), r(), r()]
    const way: 1 | -1 = c < 0.5 ? 1 : -1
    const surface: Surface = (t, s) => {
      const mean = 0.5 + way * (0.27 - 0.54 * t) + 0.08 * (a - 0.5)
      const z = (s - mean) / (0.12 + 0.03 * b)
      return [across(s), 430 + 800 * t - (250 - 50 * t) * Math.exp(-0.5 * z * z)]
    }
    return { surface }
  },
  /** Ovals that turn as they grow. */
  orbit(r) {
    const [a, b, c] = [r(), r(), r()]
    const cx = 700 + 220 * (a - 0.5)
    const cy = 680 + 90 * (b - 0.5)
    const way: 1 | -1 = c < 0.5 ? 1 : -1
    const surface: Surface = (t, s) => {
      const radius = 1150 * (34 ** t - 1) / 33
      const turn = TAU * (c + way * 0.55 * t)
      const x = radius * Math.cos(TAU * s)
      const y = 0.58 * radius * Math.sin(TAU * s)
      return [cx + x * Math.cos(turn) - y * Math.sin(turn), cy + x * Math.sin(turn) + y * Math.cos(turn)]
    }
    return { surface, origin: [cx, cy], turn: way }
  },
  /** Circles crowded to one side, each holding the last. */
  nest(r) {
    const [a, b, c] = [r(), r(), r()]
    const left = c < 0.5
    const lean = 0.5 * (a - 0.5)
    const px = 300
    const py = 640 + 120 * b
    const surface: Surface = (t, s) => {
      const radius = 1000 * t ** 1.25
      const angle = TAU * s + Math.PI + lean
      const x = px + radius * (0.8 * Math.cos(lean) + Math.cos(angle))
      return [left ? x : SIZE - x, py + radius * (0.8 * Math.sin(lean) + Math.sin(angle))]
    }
    return { surface, origin: [left ? px : SIZE - px, py] }
  },
  /** Rounded squares, each turned a little further than the one inside it. */
  tumble(r) {
    const [a, b, c] = [r(), r(), r()]
    const cx = 700 + 220 * (a - 0.5)
    const cy = 680 + 90 * (b - 0.5)
    const way: 1 | -1 = c < 0.5 ? 1 : -1
    const surface: Surface = (t, s) => {
      const angle = TAU * s
      const square = (Math.cos(angle) ** 4 + Math.sin(angle) ** 4) ** -0.25
      const radius = 930 * t ** 1.1 * square
      const turn = angle + TAU * (a + way * 0.3 * t)
      return [cx + radius * Math.cos(turn), cy + radius * Math.sin(turn)]
    }
    return { surface, origin: [cx, cy], turn: way }
  },
  /** Water parting round a stone and closing behind it. */
  stream(r) {
    const [a, b, c] = [r(), r(), r()]
    const cx = 480 + 440 * a
    const cy = 650 + 70 * b
    const lift = 50 + 40 * c
    const surface: Surface = (t, s) => {
      const x = across(s)
      const level = 700 * (t - 0.5)
      const stone = 250 * Math.exp(-(((x - cx) / 270) ** 2))
      return [x, cy + lift * Math.sin(TAU * (0.6 * s + c)) + (level < 0 ? -1 : 1) * Math.hypot(level, stone)]
    }
    return { surface }
  },
  /** A sheet folded back and forth, the folds deeper toward the front. */
  chevron(r) {
    const [a, b] = [r(), r()]
    const folds = 2.5 + b
    const surface: Surface = (t, s) => {
      const u = folds * s + a
      const fold = Math.abs(2 * (u - Math.floor(u + 0.5)))
      return [across(s), 180 + 1060 * t + (110 + 150 * t) * (2 * fold - 1)]
    }
    return { surface }
  },
  /** Cloth hanging in folds, fuller toward the hem. */
  curtain(r) {
    const [a, b, c] = [r(), r(), r()]
    const folds = 2.6 + 1.2 * c
    const surface: Surface = (t, s) => {
      const hang = TAU * (folds * t + a + 0.14 * Math.sin(TAU * (0.7 * s + b)))
      return [-120 + 1640 * t + (50 + 26 * s) * Math.sin(hang) + 40 * s * Math.sin(TAU * (t + b)), -60 + 1520 * s]
    }
    return { surface }
  },
  /** A wave leaning over, about to break. */
  crest(r) {
    const [a, b, c] = [r(), r(), r()]
    const left = c < 0.5
    const mean = 0.36 + 0.1 * a
    const surface: Surface = (t, s) => {
      const z = (s - mean) / (0.17 + 0.04 * t + 0.02 * b)
      const bump = Math.exp(-0.5 * z * z)
      const rise = 190 + 640 * t
      const x = across(s) + 0.62 * rise * bump * bump
      return [left ? x : SIZE - x, 1040 + 110 * t - rise * bump]
    }
    return { surface }
  },
  /** A high shelf falling away to a low one: the shape of a survival curve. */
  survival(r) {
    const [a, b, c] = [r(), r(), r()]
    const left = c < 0.5
    const half = 0.44 + 0.14 * a
    const surface: Surface = (t, s) => {
      const z = (s - half - 0.1 * t) / (0.085 + 0.025 * b + 0.05 * t)
      const fall = 350 + 80 * t + (560 - 200 * t) / (1 + Math.exp(-z))
      const x = across(s)
      return [left ? x : SIZE - x, fall + 1110 * t ** 1.25]
    }
    return { surface }
  },
  /** The level lines of a saddle: a column that flares out along a floor. */
  saddle(r) {
    const [a, b] = [r(), r()]
    const cx = 700 + 360 * (a - 0.5)
    const floor = 930 + 60 * b
    const surface: Surface = (t, s) => {
      const side = t < 0.5 ? -1 : 1
      const k = 700 + 52000 * Math.abs(2 * t - 1) ** 1.5
      const u = 3.4 * (1 - 2 * Math.abs(2 * s - 1))
      const root = Math.sqrt(k)
      return [cx + side * root * Math.exp(u), floor + (s < 0.5 ? -1 : 1) * root * Math.exp(-u)]
    }
    return { surface, origin: [cx, floor] }
  },
} satisfies Record<string, (r: Random) => Drawn>

export type CoverMotif = keyof typeof MOTIFS

/** Every motif, in the order they were added. */
export const COVER_MOTIFS = Object.keys(MOTIFS) as readonly CoverMotif[]

export function isCoverMotif(value: string): value is CoverMotif {
  return value in MOTIFS
}

/**
 * How a design arrives when its cover is first drawn (`.cover-draw`, index.css),
 * so the way it comes in is the way it is shaped: what grows from a point grows,
 * what turns turns in, a sheet sweeps across, a mound rises, the fan opens and
 * the curtain drops.
 */
export type CoverMove = 'rise' | 'sweep' | 'grow' | 'spin' | 'open' | 'drop'

export const COVER_MOVES: Readonly<Record<CoverMotif, CoverMove>> = {
  squeeze: 'sweep', storm: 'spin', weave: 'sweep', rings: 'grow', dunes: 'rise', fan: 'open', petals: 'grow',
  horizon: 'rise', cascade: 'sweep', bell: 'rise', drift: 'rise', orbit: 'spin', nest: 'grow', tumble: 'spin',
  stream: 'sweep', chevron: 'sweep', curtain: 'drop', crest: 'rise', survival: 'sweep', saddle: 'grow',
}

/**
 * Where a band goes as its cover leaves: on, the way it was already moving, and
 * further than it came. What grew grows past the screen, what turned in turns on
 * (`--cover-turn`, set on the art). Distances are on the art's square. The moves
 * in are `cover-draw-*` in index.css: change a direction there and here.
 */
export const COVER_ONWARD: Readonly<Record<CoverMove, string>> = {
  rise: 'translateY(-360px)',
  sweep: 'translateX(420px)',
  drop: 'translateY(360px)',
  grow: 'scale(1.7)',
  spin: 'rotate(calc(var(--cover-turn, 1) * 48deg)) scale(1.4)',
  open: 'rotate(calc(var(--cover-turn, 1) * -40deg))',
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
  /** How the design arrives (`COVER_MOVES`). */
  move: CoverMove
  /** The point on the square it grows from, turns about or opens from. */
  origin: [number, number]
  /** Which way it turns as it arrives: 1 clockwise, -1 the other way. */
  turn: 1 | -1
}

/** The middle of what a short cover shows of the square (style guide §14.1). */
const MIDDLE: Point = [700, 680]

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
  const { surface, origin = MIDDLE, turn: spin = 1 }: Drawn = MOTIFS[motif](r)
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
  const artwork: CoverArtwork = {
    size: SIZE,
    bands,
    lines,
    move: COVER_MOVES[motif],
    origin: [Math.round(origin[0]), Math.round(origin[1])],
    turn: spin,
  }
  cache.set(key, artwork)
  return artwork
}

/**
 * **Cover art**: the picture behind a workflow's or a template's card on the
 * Workflows library (docs/workflows.md, "The library"). Bands of one colour,
 * drawn from a name, so each has its own picture and the same name always gets
 * the same one. It shows no data. Pure: `components/workflow/CoverArt.tsx` draws it.
 */

export const COVER_SIZE = 1400
const BANDS = 22
const STEPS = 36
const TAU = Math.PI * 2

export type CoverMotif = 'squeeze' | 'storm' | 'weave' | 'rings'
export const COVER_MOTIFS: readonly CoverMotif[] = ['squeeze', 'storm', 'weave', 'rings']

/** A repeatable random number source, seeded from text. */
function random(text: string): () => number {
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

type Point = (t: number, s: number) => [number, number]

/** Each motif gives the point at `s` (0 to 1) along edge `t` (0 to 1) of the bundle of bands. */
const MOTIFS: Record<CoverMotif, (r: () => number) => Point> = {
  // A wide bundle that narrows from left to right.
  squeeze(r) {
    const [a, b, c] = [r(), r(), r()]
    return (t, s) => {
      const x = -60 + s * (COVER_SIZE + 120)
      const width = 1500 * (1 - s) ** 1.7 + 110
      const centre = 640 + 150 * Math.sin(TAU * (0.55 * s + a)) + 260 * s * s
      const silk = t + 0.035 * Math.sin(TAU * (1.5 * t + 1.1 * s + b)) * Math.sin(Math.PI * t)
      return [x, centre + (silk - 0.5) * width + 9 * Math.sin(TAU * (3 * s + t * 2 + c))]
    }
  },
  // Arms winding out from an eye.
  storm(r) {
    const [a, b] = [r(), r()]
    const [cx, cy] = [760 + 120 * (a - 0.5), 640 + 120 * (b - 0.5)]
    return (t, s) => {
      const radius = 26 + 1250 * s ** 1.25
      const angle = TAU * (t + a) + 2.6 * Math.log(1 + 7 * s)
      return [cx + radius * Math.cos(angle), cy + radius * Math.sin(angle)]
    }
  },
  // A band that twists as it crosses, so its edges weave through each other.
  weave(r) {
    const [a, b, c] = [r(), r(), r()]
    return (t, s) => {
      const x = -60 + s * (COVER_SIZE + 120)
      const centre = 700 + 130 * Math.sin(TAU * (0.6 * s + a))
      const width = 1150 * Math.cos(TAU * (0.8 * s + 0.12 * b)) + 90 * Math.sin(TAU * (1.3 * s + c))
      return [x, centre + (t - 0.5) * width + 40 * Math.sin(TAU * (t + 1.5 * s + c))]
    }
  },
  // Closed rings, one inside the next.
  rings(r) {
    const [a, b, c] = [r(), r(), r()]
    const [cx, cy] = [700 + 160 * (a - 0.5), 700 + 100 * (b - 0.5)]
    return (t, s) => {
      const angle = TAU * s
      const radius = (30 + 1000 * t ** 1.15) * (1 + 0.07 * t * Math.sin(3 * angle + TAU * (c + t)) + 0.03 * Math.sin(5 * angle + TAU * a))
      return [cx + radius * Math.cos(angle), cy + 0.82 * radius * Math.sin(angle)]
    }
  },
}

const n = (v: number) => String(Math.round(v * 10) / 10)

function edge(point: Point, t: number, back = false): string {
  const pts = Array.from({ length: STEPS + 1 }, (_, i) => point(t, (back ? STEPS - i : i) / STEPS))
  const mid = (p: [number, number], q: [number, number]) => `${n((p[0] + q[0]) / 2)} ${n((p[1] + q[1]) / 2)}`
  const first = pts[0]
  const last = pts[pts.length - 1]
  // Curves through the midpoints, so no corner shows.
  if (Math.hypot(first[0] - last[0], first[1] - last[1]) < 0.5) {
    // A ring: start between two points and go all the way round.
    const ring = pts.slice(0, -1)
    let d = mid(ring[ring.length - 1], ring[0])
    ring.forEach((p, i) => {
      d += `Q${n(p[0])} ${n(p[1])} ${mid(p, ring[(i + 1) % ring.length])}`
    })
    return d
  }
  let d = `${n(first[0])} ${n(first[1])}`
  for (let i = 1; i < pts.length - 1; i++) d += `Q${n(pts[i][0])} ${n(pts[i][1])} ${mid(pts[i], pts[i + 1])}`
  return `${d}L${n(last[0])} ${n(last[1])}`
}

export interface CoverArt {
  /** The bands, back to front: a path and its colour. */
  bands: { d: string; fill: string }[]
  /** One path of every band's edge, drawn as a fine light line. */
  lines: string
}

/**
 * The drawing for `seed`, in a square of `COVER_SIZE`. The bands stay within
 * 26 degrees of `hue` and move in lightness.
 */
export function coverArt(seed: string, motif: CoverMotif, hue: number): CoverArt {
  const r = random(`${motif}:${seed}`)
  const point = MOTIFS[motif](r)
  const [turn, wave] = [r(), r()]
  const bands = Array.from({ length: BANDS }, (_, j) => {
    const t = j / (BANDS - 1)
    const h = (hue + 26 * (turn < 0.5 ? 1 : -1) * (2 * t - 1) + 360) % 360
    const light = 40 + 24 * Math.sin(Math.PI * t) + 5 * Math.sin(TAU * (1.5 * t + wave))
    const sat = 90 - 8 * Math.sin(Math.PI * t)
    return { d: `M${edge(point, j / BANDS)}L${edge(point, (j + 1) / BANDS, true)}Z`, fill: `hsl(${n(h)} ${n(sat)}% ${n(light)}%)` }
  })
  const lines = Array.from({ length: BANDS + 1 }, (_, j) => `M${edge(point, j / BANDS)}`).join('')
  return { bands, lines }
}

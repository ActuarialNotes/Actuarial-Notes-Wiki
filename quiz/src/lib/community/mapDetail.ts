// **Only the coastline that can be seen** (docs/community.md, "The map"). The
// map's geography is some 55,000 points, and projecting every one on every
// frame took longer than a frame, so the map stuttered whenever it moved. This
// decides, for a view, which points are worth projecting: near enough to the
// view, those a pixel apart; elsewhere, a rough outline, so a coast that runs
// off the screen still closes where it should. Pure.
//
// What is left is drawn two ways. A part wholly on the near side of the globe
// needs no clipping, so its points are turned and drawn directly (`traceNear`),
// some fifty times quicker than d3; only what crosses the edge is d3's.
//
// Which points a coarser drawing keeps is settled once per layer (`rank`), not
// per frame, so a coast doesn't shimmer as the map moves.

import type { MapView } from './map'

type Position = [number, number]

interface Part {
  points: readonly Position[]
  /** Each point as a unit vector, three numbers a point. */
  xyz: Float64Array
  /** The coarsest level each point is still drawn at. */
  rank: Uint8Array
  /** The cap that holds the part: its middle, and its radius in radians. */
  middle: readonly [number, number, number]
  radius: number
  /** Its longest step between two points (radians): a long one is an arc, which only d3 curves. */
  step: number
}

export interface MapLayer {
  kind: 'MultiPolygon' | 'MultiLineString'
  parts: readonly Part[]
}

const RAD = Math.PI / 180
/** Points kept at level n are at least this many degrees, times 2^n, apart. */
const FINEST = 0.02
/** The coarsest level, for what is off the screen (2.56°). */
export const COARSEST = 7
/** A ring never thins below this many points: fewer could turn it inside out, and d3 would fill the rest of the world. */
const LEAST_RING = 8

const spacing = (level: number) => FINEST * 2 ** level

function buildPart(points: readonly Position[], ring: boolean): Part {
  const n = points.length
  const xyz = new Float64Array(n * 3)
  let mx = 0
  let my = 0
  let mz = 0
  points.forEach(([lng, lat], i) => {
    const c = Math.cos(lat * RAD)
    mx += xyz[i * 3] = c * Math.cos(lng * RAD)
    my += xyz[i * 3 + 1] = c * Math.sin(lng * RAD)
    mz += xyz[i * 3 + 2] = Math.sin(lat * RAD)
  })
  const len = Math.hypot(mx, my, mz) || 1
  const middle = [mx / len, my / len, mz / len] as const
  let least = 1
  for (let i = 0; i < n; i++) least = Math.min(least, xyz[i * 3] * middle[0] + xyz[i * 3 + 1] * middle[1] + xyz[i * 3 + 2] * middle[2])
  const radius = Math.acos(Math.max(-1, least))

  let step = 0
  for (let j = 3; j < n * 3; j += 3) step = Math.max(step, Math.hypot(xyz[j] - xyz[j - 3], xyz[j + 1] - xyz[j - 2], xyz[j + 2] - xyz[j - 1]))

  const rank = new Uint8Array(n)
  let kept = points.map((_, i) => i)
  for (let level = 1; level <= COARSEST; level++) {
    const gap = (spacing(level) * RAD) ** 2
    const next = [kept[0]]
    for (let k = 1; k < kept.length - 1; k++) {
      const a = next[next.length - 1] * 3
      const b = kept[k] * 3
      const d = (xyz[a] - xyz[b]) ** 2 + (xyz[a + 1] - xyz[b + 1]) ** 2 + (xyz[a + 2] - xyz[b + 2]) ** 2
      if (d >= gap) next.push(kept[k])
    }
    if (kept.length > 1) next.push(kept[kept.length - 1])
    if (ring && next.length < LEAST_RING) {
      for (const i of kept) rank[i] = COARSEST
      break
    }
    for (const i of next) rank[i] = level
    kept = next
  }
  return { points, xyz, rank, middle, radius, step }
}

/** A layer of rings (the polygons' outer rings, as `ringsToGeometry` gives them) or of lines, ready to be thinned. */
export function buildLayer(geometry: { type: 'MultiPolygon'; coordinates: Position[][][] } | { type: 'MultiLineString'; coordinates: Position[][] }): MapLayer {
  return geometry.type === 'MultiPolygon'
    ? { kind: 'MultiPolygon', parts: geometry.coordinates.map(p => buildPart(p[0], true)) }
    : { kind: 'MultiLineString', parts: geometry.coordinates.map(l => buildPart(l, false)) }
}

/** The level whose points are under a pixel apart, where a pixel is `degrees` across. */
export function levelFor(degrees: number): number {
  return Math.max(0, Math.min(COARSEST, Math.floor(Math.log2((degrees * 0.7) / FINEST))))
}

export interface MapFrame {
  view: Pick<MapView, 'lng' | 'lat'>
  /** How far from its middle (degrees) the view shows the globe. */
  clip: number
  /** The globe's radius on the canvas (px), and where the view's middle is. */
  scale: number
  x: number
  y: number
}

export type SeenGeometry = { type: 'MultiPolygon'; coordinates: Position[][][] } | { type: 'MultiLineString'; coordinates: Position[][] }

/** The near side of the globe, less a little: a part inside this needs no clipping. */
const NEAR_SIDE = 88 * RAD

/**
 * What of a layer to draw in a frame. Parts out of sight are left out, and with
 * `ctx` those wholly on the near side are drawn onto it here (in the current
 * path); what is returned is the rest, for d3 to clip and draw.
 */
export function seenOf(layer: MapLayer, { view, clip, scale, x: cx, y: cy }: MapFrame, ctx?: Pick<CanvasRenderingContext2D, 'moveTo' | 'lineTo' | 'closePath'>): SeenGeometry {
  const cosLat = Math.cos(view.lat * RAD)
  const sinLat = Math.sin(view.lat * RAD)
  const cosLng = Math.cos(view.lng * RAD)
  const sinLng = Math.sin(view.lng * RAD)
  // The view's middle; east and north on the canvas are (-sinLng, cosLng, 0) and the vector below.
  const x = cosLat * cosLng
  const y = cosLat * sinLng
  const z = sinLat
  const nx = -sinLat * cosLng
  const ny = -sinLat * sinLng
  const level = levelFor(1 / RAD / scale)
  // A rough outline strays by up to its spacing: far enough out that none of it is seen to.
  const cosNear = Math.cos(Math.min(180, clip + 2 * spacing(COARSEST)) * RAD)
  const rings = layer.kind === 'MultiPolygon'
  const out: Position[][] = []
  for (const { points, xyz, rank, middle, radius, step } of layer.parts) {
    const away = Math.acos(Math.max(-1, Math.min(1, middle[0] * x + middle[1] * y + middle[2] * z)))
    // A part near a hemisphere across may hold the view inside it whatever its middle says.
    if (radius < 1.4 && away - radius > clip * RAD) continue
    const direct = ctx && away + radius < NEAR_SIDE && scale * step * step < 4
    const line: Position[] = []
    let begun = false
    for (let i = 0, j = 0; i < points.length; i++, j += 3) {
      if (rank[i] < level) continue
      const px = xyz[j]
      const py = xyz[j + 1]
      const pz = xyz[j + 2]
      if (rank[i] !== COARSEST && px * x + py * y + pz * z < cosNear) continue
      if (!direct) {
        line.push(points[i])
        continue
      }
      const sx = cx + scale * (py * cosLng - px * sinLng)
      const sy = cy - scale * (px * nx + py * ny + pz * cosLat)
      if (begun) ctx.lineTo(sx, sy)
      else ctx.moveTo(sx, sy)
      begun = true
    }
    if (!direct) out.push(line)
    else if (rings) ctx.closePath()
  }
  return rings ? { type: 'MultiPolygon', coordinates: out.map(r => [r]) } : { type: 'MultiLineString', coordinates: out }
}

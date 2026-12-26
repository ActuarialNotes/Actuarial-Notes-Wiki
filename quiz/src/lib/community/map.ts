// The Community map (docs/community.md, "The map"): with no city chosen, a
// globe turning slowly with the catalogue's cities marked; with one, the same
// globe turned to face it and zoomed in until the reach fits, the groups or
// events in reach marked. This module is the map as data: which cities to
// mark and how strongly, the view for a city and a reach, the move between
// two views, the marks for a list, and which mark a tap lands on. The drawing
// is components/community/CommunityMap.tsx. Pure and tested.
//
// A city's coordinates are approximate centres (places.ts); the map draws
// them where the distances are measured from, and prints no coordinate.

import { cityLabel, type CommunityEvent, type CommunityPlace, type GeoPoint, type Home, type PlaceLocation } from './places'

const EARTH_KM = 6371
const DEG = 180 / Math.PI

/** Where the map looks: its centre, and the angle (degrees) from centre to the edge of the frame. */
export interface MapView {
  lng: number
  lat: number
  /** 90 is the whole facing hemisphere; a few degrees is a region. */
  span: number
}

/** The globe's tilt: the north leans toward the reader, where most of the catalogue is. */
export const GLOBE_TILT = 22
/** Degrees of longitude the globe turns a second. Slow enough to read a label. */
export const GLOBE_SPEED = 6
/** How far the map reaches when the reader's reach is Anywhere. */
const ANYWHERE_SPAN = 28
/** Room around the reach circle, as a share of it. */
const MARGIN = 1.25

export function globeView(lng: number): MapView {
  return { lng: wrapLng(lng), lat: GLOBE_TILT, span: 90 }
}

/** The view that faces `home` with the reach circle (and a margin) in frame. */
export function cityView(home: GeoPoint, radiusKm: number | null): MapView {
  const span = radiusKm === null ? ANYWHERE_SPAN : Math.min(90, (radiusKm / EARTH_KM) * DEG * MARGIN)
  return { lng: home.lng, lat: home.lat, span: Math.max(span, 0.3) }
}

/** How far the map reaches round one place opened from a popup: the city and the towns round it. */
export const PLACE_SPAN = 1.5

/** The view that faces one place (an event's or a group's city), close enough to name the towns round it. */
export function placeView(point: GeoPoint): MapView {
  return { lng: point.lng, lat: point.lat, span: PLACE_SPAN }
}

/** The reach circle's angular radius in degrees, or null for Anywhere. */
export function reachDegrees(radiusKm: number | null): number | null {
  return radiusKm === null ? null : (radiusKm / EARTH_KM) * DEG
}

/** The orthographic scale (px a radian at the centre) that puts `span` at `radiusPx`. */
export function viewScale(view: MapView, radiusPx: number): number {
  return radiusPx / Math.sin(Math.min(90, view.span) / DEG)
}

export function wrapLng(lng: number): number {
  return ((((lng + 180) % 360) + 360) % 360) - 180
}

/**
 * The view `t` of the way (0–1) from `a` to `b`: the centre along the great
 * circle, the span in log space so a zoom feels even, and in the middle of a
 * long move a little zoomed out, so the reader sees where the map is going
 * (unless `zoomOut` is false: a zoom the reader asked for runs straight).
 */
export function viewBetween(a: MapView, b: MapView, t: number, zoomOut = true): MapView {
  const k = Math.max(0, Math.min(1, t))
  const [lng, lat] = slerp(a, b, k)
  if (!zoomOut) return { lng, lat, span: Math.exp(Math.log(a.span) * (1 - k) + Math.log(b.span) * k) }
  const travel = angleBetween(a, b)
  const lift = Math.min(90, Math.max(a.span, b.span, travel)) // never zoomed in tighter than the trip
  const base = Math.exp(Math.log(a.span) * (1 - k) + Math.log(b.span) * k)
  const hump = Math.sin(Math.PI * k)
  const span = Math.min(90, Math.exp(Math.log(base) * (1 - hump) + Math.log(Math.max(base, lift)) * hump))
  return { lng, lat, span }
}

/**
 * A flight from `a` to `b`, `t` of the way (0–1): the map rises off the first
 * place, crosses on the great circle and settles on the second, each part
 * eased in and out so the whole trip is seen. The farther the trip, the higher
 * it climbs (up to the whole globe for one between continents).
 */
export function flightBetween(a: MapView, b: MapView, t: number): MapView {
  const k = Math.max(0, Math.min(1, t))
  const travel = angleBetween(a, b)
  // The centre waits for the climb and lands before the descent ends.
  const move = easeInOut(Math.max(0, Math.min(1, (k - 0.12) / 0.76)))
  const [lng, lat] = slerp(a, b, move)
  const base = Math.exp(Math.log(a.span) * (1 - move) + Math.log(b.span) * move)
  const peak = Math.min(90, Math.max(a.span, b.span, travel * 1.6))
  const hump = Math.pow(Math.sin(Math.PI * k), 0.7)
  const span = Math.min(90, Math.exp(Math.log(base) * (1 - hump) + Math.log(Math.max(base, peak)) * hump))
  return { lng, lat, span }
}

/** How long a flight takes (ms): a short hop about a second, across an ocean under three. */
export function flightMs(a: MapView, b: MapView): number {
  const travel = angleBetween(a, b)
  const zoom = Math.abs(Math.log(a.span / b.span))
  return Math.round(Math.min(2800, 900 + travel * 16 + zoom * 120))
}

/** Whether a flight goes far enough to draw its trail and landing. */
export function isLongFlight(a: GeoPoint, b: GeoPoint): boolean {
  return angleBetween(a, b) >= 3
}

function easeInOut(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

/** The closest the reader can zoom: a region about 100 km across, as fine as the map's detail goes. */
export const MIN_SPAN = 0.45
/** How far north or south the reader can turn the map. */
const MAX_LAT = 75

export function clampSpan(span: number): number {
  return Math.max(MIN_SPAN, Math.min(90, span))
}

/**
 * The view zoomed by `factor` (under 1 zooms in, over 1 out), keeping
 * `anchor` (the point under the cursor or between the fingers) where it was
 * on screen; with no anchor, the centre stays put.
 */
export function zoomAt(view: MapView, factor: number, anchor: GeoPoint | null = null): MapView {
  const span = clampSpan(view.span * factor)
  if (!anchor || span === view.span) return { ...view, span }
  // A point θ from the centre sits scale·θ from it on screen; the centre moves toward the anchor so it stays there.
  const f = 1 - Math.sin(span / DEG) / Math.sin(view.span / DEG)
  const [lng, lat] = slerp(view, anchor, f)
  return { lng: wrapLng(lng), lat: clampLat(lat), span }
}

/**
 * The view dragged by (dx, dy) pixels on a map whose span reaches `radiusPx`:
 * the land follows the finger. Zoomed in, a step east is wider at a high
 * latitude, so the longitude is stretched to match; on the whole globe a
 * drag turns it evenly.
 */
export function panView(view: MapView, dx: number, dy: number, radiusPx: number): MapView {
  const per = DEG / viewScale(view, radiusPx)
  const near = Math.max(0, Math.min(1, (60 - view.span) / 30))
  const stretch = Math.pow(1 / Math.max(0.2, Math.cos(view.lat / DEG)), near)
  return { lng: wrapLng(view.lng - dx * per * stretch), lat: clampLat(view.lat + dy * per), span: view.span }
}

function clampLat(lat: number): number {
  return Math.max(-MAX_LAT, Math.min(MAX_LAT, lat))
}

/** Whether two views are the same to the eye. */
export function sameView(a: MapView, b: MapView): boolean {
  return Math.abs(a.span - b.span) < a.span * 0.01 && angleBetween(a, b) < a.span * 0.01
}

/** What the map's marks stand for: the events, the groups, or both layers at once; or job postings (the Jobs map, lib/jobs.ts). */
export type MapWhat = 'events' | 'groups' | 'both' | 'jobs'

/** "events", "groups", "groups and events" or "actuarial jobs". */
export function whatWords(what: MapWhat): string {
  return what === 'both' ? 'groups and events' : what === 'jobs' ? 'actuarial jobs' : what
}

/** What a city on the map holds, in words: "2 events", "1 group", "5 groups and events". */
export function countLine(count: number, what: MapWhat): string {
  if (what === 'both') return count === 1 ? '1 group or event' : `${count} groups and events`
  const one = what === 'events' ? 'event' : what === 'jobs' ? 'job' : 'group'
  return count === 1 ? `1 ${one}` : `${count} ${one}s`
}

function toVec(p: GeoPoint): [number, number, number] {
  const la = p.lat / DEG
  const lo = p.lng / DEG
  return [Math.cos(la) * Math.cos(lo), Math.cos(la) * Math.sin(lo), Math.sin(la)]
}

/** Angle between two points, in degrees. */
export function angleBetween(a: GeoPoint, b: GeoPoint): number {
  const [x1, y1, z1] = toVec(a)
  const [x2, y2, z2] = toVec(b)
  return Math.acos(Math.max(-1, Math.min(1, x1 * x2 + y1 * y2 + z1 * z2))) * DEG
}

function slerp(a: GeoPoint, b: GeoPoint, t: number): [number, number] {
  const va = toVec(a)
  const vb = toVec(b)
  const w = angleBetween(a, b) / DEG
  if (w < 1e-9) return [a.lng, a.lat]
  const s = Math.sin(w)
  const ka = Math.sin((1 - t) * w) / s
  const kb = Math.sin(t * w) / s
  const x = ka * va[0] + kb * vb[0]
  const y = ka * va[1] + kb * vb[1]
  const z = ka * va[2] + kb * vb[2]
  return [Math.atan2(y, x) * DEG, Math.atan2(z, Math.hypot(x, y)) * DEG]
}

/** A city the globe marks: where it is and how many groups and in-person events the catalogue has there. */
export interface MapCity {
  home: Home
  count: number
}

/**
 * Every city in the catalogue, with how much is there, the busiest first
 * (ties alphabetically). An online-only event or place is in no city.
 */
export function mapCities(places: readonly CommunityPlace[], events: readonly CommunityEvent[]): MapCity[] {
  const byLabel = new Map<string, MapCity>()
  const add = (loc: PlaceLocation | null) => {
    if (!loc) return
    const label = cityLabel(loc)
    const seen = byLabel.get(label)
    if (seen) seen.count++
    else byLabel.set(label, { home: { label, lat: loc.lat, lng: loc.lng, region: loc.region, country: loc.country }, count: 1 })
  }
  places.forEach(p => add(p.location))
  events.forEach(e => add(e.virtual ? null : e.location))
  return [...byLabel.values()].sort((a, b) => b.count - a.count || a.home.label.localeCompare(b.home.label))
}

/** A mark on the zoomed map: one city, and how many of the list are there. */
export interface MapMark extends GeoPoint {
  /** The city's name alone, which is what the map has room for. */
  label: string
  count: number
}

/** The list's in-person items as marks, one a city, the busiest first. */
export function mapMarks(locations: readonly (PlaceLocation | null)[]): MapMark[] {
  const byLabel = new Map<string, MapMark>()
  for (const loc of locations) {
    if (!loc) continue
    const key = cityLabel(loc)
    const seen = byLabel.get(key)
    if (seen) seen.count++
    else byLabel.set(key, { label: loc.city, lat: loc.lat, lng: loc.lng, count: 1 })
  }
  return [...byLabel.values()].sort((a, b) => b.count - a.count || a.label.localeCompare(b.label))
}

/** The index of the point nearest (x, y) within `maxPx`, or -1. */
export function hitTest(points: readonly ({ x: number; y: number } | null)[], x: number, y: number, maxPx: number): number {
  let best = -1
  let bestD = maxPx
  points.forEach((p, i) => {
    if (!p) return
    const d = Math.hypot(p.x - x, p.y - y)
    if (d <= bestD) {
      bestD = d
      best = i
    }
  })
  return best
}

/** How wide a count's badge is: round for one or two digits, a pill past that. */
export function badgeWidth(count: number, height: number): number {
  return height + Math.max(0, String(count).length - 2) * height * 0.36
}

export interface Box { x0: number; x1: number; y0: number; y1: number }

/** The radius (px) of the dot a city without room for its badge is drawn as, with its edge. */
const COUNT_DOT = 4.5

/**
 * How each city's count is drawn, the first in the list first (the busiest):
 * its badge where there is room, else a dot, else nothing, when a dot would
 * lie on a badge and cover its number. Closer in, the cities part and each
 * gets its badge. A badge only ever counts its own city, so tapping it lists
 * as many jobs as it says.
 */
export function countBadges(points: readonly { x: number; y: number; count: number }[], height: number, taken: readonly Box[] = []): ('badge' | 'dot' | 'hidden')[] {
  const badges: Box[] = [...taken]
  const meets = (b: Box) => badges.some(t => b.x0 < t.x1 && b.x1 > t.x0 && b.y0 < t.y1 && b.y1 > t.y0)
  const boxed = points.map(p => {
    const w = badgeWidth(p.count, height) / 2 + 1
    const box = { x0: p.x - w, x1: p.x + w, y0: p.y - height / 2 - 1, y1: p.y + height / 2 + 1 }
    if (meets(box)) return false
    badges.push(box)
    return true
  })
  return points.map((p, i) => {
    if (boxed[i]) return 'badge'
    return meets({ x0: p.x - COUNT_DOT, x1: p.x + COUNT_DOT, y0: p.y - COUNT_DOT, y1: p.y + COUNT_DOT }) ? 'hidden' : 'dot'
  })
}

/** A line stored as integer hundredths of a degree, flat and delta-encoded (each pair after the first a step), back to [lng, lat] pairs. */
export function decodeLine(flat: readonly number[]): [number, number][] {
  const out: [number, number][] = []
  let x = 0
  let y = 0
  for (let i = 0; i + 1 < flat.length; i += 2) {
    x += flat[i]
    y += flat[i + 1]
    out.push([x / 100, y / 100])
  }
  return out
}

/** A stored ring, decoded and closed. */
export function decodeRing(flat: readonly number[]): [number, number][] {
  const out = decodeLine(flat)
  if (out.length && (out[0][0] !== out[out.length - 1][0] || out[0][1] !== out[out.length - 1][1])) out.push([out[0][0], out[0][1]])
  return out
}

/** The stored rings as one GeoJSON MultiPolygon, for d3-geo. */
export function ringsToGeometry(rings: readonly (readonly number[])[]): { type: 'MultiPolygon'; coordinates: [number, number][][][] } {
  return { type: 'MultiPolygon', coordinates: rings.map(r => [decodeRing(r)]) }
}

/** The stored lines as one GeoJSON MultiLineString. */
export function linesToGeometry(lines: readonly (readonly number[])[]): { type: 'MultiLineString'; coordinates: [number, number][][] } {
  return { type: 'MultiLineString', coordinates: lines.map(decodeLine) }
}

/** A town as stored: name, lng and lat in hundredths, and its size (0 a million or more, 1 from 300,000, 2 from 100,000). */
export type StoredTown = readonly [string, number, number, number]

export interface MapTown extends GeoPoint {
  name: string
  size: number
}

/** How near (km) a town may be to a marked city before it is taken for that city and left unnamed. */
const SAME_PLACE_KM = 15

/**
 * The towns to name around a view, biggest first: inside the frame, not the
 * city itself or a marked one (by name or by being within SAME_PLACE_KM), and
 * at most `max` of them. The drawing then names as many as fit.
 */
export function townsInView(towns: readonly StoredTown[], view: MapView, taken: readonly (GeoPoint & { label?: string })[], max = 24): MapTown[] {
  const out: MapTown[] = []
  const names = new Set(taken.map(t => (t.label ?? '').split(',')[0].trim().toLowerCase()).filter(Boolean))
  // The frame is wider than it is tall, and span is measured to its nearer edge.
  const edge = view.span * 2.2
  for (const [name, x, y, size] of towns) {
    if (out.length >= max) break
    const t = { name, lng: x / 100, lat: y / 100, size }
    if (angleBetween(t, view) > edge) continue
    if (names.has(name.toLowerCase())) continue
    if (taken.some(p => (angleBetween(t, p) / DEG) * EARTH_KM < SAME_PLACE_KM)) continue
    out.push(t)
  }
  return out
}

/** From a badge's middle to the foot of the card over it (its tail stands in the gap), and from the badge to the foot of what is seen. */
export const CARD_GAP = 26
const CARD_BELOW = 24
/** Shorter than this a photo shows nothing worth the room. */
const CARD_MIN = 64

/**
 * The size of a card standing over the map's middle, and how far (px) the map
 * moves down so that it fits: as wide as `maxWidth` or the map less its
 * margins, 16 by 9 where there is height for it and cropped where there isn't.
 * `height` is what is seen (a sheet's part taken off), `top` what the page
 * keeps for its own buttons. Null when there is no room for one.
 */
export function cardFit(width: number, height: number, top: number, maxWidth: number): { width: number; height: number; drop: number } | null {
  const w = Math.min(maxWidth, width - 24)
  const h = Math.round(Math.min((w * 9) / 16, height - CARD_BELOW - CARD_GAP - top))
  if (h < CARD_MIN) return null
  return { width: w, height: h, drop: Math.max(0, top + h + CARD_GAP - height / 2) }
}

/** Where that card stands for a badge at `x`, `y`: held inside the map's sides, its tail (`tail`, from its left edge) still on the badge. */
export function cardSpot(card: { width: number; height: number }, x: number, y: number, width: number): { left: number; top: number; tail: number } {
  const left = Math.max(12, Math.min(width - 12 - card.width, x - card.width / 2))
  return { left, top: y - CARD_GAP - card.height, tail: Math.max(24, Math.min(card.width - 24, x - left)) }
}

/** What the map says to a screen reader. */
export function mapLabel(home: Home | null, marks: number, what: MapWhat, radiusKm: number | null, cities: number): string {
  if (!home) return `A globe turning slowly, with the ${cities} cities that have ${what === 'jobs' ? 'actuarial jobs' : 'actuarial groups or events'} marked.`
  const reach = radiusKm === null ? 'around it' : `within ${radiusKm.toLocaleString('en-US')} km`
  const n = marks === 1 ? `1 city with ${whatWords(what)}` : `${marks} cities with ${whatWords(what)}`
  return `Map of ${home.label}, with ${n} ${reach}.`
}

/**
 * The readers counted on the reader's exam and sitting, by city, as marks
 * (`community_sitting_counts`, migration 20261220). The function returns a city
 * only from five readers up; a city key the map has no city for is left out.
 */
export function crowdMarks(counts: readonly { cityKey: string; readers: number }[], cities: readonly MapCity[]): MapMark[] {
  const byLabel = new Map(cities.map(c => [c.home.label, c.home]))
  const out: MapMark[] = []
  for (const c of counts) {
    const home = byLabel.get(c.cityKey)
    if (!home || c.readers < 5) continue
    out.push({ label: home.label.split(',')[0], lat: home.lat, lng: home.lng, count: c.readers })
  }
  return out.sort((a, b) => b.count - a.count || a.label.localeCompare(b.label))
}

/** "12 on your sitting". */
export function crowdLine(count: number): string {
  return `${count} on your sitting`
}

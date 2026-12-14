// The Community map (docs/community.md, "The map"). With no city chosen, a
// globe turning slowly, the catalogue's cities marked and the busiest named;
// a city on it can be tapped to choose it, and the globe dragged round. With
// a city, the globe turns to face it and zooms in until the reach fits: the
// reach as a dashed circle, the city, and the cities in reach with groups or
// events (whichever tab is open). The view's maths is lib/community/map.ts;
// the geography is Natural Earth's, written by scripts/community-map.mjs: the
// coastlines, lakes and country borders (src/data/communityMap.json), fetched
// with this component, and the states and provinces, rivers and towns
// (src/data/communityMapDetail.json), fetched once a city is chosen and faded
// in as the map zooms.
//
// A popup's **View in map** hands the map one place (`focus`): it flies there,
// pins it with its name, and a button in its corner goes back to the city or
// the globe.
//
// Drawn on a canvas in the two colours of the page (read off the element, so
// the theme is followed), and still under reduced motion: the globe holds and
// a move between views is a cut.

import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { geoCircle, geoDistance, geoGraticule10, geoOrthographic, geoPath, type GeoPermissibleObjects } from 'd3-geo'
import type { Home } from '@/lib/community/places'
import {
  cityView,
  globeView,
  GLOBE_SPEED,
  hitTest,
  mapLabel,
  placeView,
  reachDegrees,
  ringsToGeometry,
  viewBetween,
  viewScale,
  linesToGeometry,
  townsInView,
  type MapCity,
  type MapMark,
  type MapView,
  type StoredTown,
} from '@/lib/community/map'
import type { GeoPoint } from '@/lib/community/places'
import { smearAt } from '@/lib/motion'
import { cn } from '@/lib/utils'

interface Geometry {
  land: GeoPermissibleObjects
  lakes: GeoPermissibleObjects
  borders: GeoPermissibleObjects
}

interface Detail {
  regions: GeoPermissibleObjects
  rivers: GeoPermissibleObjects
  towns: readonly StoredTown[]
}

let geometry: Promise<Geometry> | null = null
function loadGeometry(): Promise<Geometry> {
  geometry ??= import('@/data/communityMap.json').then(m => ({
    land: ringsToGeometry(m.default.land),
    lakes: ringsToGeometry(m.default.lakes),
    borders: linesToGeometry(m.default.borders),
  }))
  return geometry
}

let detailGeometry: Promise<Detail> | null = null
function loadDetail(): Promise<Detail> {
  detailGeometry ??= import('@/data/communityMapDetail.json').then(m => ({
    regions: linesToGeometry(m.default.regions),
    rivers: linesToGeometry(m.default.rivers),
    towns: m.default.towns as unknown as StoredTown[],
  }))
  return detailGeometry
}

/** The detail fades in from this span (degrees) and is whole by DETAIL_FULL. */
const DETAIL_FROM = 40
const DETAIL_FULL = 15
/** How many towns round a city are named, at most. */
const NAMED_TOWNS = 10

/** How many of the busiest cities the globe names. */
const NAMED_CITIES = 6
const MOVE_MS = 1100
const PAD = 14

export interface CommunityMapProps {
  cities: readonly MapCity[]
  home: Home | null
  radiusKm: number | null
  /** The cities in reach with what the open tab lists. */
  marks: readonly MapMark[]
  what: 'events' | 'groups'
  onPickCity: (home: Home) => void
  /** One place to show, from a popup's View in map; the map flies there and pins it. */
  focus?: MapFocus | null
  /** Back from the place to the city or the globe. */
  onClearFocus?: () => void
  className?: string
}

/** A place a popup asks the map to show. */
export interface MapFocus extends GeoPoint {
  /** What the pin is labelled: the venue's city. */
  label: string
}

export function CommunityMap({ cities, home, radiusKm, marks, what, onPickCity, focus = null, onClearFocus, className }: CommunityMapProps) {
  const boxRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [geo, setGeo] = useState<Geometry | null>(null)
  const [detail, setDetail] = useState<Detail | null>(null)
  const graticule = useMemo(() => geoGraticule10(), [])

  // Everything the frame loop reads, kept in a ref so the loop is started once.
  const live = useRef({
    view: home ? cityView(home, radiusKm) : globeView(-40),
    from: null as MapView | null,
    to: null as MapView | null,
    moveStart: 0,
    spinLng: home ? home.lng : -40,
    drag: null as { x: number; y: number; lng: number; lat: number; moved: boolean } | null,
    dragLat: null as number | null,
    pausedUntil: 0,
    visible: true,
    hits: [] as ({ x: number; y: number } | null)[],
    still: false,
    props: { cities, home, radiusKm, marks, onPickCity, focus, geo, detail, graticule },
    dirty: true,
  })
  live.current.props = { cities, home, radiusKm, marks, onPickCity, focus, geo, detail, graticule }
  live.current.dirty = true

  useEffect(() => {
    let alive = true
    loadGeometry().then(g => alive && setGeo(g), () => undefined)
    return () => {
      alive = false
    }
  }, [])

  // What only a city needs, the first time one is chosen.
  const wantsDetail = home !== null || focus !== null
  useEffect(() => {
    if (!wantsDetail) return
    let alive = true
    loadDetail().then(d => alive && setDetail(d), () => undefined)
    return () => {
      alive = false
    }
  }, [wantsDetail])

  // A new city or reach starts a move to its view; clearing the city flies back out to the globe.
  const homeKey = home ? `${home.lat},${home.lng}` : ''
  const focusKey = focus ? `${focus.lat},${focus.lng}` : ''
  const first = useRef(true)
  useEffect(() => {
    const s = live.current
    const target = focus ? placeView(focus) : home ? cityView(home, radiusKm) : globeView(s.view.lng)
    if (first.current) {
      first.current = false
      s.view = target
      return
    }
    if (!home && !focus) s.spinLng = s.view.lng
    s.from = s.view
    s.to = target
    s.moveStart = performance.now()
    s.dirty = true
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [homeKey, radiusKm, focusKey])

  useEffect(() => {
    const box = boxRef.current
    const canvas = canvasRef.current
    if (!box || !canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const still = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const s = live.current
    s.still = still
    let raf = 0
    let last = performance.now()
    let width = 0
    let height = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = box.clientWidth
      height = box.clientHeight
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      s.dirty = true
    }
    resize()
    const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(resize) : null
    ro?.observe(box)
    const io = typeof IntersectionObserver === 'function'
      ? new IntersectionObserver(([entry]) => {
          s.visible = entry.isIntersecting
        })
      : null
    io?.observe(box)

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      const dt = Math.min(0.1, (now - last) / 1000)
      last = now
      if (!s.visible || document.hidden) return
      const { home: h, focus: f } = s.props

      // The view: a move in progress, else the spinning globe, else still.
      if (s.from && s.to) {
        const t = still ? 1 : (now - s.moveStart) / MOVE_MS
        s.view = viewBetween(s.from, s.to, smearAt(Math.min(1, t)))
        if (t >= 1) {
          s.view = s.to
          s.from = s.to = null
          s.spinLng = s.view.lng
        }
        s.dirty = true
      } else if (!h && !f && !s.drag) {
        if (!still && now > s.pausedUntil) {
          s.spinLng += GLOBE_SPEED * dt
          const lat = s.dragLat ?? s.view.lat
          s.view = { ...globeView(s.spinLng), lat }
          s.dirty = true
        }
      }
      if (!s.dirty) return
      s.dirty = false
      draw(ctx, width, height, s)
    }
    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      ro?.disconnect()
      io?.disconnect()
    }
  }, [])

  // Drag the globe round; a tap on a city chooses it.
  const onPointerDown = (e: React.PointerEvent) => {
    const s = live.current
    if (s.props.home || s.props.focus || s.from) return
    s.drag = { x: e.clientX, y: e.clientY, lng: s.view.lng, lat: s.view.lat, moved: false }
    ;(e.target as Element).setPointerCapture?.(e.pointerId)
  }
  const onPointerMove = (e: React.PointerEvent) => {
    const s = live.current
    if (!s.drag) return
    const dx = e.clientX - s.drag.x
    const dy = e.clientY - s.drag.y
    if (Math.hypot(dx, dy) > 4) s.drag.moved = true
    if (!s.drag.moved) return
    const per = 180 / Math.max(120, boxRef.current?.clientWidth ?? 300)
    const lng = s.drag.lng - dx * per
    const lat = Math.max(-60, Math.min(70, s.drag.lat + dy * per))
    s.view = { lng, lat, span: 90 }
    s.spinLng = lng
    s.dragLat = lat
    s.dirty = true
  }
  const onPointerUp = (e: React.PointerEvent) => {
    const s = live.current
    const drag = s.drag
    s.drag = null
    s.pausedUntil = performance.now() + 1500
    if (s.props.home || s.props.focus) return
    if (drag && drag.moved) return
    const rect = canvasRef.current?.getBoundingClientRect()
    if (!rect) return
    const i = hitTest(s.hits, e.clientX - rect.left, e.clientY - rect.top, 22)
    if (i >= 0) s.props.onPickCity(s.props.cities[i].home)
  }

  return (
    <div
      ref={boxRef}
      data-testid="community-map"
      data-view={focus ? 'place' : home ? 'city' : 'globe'}
      data-no-swipe
      className={cn('relative h-[240px] w-full scroll-mt-24 overflow-hidden rounded-[22px] border border-border bg-ground text-foreground sm:h-[280px]', !home && !focus && 'cursor-grab active:cursor-grabbing', className)}
    >
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={focus ? `Map of ${focus.label}` : mapLabel(home, marks.length, what, radiusKm, cities.length)}
        className="block touch-pan-y"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          live.current.drag = null
        }}
      />
      {focus && onClearFocus && (
        <button
          type="button"
          onClick={onClearFocus}
          data-testid="community-map-back"
          className="absolute left-2.5 top-2.5 inline-flex h-9 items-center gap-1.5 rounded-full border-[1.5px] border-foreground bg-background pl-2.5 pr-3.5 text-sm font-bold hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={2.5} aria-hidden />
          {home ? `Back to ${home.label.split(',')[0]}` : 'Back to the globe'}
        </button>
      )}
      {!geo && <span className="sr-only">Loading the map</span>}
    </div>
  )
}

type Live = {
  view: MapView
  dirty: boolean
  still: boolean
  hits: ({ x: number; y: number } | null)[]
  props: {
    cities: readonly MapCity[]
    home: Home | null
    radiusKm: number | null
    marks: readonly MapMark[]
    focus: MapFocus | null
    geo: Geometry | null
    detail: Detail | null
    graticule: GeoPermissibleObjects
  }
}

function draw(ctx: CanvasRenderingContext2D, width: number, height: number, s: Live) {
  const { cities, home, radiusKm, marks, focus, geo, detail, graticule } = s.props
  const canvas = ctx.canvas
  const style = getComputedStyle(canvas.parentElement ?? canvas)
  const ink = style.color
  const ground = style.backgroundColor
  const font = style.fontFamily

  const radius = Math.min(width, height) / 2 - PAD
  const view = s.view
  const projection = geoOrthographic()
    .rotate([-view.lng, -view.lat])
    .scale(viewScale(view, radius))
    .translate([width / 2, height / 2])
    .clipAngle(90)
  const path = geoPath(projection, ctx)
  const centre: [number, number] = [view.lng, view.lat]
  const facing = (lng: number, lat: number) => geoDistance([lng, lat], centre) < Math.PI / 2 - 0.02

  ctx.clearRect(0, 0, width, height)
  ctx.lineJoin = 'round'
  ctx.lineCap = 'round'

  // The sphere, then its grid.
  ctx.beginPath()
  path({ type: 'Sphere' })
  ctx.globalAlpha = 0.04
  ctx.fillStyle = ink
  ctx.fill()
  ctx.globalAlpha = 0.5
  ctx.strokeStyle = ink
  ctx.lineWidth = 1
  ctx.stroke()

  // The grid on the globe only: zoomed in, one meridian across a region reads as a border.
  if (view.span > 30) {
    ctx.beginPath()
    path(graticule)
    ctx.globalAlpha = 0.08 * Math.min(1, (view.span - 30) / 30)
    ctx.lineWidth = 0.75
    ctx.stroke()
  }

  if (geo) {
    ctx.beginPath()
    path(geo.land)
    ctx.globalAlpha = 0.2
    ctx.fillStyle = ink
    ctx.fill()
    ctx.globalAlpha = 0.6
    ctx.lineWidth = 0.75
    ctx.stroke()

    ctx.beginPath()
    path(geo.lakes)
    ctx.globalAlpha = 1
    ctx.fillStyle = ground
    ctx.fill()
    ctx.globalAlpha = 0.04
    ctx.fillStyle = ink
    ctx.fill()
    ctx.globalAlpha = 0.6
    ctx.stroke()
  }

  // Zoomed in: rivers cut into the land like the lakes, then state and province lines, dashed.
  const near = detail ? Math.max(0, Math.min(1, (DETAIL_FROM - view.span) / (DETAIL_FROM - DETAIL_FULL))) : 0
  if (detail && near > 0) {
    ctx.beginPath()
    path(detail.rivers)
    ctx.globalAlpha = near
    ctx.strokeStyle = ground
    ctx.lineWidth = 2
    ctx.stroke()
    ctx.globalAlpha = 0.25 * near
    ctx.strokeStyle = ink
    ctx.lineWidth = 0.75
    ctx.stroke()

    ctx.beginPath()
    path(detail.regions)
    ctx.globalAlpha = 0.35 * near
    ctx.setLineDash([3, 3])
    ctx.lineWidth = 0.75
    ctx.stroke()
    ctx.setLineDash([])
  }

  // Country borders: faint on the globe, plain once zoomed in.
  if (geo) {
    ctx.beginPath()
    path(geo.borders)
    ctx.globalAlpha = 0.3 + 0.3 * near
    ctx.strokeStyle = ink
    ctx.lineWidth = 0.75 + 0.5 * near
    ctx.stroke()
  }
  ctx.globalAlpha = 1

  const label = (text: string, x: number, y: number, weight: number, size: number, alpha = 1) => {
    ctx.font = `${weight} ${size}px ${font}`
    ctx.textAlign = 'left'
    ctx.textBaseline = 'middle'
    ctx.lineWidth = 4
    ctx.strokeStyle = ground
    ctx.strokeText(text, x, y)
    ctx.globalAlpha = alpha
    ctx.fillStyle = ink
    ctx.fillText(text, x, y)
    ctx.globalAlpha = 1
  }
  // A label beside its dot, to the right or else the left, never over another or off the frame.
  const taken: { x0: number; x1: number; y0: number; y1: number }[] = []
  const free = (b: { x0: number; x1: number; y0: number; y1: number }) =>
    b.x0 >= 2 && b.x1 <= width - 2 && b.y0 >= 2 && b.y1 <= height - 2 &&
    !taken.some(t => b.x0 < t.x1 && b.x1 > t.x0 && b.y0 < t.y1 && b.y1 > t.y0)
  const place = (text: string, x: number, y: number, gap: number, weight: number, size: number, alpha = 1): boolean => {
    ctx.font = `${weight} ${size}px ${font}`
    const w = ctx.measureText(text).width
    const half = size * 0.65
    const right = { x0: x + gap, x1: x + gap + w, y0: y - half, y1: y + half }
    const left = { x0: x - gap - w, x1: x - gap, y0: y - half, y1: y + half }
    const box = free(right) ? right : free(left) ? left : null
    if (!box) return false
    taken.push(box)
    label(text, box.x0, y, weight, size, alpha)
    return true
  }
  const dot = (x: number, y: number, r: number, filled = true) => {
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.fillStyle = filled ? ink : ground
    ctx.fill()
    ctx.lineWidth = 2
    ctx.strokeStyle = filled ? ground : ink
    ctx.stroke()
  }

  if (focus) {
    // One place: its pin and name first, then the towns round it for bearings.
    s.hits = []
    const p = projection([focus.lng, focus.lat])
    if (p) taken.push({ x0: p[0] - 12, x1: p[0] + 12, y0: p[1] - 12, y1: p[1] + 12 })
    if (p) place(focus.label, p[0], p[1], 16, 700, 15)
    if (detail && near > 0) {
      let named = 0
      for (const t of townsInView(detail.towns, view, [focus])) {
        if (named >= NAMED_TOWNS) break
        if (!facing(t.lng, t.lat)) continue
        const q = projection([t.lng, t.lat])
        if (!q) continue
        const r = t.size === 0 ? 2.5 : 2
        if (!place(t.name, q[0], q[1], 6, t.size === 0 ? 500 : 400, t.size === 0 ? 12 : 11, 0.7 * near)) continue
        taken.push({ x0: q[0] - r - 1, x1: q[0] + r + 1, y0: q[1] - r - 1, y1: q[1] + r + 1 })
        ctx.globalAlpha = near
        dot(q[0], q[1], r, false)
        ctx.globalAlpha = 1
        named++
      }
    }
    if (p) {
      ctx.beginPath()
      ctx.arc(p[0], p[1], 11, 0, Math.PI * 2)
      ctx.strokeStyle = ink
      ctx.lineWidth = 2.5
      ctx.stroke()
      dot(p[0], p[1], 6)
    }
    return
  }

  if (!home) {
    // The globe: every city a dot, the busiest named, a ring round each that pulses.
    const pulse = s.still ? 0 : (performance.now() % 2400) / 2400
    s.hits = cities.map(c => {
      if (!facing(c.home.lng, c.home.lat)) return null
      const p = projection([c.home.lng, c.home.lat])
      return p ? { x: p[0], y: p[1] } : null
    })
    s.hits.forEach((p, i) => {
      if (!p) return
      const busy = i < NAMED_CITIES
      if (busy) {
        ctx.beginPath()
        ctx.arc(p.x, p.y, 4 + pulse * 10, 0, Math.PI * 2)
        ctx.globalAlpha = 0.5 * (1 - pulse)
        ctx.strokeStyle = ink
        ctx.lineWidth = 1.5
        ctx.stroke()
        ctx.globalAlpha = 1
      }
      dot(p.x, p.y, busy ? 3.5 : 2.5)
    })
    // The busiest cities' dots are taken first, so no name covers one; then they are named, as many as fit.
    s.hits.forEach((p, i) => p && i < NAMED_CITIES && taken.push({ x0: p.x - 4, x1: p.x + 4, y0: p.y - 4, y1: p.y + 4 }))
    let named = 0
    s.hits.forEach((p, i) => {
      if (!p || named >= NAMED_CITIES) return
      if (place(cities[i].home.label.split(',')[0], p.x, p.y, 8, 600, 12)) named++
    })
    // Keep the pulse going while the globe is held (by a drag, or a pause after one).
    if (!s.still) s.dirty = true
    return
  }

  s.hits = []
  // The reach, as a dashed circle round the city.
  const reach = reachDegrees(radiusKm)
  if (reach !== null) {
    ctx.beginPath()
    path(geoCircle().center([home.lng, home.lat]).radius(reach)())
    ctx.globalAlpha = 0.05
    ctx.fillStyle = ink
    ctx.fill()
    ctx.globalAlpha = 0.9
    ctx.setLineDash([5, 5])
    ctx.lineWidth = 1.5
    ctx.strokeStyle = ink
    ctx.stroke()
    ctx.setLineDash([])
    ctx.globalAlpha = 1
  }

  // The cities in reach, the city itself named first and every other name where it fits.
  const homePt = projection([home.lng, home.lat])
  const homeCity = home.label.split(',')[0]
  const shown: { m: MapMark; x: number; y: number }[] = []
  for (const m of marks) {
    if (!facing(m.lng, m.lat)) continue
    const p = projection([m.lng, m.lat])
    if (!p) continue
    if (homePt && Math.hypot(p[0] - homePt[0], p[1] - homePt[1]) < 6) continue
    shown.push({ m, x: p[0], y: p[1] })
    taken.push({ x0: p[0] - 5, x1: p[0] + 5, y0: p[1] - 5, y1: p[1] + 5 })
  }
  if (homePt) {
    taken.push({ x0: homePt[0] - 10, x1: homePt[0] + 10, y0: homePt[1] - 10, y1: homePt[1] + 10 })
    place(homeCity, homePt[0], homePt[1], 14, 700, 14)
  }
  for (const { m, x, y } of shown) {
    dot(x, y, 4)
    place(m.label, x, y, 8, 600, 12)
  }

  // The towns round about, for bearings: a small ring and a lighter name, only where the name fits.
  if (detail && near > 0) {
    let named = 0
    for (const t of townsInView(detail.towns, view, [home, ...marks])) {
      if (named >= NAMED_TOWNS) break
      if (!facing(t.lng, t.lat)) continue
      const p = projection([t.lng, t.lat])
      if (!p) continue
      const r = t.size === 0 ? 2.5 : 2
      if (!place(t.name, p[0], p[1], 6, t.size === 0 ? 500 : 400, t.size === 0 ? 12 : 11, 0.7 * near)) continue
      taken.push({ x0: p[0] - r - 1, x1: p[0] + r + 1, y0: p[1] - r - 1, y1: p[1] + r + 1 })
      ctx.globalAlpha = near
      dot(p[0], p[1], r, false)
      ctx.globalAlpha = 1
      named++
    }
  }

  if (homePt) {
    ctx.beginPath()
    ctx.arc(homePt[0], homePt[1], 9, 0, Math.PI * 2)
    ctx.strokeStyle = ink
    ctx.lineWidth = 2
    ctx.stroke()
    dot(homePt[0], homePt[1], 5)
  }
}
